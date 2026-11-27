/* =========================================================
   Science Olympiad at Ohio State — prototype script
   - Builds the shared header + footer on every page
     (stands in for Divi's Theme Builder global header/footer)
   - Dropdowns, mobile menu, sticky-header shrink
   - Countdown, scroll reveals, stat count-up, section scrollspy
   - Prototype-only design panel (colors / fonts / notes)
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Site facts: edit once, used everywhere ---------- */
  var SITE = {
    name: "Science Olympiad at Ohio State",
    fullName: "Science Olympiad at The Ohio State University",
    registerUrl: "https://forms.gle/yP8EdqAqbEzgXrN56",
    email: "osuscienceolympiad@gmail.com",
    instagram: "https://www.instagram.com/osu.scioly/",
    instagramHandle: "@osu.scioly",
    invitational: {
      year: 2027,
      edition: "6th Annual",
      dateLong: "Saturday, January 23, 2027",
      dateShort: "Jan 23, 2027",
      deadlineDate: "Friday, December 4, 2026",   /* registration AND payment deadline (one date; Divi variables "New - Deadline date" and "New - Deadline time") */
      deadlineTime: "11:59 PM",
      startsAt: "2027-01-23T07:30:00-05:00"
    }
  };

  /* ---------- Navigation: tabs and their subtab pages ----------
     Every subtab is its own page. A tab's first subtab IS the tab's page
     (clicking "Invitational" opens Overview). In WordPress these become
     parent pages with child pages, e.g. /invitational/ and /invitational/event-day/.
     Pages that aren't in the menu (like Past Updates) set data-sub to the subtab
     they belong under, so that subtab stays highlighted. */
  var NAV = [
    { id: "invitational", label: "Invitational", href: "invitational.html", side: "left", sections: [
      { id: "overview", label: "Overview", desc: "Date, venue, fees and registration", href: "invitational.html" },
      { id: "treasurers", label: "Payment Details", desc: "Fees, due dates and the W-9", href: "invitational-treasurers.html" },
      { id: "events", label: "Events & Rules", desc: "This season's events and the official rules", href: "invitational-events.html" },
      { id: "event-day", label: "Event Day", desc: "Schedule, map, parking and food", href: "invitational-event-day.html" },
      { id: "past-tests", label: "Past Tests & Results", desc: "Practice with our previous exams", href: "invitational-past-tests.html" },
      { id: "faq", label: "FAQ", desc: "Common questions about the tournament", href: "invitational-faq.html" }
    ]},
    { id: "about", label: "About", href: "about.html", side: "left", sections: [
      { id: "who-we-are", label: "Who We Are", desc: "Our mission and our story", href: "about.html" },
      { id: "impact", label: "Impact", desc: "What we do and the difference it makes", href: "about-impact.html" },
      { id: "team", label: "Our Team", desc: "Our officers and advisors", href: "about-team.html" }
    ]},
    { id: "get-involved", label: "Get Involved", href: "get-involved.html", side: "right", sections: [
      { id: "join", label: "Join the Club", desc: "For OSU students: roles and how to join", href: "get-involved.html" },
      { id: "volunteer", label: "Volunteer", desc: "Help run a tournament day", href: "get-involved-volunteer.html" },
      { id: "sponsor", label: "Sponsor Us", desc: "Support Science Olympiad at Ohio State", href: "get-involved-sponsor.html" },
      { id: "faq", label: "FAQ", desc: "Joining, volunteering and sponsoring", href: "get-involved-faq.html" }
    ]},
    { id: "contact", label: "Contact", href: "contact.html", side: "right", sections: [] }
  ];

  /* ---------- Icons (inline SVG, Lucide-style) ---------- */
  var P = {
    chevron: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
  };
  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + P[name] + "</svg>";
  }
  window.SO_ICON = icon;

  var page = document.body.getAttribute("data-page") || "home";
  var sub = document.body.getAttribute("data-sub") || "";
  function cur(item) { return item.id === page ? ' aria-current="page"' : ""; }
  function subCur(item, s) { return item.id === page && s.id === sub ? ' aria-current="page"' : ""; }

  /* ---------- Header ---------- */
  function navItem(item) {
    var has = item.sections.length > 0;
    var html = '<li class="nav__item' + (has ? " has-menu" : "") + '">' +
      '<a class="nav__link" href="' + item.href + '"' + cur(item) + ">" + item.label + "</a>";
    if (has) {
      html += '<button class="nav__caret" type="button" aria-expanded="false" aria-label="Show ' + item.label + ' sections">' + icon("chevron") + "</button>" +
        '<ul class="dropdown">' + item.sections.map(function (s) {
          return '<li><a href="' + s.href + '"' + subCur(item, s) + "><strong>" + s.label + "</strong><span>" + s.desc + "</span></a></li>";
        }).join("") + "</ul>";
    }
    return html + "</li>";
  }

  /* Announcement bar: one message + one link.
     Later this should switch on/off by date on its own (see AUTOMATIONS.md). */
  function renderAnnouncement() {
    var inv = SITE.invitational;
    return '<p class="ann">Registration for the ' + inv.year + '&nbsp;Ohio State Invitational is&nbsp;now&nbsp;open.' +
      '<a href="' + SITE.registerUrl + '" target="_blank" rel="noopener">Register your team ' + icon("arrow") + "</a></p>";
  }

  function renderHeader() {
    var slot = document.getElementById("site-header");
    if (!slot) return;
    slot.outerHTML =
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<div class="announce" role="region" aria-label="Announcement"><div class="container announce__inner">' + renderAnnouncement() + "</div></div>" +
      '<header class="site-header" id="siteHeader"><div class="bar"><div class="container bar__inner">' +
        '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobileMenu">' +
          '<span class="menu-toggle__bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="menu-toggle__text">Menu</span></button>' +
        '<ul class="nav__list nav__list--left" role="list">' + NAV.filter(function (n) { return n.side === "left"; }).map(navItem).join("") + "</ul>" +
        '<a class="badge" href="index.html" aria-label="' + SITE.name + ' home"><img src="assets/img/logo-mark.png" alt="" width="250" height="250"></a>' +
        '<ul class="nav__list nav__list--right" role="list">' + NAV.filter(function (n) { return n.side === "right"; }).map(navItem).join("") + "</ul>" +
        '<a class="btn btn--primary bar-register" href="' + SITE.registerUrl + '" target="_blank" rel="noopener">Register</a>' +
      "</div></div></header>" +
      renderMobileMenu();
  }

  function renderMobileMenu() {
    return '<div class="mobile-menu" id="mobileMenu" aria-label="Site menu">' +
      '<ul class="mm-list">' +
        '<li class="mm-item"><div class="mm-row"><a href="index.html"' + (page === "home" ? ' aria-current="page"' : "") + ">Home</a></div></li>" +
        NAV.map(function (item, i) {
          var has = item.sections.length > 0;
          var row = '<li class="mm-item"><div class="mm-row"><a href="' + item.href + '"' + cur(item) + ">" + item.label + "</a>" +
            (has ? '<button type="button" aria-expanded="false" aria-controls="mm-sub-' + i + '" aria-label="Show ' + item.label + ' sections">' + icon("chevron") + "</button>" : "") +
            "</div>";
          if (has) {
            row += '<ul class="mm-sub" id="mm-sub-' + i + '" hidden>' + item.sections.map(function (s) {
              return '<li><a href="' + s.href + '"' + subCur(item, s) + ">" + s.label + "</a></li>";
            }).join("") + "</ul>";
          }
          return row + "</li>";
        }).join("") +
      "</ul>" +
    "</div>";
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    var slot = document.getElementById("site-footer");
    if (!slot) return;
    function links(id, limit) {
      var item = NAV.filter(function (n) { return n.id === id; })[0];
      return item.sections.slice(0, limit || 99).map(function (s) { return '<li><a href="' + s.href + '">' + s.label + "</a></li>"; }).join("");
    }
    slot.outerHTML =
      '<footer class="site-footer"><div class="container">' +
        '<div class="footer__top">' +
          "<div>" +
            '<a class="footer__brand" href="index.html"><span class="footer__disc"><img src="assets/img/logo-mark.png" alt=""></span><span class="footer__name">' + SITE.fullName + "</span></a>" +
            "<p>OSU students organizing the annual Ohio State Invitational for high school Science Olympiad teams, and supporting Science Olympiad across Ohio.</p>" +
          "</div>" +
          "<div><h4>Invitational</h4><ul>" + links("invitational", 5) + "</ul></div>" +
          "<div><h4>Get Involved</h4><ul>" + links("get-involved") + '<li><a href="about-team.html">Our Team</a></li></ul></div>' +
          '<div class="footer__contact"><h4>Contact</h4><ul>' +
            '<li><a href="' + SITE.instagram + '" target="_blank" rel="noopener">' + icon("instagram") + SITE.instagramHandle + "</a></li>" +
            '<li><a href="contact.html#form">Contact form</a></li>' +
          "</ul></div>" +
        "</div>" +
        '<div class="footer__bottom"><span>' + SITE.fullName + " · An OSU sponsored student organization</span><span>© " + new Date().getFullYear() + " · <a href=\"#main\">Back to top ↑</a></span></div>" +
      "</div></footer>";
  }

  /* ---------- Prototype panels ----------
     Design options + Compare options (bottom left), Undecided (bottom right).
     The option lists live in boot.js (window.SO_OPTIONS). None of this ships. */
  function saveOption(key, value) {
    try {
      var all = JSON.parse(localStorage.getItem("so-proto") || "{}") || {};
      all[key] = value;
      localStorage.setItem("so-proto", JSON.stringify(all));
    } catch (e) { /* storage unavailable: choice just won't persist */ }
  }

  function renderProtoPanels() {
    var OPTS = window.SO_OPTIONS;
    if (!OPTS) return;
    var root = document.documentElement;
    // A panel with no options (e.g. Compare, once everything in it is decided) isn't shown.
    var PANELS = [
      { id: "designPanel", side: "left", fab: "◐ Design options", fabClass: "", title: "Design options",
        note: "Prototype only, not part of the real site.", opts: OPTS.design },
      { id: "comparePanel", side: "left", fab: "⇄ Compare options", fabClass: "design-fab--alt", title: "Compare options",
        note: "Flip between versions of the changes we're discussing. This list changes as we go. Defaults are my current picks.", opts: OPTS.compare, reset: true },
      { id: "undecidedPanel", side: "right", fab: "? Undecided", fabClass: "design-fab--undecided", title: "Undecided",
        note: "Calls that could go either way. We'll settle these later, maybe with the team.", opts: OPTS.undecided, reset: true },
      { id: "pagePanel", side: "right", fab: "▤ This page", fabClass: "design-fab--alt", title: "This page",
        note: "Options for this page only: placeholder amounts and layout versions to compare.", opts: OPTS.page, reset: true }
    ].filter(function (p) { return p.opts && p.opts.length; });

    var here = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
    var PAGE_NAMES = { index: "Home", about: "Who We Are", "about-team": "Our Team", "get-involved-sponsor": "Sponsor Us",
      "invitational-event-day": "Event Day", "invitational-past-tests": "Past Tests & Results" };
    function pageName(o) { return PAGE_NAMES[o.target.page.replace(/\.html$/, "")] || "other"; }
    function otherPage(o) { return o.target && o.target.page && o.target.page.replace(/\.html$/, "") !== here; }
    function head(o) {
      var h = '<div class="dp-head"><span class="dp-label">' + o.label + "</span>";
      if (o.global) h += '<span class="dp-tag" title="Changes every page">Global</span>';
      else if (o.target && o.target.page) h += '<span class="dp-tag dp-tag--page" title="Only on this page">' + pageName(o) + "</span>";
      if (o.info) h += '<button type="button" class="dp-info-btn" data-info="' + o.key + '" aria-expanded="false" aria-controls="dp-info-' + o.key + '" aria-label="About this option">i</button>';
      h += "</div>";
      if (o.info) {
        h += '<div class="dp-info" id="dp-info-' + o.key + '" hidden><p>' + o.info + "</p>";
        if (o.target) h += '<button type="button" class="dp-show" data-show="' + o.key + '">' +
          (otherPage(o) ? "Go to it on the " + pageName(o) + " page" : "Show me on this page") + " →</button>";
        h += "</div>";
      }
      return h;
    }
    function control(o) {
      var cls = o.key === "palette" ? "dp-swatches" : o.key === "font" ? "dp-fonts" : "dp-seg";
      return head(o) + '<div class="' + cls + '">' +
        o.choices.map(function (c) {
          var inner = c.label;
          if (o.key === "palette") inner = '<span class="chips"><i style="background:#BA0C2F"></i><i style="background:' + c.swatch + '"></i></span><span>' + c.label + "</span>";
          if (o.key === "font") inner = '<span class="dp-font-head" style="font-family:' + c.head + '">Aa ' + c.label + '</span><span class="dp-font-body" style="font-family:' + c.body + '">Body text sample</span>';
          return '<button type="button" data-opt="' + o.key + '" data-val="' + c.v + '" aria-pressed="false"' + (o.key === "palette" ? ' class="dp-swatch"' : "") + ">" + inner + "</button>";
        }).join("") + "</div>";
    }

    var docks = {};
    ["left", "right"].forEach(function (side) {
      var d = document.createElement("div");
      d.className = "proto-dock" + (side === "right" ? " proto-dock--right" : "");
      docks[side] = d;
    });
    PANELS.forEach(function (p) {
      var dock = docks[p.side];
      dock.insertAdjacentHTML("beforeend",
        '<button class="design-fab ' + p.fabClass + '" type="button" data-panel="' + p.id + '" aria-expanded="false" aria-controls="' + p.id + '">' + p.fab + "</button>");
    });
    PANELS.forEach(function (p) {
      docks[p.side].insertAdjacentHTML("beforeend",
        '<div class="design-panel" id="' + p.id + '" hidden><h5>' + p.title + '</h5><p class="dp-note">' + p.note + "</p>" +
        p.opts.map(control).join("") +
        (p.reset ? '<button type="button" class="dp-reset" data-reset="' + p.id + '">Reset these to defaults</button>' : "") + "</div>");
    });
    document.body.appendChild(docks.left);
    document.body.appendChild(docks.right);

    function sync() {
      document.querySelectorAll(".proto-dock [data-opt]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(root.getAttribute("data-" + b.getAttribute("data-opt")) === b.getAttribute("data-val")));
      });
    }
    var ALL = [].concat(OPTS.design, OPTS.compare, OPTS.undecided, OPTS.page);
    function findOpt(key) { return ALL.filter(function (o) { return o.key === key; })[0]; }
    function closePanels() {
      document.querySelectorAll(".proto-dock .design-panel").forEach(function (p) { p.hidden = true; });
      document.querySelectorAll(".proto-dock [data-panel]").forEach(function (f) { f.setAttribute("aria-expanded", "false"); });
    }
    function openPanelFor(key) {
      var panel = PANELS.filter(function (p) { return p.opts.some(function (o) { return o.key === key; }); })[0];
      if (!panel) return;
      document.querySelectorAll(".proto-dock .design-panel").forEach(function (p) { p.hidden = p.id !== panel.id; });
      document.querySelectorAll(".proto-dock [data-panel]").forEach(function (f) { f.setAttribute("aria-expanded", String(f.getAttribute("data-panel") === panel.id)); });
    }
    // Scroll to the part of the page an option changes, and outline it for a moment.
    function showTarget(o, arrived) {
      if (!o || !o.target) return;
      if (!arrived && otherPage(o)) { location.href = o.target.page + "#proto-show=" + o.key; return; }
      // The first match that is showing (a list like "#bring, #parking" falls back when a section is switched off)
      var el = [].filter.call(document.querySelectorAll(o.target.sel), function (x) { return x.getClientRects().length; })[0];
      if (!el) return;
      document.querySelectorAll(".reveal, .reveal-clip").forEach(function (r) { r.classList.add("is-in"); });
      var y = el.getBoundingClientRect().top + window.scrollY - 150;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      el.classList.remove("proto-spot"); void el.offsetWidth; el.classList.add("proto-spot");
      setTimeout(function () { el.classList.remove("proto-spot"); }, 2800);
      if (window.innerWidth < 760) closePanels();
    }
    function onClick(e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.hasAttribute("data-info")) {
        var box = document.getElementById("dp-info-" + b.getAttribute("data-info"));
        box.hidden = !box.hidden;
        b.setAttribute("aria-expanded", String(!box.hidden));
        return;
      }
      if (b.hasAttribute("data-show")) { showTarget(findOpt(b.getAttribute("data-show"))); return; }
      if (b.hasAttribute("data-panel")) {
        var id = b.getAttribute("data-panel");
        document.querySelectorAll(".proto-dock .design-panel").forEach(function (p) { p.hidden = p.id === id ? !p.hidden : true; });
        document.querySelectorAll(".proto-dock [data-panel]").forEach(function (f) { f.setAttribute("aria-expanded", String(!document.getElementById(f.getAttribute("data-panel")).hidden)); });
        return;
      }
      if (b.hasAttribute("data-reset")) {
        var panel = PANELS.filter(function (p) { return p.id === b.getAttribute("data-reset"); })[0];
        panel.opts.forEach(function (o) { root.setAttribute("data-" + o.key, o.def); saveOption(o.key, o.def); });
        sync();
        return;
      }
      var key = b.getAttribute("data-opt");
      if (!key) return;
      root.setAttribute("data-" + key, b.getAttribute("data-val"));
      saveOption(key, b.getAttribute("data-val"));
      sync();
      // reveal anything newly shown by a variant switch
      document.querySelectorAll(".reveal, .reveal-clip").forEach(function (el) { el.classList.add("is-in"); });
    }
    docks.left.addEventListener("click", onClick);
    docks.right.addEventListener("click", onClick);
    sync();
    // Arriving from another page's "Go to it" button: #proto-show=<key>
    var m = /^#proto-show=([\w-]+)$/.exec(location.hash);
    if (m) {
      history.replaceState(null, "", location.pathname + location.search);
      var o = findOpt(m[1]);
      setTimeout(function () {
        showTarget(o, true);
        if (window.innerWidth >= 760) {
          openPanelFor(m[1]);
          var box = document.getElementById("dp-info-" + m[1]);
          if (box) { box.hidden = false; var ib = document.querySelector('[data-info="' + m[1] + '"]'); if (ib) ib.setAttribute("aria-expanded", "true"); }
        }
      }, 350);
    }
  }

  /* ---------- Behaviors ---------- */
  function initHeader() {
    var header = document.getElementById("siteHeader");
    if (!header) return;
    // Shrink once the header has docked at the top (i.e. scrolled past the announcement bar).
    // Slightly different on/off points so it can't flicker back and forth at the boundary.
    var ann = document.querySelector(".announce");
    var onScroll = function () {
      var dock = Math.max(ann ? ann.offsetHeight : 0, 12), y = window.scrollY;
      if (y > dock + 6) header.classList.add("is-scrolled");
      else if (y < dock - 4) header.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Dropdown carets (click/tap support; hover + focus handled in CSS)
    header.querySelectorAll(".nav__caret").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var li = btn.parentElement, open = !li.classList.contains("is-open");
        header.querySelectorAll(".nav__item.is-open").forEach(function (x) { x.classList.remove("is-open"); x.querySelector(".nav__caret").setAttribute("aria-expanded", "false"); });
        li.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open));
      });
    });
    document.addEventListener("click", function () {
      header.querySelectorAll(".nav__item.is-open").forEach(function (x) { x.classList.remove("is-open"); });
    });

    // Mobile menu
    var toggle = header.querySelector(".menu-toggle"), menu = document.getElementById("mobileMenu"), root = document.documentElement;
    function setMenu(open) {
      if (open) menu.style.setProperty("--menu-top", (header.getBoundingClientRect().bottom + 56) + "px");
      root.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector(".menu-toggle__text").textContent = open ? "Close" : "Menu";
    }
    toggle.addEventListener("click", function () { setMenu(!root.classList.contains("menu-open")); });
    menu.querySelectorAll(".mm-row button").forEach(function (b) {
      b.addEventListener("click", function () {
        var sub = document.getElementById(b.getAttribute("aria-controls")), open = sub.hidden;
        sub.hidden = !open; b.setAttribute("aria-expanded", String(open));
      });
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      setMenu(false);
      header.querySelectorAll(".nav__item.is-open").forEach(function (x) { x.classList.remove("is-open"); });
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 980) setMenu(false); });
  }

  function initCountdown() {
    var els = document.querySelectorAll("[data-countdown]");
    if (!els.length) return;
    var target = new Date(SITE.invitational.startsAt).getTime();
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function set(el, sel, v) { var x = el.querySelector(sel); if (x) x.textContent = v; }
    function tick() {
      var t = Math.max(0, target - Date.now());
      els.forEach(function (el) {
        set(el, "[data-d]", Math.floor(t / 864e5));
        set(el, "[data-h]", pad(Math.floor(t / 36e5) % 24));
        set(el, "[data-m]", pad(Math.floor(t / 6e4) % 60));
        set(el, "[data-s]", pad(Math.floor(t / 1e3) % 60));
      });
    }
    tick(); setInterval(tick, 1000);
  }

  function countUp(el) {
    var end = parseFloat(el.getAttribute("data-count")), dur = 1400, t0 = null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = end; return; }
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initReveals() {
    var els = document.querySelectorAll(".reveal, .reveal-clip, [data-count]");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        if (en.target.hasAttribute("data-count")) countUp(en.target);
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* Subtab bar: links to the tab's subtab pages, current one highlighted.
     On phones the bar scrolls sideways, so bring the current link into view. */
  function tabItem() { return NAV.filter(function (n) { return n.id === page; })[0]; }
  function renderSubnav() {
    var slot = document.getElementById("subnav");
    if (!slot) return;
    var item = tabItem();
    if (!item || !item.sections.length) { slot.remove(); return; }
    slot.outerHTML = '<nav class="subnav" aria-label="' + item.label + ' pages"><div class="container"><ul>' +
      item.sections.map(function (s) {
        return '<li><a href="' + s.href + '"' + (s.id === sub ? ' class="is-active" aria-current="page"' : "") + ">" + s.label + "</a></li>";
      }).join("") + "</ul></div></nav>";
    var on = document.querySelector(".subnav a.is-active");
    if (on) { var ul = on.closest("ul"); ul.scrollLeft = on.offsetLeft - (ul.clientWidth - on.offsetWidth) / 2; }
  }

  /* Previous / next subtab links at the bottom of a subtab page */
  function renderPageNext() {
    var slot = document.getElementById("page-next");
    if (!slot) return;
    var item = tabItem(), list = item ? item.sections : [], i = -1;
    list.forEach(function (s, k) { if (s.id === sub) i = k; });
    if (i < 0) { slot.remove(); return; }
    var prev = list[i - 1], next = list[i + 1];
    slot.outerHTML = '<nav class="page-next" aria-label="More in ' + item.label + '"><div class="container">' +
      (prev ? '<a class="page-next__link page-next__link--prev" href="' + prev.href + '"><small>Previous</small><span>' + prev.label + "</span></a>" : "<span></span>") +
      (next ? '<a class="page-next__link page-next__link--next" href="' + next.href + '"><small>Next</small><span>' + next.label + "</span></a>" : "") +
      "</div></nav>";
  }

  /* Fill [data-site="key"] text from SITE, so dates/links are edited once */
  function fillFacts() {
    document.querySelectorAll("[data-site]").forEach(function (el) {
      var path = el.getAttribute("data-site").split("."), v = SITE;
      path.forEach(function (k) { v = v && v[k]; });
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-register]").forEach(function (a) { a.href = SITE.registerUrl; a.target = "_blank"; a.rel = "noopener"; });
    document.querySelectorAll("[data-icon]").forEach(function (el) { el.insertAdjacentHTML("beforeend", icon(el.getAttribute("data-icon"))); });
  }

  renderHeader();
  renderSubnav();
  renderPageNext();
  renderFooter();
  fillFacts();
  renderProtoPanels();
  initHeader();
  initCountdown();
  initReveals();
})();
