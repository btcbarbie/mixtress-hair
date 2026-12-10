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

  // Delivery fee by state. Outside Abuja: based on GIG Logistics' own price calculator
  // (giglogistics.com/shipping-price-calculator), sending from Abuja,
  // checked 10 Dec 2026, rounded UP to the nearest N500 to cover packaging.
  //   fee      = 1 to 2 packs (GIG 1 kg price)
  //   feeLarge = 3 to 6 packs (GIG 3 kg price)
  // The customer picks their state at checkout and the right fee is added
  // to their total automatically. Gombe and Yobe are left out because GIG's
  // calculator gives no price for them.
  maxPacks: 6,
  delivery: [
    // Abuja uses a local dispatch rider (not GIG): one flat fee, any number of packs.
    { zone: "Abuja (FCT)", fee: 3500, feeLarge: 3500, days: "same day or next day", courier: "local dispatch rider",
      states: ["FCT Abuja"] },
    { zone: "Zone A", fee: 8000, feeLarge: 11000, days: "2 to 4 working days",
      states: ["Bauchi", "Benue", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Nasarawa", "Niger", "Plateau", "Taraba", "Zamfara"] },   // GIG: 7,552 / 10,621
    { zone: "Zone B", fee: 8500, feeLarge: 13000, days: "2 to 4 working days",
      states: ["Abia", "Adamawa", "Anambra", "Delta", "Ebonyi", "Edo", "Enugu", "Imo", "Kwara", "Lagos", "Ogun", "Osun", "Oyo", "Rivers", "Sokoto"] },   // GIG: 8,198 / 12,614
    { zone: "Zone C", fee: 10000, feeLarge: 14500, days: "3 to 5 working days",
      states: ["Akwa Ibom", "Bayelsa", "Borno", "Cross River", "Ekiti", "Ondo"] }   // GIG: 9,380 / 14,322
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
