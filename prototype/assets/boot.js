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
      { key: "palette", label: "Second color", def: "navy", choices: [
        { v: "navy", label: "Navy", swatch: "#14294A" },
        { v: "charcoal", label: "Charcoal", swatch: "#2B2F35" },
        { v: "teal", label: "Teal", swatch: "#0C4E5A" },
        { v: "plum", label: "Plum", swatch: "#3B1E47" }
      ]},
      { key: "font", label: "Fonts (headings + body)", def: "serif", choices: [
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
    compare: [
      { key: "hero", label: "Hero buttons", def: "about", choices: [
        { v: "about", label: "About + Get involved" }, { v: "involved", label: "Get involved only" },
        { v: "scroll", label: "Scroll hint" }, { v: "none", label: "None" }
      ]},
      { key: "order", label: "Home section order", def: "new", choices: [
        { v: "new", label: "Card › About › Impact › Start here › Gallery" },
        { v: "original", label: "Original" }
      ]},
      { key: "card", label: "Invitational card", def: "centered", choices: [
        { v: "centered", label: "Centered" }, { v: "minimal", label: "Minimal" }, { v: "original", label: "Original" }
      ]},
      { key: "paths", label: "“Start here” section", def: "columns", choices: [
        { v: "columns", label: "Columns" }, { v: "photo", label: "Photo tiles" },
        { v: "simple", label: "Simple links" }, { v: "original", label: "Original" }
      ]},
      { key: "nav", label: "Top bar tabs", def: "roomy", choices: [
        { v: "roomy", label: "Roomier" }, { v: "spread", label: "Spread out" }, { v: "compact", label: "Original" }
      ]},
      { key: "dd", label: "Dropdown border", def: "around", choices: [
        { v: "around", label: "All around" }, { v: "topbottom", label: "Top + bottom" },
        { v: "gray", label: "Gray outline" }, { v: "top", label: "Original (top)" }
      ]},
      { key: "dots", label: "Impact dots", def: "drift", choices: [
        { v: "drift", label: "Drifting" }, { v: "still", label: "Still" }
      ]}
    ]
  };
  window.SO_OPTIONS = OPTIONS;

  var root = document.documentElement, saved = {};
  root.classList.add("js");
  try { saved = JSON.parse(localStorage.getItem("so-proto") || "{}") || {}; } catch (e) { saved = {}; }
  OPTIONS.design.concat(OPTIONS.compare).forEach(function (o) {
    var v = saved[o.key];
    var ok = o.choices.some(function (c) { return c.v === v; });
    root.setAttribute("data-" + o.key, ok ? v : o.def);
  });
})();
