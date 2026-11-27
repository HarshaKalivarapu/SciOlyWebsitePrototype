/* =========================================================
   Prototype boot (runs in <head>, before the page paints)
   Holds the prototype-only option lists and applies the saved
   choices as data-* attributes on <html>, so CSS can switch
   variants without a flash of the wrong design.
   None of this ships to the real site.
   ========================================================= */
(function () {
  var OPTIONS = {
    /* "Design options" panel: look and feel */
    design: [
      { key: "font", label: "Fonts (headings + body)", def: "plex", choices: [
        { v: "serif", label: "Source Serif", head: "'Source Serif 4'", body: "'Source Sans 3'" },
        { v: "sans", label: "Manrope", head: "Manrope", body: "'Source Sans 3'" },
        { v: "plex", label: "IBM Plex", head: "'IBM Plex Serif'", body: "'IBM Plex Sans'" },
        { v: "grotesk", label: "Space Grotesk", head: "'Space Grotesk'", body: "Inter" },
        { v: "classic", label: "Baskerville", head: "'Libre Baskerville'", body: "'Source Sans 3'" },
        { v: "athletic", label: "Barlow", head: "'Barlow Semi Condensed'", body: "Barlow" },
        { v: "fraunces", label: "Fraunces", head: "Fraunces", body: "Inter" },
        { v: "montserrat", label: "Montserrat (current site)", head: "Montserrat", body: "'Open Sans'" }
      ]},
      { key: "notes", label: "Prototype labels", def: "on", choices: [
        { v: "on", label: "Show" }, { v: "off", label: "Hide" }
      ]}
    ],
    /* "Compare options" panel: old vs new versions of specific changes.
       This list changes as the design evolves. */
    compare: [],
    /* "Undecided" panel (bottom right): calls that could go either way.
       A short list we add to gradually. */
    undecided: [
      { key: "badge", label: "Logo badge shape", def: "arc", choices: [
        { v: "arc", label: "Arc" }, { v: "arc60", label: "Arc, ends inward" }
      ]},
      { key: "palette", label: "Second color", def: "charcoal", choices: [
        { v: "charcoal", label: "Charcoal", swatch: "#2B2F35" },
        { v: "navy", label: "Navy", swatch: "#14294A" },
        { v: "teal", label: "Teal", swatch: "#0C4E5A" },
        { v: "plum", label: "Plum", swatch: "#3B1E47" }
      ]},
      { key: "hero", label: "Hero buttons", def: "about", choices: [
        { v: "about", label: "About + Get involved" }, { v: "none", label: "None" }, { v: "scroll", label: "Scroll hint" }
      ]},
      { key: "paths", label: "“Start here” section", def: "columns", choices: [
        { v: "columns", label: "Columns" }, { v: "photo", label: "Photo tiles (needs real photos)" }
      ]},
      { key: "steps", label: "Numbered steps (every page)", def: "center", choices: [
        { v: "left", label: "Left-aligned" }, { v: "center", label: "Centered" }
      ]}
    ]
  };
  /* "This page" panel (bottom right): options that only exist on one page, e.g.
     "show 1 / 2 / 3 sponsors" to see how a section looks with more or less content.
     A page declares them in an inline script placed BEFORE boot.js:
       <script>window.SO_PAGE_OPTIONS = [{ key: "sponsor-count", label: "...", def: "2", choices: [...] }];</script>
     Add `undecided: true` to list it in the "Undecided" panel instead.
     Keys must start with the page's own prefix (e.g. "sponsor-") so pages never collide.
     CSS then switches on the attribute, e.g. [data-sponsor-count="1"] .x { ... } */
  /* A page option with `undecided: true` is listed in the "Undecided" panel
     (calls to settle later) instead of "This page". It still only exists on that page. */
  /* A page option with `locked: true` is decided: its `def` is always applied and it is
     left out of every panel. Its other choices stay in the HTML/CSS only as a record. */
  OPTIONS.page = [];
  var LOCKED = [];
  (window.SO_PAGE_OPTIONS || []).forEach(function (o) {
    if (o.locked) { LOCKED.push(o); return; }
    (o.undecided ? OPTIONS.undecided : OPTIONS.page).push(o);
  });
  window.SO_OPTIONS = OPTIONS;

  var root = document.documentElement, saved = {};
  root.classList.add("js");
  try { saved = JSON.parse(localStorage.getItem("so-proto") || "{}") || {}; } catch (e) { saved = {}; }
  OPTIONS.design.concat(OPTIONS.compare, OPTIONS.undecided, OPTIONS.page).forEach(function (o) {
    var v = saved[o.key];
    var ok = o.choices.some(function (c) { return c.v === v; });
    root.setAttribute("data-" + o.key, ok ? v : o.def);
  });
  LOCKED.forEach(function (o) { root.setAttribute("data-" + o.key, o.def); });
})();
