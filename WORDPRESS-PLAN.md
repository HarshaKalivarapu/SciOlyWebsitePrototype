# WordPress + Divi build plan

How we move the prototype into the real site (org.osu.edu/osuscioly) without breaking the live site, and in a way future officers can maintain.

The site is a WordPress multisite hosted by **CampusPress**, running **Divi 5**. You are a **site admin**, not a network admin: you run our site, but OSU/CampusPress run the network.

**Status:** Draft 6 (Nov 16, 2026). Phases 0–2 done. Every phase has click-by-click steps in [wp-steps/](wp-steps/README.md). Fixes to make later are collected in [wp-steps/FIX-LATER.md](wp-steps/FIX-LATER.md).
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

   We always create **our own**: a new template, named presets, and new variables, all named starting with "New –".
4. **Divi first, CSS second, scripts and embeds only where nothing else works.** Every feature uses a built-in Divi module or setting first (sticky header, display conditions, Interactions), then CSS. Officers can edit all of it.

   **Test result (Nov 14):** a Code module with a `<script>` and an `<iframe>` survived saving, and both ran. So an embedded Google Form or map is possible. We still keep them rare:
   - Officers can't maintain scripts.
   - Whether these tags survive depends on *who* saves the page. If someone with a lower role (e.g. Editor) later saves a page that contains them, WordPress may remove them.

   Every embed lives in one clearly labeled Code module, and the handoff guide says only Administrators edit those pages.
5. **Everything changeable is changed in one place:**
   - Colors and fonts are Divi **variables**.
   - Repeated pieces (announcement bar, subtab bars, the invitational card) are **global** Library items.
   - The yearly facts (date, year, form link) live in as few places as possible.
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
| New pages | Each new page is a **child** of "New site" (or of a tab page) and is **password-protected** with the New site password (decided Nov 16). WordPress only lists published pages in Parent dropdowns and menus, and a password page counts as published. URLs look like `/osuscioly/new/invitational/event-day/`. |
| Page names | Normal names: "Invitational", "Event Day". The parent keeps them apart from the old pages; WordPress allows the same slug under different parents. |
| New header/footer | A **new Theme Builder template** assigned to "New site" and its children ("Children of Specific Pages" exists, tested in Phase 0). It gets its **own** custom header and footer. We never touch the Default template. |
| New menu | A new menu in Appearance → Menus, **"Main menu (new)"**. Only the new header uses it. The old menu stays as it is. |
| New CSS | Behind the fence, so old pages ignore it. |
| Announcements | New Posts in a new category ("2027 season"). Posts stay **Private** until launch (Divi's post list can't show drafts). |

**Check before creating the parent page:** in Appearance → Menus, the old menu may have **"Automatically add new top-level pages"** ticked. If it does, a new published page would show up in the old site's menu. We untick it first, or confirm it's already off.

**Why not rename everything "- new" and "- old"?**
- Titles appear in browser tabs, search results and some Divi modules, so renaming means renaming everything twice.
- Changing an old page's slug changes its URL while the old site is still live.
- The parent page gives the same separation with zero changes to the old site.

### Launch day: the swap

At the end, in one sitting:
1. **Back up:**
   - Tools → Export (all content)
   - the Theme Builder export (Portability icon)
   - our variables and presets export
   - a copy of Custom CSS
   - screenshots of Settings → Reading and the menus
2. **Move the old pages out of the way.** Create a parent **"Old site (2019–2026)"** (slug `old-site`) and make the old top-level pages its children. Their content and layouts are untouched. Only their URLs change, to `/old-site/...`.
3. **Move the new pages in.** Set each new top-level page's parent to none, so `/new/invitational/` becomes `/invitational/`. Publish them.
4. **Settings → Reading:** set the homepage to the new Home.
5. **Theme Builder:** give the new template "All Pages" and keep the old pages on their current template (we'll write exact steps then).
6. **Menus:** switch the menu location to "Main menu (new)".
7. **Old links:** WordPress does **not** redirect pages whose address changed. Links people bookmarked, like `/osuscioly/resources/`, will break unless we handle them (decide, closer to launch):
   - **(a)** Give a new page the old address where it fits. For example, the new Past Tests page could take the `resources` slug once the old page moves.
   - **(b)** Switch on **Safe Redirect Manager**. It's already available in our Plugins list, so there's no need to ask CampusPress. It does nothing until we add a redirect.
8. **Check every page** on desktop and phone.

**Decision for you: what happens to the old site after launch?**
- **(a) Private** (my recommendation): officers can still open every old page, but the public can't. The public W-9 and the past president's phone number disappear with it.
- **(b) Public at `/old-site/`**, unlinked from the menus.

Either way, nothing is deleted.

---

## The CSS fence

Custom CSS loads on old pages too, so new rules must only match new pages:
- **Our own classes start with `so-`** (e.g. `so-hero`, `so-card`). Old pages never contain them, so those rules are safe.
- **How to add a class in Divi 5.13:** module → Advanced → **Attributes** → Add Attribute. Name `class`, Target Element "Module", Value e.g. `so-card`. There is no separate "CSS Class" field.
- **Rules that would otherwise be global** (headings, links, body text) only apply on pages that contain our header, e.g. `body:has(.so-header) h2 { … }`.
- **Where the CSS lives:** most of it goes in the new Theme Builder template's own Page Settings → Custom CSS, which loads only where that template applies (test in Phase 1). Anything that must load everywhere goes in Appearance → Custom CSS behind the fence.
- **Load order (tested):** Appearance → Custom CSS loads **before** Divi's own module styles. So when one of our rules targets the same thing as a Divi setting, Divi wins. Our rules therefore start with an extra `body` (e.g. `body .so-card`), or the setting is made in Divi itself.
- **Ignore the red ✗ marks in the Custom CSS editor.** Its built-in checker is old: it flags modern CSS that works fine, such as `--variables`, `translate` and `:has()`. Tested: those rules saved unchanged and worked.
- **The old site's Custom CSS** (copied to `wp-notes/old-custom-css.css`) only hides WordPress's default page title and header. Divi pages don't use those, so it doesn't affect our pages. We leave it as is.
- **Piece by piece:** as each section is built in Divi, I rewrite its prototype CSS to match Divi's real markup and our classes. You paste it in, and we check it together. We never paste the whole prototype stylesheet at once.

---

## How the prototype's moving parts get built in Divi

| Prototype feature | In Divi | Status |
|---|---|---|
| Header that shrinks on scroll | Sticky Position "Stick to Top" + sticky-state values (smaller logo and padding) + transitions | native (test the smoothness) |
| Arc badge behind the logo | CSS | CSS |
| Dropdowns: red borders, gray dividers | Menu module dropdown settings + CSS | native + CSS |
| Gray description line under each dropdown item | Not supported. Either put the text in each menu item's "Title Attribute" field and show it with CSS, or drop it | decide after testing |
| Phone menu | Menu module's mobile menu. The site is on **Divi 5.19** since Nov 17, which has collapsible submenus (5.16+), like the prototype | native + CSS (test the setting) |
| Countdown | Countdown Timer module, restyled | native + CSS |
| Count-up numbers | Number Counter (the "th"/"+" suffix is CSS or typed into the number) | test |
| Fade-in as you scroll | Each module's Animation settings | native |
| Button hover swap | 2 Buttons in a column with class `so-btn-duo` | CSS |
| Drifting dots | Section class `so-impact` | CSS |
| Announcement bar hides by date | Conditions → Date & Time | native |
| Subtab bar | A global Library row per tab (Text or Menu module) | native |
| Previous/Next links | 2 Buttons per page, or dropped (decide) | native |
| Announcements list | Blog module (or Loop Builder) filtered by season category | native + CSS |
| FAQ | Toggle modules (an Accordion forces one item open) | native + CSS |
| Contact form | Three options: **embed the Google Form** in a Code module (iframes survive saving, tested); **a button** that opens it; or **Formidable Forms** (available on our site), a real form on the page with answers saved in WordPress and emailed to us | decide |
| Campus map | A Google Maps embed in a Code module (tested: works, no API key needed), or an image | native |

---

## Phases

**The click-by-click steps for each phase are in [wp-steps/](wp-steps/README.md)**, one file per phase. Each step there says exactly which screen or page you should be on. This section is the overview.

| # | Phase | Where you work | What you end with | Checkpoint |
|---|---|---|---|---|
| 0 | Look around and test ✅ | Admin screens; the test page | We know what Divi 5.13.1 on CampusPress allows. Results: [wp-steps/phase-0.md](wp-steps/phase-0.md) | Passed Nov 14 |
| 1 | Set up the new site's space | Pages list (Quick Edit), Appearance → Menus, Divi → Theme Builder | Backups; the **New site** parent (password, `/new/`); the test page under it; **Main menu (new)**; a **"New site" template** with a placeholder header (class `so-header`) and footer | Test page shows the placeholder header/footer; old site unchanged |
| 2 | Colors, fonts, button styles | The **test page** in the builder: the Variable Manager, module presets, and Appearance → Custom CSS | "New –" color and font variables; "New –" presets for buttons, headings, cards and FAQs; base CSS behind the fence | Test page headings, text, buttons and colors match the prototype; old site unchanged |
| 3 | Header and footer | Theme Builder → **New site** template → its Custom Header and Custom Footer layouts | Announcement bar; main bar (Menu module with Inline Centered Logo, arc badge, dropdowns); sticky shrink; phone menu; 4-column footer | The test page has the real header/footer on desktop and phone |
| 4 | Home page | A new Private page **Home** under New site | Every home section (hero, invitational card, who we are, impact, start here, gallery) | Matches `prototype/index.html` on desktop and phone |
| 5 | Inner pages | New Private pages under New site, following the [page tree](wp-steps/README.md#the-page-tree-were-building) | A Library layout "Subtab page", one global subtab bar per tab, then every subtab page | Each page matches its prototype file |
| 6 | Announcements | **Posts** (category "2027 season", kept as drafts) + the Announcements and Past updates pages | Blog module lists filtered by season | A test post shows in the right place |
| 7 | Automations | The header's announcement bar, the Home invitational card, buttons | The date conditions and variables from AUTOMATIONS.md | Each one switches at the right time (allowing for page caching) |
| 8 | Launch | Pages list, Settings → Reading, Theme Builder, Menus | The swap described above, plus redirects with Safe Redirect Manager | Full click-through on desktop and phone |
| 9 | Handoff | A guide file | **How to edit the site** for future officers: the yearly checklist, adding an announcement, swapping officer cards, adding a past test, the "never touch" list | An officer follows it without help |

The steps for the next phase are written once the previous checkpoint passes, because each phase depends on what the last one showed.

---

## Prototype → Divi map
Filled in as we build.

| Prototype block | Divi module | Preset / class | Notes |
|---|---|---|---|
| `.btn` variants | Button | New - Button Red / Outline / On Dark | |
| `.btn-duo` | 2 Buttons in one column | class `so-btn-duo` | Divi wraps each button in its own div; CSS written to match (test the markup) |
| `.faq` | Toggle | New - FAQ | |
| `.card` | Blurb | New - Card | |
| `.kv` | Text modules in columns | class `so-kv` | |
| `.steps` | Blurbs with the number as the icon | class `so-steps` | |
| `.callout` | Text | class `so-callout` | |
| `.doc-list` | Text (list of links) | class `so-doc-list` | Files in the Media Library are public by URL, so never upload the W-9 |
| `.schedule` | Text | class `so-schedule` | |
| `.table` | Text containing a table | class `so-table` | |
| `.cta-band` | Section + Text + Buttons | class `so-cta-band` | |
| `.stats` | Number Counter ×4 | class `so-stats` | |
| Countdown | Countdown Timer | class `so-countdown` | Shows zeros when it ends; hide with a date condition |
| Officer cards | Person or Blurb | New - Officer | |
| Post list | Blog module | class `so-posts` | Hide Divi's "No Results Found" with CSS |
