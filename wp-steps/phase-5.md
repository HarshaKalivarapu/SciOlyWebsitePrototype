# Phase 5: The inner-page system and the Invitational pages

**What you'll end with:**
- the shared pieces every subtab page uses, built once:
  - a **page banner**
  - one **Global subtab bar** per tab (Invitational first)
  - a **closing band**
  - a Library layout **"New - Subtab page"** that starts every page
- **`## Recipe: build a subtab page`** and **`## Block recipes`**: how to build each shared block (key facts, cards, steps, FAQ, notice box…). [phase-5b.md](phase-5b.md) (About, Get Involved, Contact) uses both.
- the eight **Invitational** pages, each matching its prototype file on desktop and phone

**Time:** about 8–10 hours, in several sittings. Part A (shared pieces) takes about 1½ hours. After that, each page takes 30–90 minutes; Event Day and Events & Rules are the longest.

**Before you start:**
- Phases 1–4 are done.
  - The "New –" variables and presets exist (including **New - Row**, **New - Fact Label**, **New - Stat** from Phase 4).
  - `02-base.css`, `03-header-footer.css`, `04-home.css` and a first copy of `05-blocks.css` are pasted in Custom CSS.
- Every page of the page tree already exists as an **empty password-protected page** (made in Phase 3). Open one with **Pages list → hover the page → Edit With Divi**. Don't create new pages.
- Open the prototype locally: double-click `prototype/invitational.html` (and the other `invitational-*.html` files) in File Explorer. You'll compare against these. The small **? Undecided** and **▤ This page** panels at the bottom of the prototype are prototype-only; ignore them.
- Phone = Divi's phone width, **767px and narrower**; tablet = 768–980px. Our CSS switches at the same widths. (The prototype switched at 640px, so between 641 and 767px the two can differ slightly. That's expected.)

---

## Decisions in this phase (and why)

| Piece | How we build it | Why |
|---|---|---|
| **Subtab bar** | A **Menu module** showing a small WordPress menu ("Subtabs - Invitational"), inside a **Global** Library section ("New - Subtab bar: Invitational"). | WordPress marks the current page's item itself (`current-menu-item`), so there is nothing to set per page. Adding a subtab = adding one menu item. Restyling = editing one Global item. |
| **Page banner** | Part of the Library layout "New - Subtab page" (not Global: the title differs per page). The crumbs are a **Breadcrumbs module**, so they fill themselves in. The photo is an **Images variable** per tab. | Nothing to retype per page except the title and one line. Changing a tab's photo = changing one variable. |
| **Previous / Next links** | **Dropped.** | They'd be 2 hand-typed links per page that all change whenever a subtab is added or renamed. The subtab bar stays on screen (sticky) and does the same job. |
| **Closing band** | A **Library section "New - CTA band"** (not Global), with the **New - Section Dark** preset + class `so-cta-band`. | Its heading, text and buttons differ on every page, so a Global would force one wording everywhere. The look still lives in one place (the preset + CSS). |
| **Officer notes (`.todo`)** | A Text module with class **`so-todo`** (dashed box). | Our CSS shows it **only to logged-in users**: officers see it, visitors never do. |
| **Placeholder tags (`.placeholder-note`)** | `<span class="so-placeholder-note">…</span>` inside the text. | Same: a yellow tag for logged-in users, hidden from visitors. The bracketed **[TBA]** text itself stays visible, so it must be replaced before launch (Phase 8 searches for it). We never present a placeholder fact as real. |
| **"This page" options** in the prototype (number of posts, years of tests, local rule changes) | **Prototype-only.** We build the default version only. | The real site has one version; officers change content when facts change. |
| **Season facts** (year, date, fee) | **Variables only where the field holds just that fact**: every "Register" button uses **New - Registration Form**, every email button **New - Email**. Facts inside sentences are typed; the table at the end lists where. | On Divi 5.13.1 a variable fills a whole field. Mixing variables and text in one field arrives in Divi 5.18. |
| **Announcements, Past updates** | Only the page shell here (banner, subtab bar, intro). **Phase 6** adds the post lists. | The lists come from Posts and the Blog module. |
| **W-9** | Never uploaded. The Treasurers page says "available on request" and opens a pre-filled email. | Anything in the Media Library is public by its URL. |

### Page addresses used in this phase
**Check these once:** Pages list → hover each page → **View**, and look at the address bar. If one differs (for example `events-rules` instead of `events`), use yours everywhere this file shows the address.

| Page | Address (after `https://org.osu.edu`) |
|---|---|
| Invitational (Overview) | `/osuscioly/new/invitational/` |
| Announcements | `/osuscioly/new/invitational/announcements/` |
| Past updates | `/osuscioly/new/invitational/past-updates/` |
| Event Day | `/osuscioly/new/invitational/event-day/` |
| Events & Rules | `/osuscioly/new/invitational/events/` |
| Past Tests & Results | `/osuscioly/new/invitational/past-tests/` |
| FAQ | `/osuscioly/new/invitational/faq/` |
| For School Treasurers | `/osuscioly/new/invitational/treasurers/` |
| Contact | `/osuscioly/new/contact/` |

**Typed `/new/` links break at launch**, when `/new` disappears from every address.
- In **Button** and **Blurb** link fields, try Divi's page picker first (see "Links to our own pages" under Block recipes).
- Links inside a Text module's text have to be typed. Phase 8 lists them, adds a `/new/*` safety redirect, and fixes them. (Menu items are real page items, so they need nothing.)

---

# Part A: shared pieces (build once)

## Step 1: update the Phase 5 CSS (5 min)
Phase 4 already pasted a first copy of `05-blocks.css`. It has changed since, so you replace it, and add `05-pages-invitational.css` after it.

1. **Where:** Admin → **Appearance → Custom CSS**.
2. Find the line `/* ----- wp-css/05-blocks.css START`. Select from it down to and including the line `/* ----- wp-css/05-blocks.css END ----- */`.
   - If your copy has no START/END lines (the first version didn't): select from the line `/* =====…` just above the words `05-blocks.css: shared inner-page blocks` down to the last `}` before the line `/* ===== NEW SITE CSS (so-) END ===== */`.
   - Don't select the NEW SITE CSS END marker itself.
3. In VS Code, open `wp-css/05-blocks.css` → **Ctrl+A**, **Ctrl+C**. Back in WordPress, **Ctrl+V** (this replaces the selection).
4. Click at the end of the `05-blocks.css END` line you just pasted and press **Enter** twice.
5. Paste `wp-css/05-pages-invitational.css` the same way (Ctrl+A, Ctrl+C in VS Code, then Ctrl+V).
6. Check the order from top to bottom:
   - the old site's lines → **START** marker
   - 02 → 03 → 04 → **05-blocks** → **05-pages-invitational**
   - **END** marker, last
   - (Later, phase-5b's `05-pages-about-involved.css` goes after 05-pages-invitational, and Phase 6's `06-posts.css` after that.)
7. Click **Save CSS**. Ignore red ✗ marks in the editor.
8. Check the test page and Home (logged in): they look as before.
9. Check an old page in an incognito window (`https://org.osu.edu/osuscioly/`): unchanged. 📸

**If something goes wrong:** delete the `05-pages-invitational.css` block (its START line to its END line), and Save CSS. Then send me a screenshot.

## Step 2: two small Text presets (10 min)
**Where:** the **test page** in the builder (Pages list → hover **Test - new site (delete later)** → **Edit With Divi**). Add a temporary section at the bottom for this; you'll delete it at the end.

**Make the preset** (top bar on **Desktop** first):
1. Select the module (hover → ⚙). The panel's top must say its type.
2. Preset selector at the top of the panel → **Add New Preset**. Never click the ★ or the ⚙ next to "Default".
3. **Content → Preset Settings → Preset name:** the name in the table's first column.
4. Set everything in the table below. A value like "(Phone: 18px)": hover the setting's name → responsive icon → type it in the **Phone** row.
5. **Save Preset**. Then fill in the module's content (text, links).

Repeat for each preset in the table.

| Preset | Module | Settings |
|---|---|---|
| **New - Section Intro** (the grey line under a section heading; also paragraphs next to a photo) | Text | Design → **Text**: Font variable **New - Body Font**; Weight **Regular** (400); Text Size `18px` (all devices); Text Color variable **New - Muted**; Line Height `1.6em`. Design → **Sizing**: Max Width `680px`. |
| **New - Group Title** (red caps heading over a group of questions) | Text | Design → **Heading Text** → the **H3** tab: Font **New - Body Font**; Weight **Bold** (700); Text Size `15px`; Letter Spacing `0.12em`; **Uppercase**; Text Color **New - Red**; Line Height `1.2em`. Design → **Spacing**: Margin Bottom `14px`. |

🛑 **New - Group Title**: if the Text module's Design tab has no **Heading Text** group with an **H3** tab, 📸 its list of Design groups and stop.

Small grey labels like "Official resources" use Phase 4's **New - Fact Label** preset, with Margin Bottom `16px` set on the module.

When done, delete the temporary section (hover its blue outline → 🗑). The presets stay. **Save**.

## Step 3: the banner photo as a variable (5 min)
1. **Where:** any page in the builder → far-left bar → **Variable Manager** (stacked cylinders) → **Images**.
2. Add a new Images variable the way you added variables in Phase 2:
   - Name: `New - Banner: Invitational`
   - Image: upload `prototype/assets/img/page-oval-path.jpg` (a stand-in until the real Invitational photo).
3. **Save Variables**.

🛑 If the Images category won't take an upload, skip this step. In Step 6 you'll pick the photo directly instead, and each page keeps its own copy.

## Step 4: the subtab menu (10 min)
Our pages are password-protected, which counts as published, so the menu editor lists them. The items are **real page items**: they follow the pages when they move at launch, and Divi marks the current page by itself.

1. **Where:** Admin → **Appearance → Menus** → **create a new menu**.
2. **Menu Name:** `Subtabs - Invitational`. Leave every **Display location** and **Auto add pages** unticked. **Create Menu**.
3. Left column → **Pages** box → **View All**. Add these 7 **one at a time**, in this order (tick one → **Add to Menu** → untick it → the next). Then open each item (▾) and set its **Navigation Label**:

   | Page (under Invitational) | Navigation Label |
   |---|---|
   | Invitational | `Overview` |
   | Announcements | `Announcements` |
   | Event Day | `Event Day` |
   | Events & Rules | `Events & Rules` |
   | Past Tests & Results | `Past Tests & Results` |
   | FAQ (the one under Invitational) | `FAQ` |
   | For School Treasurers | `For School Treasurers` |

   If a label starts with "Protected: ", remove that part. All 7 stay at the same level (no sub items).

4. Turn on the CSS Classes field: top right of the screen → **Screen Options** → tick **CSS Classes**.
5. Open the **Announcements** item (its ▾ arrow) → **CSS Classes (optional):** `so-sub-announcements`. On the Past updates page, this keeps "Announcements" highlighted, because Past updates isn't in the bar itself.
6. Check that the menu name box still says **Subtabs - Invitational**, then **Save Menu**.
7. 📸 The menu with its 7 items.

**If you add a subtab later:** add it here **and** in Main menu (new) (the header dropdown). That's all.

## Step 5: the Global subtab bar (15 min)
1. **Where:** Admin → **Divi → Divi Library** → **Add New**.
2. In the window:
   - **Layout Name:** `New - Subtab bar: Invitational`
   - **Layout Type:** **Section**
   - tick **Save as Global**
   - **Submit**
3. On the next screen click **Edit With The Divi Builder** (or **Use The Divi Builder**). You're now editing the Library item, not a page.
4. **Section** (hover → blue ⚙). **No preset.**
   - Content → **Background**: Color variable **New - White**.
   - Design → **Spacing**: Padding Top `0`, Bottom `0` (all devices).
   - Advanced → **Attributes** → `class` / **Module** / `so-subnav`.
   - Advanced → **Scroll Effects**:
     - **Sticky Position:** **Stick to Top**
     - **Top Offset:** `0px`
     - **Offset From Surrounding Sticky Elements:** **On** (so it stops under the sticky header instead of behind it)
     - leave the bottom-limit options as they are
5. **Row**: preset **New - Row**. One column.
6. In the column add a **Menu** module (search `Menu`; not Fullwidth Menu):
   - Content → **Menu**: **Subtabs - Invitational**.
   - Content → **Background**: none (transparent).
   - Design → **Layout**: style **Left Aligned**.
   - Leave the fonts alone: `05-blocks.css` styles the links (15.5px grey; the current page red with a red underline; one sideways-scrolling line on phones).
7. **Save** (top right), then **Exit**.

🛑📸 Screenshot Step 4's Scroll Effects group the first time. If the names differ, stop and send it.

**If the bar sits behind the header when sticky:** change **Top Offset** to `64px` (phone `60px`) and set **Offset From Surrounding Sticky Elements** to **Off**.

## Step 6: the Library layout "New - Subtab page" (25 min)
This is the starting point for every subtab page: the banner plus one empty content section.

1. **Where:** Admin → **Divi → Divi Library** → **Add New**:
   - **Layout Name:** `New - Subtab page`
   - **Layout Type:** **Layout**
   - **don't** tick Save as Global
   - **Submit**, then **Edit With The Divi Builder**
2. **Section 1: the banner.** Add a regular section with one row and one column.
   - **Section** settings (**no preset**):
     - Content → **Background** → Color variable **New - Second** (it shows while the photo loads).
     - Then the **Image** tab: choose the variable **New - Banner: Invitational** with the Dynamic Content icon. (If Step 3 was skipped, upload `page-oval-path.jpg` instead.) **Size** Cover, **Position** Center.
     - Design → **Spacing**: Padding Top `128px`, Bottom `56px`; phone Top `96px`, Bottom `44px`.
     - Advanced → **Attributes** → `class` / **Module** / `so-page-hero`. (05-blocks.css adds the charcoal fade over the photo.)
   - **Row**: preset **New - Row**. Column: **Vertical Gap** `0`.
   - Module 1: **Breadcrumbs** (search `Breadcrumbs`).
     - Content: Home link text `Home`; separator `/`.
     - Advanced → Attributes → `class` = `so-crumbs`. The CSS sets its size and color.
     - 🛑📸 The first time, screenshot its Content tab. It should show "Home / … " in the builder (it fills in from the page it ends up on).
   - Module 2: **Heading**, preset **New - H1** (it's already 60 / 48 / 40px), text `Page title`.
     - Design → **Heading Text**: Text Color variable **New - White**.
     - Design → **Spacing**: Margin Bottom `12px`.
   - Module 3: **Text**, preset **New - Lead**, text `One sentence about this page.`
     - Design → **Text**: Text Size `19px` on all devices; Text Color `rgba(255,255,255,0.9)` (type it in the color field's text box).
     - Design → **Sizing**: Max Width `620px`.
     - These module settings override the preset's grey on this one module, which is what we want.
3. **Section 2: an empty content section.** Add a regular section below.
   - Section preset **New - Section**; row preset **New - Row**.
   - In it, one **Text** module (no preset) with class `so-todo` and the text: `Build this page's content here, then delete this note.`
4. **Save**, **Exit**.

The subtab bar is **not** in this layout, because each tab has its own. The recipe adds it right after loading the layout.

## Step 7: the Library section "New - CTA band" (15 min)
1. **Where:** Divi Library → **Add New**:
   - **Name:** `New - CTA band`
   - **Type:** **Section**
   - **not** Global
   - **Submit**, then **Edit With The Divi Builder**
2. **Section**:
   - preset **New - Section Dark**
   - Design → Spacing: Padding Top/Bottom `64px`; phone `48px` (this overrides the preset's 84px on this section only)
   - Attributes → `class` / **Module** / `so-cta-band`
3. **Row**: preset **New - Row**, column structure **2/3 + 1/3**. Row → Design → **Layout**: Layout Style **Flex**, **Align Items** **Center**, Horizontal Gap `32px`.
4. **Left column** (Vertical Gap `0`):
   - **Heading**, preset **New - H2**, text `Closing heading`. Design → Heading Text → Text Size `34px`, tablet `30px`, phone `26px`. Don't change its color: 02-base.css makes text white in dark sections.
   - **Text**, preset **New - Body Text**: `One line under the heading.`
5. **Right column**: a **button pair**, exactly as on Home:
   - column class `so-btn-duo so-btn-duo--dark`
   - two **Button** modules, both preset **New - Button On Dark**, texts `Button 1` / `Button 2`
   - nothing else in the column
   - The CSS right-aligns them on desktop, left-aligns them when the band stacks on tablets, and makes them full width on phones.
6. **Save**, **Exit**.

✅ **Checkpoint A:**
- Divi Library lists `New - Subtab bar: Invitational` (Global), `New - Subtab page` (Layout) and `New - CTA band` (Section).
- Appearance → Menus has `Subtabs - Invitational` with no location ticked.

---

## Recipe: build a subtab page
Use this for every subtab page. The per-page sections later only say what goes into the content.

**1. Open the page.**
**Where:** Pages list. Check the page is **Password protected** and has the right parent (Phase 3 did this). Hover it → **Edit With Divi**.
- If the builder opens a start screen (choices like *Build From Scratch* / *Choose a Layout*), choose **Build From Scratch** (or close the window).

**2. Load the layout.**
1. Top-left of the builder → the **Add Layout** icon (a grid/layout icon; hover the icons to find "Add Layout" or "Load From Library").
2. Choose **Saved Layout** (the tab may be called *Your Saved Layouts*) → click **New - Subtab page** → **Use This Layout**.
3. If a **Replace Existing Content** box shows, leave it ticked (the page is empty anyway).

🛑📸 The first time, screenshot the Add Layout window before clicking anything.

**3. Add the subtab bar.**
1. Hover the banner section. A blue **+** appears on its bottom edge (Add Section). Click it.
2. Choose the **Add From Library** tab → click **New - Subtab bar: Invitational** (or the About / Get Involved one) → **Use This Section**.
3. It appears between the banner and the content, marked as Global (Divi shows global items with a different, usually green, outline or a globe badge).
4. **Don't change it here.** Editing it on any page changes it on every page. To restyle it, edit it in the Divi Library.

**4. Fill the banner.**
- **Heading**: the page's banner title (the prototype's `<h1>`).
- **Text**: the banner's one line.
- The **Breadcrumbs** fill themselves in:
  - until launch they read *Home / New site / Invitational / Event Day*; after launch, *Home / Invitational / Event Day*
  - "Home" links to the site's current front page (the old home) until launch
- Different tab? Change the section's background image to that tab's banner variable.

**5. Build the content.**
- Delete the `so-todo` note in the empty section.
- Work down the prototype page: one prototype `<section>` = one Divi **section**. For each, use the matching block recipe below.
- **New section:** hover the last section → blue **+** at its bottom edge → regular section, 1 column. Then set:
  - preset **New - Section** (white), **New - Section Surface** (grey) or **New - Section Dark**
  - row preset **New - Row**
  - The presets bring their own classes (`so-section`, `so-section-surface`, `so-section-dark`). Two white sections in a row share one gap automatically.
- **Adding our class to a section that has a preset** (e.g. `so-ed-sec` on Event Day): add it as usual with Attributes → `class`.
  - 🛑 The first time, check the page source (View page → Ctrl+U → Ctrl+F `so-ed-sec`). The section must have **both** classes: the preset's (`so-section` or `so-section-surface`) and ours. If the preset's class is gone, tell me.
- **Jump targets:** when a prototype section has an `id` (e.g. `id="schedule"`), give the Divi section Advanced → Attributes → Attribute Name `id`, Value `schedule`. Links like `#schedule` then scroll to it.
- **Fade-in (optional):** the prototype fades cards in as you scroll. In Divi: module → Design → **Animation** → **Fade**, Direction **Up**, Duration `800ms`, Delay `0`, `100`, `200`, `300ms` for items in a row. Skip it if you're short on time; it's cosmetic.

**6. Add the closing band (if the prototype page has one).**
1. Hover the last content section → blue **+** → **Add From Library** → **New - CTA band** → **Use This Section**.
2. Change its heading, line, both button texts and both button links.
3. It's not Global, so this only changes this page.

**7. Save and check.**
1. **Save**. Then **Exit**, to see the real page.
2. In another tab, the Pages list must still say **— Password protected** next to the page.
3. 📸 **Desktop**: the whole page (zoom the browser out to 50% to fit it in one or two shots), next to the prototype file.
4. 📸 **Phone**: on your phone, logged in, or in Chrome: **F12** → the phone/tablet icon → **iPhone 12 Pro** (390px wide). Compare with the prototype at the same width.
5. Check the subtab bar: this page's name is red and underlined; on the phone the bar scrolls sideways.
6. Yellow tags and dashed officer notes show to you, because you're logged in. Visitors only get the password box. Anyone who enters the password, including officers reviewing, is logged out, so they **don't** see the yellow notes. That's why Phase 8 checks every placeholder while logged in.

---

## Block recipes
Each block below says which Divi modules to use, which preset or class to give them, and what the content looks like. Who styles what:
- `05-blocks.css`: the block classes below
- the CSS in `04-home.css`: a few shared ones (`so-btn-duo`, `so-text-link`, the `so-split` grid, the `so-section-head--row` layout, the Number Counter suffixes)
- `02-base.css`: the classes the presets add themselves (`so-section`, `so-section-surface`, `so-section-dark`, `so-eyebrow`, `so-card`, `so-faq`)

**Presets vs. classes (important).** Divi prints a Text preset's colors with `!important`, so our CSS can't recolor the paragraphs inside a Text module that has one. So:
- A **Text module that carries one of our block or page classes** (`so-kv`, `so-callout`, `so-doc-list`, `so-ed-note`, …) gets **no preset**: leave its preset selector on Default and don't change any of its Design settings. Our CSS styles it completely.
- A plain paragraph uses a preset (**New - Body Text**, **New - Lead**, **New - Section Intro**) and no class.
- Exceptions are spelled out in the recipe (e.g. the Checklist).

**Typing HTML into a Text module.** Some blocks give you HTML to paste.
1. Text module → Content → **Text** → switch the editor to its **Text** tab (not **Visual**).
2. Paste. Switch back to Visual only to look.
3. Keep each list item on one line, and don't leave empty lines inside a list.

🛑 The first time, 📸 the editor with its two tabs. If there's no Text tab, look for a **</>** or **HTML** button.

**Grid containers.** Key facts, cards, steps and numbers are laid out by our CSS as a grid of N columns, with a tablet (980px) and a phone (767px) version. The **container** gets the class:
- usually the **column** (a row with one column, holding only those modules), or
- a **Group** module (search `Group`), when the column also holds other things, like a heading above. Put the modules inside the Group.

Don't set Divi's own Layout options on a container that has one of these classes.

### Section heading (so-section-head)
The eyebrow + H2 + grey line at the top of most sections (prototype `.section-head`). Same as on Home (Phase 4).
- Its own **row**: preset **New - Row** + class `so-section-head`. Its column: Design → Layout → **Vertical Gap** `0`. The CSS leaves exactly 48px below the last line and keeps it 680px wide.
- Modules: **Text** preset **New - Eyebrow** (e.g. `Registration`) → **Heading** preset **New - H2** → **Text** preset **New - Section Intro**.
- **With buttons or a link on the right** (prototype `.section-head--row`):
  - the row gets `so-section-head so-section-head--row` and **two columns**
  - left column: eyebrow + H2
  - right column: a button pair (`so-btn-duo so-btn-duo--light`) or a text link (`so-text-link`)
  - the CSS in 04-home.css lines them up at the bottom right, and wraps them below on phones

### Two columns (so-cols-2)
Prototype `.cols-2`: two equal columns, 56px apart, stacking on tablets.
- A **row** (preset New - Row) with structure **1/2 + 1/2**. Row → Design → **Layout**: Layout Style **Flex**, Horizontal Gap `56px`, Align Items **Start**. Each column: Vertical Gap `0` if its modules should sit tight.
- Check the tablet preview (top bar, tablet icon). The columns must stack. If they don't, select each column → Design → Sizing → tablet icon → Width `100%`. 🛑📸 the first time.
- No class needed.

### Long text (so-prose)
- **Text** module, **no preset**, class `so-prose`. Write normally (paragraphs, H3, bullet lists). The CSS sets it 720px wide, grey 18px text, and list spacing.

### Lead paragraph (so-lead)
- **Text** module, preset **New - Lead** (20px grey, 18px on phones). No class.

### Key facts (so-kv)
Prototype `.kv`: label/value pairs in a ruled grid.
- Container (column or Group), class `so-kv` (3 across), `so-kv so-kv--2` (2 across) or `so-kv so-kv--4` (4 across; 2 on tablets). All become 1 across on phones.
- **One Text module per fact, no preset.** Type three short paragraphs:
  1. the label (`Date`): the CSS makes it small grey caps
  2. the value (`Saturday, January 23, 2027`): bold
  3. optional note (`Our 6th annual invitational, held in person`): small grey
- To add a fact: duplicate a fact's Text module (⧉) and change the text.
- Home's invitational card uses separate label/value modules with the New - Fact Label / Value presets instead. Both look the same; inner pages use one module per fact because they have many more facts.

### Cards (so-cards, so-card)
Prototype `.cards` / `.card`.
- Container class `so-cards` (3 across), `so-cards so-cards--2`, or `so-cards so-cards--4` (4 across). Tablets: 2 across, phones: 1.
- **One Blurb module per card**, preset **New - Card**. The preset gives the border, padding, fonts and the icon disc.
  - **Title**: the card heading.
  - **Body**: paragraphs. A link line at the end: type the link text plus ` →`, e.g. `Directions →`, and link it.
  - **Icon (optional):** Content → **Image & Icon** → Use Icon **On**, pick an icon. The preset colors it.
- **Small red label above the title** (prototype `.card__kicker`): give the Blurb class `so-card--kicker` and type the label as the **first line of the body**. The CSS moves it above the title.
- **Whole card is a link:** Blurb → Content → **Link** → Module Link URL. Add class `so-card--link`: the card lifts on hover, and the body's last line (e.g. `View events →`, typed as plain text) turns red.
- Several classes go in one Attribute Value, separated by spaces: `so-card--kicker so-card--link`.

### Numbered steps (so-steps)
Prototype `.steps`: red numbered circles with a line between them.
- Container class `so-steps so-steps--4` (4 across; tablets 2; phones 1), or `so-steps` (3) / `so-steps so-steps--2`.
- **One Text module per step, no preset.** Content: a **Heading 3** line, then a paragraph, then an optional link line (`Open the form →`). The numbers come from the CSS, in order. Reordering the modules renumbers them.

### FAQ (so-faq)
Prototype `.faq` / `.faq-group`. Built like the sample FAQ on the test page (Phase 2): Toggle modules (not Accordion) with preset **New - FAQ**.
- The **column** holding the questions: Design → Layout → **Vertical Gap** `0`, so the toggles touch.
- **One Toggle per question**, preset **New - FAQ** (it adds class `so-faq` itself):
  - **Title**: the question
  - **Body**: the answer (Text tab for links)
  - State: **Close**
- **Several groups in one column** (the Coach FAQ): put a group heading before each group's toggles, in the same column. Heading = **Text** module, preset **New - Group Title**, its text set as **Heading 3** (e.g. `Registration & payment`).
- 02-base.css draws the dark rule above each group's first toggle; 05-blocks.css adds 56px before the next group's heading.
- Don't put the toggles inside a Group, and don't add `so-faq` by hand. Don't use the Accordion module: it always keeps one item open.

### Notice box (so-callout)
Prototype `.callout`: a grey box with a red left edge.
- **Text** module, **no preset**, class `so-callout`. For the charcoal edge (prototype `.callout--info`): `so-callout so-callout--info`.
- Content: the **first paragraph is the bold title** (just type it as a normal line), then the body.
- In a grey section (New - Section Surface) it turns white automatically.

### Files and links (so-doc-list)
Prototype `.doc-list`: a ruled list of rows, each with an icon, a name, a grey note and a right-hand label.
- **Text** module, **no preset**, class `so-doc-list`. The icon is a document. For links to other websites use `so-doc-list so-doc-list--links` (arrow icon); for places, `so-doc-list so-doc-list--places` (map pin).
- Content (Text tab), one line per row:
  ```html
  <ul>
  <li><a href="https://store.soinc.org" target="_blank" rel="noopener"><strong>2027 Rules Manual</strong> <small>Free online from the Science Olympiad Store</small> <em>store.soinc.org</em></a></li>
  </ul>
  ```
  `<strong>` = name, `<small>` = grey note (optional), `<em>` = right-hand label (optional).
- **Files:**
  1. Upload them in Admin → **Media → Add New**.
  2. Open the file → **Copy URL to clipboard**, and use that as the `href`.
  3. Anything in the Media Library is public by its address, so **never upload the W-9** or anything private.

### Schedule (so-schedule)
Prototype `.schedule`: time on the left, title and details on the right.
- **Text** module, **no preset**, class `so-schedule`. Content (Text tab), one line per row:
  ```html
  <ol>
  <li><span>September</span><span><strong>First general meeting</strong> Learn about the club and pick your roles.</span></li>
  </ol>
  ```
  First `<span>` = the time (red), second `<span>` = **title** + optional details (grey). On phones the time sits above.

### Table (so-table)
Prototype `.table-wrap` + `.table`.
- **Text** module, **no preset**, class `so-table`, containing a normal `<table>` (Text tab). Header cells `<th>` get the grey caps style. The module itself is the rounded frame, and it scrolls sideways on narrow screens.
- **TablePress** is available but not needed. Our tables are short and officers can edit them as text.

### Closing band (so-cta-band)
Prototype `.cta-band`.
- Insert the Library section **New - CTA band** (recipe step 6), then edit its texts and links.
- Its look comes from the preset **New - Section Dark** (white text via 02-base.css) + class `so-cta-band`. On phones the two buttons go full width (04-home.css).

### Gray band (so-section-surface)
Prototype `.section--surface`.
- Section preset **New - Section Surface**. The preset adds the class `so-section-surface` itself, so there's nothing else to set.
- Two white sections in a row share one gap automatically (02-base.css).

### Officer notes and placeholders (so-todo, so-placeholder-note)
Prototype `.todo` and `.placeholder-note`.
- **Officer note** (`.todo`, the dashed box "Officers to supply: …"): a **Text** module, **no preset**, class `so-todo`.
  - It shows a dashed box labeled "OFFICER NOTE · hidden from visitors" **only to logged-in users**. Visitors never see it, not even after launch.
  - Delete it once the officers have done what it says.
- **Placeholder tag** (`.placeholder-note`, the small yellow "Placeholder" label): inside any text (Text tab), wrap it like this: `<span class="so-placeholder-note">Placeholder: confirm the date</span>`. Also shown only to logged-in users.
- **The rule:** a placeholder fact is always either in **[square brackets]** (`[TBA]`, `[Garage name TBA]`) or followed by a yellow tag. Before launch, every `[` … `]` and every yellow tag gets resolved (Phase 8 checklist).

### Checklist (so-checklist)
Prototype `.checklist`: red round ticks. Same as on Home.
- **Text** module, preset **New - Body Text**, class `so-checklist`. Type a normal **bulleted list**. The CSS swaps the bullets for ticks.
- Use **no preset** instead when the recipe styles the list text itself: the Event Day "What to bring" boxes, Events "How we apply the rules", and the Past Tests usage box.

### Numbers (so-stats)
Prototype `.stats` / `.stat` on a light background (About → Impact). The dark version is on Home.
- Container class `so-stats`: 4 across, 2 on tablets and phones, with dividers.
- **One Number Counter per number**, preset **New - Stat**, exactly as on Home (Phase 4): Percent Sign **off**, and class `so-stat--plus` for a "+" after the number (`so-stat--th` for "th").

### Image + text (so-split)
Prototype `.split` + `.framed`: a photo with a red offset frame next to text. Same as Home's "Who we are".
- **Row**: preset New - Row + class `so-split`, two columns. 04-home.css sets the 80px gap, centers them and stacks them on tablets, so don't set Layout options.
- Left column: **Image** module, class `so-framed` (the CSS draws the frame and crops to 4:3.2). Fill in its **Alt Text**, unless it's purely decorative.
- Right column (Vertical Gap `0`): eyebrow, H2, paragraphs with preset **New - Section Intro** (18px grey), and a checklist/button as needed.

### Text link and button pair
- **Text link** (prototype `.text-link`, "See past tests →" on its own line): a **Text** module, preset **New - Body Text**, class `so-text-link`, containing just the link.
  - **Don't type an arrow**: 04-home.css adds it.
  - For a "← back" link use `so-text-link so-an-back`.
- **Button pair** (prototype `.btn-duo`), as on Home:
  - a column holding **exactly two** Buttons, with class `so-btn-duo so-btn-duo--light` (white or grey background; both Buttons preset **New - Button Outline**) or `so-btn-duo so-btn-duo--dark` (dark background; both **New - Button On Dark**)
  - the first button is the filled one
  - if the column holds other modules too, put the two Buttons in a **Group** and give the Group the classes. 🛑 The first time, check that the hover swap works in a Group.
- **A single button**: a Button module with preset **New - Button Red** or **New - Button Outline**, as the recipe says.
- **Register buttons:** Button → Content → **Link** → Button Link URL → the Dynamic Content icon → **New - Registration Form**; Link Target **In The New Tab**.
- **Email buttons:** same, with **New - Email**. If the button needs a subject line (the Treasurers W-9 button), type the whole `mailto:` address instead.
- **Links to our own pages** (Button, Blurb Module Link):
  1. First try the field's Dynamic Content icon. If it offers a page link where you choose a page (something like *Post/Page Link* or *Link to page*), use it: it follows the page when its address changes at launch. 🛑📸 the first time.
  2. Otherwise type the address from the table at the top.
  3. Links inside a Text module's text are always typed.

  Phase 8 catches every typed `/new/` link (a search, a `/new/*` safety redirect, then a fix-up pass).

---

# Part C: the Invitational pages

Build them in this order. Overview first, because it uses the most blocks: if a block looks wrong there, we fix the CSS once before the other pages.

**Common to all eight:** follow the **Recipe** above with subtab bar **New - Subtab bar: Invitational** and banner photo **New - Banner: Invitational**. "Eyebrow / H2 / Intro" means the Section heading recipe. Text marked **(Text tab)** is HTML to paste. Everything else is typed normally; copy it from the prototype page in your browser if that's quicker.

**Remember:** a Text module that gets one of our `so-…` classes has **no preset** (see "Presets vs. classes"), unless the table names a preset for it.

## Step 8: Invitational (Overview)
**Page:** Invitational. **Prototype:** `invitational.html`, `assets/pages/invitational.css`.
**Banner:** H1 `The 2027 Ohio State Invitational`; line `The date, venue, cost, and how to register your team.` (Crumbs on this page read *Home / … / Invitational*.)

| # | Section (preset / class) | Rows and modules | Block recipe | Content |
|---|---|---|---|---|
| 1 | **At a glance**: New - Section | Row A, class `so-section-head so-section-head--row`, two columns: eyebrow + H2 / button pair (right column class `so-btn-duo so-btn-duo--light`, two Buttons preset **New - Button Outline**, nothing else in it). Row B: one column, class `so-kv so-kv--4`, **8 Text modules** | Section heading (with buttons), Key facts | Eyebrow `At a glance`; H2 `The tournament in brief`. Buttons: `Register your team` (New - Registration Form, new tab) and `How registration works` (link `#ov-register`). Facts below. |
| 2 | **How registration works**: New - Section Surface; id `ov-register` | Row A `so-section-head`. Row B: column `so-steps so-steps--4`, **4 Text modules**. Row C: Text `so-callout so-callout--info so-ov-callout` | Section heading, Steps, Notice box | Eyebrow `Registration`; H2 `How registration works`; intro `Four steps from the form to tournament day. After the form, it all happens by email.` Steps and callout below. |
| 3 | **What your team gets**: New - Section | Row `so-split` 1/2 + 1/2: **Image** `so-framed` / eyebrow, H2, Text (New - Section Intro), Text `so-checklist` (New - Body Text), Button | Image + text, Checklist | Image: `prototype/assets/img/photo-university-hall.jpg` (stand-in), Alt `University Hall on Ohio State's campus`. Eyebrow `What your team gets`; H2 `A full tournament, written by former competitors`; text `Our tests are written and reviewed by OSU students, many of whom competed in Science Olympiad in high school.`; checklist: the 5 bullets from the prototype; Button preset **New - Button Outline**, `See past tests`, link Past Tests & Results (the preset adds the arrow). |
| 4 | **Plan ahead**: New - Section Surface | Row A `so-section-head`. Row B: column `so-cards so-ov-links`, **6 Blurbs** (class `so-card--kicker so-card--link`) | Section heading, Cards | Eyebrow `Plan ahead`; H2 `Everything else coaches need`; intro `From deciding to register to the morning of the tournament.` Cards below. |
| 5 | **Closing band**: New - CTA band | (Library section) | Closing band | H2 `Bring your team to Ohio State`; line `Registration is open: $110 per team, up to two teams per school.`; buttons `Register your team` (New - Registration Form) and `Email a question` (New - Email). |

**Facts (Section 1): one Text module each, 3 lines (label / value / note):**

| Label | Value | Note (3rd line; Text tab where it has HTML) |
|---|---|---|
| Date | Saturday, January 23, 2027 | Our 6th annual invitational, held in person |
| Location | Ohio State's Columbus campus | `Building to be announced. Recent tournaments were held in Baker Systems Engineering. <span class="so-placeholder-note">Confirm 2027 venue</span>` |
| Division | Division C | High school teams of up to 15 students |
| Events | 23 events | `This season's national events. <a href="/osuscioly/new/invitational/events/">See Events &amp; Rules</a>` |
| Entry fee | $110 per team | `Paying through a school office? <a href="/osuscioly/new/invitational/treasurers/">For School Treasurers</a>` |
| Teams per school | Up to 2 | So that more schools have a place |
| Registration closes | [TBA] | `Or sooner, if every spot is filled <span class="so-placeholder-note">Placeholder</span>` |
| Tournament size | [TBA] teams | `36 teams competed in 2023 <span class="so-placeholder-note">Placeholder</span>` |

**Steps (Section 2): one Text module each (Text tab):**
```html
<h3>Submit the form</h3><p>Fill out our registration form with your school, the coach's contact details, and how many teams you are bringing (up to two).</p><p><a href="https://forms.gle/yP8EdqAqbEzgXrN56" target="_blank" rel="noopener">Open the form →</a></p>
```
```html
<h3>Pay the entry fee</h3><p>The fee is $110 per team. We email payment instructions once your form is in. <span class="so-placeholder-note">Confirm how payment works</span></p><p><a href="/osuscioly/new/invitational/treasurers/">Payment details →</a></p>
```
```html
<h3>Get your confirmation</h3><p>We confirm your place by email and send your team numbers, usually within [TBA] days. <span class="so-placeholder-note">Placeholder timing</span></p>
```
```html
<h3>Prepare for the day</h3><p>In the weeks before, we send the schedule and homerooms, and you sign up for build event time slots.</p><p><a href="/osuscioly/new/invitational/event-day/">Event Day details →</a></p>
```
**Callout (Section 2, Text tab):**
```html
<p>Does your school need a W-9 or an invoice?</p><p>Many districts do before they can pay. Our W-9 is available on request: email <a href="mailto:osuscienceolympiad@gmail.com">osuscienceolympiad@gmail.com</a>, or see <a href="/osuscioly/new/invitational/treasurers/">For School Treasurers</a> for payment details.</p>
```
Row C gets the 56px gap from the CSS (`so-ov-callout`), so leave its spacing alone.

**Cards (Section 4): Blurb title / body (first line = kicker) / Module Link URL. No icons:**

| Title | Body (line 1 = kicker; last line = link text) | Module Link URL |
|---|---|---|
| Events & Rules | Before you register / This season's event list, and any changes we make to the national rules. / View events → | `/osuscioly/new/invitational/events/` |
| FAQ | Before you register / Answers to common questions from coaches about teams, rosters, fees, and the day itself. / Read the FAQ → | `/osuscioly/new/invitational/faq/` |
| For School Treasurers | For your school office / How to pay the entry fee, and how to request an invoice or our W-9. / Payment information → | `/osuscioly/new/invitational/treasurers/` |
| Announcements | Once you're registered / Updates for registered teams, posted in the weeks leading up to the tournament. / See announcements → | `/osuscioly/new/invitational/announcements/` |
| Event Day | Tournament day / The schedule, campus map, parking, impound, and where to find food. / Plan the day → | `/osuscioly/new/invitational/event-day/` |
| Past Tests & Results | Practice / Our previous exams and answer keys, free to use, plus past results. / Browse past tests → | `/osuscioly/new/invitational/past-tests/` |

Each "/" is a new paragraph. The last line ("View events →") is plain text, not a link, because the whole card is already the link. On `so-card--link` cards the CSS colors the last line red.

**Page-only CSS:** `so-ov-callout`, `so-ov-links` (tighter card padding on phones). The facts, step and callout Text modules have **no preset**.

📸🛑 **After Overview, before the next page:** send desktop + phone screenshots, and the page's source: View the page → **Ctrl+U** → Ctrl+A, Ctrl+C → save as `wp-notes/phase5-overview-source.html`. I'll check Divi's real markup for the Breadcrumbs, Blurb, Group, Toggle and Menu modules against the CSS, and that sections with a preset kept the preset's class next to ours, and send fixes before you build the rest.

## Step 9: Announcements (page shell only)
**Page:** Announcements. **Prototype:** `invitational-announcements.html`.
**Banner:** H1 `Announcements`; line `Updates for registered teams, newest first.`

| # | Section | Rows and modules | Content |
|---|---|---|---|
| 1 | New - Section | Row, **2/3 + 1/3**, Row → Layout: Flex, Horizontal Gap `72px`. **Left column:** Text (New - Eyebrow) · Heading (New - H2) · Text (New - Section Intro) · Text `so-text-link` (New - Body Text) · Text `so-todo`. **Right column:** Text `so-todo` | Eyebrow `2027 season`; H2 `Latest updates`; text `When two updates disagree, the newer one applies.`; link text `See past updates` linked to Past updates (no arrow typed: the class adds it). Left `so-todo`: `PHASE 6: the pinned notice, the Blog module (2027 season), the "no announcements yet" text and the end-of-list note go here.` Right `so-todo`: `PHASE 6: the two sidebar boxes ("How updates reach you", "Before tournament day") go here.` |

- No closing band (the prototype has none).
- Known difference: in the prototype, "See past updates →" sits to the right of the heading; here it's under the intro line. Phase 6 may move it when it builds the list.
- The year in `2027 season` is typed. It's in the yearly-update table at the end.

## Step 10: Past updates (page shell only)
**Page:** Past updates. **Prototype:** `invitational-past-updates.html`.
**Banner:** H1 `Past updates`; line `Announcements from previous invitationals, kept for reference.`
**Extra:** banner **section** → Attributes → class becomes `so-page-hero so-hl-announcements`. This makes the subtab bar highlight **Announcements** on this page.

| # | Section | Rows and modules | Content |
|---|---|---|---|
| 1 | New - Section | **Row A**, 2/3 + 1/3, Flex, Align Items **End**, Horizontal Gap `48px`. Left: Text `so-text-link so-an-back` (New - Body Text) + Text (New - Lead). Right: Text `so-an-jump`. **Row B**: Text `so-todo` | Link text `This season's announcements`, linked to Announcements (the CSS adds a ← arrow). Lead: `Times, rooms and policies below applied to that year's tournament only. For the 2027 Invitational, see this season's announcements.` Jump links (Text tab): `<p><a href="#season-2026">2026 season</a> <a href="#season-2025">2025 season</a> <a href="#season-2024">2024 season</a></p>`. Row B `so-todo`: `PHASE 6: one block per season (2026, 2025, 2024), each a Blog module for that season's category, plus the closing "This season's announcements" box.` |

- Row A → Design → Spacing → Padding Bottom `36px`.
- The jump links only work once Phase 6 gives each season block its id (`season-2026`…).

## Step 11: Event Day
**Page:** Event Day. **Prototype:** `invitational-event-day.html`, `assets/pages/invitational-event-day.css`.
**Banner:** H1 `Event Day`; line `The schedule, parking, check-in and contacts you need on tournament day, in one place.`

**Every content section on this page** gets class `so-ed-sec`, on top of its preset. The CSS makes them tighter than other pages (80px top/bottom, 56px on phones) and gives anchors room under the sticky bars. Leave the sections' own Spacing at the preset values. Every heading row is a Section heading (`so-section-head`).

**Every H2 on this page** (the Heading modules, preset New - H2): Design → Heading Text → Text Size `38px`, tablet `30px`, phone `28px` (the prototype's smaller Event Day headings).

| # | Section (id) | Rows and modules | Content source |
|---|---|---|---|
| 1 | Quick facts. New - Section, class `so-ed-sec so-ed-sec--top` | Row: one column holding **Text** `so-ed-stamp` · **Group** `so-kv so-kv--4 so-ed-facts` (4 Text modules) · **Text** `so-ed-jump` · **Text** `so-todo` | Below |
| 2 | Schedule (`schedule`). Surface | Row A head. Row B: **3/5 + 2/5**, Flex, gap `48px`, Align **Start**. Left: Text `so-schedule so-ed-timeline`. Right column class `so-ed-aside`, Layout Flex, direction **Column**, Vertical Gap `18px`: Text `so-callout`, Text `so-callout so-callout--info`, Text `so-ed-note` | Eyebrow `Schedule`; H2 `The day at a glance`; intro `Six 60-minute event blocks with a lunch break in the middle. Your team's exact time in each event depends on its team number.` |
| 3 | Getting there (`getting-there`). White | Row A head. Row B: 1/2 + 1/2, Flex, gap `56px`, Align **Stretch**. Left: **Code** `so-ed-map`. Right column class `so-ed-ways`: **3 Blurbs** class `so-ed-way`. Row C: Text (New - Group Title, H3) `so-ed-subhead` · Text `so-doc-list so-doc-list--places so-ed-places` · Text `so-ed-note` | Eyebrow `Getting there`; H2 `Parking and the campus map`; intro `Events are spread across several buildings on central and north campus. Allow 10 to 15 minutes to walk between them.` + `<span class="so-placeholder-note">Placeholder estimate</span>` (Text tab) |
| 4 | Check-in (`check-in`). Surface | Row A head. Row B: column `so-steps so-steps--4`, 4 Text modules | Eyebrow `Arrival`; H2 `Check-in and homerooms`; intro `Each team gets a homeroom for the day: a classroom to keep bags, meet between events and eat lunch.` Steps: the prototype's 4 (`<h3>` + `<p>`), keeping its two placeholder tags. |
| 5 | Impound (`impound`). White | Row, 1/2 + 1/2, Flex, gap `72px` (tablet `40px`), Align **Center**. Left (Vertical Gap `0`): eyebrow · Heading H2 · Text (New - Section Intro, 2 paragraphs) · Button (New - Button Outline). Right: column class `so-kv so-kv--2`, 4 Text modules | Eyebrow `Build events`; H2 `Impound`; the 2 paragraphs from the prototype; button `This season's events and rules`, link Events & Rules. Facts: When / Where / Self-scheduling deadline / Late devices, with the prototype's notes and tags. |
| 6 | Food (`food`). Surface | Row A head. Row B: column `so-cards so-ed-cards`, 3 Blurbs (class `so-card--kicker`, with icons). Row C: Text `so-callout so-callout--info so-ed-after` | Eyebrow `Food`; H2 `Lunch and snacks`; intro `We don't provide lunch. Bring your own, or buy it on campus or nearby.` Cards: kicker / title / text / link from the prototype (icons: fork-and-knife, map marker, map marker). Callout: `Check weekend hours` + the prototype's text and tag. |
| 7 | What to bring (`bring`). White | Row A head. Row B: 1/2 + 1/2, Flex, gap `24px`: each column one Text `so-ed-list so-checklist` | Eyebrow `Checklist`; H2 `What to bring`; intro from the prototype. Each box: a Heading 3 (`Students` / `Coaches`), then the bulleted list from the prototype (keep the `[Any forms we require at check-in]` placeholder + tag). |
| 8 | Rules of the day (`rules`). Surface | Row A head. Row B: column `so-cards so-ed-cards so-ed-rules`, 6 Blurbs with icons, no kicker | Eyebrow `On campus`; H2 `Rules of the day`; intro `A few ground rules so the day runs on time and everyone stays safe.` Cards: Supervision (shield), Chaperones and parents (people), Phones (mobile), Wifi (wifi), Rooms and buildings (building/door), Emergencies (warning triangle), with the prototype's text and tags. |
| 9 | Awards (`awards`). White | Row `so-split so-ed-awards`. Left: Image `so-framed`. Right: eyebrow · H2 · Text (New - Section Intro) · Group `so-kv so-kv--2 so-ed-awards-kv` (2 Text) · Text `so-ed-muted` | Image `prototype/assets/img/photo-rpac.jpg` (stand-in), plus a `so-todo` under it: `Replace with a photo of the awards ceremony.` Eyebrow `Closing`; H2 `Awards ceremony`; 2 paragraphs from the prototype; facts Time `7:00 – 8:00 PM` (note: `<span class="so-placeholder-note">2025 time</span>`) and Place `McPherson 1000` / `Zoom link sent to coaches`; last line `Scores and tests are posted after the tournament on <a href="/osuscioly/new/invitational/past-tests/">Past Tests &amp; Results</a>.` |
| 10 | Who to contact (`contact`). **New - Section Dark**, class `so-ed-sec so-ed-contact` | Row A head, as usual (02-base.css turns it white in a dark section). Row B: column `so-ed-contact-grid`, 3 Blurbs | Eyebrow `On the day`; H2 `Who to contact`; intro `During the tournament, call or text. Email is checked less often on the day.` Tiles below. |

No closing band on this page.

**Section 1 content (Text tab):**
- `so-ed-stamp`:
  ```html
  <p>Last updated <strong>[date TBA]</strong>. Changes during the week are also posted under <a href="/osuscioly/new/invitational/announcements/">Announcements</a>.</p>
  ```
- Facts (`so-ed-facts`), label / value / note:
  - `Date` / `Saturday, January 23, 2027`
  - `First arrival` / `7:30 AM` / `Impound opens for build events <span class="so-placeholder-note">2025 time</span>`
  - `Check-in & HQ` / `Baker Systems 144` / `Baker Systems Engineering <span class="so-placeholder-note">2025 room</span>`
  - `Awards` / `7:00 PM` / `McPherson 1000, and on Zoom <span class="so-placeholder-note">2025 time</span>`
- `so-ed-jump`:
  ```html
  <p><span>Jump to</span> <a href="#schedule">Schedule</a> <a href="#getting-there">Parking &amp; map</a> <a href="#check-in">Check-in</a> <a href="#impound">Impound</a> <a href="#food">Food</a> <a href="#bring">What to bring</a> <a href="#rules">Rules of the day</a> <a href="#awards">Awards</a> <a href="#contact">Day-of contact</a></p>
  ```
- `so-todo`: `<p><strong>Officers: confirm for 2027.</strong> Every time, room and price on this page comes from the 2025 tournament (the last one with a posted schedule). Replace them with the 2027 details once rooms are booked, then update the date stamp above. Items marked [TBA] have no source at all.</p>`

**Section 2, the timeline (`so-schedule so-ed-timeline`, Text tab).** `so-key` rows are tinted red, `so-break` grey:
```html
<ol>
<li class="so-key"><span>6:45 AM</span><span><strong>Check-in opens</strong> One coach per team checks in at HQ. <span class="so-placeholder-note">Placeholder time</span></span></li>
<li class="so-key"><span>7:30 – 8:30</span><span><strong>Impound</strong> Build event devices, in the RPAC South Gym.</span></li>
<li><span>8:45 – 9:45</span><span><strong>Block 1</strong></span></li>
<li><span>10:00 – 11:00</span><span><strong>Block 2</strong></span></li>
<li><span>11:15 – 12:15</span><span><strong>Block 3</strong></span></li>
<li class="so-break"><span>12:15 – 1:15</span><span><strong>Lunch</strong> No events run. See <a href="#food">food on campus</a>.</span></li>
<li><span>1:15 – 2:15</span><span><strong>Block 4</strong></span></li>
<li><span>2:30 – 3:30</span><span><strong>Block 5</strong></span></li>
<li><span>3:45 – 4:45</span><span><strong>Block 6</strong> Last events end. Scoring runs until the ceremony.</span></li>
<li class="so-key"><span>7:00 – 8:00 PM</span><span><strong>Awards ceremony</strong> McPherson 1000, and streamed on Zoom.</span></li>
</ol>
```
Side column:
- Callout 1: `How blocks work` / `Test events run one group of teams per block, by team number (for example, teams 11–20 in Block 1). Build events are self-scheduled: you pick a time slot before the deadline.`
- Callout 2 (info): `Your team's times` / `The full event-by-event schedule, with rooms and team groups, is a spreadsheet we email to coaches and link here.` / `<a href="#">Open the 2027 event schedule →</a> <span class="so-placeholder-note">Link TBA</span>`
- Note: `Times are from the 2025 tournament and may change for 2027. <span class="so-placeholder-note">2025 schedule</span>`

**Section 3, the map (Code module, class `so-ed-map`).** Paste exactly one line, and check it ends with `</iframe>`:
```html
<iframe src="https://www.google.com/maps?q=Baker+Systems+Engineering,+Ohio+State+University,+Columbus,+OH&output=embed" title="Campus map" loading="lazy" allowfullscreen></iframe>
```
Then add a `so-todo` Text module below it: `Later: replace this with a Google My Maps embed with pins for HQ, impound, the awards hall and bus parking (My Maps → Share → Embed on my site). Replace the whole line, and keep the closing </iframe>.`
⚠ Check the map on the live page after saving (Phase 0 lesson: a missing `</iframe>` hides everything after it).

**Section 3, the three ways (Blurbs, class `so-ed-way`).**
- Each: **no preset**; Use Icon **On**; Icon Placement **Left**; Icon Color **New - Red**; Circle Icon **On**, Circle Color **New - Red Tint**; Icon Font Size `22px`; Title Heading Level **H3**.
- Title / body (Text tab):

| Icon | Title | Body |
|---|---|---|
| bus | Buses and equipment vans | `<p>Park free in the <strong>St. John Arena south lot</strong>, 362 W Lane Ave, Columbus, OH 43210. <span class="so-placeholder-note">2025 arrangement</span></p><p><a href="https://www.google.com/maps/search/?api=1&query=St.+John+Arena+Ohio+State+Columbus" target="_blank" rel="noopener">Directions →</a></p>` |
| car | Cars | `<p>All-day parking was <strong>$10.25</strong> in 2025. Recommended garage: <strong>[Garage name TBA]</strong>. <span class="so-placeholder-note">2027 rate and garage TBA</span></p>` |
| map marker | Drop-off | `<p>Drop students and equipment at <strong>[drop-off point TBA]</strong>, then move the vehicle to parking. <span class="so-placeholder-note">Placeholder</span></p>` |

**Section 3, the buildings.** Heading `Buildings we use`. List (Text tab):
```html
<ul>
<li><a href="https://www.google.com/maps/search/?api=1&query=Baker+Systems+Engineering+Ohio+State" target="_blank" rel="noopener"><strong>Baker Systems Engineering</strong> <small>HQ and check-in, room 144</small> <em>Directions</em></a></li>
<li><a href="https://www.google.com/maps/search/?api=1&query=RPAC+Ohio+State" target="_blank" rel="noopener"><strong>RPAC</strong> <small>Impound and build events, South Gym</small> <em>Directions</em></a></li>
<li><a href="https://www.google.com/maps/search/?api=1&query=McPherson+Chemical+Laboratory+Ohio+State" target="_blank" rel="noopener"><strong>McPherson Laboratory</strong> <small>Awards ceremony, room 1000</small> <em>Directions</em></a></li>
<li><a href="https://www.google.com/maps/search/?api=1&query=Scott+Laboratory+Ohio+State" target="_blank" rel="noopener"><strong>Scott Laboratory</strong> <small>Test events</small> <em>Directions</em></a></li>
<li><a href="https://www.google.com/maps/search/?api=1&query=Caldwell+Laboratory+Ohio+State" target="_blank" rel="noopener"><strong>Caldwell Laboratory</strong> <small>Test events</small> <em>Directions</em></a></li>
<li><a href="https://www.google.com/maps/search/?api=1&query=Pomerene+Hall+Ohio+State" target="_blank" rel="noopener"><strong>Pomerene Hall</strong> <small>Test events</small> <em>Directions</em></a></li>
<li><a href="https://www.google.com/maps/search/?api=1&query=Cunz+Hall+Ohio+State" target="_blank" rel="noopener"><strong>Cunz Hall</strong> <small>Test events</small> <em>Directions</em></a></li>
<li><a href="https://www.google.com/maps/search/?api=1&query=Jennings+Hall+Ohio+State" target="_blank" rel="noopener"><strong>Jennings Hall</strong> <small>Lab events</small> <em>Directions</em></a></li>
</ul>
```
Note below: `Buildings and rooms are from the 2025 schedule. <span class="so-placeholder-note">2027 buildings TBA</span>`.
(The prototype numbered the first three to match pins on a mock map. The real map has no numbered pins, so every row gets the same map-pin icon.)

**Section 10, the contact tiles.** Blurbs, **no preset**: icon Top, Icon Color White, Circle Icon On, Circle Color **New - Red**, Icon Font Size `20px`; Title Heading Level H3 (the CSS styles it).

| Icon | Classes | Title | Body (line 1 = kicker) | Module Link |
|---|---|---|---|---|
| phone | `so-ed-contact-item so-card--kicker` | `[Day-of number TBA]` | Call or text / `Tournament director, all day <span class="so-placeholder-note">Club number to set up: see OPEN-QUESTIONS.md</span>` | none yet. When the number is real: `tel:+1614…`, and add class `so-card--link` |
| map marker | `so-ed-contact-item so-card--kicker` | HQ, Baker Systems 144 | In person / `Staffed from check-in until the last event <span class="so-placeholder-note">2025 room</span>` | none |
| email | `so-ed-contact-item so-card--kicker so-card--link so-ed-email` | osuscienceolympiad@gmail.com | Before the day / For questions in the days before the tournament | variable **New - Email** |

(The prototype shows a made-up 555 number. We don't put a fake phone number on a real page.)

**Page-only CSS:** everything `so-ed-…` in 05-pages-invitational.css.

## Step 12: Events & Rules
**Page:** Events & Rules. **Prototype:** `invitational-events.html`, `assets/pages/invitational-events.css`.
**Banner:** H1 `Events & Rules`; line `This season's 23 Division C events, where to find the official rules, and anything that runs differently at our tournament.`

| # | Section (id) | Rows and modules | Content |
|---|---|---|---|
| 1 | Intro. White | Row, 1/2 + 1/2 (Two columns). Left: eyebrow · H2 · Text (New - Lead) · Text `so-ev-muted` · Button (New - Button Red). Right: Text (New - Fact Label, Margin Bottom `16px`) · Text `so-doc-list so-doc-list--links` | Eyebrow `2026–27 season`; H2 `We run the national events, under the national rules`; lead + muted paragraph from the prototype; button `Get the 2027 Rules Manual ↗`, link `https://store.soinc.org`, new tab, Margin Top `8px`. Label `Official resources`. List below. |
| 2 | The events (`ev-events`). Surface | Row A head. Row B: **1/4 + 3/4**, Flex, gap `72px`, Align **Start**. Left: Text `so-ev-side` (sticky, see below). Right column: class `so-ev-main`, Vertical Gap `0`. In it, for each of the 4 groups: a Text (New - Group Title) with class `so-ev-group-title` and an `id`, then that group's Toggles (preset New - FAQ), straight in the column (no Group). After the 4th group: Text `so-ev-source` | Eyebrow `2027 Division C`; H2 `The 23 events`; intro from the prototype. Side list, groups and toggles below. |
| 3 | Local rules (`ev-local`). White | Row, 1/2 + 1/2. Left: eyebrow · H2 · Text `so-checklist so-ev-local`. Right: Text (New - Fact Label, Margin Bottom `16px`) · Text `so-callout so-callout--info` · Text `so-ev-muted so-ev-small so-ev-precedent` | Eyebrow `Local rules`; H2 `How we apply the rules`; checklist below. Label `Changes for 2027`; callout `No local changes announced` / `Every event currently runs under the 2027 rules as written. If that changes, we will list it here and email registered coaches.`; last line `Past example: in 2025, Materials Science ran as a dry lab, and we announced it in a pre-tournament update to coaches.` |
| 4 | Trial events (`ev-trial`). Surface | Row, 1/2 + 1/2. Left: eyebrow · H2 · Text (New - Lead) · Text `so-ev-muted` · Text `so-text-link` (New - Body Text). Right: Text `so-ev-trial-card` | Eyebrow `Trial events`; H2 `What counts as a trial event`; lead + muted text from the prototype; link text `About trial events on soinc.org` → `https://www.soinc.org/learn/trial-events`, opening in a new tab (the class adds the arrow). Card below. |
| 5 | Closing band | New - CTA band | H2 `A question about an event or rule?`; line `Email us and an officer will reply. For the national rules, Science Olympiad's own FAQ is the final word.`; buttons `Email the team` (New - Email) / `Coach FAQ` (FAQ page). |

**Section 1 list (Text tab):**
```html
<ul>
<li><a href="https://store.soinc.org" target="_blank" rel="noopener"><strong>2027 Rules Manual</strong> <small>Free online from the Science Olympiad Store</small> <em>store.soinc.org</em></a></li>
<li><a href="https://www.soinc.org/events/2027-division-c-events" target="_blank" rel="noopener"><strong>2027 Division C events</strong> <small>Each event's official page</small> <em>soinc.org</em></a></li>
<li><a href="https://www.soinc.org/events/rules-corrections" target="_blank" rel="noopener"><strong>Rules corrections</strong> <small>Official changes to the manual this season</small> <em>soinc.org</em></a></li>
<li><a href="https://www.soinc.org/events/submit-question-and-rule-clarifications" target="_blank" rel="noopener"><strong>Rules clarifications &amp; FAQs</strong> <small>Official answers to rules questions</small> <em>soinc.org</em></a></li>
</ul>
```

**Section 2 side list (`so-ev-side`, Text tab).** The first line is the label; `<em>` is the number circle:
```html
<p>Event types</p>
<ul>
<li><a href="#ev-study"><em>9</em><strong>Study</strong>A written test, sometimes with stations or specimens.</a></li>
<li><a href="#ev-lab"><em>5</em><strong>Lab &amp; on-site tasks</strong>Hands-on work done during the event.</a></li>
<li><a href="#ev-hybrid"><em>4</em><strong>Hybrid</strong>A device or model built ahead, plus a test.</a></li>
<li><a href="#ev-build"><em>5</em><strong>Build</strong>A device built ahead and tested on the day.</a></li>
</ul>
<p><span class="so-ev-new">New</span> marks events added to the national list this season.</p>
```
**Make it sticky (desktop only).**
1. This Text module → Advanced → **Scroll Effects**: Sticky Position **Stick to Top**; Top Offset `90px`; Offset From Surrounding Sticky Elements **On**; **Bottom Sticky Limit** **Row** (it stops at the end of the event list).
2. Then use the tablet and phone icons next to Sticky Position to set **Do Not Stick** there.

🛑 If the sticky list jumps or overlaps the list on the live page, set it back to **Do Not Stick** everywhere; it's a nice-to-have.

**Group headings (Text tab, preset New - Group Title, class `so-ev-group-title`; Attributes `id` as given):**
`<h3>Study events <span>9</span></h3>` (id `ev-study`), `<h3>Lab &amp; on-site tasks <span>5</span></h3>` (`ev-lab`), `<h3>Hybrid events <span>4</span></h3>` (`ev-hybrid`), `<h3>Build events <span>5</span></h3>` (`ev-build`).

**Each event = one Toggle.**
- **Title**: exactly as in the table (it contains small tags). 🛑 After the first toggle, check on the canvas that the title shows "Anatomy and Physiology" with a grey **LIFE SCIENCE** on the right, not the raw `<span…` text. If you see raw code, tell me: we'll move the tag into the body instead.
- **Body** (Text tab), filled from the table:
  ```html
  <p>SUMMARY</p>
  <p class="so-ev-note"><strong>At our tournament</strong> NOTE</p>
  <p><a href="OFFICIAL PAGE" target="_blank" rel="noopener">Official event page ↗</a></p>
  ```
- Build one toggle completely, duplicate it (⧉) for the next, and change the title and body.

**Study events (9)**: heading Text with id `ev-study`

| # | Toggle **Title** | Summary | Note (after "At our tournament") | Official page |
|---|---|---|---|---|
| 1 | `Anatomy and Physiology <span class="so-ev-area">Life science</span>` | The respiratory, digestive and immune systems. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/anatomy-and-physiology-c |
| 2 | `Astronomy <span class="so-ev-area">Earth &amp; space</span>` | Stellar evolution in normal and starburst galaxies. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/astronomy-c |
| 3 | `Botany <span class="so-ev-new">New</span> <span class="so-ev-area">Life science</span>` | Plant life and the general principles of botany. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/botany-c |
| 4 | `Codebusters <span class="so-ev-area">Inquiry</span>` | Decoding encrypted messages using cryptanalysis of historical and modern ciphers. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/codebusters-c |
| 5 | `Designer Genes <span class="so-ev-area">Life science</span>` | Classical, evolutionary and molecular genetics, through questions, problems and data analysis. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/designer-genes-c |
| 6 | `Disease Detectives <span class="so-ev-area">Life science</span>` | Investigative methods applied to disease, injury, health and disability in populations. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/disease-detectives-c |
| 7 | `Dynamic Planet <span class="so-ev-area">Earth &amp; space</span>` | The properties and processes of Earth's fresh waters. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/dynamic-planet-c |
| 8 | `Remote Sensing <span class="so-ev-area">Earth &amp; space</span>` | Using remote sensing imagery and data to study climate change processes in the Earth system. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/remote-sensing-c |
| 9 | `Rocks and Minerals <span class="so-ev-area">Earth &amp; space</span>` | Identifying and classifying rocks and minerals, and how they relate to geologic processes, Earth's history, natural resources and society. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/rocks-and-minerals-c |

**Lab & on-site tasks (5)**: heading Text with id `ev-lab`

| # | Toggle **Title** | Summary | Note (after "At our tournament") | Official page |
|---|---|---|---|---|
| 1 | `Chemistry Lab <span class="so-ev-area">Physical &amp; chem</span>` | Lab tasks and questions on chemical processes, this season kinetics and gases. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/chemistry-lab-c-0 |
| 2 | `Circuit Lab <span class="so-ev-area">Physical &amp; chem</span>` | Hands-on tasks and questions on electricity and electronics. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/circuit-lab-c |
| 3 | `Engineering CAD <span class="so-ev-area">Inquiry</span>` | Reading engineering drawings, modeling parts in Onshape and assembling them with provided components. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/engineering-cad-c |
| 4 | `Experimental Design <span class="so-ev-area">Inquiry</span>` | Designing, running and writing up an experiment, all on site. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/experimental-design-c |
| 5 | `Forensics <span class="so-ev-area">Physical &amp; chem</span>` | Running tests on evidence from a crime scenario and combining the results with other clues to solve the case. | `Runs under the 2027 rules as written. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/forensics-c |

**Hybrid events (4)**: heading Text with id `ev-hybrid`

| # | Toggle **Title** | Summary | Note (after "At our tournament") | Official page |
|---|---|---|---|---|
| 1 | `Hovercraft <span class="so-ev-area">Physical &amp; chem</span>` | An air-levitated vehicle, built and calibrated beforehand, that carries nickels down a track. | `Impound and testing times will be in the <a href="/osuscioly/new/invitational/event-day/">Event Day</a> schedule. <span class="so-placeholder-note">Placeholder: times TBA</span>` | https://www.soinc.org/hovercraft-c |
| 2 | `Protein Modeling <span class="so-ev-new">New</span> <span class="so-ev-area">Physical &amp; chem</span>` | A written exam plus a physical model of the sialic acid binding site of the 2009 H1N1 hemagglutinin protein. | `Bring your pre-built model to impound. Times will be in the <a href="/osuscioly/new/invitational/event-day/">Event Day</a> schedule. <span class="so-placeholder-note">Placeholder: times TBA</span>` | https://www.soinc.org/protein-modeling-c |
| 3 | `Thermodynamics <span class="so-ev-new">New</span> <span class="so-ev-area">Physical &amp; chem</span>` | A device built before the tournament, plus a written test on thermodynamics. | `Impound and testing times will be in the <a href="/osuscioly/new/invitational/event-day/">Event Day</a> schedule. <span class="so-placeholder-note">Placeholder: times TBA</span>` | https://www.soinc.org/thermodynamics-c |
| 4 | `Water Quality <span class="so-ev-area">Life science</span>` | Assessing and evaluating marine and estuary aquatic environments. | `Runs under the 2027 rules as written. Device times, if any, will be in the <a href="/osuscioly/new/invitational/event-day/">Event Day</a> schedule. <span class="so-placeholder-note">Placeholder: no local notes yet</span>` | https://www.soinc.org/water-quality-c |

**Build events (5)**: heading Text with id `ev-build`

| # | Toggle **Title** | Summary | Note (after "At our tournament") | Official page |
|---|---|---|---|---|
| 1 | `Boomilever <span class="so-ev-area">Technology</span>` | A cantilevered beam or truss that holds a load at a set height and distance from a testing wall, scored on efficiency. | `Impound and self-scheduled testing slots will be in the <a href="/osuscioly/new/invitational/event-day/">Event Day</a> schedule. <span class="so-placeholder-note">Placeholder: times TBA</span>` | https://www.soinc.org/boomilever-c |
| 2 | `Electric Vehicle <span class="so-ev-area">Technology</span>` | A vehicle powered only by electricity that travels a set course, pushes a bottle and stops as close to a target as possible, in a target time. | `Impound and self-scheduled testing slots will be in the <a href="/osuscioly/new/invitational/event-day/">Event Day</a> schedule. <span class="so-placeholder-note">Placeholder: times TBA</span>` | https://www.soinc.org/electric-vehicle-c |
| 3 | `Mission Possible <span class="so-ev-new">New</span> <span class="so-ev-area">Technology</span>` | A Rube Goldberg-style device that runs from a set start action to a final action, with optional actions in between. | `Impound and self-scheduled testing slots will be in the <a href="/osuscioly/new/invitational/event-day/">Event Day</a> schedule. <span class="so-placeholder-note">Placeholder: times TBA</span>` | https://www.soinc.org/mission-possible-c |
| 4 | `Ping Pong Parachute <span class="so-ev-new">New</span> <span class="so-ev-area">Inquiry</span>` | Up to two bottle rockets that launch a ping pong ball on a parachute, scored on how long it stays aloft. | `Launch site and testing slots will be in the <a href="/osuscioly/new/invitational/event-day/">Event Day</a> schedule. <span class="so-placeholder-note">Placeholder: times TBA</span>` | https://www.soinc.org/ping-pong-parachute-c |
| 5 | `Wright Stuff <span class="so-ev-new">New</span> <span class="so-ev-area">Technology</span>` | A rubber-powered, free-flight airplane, built and test-flown beforehand, flown for the longest time aloft. | `Flight room, ceiling height and flight slots will be in the <a href="/osuscioly/new/invitational/event-day/">Event Day</a> schedule. <span class="so-placeholder-note">Placeholder: details TBA</span>` | https://www.soinc.org/wright-stuff-c |

Last, the `so-ev-source` Text: `Event list and summaries from Science Olympiad's official <a href="https://www.soinc.org/events/2027-division-c-events" target="_blank" rel="noopener">2027 Division C events</a> and event descriptions. The four event types are our own grouping; the official list groups events by science area.`

**Section 3 checklist (Text tab):**
```html
<ul>
<li>We use the 2027 Rules Manual, plus the official corrections and clarifications Science Olympiad posts before [date TBA]. <span class="so-placeholder-note">Placeholder: cutoff date</span></li>
<li>Rules questions about our tournament go to <a href="mailto:osuscienceolympiad@gmail.com">osuscienceolympiad@gmail.com</a> by [date TBA]. We send the answers to every registered coach. <span class="so-placeholder-note">Placeholder: deadline</span></li>
<li>Build and hybrid events have an impound time and testing slots, published in the <a href="/osuscioly/new/invitational/event-day/">Event Day</a> schedule.</li>
<li>On tournament day, the event supervisor makes the call on rules questions. Coaches can raise a scoring concern at [location and deadline TBA]. <span class="so-placeholder-note">Placeholder: appeals process</span></li>
</ul>
```

**Section 4 trial card (`so-ev-trial-card`, Text tab):**
```html
<p>At the 2027 Invitational</p>
<h3>Trial event: [TBA]</h3>
<p>Whether we run a trial event this year, which one, and how many students per team may take part. <span class="so-placeholder-note">Placeholder</span></p>
<ul>
<li><strong>Event</strong>[TBA]</li>
<li><strong>Counts toward score</strong>No</li>
<li><strong>Team size</strong>[TBA]</li>
<li><strong>Sign-up</strong>[TBA]</li>
</ul>
<p>We have run one before: Cybersecurity was a trial event at the 2022 Invitational.</p>
```

**When a local rule change is announced (for officers, later):**
1. In that event's toggle, change its "At our tournament" paragraph to `<p class="so-ev-note so-ev-note--mod"><strong>Local change</strong> What changes.</p>`, and add ` <span class="so-ev-flag">Local change</span>` to its title, before the area tag.
2. In Section 3, replace the callout with a Text module of class `so-table`:
   `<table><thead><tr><th>Event</th><th>Change</th><th>Posted</th></tr></thead><tbody><tr><td><strong>Chemistry Lab</strong></td><td>Runs as a dry lab: no wet chemistry.</td><td>Jan 5, 2027</td></tr></tbody></table>`

## Step 13: Past Tests & Results
**Page:** Past Tests & Results. **Prototype:** `invitational-past-tests.html`, `assets/pages/invitational-past-tests.css`. Build the default: **one year with files (2022)**, no "Earlier years" list yet.
**Banner:** H1 `Past Tests & Results`; line `Practice with tests from previous invitationals, and see how teams placed.`

| # | Section (id) | Rows and modules | Content |
|---|---|---|---|
| 1 | Intro. White | Row, 1/2 + 1/2. Left: eyebrow · H2 · Text (New - Lead) · Text (New - Body Text, then Text Color **New - Muted** on the module) · a **Group** with class `so-btn-duo so-btn-duo--light` holding 2 Buttons (both **New - Button Outline**), Group Margin Top `26px`. Right: Text `so-pt-usage so-checklist` | Eyebrow `Practice materials`; H2 `Tests from past Invitationals`; lead + line from the prototype; buttons `Tests by year` (`#pt-tests`) and `Results` (`#pt-results`). Usage box below. |
| 2 | Tests by year (`pt-tests`). Surface | Row A head. Row B: one column with class `so-pt-latest` (the white card) holding: Text `so-pt-latest-head` · Text `so-pt-list` · Text `so-pt-yearnote` | Eyebrow `Tests & answer keys`; H2 `Tests by year`; intro `One row per event with a written test. Build events have no test, so they are not listed.` |
| 3 | Results (`pt-results`). White | Row A head. Row B: Text `so-table so-pt-results` · Text `so-pt-source` | Eyebrow `Results`; H2 `Results by year`; intro `Overall standings and event placings for each Invitational.` |
| 4 | Closing band | New - CTA band | H2 `Preparing for 2027?`; line `This season's events differ from past years. Check the current event list and rules before you assign practice tests.`; buttons `Events & Rules` (Events & Rules page) / `Register your team` (New - Registration Form). |

**Usage box (Text tab):**
```html
<h3>Using these tests</h3>
<ul>
<li>Free to use for practice, team study sessions and classroom teaching.</li>
<li>Share the link to this page rather than copies of the files, and credit Science Olympiad at Ohio State. <span class="so-placeholder-note">Placeholder: sharing rules</span></li>
<li>Do not sell the tests or use them at another tournament without asking us first. <span class="so-placeholder-note">Placeholder: sharing rules</span></li>
</ul>
<p>Tests follow the rules of the season they were written for, so topics may differ from this year's events. Found a mistake in a key? <a href="mailto:osuscienceolympiad@gmail.com">Email us</a>.</p>
```

**Card head (`so-pt-latest-head`, Text tab):**
```html
<p>Latest year posted</p>
<h3>2022 Invitational</h3>
<p>Saturday, January 22, 2022 · Online · 87 teams</p>
<p><a href="https://www.duosmium.org/results/2022-01-22_osu_invitational_c/" target="_blank" rel="noopener">Results ↗</a></p>
```

**File list (`so-pt-list`, Text tab).** These link to the old site's Google Drive copies, as the prototype does:
```html
<ul>
<li><strong>Anatomy and Physiology</strong> <span><a href="https://drive.google.com/file/d/1RI1Pm-DB-fJKzJOijncqwz9y_p81iVod/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1T-zTTjUHD8_N59DnTiL0YtodICQKqAbU/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>Astronomy</strong> <span><a href="https://drive.google.com/file/d/1EtU98Xqo_tQH_tAiS3mfiM2ASV9iPgkV/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1xIrLQqvX4N_qpJaUuJaOg33bOH2oHx6I/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>Bridge</strong> <small>Build event: comments only</small> <span><a href="https://drive.google.com/file/d/1IkaU3TBV6NurH-rv4AIJXknZk0g8Vsjc/view" target="_blank" rel="noopener">Comments</a></span></li>
<li><strong>Cell Biology</strong> <span><a href="https://drive.google.com/file/d/1fBaO9cOqkkFmX5_PsC992L3ySfaPa0O0/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1jyhkq1qrQVJ-0V-RZ8kkDq5jAGvB2Mbs/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>Chemistry Lab</strong> <span><a href="https://drive.google.com/file/d/1gMlGYofpoAfo03Qlty1WkBmz31WUcpoo/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1amOwt-UcPxN0v2mMSEbZZMPJl6tApOvW/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>Codebusters</strong> <span><a href="https://drive.google.com/file/d/1k3VgVPCQjeDs3-WTN1JtgIiLKBLOZuZT/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1Xs2A0vq2N6144dUs2k9ml4Kjq03VuAZU/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>Cybersecurity</strong> <small>Trial event · no key posted</small> <span><a href="https://drive.google.com/file/d/1MR8y-WVQhZmaEUkkh-K87c35wQHGkMfT/view" target="_blank" rel="noopener">Test</a></span></li>
<li><strong>Detector Building</strong> <span><a href="https://drive.google.com/file/d/1nIUVKcFWXJaUCOnqi4kXADvb9l-EsJGd/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1RtYQ9SZMT3O8iW9QZgEvfITY65PV_59f/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>Disease Detectives</strong> <span><a href="https://drive.google.com/file/d/1Hsa-JxHY6cQETZUy1J5J7x_vNLe-sJa9/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1RFBnxfDDmFWgZRamPSzQrU7Vqi67I1-m/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>Dynamic Planet</strong> <small>Explanations instead of a key</small> <span><a href="https://docs.google.com/document/d/14eBjmxRsFAueg68vcKW3pWBm1Wqq60YDUcASzUt5vx8/edit" target="_blank" rel="noopener">Test</a><a href="https://docs.google.com/document/d/16MK0Gb63wCCQZqgi3uP6EqKmy0NhIZ-2dp_0qe5yIcc/edit" target="_blank" rel="noopener">Explanations</a></span></li>
<li><strong>Environmental Chemistry</strong> <small><span class="so-placeholder-note">Files are named as a Notre Dame test: confirm we may repost</span></small> <span><a href="https://drive.google.com/file/d/18OMJeRVijwKPd0e-k9R3rcPhcQ40IFz6/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/17dXaT6w1LPFlNerAn9Ckqws-2KEh_0Nk/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>Experimental Design</strong> <small>Common mistakes instead of a key</small> <span><a href="https://docs.google.com/document/d/1forA47738FUTnhptjWJVDPVf3JJm_fzGaxfUHuhRajY/edit" target="_blank" rel="noopener">Test</a><a href="https://docs.google.com/document/d/1i1E6l4a1zJww-uxlZq0ZgtiFxHssD2a6TkeEmRzTQaE/edit" target="_blank" rel="noopener">Common mistakes</a></span></li>
<li><strong>Forensics</strong> <span><a href="https://drive.google.com/file/d/1HUoia7SkJh5rje5cfXQ6wZHF5gGD2-2n/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/17jPJNUajZNBQh1PIcsMniJfO2VWfH5rs/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>Green Generation</strong> <small>Word files</small> <span><a href="https://drive.google.com/file/d/1HmQWOLS0fg-pg2qpIYCVbjBvhWW1GmGq/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1-FHAFfZtPNNcGC-NrTFn-FkZbrNGmIPJ/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>It's About Time</strong> <small>No key posted</small> <span><a href="https://drive.google.com/file/d/1LNQ7At9hYMRUv12WL75-oJLK6H4uggI7/view" target="_blank" rel="noopener">Test</a></span></li>
<li><strong>Ornithology</strong> <small>No key posted · includes a video file</small> <span><a href="https://docs.google.com/document/d/1OBzSTRi8rWKZmWOdiod2_6GZFzZ0Qxp5Cb93ZzEClP4/edit" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1FcizoKzGwCDinCj4f445kkeU8l6apblg/view" target="_blank" rel="noopener">Video</a></span></li>
<li><strong>Remote Sensing</strong> <span><a href="https://drive.google.com/file/d/1E8Fxjgp9H8JkxIb-GldWLF_dKr-cWcXz/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1Z08WOeJc8SMidzVJcbfUpxtOea3PQki0/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>Rocks and Minerals</strong> <span><a href="https://drive.google.com/file/d/1iWbGiejTK4ERJtT0LwZSKnZZBr5pSv3V/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1ZuVaha6m_ue-yq0F0nlXwylxpvY6XxLY/view" target="_blank" rel="noopener">Key</a></span></li>
<li><strong>WiFi Lab</strong> <span><a href="https://drive.google.com/file/d/1cTUCUpo8cbU-WrNV-mbWTI2OWO1WlTkT/view" target="_blank" rel="noopener">Test</a><a href="https://drive.google.com/file/d/1qp2k3tHakiExT6fY5N9QVJfBNLCrDMYe/view" target="_blank" rel="noopener">Key</a></span></li>
</ul>
```
Year note (`so-pt-yearnote`): `No files were posted for the build events (Gravity Vehicle, Ping Pong Parachute, Trajectory, Wright Stuff) or for Write It Do It.`

**Results table (`so-table so-pt-results`, Text tab):**
```html
<table>
<thead><tr><th>Year</th><th>Date</th><th>Where</th><th>Teams</th><th>First place</th><th><span class="screen-reader-text">Full results</span></th></tr></thead>
<tbody>
<tr><td class="so-pt-yr">2026</td><td class="so-pt-date" data-label="Date">January 2026 <span class="so-placeholder-note">Placeholder: confirm date</span></td><td data-label="Where">Ohio State campus</td><td data-label="Teams">[TBA]</td><td data-label="First place">[TBA]</td><td class="so-pt-res">Not yet posted</td></tr>
<tr><td class="so-pt-yr">2025</td><td class="so-pt-date" data-label="Date">Jan 25, 2025</td><td data-label="Where">Ohio State campus</td><td data-label="Teams">53</td><td data-label="First place">Solon H.S. B</td><td class="so-pt-res"><a href="https://www.duosmium.org/results/2025-01-25_osu_invitational_c/" target="_blank" rel="noopener">Full results ↗</a></td></tr>
<tr><td class="so-pt-yr">2024</td><td class="so-pt-date" data-label="Date">Jan 20, 2024</td><td data-label="Where">Ohio State campus</td><td data-label="Teams">47</td><td data-label="First place">Solon H.S. A</td><td class="so-pt-res"><a href="https://www.duosmium.org/results/2024-01-20_osu_invitational_c/" target="_blank" rel="noopener">Full results ↗</a></td></tr>
<tr><td class="so-pt-yr">2023</td><td class="so-pt-date" data-label="Date">Jan 21, 2023</td><td data-label="Where">Ohio State campus</td><td data-label="Teams">35 <span class="so-placeholder-note">Home page says 36: confirm</span></td><td data-label="First place">Solon H.S. A</td><td class="so-pt-res"><a href="https://www.duosmium.org/results/2023-01-21_osu_invitational_c/" target="_blank" rel="noopener">Full results ↗</a></td></tr>
<tr><td class="so-pt-yr">2022</td><td class="so-pt-date" data-label="Date">Jan 22, 2022</td><td data-label="Where">Online</td><td data-label="Teams">87</td><td data-label="First place">Solon H.S. A</td><td class="so-pt-res"><a href="https://www.duosmium.org/results/2022-01-22_osu_invitational_c/" target="_blank" rel="noopener">Full results ↗</a></td></tr>
</tbody>
</table>
```
Source line (`so-pt-source`): `Full results are hosted on Duosmium, a public archive of Science Olympiad results. <span class="so-placeholder-note">Placeholder: officers may prefer to post our own score files here too</span>`

**Each new year (for the handoff guide):**
1. Below the white card, add a Text (New - Group Title, `<h3>Earlier years</h3>`, Margin Top `64px`) then Toggles (preset New - FAQ) right below it in the same column (Vertical Gap `0`), if they aren't there yet.
2. Make a Toggle titled `2022 Invitational`. Cut the 2022 list and year note out of the card and paste them into the toggle's body, with the facts line first.
3. Put the new year's head and list in the card.

## Step 14: FAQ
**Page:** FAQ. **Prototype:** `invitational-faq.html`, `assets/pages/invitational-faq.css`.
**Banner:** H1 `Coach FAQ`; line `Answers to the questions coaches ask us most.` (The page title stays "FAQ"; only the banner says "Coach FAQ".)

| # | Section | Rows and modules | Content |
|---|---|---|---|
| 1 | FAQ. White | **Row A**: Text (New - Lead) with class `so-fq-intro`. **Row B**: **1/4 + 3/4**, Flex, gap `72px` (tablet `40px`), Align **Start**. Left: Text `so-fq-side`, sticky like the Events side list (Top Offset `90px`, Bottom Sticky Limit **Row**, Do Not Stick on tablet/phone). Right column: class `so-fq-main`, Vertical Gap `0`; in it 5 × [Text (New - Group Title) class `so-fq-group-title` with an `id`, then that group's Toggles, straight in the column] | Below |
| 2 | Closing band | New - CTA band | H2 `Still have a question?`; line `Email us at osuscienceolympiad@gmail.com or use the contact page.`; buttons `Email us` (link `mailto:osuscienceolympiad@gmail.com?subject=Coach%20question`) / `Contact page` (`/osuscioly/new/contact/`). |

**Intro (Text tab):** `<p>Answers to the questions coaches send us most often. Where a page covers a topic in full, such as <a href="/osuscioly/new/invitational/event-day/">Event Day</a> or <a href="/osuscioly/new/invitational/events/">Events &amp; Rules</a>, we link to it rather than repeat it here.</p>`

**Side list (`so-fq-side`, Text tab):**
```html
<p>Topics</p>
<ul>
<li><a href="#fq-registration">Registration &amp; payment</a></li>
<li><a href="#fq-teams">Teams &amp; eligibility</a></li>
<li><a href="#fq-event-day">Event day</a></li>
<li><a href="#fq-tests">Tests &amp; results</a></li>
<li><a href="#fq-access">Accessibility &amp; accommodations</a></li>
</ul>
<p><strong>Can't find your answer?</strong> Email us and an officer will reply.<br><a href="mailto:osuscienceolympiad@gmail.com">Email the team →</a></p>
```
On tablets and phones the CSS turns the topics into pills and hides the help box (as the prototype does).

**Group headings:** text as **Heading 3**, Attributes `id`:
- `Registration & payment` (`fq-registration`)
- `Teams & eligibility` (`fq-teams`)
- `Event day` (`fq-event-day`)
- `Tests & results` (`fq-tests`)
- `Accessibility & accommodations` (`fq-access`)

**The 25 toggles** (preset New - FAQ, State Closed). Build one, duplicate it for the rest:

**Registration & payment**: heading Text with id `fq-registration`

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| How do we register a team? | `<p>Coaches register through our online form. The fee and team limit are covered below.</p> <p><a href="https://forms.gle/yP8EdqAqbEzgXrN56" target="_blank" rel="noopener">Open the 2027 registration form →</a></p>` |
| What is the registration fee? | `<p>The fee is $110 per team. A school that registers two teams pays $220.</p>` |
| When is registration due? | `<p>Registration closes on [TBA], or earlier if all team spots fill. Payment is due by [TBA]. <span class="so-placeholder-note">Placeholder: officers to set both dates</span></p>` |
| How can our school pay? Do you accept purchase orders? | `<p>Accepted payment methods, who to make checks payable to, and the mailing address are listed on one page you can forward to your business office.</p> <p><a href="/osuscioly/new/invitational/treasurers/">For School Treasurers →</a></p>` |
| Our business office needs a W-9 or an invoice. | `<p>We provide our W-9 by request only. Your business office can request it, along with an invoice, from the For School Treasurers page.</p> <p><a href="/osuscioly/new/invitational/treasurers/#tr-w9">Request a W-9 →</a></p>` |
| What if we need to withdraw a team? | `<p>Email us as soon as you know. Refunds are [TBA: e.g. full refund before a set date, none after]. <span class="so-placeholder-note">Placeholder: refund policy not confirmed</span></p>` |

**Teams & eligibility**: heading Text with id `fq-teams`

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| How many teams can one school bring? | `<p>Each school may register up to two teams.</p>` |
| Who can compete? | `<p>The Invitational is a Division C (high school) tournament. Whether Division B teams may compete is [TBA]. <span class="so-placeholder-note">Placeholder: confirm</span></p>` |
| How many students can be on a team? | `<p>Under national Science Olympiad rules, a Division C team has up to 15 students, no more than seven of them in 12th grade. Whether the Invitational uses the same limits is [TBA]. <span class="so-placeholder-note">Placeholder: confirm our roster rule</span></p>` |
| Can we bring alternates? | `<p>[TBA: whether alternates may attend, whether they may substitute into events on the day, and whether roster changes are allowed after registration closes.] <span class="so-placeholder-note">Placeholder: policy not set</span></p>` |
| Can we put our strongest students on one team (stacking)? | `<p>Stacking means placing a school's strongest competitors on one team when it brings more than one. [TBA: whether we allow it, and whether second teams are ranked separately.] <span class="so-placeholder-note">Placeholder: policy not set</span></p>` |

**Event day**: heading Text with id `fq-event-day`

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| What time should we arrive? | `<p>Plan to arrive before impound opens. At a past Invitational, impound began at 7:30 AM. The 2027 check-in time, schedule and building map will be posted on Event Day.</p> <p><a href="/osuscioly/new/invitational/event-day/">Event Day schedule and map →</a></p>` |
| Do we need to sign up for test times? | `<p>Yes, for events with assigned time slots. In past years, coaches self-scheduled these online before a deadline in the week of the tournament. The 2027 deadline is [TBA]. <span class="so-placeholder-note">Placeholder: date</span></p>` |
| Do we need to bring chaperones? | `<p>Yes. Students remain the responsibility of their teachers, parents, legal guardians and chaperones for the whole day. The required number of adults per team is [TBA]. <span class="so-placeholder-note">Placeholder: ratio</span></p>` |
| Is food provided? | `<p>At past tournaments, we recommended that teams bring their own food or buy it from places on or near campus. Food options for 2027 will be listed on Event Day.</p>` |
| Where do we park? | `<p>At past tournaments, we arranged parking for school buses and for vans carrying equipment. Other vehicles paid for their own parking, which was $10.25 per vehicle for the day. Parking for 2027 will be posted on Event Day.</p> <p><a href="/osuscioly/new/invitational/event-day/">Parking and directions →</a></p>` |
| Can parents and other spectators attend? | `<p>[TBA: whether spectators are welcome, and where they can wait during events and the awards ceremony.] <span class="so-placeholder-note">Placeholder: policy not set</span></p>` |

**Tests & results**: heading Text with id `fq-tests`

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| Who writes the tests? | `<p>Every test is written by Ohio State students in our club.</p>` |
| Which events are offered, and do you modify any rules? | `<p>The tournament runs 23 events. This season's list and any tournament-specific modifications are on Events &amp; Rules.</p> <p><a href="/osuscioly/new/invitational/events/">Events &amp; Rules →</a></p>` |
| When are results announced? | `<p>Results are announced at the awards ceremony at the end of the day. In past years, the ceremony was held in person and streamed on Zoom. Full score sheets are posted by [TBA]. <span class="so-placeholder-note">Placeholder: timing</span></p>` |
| Will we get the tests back afterward? | `<p>We post tests and answer keys from past Invitationals so students can practice with them. When the 2027 tests will be released is [TBA]. <span class="so-placeholder-note">Placeholder: timing</span></p> <p><a href="/osuscioly/new/invitational/past-tests/">Past Tests &amp; Results →</a></p>` |
| How do we raise a question about a score? | `<p>[TBA: who coaches speak to on the day, the deadline for score concerns, and how they are reviewed.] <span class="so-placeholder-note">Placeholder: process not set</span></p>` |

**Accessibility & accommodations**: heading Text with id `fq-access`

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| A student needs a testing accommodation. What should we do? | `<p>Email us by [TBA] with the student's team, events, and the accommodation they need, such as extended time or a large-print test. We will confirm what we can arrange before the tournament. <span class="so-placeholder-note">Placeholder: deadline and process</span></p>` |
| Are the buildings accessible? | `<p>[TBA: accessible entrances, elevators and accessible parking for the 2027 venue.] If a student or adult in your group has mobility needs, tell us in advance and we will plan their route between events. <span class="so-placeholder-note">Placeholder: venue details</span></p>` |
| Is there a quiet space during the day? | `<p>[TBA: whether a quiet room, a prayer space or a lactation room is available, and where.] <span class="so-placeholder-note">Placeholder</span></p>` |

## Step 15: For School Treasurers
**Page:** For School Treasurers. **Prototype:** `invitational-treasurers.html`, `assets/pages/invitational-treasurers.css`.
**Banner:** H1 `For School Treasurers`; line `Payment details and W-9 requests for school business offices.`

**Never upload the W-9.** This page only offers it on request.

| # | Section (id) | Rows and modules | Content |
|---|---|---|---|
| 1 | Summary. White | Row, **1/3 + 2/3**, Flex, gap `64px`, Align **Start** (stacks on tablets). Left: eyebrow · H2 · Text `so-tr-intro`. Right: Text `so-table so-tr-table` | Eyebrow `Business offices`; H2 `Payment summary`. Below. |
| 2 | How to pay. Surface | Row A head. Row B: column `so-cards`, 3 Blurbs class `so-card--kicker`, no icons | Eyebrow `How to pay`; H2 `Payment methods`; intro `Please include the school name and the number of teams with every payment, so we can match it to your registration.` Cards below. |
| 3 | Request a W-9 (`tr-w9`). White | Row, 1/2 + 1/2, Flex, gap `80px`, Align **Center**. Left: eyebrow · H2 · Text `so-tr-w9` · Button (New - Button Red) · Text `so-tr-fine`. Right: Text `so-tr-mail`, plus Attributes `aria-hidden` = `true` (it's a picture of an email, not content) | Eyebrow `W-9`; H2 `Request a W-9`. Below. |
| 4 | Questions. New - Section, Design → Spacing: Padding Bottom `72px` (its top gap is removed automatically, because it follows a white section) | Row: Text `so-callout so-callout--info so-tr-questions` | Below |

No closing band on this page.

**Section 1 left (`so-tr-intro`, Text tab):**
```html
<p>This page is for school treasurers and business offices paying the Ohio State Invitational registration fee. The table can be copied into an email or forwarded as a link.</p>
<p>For the 2027 Invitational, Saturday, January 23, 2027.</p>
```
**Section 1 table (Text tab):**
```html
<table>
<tbody>
<tr><th scope="row">Organization</th><td>Science Olympiad at The Ohio State University, a student organization at Ohio State</td></tr>
<tr><th scope="row">Fee</th><td>$110 per team, up to two teams per school</td></tr>
<tr><th scope="row">Make payable to</th><td>[TBA: exact payee name] <span class="so-placeholder-note">Placeholder: confirm with the treasurer</span></td></tr>
<tr><th scope="row">Payment methods</th><td>Check, card, purchase order [TBA] <span class="so-placeholder-note">Placeholder: confirm which are accepted</span></td></tr>
<tr><th scope="row">Mailing address</th><td>[TBA: mailing address for checks] <span class="so-placeholder-note">Placeholder</span></td></tr>
<tr><th scope="row">Payment due</th><td>[TBA] <span class="so-placeholder-note">Placeholder</span></td></tr>
<tr><th scope="row">Tax status</th><td>[TBA] <span class="so-placeholder-note">Placeholder: confirm before publishing</span></td></tr>
<tr><th scope="row">W-9</th><td>Available on request. <a href="#tr-w9">Request a W-9</a></td></tr>
<tr><th scope="row">Contact</th><td><a href="mailto:osuscienceolympiad@gmail.com">osuscienceolympiad@gmail.com</a></td></tr>
</tbody>
</table>
```
**Section 2 cards (body line 1 = kicker; last line is the placeholder tag, Text tab):**

| Title | Body |
|---|---|
| Mail a check | `<p>By check</p><p>Make the check payable to [TBA: payee name] and mail it to [TBA: address]. Write the school name in the memo line.</p><p><span class="so-placeholder-note">Placeholder: payee and address</span></p>` |
| Pay by card | `<p>Online</p><p>[TBA: whether card payment is available, and the payment link or process.]</p><p><span class="so-placeholder-note">Placeholder: not confirmed</span></p>` |
| Send a purchase order | `<p>Purchase order</p><p>Email the purchase order to us. [TBA: whether we issue an invoice in response, and the payment terms.]</p><p><span class="so-placeholder-note">Placeholder: not confirmed</span></p>` |

**Section 3 left (`so-tr-w9`, Text tab):**
```html
<p>We send our W-9 directly to school business offices on request. It is not posted on this website, to protect the organization's tax information.</p>
<ol>
<li>Use the button below. It opens an email to us with the subject and the details we need already filled in.</li>
<li>Add your school name and where the W-9 should be sent.</li>
<li>An officer will reply with the W-9 within [TBA] business days. <span class="so-placeholder-note">Placeholder: turnaround</span></li>
</ol>
```
**Button** `Request a W-9 by email`. Its Button Link URL is this whole line, typed (not the variable):
```
mailto:osuscienceolympiad@gmail.com?subject=W-9%20request%3A%20%5BSchool%20name%5D&body=School%20name%3A%20%0D%0ABusiness%20office%20contact%20(name%20and%20title)%3A%20%0D%0AWhere%20to%20send%20the%20W-9%20(email%20or%20mailing%20address)%3A%20%0D%0ANumber%20of%20teams%20registered%3A%20%0D%0AInvoice%20also%20needed%20(yes%2Fno)%3A%20%0D%0APurchase%20order%20number%20(if%20any)%3A%20
```
After saving, click it on the live page: your email app should open with the subject `W-9 request: [School name]` and six lines in the body.

**Fine print (`so-tr-fine`):** `If the button does not open your email, write to <a href="mailto:osuscienceolympiad@gmail.com">osuscienceolympiad@gmail.com</a> with the subject "W-9 request: [School name]".`

**Email picture (`so-tr-mail`, Text tab):**
```html
<p><span>To</span>osuscienceolympiad@gmail.com</p>
<p><span>Subject</span><strong>W-9 request: [School name]</strong></p>
<p>School name:</p>
<p>Business office contact (name and title):</p>
<p>Where to send the W-9 (email or mailing address):</p>
<p>Number of teams registered:</p>
<p>Invoice also needed (yes/no):</p>
<p>Purchase order number (if any):</p>
```
**Section 4 callout (Text tab):**
```html
<p>Questions about a payment</p>
<p>Email <a href="mailto:osuscienceolympiad@gmail.com?subject=Payment%20question%3A%20%5BSchool%20name%5D">osuscienceolympiad@gmail.com</a> with "Payment question" and your school name in the subject. Coaches can find registration details on the <a href="/osuscioly/new/invitational/">Invitational overview</a> and the <a href="/osuscioly/new/invitational/faq/">Coach FAQ</a>.</p>
```

---

## Season facts typed on these pages
Each new season, these get updated by hand: the Divi 5.13.1 variables can't sit in the middle of a sentence. Everything else (Register links, email links) follows the variables automatically. Phase 9's handoff guide repeats this list.

| Fact | Where it's typed |
|---|---|
| Year `2027` | All banner titles that mention it (Overview); Announcements eyebrow; Past updates lead; Events (eyebrows, H2, lead, toggles' "2027 rules", local rules, trial card); Past Tests closing band; FAQ answers; Treasurers intro |
| Date `Saturday, January 23, 2027` | Overview facts; Event Day facts; Treasurers intro |
| Fee `$110 per team` | Overview facts, step 2, closing band; FAQ; Treasurers table |
| Edition `6th annual` | Overview facts (note under Date) |
| Venue / rooms / times (2025 values) | Event Day: almost everything, which is why it carries its own officer note |
| Registration form address (inside sentences) | Overview step 1 link; FAQ "How do we register a team?" |

When Divi is updated to 5.18 or later, these can become variable chips inside the text. Ask before converting.

---

## If something goes wrong
- **A block's colors or sizes are off** (e.g. a key-fact label in black instead of small grey caps): the Text module probably has a preset. Set its preset selector back to **Default** and clear any Design settings you changed on it.
- **A block looks unstyled** (e.g. plain bullet list instead of ticks): open the module → Advanced → Attributes and check the class is spelled exactly (`so-checklist`, not `so-check-list`), with spaces between several classes and nothing else.
- **HTML shows as text on the page:** it was pasted into the Visual tab. Clear the module, switch to the **Text** tab, paste again.
- **Everything below a module disappeared on the live page:** a Code module's embed is broken. Open the Code module and check it ends with `</iframe>`.
- **The subtab bar changed on every page:** that's how Global works. Undo there with Ctrl+Z before saving, or re-edit the Library item.
- **A page lost its password by mistake:** Pages list → Quick Edit → **Password:** the New site password → Update.
- **Wrong layout loaded:** Ctrl+Z, or close without saving (Exit → don't save).

## Checkpoint 5 (Invitational)
Per page (📸 desktop + phone, next to the prototype at the same width):
- [ ] Overview: 8 facts in 4 columns (2 on tablet, 1 on phone); 4 numbered steps with connector lines on desktop; the W-9 callout; framed photo with a tick list; 6 linked cards that lift on hover; dark closing band.
- [ ] Announcements and Past updates: banner, subtab bar (Announcements highlighted on both), intro, and the dashed Phase 6 notes.
- [ ] Event Day: stamp, facts, jump pills (each one scrolls to its section and lands below the sticky bars), timeline with tinted rows, live map, buildings list, steps, impound facts, cards (icon on the left on phones), two boxed checklists, awards, dark contact tiles.
- [ ] Events & Rules: resources list; sticky side list on desktop (static on phones); 23 toggles in 4 groups, each with its grey area tag and "At our tournament" note; local rules; trial card; closing band.
- [ ] Past Tests & Results: usage box; the 2022 card with 19 rows and Test/Key buttons (1 column on tablets, no icons on phones); results table that stacks on phones.
- [ ] FAQ: intro, sticky topic list, 25 toggles in 5 groups, closing band.
- [ ] For School Treasurers: summary table (stacked on phones), 3 cards, the W-9 button opens a pre-filled email, the email picture, questions callout. **No W-9 file anywhere.**

Whole set:
- [ ] On every page the subtab bar marks the current page in red, sticks under the header when scrolling, and scrolls sideways on a phone.
- [ ] Every page is still **Password protected** in the Pages list.
- [ ] Logged in, yellow tags and dashed officer notes show. (Visitors' view is checked in Phase 8.)
- [ ] Old site unchanged in an incognito window.
- [ ] Divi Library: the 3 items from Part A, and nothing else new.

**Next:** [phase-5b.md](phase-5b.md) (About, Get Involved, Contact) uses the same recipe and blocks. Phase 6 fills Announcements and Past updates.
