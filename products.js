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
  dispatchNote: "Orders are sent out within 24 hours (Monday to Saturday).",

  // Delivery fee by state. Outside Abuja: based on GIG Logistics' own price
  // calculator (giglogistics.com/shipping-price-calculator), sending from
  // Abuja, checked 10 Dec 2026, rounded UP to the nearest N500.
  //   fee      = small order, up to 8 bundles in total (GIG 1 kg price)
  //   feeLarge = bigger order, 9 bundles or more    (GIG 3 kg price)
  // A full head counts as its number of bundles.
  // The customer picks their state at checkout and the right fee is added
  // to their total automatically. Gombe and Yobe are left out because GIG's
  // calculator gives no price for them.
  smallOrderBundles: 8,
  delivery: [
    // Abuja uses a local dispatch rider (not GIG): one flat fee for any order size.
    { zone: "Abuja (FCT)", fee: 3500, feeLarge: 3500, days: "same day or next day",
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
//
//  sellBy: "bundle" = price is for ONE bundle, customer chooses how many.
//          "head"   = price is for a FULL HEAD; set headBundles to how
//                     many bundles that includes.
//  fullHead: optional tip shown on the page, e.g. "3 to 4 bundles".
// ---------------------------------------------------------------------
window.PRODUCTS = [
  {
    id: "burmese-curl-18",
    name: "Burmese Curl",
    texture: "Burmese curl",
    length: "18 inches (stretched)",
    sellBy: "bundle",
    fullHead: "3 to 4 bundles for a sew-in with closure. 5 for extra fullness.",
    price: 12000,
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
    sellBy: "head",
    headBundles: 4,
    fullHead: "4 bundles, enough for a full sew-in with closure.",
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
    sellBy: "bundle",
    fullHead: "3 to 4 bundles for most heads.",
    price: 11000,
    inStock: false,
    tag: "Sample",
    photos: [],
    description: "Tight, defined waves for a full, voluminous look."
  }
];
