/* =========================================================
   Prototype boot (runs in <head>, before the page paints)
   Holds the prototype-only option lists and applies the saved
   choices as data-* attributes on <html>, so CSS can switch
   variants without a flash of the wrong design.
   None of this ships to the real site.
   ========================================================= */
(function () {
  var OPTIONS = {
    /* "Design options" panel: empty, so it isn't shown (the fonts moved to Undecided) */
    design: [],
    /* "Compare options" panel: old vs new versions of specific changes.
       This list changes as the design evolves. */
    compare: [],
    /* "Undecided" panel (bottom right): calls that could go either way.
       A short list we add to gradually. */
    undecided: [
      { key: "font", label: "Fonts (headings + body)", def: "plex", global: true,
        info: "The heading font and the body text font, on every page.", choices: [
        { v: "serif", label: "Source Serif", head: "'Source Serif 4'", body: "'Source Sans 3'" },
        { v: "sans", label: "Manrope", head: "Manrope", body: "'Source Sans 3'" },
        { v: "plex", label: "IBM Plex (current)", head: "'IBM Plex Serif'", body: "'IBM Plex Sans'" },
        { v: "grotesk", label: "Space Grotesk", head: "'Space Grotesk'", body: "Inter" },
        { v: "classic", label: "Baskerville", head: "'Libre Baskerville'", body: "'Source Sans 3'" },
        { v: "athletic", label: "Barlow", head: "'Barlow Semi Condensed'", body: "Barlow" },
        { v: "fraunces", label: "Fraunces", head: "Fraunces", body: "Inter" },
        { v: "montserrat", label: "Montserrat", head: "Montserrat", body: "'Open Sans'" }
      ]},
      { key: "badge", label: "Logo badge shape", def: "arc", global: true,
        info: "The shape of the red badge behind the logo at the top of every page.", choices: [
        { v: "arc", label: "Arc" }, { v: "arc60", label: "Arc, ends inward" }
      ]},
      { key: "palette", label: "Second color", def: "charcoal", global: true,
        info: "The color used beside Ohio State red on every page: the dark bands, the footer and the dark cards.", choices: [
        { v: "charcoal", label: "Charcoal", swatch: "#2B2F35" },
        { v: "navy", label: "Navy", swatch: "#14294A" },
        { v: "teal", label: "Teal", swatch: "#0C4E5A" },
        { v: "plum", label: "Plum", swatch: "#3B1E47" }
      ]},
      { key: "paths", label: "“Start here” section", def: "columns",
        info: "The section on the Home page that points visitors to each tab.",
        target: { page: "index.html", sel: '[data-block="paths"]' }, choices: [
        { v: "columns", label: "Columns" }, { v: "photo", label: "Photo tiles (needs real photos)" }
      ]},
      { key: "steps", label: "Numbered steps", def: "center", global: true,
        info: "How numbered steps line up, on every page that has them (for example How to join on Join the Club).", choices: [
        { v: "left", label: "Left-aligned" }, { v: "center", label: "Centered" }
      ]}
    ]
  };
  /* Open options for one page each. They are listed in the Undecided panel on EVERY page (with a tag
     naming their page and a link to it), so the team can find them from anywhere. In site order. */
  var PAGE_OPEN = [
    { key: "ed-jump-look", label: "On this page links", def: "bararrows", info: "The look of the On this page links at the top of the Schedule section.", target: { page: "invitational-event-day.html", sel: ".ed-jump" }, choices: [{ v: "bararrows", label: "Bordered bar with label + red links with arrows" }, { v: "bar", label: "Bordered bar with label" }, { v: "divider", label: "Links with dividers" }, { v: "arrows", label: "Red links with arrows" }] },
    { key: "ed-key-look", label: "Parking map key", def: "numbered", info: "How the key beside the parking map is written.", target: { page: "invitational-event-day.html", sel: "#parking" }, choices: [{ v: "numbered", label: "Numbered (before)" }, { v: "place", label: "Place name first" }] },
    { key: "ed-bring", label: "What to bring section", def: "show", info: "Whether Event Day has the What to bring section, after the schedule.", target: { page: "invitational-event-day.html", sel: "#bring, #parking" }, choices: [{ v: "show", label: "Show" }, { v: "off", label: "Remove" }] },
    { key: "pt-years", label: "Years with tests posted", def: "5", info: "A preview of the list with more or fewer years of tests posted. It's only for seeing how the list grows, not a design choice.", target: { page: "invitational-past-tests.html", sel: "#pt-years" }, choices: [{ v: "1", label: "1 (today: 2022)" }, { v: "3", label: "3 (2022–24)" }, { v: "5", label: "5 (2022–26)" }] },
    { key: "ab-order", label: "Section order", def: "story",
        info: "The order of the sections below the mission on Who We Are.",
        target: { page: "about.html", sel: ".ab-flow" }, choices: [
        { v: "diff", label: "Mission · Different · Values · Story" },
        { v: "story", label: "Mission · Story · Different · Values" }
      ]},
    { key: "ab-story", label: "Our Story section", def: "show",
        info: "Whether Who We Are has the Our story section, below the mission.",
        target: { page: "about.html", sel: ".ab-flow" }, choices: [
        { v: "hide", label: "Hide" },
        { v: "show", label: "Show" }
      ]},
    { key: "tm-layout", label: "Officer layout", def: "groups",
        info: "How the officer cards are grouped in Meet the team: Core officers and Executive board, or the President and Vice President first.",
        target: { page: "about-team.html", sel: ".tm-board" }, choices: [
        { v: "groups", label: "Core + Exec" }, { v: "lead", label: "Pres & VP first" }] },
    { key: "tm-look", label: "Officer card style", def: "circle",
        info: "The style of each officer card in Meet the team.",
        target: { page: "about-team.html", sel: ".tm-board" }, choices: [
        { v: "photo", label: "Photo cards" }, { v: "circle", label: "Portraits" }] },
    { key: "tm-group-color", label: "Group title color", def: "gray",
        info: "The color of the small group titles above the officer cards, such as Core officers.",
        target: { page: "about-team.html", sel: ".tm-board" }, choices: [
        { v: "gray", label: "Gray" }, { v: "red", label: "Red" }] },
    { key: "sp-order", label: "Section order", def: "funds",
        info: "Which comes first after Why sponsor: Where funds go, or Sponsorship levels.",
        target: { page: "get-involved-sponsor.html", sel: ".sp-flow" }, choices: [
        { v: "funds", label: "Why sponsor, Where funds go, Levels" },
        { v: "levels", label: "Why sponsor, Levels, Where funds go" }
      ]}
  ];
  /* Page options: options that only exist on one page, e.g.
     "show 1 / 2 / 3 sponsors" to see how a section looks with more or less content.
     A page declares them in an inline script placed BEFORE boot.js:
       <script>window.SO_PAGE_OPTIONS = [{ key: "sponsor-count", label: "...", def: "2", choices: [...] }];</script>
     They are listed in the "Undecided" panel, after the global options.
     Keys must start with the page's own prefix (e.g. "sponsor-") so pages never collide.
     CSS then switches on the attribute, e.g. [data-sponsor-count="1"] .x { ... } */
  /* Any option can also have:
       `global: true`  shows a small "Global" tag (it changes every page);
       `info: "..."`   a short description, opened with the (i) button next to the option's name;
       `target: { sel: ".css-selector", page: "index.html" }`  adds a button that scrolls to the part of the
                       page the option changes and outlines it. `page` is only needed when that part is on another page. */
  /* A page option with `locked: true` is decided: its `def` is always applied and it is
     left out of every panel. Its other choices stay in the HTML/CSS only as a record. */
  /* Every open page option is listed in the "Undecided" panel too (the "This page" panel stays empty,
     so it isn't shown). The panel lists the global options first, then the rest. */
  OPTIONS.undecided = OPTIONS.undecided.concat(PAGE_OPEN);
  OPTIONS.page = [];
  var LOCKED = [{ key: "hero", def: "about" }]; /* Home hero buttons: About + Get involved */
  (window.SO_PAGE_OPTIONS || []).forEach(function (o) {
    if (o.locked) { LOCKED.push(o); return; }
    OPTIONS.undecided.push(o);
  });
  OPTIONS.undecided = OPTIONS.undecided.filter(function (o) { return o.global; })
    .concat(OPTIONS.undecided.filter(function (o) { return !o.global; }));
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
  /* Prototype labels (image labels and yellow placeholder tags) are always hidden. */
  root.setAttribute("data-notes", "off");
})();
