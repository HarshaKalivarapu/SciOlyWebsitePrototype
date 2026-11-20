# Phase 2: Colors, fonts, button styles

**What you'll end with:**
- 20 **"New –" variables** in the Variable Manager: 9 colors, 2 fonts, 6 text facts, 3 links
- **15 named presets**: 3 buttons, 3 text styles, 3 headings, 3 sections, 1 row, a card and an FAQ toggle
- **`wp-css/02-base.css`** pasted into Appearance → Custom CSS, behind the fence
- a **style sampler** on the test page that matches the prototype side by side

Nothing a visitor can see changes. Variables and presets are site-wide, but only things that use them change, and only our new pages use ours.

**Time:** about 3 hours. Split it into two sittings: **Part A** (Steps 1–4) and **Part B** (Steps 5–11). Click **Save** (page) at the end of every step.

**Before you start:**
- Checkpoint 1 passed: the test page shows **NEW HEADER (placeholder)** and **NEW FOOTER (placeholder)**.
- Open the prototype locally: in File Explorer, double-click `prototype\about.html` (it opens in your browser). Keep that tab open for comparing. If you ever changed fonts or colors in the prototype's design panel (bottom-left button), click its **Reset** button so it shows the default IBM Plex fonts and charcoal.
- **Copy names from this file**, don't type them. Every name uses an en dash `–` (not a hyphen `-`). In VS Code, double-click inside the name in the preview, or select it in the editor, and Ctrl+C. If you must type one: Alt+0150 on the number pad gives `–`.

New to the builder? Read "Getting around the Divi 5 builder" in [README.md](README.md) first.

---

## Part A

## Step 1: tidy the Phase 0 test modules (5 min)
**Where:** the test page in the builder (Pages list → hover **Test - new site (delete later)** → **Edit With Divi**).

The page still has the four Phase 0 test modules in one section. We delete three and keep a trimmed **Code** module:
- **Delete** the Text module **Test 1 – fence check**: its CSS test was removed in Phase 0, so it does nothing now.
- **Delete** the **Test button**: the sampler gets real ones.
- **Delete** the **Menu** module: it shows the OLD menu ("Home"). The new menu goes in the header in Phase 3.
- **Keep the Code module, but only its map.** The Baker Systems map embed is what Event Day and Contact will use (Phase 5), and this one is known to work. The script line was only a test.

1. Hover the Text module (**Test 1 – fence check**) → in its dark toolbar, click 🗑. It disappears.
2. Same for the **Test button** (hover → 🗑) and the **Menu** module (hover → 🗑). Hover until the gray module outline shows, so you delete the module, not the row or section.
3. Only the Code module is left. Hover it → ⚙.
4. **Content** → **Code** group: click inside the dark box, press **Ctrl+A**, then **Delete**. Paste this single line:
   ```html
   <iframe src="https://www.google.com/maps?q=Baker+Systems+Engineering+Columbus&output=embed" width="320" height="200" title="Map of Baker Systems Engineering" style="border:0"></iframe>
   ```
   It must be **one line** and end with `</iframe>`.
5. **Content** → **Meta** → **Admin Label:** `Map embed (sample, keep for Phase 5)`.
6. Close the panel (X). **Save**.

**If you deleted the wrong thing:** press Ctrl+Z right away (before saving), or rebuild it from [phase-0.md](phase-0.md) Step 2.

---

## Step 2: create the variables (25 min)
**Where:** the test page in the builder → far-left icon bar → **stacked-cylinder icon** (the **Variable Manager**).

**Never touch** the variables already there (Primary Color, Secondary Color, Heading/Body Text Color, Link Color, and the Heading/Body fonts). They're Divi's built-in ones and they restyle the old site. We only **add** new ones.

### 2a. The first color, then stop
1. Click the stacked-cylinder icon. The Variable Manager opens, on the **Variables** tab.
2. Open the **Colors** category (click its name if it's collapsed).
3. Find the add button. The Divi docs call it **+ Add Global Color**: it's at the end of the color list, or appears as a **+** when you hover the **Colors** heading.
4. Click it. A new row appears with a **name** box and a **color swatch** (or value box).
5. Name: `New - Red`
6. Click the swatch. In the color picker, click the hex box, select what's there, type `#BA0C2F`, and press Enter. Click outside the picker to close it.
7. Click **Save Variables** (bottom of the panel).

📸🛑 **Screenshot the Colors list with New - Red in it, and stop.** I want to see how the row looks, so the rest of the list is written for your screen. If the add button isn't where step 3 says, screenshot what you see instead and don't click around.

### 2b. The other eight colors
Same way: add button → name → swatch → hex → Enter.

| Name | Hex |
|---|---|
| `New - Red Dark` | `#8E0A24` |
| `New - Red Tint` | `#FBECEF` |
| `New - Second` | `#2B2F35` |
| `New - Ink` | `#1B1E23` |
| `New - Muted` | `#5A6270` |
| `New - Line` | `#E2E5EA` |
| `New - Surface` | `#F4F5F7` |
| `New - White` | `#FFFFFF` |

Click **Save Variables** when all eight are in.

### 2c. Fonts
1. Open the **Fonts** category. Use its add button (likely **+ Add Global Font**, or the **+** on the heading).
2. Name `New - Heading Font`. In its font dropdown, type `IBM Plex Serif` in the search box and pick **IBM Plex Serif**. If it asks for a weight, leave the default.
3. Add another: `New - Body Font` → **IBM Plex Sans**.
4. **Save Variables**.

**If your screen differs: 📸🛑**

### 2d. Text
Open **Text** → add button. These hold the season's facts in one place (AUTOMATIONS.md #5). Type the values exactly.

| Name | Value |
|---|---|
| `New - Season Year` | `2027` |
| `New - Edition` | `6th` |
| `New - Invitational Date` | `Saturday, January 23, 2027` |
| `New - Invitational Date Short` | `Jan 23, 2027` |
| `New - Venue` | `Baker Systems Engineering` |
| `New - Team Fee` | `$110 per team` |

**Save Variables**.

### 2e. Links
Open **Links** → add button.

| Name | Value |
|---|---|
| `New - Registration Form` | `https://forms.gle/yP8EdqAqbEzgXrN56` |
| `New - Email` | `mailto:osuscienceolympiad@gmail.com` |
| `New - Instagram` | `https://www.instagram.com/osu.scioly/` |

If it refuses the `mailto:` one (an error, or it won't save), skip it and tell me.

**Save Variables**.

### 2f. Check
1. Close the Variable Manager, then open it again (same icon). All 20 "New –" variables are still there: 9 + 2 + 6 + 3.
2. 📸 Each of the four categories (Colors, Fonts, Text, Links).

**If something goes wrong:** before saving, **Cancel Changes** throws away everything since the last save. After saving, a wrong value is simply edited in place. A wrongly named variable can be renamed. Don't delete a variable once a module uses it.

---

## Step 3: how presets work (read once, 5 min)
A **preset** is a named style a module uses. Change the preset once and every module using it updates. Divi 5 has **element presets** (a whole module's style) and **option group presets** (one settings group). This phase only makes **element presets**.

### The preset recipe (used for every preset below)
1. Select the element (hover → ⚙), so its settings panel is open. Check the panel's top says the right thing (e.g. **Button**, **Section**).
2. At the very top of the panel, next to the element's name, is the **preset selector** (it may read **Default**, or be a small icon with ▾). Click it. A list opens with **Default ★** and the options **Add New Preset** and **New Preset From Current Styles**.
3. Click **Add New Preset**.
   - **Never click the ★**, and never the ⚙ next to **Default**. Editing a Default preset restyles every module of that type, old pages included.
4. The panel is now editing the new preset, not the module. Go to **Content** → **Preset Settings** → **Preset name** and type the name.
5. Make the settings in the preset's table (Design tab, sometimes Advanced).
6. Click **Save Preset** (at the bottom of the panel).
7. The preset selector now shows the new name, e.g. **New - H1**.
8. Only now fill in the module's **content** (text, link, icon). Content belongs to the module, not the preset.

To give a later module an existing preset: open its preset selector and click the preset's **name** (not its ⚙).

To change a preset later: preset selector → hover the preset's name → its ⚙ → change → **Save Preset**. (The **Preset Manager**, another left-bar icon, lists every preset too.)

**If you notice you're editing the wrong preset** (the panel shows **Default**, or another preset's name): don't click Save Preset. Cancel the preset editing (the cancel/✕ next to **Save Preset**), then send me a 📸.

### Field tricks
- **Use a variable in a field (colors and fonts).** Hover the field. A small **Dynamic Content** icon appears next to it (Divi's docs say "hover over the field until the Dynamic Content icon appears"). Click it and choose the variable by name, e.g. **New - Ink**. The field then shows a chip with the variable's name instead of a value. For colors, the color picker also lists the global colors as swatches at its bottom, but the names may not show on hover in 5.13.1, so use the Dynamic Content icon.
  - **Always use the variable**, never type the hex. That way a color changes in one place.
- **Phone and tablet values.** Hover the setting's name. Small icons appear next to it; one is a **responsive** icon (a phone/monitor). Click it: rows appear for **Desktop**, **Tablet**, **Phone**. Type the phone value in the **Phone** row. An empty row copies the bigger device. Divi's phone values apply at 767px and narrower; tablet at 768–980px.
- **Hover values** (what a button looks like under the mouse). Hover the setting's name and click the **hover** icon (a mouse pointer). A **Hover** row or tab appears. Set the value there.
- **Units:** type them, e.g. `17px`, `1.6em`.
- The exact labels may carry a prefix, e.g. **Font** may read **Text Font** or **Button Font**. Match by the last words.

The first time you use the Dynamic Content icon, the responsive icon and the hover icon, check they behave as above. **If your screen differs: 📸🛑**

---

## Step 4: first sampler section, Section/Row/Heading/Text presets (40 min)
**Where:** the test page in the builder.

The sampler is built with the presets as they're created. Its content is taken from `prototype/about.html`.

### 4a. Add a section
1. Hover the section that holds the Code module (blue outline). A round blue **+** appears at its bottom edge. Click it.
2. If it asks which kind, choose **Regular**. Then pick the **single column** layout (one full-width box).
3. A new empty section with one row appears below.

**If your screen differs: 📸🛑**

### 4b. Preset "New - Section"
Select the new section (hover → blue outline → ⚙). The panel says **Section**. Follow the preset recipe. Name: `New - Section`.

| Where | Setting | Value |
|---|---|---|
| Design → **Spacing** → Padding | Top / Bottom | `104px` / `104px` (Phone: `76px` / `76px`) |
| | Left / Right | `0px` / `0px` |
| Advanced → **Attributes** → **+ Add Attribute** | Attribute Name / Target Element / Value | `class` / **Module** / `so-section` |

Leave the background empty (the page is white). **Save Preset**.

📸🛑 **Screenshot the panel with the preset selector open** (showing Default ★ and New - Section), **and stop.** This is the first preset, so I want to confirm the recipe matches your screen before you make 14 more. Include a screenshot of the Spacing group showing the phone values, if you can.

The class travels with the preset: every section that uses it gets `so-section`, which our CSS needs. Divi 5.12+ puts preset classes on the page. **If Attributes isn't offered while editing the preset: 📸🛑**

### 4c. Preset "New - Row"
Select the row (green outline → ⚙). Preset recipe. Name: `New - Row`. This replaces Divi's narrow 80% row with the prototype's 1200px content width.

| Where | Setting | Value |
|---|---|---|
| Design → **Sizing** | Width | `100% - 48px` (Phone: `100% - 32px`). Type it without "calc": Divi adds `calc()` itself. |
| | Max Width | `1200px`, desktop only (phone inherits it) |
| Design → **Spacing** → Padding | Top / Bottom | `0px` / `0px` |

**Save Preset**.

### 4d. Preset "New - H1" (Heading module)
1. In the empty row, click the dark **+** → search `Heading` → click the **Heading** tile (not "Text").
2. Preset recipe. Name: `New - H1`.

| Where | Setting | Value |
|---|---|---|
| Design → **Heading Text** | Heading Level | **H1** |
| | Font | variable **New - Heading Font** |
| | Font Weight | **Semi Bold** (600) |
| | Text Size | `60px` (Tablet: `48px`, Phone: `40px`) |
| | Text Color | variable **New - Ink** |
| | Line Height | `1.15em` |

3. **Save Preset**.
4. **Content** → the heading's text box (likely **Content → Text → Title**): `Who We Are`.
5. 📸 the Heading Text group (the first module preset, and the first variable chips in color and font fields).

The bottom gap under headings (half the font size) comes from the CSS in Step 9, so don't add margins here.

### 4e. Preset "New - Lead" (Text module)
1. Hover the heading → round **+** at its bottom edge → `Text` → **Text** tile.
2. Preset recipe. Name: `New - Lead`.

| Where | Setting | Value |
|---|---|---|
| Design → **Text** | Font | variable **New - Body Font** |
| | Font Weight | **Regular** (400) |
| | Text Size | `20px` (Phone: `18px`) |
| | Text Color | variable **New - Muted** |
| | Line Height | `1.55em` |
| Design → **Sizing** | Max Width | `720px` |

3. **Save Preset**. Content: `OSU students who give back to the competition that shaped them.`

### 4f. Preset "New - Body Text" (Text module)
1. Below the lead: **+** → **Text**. Preset recipe. Name: `New - Body Text`.

| Where | Setting | Value |
|---|---|---|
| Design → **Text** | Font | variable **New - Body Font** |
| | Font Weight | **Regular** (400) |
| | Text Size | `17px` (Phone: `16.5px`) |
| | Text Color | variable **New - Ink** |
| | Line Height | `1.6em` |

2. **Save Preset**. Content: `Science Olympiad at Ohio State brings together OSU students who want to give back to the competition that shaped them. Every year we build a tournament from the ground up, from writing original tests to running the events on campus.`

### 4g. Save
**Save** the page. 📸 the section.

**End of Part A.** Good place to stop.

---

## Part B

## Step 5: the button presets (30 min)
**Where:** the test page in the builder, the section from Step 4.

### What all three share
| Where | Setting | Value |
|---|---|---|
| Design → **Button** → Text | Font | variable **New - Body Font** |
| | Font Weight | **Semi Bold** (600) |
| | Text Size | `16px` |
| | Line Height | `1em` |
| | Letter Spacing | `0px` |
| Design → **Button** → Border | Border Radius | `4px` (all corners) |
| | Border Width | `2px` |
| Design → **Button** → Icon | Show Button Icon | **On** |
| | Button Icon | the plain **right arrow** → (search `arrow`; not the `>` chevron) |
| | Button Icon Placement | **Right** |
| | Only Show Icon on Hover for Button | **Off** |
| Design → **Spacing** → Padding | Top / Right / Bottom / Left | `14px` / `22px` / `14px` / `22px` |
| Advanced → **Transitions** | Transition Duration | `200ms` |

Every prototype button has an icon. For a link that leaves our site, change the icon on that one module (Content → icon, or Design → Icon) to an "external" style arrow ↗; that's a module setting, the preset stays.

### The colors
Set the normal value, then the **hover** value (hover icon, Step 3).

| Preset | | Background | Text color | Border color | Icon color |
|---|---|---|---|---|---|
| `New - Button Red` | normal | **New - Red** | **New - White** | **New - Red** | **New - White** |
| | hover | **New - Red Dark** | **New - White** | **New - Red Dark** | **New - White** |
| `New - Button Outline` | normal | none (leave empty) | **New - Ink** | **New - Ink** | **New - Ink** |
| | hover | **New - Ink** | **New - White** | **New - Ink** | **New - White** |
| `New - Button On Dark` | normal | none (leave empty) | **New - White** | **New - White** | **New - White** |
| | hover | **New - White** | **New - Ink** | **New - White** | **New - Ink** |

Background is under Design → **Button** → Background → **Background Color**. Set every hover value, even the ones equal to normal: Divi's own button hover otherwise makes the border transparent.

**Only for New - Button On Dark, normal state, Border color:** pick **New - White**, then type `75` in the **%** box to the right of the variable name. The prototype's border is slightly see-through white. The color fields show this % box next to a variable; you saw it as "New - Red | 100 %" on the card's Icon Color. Leave every other color, including the On Dark **hover** border, at 100%.

### 5a. New - Button Red
1. Below the body text: **+** → `Button` → **Button** tile.
2. Preset recipe. Name: `New - Button Red`. Shared table + Red rows. **Save Preset**.
3. Content → **Text** → **Button Text:** `Register your team`.
4. Content → **Link** → **Button Link URL:** hover the field → Dynamic Content icon → **New - Registration Form**. This tests a Link variable. **Button Link Target:** **In The New Tab**.
5. 📸 the button, and the Link group showing the variable chip. **If the field won't take the variable: 📸🛑**

### 5b. New - Button Outline
1. Below the red button: **+** → **Button**. Preset recipe. Name: `New - Button Outline`. Shared table + Outline rows. **Save Preset**.
2. Button Text: `More about us`. Button Link URL: `#`.

(The On Dark button is made in Step 7, on the dark section, so you can see it.)

**Save** the page. Hover each button in the builder to see its hover look.

---

## Step 6: second section, H2/H3/Eyebrow/FAQ (35 min)
**Where:** the test page in the builder.

### 6a. Section and row
1. Hover the section from Step 4 → its blue **+** at the bottom → **Regular** → single column.
2. Select the new **section** → preset selector → click **New - Section** (the name, not ⚙).
3. Select its **row** → preset selector → **New - Row**.

### 6b. Preset "New - Eyebrow" (Text module)
In the row: dark **+** → **Text**. Preset recipe. Name: `New - Eyebrow`.

| Where | Setting | Value |
|---|---|---|
| Design → **Text** | Font | variable **New - Body Font** |
| | Font Weight | **Bold** (700) |
| | Text Size | `13px` |
| | Text Color | variable **New - Red** |
| | Letter Spacing | `0.14em` (if em isn't accepted: `1.8px`) |
| | Line Height | `1em` |
| | Capitalization (or the **TT** button under Font Style) | **Uppercase** |
| Design → **Spacing** → Margin | Bottom | `18px` |
| Advanced → **Attributes** → **+ Add Attribute** | `class` / **Module** / `so-eyebrow` | |

**Save Preset**. Content: `What makes us different` (type it normally; the preset makes it uppercase).

The short red line before it comes from the CSS (Step 9), so it only shows after that.

### 6c. Preset "New - H2" and "New - H3" (Heading modules)
Below the eyebrow: **+** → **Heading**. Preset recipe, name `New - H2`. Same table as New - H1 (4d) except:

| Preset | Heading Level | Text Size |
|---|---|---|
| `New - H2` | **H2** | `42px` (Tablet: `32px`, Phone: `30px`) |
| `New - H3` | **H3** | `22px` (all devices) |

Font **New - Heading Font**, **Semi Bold**, color **New - Ink**, line height `1.15em` for both.

Build in this order, each with **+** below the previous one:
1. Heading, preset **New - H2** (new): `A tournament made by people who competed in one`
2. Text, preset **New - Body Text** (pick it): `Every part of the invitational, from the tests to the event-day staff, comes from Ohio State students.`
3. Heading, preset **New - H3** (new): `Student-written tests`
4. Text, preset **New - Body Text**. For its content, test a **Text variable**: in the Text module's body field, hover → Dynamic Content icon → **New - Invitational Date**. The module shows `Saturday, January 23, 2027`. 📸 what the field looks like. **If the body field has no Dynamic Content icon: 📸🛑**

### 6d. Preset "New - FAQ" (Toggle module)
The FAQ goes in its own row, so the toggles can sit flush against each other.
1. Hover the row → green **+** at its bottom → single column. Select the new row → preset **New - Row**.
2. Select the new row's **column** (hover inside it until its outline shows → ⚙; or use **Layers**). **Design** → **Layout** → **Vertical Gap:** `0px`. This is a setting on this column only, not a preset. **If there's no Vertical Gap: 📸🛑**
3. In the column: **+** → `Toggle` → **Toggle** tile (not Accordion: an accordion always keeps one item open).
4. Preset recipe. Name: `New - FAQ`.

| Where | Setting | Value |
|---|---|---|
| Design → **Toggle** | Open Toggle Background Color / Closed Toggle Background Color | transparent: open the picker and drag its opacity (alpha) slider to 0, or type `rgba(255,255,255,0)` |
| Design → **Icon** | Icon Color (open and closed, if there are two) | variable **New - Red** |
| | Open Icon / Close Icon (if offered) | an up-chevron ˄ / a down-chevron ˅ (search `arrow`). If not offered, leave Divi's +/−. |
| Design → **Title Text** (and **Closed Title Text**, if separate) | Heading Level | **H3** |
| | Font | variable **New - Heading Font** |
| | Font Weight | **Semi Bold** (600) |
| | Text Size | `19px` (Phone: `17.5px`) |
| | Text Color | variable **New - Ink**; **hover:** **New - Red** |
| | Line Height | `1.35em` |
| Design → **Body Text** | Font | variable **New - Body Font** |
| | Text Size | `17px` (Phone: `16.5px`) |
| | Text Color | variable **New - Muted** |
| | Line Height | `1.6em` |
| Design → **Sizing** | Max Width | `880px` |
| Design → **Spacing** | Padding Top / Right / Bottom / Left | `22px` / `0px` / `22px` / `0px` |
| | Margin (all four) | `0px` |
| Design → **Border** | Border Width, **All** sides | `0px` |
| | Border Width, **Bottom** side only | `1px`, color variable **New - Line**, style Solid |
| | Rounded Corners | `0px` |
| Advanced → **Attributes** → **+ Add Attribute** | `class` / **Module** / `so-faq` | |

5. **Save Preset**.
6. Content → **Text**: **Title** `How do we register a team?`, **Body** `Coaches register through our online form. The fee and team limit are covered below.` Content → **State**: **Close**.
7. Hover the toggle → ⧉ (duplicate). In the copy: Title `What is the registration fee?`, Body `The fee is $110 per team. A school that registers two teams pays $220.`

**Save** the page. 📸 the section.

---

## Step 7: surface and dark sections, Card and On Dark (35 min)
**Where:** the test page in the builder.

### 7a. Preset "New - Section Surface"
1. Below the last section: blue **+** → **Regular** → single column.
2. Select the section → preset recipe. Name: `New - Section Surface`.

| Where | Setting | Value |
|---|---|---|
| Content → **Background** | Background Color | variable **New - Surface** |
| Design → **Spacing** → Padding | Top / Bottom | `104px` / `104px` (Phone: `76px` / `76px`) |
| | Left / Right | `0px` / `0px` |
| Advanced → **Attributes** | `class` / **Module** / `so-section-surface` | |

**Save Preset**. Then the row → preset **New - Row**.

3. In the row: Text, preset **New - Eyebrow**: `How we work`. Below it: Heading, preset **New - H2**: `Find what you're looking for`.

### 7b. Preset "New - Card" (Blurb module)
1. Hover the row → green **+** → choose the **three equal columns** layout. Select the new row → preset **New - Row**.
2. In the **first** column: **+** → `Blurb` → **Blurb** tile. Leave the other two columns empty.
3. Preset recipe. Name: `New - Card`.

| Where | Setting | Value |
|---|---|---|
| Content → **Background** | Background Color | variable **New - White** |
| Design → **Image & Icon** | Image/Icon Placement | **Top** |
| | Icon Color | variable **New - Red** |
| Image & Icon → nested **Sizing** | Icon size (it may be called Icon Font Size or Width; turn on "Use Icon Font Size" first if there is one) | `22px` |
| | Image Module Alignment | the **first** icon (left) |
| | Image Alignment | the **first** icon (left/start). Not the 4th ("stretch"). |
| Image & Icon → nested **Background** | Background Color | variable **New - Red Tint** (this is the round disc) |
| Image & Icon → nested **Border** | Rounded Corners, all four | `50%` (if it only takes px: `24px`) |
| | Border Width | `0px` |
| Image & Icon → nested **Spacing** | Padding, all four | `13px` (22px icon + 2 × 13px = the prototype's 48px disc) |
| | Margin Bottom | `18px` |
| Design → **Title Text** | Heading Level | **H3** |
| | Font | variable **New - Heading Font** |
| | Font Weight | **Semi Bold** (600) |
| | Text Size | `21px` |
| | Text Color | variable **New - Ink** |
| | Line Height | `1.15em` |
| Design → **Body Text** | Font | variable **New - Body Font** |
| | Text Size | `17px` (Phone: `16.5px`) |
| | Text Color | variable **New - Muted** |
| | Line Height | `1.6em` |
| Design → **Text** | Text Alignment | **Left** |
| Design → **Spacing** → Padding | Top / Right / Bottom / Left | `30px` / `30px` / `28px` / `30px` |
| Design → **Border** | Rounded Corners (unlink the corners) | top-left `0px`, top-right `0px`, bottom-right `6px`, bottom-left `6px` |
| | Border Width / Color, **All** sides | `1px` / variable **New - Line**, style Solid |
| | Border Width / Color, **Top** side only | `3px` / variable **New - Red** |
| Advanced → **Attributes** | `class` / **Module** / `so-card` | |

**Checked on the real site (Nov 16):** Divi 5.13.1 has no "Circle Icon" switch. **Image & Icon** has only Placement and Icon Color. The icon's own styling sits in **nested groups** inside it: Sizing, Border, Box Shadow, Framing, Filters, Background, Spacing and Animation. The disc is built from the nested Background, Border and Spacing groups, and the two alignment settings (Image Module Alignment, Image Alignment) are in one of the nested groups, most likely Sizing.

The icon options only show once the module uses an icon. If they're missing in preset mode: **Save Preset**, do step 5 below, then reopen the preset (selector → hover **New - Card** → ⚙) and finish the Image & Icon rows. **If they still don't show: 📸🛑**

4. **Save Preset**.
5. Content → **Image & Icon** → **Use Icon:** On → pick a **pencil** icon (search `pencil` or `edit`).
6. Content → **Text**: **Title** `Student-written tests`. **Body** `Every test at the invitational is written and reviewed by OSU students who know the event well, often because they competed in it themselves.`

The nested Spacing padding (13px) already makes the 48px disc. Step 9's CSS only fine-tunes it.

### 7c. Preset "New - Section Dark"
1. Below the surface section: blue **+** → **Regular** → single column.
2. Select the section → preset recipe. Name: `New - Section Dark`.

| Where | Setting | Value |
|---|---|---|
| Content → **Background** | Background Color | variable **New - Second** |
| Design → **Spacing** → Padding | Top / Bottom | `84px` / `84px` (all devices) |
| | Left / Right | `0px` / `0px` |
| Advanced → **Attributes** | `class` / **Module** / `so-section-dark` | |

**Save Preset**. Then the row → preset **New - Row**.

3. In the row, in this order:
   - Text, preset **New - Eyebrow**: `Our impact`
   - Heading, preset **New - H2**: `A growing tournament, run entirely by students`
   - Text, preset **New - Body Text**: `Our officers and committee leads plan the invitational each year.`

The heading and text look dark on dark until Step 9: the CSS turns text inside dark sections white. Don't change their colors by hand.

### 7d. Preset "New - Button On Dark"
1. Below the text: **+** → **Button**. Preset recipe. Name: `New - Button On Dark`. Shared table (Step 5) + On Dark rows. **Save Preset**.
2. Button Text: `Our team`. Button Link URL: `#`.

**Save** the page. 📸 the two new sections.

---

## Step 8: check the presets list (3 min)
**Where:** the builder, far-left bar → the **Preset Manager** icon (hover the icons to find it).

1. Look through its **Element** tab. You should find exactly these "New –" presets, each once:
   - Section: New - Section, New - Section Surface, New - Section Dark
   - Row: New - Row
   - Heading: New - H1, New - H2, New - H3
   - Text: New - Body Text, New - Lead, New - Eyebrow
   - Button: New - Button Red, New - Button Outline, New - Button On Dark
   - Blurb: New - Card
   - Toggle: New - FAQ
2. 📸 the list. Don't edit anything here.

If a Default preset (★) looks changed, tell me before going on. 🛑

---

## Step 9: paste the base CSS (10 min)
**Where:** Admin → **Appearance → Custom CSS**.

Our CSS lives between two marker lines, after the old site's 22 lines. This step creates the markers and pastes the first file between them.

1. Click anywhere inside the code box, then press **Ctrl+End**. The cursor is at the end of line 22 (`}`).
2. Press **Enter** twice, then paste these two lines:
   ```css
   /* ===== NEW SITE CSS (so-) START: edit the files in wp-css/ and paste them, don't edit here ===== */
   /* ===== NEW SITE CSS (so-) END ===== */
   ```
3. Click at the end of the **START** line and press **Enter**. You're on an empty line between the markers.
4. In VS Code, open `wp-css/02-base.css`, press **Ctrl+A**, **Ctrl+C**. Back in the Custom CSS box, **Ctrl+V**.
5. Check, scrolling from line 22 down:
   - line 22 is still `}`
   - then a blank line, the **START** marker, `/* ----- wp-css/02-base.css START`, … `/* ----- wp-css/02-base.css END ----- */`, and finally the **END** marker.
6. Ignore any red ✗ marks (the editor's checker is old).
7. Click **Save CSS**.
8. Reload (F5) and scroll to the end: everything is still there. 📸

**Later phases** paste their file right **after** `02-base.css END` and **before** the END marker, in file-name order. To update this file later, select from its `START` comment line to its `END` comment line and paste the new version over it.

**If anything on the old site looks wrong:** select from the START marker to the END marker, delete, **Save CSS**. That fully undoes this step.

---

## Step 10: compare the sampler with the prototype (20 min)
**Where:** the test page as visitors see it (Pages list → hover the test page → **View**), next to `prototype/about.html` in another tab.

The CSS only works on the real page, so compare there, not in the builder. (The builder may not show the eyebrow line, the white text on the dark section or the smaller icon disc.)

From top to bottom the test page shows: placeholder header, map, then:

| Sampler | Compare with in the prototype |
|---|---|
| H1 **Who We Are**, lead, body text | `about.html`: the page banner's title (it's white there, on a photo; ours is dark for now) and its lead line; any paragraph |
| Red and outline buttons | `index.html`: the invitational card's buttons and **More about us**. Hover both |
| Eyebrow + H2 + text + H3 | `about.html`: **What makes us different** |
| FAQ toggles | `invitational-faq.html`: the first two questions. Click one open |
| Gray section + card | `about.html`: the cards under **What makes us different** (ours sits on gray, theirs on white) |
| Dark section + On Dark button | `about.html`: the dark band at the bottom (**Meet the people behind the tournament**). Hover the button |

Check especially:
- Fonts: headings in **IBM Plex Serif**, everything else in **IBM Plex Sans**.
- The gap between the first and second sections: the second section has **no extra top padding**, so the gap equals one section's padding, not two.
- The red line before each eyebrow; white text on the dark section.
- The arrow on each button nudges right on hover.

📸 **Desktop:** the whole test page (zoom the browser out to fit, or several screenshots), and the same parts of the prototype.

📸 **Phone, builder:** open the builder, click the **phone** icon in the top bar, scroll through.

📸 **Phone, real page:** a private page only shows when you're logged in, so use your desktop browser: on the real page press **F12**, then **Ctrl+Shift+M** (device toolbar), choose a phone (e.g. iPhone 12 Pro). Or log in on your phone and open the page there.

Write down anything that looks different. I'll adjust the presets or the CSS.

---

## Step 11: save the page source (3 min)
This shows me Divi's real markup for the Heading, Blurb and Toggle modules and whether the preset classes made it onto the page.

1. On the real test page (logged in), press **Ctrl+U**.
2. In the new tab: **Ctrl+A**, **Ctrl+C**.
3. In VS Code: File → New Text File, paste, **Save As** `wp-notes/phase2-sampler-source.html`.
4. Tell me it's saved.

---

## Checkpoint 2
- [ ] 20 "New –" variables (9 colors, 2 fonts, 6 text, 3 links); the built-in ones unchanged
- [ ] 15 "New –" presets (the list in Step 8); no Default preset changed
- [ ] The Code module keeps only the map line; Text, Button and Menu test modules gone
- [ ] Custom CSS: the old 22 lines, then the START marker, `02-base.css`, the END marker
- [ ] The sampler matches the prototype on desktop and phone (or the differences are written down)
- [ ] `wp-notes/phase2-sampler-source.html` saved
- [ ] **The old site is unchanged.** In an **incognito window** (Ctrl+Shift+N), open each and compare with how it looked before (old blue links, Open Sans text, old header):
  - `https://org.osu.edu/osuscioly/`
  - `https://org.osu.edu/osuscioly/outreach/`
  - `https://org.osu.edu/osuscioly/updates/`

  📸 any one. If one looks different, delete our CSS between the markers (Step 9's undo) and tell me.

**Next:** Phase 3, the real header and footer.
