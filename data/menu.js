/**
 * =====================================================================
 *  LA QUINTA PORRA — CARTA COMPLETA Y CONFIGURACIÓN EDITABLE
 * =====================================================================
 *  Datos adaptados fielmente de las imágenes del menú real.
 *  Edita este único archivo para actualizar precios, productos, horarios,
 *  costo de domicilio, zonas, WhatsApp o cuentas de pago.
 * =====================================================================
 */

window.RESTAURANT_DATA = {
  business: {
    name: "La Quinta Porra",
    shortName: "La Quinta Porra",
    foodType: "Pizzas · Hamburguesas · Comida rápida",
    cityZone: "Ciudad / Barrio (Editable)",
    address: "Calle Principal #12-34 (dirección editable)",
    schedule: "Mar a Dom · 12:00 pm – 10:00 pm",
    closedDay: "Promos de Lunes a Viernes",
    // WhatsApp para recibir pedidos (solo dígitos con código de país 57)
    whatsapp: "573045372464",
    whatsappDisplay: "+57 304 537 2464",
    // Costo de domicilio de ejemplo en COP
    deliveryFee: 3000,
    deliveryTime: "25–45 min",
    pickupTime: "15–25 min",
    currencySymbol: "$",
    locale: "es-CO",
    logoImage: "assets/images/logo-la-quinta-porra.png",
    heroImage: "assets/images/pizza-quinta.jpg",
    heroImageAlt: "Pizza 5ta Porra recién horneada con butifarra, pepperoni, tocino y maíz",
    heroHeadline: "Tu menú favorito, listo para pedir desde el celular.",
    heroSubheadline:
      "Pizzas con borde de queso, hamburguesas, perros, salchipapas, desgranados, patacones y más. Arma tu pedido y envíalo directo por WhatsApp.",
    quickChatMessage:
      "Hola, vengo de la página web de La Quinta Porra y tengo una consulta sobre el menú.",
    deliveryZones: [
      "Zona Centro",
      "Sector Norte",
      "La Floresta",
      "El Parque",
      "San Martín",
    ],
    // Medios de pago reales extraídos del menú
    paymentAccounts: [
      {
        id: "nequi",
        label: "Nequi",
        provider: "Nequi / Daviplata",
        accountTitle: "Número celular",
        number: "301 743 7688",
        copyValue: "3017437688",
      },
      {
        id: "daviplata",
        label: "Daviplata",
        provider: "Daviplata / Nequi",
        accountTitle: "Número celular",
        number: "301 743 7688",
        copyValue: "3017437688",
      },
      {
        id: "bancolombia",
        label: "Transferencia Bancolombia",
        provider: "Bancolombia",
        accountTitle: "Cuenta de ahorros",
        number: "769 000430-62",
        copyValue: "76900043062",
      },
    ],
    paymentMethods: [
      "Nequi",
      "Daviplata",
      "Transferencia Bancolombia",
      "Efectivo",
    ],
    social: {
      instagram: "https://instagram.com/",
      instagramHandle: "@laquintaporra",
      facebook: "https://facebook.com/",
      tiktok: "https://tiktok.com/",
      mapsUrl: "https://maps.google.com/",
    },
    demoNotice: "Menú y precios adaptados de la carta oficial · Fotos de referencia",
  },

  // Orden de las categorías en la barra de navegación móvil
  categories: [
    { id: "promos", label: "Promos L-V", shortLabel: "Promos", image: "assets/images/combo-quinta.jpg" },
    { id: "pizzas", label: "Pizzas", shortLabel: "Pizzas", image: "assets/images/pizza-quinta.jpg" },
    { id: "hamburguesas", label: "Hamburguesas", shortLabel: "Burgers", image: "assets/images/burger-brutal.jpg" },
    { id: "perros", label: "Perros", shortLabel: "Perros", image: "assets/images/perro-especial.jpg" },
    { id: "salchipapas", label: "Salchipapas", shortLabel: "Salchipapas", image: "assets/images/salchipapa-brava.jpg" },
    { id: "sandwiches", label: "Sándwiches", shortLabel: "Sándwiches", image: "assets/images/sandwich-tropical.jpg" },
    { id: "patacones", label: "Patacones", shortLabel: "Patacones", image: "assets/images/patacon-quinta.jpg" },
    { id: "combos", label: "Combos", shortLabel: "Combos", image: "assets/images/combo-parche.jpg" },
    { id: "picadas", label: "Picadas", shortLabel: "Picadas", image: "assets/images/picada-casa.jpg" },
    { id: "desgranados", label: "Desgranados", shortLabel: "Desgranados", image: "assets/images/desgranado-porrazo.jpg" },
    { id: "asados", label: "Asados", shortLabel: "Asados", image: "assets/images/picada-casa.jpg", note: "Todos acompañados de papas a la francesa o bollo + ensalada" },
    { id: "mas-platos", label: "Más platos", shortLabel: "Más platos", image: "assets/images/combo-dog.jpg" },
    { id: "adicionales", label: "Adicionales", shortLabel: "Adicionales", compact: true },
    { id: "bebidas", label: "Bebidas", shortLabel: "Bebidas", compact: true },
  ],

  // 4 platos estrella para el carrusel / bloque visual "Los más pedidos"
  featuredIds: [
    "pizza-5ta-porra",
    "burger-quinta-porra",
    "desg-el-porrazo",
    "salchi-5ta-porra",
  ],

  // Configuración de tamaños y borde de queso para las 16 pizzas clásicas
  pizzaConfig: {
    sizes: [
      { key: "porcion", label: "Porción", slices: "4 porc.", borderPrice: 3000 },
      { key: "personal", label: "Personal", slices: "8 porc.", borderPrice: 9000 },
      { key: "small", label: "Small", slices: "8 porc.", borderPrice: 12000 },
      { key: "medium", label: "Medium", slices: "10 porc.", borderPrice: 14000 },
      { key: "large", label: "Large", slices: "12 porc.", borderPrice: 16000 },
    ],
    defaultSize: "personal",
  },

  // Pizzas clásicas (tienen selector interactivo de 5 tamaños + borde de queso)
  pizzas: [
    {
      id: "pizza-jamon",
      name: "Jamón",
      description: "Clásica con salsa de la casa, queso mozzarella fundido y jamón.",
      prices: { porcion: 12000, personal: 24000, small: 35000, medium: 42000, large: 51000 },
    },
    {
      id: "pizza-salami",
      name: "Salami",
      description: "Salsa de la casa, mozzarella y lonchas de salami.",
      prices: { porcion: 12000, personal: 24000, small: 35000, medium: 42000, large: 51000 },
    },
    {
      id: "pizza-pepperoni",
      name: "Pepperoni",
      description: "Salsa de la casa, mozzarella fundida y pepperoni crocante.",
      prices: { porcion: 12000, personal: 24000, small: 35000, medium: 42000, large: 51000 },
    },
    {
      id: "pizza-vegetariana",
      name: "Vegetariana",
      description: "Mezcla fresca de vegetales seleccionados sobre queso mozzarella.",
      prices: { porcion: 12000, personal: 24000, small: 35000, medium: 42000, large: 51000 },
    },
    {
      id: "pizza-hawaiana",
      name: "Hawaiana",
      description: "Jamón, piña dulce y queso mozzarella fundido.",
      prices: { porcion: 14000, personal: 25000, small: 36000, medium: 43000, large: 52000 },
    },
    {
      id: "pizza-pollo-champinones",
      name: "Pollo & Champiñones",
      description: "Pechuga de pollo jugosa con champiñones frescos y mozzarella.",
      prices: { porcion: 14000, personal: 28000, small: 40000, medium: 48000, large: 58000 },
    },
    {
      id: "pizza-3-carnes",
      name: "3 Carnes",
      description: "Salami, jamón y pepperoni.",
      prices: { porcion: 14000, personal: 28000, small: 40000, medium: 48000, large: 58000 },
    },
    {
      id: "pizza-costena",
      name: "Costeña",
      description: "Butifarra, chorizo, maíz, pimentón y cebolla.",
      prices: { porcion: 14000, personal: 28000, small: 40000, medium: 48000, large: 58000 },
    },
    {
      id: "pizza-hawaiana-pollo",
      name: "Hawaiana Pollo",
      description: "Pollo, jamón, piña dulce y queso mozzarella.",
      prices: { porcion: 14000, personal: 28000, small: 40000, medium: 48000, large: 58000 },
    },
    {
      id: "pizza-pepperoni-pina",
      name: "Pepperoni – Piña",
      description: "Contraste dulce y salado de pepperoni con piña caramelizada.",
      prices: { porcion: 14000, personal: 28000, small: 40000, medium: 48000, large: 58000 },
    },
    {
      id: "pizza-5ta-porra",
      name: "5ta Porra",
      description: "Butifarra, chorizo, salami, pepperoni, tocino y maíz.",
      badge: "La de la casa",
      image: "assets/images/pizza-quinta.jpg",
      prices: { porcion: 14000, personal: 30000, small: 42000, medium: 50000, large: 60000 },
    },
    {
      id: "pizza-miel-mostaza",
      name: "Miel Mostaza",
      description: "Butifarra, chorizo, salami, pepperoni, tocino y maíz con toque miel mostaza.",
      prices: { porcion: 14000, personal: 28000, small: 40000, medium: 48000, large: 58000 },
    },
    {
      id: "pizza-mexicana",
      name: "Mexicana",
      description: "Carne molida, nachos, guacamole y salsa picante.",
      prices: { porcion: 14000, personal: 28000, small: 40000, medium: 48000, large: 58000 },
    },
    {
      id: "pizza-hawaiana-pollo-bbq",
      name: "Hawaiana – Pollo – BBQ",
      description: "Pollo, jamón, piña y baño de salsa BBQ.",
      prices: { porcion: 14000, personal: 28000, small: 40000, medium: 48000, large: 58000 },
    },
    {
      id: "pizza-especial",
      name: "Especial",
      description: "Salami, jamón, pollo, salchicha ranchera, pimentón y cebolla.",
      badge: "Favorita",
      prices: { porcion: 14000, personal: 30000, small: 42000, medium: 50000, large: 60000 },
    },
    {
      id: "pizza-suiza",
      name: "Suiza",
      description: "Salchicha suiza premium y queso mozzarella gratinado.",
      prices: { porcion: 14000, personal: 28000, small: 40000, medium: 48000, large: 58000 },
    },
  ],

  // Pizzas especiales (franja verde oscura de la carta)
  specialPizzas: [
    {
      id: "pizza-esp-carnivora-bbq",
      category: "pizzas",
      name: "Carnívora BBQ",
      description: "Pulled pork, pepperoni, chorizo santarrosano. Salsa BBQ.",
      price: 30000,
      badge: "Especial",
    },
    {
      id: "pizza-esp-alfredo",
      category: "pizzas",
      name: "Alfredo",
      description: "Pollo Alfredo, salchicha ranchera, pepperoni, pimentón, cebolla y salsa legendaria.",
      price: 30000,
      badge: "Especial",
    },
    {
      id: "pizza-esp-marinera",
      category: "pizzas",
      name: "Marinera",
      description: "Camarones salteados y palmitos de cangrejo fundidos en queso.",
      price: 32000,
      badge: "Especial",
    },
  ],

  // Resto de productos del menú real
  products: [
    // ── PROMOS DE LUNES A VIERNES ─────────────────────────────────────
    {
      id: "promo-2-perros",
      category: "promos",
      name: "2 Perros Sencillos",
      description: "Promo válida de lunes a viernes.",
      price: 15000,
      badge: "Promo L-V",
    },
    {
      id: "promo-2-salchipapas",
      category: "promos",
      name: "2 Salchipapas Sencillas",
      description: "Promo válida de lunes a viernes.",
      price: 22000,
      badge: "Promo L-V",
    },
    {
      id: "promo-pizza-porcion-gaseosa",
      category: "promos",
      name: "Pizzas porción seleccionadas + Gaseosa",
      description: "Promo válida de lunes a viernes. Indica el sabor en las notas.",
      price: 12000,
      badge: "Promo L-V",
    },

    // ── HAMBURGUESAS ──────────────────────────────────────────────────
    {
      id: "burger-bacana",
      category: "hamburguesas",
      name: "Bacana",
      description:
        "Pan brioche dorado, carne Angus de 150g, mozzarella fundida, tocineta en BBQ, cebolla caramelizada al vino tinto, relish de pepinillos picante, salsa chipotle y de la casa.",
      price: 24000,
      badge: "Angus 150g",
    },
    {
      id: "burger-clasica",
      category: "hamburguesas",
      name: "Clásica",
      description:
        "Carne de res o pollo, queso mozzarella, lechuga, tomate, cebolla grille. Salsa tártara y salsa BBQ.",
      price: 19000,
    },
    {
      id: "burger-queen",
      category: "hamburguesas",
      name: "Queen Burger",
      description:
        "Pan finas hierbas, doble carne, pulled pork BBQ, queso cheddar, cebolla caramelizada, aros de cebolla y nuestra salsa de tocineta.",
      price: 28000,
      badge: "Doble carne",
    },
    {
      id: "burger-italiana",
      category: "hamburguesas",
      name: "Italiana",
      description:
        "Carne de res, queso mozzarella, lechuga, tomate, jamón, tocino; toppings de piña y tocineta caramelizada. Salsa de ajo y pimentón.",
      price: 23000,
    },
    {
      id: "burger-quinta-porra",
      category: "hamburguesas",
      name: "Quinta Porra",
      description:
        "Carne de res, queso mozzarella, jamón, tocino, pepperoni, lechuga, tomate, aros de cebolla y cebolla caramelizada. Salsa de ajo y tocineta.",
      price: 25000,
      badge: "La de la casa",
      image: "assets/images/burger-brutal.jpg",
    },
    {
      id: "burger-cuarajo-y-que",
      category: "hamburguesas",
      name: "Cuarajo y Que",
      description:
        "Carne de res, queso frito, lechuga, tomate, cebolla caramelizada, papa chongo. Salsa de ajo y salsa tocineta.",
      price: 23000,
    },
    {
      id: "burger-alfredo",
      category: "hamburguesas",
      name: "Alfredo",
      description:
        "Carne de res, pollo Alfredo, queso cheddar, aros de cebolla. Salsa legendaria y salsa BBQ.",
      price: 24000,
    },
    {
      id: "burger-explosiva",
      category: "hamburguesas",
      name: "Explosiva",
      description:
        "Mayonesa de parmesano, guacamole, carne de res, chorizo artesanal y cebolla caramelizada en vino tinto.",
      price: 26000,
      badge: "Recomendada",
    },

    // ── PERROS ────────────────────────────────────────────────────────
    { id: "perro-sencillo", category: "perros", name: "Sencillo", description: "Clásico perro caliente con salsas y papa fosforito.", price: 9000 },
    { id: "perro-plancha", category: "perros", name: "A la plancha", description: "Salchicha asada a la plancha con salsas de la casa.", price: 10000 },
    { id: "perro-gemelo", category: "perros", name: "Gemelo", description: "Doble salchicha con queso y salsas de la casa.", price: 12000 },
    { id: "perro-italiano", category: "perros", name: "Italiano", description: "Toque italiano con embutidos y salsas especiales.", price: 12000 },
    { id: "perro-ranchero", category: "perros", name: "Ranchero", description: "Con salchicha ranchera a la plancha.", price: 13000 },
    { id: "perro-buti-chori", category: "perros", name: "Buti-Chori", description: "Combinación costeña de butifarra y chorizo.", price: 12000 },
    { id: "perro-suizo", category: "perros", name: "Suizo", description: "Salchicha suiza premium y queso fundido.", price: 18000 },
    { id: "perro-hawaiano", category: "perros", name: "Hawaiano", description: "Con jamón, piña y queso fundido.", price: 13000 },
    {
      id: "perro-5ta-porra",
      category: "perros",
      name: "5ta Porra",
      description: "Carne, pollo, tocino, salami, pepperoni y jamón.",
      price: 22000,
      badge: "Especial",
    },
    {
      id: "perro-legendario-gourmet",
      category: "perros",
      name: "Legendario Gourmet",
      description: "Salchicha suiza, pollo Alfredo. Salsa tártara, salsa piña y salsa legendaria.",
      price: 22000,
      badge: "Gourmet",
    },

    // ── SALCHIPAPAS ───────────────────────────────────────────────────
    { id: "salchi-sencilla", category: "salchipapas", name: "Sencilla", description: "Papas a la francesa con salchicha y salsas.", price: 14000 },
    { id: "salchi-ranchera", category: "salchipapas", name: "Ranchera", description: "Papas a la francesa con salchicha ranchera.", price: 17000 },
    { id: "salchi-especial", category: "salchipapas", name: "Especial", description: "Salchipapa especial de la casa con queso y salsas.", price: 17000 },
    { id: "salchi-carne", category: "salchipapas", name: "Carne", description: "Con carne desmechada o a la plancha.", price: 21000 },
    { id: "salchi-pollo", category: "salchipapas", name: "Pollo", description: "Con pechuga de pollo sazonada.", price: 21000 },
    { id: "salchi-mixta", category: "salchipapas", name: "Mixta", description: "Pollo y carne sobre papas crocantes.", price: 22000 },
    { id: "salchi-suiza", category: "salchipapas", name: "Suiza", description: "Con salchicha suiza y queso fundido.", price: 22000 },
    { id: "salchi-bff", category: "salchipapas", name: "BFF", description: "Ideal para compartir entre dos.", price: 24000, badge: "Para 2" },
    {
      id: "salchi-tres-mosqueteros",
      category: "salchipapas",
      name: "Tres Mosqueteros",
      description: "Chorizo, butifarra, salchicha sencilla, carne y pollo.",
      price: 38000,
      badge: "Para compartir",
    },
    {
      id: "salchi-zipote-combo",
      category: "salchipapas",
      name: "Zipote Combo",
      description: "Chorizo, butifarra, salchicha sencilla, carne y pollo.",
      price: 55000,
      badge: "Familiar",
    },
    {
      id: "salchi-5ta-porra",
      category: "salchipapas",
      name: "5ta Porra",
      description: "Chorizo, butifarra, ranchera, salchicha sencilla, carne, pollo, tocino y jamón.",
      price: 65000,
      badge: "Mega",
      image: "assets/images/salchipapa-brava.jpg",
    },

    // ── SÁNDWICHES ────────────────────────────────────────────────────
    {
      id: "sand-jamon",
      category: "sandwiches",
      name: "Jamón",
      description: "Jamón, lechuga, tomate, pimentón, pepinillo, salsa ranch y chipotle.",
      price: 13000,
    },
    {
      id: "sand-italiano",
      category: "sandwiches",
      name: "Italiano",
      description: "Jamón, salami, pepperoni, lechuga, tomate, pimentón, pepinillo, salsa ranch y chipotle.",
      price: 16000,
    },
    {
      id: "sand-pollo",
      category: "sandwiches",
      name: "Pollo",
      description: "Pollo, lechuga, tomate, pimentón, pepinillo, salsa ranch y chipotle.",
      price: 19000,
    },
    {
      id: "sand-5ta-porra",
      category: "sandwiches",
      name: "5ta Porra",
      description: "Jamón, pepperoni, salami, tocino, maíz, suiza, lechuga, tomate, pimentón, pepinillo, salsa ranch y chipotle.",
      price: 22000,
      badge: "La de la casa",
    },
    {
      id: "sand-tropical",
      category: "sandwiches",
      name: "Tropical",
      description: "Pan italiano, chorizo santarrosano, pulled pork, maíz. Salsa BBQ y chipotle. Acompañado de papas a la francesa.",
      price: 26000,
      badge: "Con papas",
    },

    // ── PATACONES ─────────────────────────────────────────────────────
    {
      id: "pata-sencillo",
      category: "patacones",
      name: "Sencillo",
      description: "Salchicha sencilla, pimentón, cebolla y maíz.",
      price: 17000,
    },
    {
      id: "pata-ranchero",
      category: "patacones",
      name: "Ranchero",
      description: "Salchicha ranchera, pimentón, cebolla y maíz.",
      price: 19000,
    },
    {
      id: "pata-costeno",
      category: "patacones",
      name: "Costeño",
      description: "Chorizo, butifarra, pimentón, cebolla y maíz.",
      price: 19000,
    },
    {
      id: "pata-suizo",
      category: "patacones",
      name: "Suizo",
      description: "Salchicha suiza, pimentón, cebolla y maíz.",
      price: 20000,
    },
    {
      id: "pata-mixto",
      category: "patacones",
      name: "Mixto",
      description: "2 ingredientes al gusto, pimentón, cebolla y maíz.",
      price: 22000,
    },
    {
      id: "pata-5ta-porra",
      category: "patacones",
      name: "5ta Porra",
      description: "Chorizo, butifarra, ranchera, pepperoni, salami, tocino, jamón, pimentón, cebolla y maíz.",
      price: 24000,
      badge: "La de la casa",
    },

    // ── COMBOS ────────────────────────────────────────────────────────
    { id: "combo-1", category: "combos", name: "Combo #1", description: "Perro sencillo + papas + gaseosa.", price: 13000 },
    { id: "combo-2", category: "combos", name: "Combo #2", description: "Salchipapa senc. + gaseosa.", price: 14000 },
    { id: "combo-3", category: "combos", name: "Combo #3", description: "Sándwich jamón + papas + gaseosa.", price: 16000 },
    { id: "combo-4", category: "combos", name: "Combo #4", description: "Burger carne + papas + gaseosa.", price: 19000, badge: "Popular" },
    { id: "combo-combito-burger", category: "combos", name: "Combito Burger", description: "4 mini burgers de la casa.", price: 36000, badge: "Para compartir" },

    // ── PICADAS ───────────────────────────────────────────────────────
    { id: "picada-combinada", category: "picadas", name: "Combinada", description: "Chorizo y butifarra.", price: 17000 },
    { id: "picada-mixta", category: "picadas", name: "Mixta", description: "Pollo y carne.", price: 20000 },
    { id: "picada-5ta-porra", category: "picadas", name: "5ta Porra", description: "Carne, pollo, chorizo y butifarra.", price: 25000, badge: "Recomendada" },
    {
      id: "picada-de-la-casa",
      category: "picadas",
      name: "De la Casa",
      description: "Lomo de cerdo, carne de res, chorizo especial, pechuga, lechuga, tomate, cascos de papa, yuca, arepita asada y papas a la francesa.",
      price: 42000,
      badge: "Para compartir",
    },

    // ── DESGRANADOS ───────────────────────────────────────────────────
    { id: "desg-sencillo", category: "desgranados", name: "Sencillo", description: "Maíz desgranado gratinado con queso y salsas.", price: 17000 },
    { id: "desg-ranchero", category: "desgranados", name: "Ranchero", description: "Con salchicha ranchera y queso fundido.", price: 20000 },
    { id: "desg-pollo", category: "desgranados", name: "Pollo", description: "Con pollo desmechado o salteado y queso.", price: 24000 },
    { id: "desg-carne", category: "desgranados", name: "Carne", description: "Con carne seleccionada y queso fundido.", price: 24000 },
    { id: "desg-mixto", category: "desgranados", name: "Mixto", description: "Carne y pollo.", price: 26000 },
    { id: "desg-costeno", category: "desgranados", name: "Costeño", description: "Chorizo y butifarra.", price: 20000 },
    { id: "desg-suizo", category: "desgranados", name: "Suizo", description: "Con salchicha suiza premium.", price: 24000 },
    {
      id: "desg-tres-mosqueteros",
      category: "desgranados",
      name: "Tres Mosqueteros",
      description: "Chorizo, butifarra, salchicha sencilla, carne y pollo.",
      price: 46000,
      badge: "Para compartir",
    },
    {
      id: "desg-zipote-combo",
      category: "desgranados",
      name: "Zipote Combo",
      description: "Chorizo, butifarra, salchicha sencilla, carne y pollo.",
      price: 60000,
      badge: "Familiar",
    },
    {
      id: "desg-bff",
      category: "desgranados",
      name: "BFF",
      description: "Chorizo, butifarra y salchicha sencilla.",
      price: 33000,
      badge: "Para 2",
    },
    {
      id: "desg-5ta-porra",
      category: "desgranados",
      name: "5ta Porra",
      description: "Chorizo, butifarra, ranchera, salchicha sencilla, carne, pollo, tocino y jamón.",
      price: 75000,
      badge: "Mega",
    },
    {
      id: "desg-el-porrazo",
      category: "desgranados",
      name: "El Porrazo",
      description:
        "Chorizo santarrosano, ranchera, cerdo y cebolla crispy. Salsa tártara, piña y BBQ. Pídelo con papas o bollo limpio.",
      price: 28000,
      badge: "Imperdible",
      image: "assets/images/desgranado-porrazo.jpg",
    },

    // ── ASADOS ────────────────────────────────────────────────────────
    { id: "asado-carne", category: "asados", name: "Carne", description: "Acompañado de papas a la francesa o bollo + ensalada.", price: 30000 },
    { id: "asado-pechuga", category: "asados", name: "Pechuga", description: "Acompañada de papas a la francesa o bollo + ensalada.", price: 28000 },
    { id: "asado-lomo-cerdo", category: "asados", name: "Lomo de Cerdo", description: "Acompañado de papas a la francesa o bollo + ensalada.", price: 28000 },
    { id: "asado-mix", category: "asados", name: "Mix Asado", description: "Carne, pechuga, cerdo y chorizo. Incluye papas o bollo + ensalada.", price: 32000, badge: "Completo" },

    // ── MÁS PLATOS ────────────────────────────────────────────────────
    {
      id: "mas-ensalada-cesar",
      category: "mas-platos",
      name: "Ensalada César",
      description: "Lechuga crespa, tomate, cebolla, pollo, carne o cerdo, queso parmesano, maíz y jamón.",
      price: 19000,
    },
    {
      id: "mas-burrito",
      category: "mas-platos",
      name: "Burrito",
      description: "Con pechuga o carne, vegetales, pimentón, cebolla y lechuga crespa.",
      price: 19000,
    },
    {
      id: "mas-combo-arepazo",
      category: "mas-platos",
      name: "Combo Arepazo",
      description: "Rellena de carne o pollo, acompañada con chorizo santarrosano y gaseosa.",
      price: 18000,
      badge: "Combo",
    },

    // ── ADICIONALES ───────────────────────────────────────────────────
    { id: "adic-maiz", category: "adicionales", name: "Maíz", price: 2500 },
    { id: "adic-chori-buti", category: "adicionales", name: "Chori-Buti", price: 2500 },
    { id: "adic-salami", category: "adicionales", name: "Salami", price: 2500 },
    { id: "adic-jamon", category: "adicionales", name: "Jamón", price: 2500 },
    { id: "adic-mozzarella", category: "adicionales", name: "Mozzarella", price: 6000 },
    { id: "adic-pepperoni", category: "adicionales", name: "Pepperoni", price: 3000 },
    { id: "adic-pollo", category: "adicionales", name: "Pollo", price: 3500 },
    { id: "adic-ranchera", category: "adicionales", name: "Ranchera", price: 3000 },
    { id: "adic-carne", category: "adicionales", name: "Carne", price: 4000 },
    { id: "adic-suiza", category: "adicionales", name: "Suiza", price: 3500 },
    { id: "adic-tocino", category: "adicionales", name: "Tocino", price: 3500 },
    { id: "adic-papas-fr", category: "adicionales", name: "Papas FR", price: 5000 },
    { id: "adic-yuca-frita", category: "adicionales", name: "Yuca frita", price: 4000 },

    // ── BEBIDAS ───────────────────────────────────────────────────────
    { id: "beb-agua-gas-300", category: "bebidas", group: "Aguas y tés", name: "Agua con gas 300 ml", price: 2000 },
    { id: "beb-agua-manzana-250", category: "bebidas", group: "Aguas y tés", name: "Agua Manzana 250 ml", price: 2000 },
    { id: "beb-agua-sin-gas-300", category: "bebidas", group: "Aguas y tés", name: "Agua sin gas 300 ml", price: 1500 },
    { id: "beb-agua-manzana-15l", category: "bebidas", group: "Aguas y tés", name: "Agua de Manzana 1.5 L", price: 9000 },
    { id: "beb-sodas-hatsu-300", category: "bebidas", group: "Aguas y tés", name: "Sodas Hatsu 300 ml", price: 6000 },
    { id: "beb-bretana-300", category: "bebidas", group: "Aguas y tés", name: "Bretaña 300 ml", price: 4000 },
    { id: "beb-mr-tea-500", category: "bebidas", group: "Aguas y tés", name: "Mr. Tea 500 ml", price: 5000 },
    { id: "beb-hatsu-tea-400", category: "bebidas", group: "Aguas y tés", name: "Hatsu Tea 400 ml", price: 7000 },

    { id: "beb-postobon-200", category: "bebidas", group: "Gaseosas y jugos", name: "Postobón 200 ml", price: 2500 },
    { id: "beb-postobon-400", category: "bebidas", group: "Gaseosas y jugos", name: "Postobón 400 ml", price: 4000 },
    { id: "beb-postobon-15l", category: "bebidas", group: "Gaseosas y jugos", name: "Postobón 1.5 L", price: 8000 },
    { id: "beb-cocacola-400", category: "bebidas", group: "Gaseosas y jugos", name: "Coca-Cola 400 ml", price: 5000 },
    { id: "beb-cocacola-15l", category: "bebidas", group: "Gaseosas y jugos", name: "Coca-Cola 1.5 L", price: 9000 },
    { id: "beb-sprite-400", category: "bebidas", group: "Gaseosas y jugos", name: "Sprite 400 ml", price: 5000 },
    { id: "beb-sprite-15l", category: "bebidas", group: "Gaseosas y jugos", name: "Sprite 1.5 L", price: 9000 },
    { id: "beb-quatro-400", category: "bebidas", group: "Gaseosas y jugos", name: "Quatro Toronja 400 ml", price: 5000 },
    { id: "beb-quatro-15l", category: "bebidas", group: "Gaseosas y jugos", name: "Quatro 1.5 L", price: 9000 },
    { id: "beb-canada-dry-400", category: "bebidas", group: "Gaseosas y jugos", name: "Canada Dry 400 ml", price: 4000 },
    { id: "beb-hit-500", category: "bebidas", group: "Gaseosas y jugos", name: "Hit 500 ml", price: 5000 },
    { id: "beb-hit-15l", category: "bebidas", group: "Gaseosas y jugos", name: "Hit 1.5 L", price: 7000 },

    { id: "beb-budweiser-269", category: "bebidas", group: "Cervezas y otros", name: "Budweiser 269 ml", price: 4000 },
    { id: "beb-costena-verde-269", category: "bebidas", group: "Cervezas y otros", name: "Costeña Verde 269 ml", price: 4000 },
    { id: "beb-aguila-negra-269", category: "bebidas", group: "Cervezas y otros", name: "Águila Negra 269 ml", price: 4000 },
    { id: "beb-aguila-light-269", category: "bebidas", group: "Cervezas y otros", name: "Águila Light 269 ml", price: 4000 },
    { id: "beb-coronita-210", category: "bebidas", group: "Cervezas y otros", name: "Coronita 210 ml", price: 5000 },
    { id: "beb-cordillera", category: "bebidas", group: "Cervezas y otros", name: "Cordillera", price: 5000 },
    { id: "beb-like", category: "bebidas", group: "Cervezas y otros", name: "Like", price: 6000 },
  ],
};
