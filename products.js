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
  paystackPublicKey: "pk_live_4f78170da56c8eccd01e362187d63f5cc37e7b0f",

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
//  headBundles: bundles in one full head. Not shown to shoppers: used only
//               for the delivery fee and for "both" stock.
//  price: naira. Leave it null when the price is not set yet.
//  blend: false = do NOT call it a blend (unconfirmed or synthetic).
//         hairType can then say what it is, once confirmed.
//  length: leave "" until measured. fullHead: optional tip on the page.
//  Stock does not go down by itself after a sale: tell Claude what sold.
// ---------------------------------------------------------------------
// Care lines most hairs share. Each hair lists its own care first.
var WASH = "Wash with a mild shampoo and conditioner, in cool or lukewarm water.";
var BONNET = "Sleep in a satin bonnet to stop rubbing and tangles.";
var WEFT = "Keep heavy oils and gels away from the weft.";

window.PRODUCTS = [
  {
    id: "layer-bob",
    name: "Layer Bob",
    status: "arriving",
    sellBy: "head",
    headBundles: 6,
    price: 22000,
    stock: 1,
    texture: "Straight, layered",
    length: "",
    blend: false,
    photos: [],
    description: "Feather-soft, graduated bundles made for bouncy, face-framing bobs and flip-over sew-ins. Lightweight with natural movement for effortless daily wear.",
    care: ["Brush gently and wrap in satin every night.", WASH, WEFT]
  },
  {
    id: "noir-bounce",
    name: "Noir Bounce",
    status: "arriving",
    sellBy: "head",
    headBundles: 3,
    price: 30000,
    stock: 3,
    texture: "Bouncy spiral curls",
    colour: "Jet black",
    length: "",
    photos: [],
    description: "Soft, bouncy jet-black spiral curls that hold their shape for weeks without stiffening. Perfect for full sew-ins, half-up braided ponytails, and boho installs.",
    care: ["Mist with water and mousse, and finger-comb only.", WASH, BONNET, WEFT]
  },
  {
    id: "soft-wave",
    name: "Soft Wave",
    status: "arriving",
    sellBy: "both",
    headBundles: 8,
    price: 28500,
    bundlePrice: 4000,
    stockBundles: 16,
    texture: "Loose S-wave",
    colour: "Natural off-black (1B)",
    length: "",
    photos: [],
    description: "Airy, flowing S-waves that blend seamlessly with relaxed or pressed hair. Buy a full set for a soft wavy sew-in, or grab single bundles for braid accents.",
    care: ["Finger-detangle with a water mist. Don't dry-brush.", WASH, BONNET, WEFT]
  },
  {
    id: "sleek-28",
    name: "Sleek 28",
    status: "arriving",
    sellBy: "head",
    price: 30500,
    stock: 1,
    texture: "Silky straight",
    colour: "Natural off-black (1B)",
    length: "",
    photos: [],
    description: "Lightweight silky straight hair in a natural off-black (1B) shade that mimics freshly pressed hair. Great for bone-straight installs, sleek ponytails, or wand curls.",
    blendNote: "A human and synthetic blend, not 100% human hair. It takes low to medium heat, so you can straighten or wand curl it. Do not bleach or dye it.",
    care: ["Accepts low to medium heat. Wrap it at night.", WASH, WEFT]
  },
  {
    id: "body-wave",
    name: "Body Wave",
    status: "arriving",
    sellBy: "bundle",
    price: 5000,
    texture: "Body wave",
    length: "",
    blend: false,
    photos: [],
    description: "Plush, natural-sheen body wave bundles sold individually so you can pick your exact fullness. Ideal for Fulani braids, ponytails, and custom sew-ins.",
    care: ["Finger-comb, or use a wide-tooth comb gently.", WASH, BONNET, WEFT]
  },
  {
    id: "wine-curls",
    name: "Wine Curls",
    status: "arriving",
    sellBy: "head",
    headBundles: 8,
    price: 30000,
    stock: 1,
    texture: "Deep wave",
    colour: "Rich Burgundy (99J)",
    length: "",
    photos: [],
    description: "Rich, deep-wave wine burgundy curls with a glossy wet-look finish. No bleaching needed. Separates cleanly for Jayda Wayda braids, boho styles, and curly sew-ins.",
    care: ["Refresh with water and a light leave-in.", WASH, BONNET, WEFT]
  },
  {
    id: "blunt-silk",
    name: "Blunt Silk",
    status: "arriving",
    sellBy: "head",
    headBundles: 3,
    price: 30000,
    stock: 3,
    colour: "Natural colour",
    length: "",
    photos: [],
    description: "Thick from root to tip with a clean, double-drawn finish. Soft, tangle-resistant, and built for sharp bobs, layered sew-ins, and polished everyday installs.",
    care: ["Flat-iron on low heat for a razor-sharp finish.", WASH, BONNET, WEFT]
  },
  {
    id: "honey-silk-28",
    name: "Honey Silk 28",
    status: "arriving",
    sellBy: "head",
    price: 30000,
    stock: 1,
    texture: "Silky straight",
    colour: "Espresso with honey blonde highlights",
    length: "",
    photos: [],
    description: "Glass-straight silk blended with warm espresso and honey-blonde highlights. Lays flat with natural movement for sleek sew-ins and ponytails.",
    care: ["Heat-friendly on low heat. Brush from the tips up.", WASH, BONNET, WEFT]
  },
  {
    // PRIVATE PAYMENT TEST. Hidden from the shop and only reachable through
    // https://btcbarbie.github.io/mixtress-hair/#/hair/payment-test-k7q2
    // Delete this whole block once Lucy has made her test payment.
    id: "payment-test-k7q2",
    name: "Payment test",
    test: true,
    status: "instock",
    sellBy: "bundle",
    price: 100,
    stock: 1,
    blend: false,
    photos: [],
    description: "Private test item for checking payments. Not for sale.",
    care: ["Not a real product."]
  }
];
