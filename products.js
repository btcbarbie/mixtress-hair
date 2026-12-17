// =====================================================================
//  MIXTRESS HAIR: SHOP SETTINGS + PRODUCTS
//  This is the only file that changes when stock, prices or settings change.
// =====================================================================

window.SHOP = {
  // true = shows the "Opening soon" bar and switches off paying.
  // Set to false on launch day.
  comingSoon: false,

  // WhatsApp Business number. Optional: only shows as a small "Contact us"
  // link in the footer. Ordering never needs it.
  // Format: country code + number, no "+", no spaces. Example: "2348012345678"
  whatsapp: "2347067499731",

  instagram: "mixtresshair",
  tiktok: "miztress.hair.bundles",

  // Paystack PUBLIC key (starts with pk_live_). Never the secret key.
  paystackPublicKey: "pk_live_4f78170da56c8eccd01e362187d63f5cc37e7b0f",

  // Shown on the thank-you screen and in the delivery FAQ.
  dispatchNote: "Orders are sent out within 24 hours (Monday to Saturday).",

  // Delivery: one flat fee per order, the same for every state and any
  // number of hairs.
  //   Abuja (FCT): home delivery to the customer's door by our rider.
  //   Every other state: sent by GUO to the GUO terminal closest to the
  //   customer's address; the customer picks it up there.
  deliveryFee: 5000,
  abujaNote: "Delivered to your door in Abuja. Our rider will call you on arrival.",
  deliveryNote: "Your hair is sent by GUO to the GUO terminal closest to the address you give us. You pick it up there.",
  // Optional: how long GUO takes, e.g. "2 to 4 working days". Leave "" to
  // show no time frame. When set, it shows at checkout and in the FAQ.
  deliveryDays: "",
  // States the customer can choose at checkout (FCT shows first).
  states: ["FCT Abuja", "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"]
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
    status: "instock",
    sellBy: "head",
    headBundles: 8,
    price: 30000,
    stock: 1,
    texture: "Straight, layered",
    length: "",
    blend: false,
    photos: ["images/layer-bob-1.jpg", "images/layer-bob-2.jpg"],
    description: "Feather-soft, graduated bundles made for bouncy, face-framing bobs and flip-over sew-ins. Lightweight with natural movement for effortless daily wear.",
    care: ["Brush gently and wrap in satin every night.", WASH, WEFT]
  },
  {
    id: "noir-bounce",
    name: "Noir Bounce",
    status: "instock",
    sellBy: "head",
    headBundles: 3,
    price: 30000,
    stock: 3,
    texture: "Bouncy spiral curls",
    colour: "Jet black",
    length: "",
    photos: ["images/noir-bounce-1.jpg", "images/noir-bounce-2.jpg"],
    description: "Soft, bouncy jet-black spiral curls that hold their shape for weeks without stiffening. Perfect for full sew-ins, half-up braided ponytails, and boho installs.",
    care: ["Mist with water and mousse, and finger-comb only.", WASH, BONNET, WEFT]
  },
  {
    id: "soft-wave",
    name: "Soft Wave",
    status: "instock",
    sellBy: "both",
    headBundles: 8,
    price: 28500,
    bundlePrice: 4000,
    stockBundles: 16,
    texture: "Loose S-wave",
    colour: "Natural off-black (1B)",
    length: "",
    photos: ["images/soft-wave-1.jpg", "images/soft-wave-2.jpg", "images/soft-wave-3.jpg"],
    description: "Airy, flowing S-waves that blend seamlessly with relaxed or pressed hair. Buy a full set for a soft wavy sew-in, or grab single bundles for braid accents.",
    care: ["Finger-detangle with a water mist. Don't dry-brush.", WASH, BONNET, WEFT]
  },
  {
    id: "sleek-28",
    name: "Sleek 28",
    status: "instock",
    sellBy: "head",
    headBundles: 4,
    price: 28000,
    stock: 1,
    texture: "Silky straight",
    colour: "Natural off-black (1B)",
    length: "",
    photos: ["images/sleek-28-1.jpg", "images/sleek-28-2.jpg"],
    description: "Lightweight silky straight hair in a natural off-black (1B) shade that mimics freshly pressed hair. Great for bone-straight installs, sleek ponytails, or wand curls.",
    blendNote: "A blend of human hair and premium fibre, not 100% human hair. It takes low to medium heat, so you can straighten or wand curl it. Do not bleach or dye it.",
    care: ["Accepts low to medium heat. Wrap it at night.", WASH, WEFT]
  },
  {
    id: "silk-luxe",
    name: "Silk Luxe",
    status: "instock",
    sellBy: "head",
    headBundles: 4,
    price: 30000,
    texture: "Silky straight",
    length: "",
    photos: ["images/silk-luxe-1.jpg", "images/silk-luxe-2.jpg", "images/silk-luxe-3.jpg"],
    description: "Our premium straight. Fuller and softer from root to tip, with a smooth, glossy finish that lays flat and moves naturally. Made for long, sleek sew-ins and ponytails.",
    care: ["Use low heat only. Brush from the tips up.", WASH, BONNET, WEFT]
  },
  {
    id: "body-wave",
    name: "Body Wave",
    status: "instock",
    sellBy: "bundle",
    price: 5000,
    texture: "Body wave",
    length: "",
    blend: false,
    photos: ["images/body-wave-1.jpg", "images/body-wave-2.jpg"],
    description: "Plush, natural-sheen body wave bundles sold individually so you can pick your exact fullness. Ideal for Fulani braids, ponytails, and custom sew-ins.",
    care: ["Finger-comb, or use a wide-tooth comb gently.", WASH, BONNET, WEFT]
  },
  {
    id: "wine-curls",
    name: "Wine Curls",
    status: "instock",
    sellBy: "head",
    headBundles: 8,
    price: 30000,
    stock: 1,
    texture: "Deep wave",
    colour: "Rich Burgundy (99J)",
    length: "",
    photos: ["images/wine-curls-1.jpg", "images/wine-curls-2.jpg"],
    description: "Rich, deep-wave wine burgundy curls with a glossy wet-look finish. No bleaching needed. Separates cleanly for Jayda Wayda braids, boho styles, and curly sew-ins.",
    care: ["Refresh with water and a light leave-in.", WASH, BONNET, WEFT]
  },
  {
    id: "blunt-silk",
    name: "Blunt Silk",
    status: "instock",
    sellBy: "head",
    headBundles: 4,
    price: 28000,
    stock: 3,
    texture: "Straight",
    colour: "Natural colour",
    length: "",
    photos: ["images/blunt-silk-1.jpg", "images/blunt-silk-2.jpg", "images/blunt-silk-3.jpg", "images/blunt-silk-4.jpg"],
    description: "Thick from root to tip with a clean, double-drawn finish. Soft, tangle-resistant, and built for sharp bobs, layered sew-ins, and polished everyday installs.",
    care: ["Flat-iron on low heat for a razor-sharp finish.", WASH, BONNET, WEFT]
  },
  {
    id: "honey-silk-28",
    name: "Honey Silk 28",
    status: "instock",
    sellBy: "head",
    headBundles: 3,
    price: 30000,
    stock: 1,
    texture: "Silky straight",
    colour: "Espresso with honey blonde highlights",
    length: "",
    photos: ["images/honey-silk-28-2.jpg", "images/honey-silk-28-3.jpg"],
    description: "Glass-straight silk blended with warm espresso and honey-blonde highlights. Lays flat with natural movement for sleek sew-ins and ponytails.",
    care: ["Heat-friendly on low heat. Brush from the tips up.", WASH, BONNET, WEFT]
  }
];
