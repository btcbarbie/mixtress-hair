#!/usr/bin/env node
// =====================================================================
//  MIXTRESS HAIR: SEARCH ENGINE BUILD
//  Run `node build.js` after every change to products.js.
//
//  It reads products.js and writes, so search engines and AI tools that
//  don't run JavaScript can still read the shop:
//    - index.html: the product list as plain HTML (the shop script
//      replaces it on load) and structured data (JSON-LD)
//    - hair/<id>/index.html: one real page per hair
//    - sitemap.xml and robots.txt
//  Nothing in products.js is changed.
// =====================================================================
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = __dirname;
const SITE = "https://btcbarbie.github.io/mixtress-hair/";

// ---------- load products.js exactly as the browser does ----------
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "products.js"), "utf8"), sandbox);
const SHOP = sandbox.window.SHOP || {};
const PRODUCTS = (sandbox.window.PRODUCTS || []).filter((p) => !p.test);

// ---------- helpers (same rules as app.js) ----------
const esc = (s) =>
  String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const naira = (n) => "₦" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const hasPrice = (n) => typeof n === "number" && n > 0;
const abs = (rel) => SITE + rel.replace(/^\.?\//, "");
const BLEND_NOTE = "A human and synthetic blend, not 100% human hair. Natural look and movement for much less money. Do not bleach or dye it, and keep heat low.";
const DEFAULT_CARE = [
  "Detangle gently from the tips up, with fingers or a wide tooth comb.",
  "Wash with a mild shampoo and conditioner, in cool or lukewarm water.",
  "Let it air dry. If you must use heat, keep it low.",
  "Sleep in a satin bonnet to stop rubbing and tangles.",
  "Keep heavy oils and gels away from the weft."
];

function status(p) {
  if (p.status === "arriving") return "soon";
  if (p.status === "soldout" || p.inStock === false) return "out";
  return "in";
}
const ORDER = { in: 0, soon: 1, out: 2 };
const AVAIL = { in: "https://schema.org/InStock", soon: "https://schema.org/PreOrder", out: "https://schema.org/SoldOut" };

function bundleStock(p) {
  return typeof p.stockBundles === "number" ? p.stockBundles : (p.headBundles || 4) * 2;
}
function options(p) {
  const hb = p.headBundles || 4;
  const head = { key: "head", one: "full head", label: "Full head", price: p.price };
  const bundle = { key: "bundle", one: "bundle", label: "Single bundle", price: p.sellBy === "both" ? p.bundlePrice : p.price };
  if (p.sellBy === "both") return Math.floor(bundleStock(p) / hb) > 0 ? [head, bundle] : [bundle];
  if (p.sellBy === "head") return [head];
  return [bundle];
}
const soldAs = (p, main) =>
  p.sellBy === "both" ? "Full head or single bundles" : main.key === "head" ? "Full head" : "Single bundle";
const isBlend = (p) => p.blend !== false;
const photos = (p) => (p.photos && p.photos.length ? p.photos : []);

const list = PRODUCTS.slice().sort((a, b) => ORDER[status(a)] - ORDER[status(b)]);
const version = (fs.readFileSync(path.join(ROOT, "index.html"), "utf8").match(/\?v=(\d+)/) || [])[1] || "1";
const today = new Date().toISOString().slice(0, 10);
const igUrl = "https://instagram.com/" + (SHOP.instagram || "mixtresshair");
const ttUrl = SHOP.tiktok ? "https://www.tiktok.com/@" + SHOP.tiktok : "";
const waUrl = SHOP.whatsapp ? "https://wa.me/" + SHOP.whatsapp : "";
const pageUrl = (p) => SITE + "hair/" + p.id + "/";

// ---------- structured data ----------
const prices = [];
PRODUCTS.forEach((p) => options(p).forEach((o) => hasPrice(o.price) && prices.push(o.price)));

const STORE_ID = SITE + "#store";
const store = {
  "@type": "Store",
  "@id": STORE_ID,
  name: "Mixtress Hair",
  url: SITE,
  slogan: "A culture of good hair.",
  description:
    "Mixtress Hair sells hair bundles in curls, waves and straight textures, most of them human and synthetic blends, by the full head or single bundle. Abuja based, with delivery anywhere in Nigeria.",
  image: SITE + "images/share.jpg",
  logo: SITE + "favicon.svg",
  address: { "@type": "PostalAddress", addressLocality: "Abuja", addressRegion: "FCT", addressCountry: "NG" },
  areaServed: { "@type": "Country", name: "Nigeria" },
  currenciesAccepted: "NGN",
  paymentAccepted: "Card, bank transfer, USSD",
  priceRange: prices.length ? naira(Math.min(...prices)) + " to " + naira(Math.max(...prices)) : undefined,
  sameAs: [igUrl, ttUrl].filter(Boolean)
};
if (SHOP.whatsapp) {
  store.telephone = "+" + SHOP.whatsapp;
  store.contactPoint = { "@type": "ContactPoint", contactType: "customer service", telephone: "+" + SHOP.whatsapp, url: waUrl, availableLanguage: "English" };
}

function productLd(p) {
  const st = status(p);
  const shipping = {
    "@type": "OfferShippingDetails",
    shippingRate: { "@type": "MonetaryAmount", value: SHOP.deliveryFee || 0, currency: "NGN" },
    shippingDestination: { "@type": "DefinedRegion", addressCountry: "NG" }
  };
  const offers = options(p)
    .filter((o) => hasPrice(o.price))
    .map((o) => ({
      "@type": "Offer",
      name: o.label,
      price: o.price,
      priceCurrency: "NGN",
      availability: AVAIL[st],
      itemCondition: "https://schema.org/NewCondition",
      url: pageUrl(p),
      seller: { "@type": "Organization", "@id": STORE_ID, name: "Mixtress Hair", url: SITE },
      shippingDetails: shipping
    }));
  const extra = [];
  if (p.texture) extra.push({ "@type": "PropertyValue", name: "Texture", value: p.texture });
  if (p.colour) extra.push({ "@type": "PropertyValue", name: "Colour", value: p.colour });
  extra.push({ "@type": "PropertyValue", name: "Sold as", value: soldAs(p, options(p)[0]) });
  if (isBlend(p)) extra.push({ "@type": "PropertyValue", name: "Hair type", value: "Human and synthetic blend" });
  else if (p.hairType) extra.push({ "@type": "PropertyValue", name: "Hair type", value: p.hairType });
  return {
    "@type": "Product",
    "@id": pageUrl(p) + "#product",
    name: p.name,
    sku: p.id,
    url: pageUrl(p),
    description: p.description,
    image: photos(p).map(abs),
    brand: { "@type": "Brand", name: "Mixtress Hair" },
    category: "Hair bundles",
    additionalProperty: extra,
    offers: offers.length === 1 ? offers[0] : offers
  };
}

const ldScript = (data) =>
  '<script type="application/ld+json">\n' +
  JSON.stringify(data, null, 2).replace(/</g, "\\u003c") +
  "\n</script>";

// ---------- index.html: static product list + JSON-LD ----------
function staticCard(p) {
  const st = status(p), opts = options(p), main = opts[0];
  const sticker =
    st === "out" ? '<span class="sticker sold">Sold out</span>' :
    st === "soon" ? '<span class="sticker soon">Arriving soon</span>' :
    p.tag ? '<span class="sticker">' + esc(p.tag) + "</span>" : "";
  const price = hasPrice(main.price)
    ? naira(main.price) + ' <small class="per">/ ' + main.one + "</small>" +
      (opts[1] && hasPrice(opts[1].price) ? '<small class="also">or ' + naira(opts[1].price) + " / " + opts[1].one + "</small>" : "")
    : '<small class="per">Price coming soon</small>';
  const first = photos(p)[0];
  return (
    '<a class="card' + (st === "out" ? " out" : "") + '" href="hair/' + esc(p.id) + '/">' + sticker +
    (first ? '<div class="ph"><img loading="lazy" src="' + esc(first) + '" alt="' + esc(p.name) + '"></div>' : "") +
    '<div class="info">' +
    '<span class="name">' + esc(p.name) + "</span>" +
    '<span class="meta">' + esc(p.texture || "") + "</span>" +
    '<span class="price">' + price + "</span>" +
    '<span class="desc">' + esc(soldAs(p, main)) + ". " + esc(p.description || "") + "</span>" +
    "</div></a>"
  );
}

function replaceBlock(html, name, content) {
  const re = new RegExp("(<!-- build:" + name + " -->)[\\s\\S]*?(<!-- /build:" + name + " -->)");
  if (!re.test(html)) throw new Error("index.html is missing the build:" + name + " markers");
  return html.replace(re, "$1\n" + content + "\n$2");
}

let index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
index = replaceBlock(index, "jsonld", ldScript({ "@context": "https://schema.org", "@graph": [store].concat(list.map(productLd)) }));
index = replaceBlock(index, "grid", list.map(staticCard).join("\n"));
fs.writeFileSync(path.join(ROOT, "index.html"), index);

// ---------- hair/<id>/index.html ----------
const ICON_IG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg>';

function hairPage(p) {
  const st = status(p), opts = options(p), main = opts[0];
  const up = "../../";
  const shopLink = up + "#/hair/" + p.id;
  const pics = photos(p);
  const care = p.care && p.care.length ? p.care : DEFAULT_CARE;
  const row = (k, v) => (v ? "<tr><th>" + esc(k) + "</th><td>" + esc(v) + "</td></tr>" : "");
  const priceLine = hasPrice(main.price)
    ? naira(main.price) + " <small>per " + main.one + "</small>" +
      (opts[1] && hasPrice(opts[1].price) ? ' <small class="also">or ' + naira(opts[1].price) + " per " + opts[1].one + "</small>" : "")
    : "<small>Price coming soon</small>";
  const pill =
    st === "in" ? '<span class="pill in">In stock</span>' :
    st === "soon" ? '<span class="pill soon">Arriving soon</span>' : '<span class="pill out">Sold out</span>';
  const priceText = hasPrice(main.price)
    ? naira(main.price) + " per " + main.one + (opts[1] && hasPrice(opts[1].price) ? " or " + naira(opts[1].price) + " per " + opts[1].one : "")
    : "";
  const metaDesc = [p.name + (p.texture ? ", " + p.texture.toLowerCase() : "") + (priceText ? ". " + priceText : "") + ".", p.description]
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  const title = p.name + " | Mixtress Hair";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(metaDesc)}">
  <link rel="canonical" href="${pageUrl(p)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(p.description || "")}">
  <meta property="og:type" content="product">
  <meta property="og:url" content="${pageUrl(p)}">
  ${pics[0] ? `<meta property="og:image" content="${abs(pics[0])}">` : ""}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#85CED1">
  <link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,500;1,9..144,700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${up}style.css?v=${version}">
  ${ldScript(Object.assign({ "@context": "https://schema.org" }, productLd(p)))}
</head>
<body>
  <header class="top">
    <a href="${up}" class="logo" aria-label="Mixtress Hair home">mixtress<span class="dot">.</span></a>
    <nav class="top-links">
      <a href="${up}#shop">Shop</a>
      <a href="${up}#faq">FAQ</a>
      <a class="ig" href="${igUrl}" target="_blank" rel="noopener" aria-label="Instagram">${ICON_IG}</a>
    </nav>
  </header>

  <main id="detail">
    <a class="back" href="${up}#shop">&larr; All hair</a>
    <div class="pd">
      <div class="gallery">
        ${st === "out" ? '<span class="sticker sold">Sold out</span>' : st === "soon" ? '<span class="sticker soon">Arriving soon</span>' : ""}
        <div class="slides">
          ${pics.map((src, i) => '<img src="' + up + esc(src) + '" alt="' + esc(p.name) + " photo " + (i + 1) + '"' + (i ? ' loading="lazy"' : "") + ">").join("\n          ")}
        </div>
      </div>
      <div class="pd-body">
        <h1>${esc(p.name)}</h1>
        <p class="pd-price">${priceLine}</p>
        ${pill}
        <table class="specs"><tbody>
          ${row("Texture", p.texture)}${row("Colour", p.colour)}${row("Length", p.length)}${row("Sold as", soldAs(p, main))}${row(main.key === "head" ? "What you get" : "For a full head", p.fullHead)}${row("Hair type", isBlend(p) ? "Human and synthetic blend" : p.hairType)}
        </tbody></table>
        <div class="honest"><strong>About this hair</strong>${p.description ? "<p>" + esc(p.description) + "</p>" : ""}${isBlend(p) ? '<p class="blend">' + esc(p.blendNote || BLEND_NOTE) + "</p>" : ""}</div>
        <h3>Care notes</h3>
        <ul class="care">
          ${care.map((c) => "<li>" + esc(c) + "</li>").join("\n          ")}
        </ul>
        <div class="buy">
          <a class="btn" href="${shopLink}">${st === "in" ? "Order this hair" : "See it in the shop"}</a>
        </div>
      </div>
    </div>
  </main>

  <footer class="foot">
    <a href="${up}" class="logo small">mixtress<span class="dot">.</span></a>
    <p>A culture of good hair. Abuja based, nationwide delivery.</p>
    <p class="foot-links">
      <a href="${igUrl}" target="_blank" rel="noopener">Instagram @${esc(SHOP.instagram || "mixtresshair")}</a>
      ${ttUrl ? `<a href="${ttUrl}" target="_blank" rel="noopener">TikTok @${esc(SHOP.tiktok)}</a>` : ""}
      ${waUrl ? `<a href="${waUrl}" target="_blank" rel="noopener">Contact us</a>` : ""}
    </p>
    <p class="muted tiny">&copy; ${new Date().getFullYear()} Mixtress Hair</p>
  </footer>
</body>
</html>
`;
}

// Remove pages for hairs that are no longer in products.js.
const hairDir = path.join(ROOT, "hair");
fs.mkdirSync(hairDir, { recursive: true });
const keep = new Set(PRODUCTS.map((p) => p.id));
fs.readdirSync(hairDir).forEach((d) => {
  if (!keep.has(d)) fs.rmSync(path.join(hairDir, d), { recursive: true, force: true });
});
PRODUCTS.forEach((p) => {
  fs.mkdirSync(path.join(hairDir, p.id), { recursive: true });
  fs.writeFileSync(path.join(hairDir, p.id, "index.html"), hairPage(p));
});

// ---------- sitemap.xml + robots.txt ----------
const urls = [SITE].concat(list.map(pageUrl));
fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => "  <url><loc>" + u + "</loc><lastmod>" + today + "</lastmod></url>").join("\n") +
    "\n</urlset>\n"
);
fs.writeFileSync(
  path.join(ROOT, "robots.txt"),
  [
    "# Everyone is welcome to read the shop, including AI search tools.",
    "User-agent: *",
    "Allow: /",
    "",
    "User-agent: GPTBot",
    "Allow: /",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    "User-agent: Google-Extended",
    "Allow: /",
    "",
    "Sitemap: " + SITE + "sitemap.xml",
    ""
  ].join("\n")
);

console.log("Built: index.html (" + list.length + " hairs + JSON-LD), " + PRODUCTS.length + " hair pages, sitemap.xml, robots.txt");
