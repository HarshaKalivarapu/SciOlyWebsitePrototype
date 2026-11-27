# Phase 5: The inner-page system and the Invitational pages

> Written for the final prototype and Divi **5.19.0**.

**What you'll end with:**
- the shared pieces every subtab page uses, built once:
  - a Library layout **New - Subtab page** (the page banner plus one empty content section) that starts every page
  - one **subtab bar** per tab, saved as a **Component** (Invitational first)
  - a Library section **New - CTA band** (the dark closing band)
- **[Recipe: build a subtab page](#recipe-build-a-subtab-page)** and **[Block recipes](#block-recipes)**: how to build each shared block (key facts, numbered steps, open columns, FAQ, closing band…). [phase-5b.md](phase-5b.md) (About, Get Involved, Contact) uses both.
- the **six Invitational pages**, in menu order, each matching its prototype file on desktop and phone: Overview, Payment Details, Events & Rules, Event Day, Past Tests & Results, Invitational FAQ
- the **W-9 request form** (a Google Form that emails the W-9 automatically) on Payment Details
- `05-blocks.css` (final version) and `05-pages-invitational.css` in Custom CSS

**Time:** about 9–10 hours, in several sittings. Part A (shared pieces) takes about 1½ hours. Then: Overview 75 min, Payment Details 90 min (plus 30 min for the Google Form), Events & Rules 45 min, Event Day about 2 hours, Past Tests & Results 30 min, FAQ 75 min.

**Before you start:**
- Checkpoints 4 and **4b** passed:
  - the "New –" variables and presets exist, including **New - Row**, **New - Kicker**, **New - Fact Label** (Phase 4) and the variables **New - Deadline date** / **New - Deadline time** (Phase 4b)
  - `02-base.css`, `03-header-footer.css`, `04-home.css` and a first copy of `05-blocks.css` are pasted in Custom CSS
  - Phase 4b created the five Invitational subpages (**Payment Details**, **Events & Rules**, **Event Day**, **Past Tests & Results**, **Invitational FAQ**), empty and password-protected. Open one with **Pages list → hover the page → Edit With Divi**. Don't create new pages.
- Open the prototype locally: double-click `prototype\invitational.html` (and the other `invitational-*.html` files) in File Explorer. Bottom right: **? Undecided** → **Reset these to defaults**. That panel is prototype-only; we build the defaults.
- Phone = Divi's phone width, **767px and narrower**; tablet = 768–980px. Our CSS switches at the same widths. (The prototype switched at 640px, so between 641 and 767px the two can differ slightly. That's expected.)
- **Names use a plain hyphen**, e.g. `New - Section Intro`, like the ones you made in Phases 2–4.

**Quick reference** (the same as Phase 4):
- **Use a variable in a field:** hover the field → click the small **Dynamic Content** icon → pick the variable by name.
- **A variable inside a sentence** (Divi 5.18+): click in the text exactly where the value goes, then use the Dynamic Content icon. The variable is inserted at the cursor as a small chip, and the typed words stay. The first time you do this (Step 8b), 📸🛑.
- **Phone/tablet value:** hover the setting's name → responsive icon → type the value in the **Phone** (or **Tablet**) row. Always set the **Desktop** value first, with the top bar on Desktop.
- **Hover value:** hover the setting's name → the mouse-pointer icon → the **Hover** row.
- **Add a class:** Advanced → **Attributes** → **+ Add Attribute** → Name `class`, Target Element **Module**, Value e.g. `so-kv`. Several classes go in one value, separated by spaces.
- **Add an id:** the same, with Attribute Name `id`.
- **Admin Label** (the name shown in Layers): **Content → Meta → Admin Label**.
- **Pick an existing preset:** preset selector at the top of the panel → click the preset's **name** (not its ⚙). Never edit a Default (★) preset.
- **Margin Bottom / Margin Top** in a table: Design → **Spacing** → Margin → that side.
- **Type units:** always type the unit, e.g. `0px`, `88px`, never a bare `0`.

---

## Decisions in this phase (and why)

| Piece | How we build it | Why |
|---|---|---|
| **Subtab bar** | A **Menu module** showing a small WordPress menu ("Subtabs - Invitational"), inside a Library section saved as a **Component** ("New - Subtab bar: Invitational"). | WordPress marks the current page's item itself (`current-menu-item`), so there's nothing to set per page. Adding a subtab = adding one menu item. Restyling = editing one Component. (Divi 5.19 calls the old "Global" items Components.) |
| **Page banner** | Part of the Library layout "New - Subtab page" (not a Component: the title differs per page). The crumbs are a **Breadcrumbs module**, so they fill themselves in. The photo is an **Images variable** per tab. | Nothing to retype per page except the title and one line. Changing a tab's photo = changing one variable. |
| **Previous / Next links** | **None.** | They'd be hand-typed links that change whenever a subtab is added or renamed. The sticky subtab bar does the same job. |
| **Closing band** | A **Library section "New - CTA band"** (not a Component), with the **New - Section Dark** preset + class `so-cta-band`. | Its heading, text and buttons differ on every page. The look still lives in one place (the preset + CSS). |
| **Officer notes (`.todo`)** | A Text module with class **`so-todo`** (dashed box). | Our CSS shows it **only to logged-in users**: officers see it, visitors never do. |
| **Placeholder tags (`.placeholder-note`)** | `<span class="so-placeholder-note">…</span>` inside the text. | Same: a yellow tag for logged-in users, hidden from visitors. A bracketed **[TBA]** stays visible, so it must be replaced before launch (Phase 8). |
| **"Undecided" options** in the prototype | **Prototype-only.** We build each option's default: centered numbered steps; Payment Details options in **two columns** (online and by mail); Event Day jump links as the **bordered bar with red ↓ links**, the **numbered** parking key, **What to bring** shown; Past Tests with **five years** posted. | The real site has one version. |
| **Season facts** (year, date, fee, deadline) | **Variables**, also inside sentences (Divi 5.18+): **New - Season Year**, **New - Invitational Date**, **New - Team Fee**, **New - Deadline date**, **New - Deadline time**. Every Register button uses **New - Registration Form**. The facts that stay typed are listed in [Season facts on these pages](#season-facts-on-these-pages). | One edit per season updates every page. |
| **Announcements, Past updates** | **Not part of the site.** No pages and no posts, so there is nothing to build for Phase 6. | Only coaches need updates, and they get them by email. |
| **W-9** | **Never uploaded.** Payment Details embeds a **Google Form** (School Name, Full Name, Email) in the club's Google account. A small **Apps Script** emails the W-9 PDF, kept privately in the club's Drive, to the address entered, and the response sheet logs every request. | Anything in the Media Library is public by its URL. The form answers requests at any hour, with no officer in the loop. |

### Page addresses used in this phase
**Check these once:** Pages list → hover each page → **View**, and look at the address bar. If one differs, use yours everywhere this file shows the address.

| Page | Address (after `https://org.osu.edu`) |
|---|---|
| Invitational (Overview) | `/osuscioly/new/invitational/` |
| Payment Details | `/osuscioly/new/invitational/treasurers/` |
| Events & Rules | `/osuscioly/new/invitational/events/` |
| Event Day | `/osuscioly/new/invitational/event-day/` |
| Past Tests & Results | `/osuscioly/new/invitational/past-tests/` |
| Invitational FAQ | `/osuscioly/new/invitational/faq/` |
| Get Involved (Join the Club) | `/osuscioly/new/get-involved/` |
| Volunteer | `/osuscioly/new/get-involved/volunteer/` |
| Sponsor Us | `/osuscioly/new/get-involved/sponsor/` |
| Contact | `/osuscioly/new/contact/` |

**Typed `/new/` links break at launch**, when `/new` disappears from every address.
- In **Button** link fields, try Divi's page picker first (see [Text link and button pair](#text-link-and-button-pair)).
- Links inside a Text module's text have to be typed. Phase 8 lists them, adds a `/new/*` safety redirect, and fixes them. (Menu items are real page items, so they need nothing.)

---

# Part A: shared pieces (build once)

## Step 1: update the Phase 5 CSS (10 min)
**Where:** Admin → **Appearance → Custom CSS**.

Phase 4 pasted a first copy of `05-blocks.css`. You replace it with the final version, and add `05-pages-invitational.css` after it. (`04-home.css` also gets a small addition for text links to other websites, so you replace it too, first.)

**First, `04-home.css`.** Find the line `/* ----- wp-css/04-home.css START`, select from it down to and including `/* ----- wp-css/04-home.css END ----- */`, and paste `wp-css/04-home.css` over it the same way as in items 1–2 below (Ctrl+A, Ctrl+C in VS Code, Ctrl+V in WordPress). Home looks the same afterwards. If your copy has no `04-home.css START` or `END` line, 📸🛑 the part of Custom CSS where it begins.

1. Find the line `/* ----- wp-css/05-blocks.css START`. Select from it down to and including the line `/* ----- wp-css/05-blocks.css END ----- */`.
   - If your copy has no START/END lines (the first version didn't): select from the line `/* =====…` just above the words `05-blocks.css: shared inner-page blocks` down to the last `}` before the line `/* ===== NEW SITE CSS (so-) END ===== */`.
   - Don't select the NEW SITE CSS END marker itself.
2. In VS Code, open `wp-css/05-blocks.css` → **Ctrl+A**, **Ctrl+C**. Back in WordPress, **Ctrl+V** (this replaces the selection).
3. Click at the end of the `05-blocks.css END` line you just pasted and press **Enter** twice.
4. Paste `wp-css/05-pages-invitational.css` the same way (Ctrl+A, Ctrl+C in VS Code, then Ctrl+V).
5. Check the order from top to bottom:
   - the old site's lines → **START** marker
   - 02 → 03 → 04 → **05-blocks** → **05-pages-invitational**
   - **END** marker, last
   - (Later, phase-5b's `05-pages-about-involved.css` goes after 05-pages-invitational.)
6. Click **Save CSS**. Ignore red ✗ marks in the editor.
7. Check the test page and Home (logged in): they look as before.
8. Check an old page in an incognito window (`https://org.osu.edu/osuscioly/`): unchanged. 📸

**If something goes wrong:** delete the `05-pages-invitational.css` block (its START line to its END line), and Save CSS. Then send me a screenshot.

## Step 2: two small Text presets (10 min)
**Where:** the **test page** in the builder (Pages list → hover **Test - new site (delete later)** → **Edit With Divi**). Hover the last section → blue **+** at its bottom edge → **Regular** → single column. This temporary section is only for making the presets; you delete it at the end.

**Make the preset** (top bar on **Desktop** first):
1. Add a **Text** module in the new section and select it (hover → ⚙). The panel's top must say **Text**.
2. Preset selector at the top of the panel → **Add New Preset**. Never click the ★ or the ⚙ next to "Default".
3. **Content → Preset Settings → Preset name:** the name in the table's first column.
4. Set everything in the table below. A value like "(Phone: 18px)": hover the setting's name → responsive icon → type it in the **Phone** row.
5. **Save Preset**.

Repeat for the second preset, on a second Text module.

| Preset | Settings |
|---|---|
| **New - Section Intro** (the gray line under a section heading; also paragraphs beside a photo) | Design → **Text**: Font variable **New - Body Font**; Weight **Regular** (400); Text Size `18px` (all devices); Text Color variable **New - Muted**; Line Height `1.6em`. Design → **Sizing**: Max Width `680px`. |
| **New - Group Title** (red caps heading over a group of FAQ questions) | Design → **Heading Text** → the **H3** tab: Font **New - Body Font**; Weight **Bold** (700); Text Size `15px`; Letter Spacing `0.12em`; **Uppercase**; Text Color **New - Red**; Line Height `1.2em`. Design → **Spacing**: Margin Bottom `14px`. |

🛑 **New - Group Title**: if the Text module's Design tab has no **Heading Text** group with an **H3** tab, 📸 its list of Design groups and stop.

When done, delete the temporary section (hover its blue outline → 🗑). The presets stay. **Save**.

## Step 3: the banner photo as a variable (5 min)
1. **Where:** any page in the builder → far-left bar → **Variable Manager** (stacked cylinders) → **Images**.
2. Add a new Images variable the way you added variables in Phase 2:
   - Name: `New - Banner: Invitational`
   - Image: upload `prototype/assets/img/page-oval-path.jpg` (a stand-in until the real Invitational photo).
3. **Save Variables**.
4. While the panel is open, check **Text**: **New - Deadline date** reads `Friday, December 4, 2026` and **New - Deadline time** reads `11:59 PM` (Phase 4b). Close the panel.

🛑 If the Images category won't take an upload, skip this step. In Step 6 you'll pick the photo directly instead, and each page keeps its own copy.

## Step 4: the subtab menu (10 min)
**Where:** Admin → **Appearance → Menus** → **create a new menu** (the link next to "Select a menu to edit").

Our pages are password-protected, which counts as published, so the menu editor lists them. The items are **real page items**: they follow the pages when they move at launch, and Divi marks the current page by itself.

1. **Menu Name:** `Subtabs - Invitational`. Leave every **Display location** and **Auto add pages** unticked. **Create Menu**.
2. Left column → **Pages** box → **View All**. Add these 6 **one at a time**, in this order (tick one → **Add to Menu** → untick it → the next). Then open each item (▾) and set its **Navigation Label**:

   | # | Page (under Invitational) | Navigation Label |
   |---|---|---|
   | 1 | Invitational | `Overview` |
   | 2 | Payment Details | `Payment Details` |
   | 3 | Events & Rules | `Events & Rules` |
   | 4 | Event Day | `Event Day` |
   | 5 | Past Tests & Results | `Past Tests & Results` |
   | 6 | Invitational FAQ | `FAQ` |

   If a label starts with "Protected: ", remove that part. All 6 stay at the same level (no sub items). Leave **Title Attribute** empty: the subtab bar shows no gray lines.
3. Check that the menu name box still says **Subtabs - Invitational**, then **Save Menu**.
4. 📸 the menu with its 6 items.

**If you add a subtab later:** add it here **and** in **Main menu (new)** (the header dropdown, Phase 4b Step 3). That's all.

## Step 5: the subtab bar Component (20 min)
**Where:** the test page in the builder. You build the bar here, save it to the Library as a Component, then remove it from the test page. (Saving from a page is the way Phase 4 Step 5g confirmed on 5.19.)

1. Hover the last section → blue **+** at its bottom edge → **Regular** → single column.
2. **Section** (hover → blue ⚙). **No preset.**
   - Content → **Background**: Background Color variable **New - White**.
   - Design → **Layout**: check **Layout Style** says **Flex**; **Vertical Gap** `0px`.
   - Design → **Spacing**: Padding Top `0px`, Bottom `0px` (all devices).
   - Advanced → **Attributes** → `class` / **Module** / `so-subnav`.
   - Advanced → **Scroll Effects**:
     - **Sticky Position:** **Stick to Top** (may read **Top**)
     - **Top Offset:** `0px`
     - **Offset From Surrounding Sticky Elements:** **On** (so it stops under the sticky header instead of behind it)
     - leave the bottom-limit options as they are
   - Content → Meta → **Admin Label:** `Subtab bar - Invitational`
3. **Row**: preset **New - Row**. Admin Label `Subtab bar - row`. Its column: **Vertical Gap** `0px`, Admin Label `Subtab bar - row (col)`.
4. In the column add a **Menu** module (search `Menu`; not Fullwidth Menu):
   - Content → **Menu**: **Subtabs - Invitational**.
   - Content → **Background**: none (transparent).
   - Design → **Layout**: style **Left Aligned**.
   - Admin Label `Subtab menu`.
   - Leave the fonts alone: `05-blocks.css` styles the links (15.5px gray; the current page red with a red underline; one sideways-scrolling line on phones).
5. **Save** the page.
6. **Save it as a Component:** hover the section → in its blue toolbar click **⋮** (or right-click the section) → **Save To Library**. In the **Add to Section Library** window:
   - **Section Name:** `New - Subtab bar: Invitational`
   - **Save To Divi Cloud:** off
   - **Save Individual Items:** both boxes unticked
   - **Save As Component:** **on**
   - click the save button at the bottom
7. Remove it from the test page: hover the section → 🗑. This removes only this copy; the Library keeps the Component. **Save**.
8. Admin → **Divi → Divi Library**: `New - Subtab bar: Invitational` is listed. 📸

🛑📸 Screenshot the **Scroll Effects** group (item 2) the first time. If the names differ, stop and send it. Also 🛑 if Divi asks, when you click 🗑 in item 7, whether to delete the Component everywhere: choose the option that removes only this copy, or Cancel and tell me.

**If the bar sits behind the header when sticky** (you'll see it on the first page, Step 8): **Edit Component** on it, change **Top Offset** to `64px` (Phone `60px`) and **Offset From Surrounding Sticky Elements** to **Off**.

## Step 6: the Library layout "New - Subtab page" (25 min)
This is the starting point for every subtab page: the banner plus one empty content section.

1. **Where:** Admin → **Divi → Divi Library** → **Add New**:
   - **Layout Name:** `New - Subtab page`
   - **Layout Type:** **Layout**
   - **don't** tick Save as Global / Component
   - **Submit**, then **Edit With The Divi Builder** (or **Use The Divi Builder**)
   - **If your screen differs** (no Layout Type, or no builder button): 📸🛑
2. **Section 1: the banner.** The layout starts with one section, row and column. **These starter items are Block**, so first switch each to Flex: select it → Design → **Layout** → **Layout Style: Flex** (section, then row, then column).
   - **Section** settings (**no preset**):
     - Content → **Background** → Background Color variable **New - Second** (it shows while the photo loads).
     - Then the **Image** tab: the variable **New - Banner: Invitational** with the Dynamic Content icon. (If Step 3 was skipped, upload `page-oval-path.jpg` instead.) **Size** Cover, **Position** Center, **Repeat** No Repeat.
     - Design → **Layout**: **Vertical Gap** `0px`.
     - Design → **Spacing**: Padding Top `128px`, Bottom `56px` (Phone: Top `96px`, Bottom `44px`).
     - Advanced → **Attributes** → `class` / **Module** / `so-page-hero`. (05-blocks.css adds the slow zoom and the charcoal fade over the photo.)
     - Admin Label `Banner`.
   - **Row**: preset **New - Row**, Admin Label `Banner - text`. Column: **Vertical Gap** `0px`, Admin Label `Banner - text (col)`.
   - Modules, top to bottom:

   | Module | Admin Label | Preset | Content | Settings on this module |
   |---|---|---|---|---|
   | **Breadcrumbs** (search `Breadcrumbs`) | `Crumbs` | none | Home link text `Home`; separator `/` | Attributes `class` = `so-crumbs` (the CSS sets its size, color and the 18px gap below) |
   | **Heading** | `Page title` | **New - H1** (60 / 48 / 40px) | `Page title` | Design → Heading Text: Text Color variable **New - White**. Design → Spacing: Margin Bottom `12px` |
   | **Text** | `Page line` | **New - Lead** | `One sentence about this page.` | Design → Text: Text Size `19px` on all devices; Text Color `rgba(255,255,255,0.9)` (type it in the color field's text box). Design → Sizing: Max Width `620px` |

   - 🛑📸 The Breadcrumbs module, the first time: screenshot its Content tab. In the builder it should show "Home / …" (it fills in from the page it ends up on).
   - The Text module's own settings override the preset's gray on this one module, which is what we want.
3. **Section 2: an empty content section.** Hover the banner section → blue **+** → **Regular** → single column (Flex already).
   - Section preset **New - Section**. Design → Layout → **Vertical Gap** `0px`. Admin Label `Content`.
   - Row preset **New - Row**, Admin Label `Content - row`; its column **Vertical Gap** `0px`.
   - In it, one **Text** module (no preset) with class `so-todo`, Admin Label `Officer note`, and the text: `Build this page's content here, then delete this note.`
4. **Save**, **Exit**.

The subtab bar is **not** in this layout, because each tab has its own. The recipe adds it right after loading the layout.

## Step 7: the Library section "New - CTA band" (15 min)
**Where:** the test page in the builder. As in Step 5, you build it here and save it to the Library, this time **not** as a Component.

1. Hover the last section → blue **+** → **Regular** → **two equal columns**.
2. **Section**:
   - preset **New - Section Dark**
   - Design → **Layout**: **Vertical Gap** `0px`
   - Design → **Spacing**: Padding Top `64px`, Bottom `64px` (Phone: `48px` / `48px`). This overrides the preset's 84px on this section only.
   - Attributes → `class` / **Module** / `so-cta-band`
   - Admin Label `Closing band`
3. **Row**: preset **New - Row**, Admin Label `Closing band - row`. **Don't set its Layout options**: the CSS puts the text on the left and the buttons on the right, and wraps the buttons below when there's no room.
4. **Left column** (Vertical Gap `0px`, Admin Label `Closing band - text`):
   - **Heading**, preset **New - H2**, Admin Label `Closing H2`, text `Closing heading`. Design → Heading Text → Text Size `34px` (Tablet `30px`, Phone `26px`). Don't change its color: 02-base.css makes text white in dark sections.
   - **Text**, preset **New - Body Text**, Admin Label `Closing line`: `One line under the heading.`
5. **Right column** (Admin Label `Closing band - buttons`): a button pair, exactly as on Home:
   - column class `so-btn-duo so-btn-duo--dark`
   - two **Button** modules, both preset **New - Button On Dark**, Admin Labels `Button 1` / `Button 2`, texts `Button 1` / `Button 2`
   - nothing else in the column
   - The first button is white-filled with an arrow; hovering the second moves the fill to it. On phones both go full width.
6. **Save** the page. Then hover the section → **⋮** → **Save To Library**:
   - **Section Name:** `New - CTA band`
   - **Save To Divi Cloud:** off; **Save Individual Items:** unticked
   - **Save As Component:** **off** (its words differ on every page)
   - save
7. Remove it from the test page (hover → 🗑). **Save**.

✅ **Checkpoint A:**
- Divi Library lists `New - Subtab bar: Invitational` (Section, Component), `New - Subtab page` (Layout) and `New - CTA band` (Section, not a Component).
- Appearance → Menus has `Subtabs - Invitational` with 6 items and no location ticked.
- The test page has no leftover sections from Steps 2, 5 and 7.

---

## Recipe: build a subtab page
Use this for every subtab page. The page steps later say what goes into the content.

**1. Open the page.**
**Where:** Pages list. Check the page says **— Password protected** and sits under the right parent (Phase 4b did this). Hover it → **Edit With Divi**.
- If the builder opens a start screen (choices like *Build From Scratch* / *Choose a Layout*), choose **Build From Scratch** (or close the window).

**2. Load the layout.**
1. Top bar of the builder → the **Add Layout** icon (a grid/layout icon; hover the icons to find "Add Layout" or "Load From Library").
2. Choose **Saved Layouts** (the tab may be called *Your Saved Layouts*) → click **New - Subtab page** → **Use This Layout**.
3. If a **Replace Existing Content** box shows, leave it ticked (the page is empty anyway).

🛑📸 The first time, screenshot the Add Layout window before clicking anything.

**3. Add the subtab bar.**
1. Hover the **Banner** section. A blue **+** appears on its bottom edge (Add Section). Click it.
2. Choose the **Add From Library** tab → click **New - Subtab bar: Invitational** (or the About / Get Involved one) → **Use This Section** (or the item's name; 🛑📸 the first time).
3. It appears between the banner and the content, marked as a Component (a different outline color or badge).
4. **Don't change it here.** A change to it changes it on every page. To restyle it: select it → **Edit Component**.

**4. Fill the banner.**
- **Page title** (Heading): the page's banner title (the prototype's `<h1>`).
- **Page line** (Text): the banner's one line.
- The **Crumbs** fill themselves in from the page titles:
  - until launch they read *Home / New site / Invitational / Event Day*; after launch, *Home / Invitational / Event Day*
  - "Home" links to the site's current front page (the old home) until launch
- Different tab? Change the **Banner** section's background image to that tab's banner variable.

**5. Build the content.**
- Delete the `Officer note` (so-todo) module in the **Content** section.
- **The Content section is the page's first section.** Set its preset and Admin Label from the page's table, and rename its row.
- Work down the prototype page: one prototype `<section>` = one Divi **section**.
- **A new section:** hover the last section → blue **+** at its bottom edge → **Regular** → the column structure the table gives (single column if it says nothing). Then, every time:
  1. preset **New - Section** (white), **New - Section Surface** (gray) or **New - Section Dark**
  2. Design → **Layout** → **Vertical Gap** `0px` (otherwise Divi puts 60px between its rows)
  3. **Admin Label** from the table; `class` and `id` attributes if the table gives them
  4. its row: preset **New - Row** + the row's Admin Label; each column: **Vertical Gap** `0px` + its Admin Label
- **A new row in a section:** hover the row above → green **+** at its bottom edge → the column structure. Preset **New - Row**.
- **Admin Labels for columns:** a one-column row's column is labeled with the row's label plus ` (col)`, e.g. `Key details - grid (col)`. Columns of multi-column rows get the labels in the tables.
- **Spacing:** every column has Vertical Gap `0px`, so modules sit tight. The gaps come from the presets (the eyebrow's 18px, the headings' half-line), the CSS, and the **Margin Bottom / Margin Top** values in the tables.
- The presets bring their own classes (`so-section`, `so-section-surface`, `so-section-dark`). Two white sections in a row share one gap automatically.
- **Adding our class to a section that has a preset** (e.g. `so-ed-sec` on Event Day): add it as usual with Attributes → `class`.
  - 🛑 The first time, check the page source (View page → Ctrl+U → Ctrl+F `so-ed-sec`). The section must have **both** classes: the preset's (`so-section` or `so-section-surface`) and ours. If the preset's class is gone, tell me.
- **Jump targets:** when a prototype section or block has an `id` (e.g. `id="schedule"`), give the Divi section (or row) Advanced → Attributes → Attribute Name `id`, Value `schedule`. Links like `#schedule` then scroll to it.
- **Fade-in (optional):** the prototype fades blocks up as you scroll. In Divi: select a row or column → Design → **Animation**, with the values from Phase 4 Step 10 (Slide, Bottom, `800ms`, Intensity `10%`, Starting Opacity `0%`, Ease-Out, Once), delays `0`, `100`, `200ms` for neighbors. Skip it if you're short on time; it's cosmetic.

**6. Add the closing band (if the prototype page has one).**
1. Hover the last content section → blue **+** → **Add From Library** → **New - CTA band**.
2. Change its heading, line, both button texts and both button links (see [Closing band](#closing-band-so-cta-band)).
3. It's not a Component, so this only changes this page.

**7. Save and check.**
1. **Save**. Then **Exit**, to see the real page.
2. In another tab, the Pages list must still say **— Password protected** next to the page.
3. 📸 **Desktop**: the whole page (zoom the browser out to 50% to fit it in one or two shots), next to the prototype file.
4. 📸 **Phone**: Chrome or Edge → **F12** → **Ctrl+Shift+M** → **iPhone 12 Pro** (390px wide) → reload. Compare with the prototype at the same width. (The builder's phone preview doesn't run every script; always check phones this way.)
5. Check the subtab bar: this page's name is red and underlined; on the phone the bar scrolls sideways.
6. Yellow tags and dashed officer notes show to you, because you're logged in. Visitors only get the password box. Anyone who enters the password, including officers reviewing, is logged out, so they **don't** see the yellow notes. That's why Phase 8 checks every placeholder while logged in.

---

## Block recipes
Each block below says which Divi modules to use, which preset or class to give them, and what the content looks like. The page steps link here by heading. Who styles what:
- `05-blocks.css`: the block classes below
- `04-home.css`: a few shared ones (`so-btn-duo`, `so-text-link` and `so-text-link--ext`, the `so-split` grid, the `so-paths-cols` columns, the `so-section-head--row` layout, the Number Counter suffixes)
- `02-base.css`: the classes the presets add themselves (`so-section`, `so-section-surface`, `so-section-dark`, `so-eyebrow`, `so-card`, `so-faq`)

**Presets vs. classes (important).** Divi prints a Text preset's colors with `!important`, so our CSS can't recolor the paragraphs inside a Text module that has one. So:
- A **Text module that carries one of our block or page classes** (`so-kv`, `so-callout`, `so-ed-note`, …) gets **no preset**: leave its preset selector on Default and don't change any of its Design settings. Our CSS styles it completely.
- A plain paragraph uses a preset (**New - Body Text**, **New - Lead**, **New - Section Intro**) and no class.
- Exceptions are spelled out where they happen (`so-text-link`, `so-checklist`, `so-intro-center__more`, the FAQ group titles).

**Typing HTML into a Text module.** Some blocks give you HTML to paste.
1. Text module → Content → **Text** → switch the editor to its **Text** tab (not **Visual**).
2. Paste. Switch back to Visual only to look.
3. Keep each list item on one line, and don't leave empty lines inside a list.
4. A **variable** can't be typed as HTML. Where a table shows `[New - …]`, type the words in the **Visual** tab and insert the variable at that spot (Quick reference).

🛑 The first time, 📸 the editor with its two tabs. If there's no Text tab, look for a **</>** or **HTML** button.

**Grid containers.** Key facts, key dates, steps, cards and numbers are laid out by our CSS as a grid, with a tablet (980px) and a phone (767px) version. The **container** gets the class:
- usually the **column** (a row with one column, holding only those modules), or
- a **Group** module (search `Group`), when the column also holds other things, like a note below. Put the modules inside the Group.

Don't set Divi's own Layout options on a container that has one of these classes.

### Section heading (so-section-head)
The eyebrow + H2 + gray line at the top of most sections (prototype `.section-head`). Same as on Home (Phase 4).
- Its own **row**: preset **New - Row** + class `so-section-head`, Admin Label `<Section> - heading`. Its column: **Vertical Gap** `0px`. The CSS leaves exactly 48px below the last line and keeps it 680px wide.
- Modules (some sections have no intro):

  | Module | Admin Label | Preset |
  |---|---|---|
  | Text | `Eyebrow` | **New - Eyebrow** |
  | Heading | `H2` | **New - H2** |
  | Text | `Intro` | **New - Section Intro** |

- **With buttons or a link on the right** (prototype `.section-head--row`):
  - the row gets `so-section-head so-section-head--row` and **two columns**
  - left column: eyebrow + H2
  - right column: a button pair (`so-btn-duo so-btn-duo--light`) or a text link (`so-text-link`)
  - the CSS in 04-home.css lines them up at the bottom right, and wraps them below on phones

### Two columns (so-cols-2)
Two columns side by side that stack on tablets and phones. **No class**: Divi's own row settings do it. Each page table gives the four values: structure, gap, alignment, stacked gap.
1. Add the row with the **column structure** from the table (e.g. **1/2 + 1/2**, **2/5 + 3/5**, **3/5 + 2/5**, **1/4 + 3/4**: hover the shapes in the picker). Preset **New - Row**.
2. Row → Design → **Layout**: Layout Style **Flex**; **Horizontal Gap** (the table's gap, e.g. `80px`); **Align Items** (the table's alignment: **Start**, **Center** or **Stretch**); **Layout Wrapping** **Wrap**; **Vertical Gap**: with the **Tablet** icon, the table's stacked gap (e.g. `36px`).
3. **Stack on tablets:** select each column → Design → **Sizing** → **Width**: click the responsive icon → **Tablet** row `100%`. (Phone inherits it.)
4. Check with the builder's tablet icon (top bar): the columns are one under the other. 🛑📸 the first time, with the row's Layout group open.

### Long text (so-prose)
- **Text** module, **no preset**, class `so-prose`. Write normally (paragraphs, H3, bullet lists). The CSS sets it 720px wide, gray 18px text, and list spacing.

### Lead paragraph (so-lead)
- **Text** module, preset **New - Lead** (20px gray, 18px on phones, max 720px). No class.

### Key facts (so-kv)
Prototype `.kv`: label/value pairs in a ruled grid, with a 2px dark rule on top and a thin rule under each fact.
- Container (column or Group), class `so-kv` (3 across), `so-kv so-kv--2` (2 across) or `so-kv so-kv--4` (4 across; 2 on tablets). All become 1 across on phones.
- **One Text module per fact, no preset**, Admin Label `Fact - <label>`. Type short paragraphs (Enter between them):
  1. the label (`Date`): the CSS makes it small gray caps
  2. the value (`Saturday, January 23, 2027`, or a variable): bold
  3. optional note (`Our 6th annual invitational`): small gray
- To add a fact: duplicate a fact's Text module (⧉) and change the text.

### Key dates with red bars (so-key-dates)
Prototype `.ov-end__dates` / `.tr-facts`: two facts side by side, each with a 3px red bar on its left, a small gray caps label and a serif value (24px, phones 21px). The first fact is only as wide as its value, so a long date fits on one line. Between 981 and 1199px wide, and on phones, they stack.
- Container: the **column** (or a Group), class `so-key-dates`.
- **Two Text modules, no preset.** In each, type in the **Visual** tab, Enter between lines:
  - line 1: the label (`Entry fee`)
  - line 2 and any more lines: the value, each line on its own (`[New - Deadline date]`, then `at [New - Deadline time]`)

### Cards (so-cards, so-card)
Prototype `.cards` / `.card`: white boxes with a thin border and a red top edge.
- Container class `so-cards` (3 across), `so-cards so-cards--2`, or `so-cards so-cards--4`. Tablets: 2 across, phones: 1.
- **One Blurb module per card**, preset **New - Card**. The preset gives the border, padding, fonts and the icon disc.
  - **Title**: the card heading.
  - **Body**: paragraphs.
  - **Icon (optional):** Content → **Image & Icon** → Use Icon **On**, pick an icon. The preset colors it.
- **Small red label above the title** (prototype `.card__kicker`): give the Blurb class `so-card--kicker` and type the label as the **first line of the body**. The CSS moves it above the title.
- **Whole card is a link:** Blurb → Content → **Link** → Module Link URL, and class `so-card--link`: the card lifts on hover, and the body's last line (e.g. `View events →`, typed as plain text) turns red.

### Numbered steps (so-steps)
Prototype `.steps`, **centered** on every page: a red numbered circle above each step's centered title and text, with a thin line running between the circles. Tablets: 2 across, no lines. Phones: 1 across.
- Container class `so-steps` (3 across), `so-steps so-steps--2` or `so-steps so-steps--4` (4 across).
- **One Text module per step, no preset**, Admin Label `Step <n> - <short title>`. Content (Text tab): an `<h3>` (the title, 20px), then a `<p>` (gray). Links inside the paragraph are typed `<a href="…">…</a>`.
- The numbers come from the CSS, in order. Reordering the modules renumbers them.

### Open columns (so-paths-cols)
Prototype `.paths-cols` / `.pc` (Home's "Start here"): columns with no box, a 2px dark rule across the top and thin dividers between them. They stack on tablets and phones with thin rules between. The CSS is in 04-home.css (the grid) and 05-blocks.css (the two-column version).
- **Row**: preset **New - Row** + class `so-paths-cols`, **three equal columns**. Don't set the row's Layout options.
- **Two columns** (prototype `.paths-cols--2`): the row gets both classes `so-paths-cols so-paths-cols--2` and **two equal columns**. Everything else is the same. (Payment Details adds a third class for wider gaps; see Step 9.)
- Each column: **Vertical Gap** `0px`, then, as on Home (Phase 4 Step 8):

  | Module | Admin Label | Preset | Settings on this module |
  |---|---|---|---|
  | Text (who it's for) | `Who` | **New - Kicker** | |
  | Heading (title) | `Title` | **New - H3** | **Text Size** `24px` |
  | Text (description) | `Text` | **New - Body Text** | **Text Color** variable **New - Muted**. **Margin Bottom** `18px` |
  | Text (link) | `Link` | **New - Body Text** | Attributes `class` = `so-text-link` (adds the arrow). Content: the link as HTML in the Text tab |

- Build the first column completely. For the others, copy its modules: hover a module → ⧉ → drag the copy into the next column. Don't duplicate the column itself.
- **A column without a link** (it ends with the text): keep the Text module's Margin Bottom `18px` anyway. The CSS removes the bottom margin of each column's last module, as in the prototype.

### Centered opening (so-intro-center)
Prototype `.intro-center` (Sponsor Us's opening section): the eyebrow, H2, a lead paragraph and a shorter gray line, all centered in an 820px-wide column, then the button pair centered below them.
- **Row**: preset **New - Row**, one column. The **column** gets class `so-intro-center` and **Vertical Gap** `0px`. Don't set the row's or the column's Layout options.
- Modules, top to bottom:

  | Module | Admin Label | Preset | Settings on this module |
  |---|---|---|---|
  | Text | `Eyebrow` | **New - Eyebrow** | |
  | Heading | `H2` | **New - H2** | |
  | Text | `Lead` | **New - Lead** | |
  | Text | `More` | **New - Body Text** | **Text Color** variable **New - Muted**. Attributes `class` = `so-intro-center__more` (an exception to the preset rule: the class only sets its 640px width) |
  | Group | `Buttons` | none | the two Buttons of a [button pair](#text-link-and-button-pair). Attributes `class` = `so-btn-duo so-btn-duo--light so-intro-center__actions`. No Layout options |

- The CSS centers every line (the eyebrow's red dash stays before its word), keeps the lead 720px and the gray line 640px wide, and puts the buttons 36px below the text, centered, 28px apart.
- 🛑 The first time, check the real page: if a line still sits on the left, set that one module's **Design → Text → Text Alignment** to **Center** (on the Heading module the alignment buttons are in **Design → Heading Text**), and tell me which module it was.

### FAQ (so-faq)
Prototype `.faq` / `.faq-group`. Built like the sample FAQ on the test page (Phase 2): **Toggle** modules (not Accordion) with preset **New - FAQ**.
- The **column** holding the questions: **Vertical Gap** `0px`, so the toggles touch.
- **One Toggle per question**, preset **New - FAQ** (it adds class `so-faq` itself), Admin Label `Q: <the question's first words>`:
  - **Title**: the question
  - **Body**: the answer (Text tab, so the links are real `<a>` links)
  - Content → **State**: **Close**
- **Several groups in one column:** put a group heading before each group's toggles, in the same column. Heading = **Text** module, preset **New - Group Title**, its text set as **Heading 3** (in the Visual tab: select the line → the paragraph dropdown → **Heading 3**).
- 02-base.css draws the dark rule above each group's first toggle; 05-blocks.css adds 56px before the next group's heading.
- Don't put the toggles inside a Group, and don't add `so-faq` by hand. Don't use the Accordion module: it always keeps one item open.

### Notice box (so-callout)
Prototype `.callout`: a gray box with a red left edge.
- **Text** module, **no preset**, class `so-callout`. For the charcoal edge (prototype `.callout--info`): `so-callout so-callout--info`.
- Content: the **first paragraph is the bold title** (just type it as a normal line), then the body.
- In a gray section (New - Section Surface) it turns white automatically.

### Schedule (so-schedule)
Prototype `.schedule`: time on the left, title and details on the right, under a 2px dark rule.
- **Text** module, **no preset**, class `so-schedule`. Content (Text tab), one line per row:
  ```html
  <ol>
  <li><span>September</span><span><strong>First general meeting</strong> Learn about the club and pick your roles.</span></li>
  </ol>
  ```
  First `<span>` = the time (red), second `<span>` = **title** + optional details (gray). On phones the time sits above.

### Table (so-table)
Prototype `.table-wrap` + `.table`.
- **Text** module, **no preset**, class `so-table`, containing a normal table (Text tab) with `<thead>` and `<tbody>`. Header cells `<th>` get the gray caps style. The module itself is the rounded frame, and it scrolls sideways on narrow screens.
- **TablePress** is available but not needed. Our tables are short and officers can edit them as text.

### Closing band (so-cta-band)
Prototype `.cta-band`: the dark band at the end of a page, text left and buttons right.
- Insert the Library section **New - CTA band** ([recipe](#recipe-build-a-subtab-page) step 6). Its look comes from the preset **New - Section Dark** (white text via 02-base.css) + class `so-cta-band`.
- Change, in Layers (Page › Closing band › Closing band - row):
  - **Closing H2**: the heading
  - **Closing line**: one short sentence that points to the buttons. On every page that asks visitors to reach out, it is `Contact us, and a member of our team will help you out.` No closing band has an email address in its text.
  - **Button 1** / **Button 2**: Button Text and Button Link URL (see [Text link and button pair](#text-link-and-button-pair)). Change their Admin Labels to the button texts.
- **Only one button** (the FAQ page): delete **Button 2** (hover → 🗑). Keep the column's class: the single button stays white-filled with its arrow.
- On tablets the buttons wrap below the text when there's no room; on phones they're full width.

### Gray band (so-section-surface)
Prototype `.section--surface`.
- Section preset **New - Section Surface**. The preset adds the class `so-section-surface` itself, so there's nothing else to set.
- Two white sections in a row share one gap automatically (02-base.css).

### Officer notes and placeholders (so-todo, so-placeholder-note)
Prototype `.todo` and `.placeholder-note`.
- **Officer note** (`.todo`, the dashed box): a **Text** module, **no preset**, class `so-todo`, Admin Label `Officer note`.
  - It shows a dashed box labeled "OFFICER NOTE · hidden from visitors" **only to logged-in users**. Visitors never see it, not even after launch.
  - Delete it once the officers have done what it says.
- **Placeholder tag** (`.placeholder-note`, the small yellow label): inside any text (Text tab), wrap it like this: `<span class="so-placeholder-note">Placeholder: confirm the date</span>`. Also shown only to logged-in users.
- **The rule:** a placeholder fact is always either in **[square brackets]** (`[TBA]`) or followed by a yellow tag. Before launch, every `[` … `]` and every yellow tag gets resolved (Phase 8 checklist).

### Checklist (so-checklist)
Prototype `.checklist`: red round ticks. Same as on Home.
- **Text** module, preset **New - Body Text**, class `so-checklist` (an exception to the preset rule: the CSS only swaps the bullets). Type a normal **bulleted list**.

### Numbers (so-stats)
Prototype `.stats` / `.stat` on a light background (About → Impact). The dark version is on Home.
- Container class `so-stats`: 4 across, 2 on tablets and phones, with dividers.
- **One Number Counter per number**, preset **New - Stat**, exactly as on Home (Phase 4 Step 7): Percent Sign **off**, and class `so-stat--plus` for a "+" after the number (`so-stat--th` for "th").

### Image + text (so-split)
Prototype `.split` + `.framed`: a photo with a red offset frame next to text. Same as Home's "Who we are".
- **Row**: preset New - Row + class `so-split`, **two equal columns**. 04-home.css sets the 80px gap (56px below 1100px), centers them and stacks them on tablets, so don't set Layout options.
- Photo column: **Image** module, class `so-framed` (the CSS draws the frame and crops to 4:3.2). Fill in its **Alt Text**, unless it's purely decorative.
- Text column (**Vertical Gap** `0px`): eyebrow, H2, paragraphs with preset **New - Section Intro** (18px gray), and a checklist or button as needed.

### Button row (so-btn-row)
Prototype `.ev-btns`: two ordinary buttons side by side (one red, one outline), full width on phones. Not a pair: hovering one doesn't move the fill.
- A **Group** module, class `so-btn-row`, Admin Label `Buttons`. Group → Design → **Layout**: Layout Style **Flex**, **Layout Direction** **Row**, **Layout Wrapping** **Wrap**, **Horizontal Gap** `14px`, **Vertical Gap** `14px`.
- Inside: the **Button** modules with the presets the page names. The CSS only makes them full width on phones (Divi caps a button at its text width).

### Text link and button pair
- **Text link** (prototype `.text-link`, "Events & Rules →" on its own line): a **Text** module, preset **New - Body Text**, class `so-text-link`, containing just the link as HTML (Text tab), e.g. `<a href="/osuscioly/new/invitational/events/">Events &amp; Rules</a>`.
  - **Don't type an arrow**: 04-home.css adds it.
  - **A text link to another website** (prototype: the link shows ↗, an arrow out of a box, e.g. "Ohio Science Olympiad volunteers"): give the Text module both classes `so-text-link so-text-link--ext`, and type `target="_blank" rel="noopener"` in the link, e.g. `<a href="https://ohso.osu.edu/participate/volunteer" target="_blank" rel="noopener">Ohio Science Olympiad volunteers</a>`. The CSS swaps the → for the ↗ on the links that open in a new tab, so a link to our own pages in the same module keeps its → (Our Impact's row 03). The same two classes work on a Blurb (Volunteer's tournament cards). Only where the prototype shows ↗: some links that open a new tab keep the plain arrow (Home's "See more on Instagram", Event Day's "Search on Google Maps").
  - **Don't use Content → Link → Module Link URL:** it makes the module clickable by script, with no real link, so the arrow CSS, the keyboard and screen readers don't see it.
- **Button pair** (prototype `.btn-duo`), as on Home:
  - a column holding **exactly two** Buttons, with class `so-btn-duo so-btn-duo--light` (white or gray background; both Buttons preset **New - Button Outline**) or `so-btn-duo so-btn-duo--dark` (dark background; both **New - Button On Dark**)
  - the first button is the filled one
  - if the column holds other modules too, put the two Buttons in a **Group** and give the Group the classes (no Layout options on that Group). 🛑 The first time (Overview, Step 8d), check that the hover swap works in a Group.
- **A single button**: a Button module with preset **New - Button Red** or **New - Button Outline**, as the page says.
- **Register buttons:** Button → Content → **Link** → Button Link URL → the Dynamic Content icon → **New - Registration Form**; Link Target **In The New Tab**.
- **Links to other websites** (soinc.org, scioly.org): Link Target **In The New Tab**, and on that one module change the button icon to an "external" arrow ↗ (Design → Button → Icon; search `external`), as Phase 2 Step 5 says.
- **Links to our own pages** (Button):
  1. First try the field's Dynamic Content icon. If it offers a page link where you choose a page (something like *Post/Page Link* or *Link to page*), use it: it follows the page when its address changes at launch. 🛑📸 the first time.
  2. Otherwise type the address from the table at the top.
  3. Links inside a Text module's text are always typed.

  Phase 8 catches every typed `/new/` link (a search, a `/new/*` safety redirect, then a fix-up pass).

### Inline links (no class)
Links typed inside a paragraph, a list or a toggle answer (prototype: plain links) are red, semi-bold and underlined with a thin line that thickens on hover. 02-base.css and 05-blocks.css do this by themselves; there's nothing to set.

---

# Part C: the Invitational pages

Build them in menu order. Overview first: it uses the most blocks, so if a block looks wrong there, we fix the CSS once before the other pages.

**Common to all six:** follow the [Recipe](#recipe-build-a-subtab-page) with subtab bar **New - Subtab bar: Invitational** and banner photo **New - Banner: Invitational**.

**How to read the page tables:**
- Each section has a short table of its rows, then a module table per row. "Heading row" means the [Section heading](#section-heading-so-section-head) recipe with the values given.
- **Admin Label** is set on every section, row, column and module (Content → Meta). Columns of one-column rows: the row's label + ` (col)`.
- Text marked **(Text tab)** is HTML to paste. `[New - …]` means "insert that variable here" (Visual tab).
- A Text module that gets one of our `so-…` classes has **no preset**, unless the table names one.

## Step 8: Overview (75 min)
**Where:** Pages list → hover **Invitational** → **Edit With Divi**. **Prototype:** `invitational.html`, `assets/pages/invitational.css`.

### 8a. Banner
Recipe steps 1–4. Then:
- **Page title:** `The ` + **[New - Season Year]** + ` Ohio State Invitational`. Click after "The ", insert the variable, then type the rest (Quick reference). 📸🛑 **This is the first variable inside a sentence**: screenshot the field. If the variable replaced the whole title instead, Ctrl+Z, type `The 2027 Ohio State Invitational`, and tell me.
- **Page line:** `What the tournament is, the key details, and how to register your team.`
- The crumbs read *Home / New site / Invitational*.

Sections, top to bottom:

| # | Section (Admin Label) | Preset | Attributes |
|---|---|---|---|
| 1 | `About the tournament` | New - Section (the layout's Content section) | |
| 2 | `Key details` | New - Section Surface | |
| 3 | `How registration works` | New - Section | `id` = `ov-register` |
| 4 | `Ways to support` | New - Section Surface | |
| 5 | `Closing band` | (Library section New - CTA band) | |

### 8b. Section 1: About the tournament
1. Select the **Content** section → Admin Label `About the tournament` (preset stays **New - Section**). Delete the `Officer note`.
2. Its row: Admin Label `About - split`; Attributes `class` = `so-split`. Change it to **two equal columns**: row ⚙ → the column-structure icon (or right-click → Change Column Structure) → **1/2 + 1/2**. 🛑📸 if you can't find it: then delete the row and add a new two-column row instead.
3. **Left column** (Admin Label `About - photo`): **Image** module, Admin Label `About - photo`, class `so-framed`. Image: **osu-university-hall.jpg** (uploaded in Phase 4). Alt Text `University Hall on Ohio State's campus`. It's a stand-in for a photo of teams competing.
4. **Right column** (Admin Label `About - text`, **Vertical Gap** `0px`):

| Module | Admin Label | Preset | Content |
|---|---|---|---|
| Text | `Eyebrow` | **New - Eyebrow** | `About the tournament` |
| Heading | `H2` | **New - H2** | `What is the Ohio State Invitational?` |
| Text | `About - text` | **New - Section Intro** | three paragraphs, below |

Paragraphs (Enter between them):
1. `The Ohio State Invitational is a one-day Science Olympiad tournament for high school teams, held each winter on Ohio State's Columbus campus. It is hosted by Science Olympiad at Ohio State, a student organization at the university.`
2. `Science Olympiad is a national team competition in science, technology, engineering and math for middle and high school students. Teams of up to 15 students compete across a full set of events: some are written tests, some are hands-on labs, and some ask students to design and build a device ahead of time. High school teams compete in Division C, the division the Invitational hosts.`
3. `The Invitational follows Science Olympiad's national rules for the current season, and every event has an original test. Because it takes place before the regional and state tournaments, it gives teams a full day of competition under real tournament conditions as they prepare for both.`

### 8c. Section 2: Key details
1. Hover section 1 → blue **+** → **Regular** → single column. New-section checklist (Recipe step 5): preset **New - Section Surface**, Vertical Gap `0px`, Admin Label `Key details`.
2. **Heading row** (Admin Label `Key details - heading`, class `so-section-head`): Eyebrow `This year's tournament` · H2 `Key details` · no intro.
3. **Row** `Key details - grid` (one column). Its **column**: class `so-kv so-ov-facts` (3 across, 1 on phones; the values are 19px, phones 17.5px). Six [Key facts](#key-facts-so-kv) Text modules, no preset, two lines each (Visual tab, Enter between):

| Admin Label | Line 1 (label) | Line 2 (value) |
|---|---|---|
| `Fact - Date` | `Date` | **[New - Invitational Date]** |
| `Fact - Location` | `Location` | `Ohio State's Columbus campus` |
| `Fact - Division` | `Division` | `Division C (high school)` |
| `Fact - Events` | `Events` | `23 events` |
| `Fact - Entry fee` | `Entry fee` | **[New - Team Fee]** |
| `Fact - Teams per school` | `Teams per school` | `Up to 2` |

### 8d. Section 3: How registration works
1. New section below: preset **New - Section**, Vertical Gap `0px`, Admin Label `How registration works`, Attributes `id` = `ov-register`.
2. **Heading row** `Registration - heading`: Eyebrow `Registration` · H2 `How registration works` · Intro `Registration is completed online. After you register, we send payment, confirmation and tournament day information by email.`
3. **Row** `Registration - steps` (one column). Column class `so-steps` (3 across). Three [Numbered steps](#numbered-steps-so-steps) Text modules, no preset (Text tab):

   `Step 1 - Register`:
   ```html
   <h3>Register your teams</h3><p>Register each team using our <a href="https://forms.gle/yP8EdqAqbEzgXrN56" target="_blank" rel="noopener">registration form</a>. A school may register up to two teams. Registration closes at the deadline below, or earlier if every spot is filled.</p>
   ```
   `Step 2 - Pay`:
   ```html
   <h3>Pay the entry fee</h3><p>You may view the acceptable forms of payment <a href="/osuscioly/new/invitational/treasurers/#tr-options">at the following link</a>. If your school needs our W&#8209;9 to process the payment, you may <a href="/osuscioly/new/invitational/treasurers/#tr-w9">request a copy here</a>.</p>
   ```
   `Step 3 - Confirmation`:
   ```html
   <h3>Look out for confirmation</h3><p>We must receive your payment by the same deadline for your team's spot to be confirmed. Spots are limited and confirmed on a first-come, first-served basis.</p>
   ```
4. **Row** `Registration - end`: a [Two columns](#two-columns-so-cols-2) row, **1/2 + 1/2**, Horizontal Gap `80px`, Align Items **Center**, stacked gap `36px`. Also on the row:
   - Design → **Border**: Border Width on the **Top** side only `1px`, color variable **New - Line**, style Solid
   - Design → **Spacing**: Margin Top `72px` (Phone `56px`); Padding Top `48px` (Phone `36px`)
   - **Left column** (Admin Label `Registration - dates`): class `so-key-dates`. Two [Key dates](#key-dates-with-red-bars-so-key-dates) Text modules, no preset (Visual tab, Enter between lines):

     | Admin Label | Line 1 | Line 2 | Line 3 |
     |---|---|---|---|
     | `Fact - Entry fee` | `Entry fee` | **[New - Team Fee]** | |
     | `Fact - Deadline` | `Deadline` | **[New - Deadline date]** | `at ` **[New - Deadline time]** |

   - **Right column** (Admin Label `Registration - go`, **Vertical Gap** `0px`):

     | Module | Admin Label | Preset | Content | Settings on this module |
     |---|---|---|---|---|
     | Heading | `Ready - H3` | **New - H3** | `Ready to register?` | Text Size `24px` (Phone `22px`) |
     | Text | `Ready - line` | **New - Body Text** | `Complete the registration form for each team, then send payment by the deadline to confirm your spot.` | Text Color **New - Muted**; Max Width `520px`; Margin Bottom `26px` |
     | Group | `Ready - buttons` | none | the two Buttons below | Attributes `class` = `so-btn-duo so-btn-duo--light`. No Layout options |

     Buttons in the Group, both preset **New - Button Outline**:

     | Admin Label | Button Text | Button Link URL | Link Target |
     |---|---|---|---|
     | `Register your team` | `Register your team` | variable **New - Registration Form** | **In The New Tab** |
     | `Payment Details` | `Payment Details` | page link to Payment Details, or `/osuscioly/new/invitational/treasurers/` | same tab |

   🛑 Check on the real page that **Register your team** is red-filled with an arrow and that hovering **Payment Details** moves the fill (the first [button pair](#text-link-and-button-pair) in a Group).

### 8e. Section 4: Ways to support the Invitational
1. New section: preset **New - Section Surface**, Vertical Gap `0px`, Admin Label `Ways to support`.
2. **Heading row** `Ways - heading`: Eyebrow `Get involved` · H2 `Ways to support the Invitational` · no intro.
3. **Row** `Ways - columns`: [Open columns](#open-columns-so-paths-cols), class `so-paths-cols`, three equal columns:

| Column (Admin Label) | Who | Title | Text | Link (Text tab) |
|---|---|---|---|---|
| `Ways - sponsor` | `Businesses & organizations` | `Sponsor the tournament` | `Sponsors help us host the Invitational each year and keep it affordable for schools.` | `<a href="/osuscioly/new/get-involved/sponsor/">Sponsor Us</a>` |
| `Ways - join` | `OSU students` | `Join the club` | `Ohio State students can join Science Olympiad at Ohio State and help plan and run the tournament.` | `<a href="/osuscioly/new/get-involved/">Join the Club</a>` |
| `Ways - volunteer` | `Volunteers` | `Help on tournament day` | `Volunteers supervise events, proctor tests and guide teams around campus on the day of the tournament.` | `<a href="/osuscioly/new/get-involved/volunteer/">Volunteer</a>` |

### 8f. Section 5: Closing band
Recipe step 6, then ([Closing band](#closing-band-so-cta-band)):
- **Closing H2:** `Bring your team to Ohio State`
- **Closing line:** `Register your teams online, or contact us with any questions about the tournament.`
- **Button 1:** `Register your team`, variable **New - Registration Form**, **In The New Tab**. Admin Label `Register your team`.
- **Button 2:** `Contact us`, page link to Contact or `/osuscioly/new/contact/`. Admin Label `Contact us`.

### 8g. Check, then send me the source
Recipe step 7. Compare with `invitational.html`:
- Desktop: framed photo left, three gray paragraphs right; six facts in 3 columns under a dark rule; 3 centered numbered steps with a thin line between the circles; the fee and deadline with red bars ("Friday, December 4, 2026", "at 11:59 PM" under it) left of "Ready to register?"; three open columns; the dark band.
- Between 981 and 1199px wide (drag the window narrower): the fee and deadline stack.
- Tablet: steps 2 across without lines; the registration end stacks (dates above the buttons).
- Phone: facts 1 across; steps 1 across; full-width buttons.

📸🛑 **After the Overview, before the next page:** send desktop + phone screenshots, and the page's source: View the page → **Ctrl+U** → Ctrl+A, Ctrl+C → save as `wp-notes/phase5-overview-source.html`. I'll check Divi's real markup for the Breadcrumbs, Group, Menu and Text modules against the CSS, and that sections with a preset kept the preset's class, and send fixes before you build the rest.

## Step 9: Payment Details (90 min, plus 30 min for the Google Form)
**Where:** Pages list → hover **Payment Details** → **Edit With Divi**. **Prototype:** `invitational-treasurers.html`, `assets/pages/invitational-treasurers.css`.

**Never upload the W-9**, not even for a moment. The form in 9e emails it from the club's Drive.

### 9a. Banner
- **Page title:** `Payment Details`
- **Page line:** `The registration fee, when it is due, and how to pay, for coaches and school business offices.`

Sections:

| # | Section (Admin Label) | Preset | Attributes |
|---|---|---|---|
| 1 | `Fee and payment` | New - Section (the layout's Content section) | |
| 2 | `Request a W-9` | New - Section Surface | `id` = `tr-w9`; `class` = `so-tr-w9` |
| 3 | `Closing band` | (Library section New - CTA band) | `class` = `so-cta-band so-tr-cta` |

### 9b. Section 1: Fee and payment
The section has four rows: the heading, **Details**, the **Payment options** heading, and the options themselves.

1. Select the **Content** section → Admin Label `Fee and payment`. Delete the `Officer note`. Its existing row becomes the heading row.
2. **Heading row** `Fee - heading`: classes `so-section-head so-tr-head` (40px below it instead of 48). Eyebrow `Fee and payment` · H2 `Paying for the Invitational` · no intro.
3. **Row** `Details` (`id` = `tr-details`, `class` = `so-tr-part`): a [Two columns](#two-columns-so-cols-2) row, **1/2 + 1/2**, Horizontal Gap `80px`, Align Items **Center**, stacked gap `28px`.
   - **Left column** (Admin Label `Details - text`): one Text module, no preset, Admin Label `Details - head`, class `so-tr-part-head` (Text tab):
     ```html
     <h3>Details</h3><p>Registration and payment share one deadline. A team is fully registered only once its payment has been received, and tournament spots are limited and assigned on a first-come, first-served basis.</p>
     ```
   - **Right column** (Admin Label `Details - dates`): class `so-key-dates`, with the same two Text modules as the Overview (8d item 4): `Fact - Entry fee` (`Entry fee` / **[New - Team Fee]**) and `Fact - Deadline` (`Deadline` / **[New - Deadline date]** / `at ` **[New - Deadline time]**). Quickest: on the Overview, select both modules (or the whole column), copy them (Ctrl+C), and paste them here (Ctrl+V); the variables come along. 🛑 If paste doesn't work across pages, build them again.
4. **Row** `Options - head` (one column; `id` = `tr-options`, `class` = `so-tr-part`). Row → Design → Spacing: Margin Top `80px` (Phone `60px`). One Text module, no preset, Admin Label `Options - head`, class `so-tr-part-head`; Design → Spacing: Margin Bottom `32px` (Phone `26px`). Text tab:
   ```html
   <h3>Payment options</h3><p>We accept Zelle, PayPal and mailed checks. We strongly recommend Zelle or PayPal to avoid payment delays. Please include your school's name with your payment.</p>
   ```
   (The Overview's "acceptable forms of payment" link and the FAQ jump to `#tr-options`.)
5. **Row** `Options - columns`: [Open columns](#open-columns-so-paths-cols), two columns, with three classes `so-paths-cols so-paths-cols--2 so-tr-opts` (the third class makes the gaps wider; it still stacks on tablets). **Two equal columns**: one for paying online, one for paying by mail. Each column: **Vertical Gap** `0px`, then four modules:

   | Module | Admin Label | Preset | Settings on this module |
   |---|---|---|---|
   | Text | `Kicker` | **New - Kicker** | |
   | Heading | `Method` | **New - H3** | Design → Heading Text: **Heading Level H4**; Text Size `24px` (Phone `22px`); Line Height `1.25em` |
   | Text | `Sentence` | **New - Body Text** | Text Color **New - Muted**; Margin Bottom `22px` |
   | Text | `Details` | none | class `so-tr-opt-details` (a thin rule above; label and value lines). Text tab |

   | Column (Admin Label) | Kicker | Method | Sentence |
   |---|---|---|---|
   | `Options - online` | `Online (recommended)` | `Zelle or PayPal` | `Send the payment with Zelle or PayPal. Online payments reach us the fastest.` |
   | `Options - mail` | `By mail` | `Check` | `Mail the check well in advance, so that it arrives by the deadline.` |

   **Details**, column `Options - online` (Text tab):
   ```html
   <p>Send to</p><p>osuscienceolympiad@gmail.com</p>
   ```
   **Details**, column `Options - mail` (Text tab):
   ```html
   <p>Payable to</p><p>Science Olympiad at The Ohio State University</p><p>Mail to</p><p>1739 N. High Street<br>Columbus, OH 43210</p>
   ```
   These payment details are real. Each pair is a label paragraph, then its value paragraph; keep them in pairs.

### 9c. Section 2: Request a W-9
1. New section: preset **New - Section Surface**, Vertical Gap `0px`, Admin Label `Request a W-9`. Attributes: `id` = `tr-w9`, and `class` = `so-tr-w9` (room under the sticky bars when a link jumps here).
2. Its row `W-9 - row`: a [Two columns](#two-columns-so-cols-2) row, **1/2 + 1/2**, Horizontal Gap `80px`, Align Items **Start**, stacked gap `40px`.
3. **Left column** (Admin Label `W-9 - text`, **Vertical Gap** `0px`; Design → Spacing: Padding Top `8px`):

| Module | Admin Label | Preset | Content | Settings on this module |
|---|---|---|---|---|
| Text | `Eyebrow` | **New - Eyebrow** | `W-9` | |
| Heading | `H2` | **New - H2** | `Request a W-9` | |
| Text | `Intro` | **New - Section Intro** | `You may request a copy of our W-9 form for tax or payment purposes. Please follow the instructions below.` | |
| Text | `W-9 - steps` | none | the list below (Text tab) | class `so-tr-list`; Margin Top `24px` |
| Text | `Officer note` | none | the note below (Text tab) | class `so-todo`; Margin Top `32px` |

`W-9 - steps`:
```html
<ol>
<li>Enter your school name, your full name, and the email address where the W-9 should be sent.</li>
<li>Submit the form. We will email the W-9 to that address automatically.</li>
</ol>
```
`Officer note`:
```html
<p><strong>Officers, before launch:</strong> build this as a Google Form in the club's Google account, with the three fields shown here (School Name, Full Name, Email), all required. A small Google Apps Script attached to the form emails the W&#8209;9 PDF, kept privately in the club's Google Drive, to the address entered, and the form's response sheet keeps a log of every request. Never upload the W&#8209;9 to WordPress.</p>
```
4. **Right column** (Admin Label `W-9 - form`): the request form, a **Code** module, Admin Label `EMBED - W-9 request form`, class `so-tr-form` (the CSS makes it the white card with the red top edge and the shadow). Its code is the Google Form's embed line from **9e**.
   - **If the Google Form doesn't exist yet:** put a Text module `Officer note` (class `so-todo`) here instead: `The W-9 request form goes here: phase-5.md Step 9e.` Replace it when 9e is done.

### 9d. Section 3: Closing band
Recipe step 6. Then on the section: Advanced → Attributes → change the `class` value to `so-cta-band so-tr-cta` (a wider line, so the sentence doesn't leave one word behind).
- **Closing H2:** `Questions about a payment?`
- **Closing line:** `Contact us, and a member of our team will help you out.`
- **Button 1:** `Contact us`, page link to Contact or `/osuscioly/new/contact/`
- **Button 2:** `Invitational FAQ`, page link to Invitational FAQ or `/osuscioly/new/invitational/faq/`

**Save**, view, compare (Recipe step 7):
- Desktop: "Details" and its sentence left, the fee and deadline with red bars right; "Payment options" with two open columns under a dark rule (Zelle or PayPal | Check); the gray W-9 section with the steps and the dashed note left, the form card right; the dark band "Questions about a payment?" with **Contact us** (white-filled) and **Invitational FAQ**.
- Tablet: everything stacks; the two payment columns are one under the other with a thin rule between.
- Click the Overview's step 2 links: they land on **Payment options** and **Request a W-9**, not hidden under the sticky bars.

### 9e. The W-9 request form (the club's Google account, 30 min)
**Where:** a browser signed in to the **club's** Google account (`osuscienceolympiad@gmail.com`), not your own. Do this with the treasurer if you can. The W-9 PDF must already be in the club's Drive, in a folder shared with nobody ([phase-8.md](phase-8.md) A3, item 1).

**1. The form**
1. Go to `https://forms.google.com` → **Blank form**.
2. Click **Untitled form** → type `W-9 request`. Leave the description empty.
3. The first question: type `School Name`; type **Short answer**; **Required** on.
4. **+** (Add question) → `Full Name`; **Short answer**; **Required** on.
5. **+** → `Email`; **Short answer**; **Required** on. Then its **⋮** → **Response validation** → **Text** → **Email address**; custom error text `Enter a valid email address`.
   - The three titles must be exactly `School Name`, `Full Name`, `Email`: the script below reads them by name.
6. **Settings** tab → **Presentation** → **Confirmation message** → **Edit** → `Thank you. We have emailed our W-9 to the address you entered.` → **Save**.
7. **Settings** → **Responses**: **Collect email addresses** **Do not collect** (the Email question does it).

**2. The response sheet (the log)**
1. **Responses** tab → **Link to Sheets** → **Create a new spreadsheet** → name `W-9 requests` → **Create**. The sheet opens; every request becomes a row.

**3. The W-9 file's ID**
1. In the club's Drive, find the W-9 PDF. Right-click → **Share** → **Copy link** (don't change who has access; it stays restricted). Paste the link in a note.
2. The ID is the part between `/d/` and `/view`, e.g. in `https://drive.google.com/file/d/1AbC…xyz/view` it's `1AbC…xyz`.

**4. The script**
1. In the **W-9 requests** sheet: **Extensions → Apps Script**. A new tab opens.
2. Click **Untitled project** → `W-9 auto-reply` → **Rename**.
3. Select everything in the editor (Ctrl+A) and paste this, then replace `PASTE_THE_FILE_ID_HERE` with the ID from step 3 (keep the quotes):
   ```js
   // Emails the W-9 PDF to the address entered in the "W-9 request" form.
   // The PDF stays private in the club's Drive; only this script reads it.
   const W9_FILE_ID = 'PASTE_THE_FILE_ID_HERE';

   function onFormSubmit(e) {
     const answers = e.namedValues; // the form's answers, by question title
     const email = (answers['Email'] || [''])[0].trim();
     const name = (answers['Full Name'] || [''])[0].trim();
     const school = (answers['School Name'] || [''])[0].trim();
     if (!email) return;
     const pdf = DriveApp.getFileById(W9_FILE_ID).getAs(MimeType.PDF);
     MailApp.sendEmail({
       to: email,
       subject: 'W-9: Science Olympiad at The Ohio State University',
       body: 'Hello ' + name + ',\n\n' +
             'Attached is the W-9 for Science Olympiad at The Ohio State University, as requested for ' + school + '.\n\n' +
             'If you have any questions, reply to this email.\n\n' +
             'Science Olympiad at Ohio State',
       name: 'Science Olympiad at Ohio State',
       replyTo: 'osuscienceolympiad@gmail.com',
       attachments: [pdf]
     });
   }
   ```
4. Click **💾 Save project**.
5. Left bar → **Triggers** (the alarm-clock icon) → **+ Add Trigger** (bottom right):
   - **Choose which function to run:** `onFormSubmit`
   - **Choose which deployment should run:** **Head**
   - **Select event source:** **From spreadsheet**
   - **Select event type:** **On form submit**
   - **Failure notification settings:** **Notify me daily**
   - **Save**
6. Google asks for permission: choose the club account → **Advanced** → **Go to W-9 auto-reply (unsafe)** → **Allow**. (It says "unsafe" only because the script is the club's own, not a published app.)
7. 🛑📸 the Triggers list showing the one trigger. If any screen differs, stop and send it.

**5. Test it**
1. Back in the form → **Preview** (the eye icon) → fill in a test school, your name and **your own** email → **Submit**.
2. Within a few minutes, an email from the club's account arrives with the W-9 attached. The **W-9 requests** sheet has a row for it.
3. If no email comes: Apps Script → left bar → **Executions** → 📸 the failed run.

**6. Put it on the page**
1. In the form: **Send** → the **< >** (embed) tab → **Copy**. It's one line starting `<iframe src="https://docs.google.com/forms/d/e/` and ending `</iframe>`.
2. In VS Code, paste it into a new file and change `width="640"` to `width="100%"`. Keep the height Google gives.
3. Payment Details in the builder → the Code module **EMBED - W-9 request form** (9c item 4; if it's still the `Officer note`, delete that and add the Code module now, with its Admin Label and class) → **Content → Code** → paste the line. It must end with `</iframe>`.
4. **Save**, **Exit**. On the live page the form shows inside the white card, with nothing missing below it (a missing `</iframe>` hides everything after it, Phase 0). 📸
5. Optional: in the form, **Customize Theme** (the palette icon) → background white, so it blends into the card.

**Who can edit this page now:** only Administrators should save a page with an `EMBED -` module (Phase 9).

## Step 10: Events & Rules (45 min)
**Where:** Pages list → hover **Events & Rules** → **Edit With Divi**. **Prototype:** `invitational-events.html`, `assets/pages/invitational-events.css`.

### 10a. Banner
- **Page title:** `Events & Rules`
- **Page line:** `The four types of Division C events and the official rules we follow.`

Sections:

| # | Section (Admin Label) | Preset | Attributes |
|---|---|---|---|
| 1 | `Events list` | New - Section (the layout's Content section) | `id` = `ev-events` |
| 2 | `Official rules` | New - Section Surface | `id` = `ev-rules` |

No closing band on this page.

### 10b. Section 1: Events list
1. Select the **Content** section → Admin Label `Events list`, `id` = `ev-events`. Delete the `Officer note`.
2. **Heading row** `Events - heading`: Eyebrow `Division C events` · H2 `Events list` · Intro `We run the official Division C events. Each event is one of four types, listed below with this season's events of each type.`
3. **Row** `Events - types` (one column, **Vertical Gap** `0px`):
   - a **Group**, Admin Label `Event types`, class `so-ev-types`, no Layout options. The CSS makes it 4 columns (2 on tablets, 1 on phones), each under a 3px red rule, and lines up the four parts across the row so every list starts at the same height.
   - inside the Group, four **Text** modules, no preset (Text tab). Each one: `<h3>` type, `<p>` sentence, `<h4>` the small gray label, `<ul>` the events:

   `Type - Test`:
   ```html
   <h3>Test</h3>
   <p>Students take a written test, which may include stations or specimens.</p>
   <h4>This season&rsquo;s events</h4>
   <ul>
   <li>Anatomy and Physiology</li>
   <li>Astronomy</li>
   <li>Botany</li>
   <li>Codebusters</li>
   <li>Designer Genes</li>
   <li>Disease Detectives</li>
   <li>Dynamic Planet</li>
   <li>Remote Sensing</li>
   <li>Rocks and Minerals</li>
   </ul>
   ```
   `Type - Lab`:
   ```html
   <h3>Lab</h3>
   <p>Students complete hands-on tasks during the event, such as experiments or circuits.</p>
   <h4>This season&rsquo;s events</h4>
   <ul>
   <li>Chemistry Lab</li>
   <li>Circuit Lab</li>
   <li>Engineering CAD</li>
   <li>Experimental Design</li>
   <li>Forensics</li>
   </ul>
   ```
   `Type - Hybrid`:
   ```html
   <h3>Hybrid</h3>
   <p>Students bring a device or model built in advance and also take a written test.</p>
   <h4>This season&rsquo;s events</h4>
   <ul>
   <li>Hovercraft</li>
   <li>Protein Modeling</li>
   <li>Thermodynamics</li>
   <li>Water Quality</li>
   </ul>
   ```
   `Type - Build`:
   ```html
   <h3>Build</h3>
   <p>Students bring a device built in advance and test it during the tournament.</p>
   <h4>This season&rsquo;s events</h4>
   <ul>
   <li>Boomilever</li>
   <li>Electric Vehicle</li>
   <li>Mission Possible</li>
   <li>Ping Pong Parachute</li>
   <li>Wright Stuff</li>
   </ul>
   ```
   - below the Group, in the same column: a **Text** module, no preset, Admin Label `Event lists note`, Margin Top `10px` (Text tab): `<p><span class="so-placeholder-note">Placeholder: retype the four event lists each season from soinc.org</span></p>`
   - Keep the four sentences about the same length, so the labels line up.
4. **Row** `Events - links` (one column). Row settings:
   - Design → **Border**: **Top** side only `1px`, **New - Line**, Solid
   - Design → **Spacing**: Margin Top `48px`; Padding Top `32px`
   - its **column** (Admin Label `Events - links (col)`) → Design → **Layout**: Layout Style **Flex**; **Layout Direction** **Row**; **Justify Content** **Space Between**; **Align Items** **Center**; **Layout Wrapping** **Wrap**; **Horizontal Gap** `40px`; **Vertical Gap** `20px`. (Sentence left, buttons right; the buttons wrap below when there's no room.)

   | Module | Admin Label | Preset | Content | Settings on this module |
   |---|---|---|---|---|
   | Text | `Links - sentence` | **New - Section Intro** | `To learn more about each event, see Science Olympiad's event descriptions or the Scioly.org wiki.` | Max Width `620px`; Text Size Phone `17px` |
   | Group | `Buttons` | none | the two Buttons below | a [Button row](#button-row-so-btn-row): class `so-btn-row` + its Layout settings |

   | Admin Label | Preset | Button Text | Button Link URL | Target | Icon |
   |---|---|---|---|---|---|
   | `Event descriptions` | **New - Button Red** | `Event descriptions` | `https://www.soinc.org/learn/c-event-short-descriptions` | **In The New Tab** | external ↗ |
   | `Scioly.org wiki` | **New - Button Outline** | `Scioly.org wiki` | `https://scioly.org/wiki` | **In The New Tab** | external ↗ |

### 10c. Section 2: Official rules
1. New section: preset **New - Section Surface**, Vertical Gap `0px`, Admin Label `Official rules`, `id` = `ev-rules`.
2. Its row `Rules - row`: a [Two columns](#two-columns-so-cols-2) row, **2/5 + 3/5**, Horizontal Gap `56px`, Align Items **Start**, stacked gap `6px` (the heading's own bottom margin adds about 16px, for the prototype's 22px).
3. **Left column** (Admin Label `Rules - heading`, Vertical Gap `0px`): Text `Eyebrow` (**New - Eyebrow**) `Official rules` · Heading `H2` (**New - H2**) `We follow the national rules`.
4. **Right column** (Admin Label `Rules - text`, Vertical Gap `0px`):

| Module | Admin Label | Preset | Content | Settings on this module |
|---|---|---|---|---|
| Text | `Rules - lead` | **New - Lead** | `Every event at the Invitational runs under the current Science Olympiad Rules Manual, so the rules your team studies all season are the rules we use on tournament day.` | Margin Bottom `14px` |
| Text | `Rules - corrections` | **New - Body Text** | `We also follow the official rules corrections and clarifications that Science Olympiad posts during the season.` | Text Color **New - Muted**; Margin Bottom `26px` |
| Group | `Buttons` | none | two Buttons, below | [Button row](#button-row-so-btn-row): class `so-btn-row` + its Layout settings |
| Text | `Rules link note` | none | `<p><span class="so-placeholder-note">soinc.org has no year-free Rules Manual link, so this opens its home page, which links the current manual</span></p>` (Text tab) | Margin Top `10px` |

| Admin Label | Preset | Button Text | Button Link URL | Target | Icon |
|---|---|---|---|---|---|
| `Rules Manual` | **New - Button Red** | `Rules Manual` | `https://www.soinc.org/` | **In The New Tab** | external ↗ |
| `Corrections and clarifications` | **New - Button Outline** | `Corrections and clarifications` | `https://www.soinc.org/rules-corrections-rules-clarifications` | **In The New Tab** | external ↗ |

**Save**, view, compare: four plain columns under red rules, each list starting at the same height; the sentence and two buttons under a thin rule; the gray rules section with the heading left. Tablet: 2 × 2 columns. Phone: 1 column, full-width buttons.

## Step 11: Event Day (about 2 hours)
**Where:** Pages list → hover **Event Day** → **Edit With Divi**. **Prototype:** `invitational-event-day.html`, `assets/pages/invitational-event-day.css`.

### 11a. Banner and the rules for this page
- **Page title:** `Event Day`
- **Page line:** `What to expect on tournament day, from arrival to the awards ceremony.`

Eight sections, alternating white and gray. **Every one** gets, on top of the new-section checklist:
- Attributes `class` = `so-ed-sec` (room under the sticky bars when a jump link lands on it) and the `id` below
- Design → **Spacing**: Padding Top `80px`, Bottom `80px` (Phone `56px` / `56px`). The first one (Schedule) has Top `56px` (Phone `36px`).
- **Every H2** on this page (preset New - H2): Design → Heading Text → Text Size `38px` (Tablet `30px`, Phone `28px`)
- **Every Intro** (preset New - Section Intro): Text Size Phone `16.5px`
- The heading rows sit 36px above their content here (phones 26px); the CSS does that.

| # | Section (Admin Label) | Preset | `id` |
|---|---|---|---|
| 1 | `Schedule` | New - Section (the layout's Content section) | `schedule` |
| 2 | `What to bring` | New - Section Surface | `bring` |
| 3 | `Parking` | New - Section | `parking` |
| 4 | `Arrival` | New - Section Surface | `arrival` |
| 5 | `Impound` | New - Section | `impound` |
| 6 | `Dining` | New - Section Surface | `food` |
| 7 | `Awards` | New - Section | `awards` |
| 8 | `Who to contact` | New - Section Surface | `contact` |

No closing band on this page.

### 11b. Section 1: Schedule (with the "On this page" bar)
1. Select the **Content** section → Admin Label `Schedule`, class `so-ed-sec`, `id` = `schedule`, the padding above (Top `56px`). Delete the `Officer note`.
2. **Row** `Schedule - jump` (one column): Text module, no preset, Admin Label `On this page`, class `so-ed-jump`, Margin Bottom `56px` (Phone `40px`). Text tab, exactly two paragraphs (the label, then the links):
   ```html
   <p>On this page</p>
   <p><a href="#schedule">Schedule</a> <a href="#bring">What to bring</a> <a href="#parking">Parking</a> <a href="#arrival">Arrival</a> <a href="#impound">Impound</a> <a href="#food">Dining</a> <a href="#awards">Awards</a> <a href="#contact">Contact</a></p>
   ```
   The CSS makes it the bordered bar: "ON THIS PAGE" in a gray cell, then red links each with a ↓. On phones the label sits above the links. (The bar's look is still being decided; build this one. Another look would only change the CSS, not these two paragraphs.)
3. **Heading row** `Schedule - heading`: Eyebrow `Schedule` · H2 `The day at a glance` · Intro `The tournament day is divided into event blocks, with a lunch break in the middle. Your team's exact time in each event depends on its team number.`
4. **Row** `Schedule - row`: a [Two columns](#two-columns-so-cols-2) row, **3/5 + 2/5**, Horizontal Gap `48px`, Align Items **Start**, stacked gap `28px`.
   - **Left column** (Admin Label `Schedule - times`): Text module, no preset, Admin Label `Timeline`, classes `so-schedule so-ed-timeline`. Text tab (rows with `class="so-key"` are tinted red):
     ```html
     <ol>
     <li class="so-key"><span>6:45 AM <span class="so-placeholder-note">Placeholder</span></span><span><strong>Check-in opens</strong></span></li>
     <li class="so-key"><span>7:30 – 8:30 <span class="so-placeholder-note">2025 times</span></span><span><strong>Impound</strong></span></li>
     <li><span>8:45 – 9:45</span><span><strong>Block 1</strong></span></li>
     <li><span>10:00 – 11:00</span><span><strong>Block 2</strong></span></li>
     <li><span>11:15 – 12:15</span><span><strong>Block 3</strong></span></li>
     <li class="so-key"><span>12:15 – 1:15</span><span><strong>Lunch</strong></span></li>
     <li><span>1:15 – 2:15</span><span><strong>Block 4</strong></span></li>
     <li><span>2:30 – 3:30</span><span><strong>Block 5</strong></span></li>
     <li><span>3:45 – 4:45</span><span><strong>Block 6</strong></span></li>
     <li class="so-key"><span>7:00 – 8:00 PM</span><span><strong>Awards ceremony</strong></span></li>
     </ol>
     ```
   - **Right column** (Admin Label `Schedule - notes`): Design → Layout → **Vertical Gap** `16px` (not 0: the two cards sit 16px apart). Two Text modules, no preset, class `so-ed-note` (white cards with a red top edge), Text tab:

     `Note - How blocks work`:
     ```html
     <h3>How blocks work</h3><p>Each test event runs in several blocks, with teams grouped by team number (for example, teams <span class="so-ed-nowrap">11–20</span> in Block 1). Some build events are self-scheduled instead.</p>
     ```
     `Note - Full schedule`:
     ```html
     <h3>Full schedule</h3><p>The detailed schedule lists every event's time and room. You may view it <a href="#">here</a>. <span class="so-placeholder-note">Link TBA</span></p>
     ```
5. **Row** `Schedule - officer note` (one column). Row → Spacing: Margin Top `32px`. Text module `Officer note`, class `so-todo` (Text tab):
   ```html
   <p><strong>Officers: confirm each year.</strong> The times in this schedule are from the 2025 tournament. Replace them, and the link to the detailed schedule, once the new schedule is set.</p>
   ```

### 11c. Section 2: What to bring
1. New section: preset **New - Section Surface**, the Event Day settings (11a), Admin Label `What to bring`, `id` = `bring`.
2. Its row `Bring - row`: a [Two columns](#two-columns-so-cols-2) row, **2/5 + 3/5**, Horizontal Gap `64px`, Align Items **Start**, stacked gap `28px`. (No separate heading row: the heading sits in the left column.)
3. **Left column** (Admin Label `Bring - heading`, Vertical Gap `0px`):

| Module | Admin Label | Preset | Content | Settings on this module |
|---|---|---|---|---|
| Text | `Eyebrow` | **New - Eyebrow** | `Before you leave` | |
| Heading | `H2` | **New - H2** | `What to bring` | 38 / 30 / 28px |
| Text | `Intro` | **New - Section Intro** | `Each event provides guidelines on which items are permitted, and which are required. Please check them before you pack. You may view these guidelines at the following link.` | Phone `16.5px`; Margin Bottom `20px` |
| Text | `Link` | **New - Body Text** | `<a href="/osuscioly/new/invitational/events/">Events &amp; Rules</a>` (Text tab) | class `so-text-link` |

4. **Right column** (Admin Label `Bring - list`): Text module, no preset, Admin Label `Checklist`, class `so-ed-list` (a 2px dark rule on top, thin rules between the items, red dots). Text tab:
   ```html
   <p>Here is a brief checklist of items we suggest bringing, at a minimum:</p>
   <ul>
   <li>Lunch, water and snacks</li>
   <li>A warm jacket for walking between buildings</li>
   <li>Pencils, erasers and other standard office supplies</li>
   <li>Note sheets, as each event's rules allow</li>
   <li>Calculators of the type each event permits</li>
   <li>Lab gear and safety goggles for events that require them</li>
   <li>Builds and any other items for impound</li>
   </ul>
   ```

### 11d. Section 3: Parking and drop-off
1. New section: preset **New - Section**, the Event Day settings, Admin Label `Parking`, `id` = `parking`.
2. **Heading row** `Parking - heading`: Eyebrow `Getting there` · H2 `Parking and drop-off` · Intro `There are several options for getting your team to campus, from a drop-off point outside our building to nearby parking for buses and cars.`
3. **Row** `Parking - row`: a [Two columns](#two-columns-so-cols-2) row, **1/2 + 1/2**, Horizontal Gap `48px`, Align Items **Stretch**, stacked gap `28px`.
   - **Left column** (Admin Label `Parking - map`, Vertical Gap `0px`): a **Code** module, Admin Label `EMBED - Parking map`, class `so-ed-map` (the CSS sizes it: at least 440px tall beside the key, 380px on tablets, 300px on phones; rounded, with a thin border). Until the club's own map exists (11k), paste this stand-in, exactly one line, and check it ends with `</iframe>`:
     ```html
     <iframe src="https://www.google.com/maps?q=Baker+Systems+Engineering,+Ohio+State+University,+Columbus,+OH&output=embed" title="Campus map" loading="lazy" allowfullscreen></iframe>
     ```
     Then, under it in the same column, a Text module `Officer note` (class `so-todo`), Margin Top `16px`: `Replace this map with the club's Google My Maps map (phase-5.md Step 11k): four numbered pins for drop-off, the Check-In Desk, bus parking and car parking.`
   - **Right column** (Admin Label `Parking - key`): Text module, no preset, Admin Label `Map key`, class `so-ed-key`. The numbers come from the CSS (red discs; `class="so-alt"` makes the parking ones charcoal, matching the map's pins). This is the numbered key, where each pin's name is the title and the places are in the sentence; its format is still being decided, so build this one. Text tab:
     ```html
     <ol>
     <li><h3>Drop-off</h3><p>The drop-off point is on <strong>Neil Ave</strong>, right outside <strong>Baker Systems Engineering</strong>. Drop off students and build equipment here before parking.</p></li>
     <li><h3>Check-In Desk</h3><p>The Check-In Desk is inside <strong>Baker Systems Engineering</strong>. It is your team's first stop of the day.</p></li>
     <li class="so-alt"><h3>Bus parking</h3><p>Buses can be stationed at the <strong>Ackerman lots</strong>. Drivers must stay with their buses at all times. Vans carrying build equipment may park here as well. <span class="so-placeholder-note">Vans: to confirm</span></p></li>
     <li class="so-alt"><h3>Car parking</h3><p><strong>Tuttle Park Place Garage</strong> is the closest garage to the Check-In Desk and homerooms, at $3 per hour or $12 for the full day. Surface lots are paid with the <strong>ParkMobile app</strong>; the closest is <strong>Lot B</strong>, the northeast stadium lot.</p></li>
     </ol>
     ```

⚠ After saving, check the map on the live page, and that everything below it still shows (Phase 0 lesson: a missing `</iframe>` hides everything after it).

### 11e. Section 4: Arrival
1. New section: preset **New - Section Surface**, the Event Day settings, Admin Label `Arrival`, `id` = `arrival`.
2. **Heading row** `Arrival - heading`: Eyebrow `Tournament morning` · H2 `Arrival` · Intro `We reserve a homeroom for each team, where students can keep their bags and eat lunch throughout the day.`
3. **Row** `Arrival - steps` (one column). Column class `so-steps` (3 across, centered). Three [Numbered steps](#numbered-steps-so-steps) Text modules, no preset (Text tab):

| Admin Label | Content |
|---|---|
| `Step 1 - Check-In Desk` | `<h3>Stop by the Check-In Desk</h3><p>Pick up your team's materials and wristbands. The desk serves as our Help Desk for the rest of the day.</p>` |
| `Step 2 - Homeroom` | `<h3>Go to your homeroom</h3><p>Coaches receive their team's homeroom assignment by email before the tournament.</p>` |
| `Step 3 - Impound` | `<h3>Take builds to impound</h3><p>Students with build events bring their devices to impound before the first event block.</p>` |

### 11f. Section 5: Impound and self-scheduling
1. New section: preset **New - Section**, the Event Day settings, Admin Label `Impound`, `id` = `impound`.
2. **Heading row** `Impound - heading`: Eyebrow `Build events` · H2 `Impound and self-scheduling` · Intro `Several build events follow their own procedures on tournament day. Please check each event's rules and the schedule to see whether yours involve impound or self-scheduling.`
3. **Row** `Impound - columns`: **1/2 + 1/2**, class `so-ed-build`. **No Layout options**: the CSS sets two columns split by a thin rule, stacked on tablets with a rule between. Each column (Vertical Gap `0px`):

   | Module | Preset | Settings on this module |
   |---|---|---|
   | Heading (Admin Label `Title`) | **New - H3** | Text Size `24px` (Phone `21px`) |
   | Text (Admin Label `Text`) | **New - Body Text** | Text Size `17.5px` (Phone `16.5px`); Text Color **New - Muted** |

   | Column (Admin Label) | Title | Text (Text tab) |
   |---|---|---|
   | `Impound - impound` | `Impound` | `<p>Teams turn in their devices and related items before competition begins, and the items stay in impound until the team's event time. The schedule lists when and where impound takes place.</p>` |
   | `Impound - self-scheduling` | `Self-scheduling` | `<p>For self-scheduled events, each team chooses its own time slot instead of following the block schedule. Coaches sign up for these slots before the tournament, and sign-ups close the evening before. <span class="so-placeholder-note">Deadline: to confirm</span></p>` |

4. **Row** `Impound - button` (one column). Row → Spacing: Margin Top `40px`. **Button**, preset **New - Button Outline**, Admin Label `Events & Rules`: text `Events & Rules`, page link to Events & Rules or `/osuscioly/new/invitational/events/`.

### 11g. Section 6: Dining
1. New section: preset **New - Section Surface**, the Event Day settings, Admin Label `Dining`, `id` = `food`.
2. **Heading row** `Dining - heading`: Eyebrow `Lunch and breaks` · H2 `Dining` · Intro `Our campus and the surrounding area offer plenty of places to eat and grab a coffee.`
3. **Row** `Dining - columns`: **three equal columns**, class `so-ed-food`. **No Layout options**: the CSS draws the 2px dark rule on top and the dividers, and stacks them on tablets. Each column (Vertical Gap `0px`) holds a Text module, no preset, class `so-ed-places`, Admin Label `Places`. Text tab:

   Column `Dining - coffee`:
   ```html
   <h3>Coffee and snacks</h3>
   <ul>
   <li><strong>Connecting Grounds</strong> <span>Next to Traditions at Scott</span> <small>Saturday hours: [TBA]</small></li>
   <li><strong>Berry Café</strong> <span>Thompson Library</span> <small>Saturday hours: [TBA]</small></li>
   <li><strong>Terra Byte Café</strong> <span>18th Avenue Library</span> <small>Saturday hours: [TBA]</small></li>
   </ul>
   ```
   Column `Dining - on campus`:
   ```html
   <h3>On campus</h3>
   <ul>
   <li><strong>Union Market</strong> <span>Ohio Union</span> <small>Saturday hours: [TBA]</small></li>
   <li><strong>Donatos at Oxley's</strong> <span>Tuttle Park Place Garage</span> <small>Saturday hours: [TBA]</small></li>
   <li><strong>Mirror Lake Eatery</strong> <span>Pomerene Hall</span> <small>Saturday hours: [TBA]</small></li>
   </ul>
   ```
   Column `Dining - off campus`: the `Places` Text module:
   ```html
   <h3>Off campus</h3>
   <p>North High Street, along the east edge of campus, has many restaurants within walking distance, including pizza, sandwiches, burgers, Mexican and Asian food, coffee shops and bakeries.</p>
   ```
   and under it a Text module, preset **New - Body Text**, class `so-text-link`, Admin Label `Google Maps link` (Text tab):
   `<a href="https://www.google.com/maps/search/?api=1&amp;query=restaurants+North+High+Street+Columbus+OH+43201" target="_blank" rel="noopener">Search on Google Maps</a>`

### 11h. Section 7: Awards ceremony
1. New section: preset **New - Section**, the Event Day settings, Admin Label `Awards`, `id` = `awards`.
2. Its row `Awards - split`: [Image + text](#image--text-so-split), **two equal columns**, classes `so-split so-ed-awards`. **Text in the left column, photo in the right** (the CSS flips the photo's frame to the right side, and on tablets the photo goes below the text, max 560px wide).
3. **Left column** (Admin Label `Awards - text`, Vertical Gap `0px`):

| Module | Admin Label | Preset | Content | Settings on this module |
|---|---|---|---|---|
| Text | `Eyebrow` | **New - Eyebrow** | `Closing` | |
| Heading | `H2` | **New - H2** | `Awards ceremony` | 38 / 30 / 28px |
| Text | `Awards - text` | **New - Section Intro** | two paragraphs: `The top teams in each event will be awarded medals, and the top teams overall will be awarded trophies.` / `Participants and spectators can attend in person or virtually via Zoom.` | Phone `16.5px` |
| Text | `Awards note` | none | `Coaches will receive the ceremony's location, time and Zoom link by email before the tournament.` | classes `so-callout so-ed-awards-note` (one plain line, not bold); Margin Top `18px`, Margin Bottom `22px` |
| Text | `Awards - last line` | **New - Section Intro** | `The final scores, standings and tests will be sent to coaches shortly after the tournament.` | Phone `16.5px` |

4. **Right column** (Admin Label `Awards - photo`): **Image**, Admin Label `Awards photo (PLACEHOLDER: needs a ceremony photo)`, class `so-framed`. Image **osu-rpac-evening.jpg** (Phase 4). It's a stand-in, so leave the module's Alt Text empty (decorative) until a real ceremony photo replaces it.

### 11i. Section 8: Who to contact
1. New section: preset **New - Section Surface**, the Event Day settings, Admin Label `Who to contact`, `id` = `contact`.
2. **Heading row** `Contact - heading`: Eyebrow `Need help?` · H2 `Who to contact` · Intro `If you have a question on tournament day, a member of our team will help you out.`
3. **Row** `Contact - columns`: **two equal columns**, class `so-ed-contact`, no Layout options (columns split by a thin rule; stacked on tablets). The email address and the Discord link aren't posted on the site; coaches and participants get them closer to the competition. Each column: Vertical Gap `0px`, Heading `Title` (**New - H3**, Text Size `24px`, Phone `21px`) + Text `Text` (**New - Body Text**, Text Size `17.5px`, Phone `16.5px`, Text Color **New - Muted**):

| Column (Admin Label) | Title | Text (Text tab) |
|---|---|---|
| `Contact - Help Desk` | `Help Desk` | `<p>The Help Desk is at the Check-In Desk and is staffed by our team throughout the day.</p>` |
| `Contact - Email or Discord` | `Email or Discord` | `<p>Our email and Discord server are provided to coaches and participants closer to the competition.</p>` |

### 11j. Check
Recipe step 7, plus:
- Click every link in the "On this page" bar: each scrolls to its section, with the section's eyebrow visible below the sticky bars.
- Sections alternate white / gray: Schedule white, What to bring gray, Parking white, Arrival gray, Impound white, Dining gray, Awards white, Who to contact gray.
- Phone: the bar's label sits above the links; the schedule keeps the time beside the label; the map is 300px tall above the key.

### 11k. The parking map (Google My Maps, when the officers are ready)
**Where:** a browser signed in to the **club's** Google account. The map belongs to the club, so officers can move or rename pins later without touching WordPress.
1. Go to `https://www.google.com/maps/d/` → **+ Create a new map**. Click **Untitled map** → title `Ohio State Invitational: getting there` → **Save**.
2. Add four pins (search box → the place → **+ Add to map**; or the pin tool under the search box, then click on the map). Click each pin → ✏ to set its name:

   | Pin name | Where |
   |---|---|
   | `1 Drop-off` | Neil Ave, outside Baker Systems Engineering |
   | `2 Check-In Desk` | Baker Systems Engineering |
   | `3 Bus parking` | the Ackerman lots |
   | `4 Car parking: Tuttle Park Place Garage` | Tuttle Park Place Garage (add a second pin `4 Car parking: Lot B` for Lot B) |

3. Colors: hover the layer → **Uniform style** (the paint-bucket icon) → for pins 1–2 a red, for 3–4 a dark gray, to match the key's discs.
4. **Share** → turn on **Anyone with this link can view** → **Done**.
5. The **⋮** next to the map's title → **Embed on my site** → copy the line (`<iframe src="https://www.google.com/maps/d/embed?mid=…" …></iframe>`).
6. Event Day in the builder → **EMBED - Parking map** → **Content → Code** → replace the whole stand-in line with it. It must end with `</iframe>`. The CSS sets the size, so the width and height in the line don't matter.
7. Delete the `Officer note` under the map. **Save**, check the live page. 📸

**If your screen differs: 📸🛑** (Google changes My Maps' menus now and then).

## Step 12: Past Tests & Results (30 min)
**Where:** Pages list → hover **Past Tests & Results** → **Edit With Divi**. **Prototype:** `invitational-past-tests.html`, `assets/pages/invitational-past-tests.css`. The table lists **five years** (2022–2026), each with a tests link.

### 12a. Banner
- **Page title:** `Past Tests & Results`
- **Page line:** `Tests and answer keys from previous Invitationals, and how teams placed.`

One section, no closing band.

### 12b. Section: Tests and results by year
1. Select the **Content** section → Admin Label `Tests and results`, `id` = `pt-years`. Delete the `Officer note`.
2. **Heading row** `Years - heading`: Eyebrow `Practice materials` · H2 `Tests and results by year` · Intro `Each year's tests and answer keys are in one Google Drive folder, and the results open on Duosmium, a public archive of Science Olympiad results. We add each new year after the tournament, once the tests and scores are final.`
3. **Row** `Years - table` (one column): Text module, no preset, Admin Label `Year list`, classes `so-table so-pt-table` (no box: a 2px dark rule on top, thin rules between the rows, gray small caps column labels, each year in bold body text). Text tab:
   ```html
   <table>
   <thead><tr><th scope="col">Year</th><th scope="col">Tests &amp; answer keys</th><th scope="col">Results</th></tr></thead>
   <tbody>
   <tr><th scope="row">2026</th><td><a href="#" target="_blank" rel="noopener">View tests</a></td><td><a href="#" target="_blank" rel="noopener">View results</a></td></tr>
   <tr><th scope="row">2025</th><td><a href="#" target="_blank" rel="noopener">View tests</a></td><td><a href="https://www.duosmium.org/results/2025-01-25_osu_invitational_c/" target="_blank" rel="noopener">View results</a></td></tr>
   <tr><th scope="row">2024</th><td><a href="#" target="_blank" rel="noopener">View tests</a></td><td><a href="https://www.duosmium.org/results/2024-01-20_osu_invitational_c/" target="_blank" rel="noopener">View results</a></td></tr>
   <tr><th scope="row">2023</th><td><a href="#" target="_blank" rel="noopener">View tests</a></td><td><a href="https://www.duosmium.org/results/2023-01-21_osu_invitational_c/" target="_blank" rel="noopener">View results</a></td></tr>
   <tr><th scope="row">2022</th><td><a href="#" target="_blank" rel="noopener">View tests</a></td><td><a href="https://www.duosmium.org/results/2022-01-22_osu_invitational_c/" target="_blank" rel="noopener">View results</a></td></tr>
   </tbody>
   </table>
   <p><span class="so-placeholder-note">Placeholder: each year's Drive folder link (only 2022 has one today) and the 2026 results link</span> <span class="so-placeholder-note">Placeholder: officers may prefer to post our own score files instead of linking to Duosmium</span></p>
   ```
   Each `href="#"` is replaced with the year's Drive folder address (or the results address) once the officers send it.
4. **Row** `Years - tips` (one column). Row → Spacing: Margin Top `64px` (Phone `48px`). Text module, no preset, Admin Label `Best practices`, class `so-pt-tips` (a gray box with a red top edge; numbered tips in two columns, one on phones). Text tab:
   ```html
   <h3>Best practices</h3>
   <ol>
   <li><strong>Time yourself.</strong> Set the event's time limit and work through the test without stopping, as you would at a tournament.</li>
   <li><strong>Use only what the rules allow.</strong> Practice with just the note sheet, calculator or other items the event's rules permit.</li>
   <li><strong>Check the answer key afterward.</strong> Review every question you missed, not only your score.</li>
   <li><strong>Keep in mind that rules change.</strong> Each test follows the rules of its own season, so compare it with this season's <a href="/osuscioly/new/invitational/events/">events and rules</a> before you assign it.</li>
   </ol>
   <p>These tests are free to use for practice, team study sessions and classroom teaching. If you are unable to access the material or have any questions, please reach out through our <a href="/osuscioly/new/contact/">Contact page</a>. <span class="so-placeholder-note">Placeholder: confirm terms of use</span></p>
   ```

**Save**, view, compare: the year table with red links, Best practices below at full width. Phone: smaller column labels, tips in one column.

**To add a year** (each February, after the tests and scores are final): open **Year list** → Text tab → copy the top `<tr>…</tr>` line (2026) → paste it above itself → change the year and the two `href` addresses. A year with no tests folder yet: replace `<a href="#" target="_blank" rel="noopener">View tests</a>` with `<span class="so-pt-none">Not posted</span>`.

## Step 13: Invitational FAQ (75 min)
**Where:** Pages list → hover **Invitational FAQ** → **Edit With Divi**. **Prototype:** `invitational-faq.html`, `assets/pages/invitational-faq.css`.

### 13a. Banner
- **Page title:** `Invitational FAQ`
- **Page line:** `Common questions about the Ohio State Invitational, from coaches, students, parents and business offices.`

| # | Section (Admin Label) | Preset |
|---|---|---|
| 1 | `FAQ` | New - Section (the layout's Content section) |
| 2 | `Closing band` | (Library section New - CTA band) |

### 13b. Section 1: the questions
1. Select the **Content** section → Admin Label `FAQ`. Delete the `Officer note`.
2. Its row `FAQ - row`: a [Two columns](#two-columns-so-cols-2) row, **1/4 + 3/4**, Horizontal Gap `80px`, Align Items **Start**, stacked gap `40px`.
3. **Left column** (Admin Label `FAQ - topics`): Text module, no preset, Admin Label `Topics`, class `so-fq-side`. Text tab:
   ```html
   <p>Topics</p>
   <ul>
   <li><a href="#fq-registration">Registration &amp; payment</a></li>
   <li><a href="#fq-teams">Teams &amp; eligibility</a></li>
   <li><a href="#fq-event-day">Event day</a></li>
   <li><a href="#fq-tests">Tests &amp; results</a></li>
   <li><a href="#fq-access">Accessibility &amp; accommodations</a></li>
   </ul>
   ```
   **Make it sticky (desktop only):** this Text module → Advanced → **Scroll Effects**: **Sticky Position** **Stick to Top**; **Top Offset** `30px`; **Offset From Surrounding Sticky Elements** **On**; **Bottom Sticky Limit** **Row** (it stops at the end of the questions). Then use the tablet and phone icons next to Sticky Position to set **Do Not Stick** there. On tablets and phones the CSS turns the topics into a row of pill links above the questions.
   🛑 If the list sits too low or too high while stuck (the prototype keeps it about 30px under the subtab bar), adjust Top Offset. If it jumps or overlaps the questions, set **Do Not Stick** everywhere; it's a nice-to-have.
4. **Right column** (Admin Label `FAQ - questions`): class `so-fq-main`, **Vertical Gap** `0px`. In it, for each of the five groups: a **group heading**, then that group's **Toggles**, straight in the column (no Group modules). See [FAQ](#faq-so-faq).
   - **Group heading:** Text module, preset **New - Group Title**, its line set as **Heading 3**, Attributes `class` = `so-fq-group-title` (only adds room under the sticky bars when a topic link jumps to it; the preset is fine with it) and the `id` below. Admin Label `Group - <name>`.
   - **Toggles:** preset **New - FAQ**, State **Close**, Admin Label `Q: <first words>`. Build one, then duplicate it (⧉) for the rest.
   - Links in the answers are typed in the Text tab. They show as plain underlined links (no icons) that don't break across lines.

| Group heading | `id` |
|---|---|
| `Registration & payment` | `fq-registration` |
| `Teams & eligibility` | `fq-teams` |
| `Event day` | `fq-event-day` |
| `Tests & results` | `fq-tests` |
| `Accessibility & accommodations` | `fq-access` |

**Registration & payment** (6)

| Toggle **Title** | Toggle **Body** (Text tab, unless it says Visual) |
|---|---|
| How does a school register a team? | `<p>Coaches register their teams through our online registration form. You may access the form at <a href="https://forms.gle/yP8EdqAqbEzgXrN56" target="_blank" rel="noopener">the following link</a>.</p>` |
| What is the registration fee? | **Visual tab:** `The registration fee is ` **[New - Team Fee]** `.` |
| When is registration due? | **Visual tab:** `Registration and payment are both due by ` **[New - Deadline time]** ` on ` **[New - Deadline date]** `. Registration may close earlier if every team spot is filled, so we encourage you to register early.` |
| How can our school pay? Do you accept purchase orders? | `<p>You can view all of our accepted payment methods, along with who to make checks payable to and where to mail them, at <a href="/osuscioly/new/invitational/treasurers/#tr-options">the following link</a>. The page is written so you can forward it to your business office.</p><p>If your school pays with a purchase order, please note that your team's spot is confirmed only once we receive payment. <span class="so-placeholder-note">Placeholder: confirm that purchase orders are accepted</span></p>` |
| Our business office needs a W-9 or an invoice. How do we get one? | `<p>We provide our W-9 and invoices by request only. Your business office may request them at <a href="/osuscioly/new/invitational/treasurers/#tr-w9">the following link</a>.</p>` |
| What if we need to withdraw a team? | `<p>Please email us as soon as you know that a team will not be attending. You may view our refund policy at <a href="/osuscioly/new/invitational/treasurers/">the following link</a>. <span class="so-placeholder-note">Placeholder: the refund policy is not set yet and is not on Payment Details; add it there, then link to its section</span></p>` |

🛑 **The two Visual-tab answers:** a variable inside a toggle answer is new. 📸 the first one. If the Toggle body won't take a variable inside the sentence, type the values (`$110 per team`; `11:59 PM`, `Friday, December 4, 2026`) and tell me, so I add them to the typed list.

**Teams & eligibility** (5)

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| Who can compete? | `<p>The Invitational is a Division C tournament only, which means it is open to high school students competing with their school's Science Olympiad team.</p>` |
| How many teams can one school bring? | `<p>Each school may register up to two teams.</p>` |
| How many students can be on a team? | `<p>Under the national Science Olympiad rules, a Division C team may have up to 15 students, and no more than seven of them may be in 12th grade.</p>` |
| Can we bring alternates? | `<p>Under the national Science Olympiad rules, a team may have up to 15 members, and only those members may compete. Additional students are welcome to attend and support their team, but they may not compete in any event. You may view the national rules on team size at <a href="https://www.soinc.org/start-team/team-size-grade-levels" target="_blank" rel="noopener">the following link</a>. <span class="so-placeholder-note">Checked on soinc.org, Nov 22. Roster-change policy not set</span></p>` |
| Can we put our strongest students on one team (stacking)? | `<p>We do not have a policy against stacking. You may arrange your students across your teams however you wish, as long as each team follows the national Science Olympiad rules.</p>` |

**Event day** (7)

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| What time should we arrive? | `<p>Plan to arrive well before impound, so you have enough time to check in, find your homeroom and travel to the impound site. You may view the schedule for exact times at <a href="/osuscioly/new/invitational/event-day/#schedule">the following link</a>.</p>` |
| Do we need to sign up for test times? | `<p>Yes, for events that require self-scheduling, you will need to sign up for your time slots in advance. Coaches typically receive the sign-up link by email several days before the Invitational. You may learn more about the process at <a href="/osuscioly/new/invitational/event-day/#impound">the following link</a>.</p>` |
| Do we need to bring chaperones? | `<p>Yes. Students remain the responsibility of their teachers, parents, guardians and chaperones throughout the day.</p>` |
| What should students bring? | `<p>The items students need will vary by event. Each event's rules list what students may bring into the room, such as a note sheet, a calculator or safety goggles. You may view a general list of what to bring at <a href="/osuscioly/new/invitational/event-day/#bring">the following link</a>.</p>` |
| Is food provided? | `<p>We recommend that students bring their own food. Depending on funding, we may also provide food while supplies last, and coaches will receive this information by email once it is confirmed. You may view food options on and near campus at <a href="/osuscioly/new/invitational/event-day/#food">the following link</a>.</p>` |
| Where do we park? | `<p>We arrange parking for school buses and for vans carrying equipment. Personal vehicles must pay for their own parking. You may find more information about parking options and pricing at <a href="/osuscioly/new/invitational/event-day/#parking">the following link</a>.</p>` |
| Can parents and other spectators attend? | `<p>Yes, parents and other spectators are welcome to come and support their team. Each team's coaches decide what role parents play during the day. Spectators may not enter any testing room.</p><p>For those who cannot attend in person, we also offer a virtual option for watching the awards ceremony from home. <span class="so-placeholder-note">Placeholder: confirm the awards stream each year</span></p>` |

**Tests & results** (4)

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| Who writes the tests? | `<p>The tests are written and validated by the Event Supervisors of Science Olympiad at Ohio State.</p>` |
| Which events are tested, and what rules do you follow? | `<p>We run this season's official Division C events under the national Science Olympiad rules. You may view further details, including links to the rules, at <a href="/osuscioly/new/invitational/events/">the following link</a>.</p>` |
| When are results announced? | `<p>Results are announced at the awards ceremony at the end of the day. The scores and standings are released to teams shortly after the ceremony.</p>` |
| Will we get the tests back afterward? | `<p>The tests and answer keys are released shortly after the tournament. Once released, they will be available at <a href="/osuscioly/new/invitational/past-tests/">the following link</a>, along with tests from past Invitationals.</p>` |

**Accessibility & accommodations** (3)

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| A student needs a testing accommodation. What should we do? | `<p>Our goal is for every student to be able to compete fairly and do their best. Accommodation requests, such as extended time or a large-print test, must come from the team's coach and be made to the tournament officials in advance. We review each request on a case-by-case basis.</p><p>If a student needs to bring an assistive device, please also arrange this with the tournament officials in advance. Event Supervisors cannot grant accommodations on the day of the tournament. You may contact us at <a href="/osuscioly/new/contact/">the following link</a>.</p>` |
| Are the buildings accessible? | `<p>Most of our buildings have accessible entrances and routes to the testing rooms. If a student or adult in your group has mobility needs, please let us know in advance, and we will provide an accommodation as best we can.</p>` |
| Is there a quiet space during the day? | `<p>We do not currently have a designated quiet space. Accommodations are reviewed on a case-by-case basis, so if your group would like a quiet room, a prayer space or a lactation room, please reach out to the tournament officials at <a href="/osuscioly/new/contact/">the following link</a>.</p>` |

### 13c. Section 2: Closing band (one button)
Recipe step 6, then:
- **Closing H2:** `Can't find an answer?`
- **Closing line:** `Contact us, and a member of our team will help you out.`
- **Button 1:** `Contact us`, page link to Contact or `/osuscioly/new/contact/`. Admin Label `Contact us`.
- Delete **Button 2** (hover → 🗑). Keep the column's class `so-btn-duo so-btn-duo--dark`: the one button stays white-filled with its arrow.

**Save**, view, compare: the topic list left (it follows you down the page, under the subtab bar), 25 questions in five groups with a red caps heading and a dark rule each; the dark band with one white button. Tablet/phone: the topics are pill links above the questions. Click each topic: it jumps to its group, heading visible.

---

## Season facts on these pages
For the yearly checklist (Phase 7 Step 7b and Phase 9). "Automatic" means it follows a variable.

| Fact | Where | How it updates |
|---|---|---|
| Year `2027` | Overview → banner title | Automatic (**New - Season Year**, inside the title) |
| Date `Saturday, January 23, 2027` | Overview → Key details → Date | Automatic (**New - Invitational Date**) |
| Fee `$110 per team` | Overview → Key details → Entry fee; Overview → How registration works → Entry fee; Payment Details → Details → Entry fee; FAQ → "What is the registration fee?" | Automatic (**New - Team Fee**) |
| Deadline `Friday, December 4, 2026` / `11:59 PM` | Overview → How registration works → Deadline; Payment Details → Details → Deadline; FAQ → "When is registration due?" | Automatic (**New - Deadline date** + **New - Deadline time**). The date switches (D1) are typed separately (Phase 7). |
| Registration form address | Every **Register your team** button | Automatic (**New - Registration Form**) |
| Registration form address, inside text | Overview → step 1 ("registration form"); FAQ → "How does a school register a team?" | **Typed** (a link inside HTML can't hold a variable) |
| `23 events`, `Up to 2`, `Division C (high school)` | Overview → Key details | Typed |
| The four event lists | Events & Rules → Event types | **Typed, every season** (from soinc.org) |
| Times, buildings (`Baker Systems Engineering`), parking prices, place hours | Event Day (schedule, parking key, dining) | Typed; most are 2025 values with yellow tags (Event Day's officer note) |
| Club email `osuscienceolympiad@gmail.com`, inside text | Payment Details (Send to, for Zelle and PayPal) | Typed |
| Payment methods, payee, mailing address | Payment Details → Payment options | Typed (real details) |
| Past years | Past Tests & Results → Year list | One new row each year (Step 12) |

**If a variable didn't go inside a sentence** (the 🛑 in Steps 8a and 13b), the value was typed there instead: add that place to this table as **Typed**.

---

## If something goes wrong
- **A block's colors or sizes are off** (e.g. a key-fact label in black instead of small gray caps): the Text module probably has a preset. Set its preset selector back to **Default** and clear any Design settings you changed on it.
- **A block looks unstyled** (e.g. plain bullets instead of the bordered "On this page" bar): open the module → Advanced → Attributes and check the class is spelled exactly (`so-ed-jump`, not `so-ed_jump`), with spaces between several classes and nothing else.
- **Two columns don't stack on a tablet:** each column's Design → Sizing → Width needs `100%` in the **Tablet** row ([Two columns](#two-columns-so-cols-2)).
- **Big gaps between rows of a section:** that section's Design → Layout → **Vertical Gap** isn't `0px`.
- **Modules too far apart in a column:** that column's **Vertical Gap** isn't `0px`.
- **HTML shows as text on the page:** it was pasted into the Visual tab. Clear the module, switch to the **Text** tab, paste again.
- **A variable shows as its name or vanished:** it was typed or pasted as text. Delete it and insert it again with the Dynamic Content icon (Visual tab).
- **Everything below a module disappeared on the live page:** a Code module's embed is broken. Open the Code module (`EMBED - …` in Layers) and check it ends with `</iframe>`.
- **The subtab bar changed on every page:** that's how a Component works. Undo with Ctrl+Z before saving, or **Edit Component** and change it back.
- **A jump link lands with its heading hidden under the bars:** the section is missing its `so-ed-sec` / `so-tr-part` / `so-tr-w9` / `so-fq-group-title` class.
- **The W-9 email doesn't arrive:** Apps Script → **Executions**: the error is listed there. 📸 it. Never "fix" it by uploading the W-9 to WordPress.
- **A page lost its password by mistake:** Pages list → Quick Edit → **Password:** the New site password → Update.
- **Wrong layout loaded:** Ctrl+Z, or close without saving (Exit → don't save).

## Checkpoint 5 (Invitational)
Per page (📸 desktop + phone, next to the prototype at the same width):
- [ ] **Overview:** framed photo with three paragraphs; 6 facts in 3 columns (1 on phones); 3 centered numbered steps with lines between the circles (none on tablets); the fee and deadline with red bars, "at 11:59 PM" under the date, beside "Ready to register?" and the button pair; three open columns; dark closing band with Register + Contact us.
- [ ] **Payment Details:** Details with the fee and deadline; Payment options in two open columns (Zelle or PayPal | Check) with the real details; the gray W-9 section with the steps, the dashed officer note and the working form card; the dark band with Contact us + Invitational FAQ. **No W-9 file anywhere on the site.**
- [ ] **Events & Rules:** four plain type columns under red rules, the four lists starting level; sentence + two external buttons under a rule; the gray rules section with two buttons.
- [ ] **Event Day:** the bordered "On this page" bar (every link lands correctly); timeline with tinted rows beside two cards; What to bring list; map beside the numbered key; three centered arrival steps; impound columns + button; dining columns; awards text with the photo on the right; two contact columns (Help Desk | Email or Discord). White and gray alternate.
- [ ] **Past Tests & Results:** the year table (five years) and the Best practices box below it.
- [ ] **Invitational FAQ:** sticky topic list (pills on tablets and phones); 25 toggles in 5 groups; closing band with one button.

Whole set:
- [ ] On every page the subtab bar shows Overview, Payment Details, Events & Rules, Event Day, Past Tests & Results, FAQ; it marks the current page in red, sticks under the header when scrolling, and scrolls sideways on a phone.
- [ ] The banners show the photo slowly zooming out under the charcoal fade, and the crumbs read *Home / New site / Invitational / …*.
- [ ] Every page is still **Password protected** in the Pages list.
- [ ] Logged in, yellow tags and dashed officer notes show. (Visitors' view is checked in Phase 8.)
- [ ] Old site unchanged in an incognito window.
- [ ] Divi Library: the 3 items from Part A, and nothing else new.
- [ ] `wp-notes/phase5-overview-source.html` saved (Step 8g).

**Next:** [phase-5b.md](phase-5b.md) (About, Get Involved, Contact) uses the same recipe and blocks.
