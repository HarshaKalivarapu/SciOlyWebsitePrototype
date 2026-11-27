# Phase 4: Home page

> **Note:** the site runs **Divi 5.19** (updated around Nov 17; this file was written for 5.13.1). Two places may look different:
> - Step 5, "Save as Global" (the invitational card): 5.15+ may call it a **Component**. Screenshot the save window as the step says.
> - Typed years and dates can now be variables inside the sentence (5.18+).
>
> Everything else should match.

**What you'll end with:**
- the **Home** page (password-protected, under New site) rebuilt from `prototype/index.html`, section by section: hero, invitational card, who we are, impact, start here, gallery
- the invitational card saved as a **global** Library item, **New - Invitational card** (Phase 7 adds its date switches)
- 5 new presets: **New - Kicker**, **New - Fact Label**, **New - Fact Value**, **New - Countdown**, **New - Stat**
- `wp-css/04-home.css` (and `05-blocks.css`, which Home also needs) pasted into Custom CSS
- a backup of the whole page in the Library, **New - Home backup**

**Time:** about 4 hours. Split it into three sittings: **Part A** (Steps 1–5), **Part B** (Steps 6–7), **Part C** (Steps 8–12). Click **Save** at the end of every step.

**Before you start:**
- Checkpoints 1–3 passed: the variables and presets from [CONVENTIONS.md](CONVENTIONS.md) exist, `02-base.css` and `03-header-footer.css` are in Custom CSS, and the test page shows the real header and footer.
- Open the prototype: in File Explorer, double-click `prototype\index.html`. Bottom-left **◐ Design options** → **Prototype labels: Hide**. Bottom-right **? Undecided** → **Reset these to defaults**. Keep this tab open; you compare against it all phase.
- **Names use a plain hyphen**, e.g. `New - Kicker`, like the ones you made in Phase 2.

**Quick reference** (so you don't have to look back):
- **Use a variable in a field:** hover the field → click the small **Dynamic Content** icon → pick the variable by name (e.g. **New - Ink**). For a see-through color, type the % in the box next to the variable's name.
- **Phone/tablet value:** hover the setting's name → responsive icon (phone/monitor) → type the value in the **Phone** (or **Tablet**) row.
- **Hover value:** hover the setting's name → the mouse-pointer icon → set the value in the **Hover** row.
- **Add a class:** Advanced → **Attributes** → **+ Add Attribute** → Name `class`, Target Element **Module**, Value e.g. `so-card`.
- **Pick an existing preset:** preset selector at the top of the panel → click the preset's **name** (not its ⚙).
- Every new preset's steps are written out where it's made.
- **Columns must be Flex.** Whenever a step has you set something on a column, first check **Design → Layout → Layout Style** says **Flex**. If it says **Block**, switch it to **Flex**. Gap settings only appear in Flex, and our CSS expects Flex.


---

## How the page is built
Six sections, top to bottom. Every class here goes in **Advanced → Attributes** (`class`, Target **Module**). Two classes in one value are separated by a space.

| # | Section (Admin Label) | Section preset / class | Rows inside |
|---|---|---|---|
| 1 | **Hero** | New - Section Dark / `so-hero` | Hero text (H1, lead) · Hero buttons (column `so-btn-duo so-btn-duo--dark`) |
| 2 | **Invitational card** (global) | none / `so-inv-c`, id `invitational-card` | Card intro · Card facts (`so-inv-c__facts`, 3 columns) · Card countdown · Card buttons (column `so-btn-duo so-btn-duo--light`) |
| 3 | **Who we are** | New - Section | 2 columns, `so-split`: framed photo · text with checklist |
| 4 | **Impact** | New - Section Dark / `so-impact` | Heading (`so-section-head`) · Stats (column `so-stats`, 4 Number Counters) |
| 5 | **Start here** | New - Section | Heading (`so-section-head`) · 3 columns, `so-paths-cols` |
| 6 | **Gallery** | New - Section | Heading + Instagram link (`so-section-head so-section-head--row`, 2 columns) · 4 columns, `so-mosaic` |

**Divi settings vs. CSS.** Text, colors, fonts, padding, photos and animations are Divi settings, so officers can change them. The CSS only does what Divi 5.13.1 can't: the button hover swap, the hero's zoom and fade, the card overlapping the hero, the dots, the countdown labels, the "th"/"+" after numbers, and the grid layouts (stats, start-here columns, mosaic, facts). The grids are in CSS because Divi's per-device column spans are untested on our version, and one class per row keeps them predictable.

**Phone vs. tablet.** Divi's phone values apply at 767px and narrower, tablet at 768–980px. Where a table gives only a desktop value, leave tablet and phone empty.

**Spacing between modules.** A Divi 5 column puts its own gap between modules. Wherever a table below says **Column: Vertical Gap 0**, select that column (Layers, or hover inside it → ⚙) → **Design → Layout → Vertical Gap:** `0px`, the same as the FAQ column in Phase 2 Step 6d. The **Margin Bottom** values in the tables then give the prototype's exact gaps.

---

## Part A

## Step 1: paste the CSS (10 min)
**Where:** Admin → **Appearance → Custom CSS**.

Home uses two files: `04-home.css` (this phase) and `05-blocks.css` (the shared blocks: section headings, checklist, framed photo, stats). The second one is pasted now because Home needs it; Phase 5 only replaces it if it changed.

1. Scroll to the end of the box. You should see `/* ----- wp-css/03-header-footer.css END ----- */` (or similar), then the line `/* ===== NEW SITE CSS (so-) END ===== */`.
2. Click at the very start of the **NEW SITE CSS (so-) END** line and press **Enter** once, then the **↑** arrow key. You're on an empty line between `03-header-footer.css END` and the END marker.
3. In VS Code, open `wp-css/04-home.css` → **Ctrl+A**, **Ctrl+C**. In the Custom CSS box: **Ctrl+V**.
4. Press **Enter**. In VS Code, open `wp-css/05-blocks.css` → **Ctrl+A**, **Ctrl+C**. Back in the box: **Ctrl+V**.
5. Check the order, scrolling down: `02-base.css END`, … `03-header-footer.css END`, `04-home.css START` … `04-home.css END`, the `05-blocks.css` header and its rules, then **NEW SITE CSS (so-) END** on its own line, last.
6. Ignore the red ✗ marks. Click **Save CSS**. Reload (F5): everything is still there. 📸 the end of the box.
7. Incognito window (Ctrl+Shift+N) → `https://org.osu.edu/osuscioly/`. The old home page looks exactly as before.

**If something goes wrong:** select from `04-home.css START` to the last line before the END marker, delete, **Save CSS**. That removes both files.

---

## Step 2: upload the photos (15 min)
**Where:** File Explorer, then Admin → **Media → Add New Media File** (older WordPress: **Media → Add New**).

These are the prototype's placeholder campus photos. Files in the Media Library are **public by URL**, so only upload photos that are fine for anyone to see.

1. In File Explorer, make the folder `wp-notes\uploads\` (wp-notes isn't in git). Copy the six files below from `prototype\assets\img\` into it and rename each copy to its new name. Don't rename the originals; the prototype uses them.
2. Drag all six onto the **Add New Media File** page. Wait until each shows its thumbnail.
3. **Media → Library**, click each photo. In **Attachment details**, fill in **Alternative Text** and **Title** from the table. Changes save on their own. Close the window (X).

| Prototype file | Rename the copy to | Used for | Alternative Text | Title |
|---|---|---|---|---|
| `hero-oval-aerial.jpg` | `osu-oval-aerial-dusk.jpg` | Hero background | `Aerial view of the Oval on Ohio State's campus at dusk` | `Oval aerial at dusk` |
| `about-thompson.jpg` | `osu-thompson-library.jpg` | Who we are | `Thompson Library on Ohio State's campus` | `Thompson Library` |
| `photo-rpac.jpg` | `osu-rpac-evening.jpg` | Gallery 1 ("Awards ceremony") | `The RPAC on Ohio State's campus in the evening` | `RPAC evening` |
| `photo-mirror-lake.jpg` | `osu-mirror-lake.jpg` | Gallery 2 ("Build events") | `Mirror Lake on Ohio State's campus` | `Mirror Lake` |
| `photo-university-hall.jpg` | `osu-university-hall.jpg` | Gallery 3 ("Test sessions") | `University Hall on Ohio State's campus` | `University Hall` |
| `photo-oval-spring.jpg` | `osu-oval-spring.jpg` | Gallery 4 ("Our volunteers") | `The Oval on Ohio State's campus in spring` | `Oval in spring` |

**Which need real photos before launch:**
- **Gallery (all four):** the captions describe tournament moments, but the photos are buildings. They need real tournament photos, or the gallery stays hidden at launch (decide).
- **Who we are:** should become a club group photo.
- **Hero:** fine as is; a tournament-day crowd or awards photo would be better.
- **People:** no photo where a student's face can be recognized goes up without that student's permission (minors at the tournament especially). See OPEN-QUESTIONS.md.

📸 the Media Library showing the six photos.

---

## Step 3: open Home in the builder (5 min)

### 3a. Set the time zone (once)
**Where:** Admin → **Settings → General**.
1. Find **Timezone**. The countdown counts to 7:30 AM in this time zone, so it must be **New York**.
2. **Checked Nov 18: it says UTC+0.** Change it once, so every date and time on the new site (the countdown, Phase 7's date switches) works in Columbus time:
   - **Timezone** dropdown → under **America**, choose **New York** (not "UTC-5": a city follows daylight saving time automatically).
   - Scroll down → **Save Changes**.
   - The line under it now shows the local time. Check that it matches your clock.

   This is a site-wide setting, but the old site shows no dates or times, so visitors won't see any difference.

### 3b. Page settings
**Where:** **Pages → All Pages**.

🛑 **There are two pages called Home.** The **old** one is at the top level and is the live home page. **Never open it in the builder.** Ours is indented under New site, reads **— Home — Password protected**, and its **View** link ends in `/new/home/`. Hover over its **View** link and check the address in the bottom-left corner of the browser before clicking anything else.

1. Hover **— Home** (ours) → **Edit**. The classic editor opens.
2. **Divi Page Settings** box: nothing to change. Once a page uses the Divi Builder, Divi hides the **Page Layout** option and makes the page full width (no sidebar) by itself. You'll only see **Dot Navigation** (leave **Off**) and **Hide Nav Before Scroll** (leave **Default**).
3. **Publish** box: **Visibility: Password protected** (set in Phase 3). If it isn't, click **Edit** next to Visibility → **Password protected** → the New site password → **OK** → **Update**.
4. Click **Use The Divi Builder** (or, if the button reads **Edit With The Divi Builder**, that one).
5. If Divi asks how to start, choose **Build From Scratch**. You get one empty section with an empty row.

**If your screen differs: 📸🛑**

### 3c. Our page addresses (for buttons and links)
**Nothing to do in WordPress here.** This is a lookup table: later steps (the hero buttons in Step 4, the "Learn more" and path links further down) send you back here for the address to type into a button's **Link URL** field.

Just check once that the addresses are right: Pages list → hover each page → **View** → look at the address bar. They should be:

| Page | Address to type (starts with `/osuscioly/`) |
|---|---|
| About | `/osuscioly/new/about/` |
| Get Involved | `/osuscioly/new/get-involved/` |
| Volunteer | `/osuscioly/new/get-involved/volunteer/` |
| Invitational | `/osuscioly/new/invitational/` |

If an address is different, write the real one into this table (edit this file), so the later steps show it.

These addresses all change at launch, when `/new/` disappears. Phase 8 fixes them for every page at once, so type them as shown.

---

## Step 4: Hero (30 min)
**Where:** Home in the builder. Compare with the top of `index.html`.

### 4a. The section
1. Select the section (hover until the **blue** outline shows → ⚙). The panel says **Section**.
2. Preset selector → **New - Section Dark** (click the name, not ⚙).
3. **Content → Background:** open its **image** tab (a picture icon among color / gradient / image / video). Click **Add Image** (or the upload box) → **Media Library** → **osu-oval-aerial-dusk.jpg** → the blue button at bottom right (e.g. **Set As Background**). Then:
   - **Background Image Size:** **Cover**
   - **Background Image Position:** **Center**
   - **Background Image Repeat:** **No Repeat**

   **If your screen differs: 📸🛑**
4. **Design → Sizing → Min Height:** `min(80vh, 740px)`. **Phone:** `0px`. If the field won't take `min(…)`, type `80vh` and tell me.
5. **Design → Spacing → Padding:** Top `96px`, Bottom `176px` (**Phone:** Top `80px`, Bottom `140px`). Left/Right stay `0px` from the preset.
6. **Advanced → Attributes → + Add Attribute:** `class` / **Module** / `so-hero`. The preset's own class (`so-section-dark`) stays; this adds a second one.
7. **Content → Meta → Admin Label:** `Hero`. Close the panel.

### 4b. Row "Hero text"
1. Select the row (green outline → ⚙) → preset **New - Row**. **Admin Label:** `Hero - text`.
2. Select its column → **Column: Vertical Gap 0** (see "Spacing between modules" above).
3. Add the modules (dark **+** in the empty row; then the round **+** under each module):

| Module | Preset | Content | Settings on this module |
|---|---|---|---|
| Heading | **New - H1** | `Science Olympiad at Ohio State` | Design → Heading Text: **Text Size** `clamp(42px, 5.6vw, 72px)` on Desktop and Tablet, `38px` on Phone; **Line Height** `1.03em`. Design → Sizing: **Max Width** `660px` |
| Text | **New - Lead** | `We're OSU students, many of us Science Olympiad alumni, who write the tests, run the events, and host the annual Ohio State Invitational for high school teams.` | Design → Sizing: **Max Width** `560px`. Design → Spacing: **Margin Bottom** `34px` |

The white colors and the 22px gap under the title come from the CSS. If Text Size won't take `clamp(…)`: Desktop `72px`, Tablet `54px`, Phone `38px`.

### 4c. Row "Hero buttons"
1. Hover the row → green **+** at its bottom → single column. Select the new row → preset **New - Row**. **Admin Label:** `Hero - buttons`.
2. Select its **column** → Advanced → Attributes → `class` / **Module** / `so-btn-duo so-btn-duo--dark`.
3. Two Button modules, both preset **New - Button On Dark**:

| # | Button Text | Button Link URL | Link Target |
|---|---|---|---|
| 1 | `Learn about us` | `/osuscioly/new/about/` | same tab |
| 2 | `Get involved` | `/osuscioly/new/get-involved/` | same tab |

Nothing else goes in this column. The CSS expects exactly two buttons.

### 4d. Save and look
1. **Save**. Then **Exit** and look at the real page (logged in).
2. Compare with the prototype's hero:
   - photo with a dark charcoal fade on the left, slowly zooming out over the first 16 seconds
   - the title, the lead, and two outlined buttons. **Learn about us** is filled white with an arrow. Hover **Get involved**: the fill and the arrow move to it; move away and they go back.
3. Phone (F12 → **Ctrl+Shift+M** → iPhone 12 Pro): the buttons are full width, one under the other.

📸🛑 **Desktop and phone screenshots of the hero, and stop.** If the photo doesn't zoom, or the fade looks doubled or missing, Divi 5 may draw section backgrounds differently than expected; I'll adjust the CSS from your screenshot.

---

## Step 5: Invitational card (45 min)
**Where:** Home in the builder. Compare with the white card under the hero.

The card is one section. The CSS makes the section the white card (1000px wide, rounded, shadow) and pulls it 120px up over the hero. Its four rows are full card width.

### 5a. The section
1. Hover the Hero section → blue **+** at its bottom → **Regular** → single column.
2. Select the new section. **Leave its preset on Default** (don't edit the Default preset; just don't pick one).
3. **Advanced → Attributes:**
   - **+ Add Attribute:** `class` / **Module** / `so-inv-c`
   - **+ Add Attribute** again: Attribute Name `id` / **Module** / `invitational-card`. This lets a link jump to the card (the "scroll" hero option uses it).
4. **Admin Label:** `Invitational card`.
5. **No gaps between the card's rows.** With the top bar on **Desktop**: **Design → Layout → Vertical Gap:** `0px`. Divi 5 otherwise puts 60px of white between every row in a section, which splits the gray countdown band from the gray buttons band. (Checked Nov 18 on the real page: the 60px gap comes from the section.) If the section's Layout group has no Vertical Gap: 📸🛑.

The builder may not show the overlap or the white card shape. Check on the real page in 5f.

### 5b. Row "Card – intro"
1. Select the row. **No preset.** **Admin Label:** `Card - intro`.
2. **Design → Spacing → Padding:** Top `52px`, Right `56px`, Bottom `36px`, Left `56px` (**Phone:** `36px` / `22px` / `36px` / `22px`).
3. Its column: **Column: Vertical Gap 0**, set with the top bar on **Desktop** (Nov 18: this one had gone in as a phone-only value, so desktop still had a 30px gap).
4. Modules:

| Module | Preset | Content | Settings on this module |
|---|---|---|---|
| Text | **New - Kicker** (new, 5c) | `Featured event` | Design → Text: **Letter Spacing** `0.16em`. Design → Spacing: **Margin Bottom** `16px` |
| Heading | **New - H2** | `The 2027 Ohio State Invitational` | Heading Text: **Text Size** `clamp(30px, 3.6vw, 46px)` on Desktop and Tablet, `30px` on Phone |
| Text | **New - Lead** | `Our 6th annual invitational: a full day of in-person Science Olympiad competition on Ohio State's campus for high school teams, with every test written by OSU students.` | Design → Text: **Text Size** `18px` (Phone `16.5px`). Design → Sizing: **Max Width** `780px`, **Module Alignment** **Center** |

Centering and the 14px gap under the title come from the CSS.

### 5c. Preset "New - Kicker" (Text module)
A small red label, like the eyebrow but **without** the red line (so no class). Make it on the "Featured event" Text module, **before** typing its content.

**Make the preset** (top bar on **Desktop** first):
1. Select the module (hover → ⚙). The panel's top must say its type.
2. Preset selector at the top of the panel → **Add New Preset**. Never click the ★ or the ⚙ next to "Default".
3. **Content → Preset Settings → Preset name:** `New - Kicker`.
4. Set everything in the table below. A value like "(Phone: 18px)": hover the setting's name → responsive icon → type it in the **Phone** row.
5. **Save Preset**. Then fill in the module's content (text, links).

| Where | Setting | Value |
|---|---|---|
| Design → **Text** | Font | variable **New - Body Font** |
| | Font Weight | **Bold** (700) |
| | Text Size | `13px` |
| | Text Color | variable **New - Red** |
| | Letter Spacing | `0.12em` |
| | Line Height | `1em` |
| | Capitalization | **Uppercase** |
| Design → **Spacing** → Margin | Bottom | `12px` |

**Save Preset**, then set this module's own Letter Spacing `0.16em` and Margin Bottom `16px` (the table in 5b) and type the content. The "Start here" columns use the preset as it is.

### 5d. Row "Card – facts"
1. Hover the intro row → green **+** → **three equal columns**. **No preset.** **Admin Label:** `Card - facts`.
2. Row: **Advanced → Attributes:** `class` / **Module** / `so-inv-c__facts`. **Design → Spacing → Padding:** `0px` on all four sides.
3. Each of the three columns: **Column: Vertical Gap 0**.
4. In each column, two Text modules: a label, then a value.

| Column | Label (preset **New - Fact Label**) | Value (preset **New - Fact Value**) |
|---|---|---|
| 1 | `Date` | the variable **New - Invitational Date** (body field → Dynamic Content icon → **New - Invitational Date**, as in Phase 2 Step 6c) |
| 2 | `Location` | `The Ohio State University` |
| 3 | `Division` | `Division C (high school)` |

Make the two presets on column 1's modules, then pick them by name in columns 2 and 3 (preset selector → click the preset's **name**, not its ⚙).

**Make the preset** (top bar on **Desktop** first):
1. Select the module (hover → ⚙). The panel's top must say its type.
2. Preset selector at the top of the panel → **Add New Preset**. Never click the ★ or the ⚙ next to "Default".
3. **Content → Preset Settings → Preset name:** `New - Fact Label` (on the label Text module), then `New - Fact Value` (on the value Text module).
4. Set everything in the table below. A value like "(Phone: 18px)": hover the setting's name → responsive icon → type it in the **Phone** row.
5. **Save Preset**. Then fill in the module's content (text, links).

| Preset | Font | Weight | Size | Color | Line Height | Other |
|---|---|---|---|---|---|---|
| `New - Fact Label` | **New - Body Font** | **Bold** (700) | `13px` | **New - Muted** | `1.3em` | Letter Spacing `0.1em`, **Uppercase**, Margin Bottom `6px` |
| `New - Fact Value` | **New - Body Font** | **Semi Bold** (600) | `18px` (Phone `16px`) | **New - Ink** | `1.35em` | |

The dividers between the facts, and stacking them on phones, come from the CSS.

### 5e. Row "Card – countdown"
1. Hover the facts row → green **+** → single column. **No preset.** **Admin Label:** `Card - countdown`.
2. Row settings:
   - **Content → Background → Background Color:** variable **New - Surface**
   - **Design → Border:** **Border Width** on the **Top** side only `1px`, color variable **New - Line**, style **Solid**
   - **Design → Spacing → Padding:** Top `34px`, Right `32px`, Bottom `0px`, Left `32px` (**Phone:** `28px` / `20px` / `0px` / `20px`)
3. In the column: **+** → search `Countdown` → **Countdown Timer**.
4. **Content:**
   - **Title:** leave empty (delete any default text).
   - **Date** (a date/time picker): **January 23, 2027**, **7:30 AM**. If you can type it, the format is usually `2027-01-23 07:30`.

   📸🛑 **Screenshot the Content tab with the date set, and stop.** I want to see the date field's format and whether it shows a time zone.
5. Make preset **New - Countdown** on this module.

**Make the preset** (top bar on **Desktop** first):
1. Select the module (hover → ⚙). The panel's top must say its type.
2. Preset selector at the top of the panel → **Add New Preset**. Never click the ★ or the ⚙ next to "Default".
3. **Content → Preset Settings → Preset name:** `New - Countdown`.
4. Set everything in the table below. A value like "(Phone: 18px)": hover the setting's name → responsive icon → type it in the **Phone** row.
5. **Save Preset**. Then fill in the module's content (text, links).

| Where | Setting | Value |
|---|---|---|
| Content → **Background** | Background Color | none (leave empty; the CSS keeps it transparent) |
| Design → **Text** | Text Alignment | **Center** |
| Design → **Numbers Text** | Font / Weight | **New - Heading Font** / **Semi Bold** (600) |
| | Text Size | `42px` (Phone `30px`) |
| | Text Color | **New - Ink** |
| | Line Height | `1em` |
| Design → **Separator Text** | Font / Weight | **New - Heading Font** / **Regular** (400) |
| | Text Size | `34px` (Phone `26px`) |
| | Text Color | `rgba(90,98,112,0.5)` (New - Muted at 50%: if the picker offers Opacity on the variable, use that) |
| | Line Height | `1em` |
| Design → **Spacing** | Padding (all four) | `0px` |
| Advanced → **Attributes** | `class` / **Module** / `so-countdown` | |

   Leave **Label Text** alone: the CSS draws the labels (Divi writes "Day(s)"; ours say "Days", "Hours", "Minutes", "Seconds").
6. **Save Preset**. **Admin Label:** `Countdown`.

7. **Fix "065" days.** Divi always shows days with 3 digits (its own script pads them, and there's no setting to turn it off). These steps add a small script that turns "065" into "65":
   1. Hover the Countdown module → small round **+** at its bottom edge → search `Code` → **Code**.
   2. **Content → Code**: paste exactly this:
      ```html
      <script>
      /* Divi always shows 3 digits for days (065). This drops the leading zeros (65). */
      (function () {
        function fix(el) {
          var t = el.textContent;
          var s = t.replace(/^0+(?=[0-9])/, '');
          if (s !== t) { el.textContent = s; }
        }
        function start() {
          document.querySelectorAll('.so-countdown .days .value').forEach(function (el) {
            fix(el);
            new MutationObserver(function () { fix(el); }).observe(el, { childList: true, characterData: true, subtree: true });
          });
        }
        if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { start(); }
      })();
      </script>
      ```
   3. **Advanced → Attributes → + Add Attribute:** `class` / **Module** / `so-script`.
   4. **Admin Label:** `SCRIPT - Countdown days (no leading zero)`.
   5. **The builder still shows "065".** It doesn't run scripts. Check on the real page after Save → Exit: it should say **65** (or whatever today's number is).
   6. **Custom CSS:** re-paste the `02-base.css` section. Section 9 is new, and it hides the script's empty module so it leaves no gap. Before copying, close the file's tab in VS Code (**Don't Save**) and reopen it, so you copy the current version. Until you re-paste, the only difference is an extra gap of about 30px under the countdown.
   7. To find the Code module later: it's hidden on the page, so use **Layers** (the 2nd icon in the far-left bar) and click it by its Admin Label.

**What happens at zero:** the timer stops at 00 : 00 : 00 : 00 and stays that way. Phase 7 hides it at the start time and shows "Happening today" instead, with a date condition.

### 5f. Row "Card – buttons"
1. Hover the countdown row → green **+** → single column. **No preset.** **Admin Label:** `Card - buttons`.
2. Row: **Background Color** variable **New - Surface**. **Padding:** Top `26px`, Right `32px`, Bottom `44px`, Left `32px` (**Phone:** `26px` / `20px` / `32px` / `20px`).
3. Its **column** → Attributes → `class` / **Module** / `so-btn-duo so-btn-duo--light`.
4. Two Button modules, both preset **New - Button Outline**:

| # | Button Text | Button Link URL | Link Target |
|---|---|---|---|
| 1 | `Register your team` | the variable **New - Registration Form** (Dynamic Content icon) | **In The New Tab** |
| 2 | `Full invitational details` | `/osuscioly/new/invitational/` | same tab |

5. **Save**, **Exit**, look at the real page. Check against the prototype:
   - The white card overlaps the bottom of the hero, with a soft shadow and rounded corners.
   - "FEATURED EVENT" in red, the title, the gray intro line, all centered.
   - Three facts with thin dividers; the date reads **Saturday, January 23, 2027**.
   - A gray bottom band with the countdown ticking (Days : Hours : Minutes : Seconds), and **Register your team** filled red with an arrow. Hovering **Full invitational details** moves the red fill to it.
   - Phone: facts stacked with lines between them, smaller countdown, full-width buttons.

📸 desktop and phone.

### 5g. Make the card global
Saving it as a **global** Library item means it can be placed on other pages later and edited once (CONVENTIONS: the invitational card is global; Phase 7 relies on it).
1. Back in the builder. Hover the **Invitational card** section → in its blue toolbar, click **⋮** (or right-click the section) → **Save To Library**.
2. The window is called **Add to Section Library** (checked Nov 18 on Divi 5.19). **Section Name:** `New - Invitational card`.
3. **Save To Divi Cloud:** leave **off**.
4. **Save Individual Items:** leave **both** boxes unticked ("Also Save All 4 Rows…", "Also Save All 13 Modules…"). Those would only clutter the Library.
5. Scroll down → **Save As Component:** turn **on**. On Divi 5.19, a "Component" is what older Divi called a "global" item: every copy is the same item, so an edit to one changes all of them.
6. Scroll to the bottom → click the save button.
7. The section's outline/toolbar changes color (components look different from normal sections).

**Save** the page.

**End of Part A.**

---

## Part B

## Step 6: Who we are (20 min)
**Where:** Home in the builder. Compare with "Run by students. Built for competitors."

1. Hover the card section → blue **+** → **Regular** → **two equal columns**. Section preset **New - Section**. **Admin Label:** `Who we are`.
2. Row: preset **New - Row**, plus Attributes `class` / **Module** / `so-split`. **Admin Label:** `Who - split`. (The CSS sets the 80px gap, centers the two columns vertically, and stacks them on tablet and phone.)
3. **Left column:** **+** → **Image**.
   - Content → **Image:** **osu-thompson-library.jpg**. **Alternative Text** (if the module has its own field): `Thompson Library on Ohio State's campus`.
   - Attributes: `class` / **Module** / `so-framed`. (The red offset frame and the 4:3 crop come from the CSS.)
4. **Right column:** **Column: Vertical Gap 0**. Then:

| Module | Preset | Content | Settings on this module |
|---|---|---|---|
| Text | **New - Eyebrow** | `Who we are` | |
| Heading | **New - H2** | `Run by students. Built for competitors.` | |
| Text | **New - Lead** | `Science Olympiad at Ohio State brings together OSU students who want to give back to the competition that shaped them. Every year we build a tournament from the ground up, from writing original tests to running the events on campus.` | **Text Size** `18px` on all devices |
| Text | **New - Body Text** | a bulleted list, below | Attributes `class` / **Module** / `so-checklist`. Spacing: **Margin Bottom** `34px` |
| Button | **New - Button Outline** | Text `More about us`, URL `/osuscioly/new/about/` | |

   **The checklist:** in the Text module's body, switch the editor to its **Text** (HTML) tab if it has one, and paste:
   ```html
   <ul>
   <li>Host the annual Ohio State Invitational for Division C teams</li>
   <li>Write and review original tests for every event</li>
   <li>Connect OSU students with volunteer roles at our invitational and the Ohio State Tournament</li>
   </ul>
   ```
   No HTML tab? Type the three lines in the visual editor, select them, and click the **bulleted list** button. The red ticks come from the CSS.
5. **Save**, view the real page. 📸 desktop and phone (phone: photo on top, text below).

---

## Step 7: Impact (25 min)
**Where:** Home in the builder. Compare with the dark band with four numbers.

### 7a. Section and heading row
1. Hover Who we are → blue **+** → **Regular** → single column. Section preset **New - Section Dark** (its padding is already 84px, as the prototype). Attributes: `class` / **Module** / `so-impact` (the drifting dots). **Admin Label:** `Impact`.
2. Row: preset **New - Row**, plus Attributes `class` / **Module** / `so-section-head`. **Admin Label:** `Impact - heading`. Column: **Vertical Gap 0**.
3. Modules: Text, preset **New - Eyebrow**: `Our impact`. Heading, preset **New - H2**: `A growing tournament, run entirely by students`.

The white text and the red line before "OUR IMPACT" come from the dark-section CSS in 02-base.css. Don't change their colors by hand.

### 7b. Stats row
1. Hover the heading row → green **+** → single column. Preset **New - Row**. **Admin Label:** `Impact - stats`.
2. Its **column**: Attributes `class` / **Module** / `so-stats`, and **Vertical Gap 0**. (The CSS lays the four counters out side by side, 2 × 2 on tablet and phone.)
3. Four **Number Counter** modules in this one column (search `Number Counter`; not "Circle Counter" or "Bar Counters"). Make preset **New - Stat** on the first one; the other three just pick it by name.

**Make the preset** (top bar on **Desktop** first):
1. Select the module (hover → ⚙). The panel's top must say its type.
2. Preset selector at the top of the panel → **Add New Preset**. Never click the ★ or the ⚙ next to "Default".
3. **Content → Preset Settings → Preset name:** `New - Stat`.
4. Set everything in the table below. A value like "(Phone: 18px)": hover the setting's name → responsive icon → type it in the **Phone** row.
5. **Save Preset**. Then fill in the module's content (text, links).

| Where | Setting | Value |
|---|---|---|
| Design → **Text** | Text Alignment | **Left** |
| Design → **Number Text** | Font / Weight | **New - Heading Font** / **Semi Bold** (600) |
| | Text Size | `clamp(44px, 5vw, 60px)` on Desktop and Tablet, `44px` on Phone (no clamp: `60px` / `50px` / `44px`) |
| | Text Color | **New - Ink** |
| | Line Height | `1em` |
| Design → **Title Text** | Font / Weight | **New - Body Font** / **Regular** (400) |
| | Text Size | `16px` |
| | Text Color | **New - Muted** |
| | Line Height | `1.45em` |

   The preset uses **dark-on-light** colors so the About → Impact page (light background) can use it too. On Home, the CSS turns the numbers white and the labels 80% white, because the section is dark.
4. Each counter's content. **Content → Elements → Percent Sign: Off** on all four (we never want a %).

| # | Content → Number | Content → Title | Attributes `class` |
|---|---|---|---|
| 1 | `6` | `annual invitational in 2027` | `so-stat--th` (adds a small red "th") |
| 2 | `36` | `teams competed in 2023` | none |
| 3 | `23` | `events at every tournament` | none |
| 4 | `100` | `volunteers on tournament day` | `so-stat--plus` (adds "+") |

**Placeholders:** #2 is uncertain (Duosmium says 35 teams in 2023, and 53 in 2025; OPEN-QUESTIONS → "Team counts"). #4 is a made-up placeholder (OPEN-QUESTIONS → "Numbers"). Put `PLACEHOLDER` in the **Admin Label** of #2 and #4 so they're easy to find.

5. **Save**, view the real page: the dots drift slowly to the right, the numbers count up from 0 when you scroll to them, "6th" and "100+" have small reddish suffixes. 📸 desktop and phone.

**If the numbers show 0 or don't count:** the counter only animates on the real page, not always in the builder. If it stays 0 on the real page, 📸🛑.

**End of Part B.**

---

## Part C

## Step 8: Start here (25 min)
> **The final Start here has one column per tab** (Invitational, About, Get Involved) and a different lead sentence. The lead and columns 2 and 3 below are what Home was first built with; [Phase 8, step A0](phase-8.md#part-a-pre-launch-checklist-the-days-before) changes them to the final values. If you are building Home from scratch, use the A0 values for the lead and columns 2 and 3 instead.

**Where:** Home in the builder. Compare with "Find what you're looking for" (the **Columns** version, the default).

1. Hover Impact → blue **+** → **Regular** → single column. Section preset **New - Section**. **Admin Label:** `Start here`.
2. Heading row: preset **New - Row** + Attributes `class` / **Module** / `so-section-head`. Column **Vertical Gap 0**. **Admin Label:** `Start - heading`.
   - Text, **New - Eyebrow**: `Start here`
   - Heading, **New - H2**: `Find what you're looking for`
   - Text, **New - Lead**: `Whether you're bringing a team, studying at Ohio State, or lending a hand on tournament day.` Setting on this module: **Text Size** `18px` on all devices.
3. Hover the heading row → green **+** → **three equal columns**. Preset **New - Row** + Attributes `class` / **Module** / `so-paths-cols`. **Admin Label:** `Start - columns`. (The CSS draws the dark top rule and the thin dividers, and stacks the columns on tablet and phone.)
4. Each column: **Vertical Gap 0**, then four modules:

| Module | Preset | Settings on this module |
|---|---|---|
| Text (who) | **New - Kicker** | |
| Heading (title) | **New - H3** | **Text Size** `24px` |
| Text (description) | **New - Body Text** | **Text Color** variable **New - Muted**. **Margin Bottom** `18px` |
| Text (link) | **New - Body Text** | Attributes `class` / **Module** / `so-text-link` (adds the arrow) |

| Column | Who | Title | Description | Link text → address |
|---|---|---|---|---|
| 1 | `Coaches & teams` | `Bring a team to the Invitational` | `Registration, event-day logistics, this season's events, and past tests to practice with.` | `Invitational details` → `/osuscioly/new/invitational/` |
| 2 | `OSU students` | `Join the club` | `Write tests, plan the tournament, and stay close to the competition you grew up with. Experience helps, but isn't required.` | `Committees & membership` → `/osuscioly/new/get-involved/` |
| 3 | `Volunteers` | `Help on tournament day` | `Supervise an event, proctor a test, or help teams find their way, at our invitational and at the Ohio State Tournament.` | `Volunteer roles` → `/osuscioly/new/get-involved/volunteer/` |

   **A link in a Text module:** open **Content → Text**, click the **Text** tab (the HTML view, next to Visual), and replace everything with the line for that column, e.g. `<a href="/osuscioly/new/invitational/">Invitational details</a>` (column 2: `Committees &amp; membership`). **Don't use Content → Link → Module Link URL:** it makes the module clickable by script, with no real link, so the arrow CSS, the keyboard and screen readers don't see it.

   Build column 1 completely. For columns 2 and 3, copy its modules: hover a module → ⧉ (a copy appears right below it) → drag the copy into the next column. Then change the text. Don't duplicate the column itself: that would make a fourth column.
5. **Save**, view. 📸 desktop and phone.

---

## Step 9: Gallery (25 min)
**Where:** Home in the builder. Compare with "Tournament day at Ohio State".

1. Hover Start here → blue **+** → **Regular** → **two equal columns**. Section preset **New - Section** (its top padding drops to 0 on its own, because it follows another plain section). **Admin Label:** `Gallery`.
2. Heading row: preset **New - Row** + Attributes `class` / **Module** / `so-section-head so-section-head--row`. **Admin Label:** `Gallery - heading`. (The CSS puts the link at the right, level with the bottom of the title; on phones it wraps below.)
   - **Left column** (Vertical Gap 0): Text, **New - Eyebrow**: `Gallery`. Heading, **New - H2**: `Tournament day at Ohio State`.
   - **Right column:** Text, **New - Body Text** + class `so-text-link`. **Content → Text → Text tab** (the HTML view), paste exactly:
     `<a href="https://www.instagram.com/osu.scioly/" target="_blank" rel="noopener">See more on Instagram</a>`
     (`target="_blank"` opens it in a new tab.) Leave **Content → Link → Module Link URL** empty: it makes the module clickable by script, with no real link for the arrow CSS, the keyboard or screen readers. The handle is typed here, so it only needs editing if it ever changes.
3. Hover the heading row → green **+** → **four equal columns**. Preset **New - Row** + Attributes `class` / **Module** / `so-mosaic`. **Admin Label:** `Gallery - mosaic`.
4. In each column: an **Image** module, then a **Text** module for the caption.
   - Image: Content → **Image** → the photo from the table.
   - Caption Text: preset **New - Body Text**, Attributes `class` / **Module** / `so-mosaic__cap`. The CSS makes it white, lays it over the bottom of the photo, and slides it up on hover (always visible on phones).

| Column | Photo | Caption |
|---|---|---|
| 1 (tall, left) | `osu-rpac-evening.jpg` | `Awards ceremony` |
| 2 | `osu-mirror-lake.jpg` | `Build events` |
| 3 | `osu-university-hall.jpg` | `Test sessions` |
| 4 (wide, bottom right) | `osu-oval-spring.jpg` | `Our volunteers` |

5. **Save**, view. Desktop: one tall photo on the left, two squares top right, one wide photo bottom right, 16px gaps, rounded corners; hovering zooms the photo and shows its caption. Tablet: wide photo on top, then two, then one wide. Phone: one column. 📸 desktop and phone.

---

## Step 10: fade-in on scroll (20 min)
**Where:** Home in the builder.

The prototype slides each block up 22px and fades it in as it scrolls into view (`.reveal`), with a small stagger between neighbors. Divi does the same with each element's **Animation** settings.

**The recipe** (one element): select it → **Design → Animation**:

| Setting | Value |
|---|---|
| Animation Style | **Slide** |
| Animation Direction | **Bottom** (it comes up from below; if the choices read **Up** / **Down**, pick **Up**) |
| Animation Duration | `800ms` |
| Animation Delay | from the table |
| Animation Intensity | `10%` (lower it if it jumps too far) |
| Animation Starting Opacity | `0%` |
| Animation Speed Curve | **Ease-Out** |
| Animation Repeat | **Once** |

Do the first one, then 📸 the Animation group. **If the names differ: 📸🛑**

**Names in Layers:** Layers is a tree. Everything on this page sits under **Page** (above it is **Header**, the site header: don't touch it). Sections and rows show the Admin Labels you gave them; columns show as **Column**, and modules as their type (**Heading**, **Text**, **Image**, **Number Counter**). Click the ▸ arrow on each level to open the next one. "1st / 2nd" means the order in Layers, top to bottom.

| Open in Layers (each › is one level deeper) | Click this one | Delay |
|---|---|---|
| Page › Hero › Hero - text › Column › | **Heading** | `150ms` |
| Page › Hero › Hero - text › Column › | **Text** (under Heading) | `300ms` |
| Page › Hero › Hero - buttons › | **Column** | `450ms` |
| Page › | **Invitational card**: optional, fine to skip (it's on screen at page load anyway). The panel only shows **Edit Component** (Divi 5.19 keeps its settings in the Component). To do it: **Save** the page first → **Edit Component** → select the section → set the animation → save the component → back to Home. | `0ms` |
| Page › Who we are › Who - split › 1st Column › | **Image**: **Fade** instead of Slide, Duration `1200ms` | `0ms` |
| Page › Who we are › Who - split › | **2nd Column** (the text side) | `150ms` |
| Page › Impact › | **Impact - heading** (the row itself) | `0ms` |
| Page › Impact › Impact - stats › Column › | **Number Counter** 1st / 2nd / 3rd / 4th | `0ms` / `100ms` / `200ms` / `300ms` |
| Page › Start here › | **Start - heading** (the row itself) | `0ms` |
| Page › Start here › Start - columns › | **Column** 1st / 2nd / 3rd | `0ms` / `100ms` / `200ms` |
| Page › Gallery › | **Gallery - heading** (the row itself) | `0ms` |
| Page › Gallery › Gallery - mosaic › | **Column** 1st / 2nd / 3rd / 4th | `0ms` / `100ms` / `200ms` / `300ms` |

Example, first row: click ▸ next to **Hero**, then ▸ next to **Hero - text**, then ▸ next to **Column**, then click **Heading**.

**Shortcut:** after the first one, right-click it and look for **Copy Attributes** / **Copy Style**. If it's there, paste onto the next item and only change the Delay. **Check** on the real page (Save → Exit, reload, scroll slowly); the builder doesn't always play animations.

**Differences from the prototype (accepted):** the hero text animates the same way as the rest; the Who-we-are photo fades instead of wiping in from the left, and its red frame is there from the start. Divi has no wipe effect.

**Save**.

---

## Step 11: compare with the prototype (20 min)
**Where:** the real Home page (logged in: Pages list → **— Home** → **View**) in one tab, `prototype\index.html` in another. Both browser windows the same width (maximized).

1. **Desktop**, top to bottom. Check each:
   - [ ] Hero: photo, fade, zoom; title size; two buttons with the hover swap
   - [ ] Card overlaps the hero by about the height of the buttons; centered text; facts with dividers; countdown ticking; red Register button with arrow
   - [ ] Who we are: framed photo left, text right, red ticks, outline button
   - [ ] Impact: dots drifting, four numbers with dividers, "th" and "+"
   - [ ] Start here: dark rule on top, three columns with dividers, red links with arrows (nudge on hover)
   - [ ] Gallery: mosaic shape, captions on hover, Instagram link at the right
   - [ ] Fonts: IBM Plex Serif headings, IBM Plex Sans text
   - [ ] Each block fades up once as you scroll
2. **Phone:** F12 → **Ctrl+Shift+M** → iPhone 12 Pro, on both tabs. Scroll both. (The prototype switches to its phone layout at 640px, ours at 767px, so at in-between widths they can differ. At 390px they should match.)
3. 📸 **Full-page screenshots, desktop and phone, of both.** In Chrome/Edge DevTools: **Ctrl+Shift+P** → type `full size screenshot` → Enter. Write down anything that looks different.
4. **Still hidden:** incognito window → `https://org.osu.edu/osuscioly/new/home/` → you get the password box, not our page.
5. **Old site unchanged:** in the same incognito window, open `https://org.osu.edu/osuscioly/` and `https://org.osu.edu/osuscioly/outreach/`. Both look exactly as before. 📸 one.
6. **Page source for me:** on the real Home page, **Ctrl+U** → **Ctrl+A**, **Ctrl+C** → VS Code → new file → **Save As** `wp-notes/phase4-home-source.html`. This shows me Divi 5's real markup for the Countdown Timer, Number Counter and Image modules, so I can tighten the CSS.

---

## Step 12: back up the page to the Library (5 min)
**Decision: yes, keep one backup layout.** The page is about 60 modules of settings. A Library layout can be loaded into any page in one step, which is the simplest way back if the page gets broken or something is deleted by accident. WordPress page revisions exist too, but we haven't tested restoring one with Divi 5. The backup is **not** global: it's a frozen copy that nothing uses. It does keep the link to the global card, which is what we want.

1. **Where:** Home in the builder.
2. Look for a way to save the **whole page**: click the small **▾** next to **Save** (top right), or hover the top-bar icons (the layout-grid icon is a likely one) for **Save To Library** / **Add To Library**.
3. **Name:** `New - Home backup`. Leave **Save as Global** off. If it offers **Save Individual Items**, leave that off too.
4. Save. Check: Admin → **Divi → Divi Library** lists **New - Home backup** (type **Layout**) and **New - Invitational card** (type **Section**, global).

📸🛑 **If you can't find a "save the page" option, stop and screenshot the ▾ menu.**

**Rules for the backup:**
- Don't edit it. After big changes to Home, save a new one with today's date in the name (`New - Home backup Dec 2026`), then delete the older one in Divi Library (hover its name → **Delete**: only the one whose name starts with `New - Home backup` and has the older date).
- **To restore:** open our Home in the builder → the **+ / Add Layout** icon → **Saved Layouts** (Divi's docs: "Saved Layout") → **New - Home backup** → **Use This Layout** with **Replace Existing Content** ticked. Never load it into an old page.

---

## The Undecided options: what's built, and how to switch later
We built the prototype's defaults. Two of the four options change the Home build.

| Option | Built now | To switch later |
|---|---|---|
| **Hero buttons** | About + Get involved | **None:** select the row **Hero – buttons** → Advanced → **Visibility** → disable on Desktop, Tablet and Phone (hidden, not deleted). Set the lead's **Margin Bottom** to `0px`. **Scroll hint:** do the same, then add a Text module below the lead with the link `<a href="#invitational-card">See the 2027 Invitational ↓</a>`. The card already has the id it needs. Tell me, and I'll add the small white underline and bouncing arrow to the CSS. |
| **"Start here"** | Columns | **Photo tiles** (needs three real photos): add a row below **Start – columns** with three equal columns. Each column: a background image (Column → Content → Background → image, Cover), a **Column Link URL** (Content → Link), and three Text modules (who, title, link label). Then hide **Start – columns** with Visibility. Tell me first: the tile overlay, height and hover zoom need CSS I'll write then. |
| **Second color** | Charcoal | Change the **New - Second** variable **and** `--so-second` at the top of `02-base.css` (then re-paste it). The hero fade and the dark sections follow both. Nothing on Home needs rebuilding. |
| **Logo badge** | Arc | Header only (Phase 3). Nothing on Home. |

---

## Season facts on this page
For the yearly checklist (Phase 9). "Automatic" means it follows a variable.

| Fact | Where | How it updates |
|---|---|---|
| Date `Saturday, January 23, 2027` | Card → facts → Date | Automatic (**New - Invitational Date**) |
| Registration link | Card → **Register your team** | Automatic (**New - Registration Form**) |
| `The 2027 Ohio State Invitational` | Card → title | Typed, once (the card is global) |
| `Our 6th annual invitational…` | Card → intro | Typed, once |
| Countdown date and time | Card → Countdown → Date | Typed, once |
| `6` + `annual invitational in 2027` | Impact → counter 1 | Typed |
| `36` + `teams competed in 2023` | Impact → counter 2 | Typed (placeholder) |
| `See the 2027 Invitational` | only if the scroll-hint hero option is chosen | Typed |

---

## If something goes wrong
- **Wrong click in the builder:** **Ctrl+Z** right away. If the page is a mess, **Exit** → choose **not** to save (discard). You return to the last save.
- **You opened the old Home in the builder:** don't save. **Exit** → discard. Tell me.
- **A sidebar shows on the page, or the content is narrow:** Step 3b (Page Layout: No Sidebar).
- **The layout breaks after pasting CSS:** remove the two files (Step 1's undo) and send a screenshot.
- **The countdown is off by hours:** the WordPress time zone (Step 3a). Don't change it; tell me.
- **The card isn't over the hero, or has no shadow:** check the section has class `so-inv-c` (Advanced → Attributes), then view the real page, not the builder.
- **A button pair doesn't swap:** the column (not the buttons) needs `so-btn-duo so-btn-duo--dark` (or `--light`), and the column must hold only the two buttons.
- **The global card got changed by mistake:** Divi Library → **New - Invitational card** shows the current version; there's no undo there. Rebuild from Step 5, or load **New - Home backup** once it exists.

---

## Checkpoint 4
- [ ] `04-home.css` and `05-blocks.css` are in Custom CSS, between `03-header-footer.css END` and the END marker
- [ ] Six photos in the Media Library with alt text
- [ ] Home has six sections with Admin Labels: Hero, Invitational card, Who we are, Impact, Start here, Gallery
- [ ] New presets: New - Kicker, New - Fact Label, New - Fact Value, New - Countdown, New - Stat. No Default preset changed
- [ ] Divi Library: **New - Invitational card** (global) and **New - Home backup**
- [ ] Home matches `prototype/index.html` on desktop and phone (or the differences are written down)
- [ ] `wp-notes/phase4-home-source.html` saved
- [ ] Home is still password-protected; the old site is unchanged in an incognito window

**Next:** Phase 5, the inner pages.
