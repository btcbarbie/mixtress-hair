// =====================================================================
//  MIXTRESS HAIR: SHOP SETTINGS + PRODUCTS
//  This is the only file that changes when stock, prices or settings change.
// =====================================================================

window.SHOP = {
  // true = shows the "Opening soon" bar and switches off paying.
  // Set to false on launch day.
  comingSoon: true,

  // WhatsApp Business number. Optional: only shows as a small "Contact us"
  // link in the footer. Ordering never needs it.
  // Format: country code + number, no "+", no spaces. Example: "2348012345678"
  whatsapp: "",

  instagram: "mixtresshair",

  // Paystack PUBLIC key (starts with pk_live_). Never the secret key.
  paystackPublicKey: "",

  // Shown on the thank-you screen and in the delivery FAQ.
  dispatchNote: "Orders are packed and sent out within 24 hours (Monday to Saturday).",

  // Delivery fee by state. The customer picks their state at checkout
  // and the fee is added to their total automatically. Fees in naira.
  delivery: [
    { zone: "Abuja (FCT)", fee: 3000, days: "1 to 2 days",
      states: ["FCT Abuja"] },
    { zone: "North Central", fee: 5000, days: "2 to 4 working days",
      states: ["Benue", "Kogi", "Kwara", "Nasarawa", "Niger", "Plateau"] },
    { zone: "Lagos and South West", fee: 6000, days: "2 to 4 working days",
      states: ["Lagos", "Ogun", "Oyo", "Osun", "Ondo", "Ekiti"] },
    { zone: "South East and South South", fee: 6500, days: "3 to 5 working days",
      states: ["Abia", "Anambra", "Ebonyi", "Enugu", "Imo", "Akwa Ibom", "Bayelsa", "Cross River", "Delta", "Edo", "Rivers"] },
    { zone: "North West and North East", fee: 6500, days: "3 to 5 working days",
      states: ["Kaduna", "Kano", "Katsina", "Kebbi", "Sokoto", "Zamfara", "Jigawa", "Adamawa", "Bauchi", "Borno", "Gombe", "Taraba", "Yobe"] }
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
    description: "Soft, bouncy Burmese curls with a natural shine. Holds its curl pattern well, wash after wash."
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
    description: "Loose, glossy S waves that fall softly and feel light on your head."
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
    description: "Tight, defined waves for a full, voluminous look."
  }
];
