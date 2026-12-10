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
  var BLEND_NOTE = "This is a human and synthetic blend, not 100% human hair. It looks and moves naturally, holds its pattern well and costs much less. It should not be bleached or dyed, and it does best with low heat.";

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var naira = function (n) { return "₦" + Number(n).toLocaleString("en-NG"); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var canPay = function () { return !SHOP.comingSoon && /^pk_(live|test)_/.test(SHOP.paystackPublicKey || ""); };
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
      wa.href = waLink("Hi Mixtress Hair! I have a question.");
    }
    $("#year").textContent = new Date().getFullYear();

    var d = SHOP.delivery || [];
    $("#faqDelivery").innerHTML =
      d.map(function (o) {
        return "<strong>" + esc(o.label) + "</strong>: " + (o.fee ? naira(o.fee) : "free") + (o.note ? ". " + esc(o.note) : "") + ".";
      }).join("<br>") +
      "<br><br>We dispatch within 24 hours of payment (Monday to Saturday) and send you tracking details on WhatsApp.";
  }

  // ---------------- home ----------------
  function renderGrid() {
    // In stock first, sold out last.
    var list = PRODUCTS.slice().sort(function (a, b) { return (b.inStock ? 1 : 0) - (a.inStock ? 1 : 0); });
    var available = PRODUCTS.filter(function (p) { return p.inStock; }).length;
    $("#count").textContent = available + " in stock";

    $("#grid").innerHTML = list.map(function (p) {
      var sticker = p.inStock
        ? (p.tag ? '<span class="sticker">' + esc(p.tag) + "</span>" : "")
        : '<span class="sticker sold">Sold out</span>';
      return (
        '<a class="card' + (p.inStock ? "" : " out") + '" href="#/hair/' + esc(p.id) + '">' +
        sticker +
        '<div class="ph"><img loading="lazy" src="' + esc(photos(p)[0]) + '" alt="' + esc(p.name) + '"></div>' +
        '<div class="info">' +
        '<span class="name">' + esc(p.name) + "</span>" +
        '<span class="meta">' + esc(shortLength(p.length)) + "</span>" +
        '<span class="price">' + naira(p.price) + "</span>" +
        "</div></a>"
      );
    }).join("");
  }
  function shortLength(l) { return String(l || "").replace(/\s*\(.*\)$/, ""); }

  // ---------------- product page ----------------
  function renderDetail(p) {
    var pics = photos(p);
    var care = p.care && p.care.length ? p.care : DEFAULT_CARE;
    var el = $("#detail");

    el.innerHTML =
      '<a class="back" href="#shop">&larr; All hair</a>' +
      '<div class="pd">' +
      '<div class="gallery">' +
      (p.inStock ? "" : '<span class="sticker sold">Sold out</span>') +
      '<div class="slides">' +
      pics.map(function (src, i) { return '<img src="' + esc(src) + '" alt="' + esc(p.name) + " photo " + (i + 1) + '">'; }).join("") +
      "</div>" +
      (pics.length > 1 ? '<div class="dots">' + pics.map(function (_, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>" : "") +
      "</div>" +

      '<div class="pd-body">' +
      "<h1>" + esc(p.name) + "</h1>" +
      '<p class="pd-price">' + naira(p.price) + " <small>per pack</small></p>" +
      (p.inStock ? '<span class="pill in">In stock</span>' : '<span class="pill out">Sold out</span>') +

      '<table class="specs"><tbody>' +
      row("Texture", p.texture) +
      row("Length", p.length) +
      row("Weight", p.weight) +
      row("In a pack", p.perPack) +
      row("For a full head", p.fullHead) +
      row("Hair type", "Human and synthetic blend") +
      "</tbody></table>" +

      '<div class="honest"><strong>Honestly described</strong><p>' + esc(p.description || "") + " " + BLEND_NOTE + "</p></div>" +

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

  // ---------------- buy box ----------------
  function renderBuy(p) {
    var box = $("#buy");

    if (!p.inStock) {
      box.innerHTML =
        "<h3>Sold out</h3><p>This one has sold out. Follow us to know the moment it is back.</p>" +
        '<div class="stack">' +
        '<a class="btn full" href="' + igLink + '" target="_blank" rel="noopener">Follow @' + esc(SHOP.instagram) + "</a>" +
        (SHOP.whatsapp ? '<a class="btn full wa" href="' + waLink("Hi! Please tell me when " + p.name + " (" + shortLength(p.length) + ") is back in stock.") + '" target="_blank" rel="noopener">Tell me when it is back</a>' : "") +
        "</div>";
      return;
    }

    var d = SHOP.delivery || [];
    box.innerHTML =
      "<h3>Order this hair</h3>" +
      '<form id="orderForm" novalidate>' +
      '<div class="field"><span>How many packs?</span>' +
      '<div class="qty"><button type="button" data-q="-1" aria-label="One less">&minus;</button><output id="qty">1</output><button type="button" data-q="1" aria-label="One more">+</button></div></div>' +

      '<div class="field"><span>Delivery</span><div class="opts">' +
      d.map(function (o, i) {
        return '<label class="opt"><input type="radio" name="delivery" value="' + esc(o.id) + '"' + (i ? "" : " checked") + ">" +
          "<span>" + esc(o.label) + (o.note ? "<small>" + esc(o.note) + "</small>" : "") + "</span>" +
          "<b>" + (o.fee ? naira(o.fee) : "Free") + "</b></label>";
      }).join("") +
      "</div></div>" +

      '<label class="field"><span>Full name</span><input name="name" autocomplete="name" required></label>' +
      '<label class="field"><span>WhatsApp number</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="080..." required></label>' +
      '<label class="field"><span>Email (for your receipt)</span><input name="email" type="email" inputmode="email" autocomplete="email" required></label>' +
      '<label class="field" id="addrField"><span>Delivery address</span><textarea name="address" rows="3" autocomplete="street-address" placeholder="House, street, area, city, state"></textarea></label>' +

      '<div class="totals">' +
      '<div><span>Hair</span><span id="tHair"></span></div>' +
      '<div><span>Delivery</span><span id="tDel"></span></div>' +
      '<div class="grand"><span>Total</span><b id="tAll"></b></div>' +
      "</div>" +
      '<p class="err" id="err" hidden></p>' +
      (canPay()
        ? '<button class="btn full" type="submit" id="payBtn">Pay securely</button><p class="note">Card, bank transfer or USSD through Paystack.</p>'
        : '<button class="btn full" type="button" disabled>Online payment opens soon</button>' +
          (SHOP.whatsapp ? '<div class="stack"><a class="btn full wa" target="_blank" rel="noopener" href="' + waLink("Hi! I'm interested in " + p.name + " (" + shortLength(p.length) + ").") + '">Ask about this hair on WhatsApp</a></div>' : "")) +
      "</form>";

    var form = $("#orderForm");
    var qty = 1;

    function fee() {
      var id = (form.querySelector("input[name=delivery]:checked") || {}).value;
      var o = d.filter(function (x) { return x.id === id; })[0];
      return o ? o : { fee: 0, label: "" };
    }
    function update() {
      $("#qty").textContent = qty;
      var f = fee();
      $("#tHair").textContent = naira(p.price * qty);
      $("#tDel").textContent = f.fee ? naira(f.fee) : "Free";
      $("#tAll").textContent = naira(p.price * qty + f.fee);
      $("#addrField").hidden = f.id === "pickup";
    }

    form.addEventListener("click", function (e) {
      var b = e.target.closest("[data-q]");
      if (!b) return;
      qty = Math.min(10, Math.max(1, qty + Number(b.dataset.q)));
      update();
    });
    form.addEventListener("change", update);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!canPay()) return;
      var f = fee();
      var v = {
        name: form.elements.name.value.trim(),
        phone: form.elements.phone.value.trim(),
        email: form.elements.email.value.trim(),
        address: form.elements.address.value.trim()
      };
      var problem =
        !v.name ? "Please add your name." :
        v.phone.replace(/\D/g, "").length < 10 ? "Please add a WhatsApp number we can reach." :
        !/^\S+@\S+\.\S+$/.test(v.email) ? "Please add a valid email for your receipt." :
        f.id !== "pickup" && v.address.length < 8 ? "Please add your full delivery address." : "";
      var err = $("#err");
      err.hidden = !problem;
      err.textContent = problem;
      if (problem) return;
      pay(p, qty, f, v);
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

  function pay(p, qty, del, v) {
    var btn = $("#payBtn");
    btn.disabled = true;
    btn.textContent = "Opening payment...";
    var total = p.price * qty + del.fee;
    var field = function (name, value) {
      return { display_name: name, variable_name: name.toLowerCase().replace(/\W+/g, "_"), value: String(value) };
    };

    loadPaystack(function () {
      var popup = new window.PaystackPop();
      popup.newTransaction({
        key: SHOP.paystackPublicKey,
        email: v.email,
        amount: total * 100, // kobo
        currency: "NGN",
        metadata: {
          custom_fields: [
            field("Hair", p.name + " (" + p.id + ")"),
            field("Packs", qty),
            field("Price per pack", naira(p.price)),
            field("Delivery", del.label + " " + naira(del.fee)),
            field("Customer name", v.name),
            field("WhatsApp", v.phone),
            field("Address", del.id === "pickup" ? "Pickup" : v.address)
          ]
        },
        onSuccess: function (tx) { done(p, qty, del, v, total, tx.reference); },
        onCancel: function () { showErr("Payment was cancelled. You can try again when you are ready."); },
        onError: function (e) { showErr((e && e.message) || "Something went wrong with the payment. Please try again."); }
      });
    });
  }

  function done(p, qty, del, v, total, ref) {
    var msg =
      "Hi Mixtress Hair! I just paid for my order.\n" +
      "Ref: " + ref + "\n" +
      "Hair: " + p.name + " x " + qty + "\n" +
      "Total: " + naira(total) + "\n" +
      "Delivery: " + del.label + (del.id === "pickup" ? "" : "\nAddress: " + v.address) + "\n" +
      "Name: " + v.name;
    $("#buy").innerHTML =
      '<div class="done"><div class="big">&#127881;</div>' +
      "<h3>Thank you, " + esc(v.name.split(" ")[0]) + "!</h3>" +
      "<p>Your payment of <strong>" + naira(total) + "</strong> went through.</p>" +
      '<p>Order reference: <span class="ref">' + esc(ref) + "</span></p>" +
      "<p>We will message you on WhatsApp within 24 hours to confirm delivery. A receipt is on its way to " + esc(v.email) + ".</p>" +
      (SHOP.whatsapp ? '<div class="stack"><a class="btn full wa" target="_blank" rel="noopener" href="' + waLink(msg) + '">Send my order on WhatsApp</a></div>' : "") +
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
      document.title = "Mixtress Hair | Blend bundles, honestly described";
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
