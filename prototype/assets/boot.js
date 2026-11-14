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
      { key: "nav", label: "Top bar tab spacing", def: "roomy", choices: [
        { v: "roomy", label: "Roomier" }, { v: "roomiest", label: "Even roomier" }
      ]},
      { key: "dots", label: "Impact dots", def: "medium", choices: [
        { v: "medium", label: "Medium" }, { v: "bold", label: "Bold" }
      ]}
    ],
    /* "Undecided" panel (bottom right): calls that could go either way.
       A short list we add to gradually. */
    undecided: [
      { key: "hero", label: "Hero buttons", def: "about", choices: [
        { v: "about", label: "About + Get involved" }, { v: "none", label: "None" }, { v: "scroll", label: "Scroll hint" }
      ]},
      { key: "paths", label: "“Start here” section", def: "columns", choices: [
        { v: "columns", label: "Columns" }, { v: "photo", label: "Photo tiles (needs real photos)" }
      ]}
    ]
  };
  window.SO_OPTIONS = OPTIONS;

  var root = document.documentElement, saved = {};
  root.classList.add("js");
  try { saved = JSON.parse(localStorage.getItem("so-proto") || "{}") || {}; } catch (e) { saved = {}; }
  OPTIONS.design.concat(OPTIONS.compare, OPTIONS.undecided).forEach(function (o) {
    var v = saved[o.key];
    var ok = o.choices.some(function (c) { return c.v === v; });
    root.setAttribute("data-" + o.key, ok ? v : o.def);
  });
})();
