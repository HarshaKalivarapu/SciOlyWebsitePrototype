# Shared names and rules for every phase

Every phase file uses these exact names, so things built in one phase can be found in the next. Adding a new name is fine, as long as it follows the same pattern. Renaming an existing one is not. Updated Nov 15, 2026, with every name the phase files use.

## Variables (Divi → Variable Manager, in the builder's far-left bar)
Every name starts with "New –" so we never touch Divi's built-in ones.

**Divi version: 5.19.0** (CampusPress updated it from 5.13.1 around Nov 17, 2026). Since 5.18, a field can **mix typed text with a variable**, e.g. "Registration for the [New - Season Year] Ohio State Invitational is now open." So years and dates inside sentences can use variables too. Test it once on the real site before relying on it everywhere. The steps written for 5.13.1 ("the year is typed") still work; they just aren't the best option any more.

| Type | Name | Value | Made in |
|---|---|---|---|
| Color | New - Red | `#BA0C2F` | 2 |
| Color | New - Red Dark | `#8E0A24` | 2 |
| Color | New - Red Tint | `#FBECEF` | 2 |
| Color | New - Second | `#2B2F35` (charcoal; the one place to change the second color) | 2 |
| Color | New - Ink | `#1B1E23` (main text) | 2 |
| Color | New - Muted | `#5A6270` (secondary text) | 2 |
| Color | New - Line | `#E2E5EA` (borders) | 2 |
| Color | New - Surface | `#F4F5F7` (light gray backgrounds) | 2 |
| Color | New - White | `#FFFFFF` | 2 |
| Color | New - Footer Dark | `#1F2226` (footer background) | 3 |
| Font | New - Heading Font | IBM Plex Serif | 2 |
| Font | New - Body Font | IBM Plex Sans | 2 |
| Text | New - Season Year | `2027` | 2 |
| Text | New - Edition | `6th` | 2 |
| Text | New - Invitational Date | `Saturday, January 23, 2027` | 2 |
| Text | New - Invitational Date Short | `Jan 23, 2027` | 2 |
| Text | New - Venue | `Baker Systems Engineering` (until confirmed, see OPEN-QUESTIONS.md) | 2 |
| Text | New - Team Fee | `$110 per team` | 2 |
| Text | New - State Tournament Date | `Saturday, April 17, 2027` | 5b |
| Text | New - Registration Deadline | placeholder until known (optional) | 7 |
| Links | New - Registration Form | `https://forms.gle/yP8EdqAqbEzgXrN56` | 2 |
| Links | New - Email | `mailto:osuscienceolympiad@gmail.com` | 2 |
| Links | New - Instagram | `https://www.instagram.com/osu.scioly/` | 2 |
| Links | New - Interest Form | `#` until officers send the link | 5b |
| Links | New - Volunteer Form | `#` until officers send the link | 5b |
| Images | New - Banner: Invitational / About / Get Involved | the tab's banner photo | 5 / 5b |

## Presets (named styles, in each module's settings panel)
**Never edit a Default preset** (the starred one); always create a new named one. Several presets also **add a CSS class** through their Advanced → Attributes, so modules using them don't need the class typed.

| Module | Preset | Adds class | Made in |
|---|---|---|---|
| Section | New - Section | `so-section` | 2 |
| Section | New - Section Surface | `so-section-surface` | 2 |
| Section | New - Section Dark | `so-section-dark` | 2 |
| Row | New - Row (1200px max width) | | 2 |
| Heading | New - H1, New - H2, New - H3 | | 2 |
| Text | New - Body Text | | 2 |
| Text | New - Lead | | 2 |
| Text | New - Eyebrow (small red caps label) | `so-eyebrow` | 2 |
| Button | New - Button Red, New - Button Outline, New - Button On Dark | | 2 |
| Blurb | New - Card | `so-card` | 2 |
| Toggle | New - FAQ | `so-faq` | 2 |
| Menu | New - Main Menu | | 3 |
| Menu | New - Footer Menu | | 3 |
| Heading | New - Footer Heading (H4) | | 3 |
| Text | New - Footer Text | | 3 |
| Text | New - Kicker, New - Fact Label, New - Fact Value | | 4 |
| Countdown Timer | New - Countdown | | 4 |
| Number Counter | New - Stat (dark on light; turns white on dark sections) | | 4 |
| Text | New - Section Intro (18px muted, max 680px) | | 5 |
| Text | New - Group Title (15px red caps, H3) | | 5 |
| Person | New - Officer | `so-officer` | 5b |
| Blog | New - Post List | | 6 |

**A Text module with an `so-` block class gets no preset** (phase-5.md explains this), so the block's CSS can color it without `!important`.

## CSS classes (added with Advanced → Attributes → `class`)
- Every class we add starts with `so-`.
- **Prototype class → Divi class:** `.x` becomes `so-x`, e.g. `.kv` → `so-kv`, `.cta-band` → `so-cta-band`, page-only `.ed-map` → `so-ed-map`.
- **Fence and layout:** `so-header` (the header section; the fence), `so-footer`, `so-announce` (announcement row), `so-bar` (sticky main bar).
- **Who owns which shared class:**
  - `04-home.css`: `so-btn-duo` (+ `--light` / `--dark`), `so-text-link`, `so-split`, `so-section-head--row`, `so-stat--th`, `so-stat--plus`.
  - `05-blocks.css`: `so-page-hero`, `so-crumbs`, `so-subnav`, `so-section-head`, `so-prose`, `so-kv`, `so-cards`, `so-steps`, `so-callout`, `so-doc-list`, `so-schedule`, `so-table`, `so-cta-band`, `so-checklist`, `so-stats`, `so-framed`, `so-todo`, `so-placeholder-note`.
  - Use them anywhere, but style them only in their own file.
- **Page prefixes:**
  - Invitational: `so-ov-`, `so-an-`, `so-ed-`, `so-ev-`, `so-pt-`, `so-fq-`, `so-tr-`
  - About: `so-ab-`, `so-wd-`, `so-im-`, `so-tm-`
  - Get Involved: `so-jn-`, `so-vo-`, `so-sp-`
  - Contact: `so-ct-`
  - Posts: `so-posts`, `so-an-empty`, `so-an-season`, `so-tag`
- **Not used:** `so-page-next` (Previous/Next links were dropped in Phase 5).
- **Placeholders:** `so-todo` boxes and `so-placeholder-note` tags show **only to logged-in users**. So a made-up value next to one looks real to visitors. Every one must be resolved before launch (Phase 8, A2).

## CSS: where it lives and how it's written
- **CSS never holds content**: no text, links, dates or images. Those are always Divi modules, menus or variables, so officers can edit them. CSS only does looks that Divi has no setting for (the logo badge, the shrink on scroll, the phone menu panel). If a Divi setting or preset can do it, use that instead.
- **One place:** Admin → Appearance → Custom CSS, **after** the old site's 22 lines, between these two marker lines:
  ```css
  /* ===== NEW SITE CSS (so-) START: edit the files in wp-css/ and paste them, don't edit here ===== */
  /* ===== NEW SITE CSS (so-) END ===== */
  ```
- **The source is the repo folder `wp-css/`**, one file per part, pasted in this order:
  1. `02-base.css` (Phase 2)
  2. `03-header-footer.css` (Phase 3)
  3. `04-home.css` (Phase 4)
  4. `05-blocks.css` (first pasted in Phase 4, because Home reuses it; Phase 5 replaces it with the final version)
  5. `05-pages-invitational.css` (Phase 5)
  6. `05-pages-about-involved.css` (Phase 5b)
  7. `06-posts.css` (Phase 6)
- **Each file starts and ends with its own marker line**, e.g. `/* ----- wp-css/02-base.css START … */` and `/* ----- wp-css/02-base.css END ----- */`. To update one file, select from its START line to its END line, and paste the new version over it.
- **Every selector starts with `body:has(.so-header)`.** That's the fence: old pages never contain `.so-header`. It also outranks most of Divi's module styles, which load after our CSS. Some Divi colors use `#page-container … !important`; only there do we use `!important`, tightly scoped.
- **Every `display: flex` also says `flex-direction`.** Divi 5 makes every section, row, column, group and module a flexbox, and sets its direction to *column* for columns and modules. A plain `display: flex` meant as a row therefore stacks things vertically, as with the footer's copyright and "Back to top" (found Nov 17).
- **Breakpoints:** tablet ≤ **980px**, phone ≤ **767px** (Divi's own). The prototype used 640px for phones, so widths 641–767px look slightly different from it; that's expected.
- **Colors in CSS** use our custom properties `--so-red`, `--so-red-dark`, `--so-red-tint`, `--so-second`, `--so-ink`, `--so-muted`, `--so-line`, `--so-surface`, `--so-white`, plus `--so-font-head`, `--so-font-body`, `--so-radius` and `--so-ease`. They're defined once at the top of `02-base.css` with the same values as the Divi variables. **If a color changes, change both** (the handoff guide repeats this).
- Ignore the red ✗ marks in the Custom CSS editor: its checker is old, and our CSS is fine.
- **Never use `<` or a backslash in a CSS file, not even in a comment.** Found Nov 17: when the Custom CSS box saves, it deletes everything from a `<` to the next `>` (it treats it as an HTML tag), and it removes every backslash. So:
  - comments say "up to 980px", never `<=980px`, and "a table", never `<table>`;
  - `content:` uses the real character (`"→"`), never an escape like `"92"`.

  Before handing over a CSS file, run `python tools/css-safe.py wp-css/*.css`.

## Pages
- Use the page tree in [README.md](README.md). Pages are created in **Phase 3, Step 1**, all at once, empty. Later phases open existing pages; they never create them.
- **Status:** **every** new page (New site and everything under it) is **password-protected**, with one shared password. Decided Nov 16: WordPress only lists published pages in Parent dropdowns and the menu editor, and a password-protected page counts as published. Only the test page is Private.
- **Slugs** (Phase 3's table): `home`, `invitational`, `announcements`, `past-updates`, `event-day`, `events`, `past-tests`, `faq`, `treasurers`, `about`, `what-we-do`, `impact`, `team`, `get-involved`, `volunteer`, `sponsor`, `faq`, `contact`.
- Page titles are the prototype's `<h1>`-level names: "Event Day", "Our Team", etc.
- **Links to our own pages:** use a page picker where Divi offers one. A typed `/osuscioly/new/…` address breaks at launch; Phase 8 lists and fixes those, with a `/new/*` redirect as the safety net.

## Menus (Appearance → Menus)
- **Main menu (new):** the header.
- **Footer - Invitational (new)**, **Footer - Get Involved (new)**, **Footer - Contact (new)**: the footer columns.
- **Subtabs - Invitational**, **Subtabs - About**, **Subtabs - Get Involved**: the subtab bars.
- None of them has a display location. Our Menu modules pick them directly.

## Library (Divi → Divi Library)
| Item | Kind | Made in |
|---|---|---|
| New - Invitational card | **Global** section (edit once, updates everywhere) | 4 |
| New - Home backup | Layout (a copy, not Global) | 4 |
| New - Subtab page | Layout: banner + subtab bar + empty content section | 5 |
| New - Subtab bar: Invitational / About / Get Involved | **Global** sections | 5 / 5b |
| New - CTA band | Section (not Global: its text differs per page) | 5 |
| New - Past season row | Row (not Global) | 6 |

## Admin Labels (the name shown in Layers)
Modules that automations switch on and off get clear labels:
- `Announce: …`, `Register (header)`, `Register (before D1)`, `Registration closed (after D1)`
- `Countdown (before D2)`, `Event today (D2 → D3)`, `Results (after D3)`
- `Copyright year (…)`, `EMBED - …` (Code modules with embeds; only Administrators should save those pages)
- `SCRIPT - …` (Code modules that only hold a script; class `so-script` hides them, so find them in Layers)
