// =====================================================================
//  MIXTRESS HAIR: SHOP SETTINGS + PRODUCTS
//  This is the only file that changes when stock, prices or settings change.
// =====================================================================

window.SHOP = {
  // true = shows the "Opening soon" bar and switches off paying.
  // Set to false on launch day.
  comingSoon: true,

  // WhatsApp Business number for questions and order follow-up.
  // Format: country code + number, no "+", no spaces. Example: "2348012345678"
  whatsapp: "",

  instagram: "mixtresshair",

  // Paystack PUBLIC key (starts with pk_live_). Never the secret key.
  paystackPublicKey: "",

  // Delivery choices shown at checkout. Fees in naira.
  delivery: [
    { id: "pickup",     label: "Pickup in Abuja",         fee: 0,    note: "We send the pickup spot on WhatsApp" },
    { id: "abuja",      label: "Delivery within Abuja",   fee: 3000, note: "1 to 2 days" },
    { id: "nationwide", label: "Delivery outside Abuja",  fee: 6000, note: "2 to 5 working days" }
  ]
};

// ---------------------------------------------------------------------
//  PRODUCTS
//  Copy one { ... } block to add a new hair. Change inStock to false
//  when it sells out. Photos go in the images folder.
// ---------------------------------------------------------------------
window.PRODUCTS = [
  {
    id: "burmese-curl-18",
    name: "Burmese Curl",
    texture: "Burmese curl",
    length: "18 inches (stretched)",
    weight: "To be weighed",
    perPack: "4 bundles in one pack",
    fullHead: "1 pack for a sew-in with closure. 2 packs for extra fullness.",
    price: 35000,
    inStock: true,
    tag: "Sample",
    photos: [],
    description: "Soft, bouncy Burmese curls with a natural shine. This is a human and synthetic blend, so it holds its curl pattern well and costs far less than 100% human hair."
  },
  {
    id: "body-wave-20",
    name: "Body Wave",
    texture: "Body wave",
    length: "20 inches (stretched)",
    weight: "To be weighed",
    perPack: "4 bundles in one pack",
    fullHead: "1 pack for a sew-in with closure. 2 packs for a fuller look.",
    price: 38000,
    inStock: true,
    tag: "Sample",
    photos: [],
    description: "Loose, glossy S waves that fall softly. Human and synthetic blend: lighter on your head and on your pocket than full human hair."
  },
  {
    id: "deep-wave-16",
    name: "Deep Wave",
    texture: "Deep wave",
    length: "16 inches (stretched)",
    weight: "To be weighed",
    perPack: "4 bundles in one pack",
    fullHead: "1 pack for most heads.",
    price: 32000,
    inStock: false,
    tag: "Sample",
    photos: [],
    description: "Tight, defined waves for a full, voluminous look. Human and synthetic blend."
  }
];
