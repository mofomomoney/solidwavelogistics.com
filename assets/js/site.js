/* SolidWave Logistics — the website's script: the icons, the menu on a phone, how to reach us, the sample screens of
   SolidWave Tracker shrunk to fit, and the two forms (a business's request for route coverage, and the Class A driver
   application). */
(function () {
  "use strict";

  /* ---------- how to reach us: the one place these are kept (README.txt says what to change) ---------- */
  var CONTACT = { email: "info@solidwavelogistics.com", phone: "" };

  /* ---------- small icons, drawn in lines like the rest of the page ---------- */
  var line = function (paths) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>'; };
  var ICON = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    checkc: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#2F8CFF"/><path d="M7 12.4l3.2 3.1L17 8.8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pin: line('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'),
    truck: line('<path d="M2.5 6.5h11v10h-11zM13.5 10h4.2l3.3 3.4v3.1h-7.5"/><circle cx="6.5" cy="17.5" r="1.9"/><circle cx="17" cy="17.5" r="1.9"/>'),
    gear: line('<circle cx="12" cy="12" r="3"/><path d="M10.3 2.9h3.4l.5 2.4 1.8 1 2.3-.8 1.7 2.9-1.8 1.6v2l1.8 1.6-1.7 2.9-2.3-.8-1.8 1-.5 2.4h-3.4l-.5-2.4-1.8-1-2.3.8-1.7-2.9 1.8-1.6v-2L3.9 8.4l1.7-2.9 2.3.8 1.8-1z"/>'),
    layers: line('<path d="M12 3 2.5 8 12 13l9.5-5z"/><path d="M2.5 12.2 12 17.2l9.5-5"/><path d="M2.5 16.4 12 21.4l9.5-5"/>'),
    coins: line('<ellipse cx="12" cy="5.8" rx="7" ry="2.6"/><path d="M5 5.8v4c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-4"/><path d="M5 9.8v4.2c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V9.8"/><path d="M5 14v4.2c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V14"/>'),
    calendar: line('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17.5h2"/>'),
    route: line('<path d="M6 21s-3.4-2.9-3.4-5.8a3.4 3.4 0 0 1 6.8 0C9.4 18.1 6 21 6 21z"/><circle cx="6" cy="15.2" r="1"/><path d="M18 10.6s-3.4-2.9-3.4-5.8a3.4 3.4 0 0 1 6.8 0c0 2.9-3.4 5.8-3.4 5.8z"/><circle cx="18" cy="4.8" r="1"/><path d="M10.4 19.6c3.2 0 6.1-1.2 6.1-3.6 0-2.6-5.2-2.2-5.2-4.7 0-1.6 1.6-2.4 3.4-2.4" stroke-dasharray="2 2.6"/>'),
    forklift: line('<path d="M3 16v-5h9l2.5 3v2"/><path d="M5 11V6h4.5l2 5"/><path d="M17.5 4v14h4"/><path d="M14.5 13.5h3"/><circle cx="6.5" cy="18" r="2"/><circle cx="12.5" cy="18" r="2"/>'),
    doc: line('<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 12.5h7M8.5 16h7M8.5 9h3"/>'),
    phone: line('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),
    people: line('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.2" cy="9" r="2.5"/><path d="M15.8 14.3c.4-.1.9-.2 1.4-.2 2.5 0 4.3 2 4.3 4.6"/>'),
    wheel: line('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M3.4 10.6C6 9.7 8.9 9.2 12 9.2s6 .5 8.6 1.4M10.2 13.9 7 20M13.8 13.9 17 20"/>'),
    mail: line('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    ops: line('<path d="M3 12h4l2.5-6 5 12 2.5-6H21"/>'),
    store: line('<path d="M4.5 10v10h15V10"/><path d="M3 9.5 5 4h14l2 5.5a2.4 2.4 0 0 1-4.5 1.1 2.4 2.4 0 0 1-4.5 0 2.4 2.4 0 0 1-4.5 0A2.4 2.4 0 0 1 3 9.5z"/><path d="M10 20v-5h4v5"/>'),
    user: line('<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5c.6-3.9 3.7-6.5 7.5-6.5s6.9 2.6 7.5 6.5"/>'),
    folder: line('<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>'),
    bell: line('<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'),
    account: line('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.6 18.4c1.2-2.1 3.1-3.2 5.4-3.2s4.2 1.1 5.4 3.2"/>'),
    x: line('<path d="M6 6l12 12M18 6 6 18"/>')
  };
  document.querySelectorAll("[data-icon]").forEach(function (el) { el.outerHTML = ICON[el.dataset.icon] || ""; });

  /* ---------- the menu on a phone or a tablet: opens and closes; a link, Escape or a tap elsewhere closes it ---------- */
  var menuBtn = document.querySelector(".menu-btn"), siteNav = document.getElementById("site-nav");
  if (menuBtn && siteNav) {
    var setMenu = function (open) { siteNav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open ? "true" : "false"); menuBtn.querySelector("span").textContent = open ? "Close" : "Menu"; };
    menuBtn.addEventListener("click", function () { setMenu(!siteNav.classList.contains("open")); });
    siteNav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && siteNav.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });
    document.addEventListener("click", function (e) { if (siteNav.classList.contains("open") && !e.target.closest(".nav")) setMenu(false); });
  }

  /* ---------- how to reach us, filled in wherever the page asks for it ---------- */
  var tel = CONTACT.phone.replace(/[^\d+]/g, "");
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var k = el.dataset.contact;
    if (k === "email") { el.href = "mailto:" + CONTACT.email; var t = el.querySelector("[data-text]"); if (t) t.textContent = CONTACT.email; }
    if (k === "phone") {
      /* no phone number yet: its link stays off the page */
      if (!tel) { el.hidden = true; return; }
      el.href = "tel:" + tel; var p = el.querySelector("[data-text]"); if (p) p.textContent = CONTACT.phone;
    }
  });
  document.querySelectorAll("[data-email]").forEach(function (el) { el.textContent = CONTACT.email; });
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- the sample screens of SolidWave Tracker: drawn at one size and shrunk to fit their place, so they look
     the same on a phone as on a computer ---------- */
  var fits = [].slice.call(document.querySelectorAll(".fit"));
  var refit = function () {
    fits.forEach(function (b) {
      var c = b.firstElementChild; if (!c) return;
      var w = c.offsetWidth, room = b.clientWidth, s = Math.min(1, room / w);
      c.style.transform = s < 1 ? "scale(" + s.toFixed(4) + ")" : "";
      c.style.left = s < 1 ? "0" : Math.max(0, (room - w) / 2) + "px";
      b.style.height = Math.ceil(c.offsetHeight * s) + "px";
    });
  };
  if (fits.length) {
    refit();
    var queued = false;
    window.addEventListener("resize", function () { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; refit(); }); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
    window.addEventListener("load", refit);
  }

  /* ---------- the forms. There's no server behind the site yet, so sending one opens the visitor's own email
     with everything filled in, addressed to us; if their email doesn't open, they can copy it and send it
     themselves. Each box says what's wrong right under it ---------- */
  var digits = function (v) { return v.replace(/\D/g, "").length; };
  var FORMS = {
    inquire: {
      what: "request",
      checks: {
        name: function (v) { return v.length >= 2 ? "" : "Enter your name."; },
        org: function (v) { return v.length >= 2 ? "" : "Enter your company's name."; },
        email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : v ? "Check the email address, like name@company.com." : "Enter your email address."; },
        phone: function (v) { return !v || digits(v) >= 10 ? "" : "Enter all 10 digits, or leave it empty."; },
        region: function (v) { return v ? "" : "Choose where your routes run."; },
        details: function (v) { return v.length >= 10 ? "" : "Tell us a little about your routes."; }
      },
      subject: function (v) { return "Route coverage request: " + v.org; },
      body: function (v) { return ["Name: " + v.name, "Company: " + v.org, "Email: " + v.email, "Phone: " + (v.phone || "(not given)"),
        "Service region: " + v.region, "", "Route requirements:", v.details].join("\n"); }
    },
    apply: {
      what: "application",
      checks: {
        name: function (v) { return v.length >= 2 ? "" : "Enter your full name."; },
        phone: function (v) { return digits(v) >= 10 ? "" : v ? "Enter all 10 digits of your phone number." : "Enter your phone number."; },
        where: function (v) { return v.length >= 2 ? "" : "Enter your city or ZIP code."; },
        years: function (v) { return v ? "" : "Choose how long you've had your Class A."; },
        equipment: function () { return ""; }
      },
      subject: function (v) { return "Driver application: " + v.name; },
      body: function (v) { return ["Name: " + v.name, "Phone: " + v.phone, "City or ZIP: " + v.where,
        "Years with a Class A: " + v.years, "Equipment driven: " + (v.equipment || "(not given)")].join("\n"); }
    }
  };
  var mark = function (el, err) {
    var box = el.closest(".f"), id = el.id + "-err", small = document.getElementById(id);
    el.setAttribute("aria-invalid", err ? "true" : "false");
    if (err) {
      if (!small) { small = document.createElement("small"); small.className = "err"; small.id = id; box.appendChild(small); }
      small.textContent = err; el.setAttribute("aria-describedby", id);
    } else if (small) { small.remove(); el.removeAttribute("aria-describedby"); }
  };
  /* a box to choose from reads as empty (gray) until something is chosen */
  var shade = function (sel) { sel.classList.toggle("empty", !sel.value); };
  document.querySelectorAll(".f select").forEach(function (s) { shade(s); s.addEventListener("change", function () { shade(s); }); });
  /* the email app opens by following a mailto: link; the page checks can watch it instead */
  var openMail = function (href) { if (window.__openMail) window.__openMail(href); else window.location.href = href; };
  var copyText = function (text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, fail) {
      var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.left = "-9999px";
      document.body.appendChild(ta); ta.select(); var done = false; try { done = document.execCommand("copy"); } catch (e) { done = false; } ta.remove(); done ? ok() : fail();
    });
  };
  Object.keys(FORMS).forEach(function (fid) {
    var form = document.getElementById(fid), F = FORMS[fid]; if (!form) return;
    var msg = form.querySelector(".msg");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var E = form.elements;
      if (E.website && E.website.value) return;   /* only a robot fills in the hidden box */
      var v = {}, bad = [];
      Object.keys(F.checks).forEach(function (k) {
        var el = E[k]; v[k] = el.value.trim();
        var err = F.checks[k](v[k]); mark(el, err); if (err) bad.push(el);
      });
      if (bad.length) {
        msg.className = "msg bad";
        msg.textContent = bad.length === 1 ? "One box needs a fix: it's marked above." : bad.length + " boxes need a fix: they're marked above.";
        bad[0].focus(); return;
      }
      var body = F.body(v), subject = F.subject(v);
      openMail("mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body + "\n"));
      /* what happens next, and what to do if no email app opened */
      msg.className = "msg good"; msg.textContent = "";
      var b = document.createElement("b"); b.textContent = "Almost done: your email app should have opened with your " + F.what + " filled in. Press Send there.";
      var p = document.createElement("span"); p.textContent = "Nothing opened? Copy your " + F.what + " and email it to ";
      var a = document.createElement("a"); a.href = "mailto:" + CONTACT.email; a.textContent = CONTACT.email;
      var c = document.createElement("button"); c.type = "button"; c.className = "copy"; c.textContent = "Copy my " + F.what;
      c.addEventListener("click", function () {
        copyText("To: " + CONTACT.email + "\nSubject: " + subject + "\n\n" + body).then(function () { c.textContent = "Copied"; }, function () { c.textContent = "Couldn't copy: select the text in the boxes instead"; });
      });
      msg.append(b, p, a, document.createTextNode(". "), c);
    });
    form.addEventListener("input", function (e) { if (e.target.getAttribute("aria-invalid") === "true") mark(e.target, ""); });
    form.addEventListener("change", function (e) { if (e.target.tagName === "SELECT" && e.target.value && e.target.getAttribute("aria-invalid") === "true") mark(e.target, ""); });
  });
})();
