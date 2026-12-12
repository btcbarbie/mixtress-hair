(function () {
  "use strict";

  var SHOP = window.SHOP || {};
  var PRODUCTS = (window.PRODUCTS || []).slice();

  // Care notes used when a product does not list its own.
  var DEFAULT_CARE = [
    "Detangle gently from the tips up, with fingers or a wide tooth comb.",
    "Wash with a mild shampoo and conditioner, in cool or lukewarm water.",
    "Let it air dry. If you must use heat, keep it low.",
    "Sleep in a satin bonnet to stop rubbing and tangles.",
    "Keep heavy oils and gels away from the weft."
  ];
  var BLEND_NOTE = "A human and synthetic blend, not 100% human hair. Natural look and movement for much less money. Do not bleach or dye it, and keep heat low.";

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var naira = function (n) { return "₦" + Number(n).toLocaleString("en-NG"); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  // A product with test: true is a private payment test. It is hidden from the
  // shop, can be paid for even while comingSoon is on, and has no delivery fee.
  var canPay = function (p) {
    return (!SHOP.comingSoon || !!(p && p.test)) && /^pk_(live|test)_/.test(SHOP.paystackPublicKey || "");
  };
  var waLink = function (text) {
    return SHOP.whatsapp ? "https://wa.me/" + SHOP.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "") : "";
  };
  var igLink = "https://instagram.com/" + (SHOP.instagram || "mixtresshair");

  // Soft aqua placeholder for products without a photo yet.
  function placeholder(label) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4F4F4"/><stop offset="1" stop-color="#85CED1"/></linearGradient></defs>' +
      '<rect width="400" height="500" fill="url(#g)"/>' +
      '<g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7">' +
      '<path d="M60 60c40 40-40 80 0 120s-40 80 0 120 -40 80 0 120"/>' +
      '<path d="M140 40c40 40-40 80 0 120s-40 80 0 120 -40 80 0 120"/>' +
      '<path d="M220 60c40 40-40 80 0 120s-40 80 0 120 -40 80 0 120"/>' +
      '<path d="M300 40c40 40-40 80 0 120s-40 80 0 120 -40 80 0 120"/></g>' +
      '<rect x="40" y="410" width="320" height="56" rx="28" fill="#fff" opacity=".9"/>' +
      '<text x="200" y="446" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="24" fill="#2B2B2E">' +
      esc(label) + "</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function photos(p) {
    return p.photos && p.photos.length ? p.photos : [placeholder("Photo coming soon")];
  }

  // ---------------- shared bits ----------------
  function setupChrome() {
    if (SHOP.comingSoon) $("#notice").hidden = false;
    $("#igTop").href = igLink;
    $("#igFoot").href = igLink;
    $("#igFoot").textContent = "Instagram @" + (SHOP.instagram || "mixtresshair");
    if (SHOP.whatsapp) {
      var wa = $("#waFoot");
      wa.hidden = false;
      wa.href = waLink();
    }
    $("#year").textContent = new Date().getFullYear();

    var d = SHOP.delivery || [];
    $("#faqDelivery").innerHTML =
      esc(SHOP.dispatchNote || "") + " Abuja orders come by dispatch rider. Everywhere else, we deliver with GIG Logistics. Your delivery fee is worked out from your state at checkout:" +
      "<ul>" + d.map(function (z) {
        return "<li><strong>" + esc(z.zone) + "</strong>" + (z.states.length > 1 ? " (" + esc(z.states.join(", ")) + ")" : "") + ": " + (z.feeLarge && z.feeLarge !== z.fee ? naira(z.fee) + " (" + naira(z.feeLarge) + " for orders over " + small() + " bundles). " : naira(z.fee) + " flat. ") + esc(z.days.charAt(0).toUpperCase() + z.days.slice(1)) + ".</li>";
      }).join("") + "</ul>";
  }

  // ---------------- home ----------------
  // "in" = can be ordered, "soon" = on its way to us, "out" = sold out.
  function status(p) {
    if (p.status === "arriving") return "soon";
    if (p.status === "soldout" || p.inStock === false) return "out";
    return "in";
  }
  var ORDER = { "in": 0, "soon": 1, "out": 2 };
  var hasPrice = function (n) { return typeof n === "number" && n > 0; };

  function renderGrid() {
    // In stock first, then arriving soon, sold out last.
    var shown = PRODUCTS.filter(function (p) { return !p.test; });
    var list = shown.slice().sort(function (a, b) { return ORDER[status(a)] - ORDER[status(b)]; });
    var nIn = shown.filter(function (p) { return status(p) === "in"; }).length;
    var nSoon = shown.filter(function (p) { return status(p) === "soon"; }).length;
    $("#count").textContent = nIn ? nIn + " in stock" + (nSoon ? ", " + nSoon + " arriving soon" : "") : (nSoon ? nSoon + " hairs arriving soon" : "");

    $("#grid").innerHTML = list.map(function (p) {
      var st = status(p), opts = options(p), main = opts[0];
      var sticker =
        st === "out" ? '<span class="sticker sold">Sold out</span>' :
        st === "soon" ? '<span class="sticker soon">Arriving soon</span>' :
        (p.tag ? '<span class="sticker">' + esc(p.tag) + "</span>" : "");
      var price = hasPrice(main.price)
        ? naira(main.price) + ' <small class="per">/ ' + main.one + "</small>" +
          (opts[1] && hasPrice(opts[1].price) ? '<small class="also">or ' + naira(opts[1].price) + " / " + opts[1].one + "</small>" : "")
        : '<small class="per">Price coming soon</small>';
      return (
        '<a class="card' + (st === "out" ? " out" : "") + '" href="#/hair/' + esc(p.id) + '">' +
        sticker +
        '<div class="ph"><img loading="lazy" src="' + esc(photos(p)[0]) + '" alt="' + esc(p.name) + '"></div>' +
        '<div class="info">' +
        '<span class="name">' + esc(p.name) + "</span>" +
        '<span class="meta">' + esc(shortLength(p.length) || p.texture || "") + "</span>" +
        '<span class="price">' + price + "</span>" +
        "</div></a>"
      );
    }).join("");
  }

  // How a hair can be bought. Most hairs have one option; sellBy "both"
  // has two (full head or single bundles) that share one bundle stock.
  //   key: "head" or "bundle", one/many: unit names, price: per unit,
  //   bundles: bundles in one unit, max: most a customer can order.
  function options(p) {
    var hb = p.headBundles || 4;
    var head = { key: "head", one: "full head", many: "full heads", price: p.price, bundles: hb, free: !!p.test };
    var bundle = { key: "bundle", one: "bundle", many: "bundles", price: p.sellBy === "both" ? p.bundlePrice : p.price, bundles: 1, free: !!p.test };
    if (p.sellBy === "both") {
      var sb = typeof p.stockBundles === "number" ? p.stockBundles : hb * 2;
      head.max = Math.floor(sb / hb);
      bundle.max = sb;
      return head.max > 0 ? [head, bundle] : [bundle];
    }
    if (p.sellBy === "head") { head.max = typeof p.stock === "number" ? p.stock : 4; return [head]; }
    bundle.max = typeof p.stock === "number" ? p.stock : 16;
    return [bundle];
  }
  function unitName(o, n) { return n === 1 ? o.one : o.many; }
  function small() { return SHOP.smallOrderBundles || 8; }
  function shortLength(l) { return String(l || "").replace(/\s*\(.*\)$/, ""); }

  // ---------------- product page ----------------
  function renderDetail(p) {
    var pics = photos(p);
    var care = p.care && p.care.length ? p.care : DEFAULT_CARE;
    var el = $("#detail");
    var st = status(p), opts = options(p), main = opts[0];
    var blend = p.blend !== false;
    var soldAs =
      p.sellBy === "both" ? "Full head or single bundles" :
      main.key === "head" ? "Full head" : "Single bundle";
    var priceLine = hasPrice(main.price)
      ? naira(main.price) + " <small>per " + main.one + "</small>" +
        (opts[1] && hasPrice(opts[1].price) ? ' <small class="also">or ' + naira(opts[1].price) + " per " + opts[1].one + "</small>" : "")
      : "<small>Price coming soon</small>";
    var pill =
      st === "in" ? '<span class="pill in">In stock</span>' :
      st === "soon" ? '<span class="pill soon">Arriving soon</span>' : '<span class="pill out">Sold out</span>';

    el.innerHTML =
      '<a class="back" href="#shop">&larr; All hair</a>' +
      '<div class="pd">' +
      '<div class="gallery">' +
      (st === "out" ? '<span class="sticker sold">Sold out</span>' : st === "soon" ? '<span class="sticker soon">Arriving soon</span>' : "") +
      '<div class="slides">' +
      pics.map(function (src, i) { return '<img src="' + esc(src) + '" alt="' + esc(p.name) + " photo " + (i + 1) + '">'; }).join("") +
      "</div>" +
      (pics.length > 1 ? '<div class="dots">' + pics.map(function (_, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>" : "") +
      "</div>" +

      '<div class="pd-body">' +
      "<h1>" + esc(p.name) + "</h1>" +
      '<p class="pd-price">' + priceLine + "</p>" +
      pill +

      '<table class="specs"><tbody>' +
      row("Texture", p.texture) +
      row("Colour", p.colour) +
      row("Length", p.length || (st === "soon" ? "Measured when it arrives" : "")) +
      row("Sold as", soldAs) +
      row(main.key === "head" ? "What you get" : "For a full head", p.fullHead) +
      row("Hair type", blend ? "Human and synthetic blend" : p.hairType) +
      "</tbody></table>" +

      '<div class="honest"><strong>About this hair</strong>' + (p.description ? "<p>" + esc(p.description) + "</p>" : "") + (blend ? '<p class="blend">' + esc(p.blendNote || BLEND_NOTE) + "</p>" : "") + "</div>" +

      "<h3>Care notes</h3>" +
      '<ul class="care">' + care.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" +

      '<div class="buy" id="buy"></div>' +
      "</div></div>";

    renderBuy(p);
    wireGallery(el);
    window.scrollTo(0, 0);
  }
  function row(k, v) { return v ? "<tr><th>" + esc(k) + "</th><td>" + esc(v) + "</td></tr>" : ""; }

  function wireGallery(el) {
    var slides = $(".slides", el), dots = el.querySelectorAll(".dots i");
    if (!slides || !dots.length) return;
    slides.addEventListener("scroll", function () {
      var i = Math.round(slides.scrollLeft / slides.clientWidth);
      dots.forEach(function (d, j) { d.classList.toggle("on", i === j); });
    }, { passive: true });
  }

  // ---------------- delivery by state ----------------
  // Every state the shop delivers to, with its zone (fee + delivery time).
  function stateList() {
    var out = [];
    (SHOP.delivery || []).forEach(function (z) {
      (z.states || []).forEach(function (s) { out.push({ state: s, zone: z }); });
    });
    // FCT first, then A to Z.
    return out.sort(function (a, b) {
      if (/FCT/.test(a.state)) return -1;
      if (/FCT/.test(b.state)) return 1;
      return a.state.localeCompare(b.state);
    });
  }

  // Bigger orders cost more to send. A full head counts as its bundles.
  function feeFor(zone, qty, o) {
    if (o.free) return 0;
    var bundles = qty * o.bundles;
    return bundles <= small() ? zone.fee : (zone.feeLarge || zone.fee);
  }

  // ---------------- buy box ----------------
  function renderBuy(p) {
    var box = $("#buy");
    var st = status(p), opts = options(p);

    if (st === "soon") {
      var left = opts.map(function (o) { return o.max; });
      box.innerHTML =
        "<h3>Arriving soon</h3><p>This hair is on its way to us. Ordering opens the moment it lands" +
        (opts[0].key === "head" && typeof p.stock === "number" || p.sellBy === "both" ? ", and there " + (left[0] === 1 ? "is only <strong>1 " + opts[0].one : "are only <strong>" + left[0] + " " + opts[0].many) + "</strong> in this batch" : "") +
        ". Follow us on Instagram to see it first.</p>" +
        '<div class="stack">' +
        '<a class="btn full" href="' + igLink + '" target="_blank" rel="noopener">Follow @' + esc(SHOP.instagram) + "</a>" +
        "</div>";
      return;
    }

    if (st === "in" && !hasPrice(opts[0].price)) {
      box.innerHTML =
        "<h3>Price coming soon</h3><p>We are setting the price for this hair. Follow us on Instagram to see it first.</p>" +
        '<div class="stack">' +
        '<a class="btn full" href="' + igLink + '" target="_blank" rel="noopener">Follow @' + esc(SHOP.instagram) + "</a>" +
        "</div>";
      return;
    }

    if (st === "out" || opts[0].max < 1) {
      box.innerHTML =
        "<h3>Sold out</h3><p>This one has sold out. Follow us on Instagram to see the moment it is back.</p>" +
        '<div class="stack">' +
        '<a class="btn full" href="' + igLink + '" target="_blank" rel="noopener">Follow @' + esc(SHOP.instagram) + "</a>" +
        "</div>";
      return;
    }

    var states = stateList();
    box.innerHTML =
      "<h3>Order this hair</h3>" +
      '<form id="orderForm" novalidate>' +
      (opts.length > 1
        ? '<div class="field"><span>Buy as</span><div class="seg">' + opts.map(function (o, i) {
            return '<label><input type="radio" name="opt" value="' + i + '"' + (i ? "" : " checked") + "><span>" + (o.key === "head" ? "Full head" : "Single bundles") + " <small>" + naira(o.price) + "</small></span></label>";
          }).join("") + "</div></div>"
        : "") +
      '<div class="field"><span id="qtyLabel"></span>' +
      '<div class="qty"><button type="button" data-q="-1" aria-label="One less">&minus;</button><output id="qty">1</output><button type="button" data-q="1" aria-label="One more">+</button></div></div>' +

      '<label class="field"><span>Full name</span><input name="name" autocomplete="name" required></label>' +
      '<label class="field"><span>Phone number</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="080..." required><small class="hint">The delivery rider calls this number.</small></label>' +
      '<label class="field"><span>Email</span><input name="email" type="email" inputmode="email" autocomplete="email" required><small class="hint">Your receipt and order updates go here.</small></label>' +

      '<label class="field"><span>State</span><select name="state" required>' +
      '<option value="">Choose your state</option>' +
      states.map(function (s, i) { return '<option value="' + i + '">' + esc(s.state) + "</option>"; }).join("") +
      "</select></label>" +
      '<label class="field"><span>City or area</span><input name="city" autocomplete="address-level2" placeholder="e.g. Gwarinpa, Wuse 2, Ikeja" required></label>' +
      '<label class="field"><span>Delivery address</span><textarea name="address" rows="2" autocomplete="street-address" placeholder="House number, street, nearest landmark" required></textarea></label>' +

      '<div class="totals">' +
      '<div><span>Hair</span><span id="tHair"></span></div>' +
      '<div><span>Delivery <small id="tDays" class="muted"></small></span><span id="tDel"></span></div>' +
      '<div class="grand"><span>Total</span><b id="tAll"></b></div>' +
      "</div>" +
      '<p class="err" id="err" hidden></p>' +
      (canPay(p)
        ? '<button class="btn full" type="submit" id="payBtn">Pay securely</button><p class="note">Card, bank transfer or USSD through Paystack.</p>'
        : '<button class="btn full" type="button" disabled>Online payment opens soon</button>') +
      "</form>";

    var form = $("#orderForm");
    var qty = 1;
    function opt() {
      var r = form.elements.opt;
      return opts[r ? Number(r.value) : 0];
    }

    function zone() {
      var i = form.elements.state.value;
      return i === "" ? null : states[Number(i)];
    }
    function update() {
      var o = opt();
      qty = Math.min(o.max, Math.max(1, qty));
      $("#qtyLabel").textContent = o.key === "head" ? "How many full heads?" : "How many bundles?";
      $("#qty").textContent = qty;
      var z = zone();
      $("#tHair").textContent = naira(o.price * qty);
      $("#tDel").textContent = z ? naira(feeFor(z.zone, qty, o)) : "Choose your state";
      $("#tDays").textContent = z ? "(" + z.zone.days + ")" : "";
      $("#tAll").textContent = naira(o.price * qty + (z ? feeFor(z.zone, qty, o) : 0));
    }

    form.addEventListener("click", function (e) {
      var b = e.target.closest("[data-q]");
      if (!b) return;
      qty = Math.min(opt().max, Math.max(1, qty + Number(b.dataset.q)));
      update();
    });
    form.addEventListener("change", update);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!canPay(p)) return;
      var el = form.elements, z = zone();
      var v = {
        name: el.name.value.trim(),
        phone: el.phone.value.trim(),
        email: el.email.value.trim(),
        city: el.city.value.trim(),
        address: el.address.value.trim()
      };
      var problem =
        !v.name ? "Please add your full name." :
        v.phone.replace(/\D/g, "").length < 10 ? "Please add a phone number the rider can call." :
        !/^\S+@\S+\.\S+$/.test(v.email) ? "Please add a valid email for your receipt." :
        !z ? "Please choose your state." :
        v.city.length < 2 ? "Please add your city or area." :
        v.address.length < 3 ? "Please add your delivery address." : "";
      var err = $("#err");
      err.hidden = !problem;
      err.textContent = problem;
      if (problem) return;
      v.state = z.state;
      pay(p, opt(), qty, z.zone, v);
    });
    update();
  }

  // ---------------- Paystack ----------------
  function loadPaystack(cb) {
    if (window.PaystackPop) return cb();
    var s = document.createElement("script");
    s.src = "https://js.paystack.co/v2/inline.js";
    s.onload = cb;
    s.onerror = function () { showErr("Could not load the payment window. Please check your internet and try again."); };
    document.head.appendChild(s);
  }
  function showErr(msg) {
    var err = $("#err");
    if (err) { err.hidden = false; err.textContent = msg; }
    var b = $("#payBtn");
    if (b) { b.disabled = false; b.textContent = "Pay securely"; }
  }

  function pay(p, o, qty, z, v) {
    var btn = $("#payBtn");
    btn.disabled = true;
    btn.textContent = "Opening payment...";
    var fee = feeFor(z, qty, o);
    var total = o.price * qty + fee;
    var field = function (name, value) {
      return { display_name: name, variable_name: name.toLowerCase().replace(/\W+/g, "_"), value: String(value) };
    };
    var parts = v.name.split(/\s+/);

    loadPaystack(function () {
      var popup = new window.PaystackPop();
      popup.newTransaction({
        key: SHOP.paystackPublicKey,
        email: v.email,
        firstName: parts[0],
        lastName: parts.slice(1).join(" "),
        phone: v.phone,
        amount: total * 100, // kobo
        currency: "NGN",
        metadata: {
          custom_fields: [
            field("Hair", p.name + " (" + p.id + ")"),
            field("Quantity", qty + " " + unitName(o, qty)),
            field("Price each", naira(o.price) + " per " + o.one),
            field("Delivery fee", naira(fee) + " (" + z.zone + ")"),
            field("Customer name", v.name),
            field("Phone", v.phone),
            field("Address", v.address + ", " + v.city + ", " + v.state)
          ]
        },
        onSuccess: function (tx) { done(p, o, qty, z, v, total, tx.reference); },
        onCancel: function () { showErr("Payment was cancelled. You can try again when you are ready."); },
        onError: function (e) { showErr((e && e.message) || "Something went wrong with the payment. Please try again."); }
      });
    });
  }

  function done(p, o, qty, z, v, total, ref) {
    $("#buy").classList.add("is-done");
    $("#buy").innerHTML =
      '<div class="done"><div class="big">&#127881;</div>' +
      "<h3>Thank you, " + esc(v.name.split(" ")[0]) + "!</h3>" +
      "<p>Your payment of <strong>" + naira(total) + "</strong> went through and your order is confirmed.</p>" +
      '<p>Order reference: <span class="ref">' + esc(ref) + "</span></p>" +
      '<ul class="next">' +
      "<li><strong>Receipt:</strong> sent to " + esc(v.email) + ".</li>" +
      "<li><strong>Hair:</strong> " + esc(p.name) + ", " + qty + " " + unitName(o, qty) + ".</li>" +
      "<li><strong>Delivering to:</strong> " + esc(v.address + ", " + v.city + ", " + v.state) + ".</li>" +
      "<li><strong>Delivery:</strong> " + esc(SHOP.dispatchNote || "") + " The rider will call " + esc(v.phone) + ".</li>" +
      "</ul>" +
      '<p class="note">Screenshot this page to keep your order reference.</p>' +
      "</div>";
  }

  // ---------------- routing ----------------
  var lastScroll = 0;
  function route() {
    var m = location.hash.match(/^#\/hair\/([\w-]+)/);
    var p = m && PRODUCTS.filter(function (x) { return x.id === m[1]; })[0];
    var home = $("#home"), detail = $("#detail");
    if (p) {
      if (!home.hidden) lastScroll = window.scrollY;
      home.hidden = true;
      detail.hidden = false;
      document.title = p.name + " | Mixtress Hair";
      renderDetail(p);
    } else {
      var wasDetail = !detail.hidden;
      detail.hidden = true;
      detail.innerHTML = "";
      home.hidden = false;
      document.title = "Mixtress Hair | A culture of good hair";
      if (location.hash.length > 1 && location.hash.indexOf("#/") !== 0) {
        var target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      } else if (wasDetail) {
        window.scrollTo(0, lastScroll);
      }
    }
  }

  setupChrome();
  renderGrid();
  window.addEventListener("hashchange", route);
  route();
})();
