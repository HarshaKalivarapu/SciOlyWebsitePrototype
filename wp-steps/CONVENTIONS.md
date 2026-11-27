# Shared names and rules for every phase

Every phase file uses these exact names, so things built in one phase can be found in the next. Adding a new name is fine, as long as it follows the same pattern and is added here. Renaming an existing one is not. Names use plain hyphens (`New - X`, never an en dash).

## Variables (Divi → Variable Manager, in the builder's far-left bar)
Every name starts with "New - " so we never touch Divi's built-in ones.

**Divi version: 5.19.0** (CampusPress updated it from 5.13.1 around Nov 17, 2026). Since 5.18, a field can **mix typed text with a variable**, e.g. "Registration for the [New - Season Year] Ohio State Invitational is now open." So years and dates inside sentences use variables too. Phase 7, Step 7a tests it once on the real site. Where a step types a year or date, it is on that page's yearly checklist.

**A date condition can't read a variable.** The deadline is held twice: in **New - Deadline date** / **New - Deadline time** (what pages print) and typed into the D1 conditions (what switches, Phase 7). The yearly checklist changes both.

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
| Text | New - Deadline date | `Friday, December 4, 2026` (registration **and** payment deadline) | 4b |
| Text | New - Deadline time | `11:59 PM` | 4b |
| Text | New - State Tournament Date | `April 17, 2027` (no weekday; the Volunteer page's Ohio State Tournament card) | 5b |
| Links | New - Registration Form | `https://forms.gle/yP8EdqAqbEzgXrN56` | 2 |
| Links | New - Email | `mailto:osuscienceolympiad@gmail.com` | 2 |
| Links | New - Instagram | `https://www.instagram.com/osu.scioly/` | 2 |
| Links | New - Volunteer Form | `#` until officers send the link (both Volunteer sign-up buttons) | 5b |
| Images | New - Banner: Invitational / About / Get Involved | the tab's banner photo | 5 / 5b |

**Not used:** `New - Interest Form` (there's no interest form), `New - Registration Deadline` and `New - Payment Due` (the two deadline variables do their job). Phase 4b deletes any of these that exists on the site.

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
| Person | New - Officer (Portraits look: round photo, a white card only on hover) | `so-officer` | 5b |

**A Text module with an `so-` block class gets no preset** (phase-5.md explains this), so the block's CSS can color it without `!important`.

## CSS classes (added with Advanced → Attributes → `class`)
- Every class we add starts with `so-`.
- **Prototype class → Divi class:** `.x` becomes `so-x`, e.g. `.kv` → `so-kv`, `.cta-band` → `so-cta-band`, page-only `.ed-map` → `so-ed-map`.
- **Fence and layout** (`03-header-footer.css`): `so-header` (the header section; the fence), `so-announce` (announcement row) with `so-announce-link`, `so-bar` (sticky main bar) with `so-bar-register`, `so-menu-home` (the CSS Class of Main menu (new)'s **Home** item: shown in the phone menu only), `so-footer` with `so-footer-top`, `so-footer-bottom`, and the brand line's `so-footer-brand`, `so-footer-disc`, `so-footer-name` (typed in its HTML).
- **Home** (`04-home.css`): `so-hero`, `so-inv-c` (+ `so-inv-c__facts`), `so-countdown`, `so-impact` (the drifting dots; also Our Impact's band), `so-mosaic` (+ `so-mosaic__cap`). `so-script` hides a Code module that only holds a script.
- **Who owns which shared class:**
  - `04-home.css`: `so-btn-duo` (+ `so-btn-duo--light` / `so-btn-duo--dark`), `so-text-link` (+ `so-text-link--ext`: its new-tab links get the arrow out of a box ↗, in a Text module or a Blurb), `so-split`, `so-paths-cols`, `so-section-head--row`, `so-stat--th`, `so-stat--plus`.
  - `05-blocks.css`: `so-page-hero`, `so-crumbs`, `so-subnav`, `so-section-head`, `so-intro-center` (Column; with `so-intro-center__more` on its gray line and `so-intro-center__actions` on the Group holding the button pair), `so-paths-cols--2` (with `so-paths-cols`: two columns, desktop only), `so-prose`, `so-kv` (+ `--2`, `--4`), `so-cards` (+ `--2`, `--4`), `so-card--kicker`, `so-card--link`, `so-steps` (+ `--2`, `--4`), `so-callout` (+ `so-callout--info`), `so-key-dates`, `so-btn-row`, `so-schedule`, `so-table`, `so-cta-band`, `so-checklist`, `so-stats`, `so-framed`, `so-todo`, `so-placeholder-note`.
  - Use them anywhere, but style them only in their own file. The recipes are in phase-5.md → "Block recipes". The site-wide **numbered steps** (`so-steps`) are **centered**: the number above a centered title and text, the connector line between the numbers.
- **Page prefixes:**
  - Invitational: `so-ov-`, `so-ed-`, `so-ev-`, `so-pt-`, `so-fq-`, `so-tr-`
  - About: `so-ab-`, `so-im-`, `so-tm-`
  - Get Involved: `so-jn-`, `so-vo-`, `so-sp-`, `so-sf-`
  - Contact: `so-ct-`
- **Where the shared blocks are used across pages:**
  - `so-paths-cols` (Home's "Start here" columns): the Overview's "Ways to support the Invitational", Payment Details' payment options (`so-paths-cols so-paths-cols--2 so-tr-opts`), the Impact quotes, Join the Club's Club roles (`so-paths-cols so-paths-cols--2 so-jn-roles`), Volunteer's roles (`so-paths-cols so-vo-roles`) and questions (`so-paths-cols so-paths-cols--2 so-vo-asks`), and the Sponsor Us levels.
  - `so-key-dates`: the Entry fee + Deadline on the Overview's registration ending and on Payment Details; Volunteer's When and Where (`so-key-dates so-vo-facts`).
  - `so-intro-center`: the Sponsor Us opening.
  - `so-text-link--ext`: Our Impact's row 03 links, Volunteer's two tournament cards.
  - `so-ed-list` (Event Day's ruled list, in `05-pages-invitational.css`): also Sponsor Us → Where funds go.
  - `so-fq-side`, `so-fq-main`, `so-fq-group-title` (Invitational FAQ, in `05-pages-invitational.css`): also the Get Involved FAQ.
- **Page classes in use** (each is styled only in its page file):
  - Overview: `so-ov-facts`.
  - Payment Details: `so-tr-head`, `so-tr-part`, `so-tr-part-head`, `so-tr-opts`, `so-tr-opt-details`, `so-tr-w9`, `so-tr-list`, `so-tr-form`, `so-tr-cta`.
  - Events & Rules: `so-ev-types`.
  - Event Day: `so-ed-sec`, `so-ed-jump`, `so-ed-timeline`, `so-ed-note`, `so-ed-nowrap`, `so-ed-list`, `so-ed-map`, `so-ed-key`, `so-ed-build`, `so-ed-contact`, `so-ed-food`, `so-ed-places`, `so-ed-awards`, `so-ed-awards-note`.
  - Past Tests: `so-pt-table`, `so-pt-none`, `so-pt-tips`.
  - Invitational FAQ: `so-fq-side`, `so-fq-main`, `so-fq-group-title`.
  - Typed in HTML (on `li` elements): `so-key`, `so-alt`.
  - Helpers for the About, Get Involved and Contact pages (section 1 of `05-pages-about-involved.css`): `so-center` (a Row whose eyebrow line is centered), `so-link-row` (with `so-text-link`: several arrow links side by side).
  - Who We Are: `so-ab-statement`, `so-ab-story`, `so-ab-facts`, `so-ab-diff`, `so-ab-values`, `so-sr-only` (hides the Mission H2 visually but keeps it for screen readers).
  - Impact: `so-im-row`, `so-im-flip`, `so-im-kv`, `so-im-band`, `so-im-stat`, `so-im-quotes`, `so-quote-text`, `so-im-insta`.
  - Our Team: `so-tm-grid` (+ `so-tm-grid--core`, `so-tm-grid--adv`), `so-tm-group`, `so-officer--stack` (the Treasurer Liaison card, so its role sits on two lines).
  - Join the Club: `so-jn-roles`, `so-jn-timeline`, `so-jn-facts`, `so-jn-ladder`, `so-jn-exec`, `so-jn-steps`, `so-jn-flag`.
  - Volunteer: `so-vo-more`, `so-vo-facts`, `so-vo-expect-head`, `so-vo-photo`, `so-vo-timeline`, `so-vo-perks`, `so-vo-shifts`, `so-vo-roles`, `so-vo-tasks`, `so-vo-asks`, `so-vo-other`.
  - Sponsor Us: `so-sp-reasons`, `so-sp-tier`, `so-sp-past-label`, `so-sp-past`, `so-sp-sponsor` (+ `so-sp-sponsor--text`), `so-sp-join-cta`.
  - Get Involved FAQ: `so-sf-section`.
  - Contact: `so-ct-index`, `so-ct-form`.
- **Anchors** (Advanced → Attributes → `id`; links ending in `#id` jump there):
  - Overview `ov-register`; Payment Details `tr-details`, `tr-options`, `tr-w9`; Events & Rules `ev-events`, `ev-rules`; Event Day `schedule`, `arrival`, `parking`, `food`, `bring`, `impound`, `awards`, `contact`; Past Tests `pt-years`; Invitational FAQ `fq-registration`, `fq-teams`, `fq-tests`, `fq-event-day`, `fq-access`.
  - Join the Club `jn-roles`, `jn-time`, `jn-join` (sections); Volunteer `vo-roles` (the roles section); Get Involved FAQ `sf-joining`, `sf-volunteering`, `sf-sponsoring` (group headings) and `sf-es` (a Toggle); Contact `form` (the Contact form section: Sponsor Us's Get in touch buttons and, after launch, the footer's Contact form link land there).
- **Placeholders:** `so-todo` boxes and `so-placeholder-note` tags show **only to logged-in users**. So a made-up value next to one looks real to visitors. Every one must be resolved before launch (Phase 8, A2).

## CSS: where it lives and how it's written
- **CSS never holds content**: no text, links, dates or images. Those are always Divi modules, menus or variables, so officers can edit them. CSS only does looks that Divi has no setting for (the logo badge, the shrink on scroll, the phone menu panel). If a Divi setting or preset can do it, use that instead. Decoration drawn with `content:` is fine: arrows, quote marks, the 01–03 counters, and the red * after a required Contact form label (a field Title can't hold it; each such rule is commented in the CSS).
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
- **Each file starts and ends with its own marker line**, e.g. `/* ----- wp-css/02-base.css START … */` and `/* ----- wp-css/02-base.css END ----- */`. To update one file, select from its START line to its END line, and paste the new version over it.
- **Every selector starts with `body:has(.so-header)`.** That's the fence: old pages never contain `.so-header`. It also outranks most of Divi's module styles, which load after our CSS. Some Divi colors use `#page-container … !important`; only there do we use `!important`, tightly scoped.
- **Every `display: flex` also says `flex-direction`.** Divi 5 makes every section, row, column, group and module a flexbox, and sets its direction to *column* for columns and modules. A plain `display: flex` meant as a row therefore stacks things vertically, as with the footer's copyright and "Back to top".
- **Breakpoints:** tablet ≤ **980px**, phone ≤ **767px** (Divi's own). The prototype used 640px for phones, so widths 641–767px look slightly different from it; that's expected.
- **Colors in CSS** use our custom properties `--so-red`, `--so-red-dark`, `--so-red-tint`, `--so-second`, `--so-ink`, `--so-muted`, `--so-line`, `--so-surface`, `--so-white`, plus `--so-font-head`, `--so-font-body`, `--so-radius` and `--so-ease`. They're defined once at the top of `02-base.css` with the same values as the Divi variables. **If a color changes, change both** (the handoff guide repeats this).
- Ignore the red ✗ marks in the Custom CSS editor: its checker is old, and our CSS is fine.
- **Never use `<` or a backslash in a CSS file, not even in a comment.** When the Custom CSS box saves, it deletes everything from a `<` to the next `>` (it treats it as an HTML tag), and it removes every backslash. So:
  - comments say "up to 980px", never `<=980px`, and "a table", never `<table>`;
  - `content:` uses the real character (`"→"`), never an escape like `"92"`.

  Before handing over a CSS file, run `python tools/css-safe.py wp-css/*.css`.

## Pages
- Use the page tree in [README.md](README.md). The five top-level pages were created in **Phase 3, Step 1**, and the ten subpages in **Phase 4b, Step 2**, all empty. Later phases open existing pages; they never create them.
- **Status:** **every** new page (New site and everything under it) is **password-protected**, with one shared password: WordPress only lists published pages in Parent dropdowns and the menu editor, and a password-protected page counts as published. Only the test page is Private. A page that isn't part of the site is a Draft with ` (not used)` added to its title, e.g. `What We Do (not used)` (Phase 4b, Step 1a).
- **Slugs** (Phase 4b's table): `home`, `invitational`, `treasurers`, `events`, `event-day`, `past-tests`, `faq`, `about`, `impact`, `team`, `get-involved`, `volunteer`, `sponsor`, `faq`, `contact`. Not used: `announcements`, `past-updates`, `what-we-do`.
- Page titles are the prototype's `<h1>`-level names, which the Breadcrumbs module prints: "Payment Details", "Invitational FAQ", "Our Impact", "Get Involved FAQ", "Event Day", "Our Team", etc. The shorter menu labels ("FAQ", "Impact", "Overview", "Who We Are", "Join the Club") are set on the menu items.
- **Links to our own pages:** use a page picker where Divi offers one. A typed `/osuscioly/new/…` address breaks at launch; Phase 8 lists and fixes those, with a `/new/*` redirect as the safety net.

## Menus (Appearance → Menus)
- **Main menu (new):** the header. Its first item is **Home** (CSS Class `so-menu-home`), shown in the phone menu only, as in the prototype; the desktop bar uses the logo as its home link (FIX-LATER.md item 6, Phase 7b).
- **Footer - Invitational (new)**, **Footer - Get Involved (new)**, **Footer - Contact (new)**: the footer columns.
- **Subtabs - Invitational**, **Subtabs - About**, **Subtabs - Get Involved**: the subtab bars.
- **Order and labels** (all menus, from the prototype's `NAV`): Invitational: Overview, Payment Details, Events & Rules, Event Day, Past Tests & Results, FAQ. About: Who We Are, Impact, Our Team. Get Involved: Join the Club, Volunteer, Sponsor Us, FAQ. The header's gray description lines are in Phase 4b, Step 3. Footer - Invitational lists the first five Invitational items (no FAQ); Footer - Get Involved lists the four Get Involved items, then Our Team; Footer - Contact lists `@osu.scioly` and `Contact form` (a page item until launch; Phase 8, C12 makes it the Custom Link `/osuscioly/contact/#form`).
- None of them has a display location. Our Menu modules pick them directly.

## Library (Divi → Divi Library)
| Item | Kind | Made in |
|---|---|---|
| New - Invitational card | **Component** (Divi 5.19's name for a Global item: edit once with **Edit Component**, updates everywhere) | 4 |
| New - Home backup | Layout (a copy, not Global) | 4 |
| New - Subtab page | Layout: banner + subtab bar + empty content section | 5 |
| New - Subtab bar: Invitational / About / Get Involved | **Component** sections (Admin Labels `Subtab bar - Invitational` / `Subtab bar - About` / `Subtab bar - Get Involved`) | 5 / 5b |
| New - CTA band | Section (not Global: its text differs per page) | 5 |


## Admin Labels (the name shown in Layers)
Modules that automations switch on and off get clear labels:
- `Announce: …` (the three announcement-bar rows: `Announce: registration open (before D1)`, `Announce: see you (D1 → D3)`, `Announce: thank you (after D3)`; the modules inside: `Announce: text`, `Announce: link`)
- `Register (header)` and its twin `Registration closed (header)`; every other Register button `Register (before D1)` and its twin `Registration closed (after D1)`
- `Countdown (before D2)`, `Event today (D2 → D3)`, `Results (after D3)`
- `Copyright year (…)`, `EMBED - …` (Code modules with embeds, e.g. `EMBED - Parking map` on Event Day, `EMBED - W-9 request form` on Payment Details; only Administrators should save those pages)
- `SCRIPT - …` (Code modules that only hold a script; class `so-script` hides them, so find them in Layers)

**Page Admin Labels** (each page step gives every one; these are the patterns):
- Sections by their heading (`Club roles`, `Why sponsor`, `Helpful pages`); the closing band is `Closing band`.
- Rows `<Section> - <part>` (`Roles - heading`, `Roles - columns`). A row's only column is the row's label + ` col`; the columns of a multi-column row are named for their content (`Role 1 col`, `Level 2 col`, `Opening - facts col`).
- Modules by role: `<Section> eyebrow` / `heading` / `intro`, `Fact - <label>`, `Step <n> - <short title>`, `Button - <what it does>`, `Card - <title>`, `Q: <first words>` (Toggles), `Group - <name>` (FAQ group headings), `Officer note - <topic>` (`so-todo`), `Placeholder - <topic>` (a Text holding only a yellow tag).
- Ones other steps refer to: `Instagram` (Our Impact's section; its row `Instagram - row`, its button `Instagram button`); `Contact form` (the Contact Form module) and its fields `Field - Name`, `Field - Email`, `Field - Topic`, `Field - Message`; `Officer note - form` (deleted after the launch test); `Card - State Tournament` and `Card - National Tournament` (Volunteer; the yearly checklist); `Past sponsors` (the Sponsor Us Group holding the sponsor Blurbs `Sponsor 1`, `Sponsor 2`, `Sponsor 3`).
