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
//  The shop shows hairs in the order below (in stock first, then arriving,
//  then sold out). Mix prices near the top so shoppers see the range.
//  Copy one { ... } block to add a new hair. Photos go in the images folder.
//
//  status:  "instock"  = can be ordered (needs comingSoon: false above too)
//           "arriving" = on its way, shows "Arriving soon", no ordering yet
//           "soldout"  = shows "Sold out"
//  sellBy:  "head"   = price is for a FULL HEAD; stock = heads available
//           "bundle" = price is for ONE bundle; stock = bundles available
//           "both"   = full head (price) OR single bundles (bundlePrice).
//                      Both share one stock: stockBundles. headBundles is
//                      how many bundles make a head. Selling singles uses up
//                      heads automatically on the site.
//  headBundles: bundles in one full head (also used for the delivery fee).
//  price: naira. Leave it null when the price is not set yet.
//  blend: false = do NOT call it a blend (unconfirmed or synthetic).
//         hairType can then say what it is, once confirmed.
//  length: leave "" until measured. fullHead: optional tip on the page.
//  Stock does not go down by itself after a sale: tell Claude what sold.
// ---------------------------------------------------------------------
var HEAT_OK_CARE = [
  "Detangle gently from the tips up, with fingers or a wide tooth comb.",
  "Wash with a mild shampoo and conditioner, in cool or lukewarm water.",
  "It takes heat, so you can curl or straighten it. Use a heat protectant and a medium setting.",
  "Sleep in a satin bonnet to stop rubbing and tangles.",
  "Keep heavy oils and gels away from the weft."
];

window.PRODUCTS = [
  {
    id: "adorable-vivid",
    name: "Adorable Vivid",
    status: "arriving",
    sellBy: "head",
    price: 22000,
    stock: 1,
    texture: "Straight",
    length: "",
    blend: false,
    photos: [],
    description: "Straight hair with a smooth, sleek finish."
  },
  {
    id: "classic-versace-black",
    name: "Classic Versace Black",
    status: "arriving",
    sellBy: "head",
    price: 30000,
    stock: 3,
    texture: "Bounce",
    colour: "Black",
    length: "Mixed lengths",
    photos: [],
    description: "Jet black bounce with lots of natural movement. The mixed lengths give a full, layered look."
  },
  {
    id: "ms-fashion-loose-wave",
    name: "Ms Fashion Loose Wave",
    status: "arriving",
    sellBy: "both",
    headBundles: 8,
    price: 28500,
    bundlePrice: 4000,
    stockBundles: 16,
    texture: "Loose wave",
    length: "",
    fullHead: "About 8 bundles, all the same length. Need just a few? Buy single bundles.",
    photos: [],
    description: "Soft, loose waves with an easy, natural fall. Buy a full head, or just the bundles you need."
  },
  {
    id: "teni-natural-colour",
    name: "Teni Natural Colour",
    status: "arriving",
    sellBy: "head",
    price: 30500,
    stock: 2,
    colour: "Natural colour",
    length: "",
    photos: [],
    description: "Tangle free and easy to style, in a natural colour that blends with your own hair.",
    blendNote: "A human and synthetic blend, not 100% human hair. This one takes heat, so you can curl or straighten it. Do not bleach or dye it.",
    care: HEAT_OK_CARE
  },
  {
    id: "fastkalon-bodywave",
    name: "Fastkalon Bodywave",
    status: "arriving",
    sellBy: "bundle",
    price: 5000,
    texture: "Body wave",
    length: "",
    blend: false,
    photos: [],
    description: "Body wave."
  },
  {
    id: "joy-reap-deepwave-burgundy",
    name: "Joy Reap Deepwave Burgundy",
    status: "arriving",
    sellBy: "head",
    headBundles: 8,
    price: 30000,
    stock: 1,
    texture: "Deep wave",
    colour: "Burgundy",
    length: "",
    fullHead: "About 8 bundles, all the same length.",
    photos: [],
    description: "Rich burgundy deep waves for a bold, full look."
  },
  {
    id: "jas-natural",
    name: "Jas Natural",
    status: "arriving",
    sellBy: "head",
    price: 30000,
    stock: 3,
    colour: "Natural colour",
    length: "Mixed lengths",
    photos: [],
    description: "Double drawn, so it stays full from top to tip. Great for bobs and blunt cuts."
  },
  {
    id: "classic-alex-piano",
    name: "Classic Alex Piano",
    status: "arriving",
    sellBy: "head",
    price: 30000,
    stock: 1,
    texture: "Silky straight",
    colour: "Piano (a mix of dark and lighter tones)",
    length: "",
    photos: [],
    description: "Silky straight hair in a piano colour mix that catches the light."
  }
];
