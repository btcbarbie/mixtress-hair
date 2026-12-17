# Mixtress Hair

Shop website for Mixtress Hair: human and synthetic blend hair bundles, honestly described. Abuja based, nationwide delivery.

Plain static site (HTML, CSS, JS) on GitHub Pages.

**After any change to `products.js`, run `node build.js`.** It writes the product list into `index.html` as plain HTML plus structured data (JSON-LD), one page per hair in `hair/<id>/`, `sitemap.xml` and `robots.txt`, so search engines and AI tools that don't run JavaScript can read the shop. The shop script replaces the plain list when the page loads.

## Files

| File | What it is |
| --- | --- |
| `products.js` | **The only file that changes day to day.** Shop settings (WhatsApp, Paystack public key, delivery fees, "coming soon") and the list of hair. |
| `images/` | Product photos. Name them after the product id, e.g. `burmese-curl-18-1.jpg`. |
| `index.html` | Page layout, hero, "how ordering works", FAQ text. |
| `style.css` | Colours and layout. Aqua `#85CED1`, hot pink `#FF3E9A`, cream, charcoal. |
| `app.js` | Product grid, product page, Paystack checkout. |

## Adding a hair

Copy one `{ ... }` block in `products.js`, give it a new `id` (lowercase, dashes, no spaces), fill in the details, and add its photos to `images/`.

```js
{
  id: "burmese-curl-18",           // used in the link: /#/hair/burmese-curl-18
  name: "Burmese Curl",            // the custom name customers see
  texture: "Burmese curl",
  length: "18 inches (stretched)",
  sellBy: "bundle",                // "bundle" = price per bundle, "head" = price per full head
  headBundles: 4,                  // only for sellBy "head": bundles in a full head
  fullHead: "3 to 4 bundles for a sew-in with closure.",   // optional tip
  price: 12000,                    // naira, no commas
  inStock: true,                   // false = shows "Sold out"
  tag: "New",                      // optional sticker; leave out for none
  photos: ["images/burmese-curl-18-1.jpg", "images/burmese-curl-18-2.jpg"],
  description: "Description of the hair.",
  care: ["optional", "custom care notes"]   // optional; leave out for the default notes
}
```

Sold out: set `inStock: false`. Price change: change `price`. Remove a hair: delete its block.

## Payments

Paystack Inline popup with the **public** key only (`pk_live_...`). Order details (hair, quantity, delivery, name, phone, address) are saved on the Paystack transaction as custom fields, so they show in the Paystack dashboard.

Because this is a static site, the amount is set in the browser. **Before dispatching, check that the amount paid in Paystack matches the price list.**

## Wording rule

Hair is sold per bundle or per full head. Weight is never shown.

## Never put here

The Paystack **secret** key (`sk_...`). This repo is public.

## After every change

Bump the `?v=` number on the three file links in `index.html` (style.css, products.js, app.js). GitHub Pages lets phones keep old copies for 10 minutes, and the new number makes them fetch the fresh files straight away.
