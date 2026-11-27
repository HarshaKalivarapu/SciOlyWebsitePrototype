# WordPress + Divi build plan

How we move the prototype into the real site (org.osu.edu/osuscioly) without breaking the live site, and in a way future officers can maintain.

The site is a WordPress multisite hosted by **CampusPress**, running **Divi 5**. You are a **site admin**, not a network admin: you run our site, but OSU/CampusPress run the network.

**Status:** Phases 0–4 are done on the real site (Home was finished Nov 18, 2026). Phases 4b–9 are written from the final prototype; the status of each is in [wp-steps/README.md](wp-steps/README.md). Every phase has click-by-click steps in [wp-steps/](wp-steps/README.md). Fixes to what's already built are collected in [wp-steps/FIX-LATER.md](wp-steps/FIX-LATER.md) (the Phase 7b polish pass).
- **(test)** marks something we must check on the real site before relying on it.
- **(decide)** marks a choice for you.

---

## How we'll work

1. I write the exact steps for one small piece: where to click, what to type, what to paste.
2. You do it in WordPress and send me a screenshot of the result (desktop, and phone when it matters).
3. We compare it to the prototype, fix anything off, and only then move to the next piece.

Every phase ends with a **checkpoint**. Nothing goes public until the launch phase.

---

## Rules we follow

1. **The live site stays untouched until launch.** We never edit an existing page, template, menu, or global setting the old pages use. Everything new is built next to it, hidden from visitors.
2. **Never open an old page in the Divi builder, and never click "Migrate This Site to Divi 5"** (Divi → Divi 5 Migrator). The old pages, templates and Library items are still in Divi 4 format, and Divi 5 shows them through a compatibility layer. The migrator would rewrite all of them in one go, and saving a single old page in the builder converts that page. If you need to see an old page, view it as a visitor would. After launch the old pages become an archive, so they never need migrating.
3. **Never edit Divi's built-in defaults.** Each of these restyles every page on the site, old pages included:
   - the **Default Website Template** in the Theme Builder
   - any **default preset** (the starred one)
   - the **built-in variables**: Primary/Secondary color, Heading/Body font
   - Theme Options and the Theme Customizer

   We always create **our own**: a new template, named presets, and new variables, all named starting with "New -".
4. **Divi first, CSS second, scripts and embeds only where nothing else works.** Every feature uses a built-in Divi module or setting first (sticky header, display conditions, Interactions), then CSS. Officers can edit all of it.

   **Test result (Nov 14):** a Code module with a `<script>` and an `<iframe>` survived saving, and both ran. So an embedded Google Form or map is possible. We still keep them rare:
   - Officers can't maintain scripts.
   - Whether these tags survive depends on *who* saves the page. If someone with a lower role (e.g. Editor) later saves a page that contains them, WordPress may remove them.

   Every embed lives in one clearly labeled Code module, and the handoff guide says only Administrators edit those pages.
5. **Everything changeable is changed in one place:**
   - Colors and fonts are Divi **variables**.
   - Repeated pieces (the subtab bars, the invitational card) are **Components** (Divi 5.19's name for global Library items). The announcement bar lives once, in the site-wide header.
   - The yearly facts (date, year, deadline, fee, form links) are **variables**, and the few that stay typed are listed in the handoff guide.
6. **One stylesheet, fenced in.** Our CSS must only affect new pages (see "CSS fence").
7. **Back up before every risky step.** That means before launch, and before touching the Theme Builder.

---

## Do we need a separate site?

No. In "My Sites" you have no "Add New Site" option. On CampusPress only the network admins can create sites. Even if they made one, the finished site has to live at `/osuscioly`, so everything would need copying back, which means double work and more risk. Building hidden pages inside our own site gives the same safety.

**Optional:** if you'd like somewhere to practice Divi with zero risk, you could ask OSU's CampusPress admins for a throwaway sandbox site. It's nice to have, not required.

---

## Keeping the old site live while we build

### The setup

| What | How |
|---|---|
| A parent page for the new site | A page **"New site"** (slug `new`), **published with a password**. WordPress won't let a *private* page be a parent, so the parent is password-protected: visitors who find it see only a password box. Only you and the officers get the password. |
| New pages | Each new page is a **child** of "New site" (or of a tab page) and is **password-protected** with the New site password. WordPress only lists published pages in Parent dropdowns and menus, and a password page counts as published. URLs look like `/osuscioly/new/invitational/event-day/`. |
| Page names | Normal names: "Invitational", "Event Day". The parent keeps them apart from the old pages; WordPress allows the same slug under different parents. |
| New header/footer | A **new Theme Builder template** assigned to "New site" and its children ("Children of Specific Pages" exists, tested in Phase 0). It gets its **own** custom header and footer. We never touch the Default template. |
| New menu | A new menu in Appearance → Menus, **"Main menu (new)"**. Only the new header uses it. The old menu stays as it is. |
| New CSS | Behind the fence, so old pages ignore it. |

**Check before creating the parent page:** in Appearance → Menus, the old menu may have **"Automatically add new top-level pages"** ticked. If it does, a new published page would show up in the old site's menu. We untick it first, or confirm it's already off.

**Why not rename everything "- new" and "- old"?**
- Titles appear in browser tabs, search results and some Divi modules, so renaming means renaming everything twice.
- Changing an old page's slug changes its URL while the old site is still live.
- The parent page gives the same separation with zero changes to the old site.

### Launch day: the swap

At the end, in one sitting ([Phase 8](wp-steps/phase-8.md) has every click):
1. **Back up:**
   - Tools → Export (all content)
   - the Theme Builder export (Portability icon)
   - the Divi Library export, and screenshots of the variables
   - a copy of Custom CSS
   - screenshots of Settings → Reading, the menus, the Pages list and the Theme Builder
2. **Move the old pages out of the way.** Create a parent **"Old site (2019–2026)"** (slug `old-site`) and make the old top-level pages its children. Their content and layouts are untouched. Only their URLs change, to `/old-site/...`.
3. **Theme Builder:** give the new template "All Pages", and exclude the Old site branch, so the old pages keep their current look.
4. **Move the new pages in.** Set each new top-level page's parent to none, so `/new/invitational/` becomes `/invitational/`, and remove their passwords.
5. **Settings → Reading:** set the homepage to the new Home.
6. **Old links:** WordPress does **not** redirect pages whose address changed. **Safe Redirect Manager** (already in our Plugins list, so there's no need to ask CampusPress) sends bookmarked addresses like `/osuscioly/resources/` to the matching new page, and `/new/…` addresses to their final ones.
7. **Menus:** nothing to switch. Our header's Menu module points at "Main menu (new)" directly; the menu location only matters for the old-site pages.
8. **Check every page** on desktop and phone, then fix the links that were typed with `/new/`.

**Decision for you: what happens to the old site after launch?**
- **(a) Private** (my recommendation): officers can still open every old page, but the public can't. The public W-9 and the past president's phone number disappear with it.
- **(b) Public at `/old-site/`**, unlinked from the menus.

Either way, nothing is deleted.

---

## The CSS fence

Custom CSS loads on old pages too, so new rules must only match new pages:
- **Our own classes start with `so-`** (e.g. `so-hero`, `so-card`). Old pages never contain them, so those rules are safe.
- **How to add a class in Divi 5:** module → Advanced → **Attributes** → Add Attribute. Name `class`, Target Element "Module", Value e.g. `so-card`. There is no separate "CSS Class" field.
- **Rules that would otherwise be global** (headings, links, body text) only apply on pages that contain our header, e.g. `body:has(.so-header) h2 { … }`.
- **Where the CSS lives:** in Appearance → Custom CSS, between the two `NEW SITE CSS (so-)` marker lines, pasted from the `wp-css/` files in order (02, 03, 04, 05-blocks, 05-pages-invitational, 05-pages-about-involved). Every rule starts with `body:has(.so-header)`, so it only applies where our header is.
- **No "<" and no backslash** anywhere in the CSS, not even in a comment: the Custom CSS box deletes everything from a "<" to the next ">", and every backslash, when it saves. `tools/css-safe.py` checks the files.
- **Load order (tested):** Appearance → Custom CSS loads **before** Divi's own module styles. So when one of our rules targets the same thing as a Divi setting, Divi wins. Our rules therefore start with an extra `body` (e.g. `body .so-card`), or the setting is made in Divi itself.
- **Ignore the red ✗ marks in the Custom CSS editor.** Its built-in checker is old: it flags modern CSS that works fine, such as `--variables`, `translate` and `:has()`. Tested: those rules saved unchanged and worked.
- **The old site's Custom CSS** (copied to `wp-notes/old-custom-css.css`) only hides WordPress's default page title and header. Divi pages don't use those, so it doesn't affect our pages. We leave it as is.
- **Piece by piece:** as each section is built in Divi, I rewrite its prototype CSS to match Divi's real markup and our classes. You paste it in, and we check it together. We never paste the whole prototype stylesheet at once.

---

## How the prototype's moving parts get built in Divi

| Prototype feature | In Divi | Where |
|---|---|---|
| Header that shrinks on scroll | Sticky Position "Stick to Top"; the shrink is CSS on the class Divi adds while the bar is stuck | Phase 3 (built) |
| Arc badge behind the logo | CSS | Phase 3 (built) |
| Dropdowns: red borders, gray dividers | Menu module dropdown settings + CSS | Phase 3 (built) |
| Gray description line under each dropdown item | Each menu item's **Title Attribute**, shown by CSS | Phase 3 (built), Phase 4b (the final lines) |
| Phone menu | The Menu module's phone menu + CSS. Home first, each tab's pages folding under a ▾ (Divi 5.16+), no Register button or "Questions?" line inside it | Phase 3 (built); Home and folding in Phase 7b |
| Countdown | Countdown Timer module, restyled | Phase 4 (built) |
| Count-up numbers | Number Counter (the "th"/"+" suffix is CSS) | Phase 4 (built) |
| Fade-in as you scroll | Each row's or column's Animation settings | Phases 4–5 |
| Button hover swap | 2 Buttons in a column with class `so-btn-duo` | Phase 4 (built) |
| Drifting dots | Section class `so-impact` | Phase 4 (built) |
| Announcement bar and Register buttons by date | Conditions → Date & Time | Phase 7 |
| Subtab bar | A Menu module showing a small "Subtabs - …" menu, saved as a Component per tab | Phases 5 and 5b |
| Previous/Next links | Not built: the sticky subtab bar does the same job | |
| FAQ | Toggle modules (an Accordion forces one item open) | Phases 5 and 5b |
| Contact form | Divi's Contact Form module, which emails the club Gmail | Phase 5b |
| W-9 request form | A Google Form in a Code module; a Google Apps Script emails the W-9 from the club's Drive | Phase 5 |
| Parking map | A Google My Maps embed in a Code module (iframes survive saving, tested) | Phase 5 |

---

## Phases

**The click-by-click steps for each phase are in [wp-steps/](wp-steps/README.md)**, one file per phase. Each step there says exactly which screen or page you should be on. This section is the overview.

| # | Phase | Where you work | What you end with | Checkpoint |
|---|---|---|---|---|
| 0 | Look around and test ✅ | Admin screens; the test page | We know what Divi 5.13.1 on CampusPress allows. Results: [wp-steps/phase-0.md](wp-steps/phase-0.md) | Passed Nov 14 |
| 1 | Set up the new site's space ✅ | Pages list (Quick Edit), Appearance → Menus, Divi → Theme Builder | Backups; the **New site** parent (password, `/new/`); the test page under it; **Main menu (new)**; a **"New site" template** with a placeholder header (class `so-header`) and footer | Test page shows the placeholder header/footer; old site unchanged |
| 2 | Colors, fonts, button styles ✅ | The **test page** in the builder: the Variable Manager, module presets, and Appearance → Custom CSS | "New -" color, font and season-fact variables; "New -" presets for buttons, headings, cards and FAQs; base CSS behind the fence | Test page headings, text, buttons and colors match the prototype; old site unchanged |
| 3 | Header and footer ✅ | Theme Builder → **New site** template → its Custom Header and Custom Footer layouts; the five top-level pages | Announcement bar; main bar (Menu module with Inline Centered Logo, arc badge, dropdowns); sticky shrink; phone menu; 4-column footer | The test page has the real header/footer on desktop and phone |
| 4 | Home page ✅ | The password-protected page **Home** under New site | Every home section (hero, invitational card, who we are, impact, start here, gallery) | Matches `prototype/index.html` on desktop and phone (passed Nov 18) |
| 4b | Subpages, menus, deadline variables | Pages list, Appearance → Menus, the Variable Manager | The ten subpages of the [page tree](wp-steps/README.md#the-page-tree-were-building), the full header and footer menus, **New - Deadline date** / **New - Deadline time** | Every page exists, password-protected, at its final address |
| 5 | Inner pages: shared pieces + Invitational | The Phase 4b pages in the builder, the Divi Library | The Library layout **New - Subtab page**, one subtab bar Component per tab, **New - CTA band**, the shared block recipes, then the six Invitational pages and the W-9 request form | Each page matches its prototype file |
| 5b | Inner pages: About, Get Involved, Contact | The Phase 4b pages in the builder | The three About pages, the four Get Involved pages and Contact | Each page matches its prototype file |
| 6 | Announcements | Nothing to build: coaches get tournament updates by email | | |
| 7 | Automations | The header's announcement bar, the Home invitational card, buttons | The date conditions and variables from AUTOMATIONS.md | Each one switches at the right time (allowing for page caching) |
| 7b | Polish pass | Everything built so far | The fixes in [wp-steps/FIX-LATER.md](wp-steps/FIX-LATER.md) | Every page matches the prototype on desktop and phone |
| 8 | Launch | Pages list, Settings → Reading, Theme Builder, Menus | The last changes to Home and the footer, then the swap described above, with redirects | Full click-through on desktop and phone |
| 9 | Handoff | Users, and a Google Doc in the club's Drive | **How to edit the site** for future officers: the yearly checklist, updating the parking map and event lists, swapping officer cards, adding a past test, the "never touch" list | An officer follows it without help |

Every phase is written ahead of time. A step marked 🛑 is adjusted when you reach it, based on what your screen shows.

---

## Prototype → Divi map
The main blocks. The full list of recipes is in [wp-steps/phase-5.md](wp-steps/phase-5.md), "Block recipes"; every name is in [wp-steps/CONVENTIONS.md](wp-steps/CONVENTIONS.md).

| Prototype block | Divi module | Preset / class | Notes |
|---|---|---|---|
| `.btn` variants | Button | New - Button Red / Outline / On Dark | |
| `.btn-duo` | 2 Buttons in one column | class `so-btn-duo` | Divi wraps each button in its own div; the CSS matches that markup (checked on Home) |
| `.faq` | Toggle | New - FAQ | |
| `.card` | Blurb | New - Card | |
| `.kv` | One Text module per fact, in one column | class `so-kv` | |
| `.steps` | One Text module per step, in one column | class `so-steps` | The CSS draws the numbered circles |
| `.callout` | Text | class `so-callout` | |
| `.schedule` | Text | class `so-schedule` | |
| `.table` | Text containing a table | class `so-table` | |
| `.cta-band` | Section + Text + Buttons | class `so-cta-band` | |
| `.stats` | Number Counter ×4 | class `so-stats` | |
| Countdown | Countdown Timer | class `so-countdown` | Shows zeros when it ends; hide with a date condition |
| Officer cards | Person | New - Officer | Round photo; a white card on hover |
