/**
 * =====================================================================
 *  LA QUINTA PORRA — LÓGICA MOBILE-FIRST (Carta oficial + WhatsApp)
 * =====================================================================
 *  • Soporta 130+ productos con buscador instantáneo sin acentos.
 *  • Constructor interactivo de pizzas (5 tamaños + borde de queso).
 *  • Carrito con variantes, persistencia y cuentas reales de pago.
 */

(() => {
  "use strict";

  const DATA = window.RESTAURANT_DATA;
  if (!DATA || !DATA.business) {
    console.error("No se encontró window.RESTAURANT_DATA en data/menu.js");
    return;
  }

  const {
    business,
    categories,
    pizzaConfig,
    pizzas = [],
    specialPizzas = [],
    products = [],
    featuredIds = [],
  } = DATA;

  const STORAGE_KEY = "la_quinta_porra_real_cart_v2";
  const CROWN_SVG = `<svg class="crown-svg crown-mint" viewBox="0 0 24 18" fill="currentColor" aria-hidden="true"><path d="M2 16 0 3l6.5 5.5L12 1l5.5 7.5L24 3l-2 13H2z"/></svg>`;

  // Mapa rápido de selección activa por cada pizza
  const pizzaSelection = {};
  pizzas.forEach((p) => {
    pizzaSelection[p.id] = {
      size: pizzaConfig.defaultSize || "personal",
      border: false,
    };
  });

  // Estado principal
  const state = {
    activeCategory: "all",
    searchQuery: "",
    // cart[cartKey] = { key, name, variant, unitPrice, qty }
    cart: loadCart(),
    mode: "delivery",
    customerName: "",
    address: "",
    paymentMethod: business.paymentMethods[0] || "Nequi",
    cashChange: "",
    notes: "",
    isDrawerOpen: false,
  };

  // Referencias al DOM
  const el = {
    siteHeader: document.getElementById("site-header"),
    headerLogo: document.getElementById("header-logo"),
    headerBrandSub: document.getElementById("header-brand-sub"),
    headerSearchBtn: document.getElementById("header-search-btn"),
    headerCartCount: document.getElementById("header-cart-count"),
    openCartBtn: document.getElementById("open-cart-btn"),

    heroImage: document.getElementById("hero-image"),
    heroTitle: document.getElementById("hero-title"),
    heroDesc: document.getElementById("hero-desc"),
    heroSchedule: document.getElementById("hero-schedule"),
    heroDelivery: document.getElementById("hero-delivery"),

    promosQuickGrid: document.getElementById("promos-quick-grid"),
    featuredGrid: document.getElementById("featured-grid"),

    menuSearch: document.getElementById("menu-search"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    searchStatus: document.getElementById("search-status"),
    menuTabs: document.getElementById("menu-tabs"),
    menuCatalog: document.getElementById("menu-catalog"),

    paymentsGrid: document.getElementById("payments-grid"),
    infoSchedule: document.getElementById("info-schedule"),
    infoDeliveryFee: document.getElementById("info-delivery-fee"),
    infoDeliveryTime: document.getElementById("info-delivery-time"),
    zoneList: document.getElementById("zone-list"),

    footerAddress: document.getElementById("footer-address"),
    footerSchedule: document.getElementById("footer-schedule"),
    footerMenuLinks: document.getElementById("footer-menu-links"),
    footerWaLink: document.getElementById("footer-wa-link"),
    footerWaDisplay: document.getElementById("footer-wa-display"),
    footerIgLink: document.getElementById("footer-ig-link"),
    footerIgHandle: document.getElementById("footer-ig-handle"),
    footerFbLink: document.getElementById("footer-fb-link"),
    footerTtLink: document.getElementById("footer-tt-link"),
    footerDemoNotice: document.getElementById("footer-demo-notice"),
    footerCopyName: document.getElementById("footer-copy-name"),
    footerYear: document.getElementById("footer-year"),

    mobileCartBar: document.getElementById("mobile-cart-bar"),
    mobileCartOpenBtn: document.getElementById("mobile-cart-open-btn"),
    mobileCartCount: document.getElementById("mobile-cart-count"),
    mobileCartTotal: document.getElementById("mobile-cart-total"),
    waFloatBtn: document.getElementById("wa-float-btn"),

    cartOverlay: document.getElementById("cart-overlay"),
    cartDrawer: document.getElementById("cart-drawer"),
    closeCartBtn: document.getElementById("close-cart-btn"),
    clearCartBtn: document.getElementById("clear-cart-btn"),
    cartBrowseBtn: document.getElementById("cart-browse-btn"),
    cartHeaderSub: document.getElementById("cart-header-sub"),
    cartEmpty: document.getElementById("cart-empty"),
    cartFilled: document.getElementById("cart-filled"),
    cartItems: document.getElementById("cart-items"),
    cartFooter: document.getElementById("cart-footer"),

    modeDeliveryBtn: document.getElementById("mode-delivery-btn"),
    modePickupBtn: document.getElementById("mode-pickup-btn"),
    modeDeliveryFeeHint: document.getElementById("mode-delivery-fee-hint"),
    customerNameInput: document.getElementById("customer-name"),
    deliveryFields: document.getElementById("delivery-fields"),
    deliveryAddressInput: document.getElementById("delivery-address"),
    addressError: document.getElementById("address-error"),
    pickupInfoBox: document.getElementById("pickup-info-box"),
    pickupAddressText: document.getElementById("pickup-address-text"),
    pickupTimeText: document.getElementById("pickup-time-text"),
    paymentMethodSelect: document.getElementById("payment-method"),
    paymentAccountBox: document.getElementById("payment-account-box"),
    payAccLabel: document.getElementById("pay-acc-label"),
    payAccNumber: document.getElementById("pay-acc-number"),
    payAccCopyBtn: document.getElementById("pay-acc-copy-btn"),
    cashChangeGroup: document.getElementById("cash-change-group"),
    cashChangeInput: document.getElementById("cash-change"),
    orderNotesInput: document.getElementById("order-notes"),
    waPreviewBox: document.getElementById("wa-preview-box"),
    copyMsgBtn: document.getElementById("copy-msg-btn"),

    summarySubtotal: document.getElementById("summary-subtotal"),
    summaryDeliveryLabel: document.getElementById("summary-delivery-label"),
    summaryDelivery: document.getElementById("summary-delivery"),
    summaryTotal: document.getElementById("summary-total"),
    sendWaBtn: document.getElementById("send-wa-btn"),
    toastRegion: document.getElementById("toast-region"),
  };

  // ===================================================================
  // Utilidades
  // ===================================================================
  const moneyFmt = new Intl.NumberFormat(business.locale || "es-CO", {
    maximumFractionDigits: 0,
  });

  function formatMoney(v) {
    return `${business.currencySymbol || "$"}${moneyFmt.format(Number(v) || 0)}`;
  }

  function formatShortK(v) {
    const n = Number(v) || 0;
    return n >= 1000 && n % 1000 === 0 ? `$${n / 1000}k` : formatMoney(n);
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function buildWhatsAppUrl(message) {
    const phone = String(business.whatsapp || "").replace(/\D/g, "");
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Sin almacenamiento disponible
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toastRegion.innerHTML = "";
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = msg;
    el.toastRegion.appendChild(node);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      node.classList.add("is-out");
      setTimeout(() => node.remove(), 200);
    }, 1900);
  }

  async function copyToClipboard(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copiado: ${text}`);
    } catch {
      showToast(`Copia manualmente: ${text}`);
    }
  }

  //Helpers de pizzas
  function getPizzaSizeObj(sizeKey) {
    return pizzaConfig.sizes.find((s) => s.key === sizeKey) || pizzaConfig.sizes[1];
  }

  function buildPizzaCartPayload(pizza, sizeKey, hasBorder) {
    const sizeObj = getPizzaSizeObj(sizeKey);
    const base = Number(pizza.prices[sizeKey] || 0);
    const extra = hasBorder ? Number(sizeObj.borderPrice || 0) : 0;
    const key = `${pizza.id}__${sizeKey}${hasBorder ? "__borde" : ""}`;
    const variant = `${sizeObj.label} (${sizeObj.slices})${hasBorder ? " + Borde de queso" : ""}`;
    return {
      key,
      name: `Pizza ${pizza.name}`,
      variant,
      unitPrice: base + extra,
    };
  }

  function getCategoryLabel(catId) {
    return categories.find((c) => c.id === catId)?.label || catId;
  }

  function findStandardItem(id) {
    return products.find((p) => p.id === id) || specialPizzas.find((p) => p.id === id) || null;
  }

  function getCartEntries() {
    return Object.values(state.cart).filter((item) => item && item.qty > 0);
  }

  function getTotals() {
    const entries = getCartEntries();
    const itemCount = entries.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = entries.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    const deliveryFee =
      itemCount > 0 && state.mode === "delivery" ? Number(business.deliveryFee || 0) : 0;
    return { entries, itemCount, subtotal, deliveryFee, total: subtotal + deliveryFee };
  }

  function getCategoryCount(catId) {
    if (catId === "all") {
      return pizzas.length + specialPizzas.length + products.length;
    }
    if (catId === "pizzas") {
      return pizzas.length + specialPizzas.length;
    }
    return products.filter((p) => p.category === catId).length;
  }

  // ===================================================================
  // Hidratar datos fijos del negocio y pagos reales
  // ===================================================================
  function hydrateStatic() {
    document.title = `${business.name} — Menú digital | Pedidos por WhatsApp`;
    el.headerLogo.src = business.logoImage;
    el.headerBrandSub.textContent = business.foodType;

    el.heroImage.src = business.heroImage;
    el.heroImage.alt = business.heroImageAlt;
    el.heroTitle.textContent = business.heroHeadline;
    el.heroDesc.textContent = business.heroSubheadline;
    el.heroSchedule.textContent = business.schedule;
    el.heroDelivery.textContent = `Desde ${formatMoney(business.deliveryFee)} · ${business.deliveryTime}`;

    el.infoSchedule.textContent = business.schedule;
    el.infoDeliveryFee.textContent = formatMoney(business.deliveryFee);
    el.infoDeliveryTime.textContent = business.deliveryTime;
    el.zoneList.innerHTML = business.deliveryZones
      .map((z) => `<li class="zone-chip">${esc(z)}</li>`)
      .join("");

    // Renderizar cuentas reales (Nequi/Daviplata consolidado + Bancolombia + Efectivo)
    el.paymentsGrid.innerHTML = `
      <div class="pay-box">
        <div>
          <span class="pay-box-provider">Nequi · Daviplata</span>
          <strong class="pay-box-number">301 743 7688</strong>
          <span class="pay-box-sub">Transferencia inmediata</span>
        </div>
        <button type="button" class="copy-pill-btn" data-copy="3017437688" data-copy-label="Nequi / Daviplata">Copiar</button>
      </div>
      <div class="pay-box">
        <div>
          <span class="pay-box-provider">Bancolombia Ahorros</span>
          <strong class="pay-box-number">769 000430-62</strong>
          <span class="pay-box-sub">Envía el soporte al WhatsApp</span>
        </div>
        <button type="button" class="copy-pill-btn" data-copy="76900043062" data-copy-label="Bancolombia">Copiar</button>
      </div>
      <div class="pay-box">
        <div>
          <span class="pay-box-provider">Efectivo</span>
          <strong class="pay-box-number">Contraentrega</strong>
          <span class="pay-box-sub">Indica si necesitas vueltas</span>
        </div>
      </div>
    `;

    // Opciones de pago dentro del carrito
    el.paymentMethodSelect.innerHTML = business.paymentMethods
      .map((m) => `<option value="${esc(m)}">${esc(m)}</option>`)
      .join("");

    el.modeDeliveryFeeHint.textContent = `(+${formatMoney(business.deliveryFee)})`;
    el.pickupAddressText.textContent = business.address;
    el.pickupTimeText.textContent = `Listo aprox. en ${business.pickupTime}`;

    // Footer
    el.footerAddress.textContent = business.address;
    el.footerSchedule.textContent = business.schedule;
    el.footerWaDisplay.textContent = business.whatsappDisplay;
    const quickUrl = buildWhatsAppUrl(business.quickChatMessage);
    el.footerWaLink.href = quickUrl;
    el.waFloatBtn.href = quickUrl;
    el.footerIgLink.href = business.social.instagram;
    el.footerIgHandle.textContent = business.social.instagramHandle;
    el.footerFbLink.href = business.social.facebook;
    el.footerTtLink.href = business.social.tiktok;
    el.footerDemoNotice.textContent = business.demoNotice;
    el.footerCopyName.textContent = business.name;
    el.footerYear.textContent = String(new Date().getFullYear());

    const footerCats = ["pizzas", "hamburguesas", "perros", "salchipapas", "desgranados", "patacones", "picadas", "bebidas"];
    el.footerMenuLinks.innerHTML = footerCats
      .map(
        (id) =>
          `<li><a href="#menu" data-jump-category="${esc(id)}">${esc(getCategoryLabel(id))}</a></li>`
      )
      .join("");
  }

  // ===================================================================
  // Controles de cantidad (Agregar vs Stepper)
  // ===================================================================
  function renderQtyControl(cartKey, label, { mini = false, dataPayloadAttr = "" } = {}) {
    const qty = state.cart[cartKey]?.qty || 0;
    if (qty > 0) {
      return `
        <div class="card-stepper" aria-label="Cantidad de ${esc(label)}">
          <button type="button" class="stepper-btn" data-cart-dec="${esc(cartKey)}" aria-label="Restar ${esc(label)}">−</button>
          <span class="stepper-qty">${qty}</span>
          <button type="button" class="stepper-btn" data-cart-inc="${esc(cartKey)}" aria-label="Sumar ${esc(label)}">+</button>
        </div>
      `;
    }
    return `
      <button type="button" class="btn-add ${mini ? "btn-add-mini" : ""}" data-cart-add="${esc(cartKey)}" ${dataPayloadAttr} aria-label="Agregar ${esc(label)}">
        ${mini ? "+" : "+ Agregar"}
      </button>
    `;
  }

  // ===================================================================
  // Promos L-V y Los más pedidos
  // ===================================================================
  function renderPromosQuick() {
    const promoItems = products.filter((p) => p.category === "promos");
    el.promosQuickGrid.innerHTML = promoItems
      .map(
        (item) => `
        <article class="promo-pill-card">
          <div>
            <div class="promo-pill-name">${esc(item.name)}</div>
            <div class="promo-pill-price">${formatMoney(item.price)}</div>
          </div>
          <div data-slot="${esc(item.id)}">
            ${renderQtyControl(item.id, item.name, { mini: true, dataPayloadAttr: `data-item-id="${esc(item.id)}"` })}
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderFeatured() {
    const cards = featuredIds
      .map((id) => {
        const pizza = pizzas.find((p) => p.id === id);
        if (pizza) {
          const payload = buildPizzaCartPayload(pizza, "personal", false);
          return `
            <article class="feat-card">
              <div class="feat-media">
                <img src="${esc(pizza.image || "assets/images/pizza-quinta.jpg")}" alt="Pizza ${esc(pizza.name)}" loading="eager" />
                <span class="feat-badge">${esc(pizza.badge || "Favorita")}</span>
              </div>
              <div class="feat-body">
                <h3 class="feat-name">Pizza ${esc(pizza.name)}</h3>
                <p class="feat-desc">${esc(pizza.description)}</p>
                <div class="feat-foot">
                  <div>
                    <span class="feat-price">${formatMoney(payload.unitPrice)}</span>
                    <div class="pizza-selected-meta">Personal · 5 tamaños</div>
                  </div>
                  <a class="btn-add" href="#menu" data-jump-category="pizzas">Elegir</a>
                </div>
              </div>
            </article>
          `;
        }
        const item = findStandardItem(id);
        if (!item) return "";
        const catObj = categories.find((c) => c.id === item.category);
        return `
          <article class="feat-card">
            <div class="feat-media">
              <img src="${esc(item.image || catObj?.image || "assets/images/burger-brutal.jpg")}" alt="${esc(item.name)}" loading="eager" />
              <span class="feat-badge">${esc(item.badge || getCategoryLabel(item.category))}</span>
            </div>
            <div class="feat-body">
              <h3 class="feat-name">${esc(item.name)}</h3>
              <p class="feat-desc">${esc(item.description || "")}</p>
              <div class="feat-foot">
                <span class="feat-price">${formatMoney(item.price)}</span>
                <div data-slot="${esc(item.id)}">
                  ${renderQtyControl(item.id, item.name, { dataPayloadAttr: `data-item-id="${esc(item.id)}"` })}
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
    el.featuredGrid.innerHTML = cards;
  }

  // ===================================================================
  // Tabs de categorías
  // ===================================================================
  function renderTabs() {
    const allTabs = [
      { id: "all", label: "Todo", count: getCategoryCount("all") },
      ...categories.map((cat) => ({
        id: cat.id,
        label: cat.shortLabel || cat.label,
        count: getCategoryCount(cat.id),
      })),
    ];

    el.menuTabs.innerHTML = allTabs
      .map(
        (t) => `
        <button
          type="button"
          class="tab-btn ${state.activeCategory === t.id ? "is-active" : ""}"
          role="tab"
          aria-selected="${state.activeCategory === t.id ? "true" : "false"}"
          data-category="${esc(t.id)}"
        >
          <span>${esc(t.label)}</span>
          <span class="tab-count">${t.count}</span>
        </button>
      `
      )
      .join("");
  }

  // ===================================================================
  // Tarjeta interactiva de Pizza (5 tamaños + borde de queso)
  // ===================================================================
  function renderPizzaCardInner(pizza) {
    const sel = pizzaSelection[pizza.id] || { size: "personal", border: false };
    const sizeObj = getPizzaSizeObj(sel.size);
    const payload = buildPizzaCartPayload(pizza, sel.size, sel.border);

    const sizesHtml = pizzaConfig.sizes
      .map(
        (s) => `
        <button
          type="button"
          class="pizza-size-btn ${sel.size === s.key ? "is-active" : ""}"
          data-pizza-size="${esc(s.key)}"
          data-pizza-id="${esc(pizza.id)}"
          aria-pressed="${sel.size === s.key ? "true" : "false"}"
        >
          <strong>${esc(s.label)}</strong>
          <span>${formatShortK(pizza.prices[s.key])}</span>
        </button>
      `
      )
      .join("");

    return `
      <div class="pizza-card-head">
        <div>
          <div class="item-title-line">
            <h4 class="item-name">${esc(pizza.name)}</h4>
            ${pizza.badge ? `<span class="item-tag">${esc(pizza.badge)}</span>` : ""}
          </div>
          <p class="item-desc">${esc(pizza.description)}</p>
        </div>
      </div>

      <div class="pizza-sizes" role="group" aria-label="Tamaños de pizza ${esc(pizza.name)}">
        ${sizesHtml}
      </div>

      <div class="pizza-controls-foot">
        <label class="border-cheese-toggle">
          <input
            type="checkbox"
            data-pizza-border="${esc(pizza.id)}"
            ${sel.border ? "checked" : ""}
          />
          <span>Borde de queso <em>+${formatMoney(sizeObj.borderPrice)}</em></span>
        </label>
      </div>

      <div class="pizza-buy-row">
        <div>
          <div class="item-price">${formatMoney(payload.unitPrice)}</div>
          <div class="pizza-selected-meta">${esc(payload.variant)}</div>
        </div>
        <div>
          ${renderQtyControl(payload.key, `${payload.name} ${payload.variant}`, {
            dataPayloadAttr: `data-pizza-add="${esc(pizza.id)}"`,
          })}
        </div>
      </div>
    `;
  }

  // ===================================================================
  // Render principal del catálogo filtrado por categoría + buscador
  // ===================================================================
  function renderCatalog() {
    const q = normalizeText(state.searchQuery);
    const hasSearch = q.length > 0;
    const targetCategories =
      hasSearch || state.activeCategory === "all"
        ? categories
        : categories.filter((c) => c.id === state.activeCategory);

    let totalMatches = 0;
    const sectionsHtml = [];

    for (const cat of targetCategories) {
      if (cat.id === "pizzas") {
        const matchedClassic = hasSearch
          ? pizzas.filter((p) =>
              normalizeText(`pizza ${p.name} ${p.description} ${p.badge || ""}`).includes(q)
            )
          : pizzas;
        const matchedSpecial = hasSearch
          ? specialPizzas.filter((p) =>
              normalizeText(`pizza especial ${p.name} ${p.description}`).includes(q)
            )
          : specialPizzas;

        const count = matchedClassic.length + matchedSpecial.length;
        if (count === 0) continue;
        totalMatches += count;

        const showBanner = !hasSearch && cat.image;
        sectionsHtml.push(`
          <section class="menu-group" id="cat-pizzas">
            <div class="menu-group-box">
              <div class="menu-group-header">
                <div class="menu-group-title-wrap">
                  <h3 class="menu-group-title is-pizza">Pizzas</h3>
                  ${CROWN_SVG}
                </div>
                <span class="menu-group-count">${count} opciones</span>
              </div>
              <p class="menu-group-note">Selecciona el tamaño (Porción, Personal, Small, Medium o Large) y agrega borde de queso opcional.</p>
              ${showBanner ? `<div class="cat-banner"><img src="${esc(cat.image)}" alt="Pizzas La Quinta Porra" loading="eager" /></div>` : ""}

              ${
                matchedClassic.length
                  ? `<div class="pizzas-grid">
                      ${matchedClassic
                        .map((p) => `<article class="pizza-card" id="pcard-${esc(p.id)}">${renderPizzaCardInner(p)}</article>`)
                        .join("")}
                    </div>`
                  : ""
              }

              ${
                matchedSpecial.length
                  ? `<div class="special-pizzas-strip">
                      <h4>${CROWN_SVG} Pizzas Especiales</h4>
                      <div class="special-pizzas-grid">
                        ${matchedSpecial
                          .map(
                            (sp) => `
                            <article class="special-pizza-card">
                              <div>
                                <h5>${esc(sp.name)}</h5>
                                <p>${esc(sp.description)}</p>
                              </div>
                              <div class="special-pizza-foot">
                                <span class="special-pizza-price">${formatMoney(sp.price)}</span>
                                <div data-slot="${esc(sp.id)}">
                                  ${renderQtyControl(sp.id, `Pizza ${sp.name}`, {
                                    dataPayloadAttr: `data-item-id="${esc(sp.id)}"`,
                                  })}
                                </div>
                              </div>
                            </article>
                          `
                          )
                          .join("")}
                      </div>
                    </div>`
                  : ""
              }
            </div>
          </section>
        `);
        continue;
      }

      // Otras categorías
      const items = products.filter((p) => {
        if (p.category !== cat.id) return false;
        if (!hasSearch) return true;
        return normalizeText(`${cat.label} ${p.name} ${p.description || ""} ${p.group || ""} ${p.badge || ""}`).includes(q);
      });

      if (!items.length) continue;
      totalMatches += items.length;

      const showBanner = !hasSearch && cat.image;
      let bodyHtml = "";

      if (cat.id === "bebidas") {
        // Agrupar bebidas por subgrupo
        const groups = ["Aguas y tés", "Gaseosas y jugos", "Cervezas y otros"];
        bodyHtml = groups
          .map((gName) => {
            const groupItems = items.filter((i) => i.group === gName);
            if (!groupItems.length) return "";
            return `
              <h4 class="dense-subgroup-title">${esc(gName)}</h4>
              <div class="dense-grid">
                ${groupItems
                  .map(
                    (item) => `
                    <div class="dense-row">
                      <span class="dense-name">${esc(item.name)}</span>
                      <div class="dense-right">
                        <span class="dense-price">${formatMoney(item.price)}</span>
                        <div data-slot="${esc(item.id)}">
                          ${renderQtyControl(item.id, item.name, {
                            mini: true,
                            dataPayloadAttr: `data-item-id="${esc(item.id)}"`,
                          })}
                        </div>
                      </div>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            `;
          })
          .join("");
      } else if (cat.compact) {
        // Adicionales en grilla densa
        bodyHtml = `
          <div class="dense-grid">
            ${items
              .map(
                (item) => `
                <div class="dense-row">
                  <span class="dense-name">${esc(item.name)}</span>
                  <div class="dense-right">
                    <span class="dense-price">${formatMoney(item.price)}</span>
                    <div data-slot="${esc(item.id)}">
                      ${renderQtyControl(item.id, item.name, {
                        mini: true,
                        dataPayloadAttr: `data-item-id="${esc(item.id)}"`,
                      })}
                    </div>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="items-grid">
            ${items
              .map(
                (item) => `
                <article class="item-card">
                  <div class="item-info">
                    <div class="item-title-line">
                      <h4 class="item-name">${esc(item.name)}</h4>
                      ${item.badge ? `<span class="item-tag">${esc(item.badge)}</span>` : ""}
                    </div>
                    ${item.description ? `<p class="item-desc">${esc(item.description)}</p>` : ""}
                  </div>
                  <div class="item-side">
                    <span class="item-price">${formatMoney(item.price)}</span>
                    <div data-slot="${esc(item.id)}">
                      ${renderQtyControl(item.id, item.name, {
                        dataPayloadAttr: `data-item-id="${esc(item.id)}"`,
                      })}
                    </div>
                  </div>
                </article>
              `
              )
              .join("")}
          </div>
        `;
      }

      sectionsHtml.push(`
        <section class="menu-group" id="cat-${esc(cat.id)}">
          <div class="menu-group-box">
            <div class="menu-group-header">
              <div class="menu-group-title-wrap">
                ${CROWN_SVG}
                <h3 class="menu-group-title">${esc(cat.label)}</h3>
              </div>
              <span class="menu-group-count">${items.length} ${items.length === 1 ? "opción" : "opciones"}</span>
            </div>
            ${cat.note ? `<p class="menu-group-note">${esc(cat.note)}</p>` : ""}
            ${showBanner ? `<div class="cat-banner"><img src="${esc(cat.image)}" alt="${esc(cat.label)}" loading="eager" /></div>` : ""}
            ${bodyHtml}
          </div>
        </section>
      `);
    }

    if (hasSearch) {
      el.searchStatus.hidden = false;
      el.searchStatus.textContent =
        totalMatches === 0
          ? `No encontramos resultados para "${state.searchQuery.trim()}".`
          : `Mostrando ${totalMatches} ${totalMatches === 1 ? "resultado" : "resultados"} para "${state.searchQuery.trim()}"`;
    } else {
      el.searchStatus.hidden = true;
    }

    if (totalMatches === 0) {
      el.menuCatalog.innerHTML = `
        <div class="empty-search">
          <h3>Sin resultados</h3>
          <p>Intenta buscar otro ingrediente o plato (ej. pizza, suiza, patacón, pollo, Coca-Cola).</p>
          <button type="button" class="btn btn-primary" id="reset-search-btn">Ver toda la carta</button>
        </div>
      `;
      document.getElementById("reset-search-btn")?.addEventListener("click", () => {
        state.searchQuery = "";
        el.menuSearch.value = "";
        el.searchClearBtn.hidden = true;
        renderCatalog();
      });
    } else {
      el.menuCatalog.innerHTML = sectionsHtml.join("");
    }
  }

  function refreshItemSlots(cartKey) {
    // Actualizar slots de ítems estándar (promos, destacados, catálogo)
    const stdItem = findStandardItem(cartKey);
    if (stdItem) {
      const miniHtml = renderQtyControl(stdItem.id, stdItem.name, {
        mini: true,
        dataPayloadAttr: `data-item-id="${esc(stdItem.id)}"`,
      });
      const fullHtml = renderQtyControl(stdItem.id, stdItem.name, {
        dataPayloadAttr: `data-item-id="${esc(stdItem.id)}"`,
      });
      document.querySelectorAll(`[data-slot="${CSS.escape(cartKey)}"]`).forEach((slot) => {
        const isMini = Boolean(slot.closest(".promo-pill-card, .dense-row"));
        slot.innerHTML = isMini ? miniHtml : fullHtml;
      });
    }

    // Actualizar tarjeta de pizza si el cartKey corresponde a una pizza
    if (cartKey.includes("__")) {
      const pizzaId = cartKey.split("__")[0];
      const pizza = pizzas.find((p) => p.id === pizzaId);
      const card = document.getElementById(`pcard-${pizzaId}`);
      if (pizza && card) {
        card.innerHTML = renderPizzaCardInner(pizza);
      }
    }
  }

  // ===================================================================
  // Carrito y mensaje formateado de WhatsApp
  // ===================================================================
  function getMatchingPaymentAccount() {
    const method = state.paymentMethod.toLowerCase();
    return (business.paymentAccounts || []).find((acc) => {
      if (method.includes("nequi") && acc.id === "nequi") return true;
      if (method.includes("daviplata") && acc.id === "daviplata") return true;
      if (method.includes("bancolombia") && acc.id === "bancolombia") return true;
      return false;
    });
  }

  function buildOrderMessage() {
    const { entries, subtotal, deliveryFee, total } = getTotals();
    const lines = [];

    lines.push(`*NUEVO PEDIDO — ${business.name.toUpperCase()}*`);
    lines.push("━━━━━━━━━━━━━━━━");
    lines.push("*Detalle del pedido:*");
    entries.forEach((item) => {
      const suffix = item.variant ? ` (${item.variant})` : "";
      lines.push(`• ${item.qty}x ${item.name}${suffix} — ${formatMoney(item.unitPrice * item.qty)}`);
    });

    lines.push("");
    if (state.mode === "delivery") {
      lines.push(`*Entrega:* Domicilio (${formatMoney(deliveryFee)})`);
      lines.push(`*Dirección:* ${state.address.trim() || "(por confirmar)"}`);
    } else {
      lines.push("*Entrega:* Recoger en tienda (Gratis)");
    }

    if (state.customerName.trim()) {
      lines.push(`*Cliente:* ${state.customerName.trim()}`);
    }

    lines.push(`*Medio de pago:* ${state.paymentMethod}`);
    const acc = getMatchingPaymentAccount();
    if (acc) {
      lines.push(`_Cuenta: ${acc.provider} ${acc.number} (adjunto comprobante)_`);
    } else if (state.paymentMethod.toLowerCase().includes("efectivo") && state.cashChange.trim()) {
      lines.push(`*Paga con:* ${state.cashChange.trim()}`);
    }

    if (state.notes.trim()) {
      lines.push(`*Notas:* ${state.notes.trim()}`);
    }

    lines.push("");
    lines.push(`*Subtotal:* ${formatMoney(subtotal)}`);
    lines.push(
      state.mode === "delivery"
        ? `*Domicilio:* ${formatMoney(deliveryFee)}`
        : "*Domicilio:* Gratis"
    );
    lines.push(`*TOTAL A PAGAR: ${formatMoney(total)}*`);
    lines.push("━━━━━━━━━━━━━━━━");

    return lines.join("\n");
  }

  function bumpBadge() {
    el.headerCartCount.classList.remove("is-bump");
    void el.headerCartCount.offsetWidth;
    el.headerCartCount.classList.add("is-bump");
    setTimeout(() => el.headerCartCount.classList.remove("is-bump"), 220);
  }

  function updatePaymentBox() {
    const acc = getMatchingPaymentAccount();
    const isCash = state.paymentMethod.toLowerCase().includes("efectivo");

    if (acc) {
      el.paymentAccountBox.hidden = false;
      el.payAccLabel.textContent = `${acc.provider} · ${acc.accountTitle}`;
      el.payAccNumber.textContent = acc.number;
      el.payAccCopyBtn.dataset.copy = acc.copyValue;
      el.payAccCopyBtn.dataset.copyLabel = acc.provider;
    } else {
      el.paymentAccountBox.hidden = true;
    }

    el.cashChangeGroup.hidden = !isCash;
  }

  function renderCartUI() {
    const { entries, itemCount, subtotal, deliveryFee, total } = getTotals();

    el.headerCartCount.textContent = String(itemCount);
    el.cartHeaderSub.textContent =
      itemCount === 0
        ? "0 productos seleccionados"
        : `${itemCount} ${itemCount === 1 ? "producto seleccionado" : "productos seleccionados"}`;

    const hasItems = itemCount > 0;
    el.mobileCartBar.hidden = !hasItems;
    el.mobileCartCount.textContent = String(itemCount);
    el.mobileCartTotal.textContent = formatMoney(subtotal);
    document.body.classList.toggle("has-mobile-bar", hasItems);

    el.cartEmpty.hidden = hasItems;
    el.cartFilled.hidden = !hasItems;
    el.cartFooter.hidden = !hasItems;
    el.clearCartBtn.hidden = !hasItems;

    if (!hasItems) return;

    el.cartItems.innerHTML = entries
      .map(
        (item) => `
        <li class="cart-item">
          <div class="cart-item-top">
            <div>
              <p class="cart-item-name">${esc(item.name)}</p>
              ${item.variant ? `<span class="cart-item-variant">${esc(item.variant)}</span>` : ""}
            </div>
            <button type="button" class="cart-item-remove" data-cart-remove="${esc(item.key)}" aria-label="Eliminar ${esc(item.name)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              </svg>
            </button>
          </div>
          <div class="cart-item-bottom">
            <div class="card-stepper">
              <button type="button" class="stepper-btn" data-cart-dec="${esc(item.key)}" aria-label="Restar ${esc(item.name)}">−</button>
              <span class="stepper-qty">${item.qty}</span>
              <button type="button" class="stepper-btn" data-cart-inc="${esc(item.key)}" aria-label="Sumar ${esc(item.name)}">+</button>
            </div>
            <span class="cart-item-total">${formatMoney(item.unitPrice * item.qty)}</span>
          </div>
        </li>
      `
      )
      .join("");

    const isDelivery = state.mode === "delivery";
    el.modeDeliveryBtn.classList.toggle("is-active", isDelivery);
    el.modeDeliveryBtn.setAttribute("aria-checked", String(isDelivery));
    el.modePickupBtn.classList.toggle("is-active", !isDelivery);
    el.modePickupBtn.setAttribute("aria-checked", String(!isDelivery));
    el.deliveryFields.hidden = !isDelivery;
    el.pickupInfoBox.hidden = isDelivery;

    updatePaymentBox();

    el.summarySubtotal.textContent = formatMoney(subtotal);
    el.summaryDeliveryLabel.textContent = isDelivery ? "Domicilio" : "Entrega";
    el.summaryDelivery.textContent = isDelivery ? formatMoney(deliveryFee) : "Gratis";
    el.summaryTotal.textContent = formatMoney(total);

    el.waPreviewBox.textContent = buildOrderMessage();
  }

  function addItemToCart(payload, notify = true) {
    const existing = state.cart[payload.key];
    if (existing) {
      existing.qty = Math.min(99, existing.qty + 1);
    } else {
      state.cart[payload.key] = { ...payload, qty: 1 };
    }
    saveCart();
    refreshItemSlots(payload.key);
    renderCartUI();
    bumpBadge();
    if (notify) {
      showToast(`${payload.name} agregado`);
    }
  }

  function changeCartQty(cartKey, delta) {
    const existing = state.cart[cartKey];
    if (!existing) return;
    const next = existing.qty + delta;
    if (next <= 0) {
      delete state.cart[cartKey];
    } else {
      existing.qty = Math.min(99, next);
    }
    saveCart();
    refreshItemSlots(cartKey);
    renderCartUI();
    if (delta > 0) bumpBadge();
  }

  function removeCartKey(cartKey) {
    if (!state.cart[cartKey]) return;
    delete state.cart[cartKey];
    saveCart();
    refreshItemSlots(cartKey);
    renderCartUI();
  }

  function clearCart() {
    const keys = Object.keys(state.cart);
    state.cart = {};
    saveCart();
    keys.forEach(refreshItemSlots);
    renderCatalog();
    renderPromosQuick();
    renderFeatured();
    renderCartUI();
    showToast("Pedido vaciado");
  }

  // ===================================================================
  // Drawer control
  // ===================================================================
  function openDrawer() {
    state.isDrawerOpen = true;
    el.cartOverlay.hidden = false;
    el.cartDrawer.hidden = false;
    el.openCartBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
    requestAnimationFrame(() => {
      el.cartOverlay.classList.add("is-open");
      el.cartDrawer.classList.add("is-open");
    });
  }

  function closeDrawer() {
    state.isDrawerOpen = false;
    el.cartOverlay.classList.remove("is-open");
    el.cartDrawer.classList.remove("is-open");
    el.openCartBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
    setTimeout(() => {
      if (!state.isDrawerOpen) {
        el.cartOverlay.hidden = true;
        el.cartDrawer.hidden = true;
      }
    }, 280);
  }

  // ===================================================================
  // Eventos
  // ===================================================================
  function bindEvents() {
    window.addEventListener(
      "scroll",
      () => el.siteHeader.classList.toggle("is-scrolled", window.scrollY > 12),
      { passive: true }
    );

    el.headerSearchBtn.addEventListener("click", () => {
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => el.menuSearch.focus({ preventScroll: true }), 260);
    });

    el.openCartBtn.addEventListener("click", openDrawer);
    el.mobileCartOpenBtn.addEventListener("click", openDrawer);
    el.closeCartBtn.addEventListener("click", closeDrawer);
    el.cartOverlay.addEventListener("click", closeDrawer);
    el.clearCartBtn.addEventListener("click", clearCart);
    el.cartBrowseBtn.addEventListener("click", () => {
      closeDrawer();
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.isDrawerOpen) closeDrawer();
    });

    // Búsqueda instantánea
    el.menuSearch.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      el.searchClearBtn.hidden = !state.searchQuery;
      renderCatalog();
    });

    el.searchClearBtn.addEventListener("click", () => {
      state.searchQuery = "";
      el.menuSearch.value = "";
      el.searchClearBtn.hidden = true;
      el.menuSearch.focus();
      renderCatalog();
    });

    // Tabs de categorías
    el.menuTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn[data-category]");
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      state.searchQuery = "";
      el.menuSearch.value = "";
      el.searchClearBtn.hidden = true;
      renderTabs();
      renderCatalog();
      // Auto-centrar tab seleccionada en pantallas móviles
      const activeBtn = el.menuTabs.querySelector(".tab-btn.is-active");
      activeBtn?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });

    // Delegación global de acciones (agregar, tamaños, copiar, saltar categoría)
    document.addEventListener("click", (e) => {
      // Botones Copiar (cuentas bancarias / Nequi / Daviplata)
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyToClipboard(copyBtn.dataset.copy, copyBtn.dataset.copyLabel || "Dato");
        return;
      }

      // Saltar a categoría desde footer o destacados
      const jump = e.target.closest("[data-jump-category]");
      if (jump) {
        state.activeCategory = jump.dataset.jumpCategory;
        state.searchQuery = "";
        el.menuSearch.value = "";
        el.searchClearBtn.hidden = true;
        renderTabs();
        renderCatalog();
        const activeBtn = el.menuTabs.querySelector(".tab-btn.is-active");
        activeBtn?.scrollIntoView({ inline: "center", block: "nearest" });
        return;
      }

      // Selección de tamaño de pizza
      const sizeBtn = e.target.closest("[data-pizza-size][data-pizza-id]");
      if (sizeBtn) {
        const { pizzaId, pizzaSize } = sizeBtn.dataset;
        if (!pizzaSelection[pizzaId]) pizzaSelection[pizzaId] = { size: pizzaSize, border: false };
        pizzaSelection[pizzaId].size = pizzaSize;
        const pizza = pizzas.find((p) => p.id === pizzaId);
        const card = document.getElementById(`pcard-${pizzaId}`);
        if (pizza && card) card.innerHTML = renderPizzaCardInner(pizza);
        return;
      }

      // Agregar pizza con variante seleccionada
      const pizzaAdd = e.target.closest("[data-pizza-add]");
      if (pizzaAdd) {
        const pizzaId = pizzaAdd.dataset.pizzaAdd;
        const pizza = pizzas.find((p) => p.id === pizzaId);
        if (!pizza) return;
        const sel = pizzaSelection[pizzaId] || { size: "personal", border: false };
        addItemToCart(buildPizzaCartPayload(pizza, sel.size, sel.border));
        return;
      }

      // Agregar ítem estándar (o pizza especial)
      const itemAdd = e.target.closest("[data-item-id]");
      if (itemAdd) {
        const item = findStandardItem(itemAdd.dataset.itemId);
        if (!item) return;
        const catLabel = item.category === "pizzas" ? "Pizza Especial" : "";
        addItemToCart({
          key: item.id,
          name: item.category === "pizzas" ? `Pizza ${item.name}` : item.name,
          variant: catLabel,
          unitPrice: item.price,
        });
        return;
      }

      // Stepper + / - / Eliminar
      const inc = e.target.closest("[data-cart-inc]");
      if (inc) {
        changeCartQty(inc.dataset.cartInc, 1);
        return;
      }

      const dec = e.target.closest("[data-cart-dec]");
      if (dec) {
        changeCartQty(dec.dataset.cartDec, -1);
        return;
      }

      const rem = e.target.closest("[data-cart-remove]");
      if (rem) {
        removeCartKey(rem.dataset.cartRemove);
      }
    });

    // Toggle borde de queso en pizzas
    document.addEventListener("change", (e) => {
      const borderCheck = e.target.closest("[data-pizza-border]");
      if (!borderCheck) return;
      const pizzaId = borderCheck.dataset.pizzaBorder;
      if (!pizzaSelection[pizzaId]) pizzaSelection[pizzaId] = { size: "personal", border: false };
      pizzaSelection[pizzaId].border = borderCheck.checked;
      const pizza = pizzas.find((p) => p.id === pizzaId);
      const card = document.getElementById(`pcard-${pizzaId}`);
      if (pizza && card) card.innerHTML = renderPizzaCardInner(pizza);
    });

    // Modalidad entrega
    const setMode = (mode) => {
      state.mode = mode;
      if (mode === "pickup") {
        el.addressError.hidden = true;
        el.deliveryAddressInput.classList.remove("is-invalid");
      }
      renderCartUI();
    };
    el.modeDeliveryBtn.addEventListener("click", () => setMode("delivery"));
    el.modePickupBtn.addEventListener("click", () => setMode("pickup"));

    // Campos del formulario
    el.customerNameInput.addEventListener("input", (e) => {
      state.customerName = e.target.value;
      el.waPreviewBox.textContent = buildOrderMessage();
    });
    el.deliveryAddressInput.addEventListener("input", (e) => {
      state.address = e.target.value;
      if (state.address.trim()) {
        el.addressError.hidden = true;
        el.deliveryAddressInput.classList.remove("is-invalid");
      }
      el.waPreviewBox.textContent = buildOrderMessage();
    });
    el.paymentMethodSelect.addEventListener("change", (e) => {
      state.paymentMethod = e.target.value;
      updatePaymentBox();
      el.waPreviewBox.textContent = buildOrderMessage();
    });
    el.cashChangeInput.addEventListener("input", (e) => {
      state.cashChange = e.target.value;
      el.waPreviewBox.textContent = buildOrderMessage();
    });
    el.orderNotesInput.addEventListener("input", (e) => {
      state.notes = e.target.value;
      el.waPreviewBox.textContent = buildOrderMessage();
    });

    // Enviar pedido por WhatsApp
    el.sendWaBtn.addEventListener("click", () => {
      if (getTotals().itemCount === 0) return;
      if (state.mode === "delivery" && !state.address.trim()) {
        el.addressError.hidden = false;
        el.deliveryAddressInput.classList.add("is-invalid");
        el.deliveryAddressInput.focus();
        el.deliveryAddressInput.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      const url = buildWhatsAppUrl(buildOrderMessage());
      window.open(url, "_blank", "noopener,noreferrer");
      showToast("Abriendo WhatsApp con tu pedido...");
    });

    el.copyMsgBtn.addEventListener("click", () => {
      copyToClipboard(buildOrderMessage(), "Mensaje");
    });
  }

  // Inicialización
  hydrateStatic();
  renderPromosQuick();
  renderFeatured();
  renderTabs();
  renderCatalog();
  renderCartUI();
  bindEvents();
})();
