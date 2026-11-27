# Phase 3: Header and footer

**What you'll end with:**
- every page of the [page tree](README.md#the-page-tree-were-building) created, empty, with the right parent (Phases 4–5 fill them; they don't create pages)
- **Main menu (new)** filled: Invitational, About | logo | Get Involved, Contact, with dropdowns
- three small footer menus
- the real **header** in the "New site" template: red announcement bar, white main bar with the logo in its arc badge, dropdowns, a bar that shrinks as you scroll, and a phone menu
- the real **footer**: 4 columns and a bottom line
- `wp-css/03-header-footer.css` pasted into Custom CSS
- new names: color variable **New - Footer Dark**; presets **New - Main Menu**, **New - Footer Menu**, **New - Footer Heading**, **New - Footer Text**

**Time:** about 3 hours. Three sittings work well: **Part A** pages and menus (Steps 1–4, ~1 h 15 min), **Part B** header and CSS (Steps 5–7, ~1 h), **Part C** footer and checks (Steps 8–10, ~45 min).

**Before you start:**
- Checkpoint 2 passed: the "New –" variables and presets from [CONVENTIONS.md](CONVENTIONS.md) exist, and `02-base.css` is in Custom CSS.

**Quick reference** (so you don't have to look back):
- **Use a variable in a field:** hover the field → click the small **Dynamic Content** icon → pick the variable by name (e.g. **New - Ink**). For a see-through color, type the % in the box next to the variable's name.
- **Phone/tablet value:** hover the setting's name → responsive icon (phone/monitor) → type the value in the **Phone** (or **Tablet**) row.
- **Hover value:** hover the setting's name → the mouse-pointer icon → set the value in the **Hover** row.
- **Add a class:** Advanced → **Attributes** → **+ Add Attribute** → Name `class`, Target Element **Module**, Value e.g. `so-card`.
- **Pick an existing preset:** preset selector at the top of the panel → click the preset's **name** (not its ⚙).
- Every new preset's steps are written out where it's made.
- **Columns must be Flex.** Whenever a step has you set something on a column, first check **Design → Layout → Layout Style** says **Flex**. If it says **Block**, switch it to **Flex**. Gap settings only appear in Flex, and our CSS expects Flex.

- Have the **New site password** at hand (Step 1 uses it again).
- Open `prototype\index.html` in a browser tab (File Explorer → double-click). Bottom-right **? Undecided** → **Reset these to defaults**. You compare the header and footer against it.
- Copy names from this file: they use the en dash `–`.

---

## How it's built

**Header** (Theme Builder → our card → Custom Header). One section, two rows:

| Row (Admin Label) | Class | What's in it |
|---|---|---|
| **Announcement bar** | `so-announce` | Text module (the sentence) + Button module (the "Register your team" link). Red. Scrolls away. |
| **Main bar** | `so-bar` | Menu module (preset **New - Main Menu**, style **Inline Centered Logo**, logo) + Button **Register** (phones/tablets only). White. **Sticky.** |

The section keeps its `so-header` class from Phase 1. That's the CSS fence, so don't remove it.

**Footer** (Custom Footer). One section (class `so-footer`), two rows:

| Row | Class | What's in it |
|---|---|---|
| **Footer top** | `so-footer-top` | 4 columns: logo + blurb · Invitational links · Get Involved links · Contact links |
| **Footer bottom** | `so-footer-bottom` | name of the org · © year · Back to top |

**Divi settings vs. CSS.** Fonts, sizes, backgrounds, padding, the logo, the menus and the sticky behaviour are Divi settings. The CSS does what Divi 5.13.1 can't: the arc badge, the shrink animation, the dropdown look and their gray description lines, the phone menu's look, and the footer grid.

**What Divi does here.** I read these from Divi 5.13.1's own scripts on our site, so they're facts, not guesses:
- **Inline Centered Logo:** Divi counts the menu's **top-level** items (n) and puts the logo before item number round(n/2) + 1. With our 4 tabs that's **2 left | logo | 2 right**. If a 5th top-level item is ever added, the split becomes 3 | 2. So new pages go **under** a tab, never at the top level.
- **Sticky:** while the bar is stuck, Divi adds the class `et_pb_sticky` to it and leaves an invisible copy in its old place, so the page below doesn't jump. Our CSS shrinks the bar (78 → 64px, badge to 70%; on phones 64 → 60px, badge 76% → 60%) whenever that class is there, over 0.5s with the prototype's easing. We use CSS instead of Divi's sticky-state values because the badge is already CSS, and Divi's transition settings can't do the prototype's curve. One place holds all the shrink numbers.
- **Phone menu:** below 981px Divi hides the menu and shows its hamburger. Its phone menu is a copy of the same menu, made by Divi's script. On 5.13.1 the subtabs always show expanded (collapsible ones need 5.16+).

**Phone vs. tablet.** Divi's phone values apply at 767px and narrower, tablet at 768–980px. Where a table gives only a desktop value, leave tablet and phone empty.

---

# Part A: pages and menus

## Step 1: create the five top-level pages (10 min)

**Shortened (Nov 16):** for now, create only **rows 1–5** of the table below: **Home, Invitational, About, Get Involved, Contact**. That's enough for the header menu, and Phase 4 builds Home. The subpages are created in [Phase 4b, Step 2](phase-4b.md), with their final titles and slugs. Its table replaces rows 6–18 below.
**Where:** Admin → **Pages → Add Page** (the classic editor).

Every page is made now, empty, so the menus can link to real pages. **Don't click Use The Divi Builder** on any of them. Phases 4 and 5 open these pages and build them.

**Every new page is password-protected** (decided Nov 16), with **the same password as New site**. The reason: WordPress only lists *published* pages in the **Parent** dropdown and in the menu editor, and a password-protected page counts as published. So:
- every page can be a parent;
- every page can be added to menus as a real page item, which follows the page when it moves at launch;
- officers can review the pages with the password, without needing an account.

Visitors who find a page see only a password box. The only things that can show up anywhere before launch are page *titles*, e.g. in the site's search results as "Protected: Event Day". The test page stays Private.

### The recipe (one page)
1. **Pages → Add Page.** Type the **title** from the table.
2. Right column, **Page Attributes → Parent:** choose the parent from the table. The list is indented: **Invitational** sits under **New site**, and the tab pages only appear there once you've made them (that's why the table goes parents first).
3. **Divi Page Settings → Page Layout:** **No Sidebar**.
4. **Publish → Visibility: Edit** → choose **Password protected**, type the New site password → **OK** → click **Publish**.
5. The page reloads. Under the title is **Permalink: https://org.osu.edu/osuscioly/new/…/** with an **Edit** button. Check the last part against the **Slug** column:
   - It matches: done.
   - It doesn't (e.g. `events-rules` instead of `events`, or `home-2`): click **Edit**, type the slug from the table, **OK**, then click **Update**.

**About "-2" at the end of a slug.** WordPress keeps slugs unique among pages with the **same parent**. Because the address is worked out before the parent is saved, a title like "Home" can clash with the old top-level Home and get `home-2`. That's harmless: under New site its address is `/new/home-2/`, separate from the old `/home/`. Fix it anyway (step 5), so addresses are clean at launch. You can also fix it later: Pages list → hover the page → **Quick Edit** → **Slug** → **Update**. If WordPress puts the `-2` back, a page with that slug already exists under the same parent (look in **Trash** too). Tell me rather than deleting anything.

📸🛑 **Do the first page (Home), then screenshot its editor after saving, and stop.** I want to see the Permalink line and the Parent box once before you do the other four.

**One test on that first page, before the other 17:**
1. Click **Use The Divi Builder** on Home, just to see what opens. The builder should open normally, with an empty page.
2. If the builder shows a **password box** instead of the page, stop and send a screenshot 📸🛑. Then we'd switch the pages back to Private.
3. If it opens normally, click **Exit** without adding anything.

While you're logged in, viewing a password-protected page still asks for the password once. WordPress then remembers it in your browser for about 10 days.

### The pages, in this order (parents first)

| # | Title | Parent | Visibility | Slug |
|---|---|---|---|---|
| 1 | Home | New site | **Password** | `home` |
| 2 | Invitational | New site | **Password** | `invitational` |
| 3 | About | New site | **Password** | `about` |
| 4 | Get Involved | New site | **Password** | `get-involved` |
| 5 | Contact | New site | **Password** | `contact` |
| 6 | Announcements | Invitational | **Password** | `announcements` |
| 7 | Past updates | Invitational | **Password** | `past-updates` |
| 8 | Event Day | Invitational | **Password** | `event-day` |
| 9 | Events & Rules | Invitational | **Password** | `events` |
| 10 | Past Tests & Results | Invitational | **Password** | `past-tests` |
| 11 | FAQ | Invitational | **Password** | `faq` |
| 12 | For School Treasurers | Invitational | **Password** | `treasurers` |
| 13 | What We Do | About | **Password** | `what-we-do` |
| 14 | Impact | About | **Password** | `impact` |
| 15 | Our Team | About | **Password** | `team` |
| 16 | Volunteer | Get Involved | **Password** | `volunteer` |
| 17 | Sponsor Us | Get Involved | **Password** | `sponsor` |
| 18 | FAQ | Get Involved | **Password** | `faq` |

The test page already exists; leave it.

### Check
1. **Pages → All Pages.** The 5 new pages are indented under New site (plus the test page). Every new page says **— Password protected**. The test page stays **— Private**.
2. Incognito window (Ctrl+Shift+N) → `https://org.osu.edu/osuscioly/new/invitational/`: a password box, nothing else. `https://org.osu.edu/osuscioly/new/invitational/event-day/`: also a password box.
3. 📸 the Pages list.

**If something goes wrong:** a wrong title, parent or slug is fixed in **Quick Edit**. A page made twice: hover the extra one → **Trash** (it's empty, nothing is lost). Never trash an old page.

---

## Step 2: Menus screen options (2 min)
**Where:** Admin → **Appearance → Menus**.

1. Top right: **Screen Options ▾**. Under "Show advanced menu properties", tick **Title Attribute** and **Link Target**. Close Screen Options.
2. "Select a menu to edit": choose **Main menu (new)** → **Select**. Before every save in this step and the next, check the **Menu Name** box says the menu you mean, never **Home**.

**About the gray line under each dropdown item:** the prototype shows a short description under each item. WordPress menu items have a **Description** field, but Divi's Menu module doesn't print it. It does print the **Title Attribute** (as `title="…"` on the link), and our CSS shows that as the gray line. The one side effect: holding the mouse still on an item also shows the same text as a small browser tooltip. If we decide we don't like it, we delete one CSS rule and the lines disappear.

---

## Step 3: fill Main menu (new) (15 min)

**Shortened (Nov 16):** add only the **tabs** for now: rows **1, 9, 14 and 19** of the table in 3b (Invitational, About, Get Involved, Contact). To still check the dropdown design, give **Invitational** two **temporary** sub items:
1. Left column → **Custom Links**.
2. URL `#`, Link Text `Sample item one` → **Add to Menu**. Then the same for `Sample item two`.
3. Drag both under Invitational so they read **sub item**.
4. Give each a **Title Attribute** (e.g. `Sample description`) so the gray line shows.

[Phase 4b, Step 3](phase-4b.md) removes these two and adds the real subpages. Its table replaces the rest of the 3b table below.
**Where:** Appearance → Menus → **Main menu (new)**.

### 3a. Add the items, in order
Items are added at the bottom of the list. To keep the order right, add them **one at a time**, in the order of the table.

1. Left column → **Pages** box → **View All** tab. You'll see every page, indented by parent, including all the new password-protected ones.
2. Tick **one** page → **Add to Menu**. Untick it, tick the next, and so on. Some pages are added **twice** (Invitational, About, Get Involved): the second copy becomes the first dropdown item.
3. The Pages box only lists published pages; password-protected ones count as published. If a new page is missing from the list, check in the Pages list that it says **Password protected** and not Private. Don't use a Custom Link instead: a typed `/new/` address breaks at launch.

### 3b. Labels, descriptions and nesting
Click each item's **▾** to open it. Set **Navigation Label** and **Title Attribute** exactly as in the table. Leave **Open link in a new tab** unticked.

To make an item a **dropdown item**, drag it a little to the right under its tab until it indents and reads **sub item**.

| # | Page added | Navigation Label | Title Attribute (the gray line) | Level |
|---|---|---|---|---|
| 1 | Invitational | `Invitational` | | tab |
| 2 | Invitational (again) | `Overview` | `Date, venue, fees and registration` | sub |
| 3 | Announcements | `Announcements` | `Updates for registered teams` | sub |
| 4 | Event Day | `Event Day` | `Schedule, map, parking and food` | sub |
| 5 | Events & Rules | `Events & Rules` | `This season's events and modifications` | sub |
| 6 | Past Tests & Results | `Past Tests & Results` | `Practice with our previous exams` | sub |
| 7 | FAQ (under Invitational) | `FAQ` | `Answers for coaches` | sub |
| 8 | For School Treasurers | `For School Treasurers` | `W-9 and payment information` | sub |
| 9 | About | `About` | | tab |
| 10 | About (again) | `Who We Are` | `Our mission and our story` | sub |
| 11 | What We Do | `What We Do` | `Invitational, outreach and volunteering` | sub |
| 12 | Impact | `Impact` | `Our reach, by the numbers` | sub |
| 13 | Our Team | `Our Team` | `Meet the officers` | sub |
| 14 | Get Involved | `Get Involved` | | tab |
| 15 | Get Involved (again) | `Join the Club` | `For OSU students: committees and membership` | sub |
| 16 | Volunteer | `Volunteer` | `Help run a tournament day` | sub |
| 17 | Sponsor Us | `Sponsor Us` | `Support Science Olympiad at Ohio State` | sub |
| 18 | FAQ (under Get Involved) | `Student FAQ` | `Common questions from students` | sub |
| 19 | Contact | `Contact` | | tab |

Not in the menu: **Home** (the logo is the home link), **Past updates** (reached from Announcements) and the test page. If a label starts with "Protected: ", remove that part.

### 3c. Remove the placeholder and save
1. Open the item **Placeholder** (the Custom Link `#` from Phase 1) with its ▾ → click **Remove** at the bottom of its box. Only that item.
2. **Menu Settings** at the bottom: everything still **unticked** (no Auto add, no Display location).
3. Check the Menu Name box says **Main menu (new)** → **Save Menu**.
4. 📸 the whole menu structure (zoom out if needed).

**If something goes wrong:** an item in the wrong place is dragged back. A wrong item: its ▾ → **Remove**. Nothing here shows anywhere until the header uses the menu in Step 5.

---

## Step 4: the three footer menus (15 min)

**Shortened (Nov 16):** make all three menus now, but in the two page menus add only the pages that exist: **Invitational** (label `Overview`) in Footer - Invitational, and **Get Involved** (label `Join the Club`) in Footer - Get Involved. Footer - Contact is complete now. [Phase 4b, Step 4](phase-4b.md) adds the other items, with their final labels.
**Where:** Appearance → Menus → **create a new menu** (next to "Select a menu to edit").

Make three menus the same way as in Phase 1, Step 4: **Menu Name**, leave every **Menu Settings** box unticked, **Create Menu**, add items, check the name box, **Save Menu**. All items are page items (Pages box, one at a time), except the email and Instagram links, which go outside the site and are **Custom Links**.

**Footer - Invitational (new)**

| Page | Navigation Label |
|---|---|
| Invitational | `Overview` |
| Announcements | `Announcements` |
| Event Day | `Event Day` |
| Events & Rules | `Events & Rules` |
| Past Tests & Results | `Past Tests & Results` |

**Footer - Get Involved (new)**

| Page | Navigation Label |
|---|---|
| Get Involved | `Join the Club` |
| Volunteer | `Volunteer` |
| Sponsor Us | `Sponsor Us` |
| FAQ (under Get Involved) | `Student FAQ` |
| Our Team | `Our Team` |

**Footer - Contact (new)**

| Item | URL | Navigation Label / Link Text | Open in a new tab |
|---|---|---|---|
| Custom Link | `mailto:osuscienceolympiad@gmail.com` | `osuscienceolympiad@gmail.com` | no |
| Custom Link | `https://www.instagram.com/osu.scioly/` | `@osu.scioly` | **yes** (tick it in the item's box) |
| Page: Contact | | `Contact form` | no |

> **The email item (first row) is not part of the final footer.** It comes out before launch in [Phase 8, step A0b](phase-8.md#part-a-pre-launch-checklist-the-days-before). If you are building the footer from scratch, leave it out.

All items stay at the top level (no sub items). The mail and Instagram icons are added by the CSS, because it recognizes those two kinds of link.

📸 each menu. Then check the old **Home** menu is untouched (select it, look, don't save).

---

# Part B: the header

## Step 5: build the header (45 min)
**Where:** Admin → **Divi → Theme Builder**.

**5.0 Back up first** (a Theme Builder change, so Rule 7):
1. Top right of the Theme Builder box → **⇅** (Portability) → **Export** → name `theme-builder-before-phase-3` → **Export**. Move the `.json` into `wp-notes/backups/`.
2. Close the window. Nothing changed.

**5.1 Upload the logo**
1. In File Explorer, copy `prototype\assets\img\logo-mark.png` into `wp-notes\uploads\` and rename the copy `osu-scioly-logo-mark.png`. (The logo is public anyway.)
2. Admin → **Media → Add New Media File** → drag it in. **Media → Library** → click it → **Alternative Text:** `Science Olympiad at Ohio State logo`; **Title:** `Logo mark`. Click **Copy URL to clipboard** and paste the URL into a note: Step 8 needs it. Close.

**5.2 Open the header**
1. **Divi → Theme Builder.** Our card is the one whose bottom reads **Specific Pages: New site / Children of Specific Pages: New site**. Don't click anything on the other cards.
2. On our card, **Custom Header** → **✏**. The builder opens with one section, one row and the Text module **NEW HEADER (placeholder)**.

**5.3 The section**
1. Select the section (blue outline → ⚙). The panel says **Section**.
2. **Advanced → Attributes:** the `class` = `so-header` attribute is still there. Don't change it.
3. **Design → Spacing → Padding:** Top `0px`, Bottom `0px`. (Divi's own section padding would otherwise add white space.)
4. **Content → Meta → Admin Label:** `Header`.

**5.4 Row 1: the announcement bar**
Select the row (green outline → ⚙). No preset (this row is full width, unlike New - Row).

| Where | Setting | Value |
|---|---|---|
| Content → **Background** | Background Color | variable **New - Red** |
| Design → **Sizing** | Width / Max Width | `100%` / `100%` |
| Design → **Spacing** → Padding | Top / Bottom | `8px` / `8px` |
| | Left / Right | `24px` / `24px` (Phone: `16px` / `16px`) |
| Advanced → **Attributes** | `class` / **Module** / `so-announce` | |
| Content → **Meta** | Admin Label | `Announcement bar` |

**5.5 The announcement text**
Select the Text module **NEW HEADER (placeholder)** (⚙).
1. **Content → Text → Body:** select all its text and type:
   `Registration for the 2027 Ohio State Invitational is now open.`
   The year is **typed**. Divi 5.13.1 can't mix typed words and a variable in one field, and a whole-sentence variable would hide the words from officers. The year goes on Phase 7's yearly "year sweep" list.
2. Design, no preset:

| Where | Setting | Value |
|---|---|---|
| Design → **Text** | Font | variable **New - Body Font** |
| | Font Weight | **Regular** (400) |
| | Text Size | `15px` (Phone: `14px`) |
| | Text Color | variable **New - White** |
| | Line Height | `1.45em` |
| | Text Alignment | **Center** |

3. **Content → Meta → Admin Label:** `Announce: text`. (Phase 7 duplicates the announcement pieces and expects labels starting "Announce:".)

**5.6 The "Register your team" link**
1. Hover the Text module → round **+** at its bottom edge → **Button**.
2. Leave the preset on **Default** and don't touch Design: the CSS turns this button into a white underlined link with an arrow. (Never edit the Default preset itself.)
3. **Content → Text → Button Text:** `Register your team`
4. **Content → Link → Button Link URL:** hover → Dynamic Content icon → **New - Registration Form**. **Button Link Target:** **In The New Tab**.
5. **Advanced → Attributes:** `class` / **Module** / `so-announce-link`.
6. **Content → Meta → Admin Label:** `Announce: link`.

In the builder the two sit one under the other and the button looks like a plain Divi button. That's expected: the CSS (Step 6) puts them on one line.

**5.7 Row 2: the main bar**
1. Hover Row 1 (green outline) → the green round **+** at its bottom edge → the **one column** layout. A new empty row appears below. **If your screen differs: 📸🛑**
2. Select the new row (⚙):

| Where | Setting | Value |
|---|---|---|
| Content → **Background** | Background Color | variable **New - White** |
| Design → **Sizing** | Width / Max Width | `100%` / `100%` |
| Design → **Spacing** → Padding | Top / Bottom | `0px` / `0px` |
| | Left / Right | `24px` / `24px` (Phone: `16px` / `16px`) |
| Advanced → **Attributes** | `class` / **Module** / `so-bar` | |
| Advanced → **Scroll Effects** | **Sticky Position** | **Top** (may read **Stick to Top**) |
| | Sticky Top Offset (if shown) | `0px` |
| | Bottom Sticky Limit (if shown) | **None** |
| | everything else | leave as it is |
| Content → **Meta** | Admin Label | `Main bar` |

📸🛑 **Screenshot the Scroll Effects group with the sticky options showing, and stop.** It's the first sticky setting; I want to see its options on your screen.

The sticky setting goes on this **row**, not the section, so the red bar above it scrolls away and only the white bar sticks.

**5.8 The Menu module**
1. In the empty row: dark **+** → search `Menu` → **Menu** (not Fullwidth Menu).
2. **Content → Content → Menu:** **Main menu (new)**.
3. **Content → Logo → Add Image** → **Media Library** tab → click **Logo mark** → the blue choose/insert button.
4. In the same Logo group, if these fields exist:
   - **Logo Alt Text:** `Science Olympiad at Ohio State home`
   - **Logo Link URL:** `https://org.osu.edu/osuscioly/new/home/` (if your Home slug is still `home-2`, fix that first, Step 1)
   - **Logo Link Target:** **In The Same Window**

   **If there's no Logo Link URL field: 📸🛑**
5. Make the preset (top bar on **Desktop** first):
   1. Preset selector at the top of the panel → **Add New Preset**. Never click the ★ or the ⚙ next to "Default".
   2. **Content → Preset Settings → Preset name:** `New - Main Menu`.
   3. Set everything in the table below.
   4. **Save Preset**.

| Where | Setting | Value |
|---|---|---|
| Design → **Layout** | Style (the dropdown with Left Aligned / Centered / Inline Centered Logo) | **Inline Centered Logo** |
| Design → **Menu Text** | Font | variable **New - Body Font** |
| | Font Weight | **Semi Bold** (600) |
| | Text Size | `17.5px` |
| | Letter Spacing | `0.01em` |
| | Line Height | `1em` |
| Design → **Dropdown Menu** | Dropdown Menu Line Color | variable **New - Red** |
| Design → **Icons** | Hamburger Menu Icon Color | variable **New - Ink** |
| | Hamburger Menu Icon Font Size | `24px` |

   **Leave every other color empty** (menu text, active link, dropdown text, mobile menu). Divi prints its menu colors so strongly that they'd override the hover and "current page" colors, so the CSS sets the menu colors instead.

   **Save Preset**.
6. **Content → Meta → Admin Label:** `Main menu`.

The builder may show the logo above the menu or at a different size. Judge it on the real page (Step 7): the badge and the logo's place in the middle are made by Divi's front-end script and our CSS, which the builder doesn't fully run.

**5.9 The Register button (phones and tablets)**
1. Hover the Menu module → round **+** at its bottom edge → **Button**.
2. Preset: **New - Button Red** (click its name).
3. **Content → Text → Button Text:** `Register`
4. **Content → Link → Button Link URL:** Dynamic Content icon → **New - Registration Form**. **Button Link Target:** **In The New Tab**.
5. Module settings (these override the preset for this button only):

| Where | Setting | Value |
|---|---|---|
| Design → **Button** | Show Button Icon | **No** (off) |
| | Text Size | `15px` |
| Design → **Spacing** → Padding | Top / Bottom | `11px` / `11px` |
| | Left / Right | `16px` / `16px` |
| Advanced → **Attributes** | `class` / **Module** / `so-bar-register` | |
| Advanced → **Position** | Position | **Absolute** |
| | Location (the 3×3 grid of dots) | **middle row, right** |
| | Horizontal Offset / Vertical Offset | `0px` / `0px` |
| Advanced → **Visibility** | Disable On | **Desktop** (tick only Desktop) |
| Content → **Meta** | Admin Label | `Register (header)` |

The prototype shows this button only below 981px, and so does Divi's **Desktop** visibility. It's its own module so Phase 7 can give it a "Registration closed" twin with date conditions.

**If any field in the table doesn't exist: 📸🛑**

**5.10 Save**
1. **Save** (top right), then **Exit**. You're back in the Theme Builder.
2. If the top-left button says **Save Changes**, click it. It turns into **All Changes Saved**.

**If something goes wrong:** inside the builder, **Ctrl+Z** undoes. To get the old header back completely, import `theme-builder-before-phase-3.json` (⇅ → Import), but tell me first. To switch our header off while you wait: our card → **👁** on Custom Header → **Save Changes**. That only affects our pages.

---

## Step 6: paste the CSS (5 min)
**Where:** Admin → **Appearance → Custom CSS**.

1. Scroll to the end of the box. You should see `/* ----- wp-css/02-base.css END ----- */`, then `/* ===== NEW SITE CSS (so-) END ===== */`. (If Phase 4's files are already there, they come after 02-base; 03 still goes right after `02-base.css END`.)
2. Click at the very end of the `02-base.css END` line and press **Enter**. You're on a new empty line just below it.
3. In VS Code, open `wp-css/03-header-footer.css` → **Ctrl+A**, **Ctrl+C**. In the Custom CSS box: **Ctrl+V**.
4. Check the order, scrolling down: `02-base.css END`, `03-header-footer.css START` … `03-header-footer.css END`, then (if present) `04-home.css START` …, and the **NEW SITE CSS (so-) END** line last.
5. Ignore the red ✗ marks. **Save CSS**. Reload (F5): it's all still there. 📸 the end of the box.
6. Incognito → `https://org.osu.edu/osuscioly/`. The old home page looks exactly as before.

**If something goes wrong:** select from `03-header-footer.css START` to `03-header-footer.css END`, delete, **Save CSS**. That fully removes this file.

---

## Step 7: first look at the header (10 min)
**Where:** the test page as visitors see it (Pages list → hover the test page → **View**), next to `prototype\index.html`.

**Desktop** (a full-width browser window):
1. Top: a red bar, "Registration for the 2027 Ohio State Invitational is now open." with a white underlined **Register your team →** on the same line.
2. Below it: the white bar. **Invitational, About** on the left, the logo in the middle inside an arc with a thin red outline that hangs below the bar, **Get Involved, Contact** on the right. No Register button on desktop (the prototype has none there either).
3. Hover **Invitational**: a red underline grows under it, its ▾ turns red and flips, and a dropdown opens toward the left: white, red line on top and bottom, gray lines between items, each item with a gray description under it. Hover an item: gray background, red title. **Get Involved**'s dropdown opens toward the right.
4. Scroll down slowly. The red bar scrolls away. When the white bar reaches the top it stays there and smoothly gets shorter, and the badge smaller. Scroll back to the top: it grows back, and the page below doesn't jump.

**Phone** (on the real page press **F12**, then **Ctrl+Shift+M**, choose e.g. **iPhone 12 Pro**; reload once). Or log in on your phone.
1. The bar: a round-ended **☰** button on the left (on a tablet width it also says **Menu**), the badge in the middle, a red **Register** button on the right.
2. Tap ☰: a white panel slides down under the bar, the badge stays on top. Tabs in big serif type with lines between them, each tab's pages listed under it in gray with a thin line on their left. The button shows an ✕ (and **Close** on tablets). Tap it again: the panel closes.
3. Scroll: the bar sticks and shrinks a little.

📸 Desktop: the top of the page, an open Invitational dropdown, and the bar after scrolling. 📸 Phone: the bar, and the open menu.

Small differences are expected at this point: I fix them from your screenshots and the page source (Step 10). If the header looks completely broken, first try switching it off (Step 5's undo note) and send screenshots.

---

# Part C: the footer and checks

## Step 8: build the footer (30 min)
**Where:** Theme Builder → our card → **Custom Footer** → **✏**. One section (class `so-footer`), one row, the Text module **NEW FOOTER (placeholder)**.

**8.1 Color variable "New - Footer Dark"**
The prototype's footer is the second color mixed 72% with black: `#1F2226`.
1. Far-left bar → stacked-cylinder icon (**Variable Manager**) → open **Colors**.
2. Click the add button at the end of the color list (**+ Add Global Color**, or the **+** that appears when you hover the **Colors** heading). A new row appears.
3. Name: `New - Footer Dark`.
4. Click the swatch → in the picker's hex box type `#1F2226` → Enter → click outside the picker.
5. **Save Variables** (bottom of the panel).

If **New - Second** ever changes, change this one too: mix the new color 72% with black (or ask me).

**8.2 The section**
Select the section (⚙). No preset: **New - Section Dark** is lighter (New - Second) and its CSS forces all text to 80% white, which would override the dimmer bottom line.

| Where | Setting | Value |
|---|---|---|
| Content → **Background** | Background Color | variable **New - Footer Dark** |
| Design → **Spacing** → Padding | Top / Bottom | `0px` / `0px` |
| Advanced → **Attributes** | `class` = `so-footer` is still there; don't change it | |
| Content → **Meta** | Admin Label | `Footer` |

**8.3 Row 1: footer top, 4 columns**
1. Hover the row (green outline). In its green toolbar, find the icon for the column layout (it looks like columns or a grid; Divi calls it **Change Column Structure**). Choose **four equal columns**. The placeholder Text module stays in the first column. **If your screen differs: 📸🛑**
2. Select the **row** (green outline → ⚙; the panel says **Row**) → preset selector → click **New - Row** (pick it, don't edit it).
3. Stay on the same row panel and set these. They change **this row only**, not the preset:

| Where | Setting | Value |
|---|---|---|
| Design → **Spacing** → Padding | Top / Bottom | `72px` / `56px` |
| Advanced → **Attributes** | `class` / **Module** / `so-footer-top` | |
| Content → **Meta** | Admin Label | `Footer top` |

The CSS sets the real column widths (wider first column) and stacks them: 2 per line below 1100px, 1 per line on phones.

**8.4 Three new presets**

**Make the preset** (top bar on **Desktop** first):
1. Select the module (hover → ⚙). The panel's top must say its type.
2. Preset selector at the top of the panel → **Add New Preset**. Never click the ★ or the ⚙ next to "Default".
3. **Content → Preset Settings → Preset name:** the name in bold above each table (`New - Footer Text`, `New - Footer Heading`, `New - Footer Menu`).
4. Set everything in the table below. A value like "(Phone: 18px)": hover the setting's name → responsive icon → type it in the **Phone** row.
5. **Save Preset**. Then fill in the module's content (text, links).

Repeat these 5 steps for each of the three presets below.

**`New - Footer Text`** (Text module). Make it on the placeholder Text module in column 1:

| Where | Setting | Value |
|---|---|---|
| Design → **Text** | Font | variable **New - Body Font** |
| | Font Weight | **Regular** (400) |
| | Text Size | `16px` |
| | Text Color | `rgba(255,255,255,0.8)` (white at 80%: type it in the picker's value box, or pick **New - White** and set **Opacity** 80% if offered) |
| | Line Height | `1.6em` |

**`New - Footer Heading`** (Heading module). Make it in column 2: dark **+** in the empty column → **Heading**.

| Where | Setting | Value |
|---|---|---|
| Design → **Heading Text** | Heading Level | **H4** |
| | Font | variable **New - Body Font** |
| | Font Weight | **Bold** (700) |
| | Text Size | `13px` |
| | Text Color | variable **New - White** |
| | Letter Spacing | `0.14em` (if em isn't accepted: `1.8px`) |
| | Line Height | `1.2em` |
| | Capitalization (or the **TT** button) | **Uppercase** |

**`New - Footer Menu`** (Menu module). Make it in column 2, below the heading: hover the heading → round **+** → **Menu**.

| Where | Setting | Value |
|---|---|---|
| Design → **Layout** | Style | **Left Aligned** |
| Design → **Menu Text** | Font | variable **New - Body Font** |
| | Font Weight | **Regular** (400) |
| | Text Size | `16px` |

No colors (the CSS sets the 80% white and the white hover, as for the main menu).

**8.5 Fill the columns**

| Column | Modules, top to bottom | Content | Admin Label |
|---|---|---|---|
| 1 | Text, **New - Footer Text** | the HTML below | `Footer brand` |
| 2 | Heading, **New - Footer Heading** · Menu, **New - Footer Menu** | `Invitational` · menu **Footer - Invitational (new)** | `Footer heading: Invitational` · `Footer links: Invitational` |
| 3 | same two | `Get Involved` · **Footer - Get Involved (new)** | `Footer heading: Get Involved` · `Footer links: Get Involved` |
| 4 | same two | `Contact` · **Footer - Contact (new)** | `Footer heading: Contact` · `Footer links: Contact` |

For columns 3 and 4, the quickest way is to hover column 2's heading → **⧉** duplicate, then drag the copy into the next column (or add new modules and pick the presets). Change the text and the menu.

**Column 1's HTML.** In the Text module's **Body**, switch the editor to its **Text** tab (HTML view; it's next to **Visual** at the top right of the editor). Select everything, delete it, and paste the block below. Then replace `PASTE-LOGO-URL-HERE` with the logo URL you noted in Step 5.1. **If there's no Text/HTML tab: 📸🛑**

```html
<p class="so-footer-brand"><a href="https://org.osu.edu/osuscioly/new/home/"><span class="so-footer-disc"><img src="PASTE-LOGO-URL-HERE" alt="" width="50" height="50"></span><span class="so-footer-name">Science Olympiad at The Ohio State University</span></a></p>
<p>OSU students organizing the annual Ohio State Invitational for high school Science Olympiad teams, and supporting Science Olympiad across Ohio.</p>
```

The link to Home is typed, so it's on the launch list (it changes when `/new/` goes away). The column 2–4 links are menu items, so they follow the pages automatically.

**8.6 Row 2: footer bottom**

"This row/module only" means: after picking a preset, change the setting in the normal panel. That only affects this one row or module. Changing the preset itself (its ⚙) would change every row or module that uses it.

1. Hover row 1 → green **+** at its bottom → **two equal columns**.
2. Select the new **row** (green outline → ⚙; the panel says **Row**) → preset selector → click **New - Row** (pick it, don't edit it).
3. Stay on the same row panel and set these. They change **this row only**, not the preset:

| Where | Setting | Value |
|---|---|---|
| Design → **Spacing** → Padding | Top / Bottom | `22px` / `28px` |
| Advanced → **Attributes** | `class` / **Module** / `so-footer-bottom` | |
| Content → **Meta** | Admin Label | `Footer bottom` |

   The thin line above this row comes from the CSS.
4. Add **three Text modules** (column 1: one; column 2: two, one under the other). For **each** of them:
   - preset selector → click **New - Footer Text** (pick it, don't edit it);
   - then, on that module only: **Design → Text → Text Size** `14px`, and **Text Color** → variable **New - White** with `62` in the % box (dimmer than the rest of the footer);
   - then its content and Admin Label from the table below.

| Column | Text module content | Admin Label |
|---|---|---|
| 1 | `Science Olympiad at The Ohio State University · An OSU sponsored student organization` | `Footer org line` |
| 2 | the copyright, see below | `Copyright year (automatic)` or `Copyright year (edit every January)` |
| 2 (below it) | `Back to top ↑`, linked: in the **Text** tab paste `<a href="#page-container">Back to top ↑</a>` | `Back to top` |

**The copyright year.** Try the automatic one first:
1. In the copyright module's Body, hover → **Dynamic Content** icon → **Current Date**.
2. Its settings (⚙ on the chip): **Date Format** **Custom** → `Y`. **Before:** `© ` (with a space after ©). **After:** ` ·` (a space, then the middle dot).
3. It should read **© 2026 ·**. Admin Label `Copyright year (automatic)`.

If there's no **Current Date**, no **Custom** format or no **Before/After**: type `© 2026 ·` instead. Admin Label `Copyright year (edit every January)`. It goes on the yearly checklist.

The CSS puts the two right-hand modules side by side, and on phones the whole line wraps under the org name.

**8.7 Save**
**Save**, **Exit**, and **Save Changes** in the Theme Builder if it asks.

---

## Step 9: check everything (15 min)
**Where:** the test page (View), desktop and phone (F12 → Ctrl+Shift+M), next to `prototype\index.html`.

1. **Footer, desktop:** dark charcoal. Column 1: white disc with the logo, the full name in white serif, then the blurb. Columns 2–4: small white spaced capitals headings, links in light gray that turn white and underlined on hover. The email and Instagram links have small icons. A thin line, then the org line on the left and **© 2026 · Back to top ↑** on the right, in a dimmer gray. Click **Back to top**: the page scrolls up.
2. **Footer, phone:** one column; the bottom line wraps. The link lists stay plain lists (no ☰ button).
3. **Header again:** repeat Step 7 quickly on a second page with our header, e.g. the empty **Contact** page (Pages list → hover → **View**). The **Contact** tab is red with its underline there, because you're on it.
4. **The menus link to real pages:** click **Event Day** in the Invitational dropdown. The address is `/new/invitational/event-day/`, and the **Invitational** tab is red. (The page itself is still empty.)
5. **The old site is unchanged.** Incognito window, each one exactly as before (old header, old footer):
   - `https://org.osu.edu/osuscioly/`
   - `https://org.osu.edu/osuscioly/outreach/`
   - `https://org.osu.edu/osuscioly/updates/`
6. **Appearance → Menus:** the old **Home** menu still has its 5 items and **Primary Menu**. **Main menu (new)** and the three footer menus have no display location.

📸 Footer desktop and phone; one old-site page.

---

## Step 10: page source for me (5 min)
I need Divi's real markup to check every CSS selector. Two copies: the page as the server sends it, and the page after Divi's scripts have run (the logo in the middle of the menu, the phone menu and the sticky class only exist after that).

**10a. The source**
1. On the test page (View, logged in, desktop width), press **Ctrl+U**.
2. In the new tab: **Ctrl+A**, **Ctrl+C**.
3. VS Code: File → New Text File, paste, **Save As** `wp-notes/header-source.html`.

**10b. The live header and footer**
1. Back on the test page, scroll down until the white bar is stuck and small.
2. Press **F12** → **Console** tab. Click in it and type this exactly (typing, not pasting; Chrome blocks pasting there until you type `allow pasting`), then press **Enter**:
   ```js
   copy(document.querySelector('.so-header').outerHTML + '\n\n' + document.querySelector('.so-footer').outerHTML)
   ```
   It answers `undefined`. That's fine: the HTML is now on your clipboard.
3. VS Code: New Text File, paste, **Save As** `wp-notes/header-live.html`.

🛑 **Tell me both files are saved, with your Step 7 and Step 9 screenshots, and wait.** I'll check the markup against `03-header-footer.css` and send CSS fixes (and maybe a few setting changes) before you move on to Phase 4 or 5.

---

## Checkpoint 3
- [ ] 5 new top-level pages under New site (Home, Invitational, About, Get Involved, Contact), empty, with the slugs from Step 1. All password-protected (same password as New site). No `-2` slugs.
- [ ] **Main menu (new)**: 4 tabs with their dropdown items, labels and Title Attributes; the placeholder removed; no display location
- [ ] **Footer - Invitational / Get Involved / Contact (new)** menus; no display location
- [ ] Header on the test page: red bar with the link on one line; white bar with 2 | logo badge | 2; dropdowns with red borders, gray dividers and descriptions
- [ ] The bar sticks and shrinks smoothly, grows back without a jump; the red bar scrolls away
- [ ] Phone: ☰ left, badge center, Register right; the menu panel opens and closes
- [ ] Footer: 4 columns on desktop, 1 on phone; © year automatic or labeled "edit every January"
- [ ] `03-header-footer.css` pasted after `02-base.css`
- [ ] `wp-notes/header-source.html` and `wp-notes/header-live.html` saved, and my CSS fixes applied
- [ ] **The old site is unchanged** (Step 9.5)

**For the launch list (Phase 8):** two links are typed with `/new/`: the **Logo Link URL** (Main menu module) and the brand link in the footer's first column. Everything else in the header and footer follows the pages by itself.

**For the yearly checklist (Phase 9):** the year in the announcement sentence (typed), and the © year if it's typed.

**Next:** Phase 4 (Home) or Phase 5 (inner pages). Both use the pages made in Step 1.
