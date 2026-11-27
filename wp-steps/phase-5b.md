# Phase 5 (part B): About, Get Involved and Contact pages

**What you'll end with:** eight password-protected pages, each matching its prototype file on desktop, tablet and phone:

| Page (Pages list name) | Prototype file | Banner title | Step |
|---|---|---|---|
| About | `prototype/about.html` | Who We Are | 1 |
| Our Impact | `prototype/about-impact.html` | Our Impact | 2 |
| Our Team | `prototype/about-team.html` | Our Team | 3 |
| Get Involved | `prototype/get-involved.html` | Join the Club | 4 |
| Volunteer | `prototype/get-involved-volunteer.html` | Volunteer | 5 |
| Sponsor Us | `prototype/get-involved-sponsor.html` | Sponsor Us | 6 |
| Get Involved FAQ | `prototype/get-involved-faq.html` | Get Involved FAQ | 7 |
| Contact | `prototype/contact.html` | Contact | 8 |

Plus, in Step 0: `05-pages-about-involved.css` pasted, two variables, and the subtab bars for About and Get Involved. Step 3 makes the Person preset **New - Officer**. Contact has no subtab bar.

**Time:** Step 0 about 45 minutes. Then about 1 hour for Who We Are, 1½ hours for Our Impact, 1¼ hours for Our Team, 1½ hours each for Join the Club and Volunteer, and 1 hour each for Sponsor Us, the Get Involved FAQ and Contact. Do **one page per sitting** and send its 📸 checkpoint before the next page.

**Before you start:**
- Phases 1–4 and 4b are done. From Phase 4 you have the presets **New - Kicker**, **New - Stat**, `04-home.css`, and the campus photos in the Media Library.
- [phase-5.md](phase-5.md) is done, at least Part A: the presets **New - Section Intro** and **New - Group Title**, the Library layout **New - Subtab page**, the Library section **New - CTA band**, and `05-blocks.css` + `05-pages-invitational.css` pasted.
- All eight pages already exist as **empty password-protected pages**: About, Get Involved and Contact from Phase 3, the other five from Phase 4b (Step 2). Open one with **Pages list → hover the page → Edit With Divi**. Don't create pages.
- Open the prototype page you're rebuilding (double-click the `.html` file in File Explorer). Bottom right: **? Undecided** → **Reset these to defaults**. The defaults are what you build. The prototype doesn't show its placeholder tags; each step says where a tag goes, and "Before launch" lists them all.
- **Phone checks happen on the real page**, in DevTools device mode (F12 → **Ctrl+Shift+M** → iPhone 12 Pro, 390px). The builder's phone preview doesn't run the menu scripts.

### Quick reference (the same rules as Phase 4)
- **Desktop view first.** Set every value with the top bar's device icon on **Desktop**. Switch to Tablet or Phone only for the values written "(Tablet: …)" or "(Phone: …)": hover the setting's name → responsive icon → type it in that row.
- **Hover value:** hover the setting's name → the mouse-pointer icon → set it in the **Hover** row.
- **Flex, not Block.** A page's starter section, row and column come out as **Block**; everything you add with **+** is **Flex**. Before you set a gap on a section, row or column, check **Design → Layout → Layout Style** says **Flex**. If it says **Block**, switch it to **Flex**.
- **Section: Vertical Gap 0.** Every section with more than one row: select the section → **Design → Layout → Vertical Gap:** `0px`. Otherwise Divi puts 60px between its rows. The spacing comes from the paddings and margins in the steps.
- **Column: Vertical Gap 0** wherever a table says so: select the column → **Design → Layout → Vertical Gap:** `0px`. Exception: a column that gets a **grid class** (`so-cards`, `so-tm-grid`, `so-stats`, `so-kv`): leave its Layout settings alone, the CSS lays it out.
- **Add a class:** **Advanced → Attributes → + Add Attribute** → Attribute Name `class`, Target Element **Module**, Attribute Value e.g. `so-ab-diff`. Two or more classes go in one value, separated by spaces.
- **Admin Label** (the name in Layers): **Content → Meta → Admin Label**. Every step gives one for each section, row, column and module. A row's only column is called after its row, plus ` col` (e.g. `Mission - text col`).
- **Pick a preset:** preset selector at the top of the panel → click the preset's **name** (not its ⚙). Never edit a Default preset.
- **A link in a Text module:** **Content → Text** → the **Text** tab (HTML view) → paste the line with its `<a href="…">`. Never use **Content → Link → Module Link URL**: it makes a script link that the arrow CSS, the keyboard and screen readers don't see.
- **Min Height and similar fields:** always type the unit (`0px`, not `0`).
- **Button links to our pages:** try the page picker first, as in [phase-5.md, "Text link and button pair"](phase-5.md#text-link-and-button-pair). Otherwise type the address from the table below.

**Our page addresses** (after `https://org.osu.edu`). Check them once: Pages list → hover the page → **View** → address bar. If one differs, use yours. They all change at launch, when `/new/` disappears; Phase 8 fixes every typed one.

| Page | Address |
|---|---|
| Invitational (Overview) | `/osuscioly/new/invitational/` |
| Payment Details | `/osuscioly/new/invitational/treasurers/` |
| Past Tests & Results | `/osuscioly/new/invitational/past-tests/` |
| Invitational FAQ | `/osuscioly/new/invitational/faq/` |
| Our Team | `/osuscioly/new/about/team/` |
| Get Involved (Join the Club) | `/osuscioly/new/get-involved/` |
| Volunteer | `/osuscioly/new/get-involved/volunteer/` |
| Sponsor Us | `/osuscioly/new/get-involved/sponsor/` |
| Get Involved FAQ | `/osuscioly/new/get-involved/faq/` |
| Contact | `/osuscioly/new/contact/` |

---

## How to read this file

**Every page is written out in full:** for each section, a table of rows and modules with their exact **Admin Label**, module, preset, class, content and settings. Shared blocks (the page banner and subtab bar, section headings, key facts, open columns, the closing band) link to their recipe in [phase-5.md](phase-5.md) ([Recipe: build a subtab page](phase-5.md#recipe-build-a-subtab-page) and [Block recipes](phase-5.md#block-recipes)); the values for this page are written here.

**Options still open.** A few layout choices are still listed under the prototype's **? Undecided** panel. You build the default, and the page's step says once which choice is still open. Everything else on the pages is decided.

**Officer notes and placeholders** ([phase-5.md recipe](phase-5.md#officer-notes-and-placeholders-so-todo-so-placeholder-note)): a dashed `so-todo` box or a yellow `so-placeholder-note` tag shows **only to logged-in users**. So the fact next to a tag looks real to the public. That's why every one is listed under "Before launch" at the end.

**Images.** All photos are in `prototype/assets/img/`; Step 0c says which are in the Media Library. Most photos are campus stand-ins; Step 0c and "Before launch" say which, and what the real photo should show. An Image module can't carry a yellow tag, so these photos get **no** marker on the page; they're listed under "Before launch" instead.

---

## Step 0: once, before the first page (45 min)

### 0a. Paste this phase's CSS (5 min)
**Where:** Admin → **Appearance → Custom CSS**.
1. In VS Code, open `wp-css/05-pages-about-involved.css`. Press **Ctrl+A**, then **Ctrl+C**.
2. **If an older copy is already in the box** (search it with **Ctrl+F** for `05-pages-about-involved.css START`): select from that START line down to and including its `05-pages-about-involved.css END ----- */` line, press **Ctrl+V** over it, and go to step 5.
3. Otherwise, it goes last, just above the closing marker. Click at the very start of the line `/* ===== NEW SITE CSS (so-) END ===== */`. Press **Enter** once, press **↑** (up arrow) once, then **Ctrl+V**.
4. Check the order from top to bottom: `02-base.css` → `03-header-footer.css` → `04-home.css` → `05-blocks.css` → `05-pages-invitational.css` → **this file** (from `/* ----- wp-css/05-pages-about-involved.css START` to `/* ----- wp-css/05-pages-about-involved.css END ----- */`) → the line `/* ===== NEW SITE CSS (so-) END ===== */`, last.
5. Click **Save CSS**. Ignore the red ✗ marks. Reload (F5): everything is still there.

The file holds the CSS for all eight pages. Paste it whole: each rule only affects the modules that carry its class.

### 0b. Two variables (5 min)
**Where:** any of our new pages in the builder → **Variable Manager** (stacked-cylinder icon). Add them the same way Phase 2 added the "New -" variables, then click **Save Variables**.

| Category | Name | Value |
|---|---|---|
| Text | New - State Tournament Date | `April 17, 2027` (no weekday: the Volunteer card shows the date only) |
| Links | New - Volunteer Form | `#` (placeholder until officers send the link) |

The About pages use neither. Both are for the Volunteer page (Step 5): the date on the Ohio State Tournament card, and the two sign-up buttons.

### 0c. Photos (10 min)
**Where:** File Explorer, then Admin → **Media → Add New Media File**, as in [Phase 4, Step 2](phase-4.md#step-2-upload-the-photos-15-min).

Phase 4 already uploaded five of these under new names. Only `page-thompson-dome.jpg` needs uploading.

| Prototype file | In the Media Library as | Used on |
|---|---|---|
| `page-thompson-dome.jpg` | **Upload it now:** copy it into `wp-notes\uploads\`, rename the copy `osu-thompson-dome.jpg`, upload it. **Alternative Text** `Inside Thompson Library on Ohio State's campus`, **Title** `Thompson Library dome` | the About banner (0h); Join the Club → What our club does |
| `photo-oval-spring.jpg` | `osu-oval-spring.jpg` (Phase 4) | Who We Are → Our story; the Get Involved banner (0h) |
| `photo-rpac.jpg` | `osu-rpac-evening.jpg` (Phase 4) | Our Impact → row 01 |
| `photo-university-hall.jpg` | `osu-university-hall.jpg` (Phase 4) | Our Impact → row 02; Volunteer → What to expect |
| `photo-mirror-lake.jpg` | `osu-mirror-lake.jpg` (Phase 4) | Our Impact → row 03; the Contact banner |
| `about-thompson.jpg` | `osu-thompson-library.jpg` (Phase 4) | Our Impact → row 04 |

📸 the Media Library with the uploaded photo.

### 0d. More you can do with Attributes
You already add classes this way (module → **Advanced → Attributes → + Add Attribute**, Target Element **Module**). These pages also use:
- **Two classes in one attribute.** Type both into Attribute Value with a space between them, e.g. `so-split so-ab-story`.
- **A class on a Row or Column.** Same steps, but select the Row (green outline) or the Column first (hover its edge → ⚙, or click it in **Layers**). Check the panel's breadcrumb says Row or Column.
- **A class on a module whose preset already adds one** (e.g. a Person module with **New - Officer**, which adds `so-officer`). Both classes end up on the page: Phase 4 showed this on Home (the Hero section has `so-section-dark` from its preset and `so-hero` from its attribute). Step 3 checks it once more on the live page.
- **An anchor (`id`).** Attribute Name `id`, Value e.g. `jn-join`. Links ending in `#jn-join` then jump there. 📸🛑 **The first time** you add one (Step 4c, Join the Club): screenshot the filled-in attribute, then check on the live page that the link jumps to that section.

### 0e. "Hide until ready"
For a piece that is built but must not show yet. Example: the Impact quotes, if real ones aren't in by launch ("Before launch", at the end).
1. Select the module, row or section.
2. **Advanced → Visibility**. Tick **Disable On: Phone, Tablet, Desktop** (all three).
3. In the builder it now looks faded, but it's still there to edit. On the live page it's gone.

To show it later: untick all three. 📸🛑 **The first time** you use it: screenshot the Visibility group. If it has different options, stop and send it.

### 0f. Season facts
Facts that change yearly (dates, the fee, the year) come from **variables**, typed once in the Variable Manager.
- **A field that holds only the fact** (a Button's **Link URL**, a Text module with just a date): hover the field → **Dynamic Content** icon → pick the variable.
- **A fact inside a sentence** (Divi 5.18+): click into the text where the fact goes → the field's **Dynamic Content** icon → pick the variable. It's inserted at the cursor as a small chip.
- **Facts with no variable are typed.** Each page step ends with its **Typed season facts**; they go on the yearly checklist ("Before launch", at the end).
- **On the About pages:** every Register button uses **New - Registration Form**. Typed: Impact's "5 invitationals hosted" (it becomes 6 after the 2027 Invitational) and the officer cards (each spring).

### 0g. Grids of items: one column, many modules
Several blocks on these pages are **one column (or Group) holding many modules**, laid out by the CSS:
- Who We Are → **Different**: column `so-cards so-cards--2 so-ab-diff`, one Text module per point (2 across, 1 on phones, numbered 01–04 by the CSS).
- Who We Are → **Values**: column `so-ab-values`, one Text module per value (ruled rows).
- Our Impact → **By the numbers**: column `so-stats`, one module per number (4 across, 2 on tablets and phones).
- Our Team → each **group**: column `so-tm-grid`, the group title then one Person module per person (5 across, 3 on tablets, 2 on phones; the last line is centered).
- Join the Club → **Time commitment** (column `so-jn-facts`) and **Take on more as you go** (column `so-jn-ladder`); the two role lists (Groups `so-jn-exec`).
- Sponsor Us → **Why sponsor** (column `so-sp-reasons`) and the past sponsors (Group `so-sp-past`).
- Contact → **Helpful pages** (column `so-ct-index`).

To add or remove an item, duplicate (⧉) or delete (🗑) **one module**. Never add columns to these rows, and don't set the column's or Group's Layout options (except the Values column's Vertical Gap, which its step gives).

### 0h. Subtab bars and banner photos for About and Get Involved (25 min)
Repeat phase-5.md's [Step 3: the banner photo as a variable](phase-5.md#step-3-the-banner-photo-as-a-variable-5-min), [Step 4: the subtab menu](phase-5.md#step-4-the-subtab-menu-10-min) and [Step 5: the subtab bar Component](phase-5.md#step-5-the-subtab-bar-component-20-min) twice, with these values. Everything else in those steps is the same.

| | About | Get Involved |
|---|---|---|
| Images variable (Step 3) | `New - Banner: About`, image `osu-thompson-dome.jpg` | `New - Banner: Get Involved`, image `osu-oval-spring.jpg` |
| Menu name (Step 4) | `Subtabs - About` | `Subtabs - Get Involved` |
| Page items, in order, with their Navigation Label (Step 4) | About → `Who We Are` · Our Impact → `Impact` · Our Team → `Our Team` | Get Involved → `Join the Club` · Volunteer → `Volunteer` · Sponsor Us → `Sponsor Us` · Get Involved FAQ → `FAQ` |
| Section Name and Admin Label (Step 5) | `New - Subtab bar: About` / `Subtab bar - About`, Menu **Subtabs - About** | `New - Subtab bar: Get Involved` / `Subtab bar - Get Involved`, Menu **Subtabs - Get Involved** |

- The Navigation Labels are the prototype's subtab names (`NAV` in `prototype/assets/site.js`). Three differ from the page titles: "Who We Are" for About, "Impact" for Our Impact, and "Join the Club" for Get Involved. The Get Involved FAQ's label is just "FAQ".
- Skip anything in those steps that only the Invitational menu needs.

📸 Both menus, and the Divi Library list showing both subtab bars.

### 0i. What We Do (look only, 1 min)
What We Do is part of Our Impact (Step 2). There's no What We Do page and no What We Do subtab.

**Where:** Admin → **Pages → All Pages**. If a **What We Do** page is listed and isn't a Draft named `What We Do (not used)`, set it up as in [Phase 4b, Step 1a](phase-4b.md#1a-set-an-unused-page-to-draft-2-min-per-page-only-if-step-1-found-one). Phase 8 redirects its old address to Our Impact.

---

## Step 1: Who We Are (About) (60 min)
**Where:** Pages list → hover **About** → **Edit With Divi**. Prototype: `about.html`.

Build the sections in the order **Mission → Our story → What makes us different → Values**. This is the prototype's default; the other order (Our story last) is still open under **? Undecided**.

### 1a. The page shell
Follow [Recipe: build a subtab page](phase-5.md#recipe-build-a-subtab-page) with these values:

| Recipe item | This page |
|---|---|
| Subtab bar | **New - Subtab bar: About** |
| Banner background image | variable **New - Banner: About** |
| Banner title (Heading) | `Who We Are` |
| Banner line (Text) | `Ohio State students supporting Science Olympiad in Ohio.` |
| Closing band | yes, in 1f |

**The sections, top to bottom** (backgrounds alternate white, gray, white, gray):

| # | Section (Admin Label) | Section preset | Rows (Admin Labels) |
|---|---|---|---|
| 1 | `Mission` | **New - Section**, own padding | `Mission - text` |
| 2 | `Our story` | **New - Section Surface** | `Story - split` · `Story - note` |
| 3 | `Different` | **New - Section** | `Different - heading` · `Different - list` |
| 4 | `Values` | **New - Section Surface** | `Values - heading` · `Values - list` · `Values - note` |
| 5 | the closing band | from the Library (**New - CTA band**) | |

### 1b. Mission
The recipe's empty content section (under the subtab bar) becomes Mission. Delete its `so-todo` note first (hover it → 🗑).
1. Select the section (blue outline → ⚙). Its preset is **New - Section**. Check **Layout Style: Flex**.
2. **Design → Spacing → Padding:** Top `96px`, Bottom `100px` (**Phone:** Top `68px`, Bottom `72px`). Left and Right stay `0px`.
3. **Admin Label:** `Mission`.
4. Select its row → preset **New - Row**. **Advanced → Attributes:** `class` / **Module** / `so-center` (it centers the eyebrow's line). **Admin Label:** `Mission - text`.
5. Select its column: **Layout Style: Flex**, **Vertical Gap** `0px`. **Admin Label:** `Mission - text col`.
6. Three modules, top to bottom:

| Admin Label | Module | Preset | Content | Settings on this module |
|---|---|---|---|---|
| `Mission eyebrow` | Text | **New - Eyebrow** | `Our mission` | Design → Text → **Text Alignment:** Center |
| `Mission heading (screen readers)` | Heading | **New - H2** | `Our mission` | Attributes `class` / **Module** / `so-sr-only`. The CSS hides it from view; screen readers still announce it, as in the prototype. |
| `Mission statement` | Text | none (leave Default) | `We work to strengthen Science Olympiad in Ohio by hosting a fair and accessible invitational tournament and championing the next generation of scientists and engineers.` | Design → **Text**: Font **New - Heading Font**, Font Weight **Medium** (500), Text Size `clamp(26px, 3vw, 36px)` on Desktop and Tablet, `23px` on Phone, Line Height `1.3em`, Text Color **New - Ink**, Text Alignment **Center**. Design → **Sizing**: Max Width `940px`, Module Alignment **Center**. Attributes `class` / **Module** / `so-ab-statement` (the CSS only balances the line lengths). |

If Text Size won't take `clamp(…)`: Desktop `36px`, Tablet `30px`, Phone `23px`.

### 1c. Our story
1. Hover Mission → blue **+** at its bottom → **Regular** → **two equal columns**. Section preset **New - Section Surface**. **Vertical Gap** `0px`. **Admin Label:** `Our story`.
2. Its row: preset **New - Row**, Attributes `class` / **Module** / `so-split so-ab-story`. **Admin Label:** `Story - split`. Don't set its Layout options: `04-home.css` makes the two columns (80px apart, stacked on tablet and phone), and this page's CSS aligns them at the top and sets the 44px gap when stacked. (The block is the same as [phase-5.md, Image + text (so-split)](phase-5.md#image--text-so-split), but here the **text column comes first** and the photo second.)
3. **Left column** (the text): **Vertical Gap** `0px`. **Admin Label:** `Story - text col`.

| Admin Label | Module | Preset | Content | Settings on this module |
|---|---|---|---|---|
| `Story eyebrow` | Text | **New - Eyebrow** | `Our story` | |
| `Story heading` | Heading | **New - H2** | `From a student idea to an annual invitational` | |
| `Story text` | Text | none | the HTML below | Attributes `class` / **Module** / `so-prose` |
| `Story facts` | Group (search `Group`) | none | two Text modules, below | Attributes `class` / **Module** / `so-kv so-kv--2 so-ab-facts`. Design → Spacing → **Margin Top** `36px`. Leave its Layout options alone. |

   **Story text** (Content → Text → **Text** tab, paste exactly):
   ```html
   <p>Science Olympiad at Ohio State was started by Ohio State students who wanted to support the competition in Ohio by hosting a tournament of their own. <span class="so-placeholder-note">Placeholder: confirm the founding story</span></p>
   <p>Our first constitution, filed with the university in February 2021, set two goals that still guide us: create Science Olympiad competitions for Division C teams, and build interest in STEM through outreach. We held our first Ohio State Invitational in 2022, and it has been held every year since.</p>
   ```

   **Story facts:** the ruled grid from [phase-5.md, Key facts (so-kv)](phase-5.md#key-facts-so-kv). Inside the Group, two **Text** modules, **no preset**, each with two lines typed as two paragraphs (label, then value):

   | Admin Label | Paragraph 1 (label) | Paragraph 2 (value) |
   |---|---|---|
   | `Fact - founded` | `Founded` | `[Year TBA]` |
   | `Fact - first invitational` | `First invitational` | `2022` |

   The CSS draws the dark rule above, the thin rules below, the gray caps label and the bold value, and keeps the two facts side by side on phones too.
4. **Right column** (the photo). **Admin Label:** `Story - photo col`. One **Image** module, **Admin Label** `Story photo`:
   - Content → **Image:** `osu-oval-spring.jpg`. **Alternative Text** (if the module has its own field): `The Oval on Ohio State's campus in spring`.
   - Attributes `class` / **Module** / `so-framed` (the red offset frame and the crop come from `05-blocks.css`).
5. **Row 2:** hover `Story - split` → green **+** → single column. Preset **New - Row**. **Admin Label:** `Story - note`. Its column: **Admin Label** `Story - note col`.
   - One **Text** module, **no preset**, Attributes `class` / **Module** / `so-todo`, **Admin Label** `Officer note - story`. Design → Spacing → **Margin Top** `48px` (**Phone** `36px`). Content (Text tab):
     ```html
     <strong>Officers to supply:</strong> the founding year, who started the club and why, and a real group photo (officers or volunteers at the invitational).
     ```

### 1d. What makes us different
1. Hover Our story → blue **+** → **Regular** → single column. Section preset **New - Section**. **Vertical Gap** `0px`. **Admin Label:** `Different`.
2. **Row 1**, the heading: preset **New - Row** + Attributes `class` / **Module** / `so-section-head` ([phase-5.md, Section heading](phase-5.md#section-heading-so-section-head)). **Admin Label:** `Different - heading`. Column **Vertical Gap** `0px`, **Admin Label** `Different - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Different eyebrow` | Text | **New - Eyebrow** | `What makes us different` |
| `Different heading` | Heading | **New - H2** | `A student-run tournament on a university campus` |
| `Different intro` | Text | **New - Section Intro** | `The Ohio State Invitational is held on campus every January, ahead of regionals and state. It is planned and staffed by Ohio State students, with the support of our faculty advisor team.` |

3. **Row 2**, the list: hover the heading row → green **+** → single column. Preset **New - Row**. **Admin Label:** `Different - list`.
4. Its column: Attributes `class` / **Module** / `so-cards so-cards--2 so-ab-diff`. **Admin Label:** `Different - list col`. Leave its Layout options alone (0g).
5. Four **Text** modules, **no preset**. Content → Text → **Text** tab, paste each one's HTML:

| Admin Label | HTML |
|---|---|
| `Different 1 - run by students` | `<h3>Run by students</h3>` `<p>Every role on tournament day, from the Help Desk to event supervision and scoring, is filled by Ohio State students who volunteer their time.</p>` |
| `Different 2 - original tests` | `<h3>Original tests</h3>` `<p>Each test is written for our tournament from the season’s official rules and reviewed before tournament day. You may view our <a href="/osuscioly/new/invitational/past-tests/">past tests and results</a> at any time.</p>` |
| `Different 3 - explore Ohio State` | `<h3>Explore Ohio State</h3>` `<p>Competitors spend the day in Ohio State’s academic buildings. For students thinking about college, it is a chance to explore the campus and picture themselves here as future Buckeyes.</p>` |
| `Different 4 - familiar ground` | `<h3>Familiar ground for state</h3>` `<p>The Ohio Science Olympiad State Tournament is also held at Ohio State. Teams that qualify return in the spring to a campus they already know.</p>` |

   Each HTML is two lines: the `<h3>` line, then the `<p>` line. Build the first module, then duplicate it (⧉) three times and replace the HTML. The CSS draws the dark rule above each point and the red **01**–**04** in module order (24px titles, 17px gray text, 2 across with 56px between, 1 across on phones). Moving a module in Layers renumbers them.

### 1e. Values
1. Hover Different → blue **+** → **Regular** → single column. Section preset **New - Section Surface**. **Vertical Gap** `0px`. **Admin Label:** `Values`.
2. **Row 1**, the heading: preset **New - Row** + class `so-section-head`. **Admin Label:** `Values - heading`; column **Vertical Gap** `0px`, `Values - heading col`. Modules: Text **New - Eyebrow** `What we value` (`Values eyebrow`) → Heading **New - H2** `The principles behind our work` (`Values heading`). No intro line.
3. **Row 2**, the list: green **+** → single column, preset **New - Row**, **Admin Label** `Values - list`. Its column: Attributes `class` / **Module** / `so-ab-values`; **Vertical Gap** `0px`; **Admin Label** `Values - list col`.
4. Five **Text** modules, **no preset**, each in the **Text** tab as `<h3>value</h3>` on the first line and `<p>sentence</p>` on the second:

| Admin Label | `<h3>` | `<p>` |
|---|---|---|
| `Value - fairness` | `Fairness` | `Every team should be judged by the same standard, on tests that are accurate, balanced and graded consistently.` |
| `Value - accessibility` | `Accessibility` | `We want our tournament to be within reach of any school in Ohio, and our club to be open to any Ohio State student, whatever their major.` |
| `Value - attention to detail` | `Attention to detail` | `From the wording of a single question to the flow of the whole day, we take care with the small things so that everything runs smoothly.` |
| `Value - integrity` | `Integrity` | `We handle tests, scores and results honestly and confidentially, and we correct our mistakes openly when they happen.` |
| `Value - community` | `Community` | `Science Olympiad runs on volunteers, and we are glad to be among them. We welcome everyone who wants to help the competition grow.` |

   The CSS draws them as ruled rows (dark rule on top, thin rules between): the value in 24px serif on the left third, the sentence in 18px gray on the right. On phones the sentence goes under the value (20px / 16.5px).
5. **Row 3**: green **+** → single column, preset **New - Row**, **Admin Label** `Values - note`; column `Values - note col`. One **Text** module, **no preset**, **Admin Label** `Placeholder - values`, Design → Spacing → **Margin Top** `20px`. Text tab:
   ```html
   <p><span class="so-placeholder-note">Draft wording: officers to confirm these values</span></p>
   ```
   It sits in its own row so the values grid only holds values.

### 1f. Closing band
Add it as in the recipe ([phase-5.md, Closing band (so-cta-band)](phase-5.md#closing-band-so-cta-band)), below Values. **Admin Label** of the section: `Closing band`.

| Module in the band | Text | Link |
|---|---|---|
| Heading | `Meet the people behind the tournament` | |
| Text | `Our officers plan the invitational each year, with the support of our faculty advisor team.` | |
| Button 1 (filled) | `Our team` | the **Our Team** page |
| Button 2 | `Join the club` | the **Get Involved** page |

### 1g. Save and check
**Save** → **Exit** → look at the real page (logged in), next to `about.html`.

**📸 Checkpoint 1:** desktop full page and phone (DevTools, 390px). Check:
- [ ] Mission: "OUR MISSION" centered with its red line, the sentence in large serif, centered, in lines of similar length.
- [ ] Our story (gray): text left, photo right, **both starting at the top**; two facts side by side under the text; the dashed officer note below (logged in only).
- [ ] Different (white): heading, then four points two across, each with a dark rule and a red 01–04.
- [ ] Values (gray): five ruled rows, value left, sentence right; the yellow note under them.
- [ ] Closing band: "Our team" filled, hover swaps to "Join the club".
- [ ] Phone: the story text comes before the photo, and the facts stay two across; the points and values are one column.
- [ ] The subtab bar shows **Who We Are** in red, underlined.

**Typed season facts:** none.

---

## Step 2: Our Impact (85 min)
**Where:** Pages list → hover **Our Impact** → **Edit With Divi**. Prototype: `about-impact.html`.

### 2a. The page shell
Follow [Recipe: build a subtab page](phase-5.md#recipe-build-a-subtab-page) with:

| Recipe item | This page |
|---|---|
| Subtab bar | **New - Subtab bar: About** |
| Banner background image | variable **New - Banner: About** |
| Banner title | `Our Impact` |
| Banner line | `What we do for Science Olympiad in Ohio, and the difference it makes.` |
| Closing band | yes, in 2g |

**The sections, top to bottom:**

| # | Section (Admin Label) | Section preset / class | Rows (Admin Labels) |
|---|---|---|---|
| 1 | `What we do` | **New - Section** | `What we do - heading` · `Program 1 - tournament` · `Program 2 - club` · `Program 3 - state` · `Program 4 - outreach` |
| 2 | `By the numbers` | **New - Section Dark** / `so-impact so-im-band` | `Numbers - heading` · `Numbers - stats` |
| 3 | `In their words` | **New - Section Surface** | `Quotes - heading` · `Quotes - columns` |
| 4 | `Instagram` | **New - Section**, own padding / `so-im-insta` | `Instagram - row` |
| 5 | the closing band | from the Library (**New - CTA band**) | |

### 2b. What we do: the heading
The recipe's empty content section becomes this one. Delete its `so-todo` note.
1. Section: preset **New - Section**, **Layout Style: Flex**, **Vertical Gap** `0px`. **Admin Label:** `What we do`.
2. Its row: preset **New - Row** + Attributes `class` / **Module** / `so-section-head`. **Admin Label:** `What we do - heading`. Column: **Vertical Gap** `0px`, **Admin Label** `What we do - heading col`.
3. Modules: Text **New - Eyebrow** `What we do` (`What we do eyebrow`) → Heading **New - H2** `Four ways we make a difference` (`What we do heading`). No intro line.

### 2c. What we do: the four program rows
Each row is a photo and a text column, like Home's "Who we are" ([Phase 4, Step 6](phase-4.md#step-6-who-we-are-20-min)). **The photo column is always first**, so on tablets and phones every photo sits above its text. Rows 2 and 4 show the photo on the right on desktop: the class `so-im-flip` does that, and mirrors the red frame. Never swap the columns by hand.

**The row** (do this for each of the four):
1. Hover the row above → green **+** → **two equal columns**. Preset **New - Row**.
2. Attributes `class` / **Module**: `so-split so-im-row` for rows 1 and 3; `so-split so-im-row so-im-flip` for rows 2 and 4. Don't set the row's Layout options.
3. Rows 2, 3 and 4 only: **Design → Spacing → Margin Top** `112px` (**Tablet** `88px`, **Phone** `72px`). Row 1 has none: the heading's 48px is the gap. **The first time:** check on the live page that the gap is there. **If your screen differs: 📸🛑**
4. **Admin Label** from the table below.

**The photo column** (**Admin Label** `Program N - photo col`): one **Image** module, **Admin Label** `Program N photo`, Attributes `class` / **Module** / `so-framed`. The prototype's photos are decorative here: leave the module's Alternative Text empty.

**The text column** (**Vertical Gap** `0px`, **Admin Label** `Program N - text col`), top to bottom:

| Admin Label | Module | Preset | Settings on this module |
|---|---|---|---|
| `Program N kicker` | Text | **New - Kicker** | Design → Text → **Line Height** `1.6em`. Design → Spacing → **Margin Bottom** `14px` |
| `Program N title` | Heading | **New - H3** | Design → Heading Text → **Text Size** `clamp(26px, 2.6vw, 34px)` on Desktop and Tablet, `26px` on Phone (no clamp: `34px` / `30px` / `26px`). The 14px gap below it comes from the CSS. |
| `Program N text` | Text | **New - Section Intro** | the paragraphs (18px gray). Design → Spacing → **Margin Bottom**: row 1 `30px`, rows 2 and 3 `0px`, row 4 `18px` |
| then the row's extras | | | below |

**Per row:**

| Row (Admin Label) | Photo | Kicker | Title |
|---|---|---|---|
| `Program 1 - tournament` | `osu-rpac-evening.jpg` | `01 · Our tournament` | `Running the Ohio State Invitational` |
| `Program 2 - club` (flip) | `osu-university-hall.jpg` | `02 · Our club` | `Leading a community of members` |
| `Program 3 - state` | `osu-mirror-lake.jpg` | `03 · The state tournament` | `Volunteering at the Ohio State Tournament` |
| `Program 4 - outreach` (flip) | `osu-thompson-library.jpg` | `04 · Outreach` | `Cadaver labs and outreach` |

The kicker's dot is a middle dot `·` (copy it from here).

**Program 1 (tournament)**
- **Text** (two paragraphs; type them, or paste in the Text tab):
  ```html
  <p>Every year we host the Ohio State Invitational, a full day of Division C Science Olympiad competition on Ohio State's campus. Our members plan the schedule, run every event and train the volunteers who keep the day moving, from impound in the morning to the awards ceremony.</p>
  <p>For many teams, the Invitational is a chance to test their preparation against strong competition before regionals. You may find dates, events, registration and other details on the Invitational pages.</p>
  ```
- **Buttons:** a **Group** module (search `Group`), **Admin Label** `Program 1 buttons`, Attributes `class` / **Module** / `so-btn-duo so-btn-duo--light`. Inside it, two **Button** modules, both preset **New - Button Outline** (the first is the filled one; hovering the second hands the fill over, as on Home):

  | Admin Label | Button Text | Link URL | Link Target |
  |---|---|---|---|
  | `Button - invitational details` | `Invitational details` | the **Invitational** page | same tab |
  | `Register (before D1)` | `Register a team` | Dynamic Content icon → **New - Registration Form** | **In The New Tab** |

  Check on the live page: hover **Register a team**. The red fill and the arrow should move to it (as on the Overview, phase-5.md Step 8d). If they don't, 📸🛑.

**Program 2 (club)**
- **Text:** `<p>Science Olympiad at Ohio State brings together Ohio State students who enjoy science and want to give back to the competition. Members build their skills, get to know one another, and work together to bring each tournament to life.</p>`
- **Facts:** a **Group**, **Admin Label** `Program 2 facts`, Attributes `class` / **Module** / `so-kv so-kv--2 so-im-kv`, Design → Spacing → **Margin Top** `26px`, **Margin Bottom** `30px`. Inside, two **Text** modules, **no preset**, label then value as two paragraphs ([Key facts (so-kv)](phase-5.md#key-facts-so-kv)):

  | Admin Label | Label | Value |
  |---|---|---|
  | `Fact - what we offer` | `What we offer` | `Bi-weekly meetings, workshops and socials` |
  | `Fact - roles (club)` | `Roles` | `Event Supervisor or General Member` |

- **Links:** a **Text** module, preset **New - Body Text**, Attributes `class` / **Module** / `so-text-link so-link-row`, **Admin Label** `Program 2 links`. Text tab, one line:
  ```html
  <p><a href="/osuscioly/new/get-involved/">Join the club</a> <a href="/osuscioly/new/about/team/">Our team</a></p>
  ```

**Program 3 (state)** (easiest: duplicate the Program 2 row with ⧉, then change everything below, and its class to `so-split so-im-row` without `so-im-flip`)
- **Text:** `<p>The Ohio Science Olympiad State Tournament is where the top teams in Ohio compete for a place at nationals. Our members volunteer there, so the students we meet at our Invitational can compete at the next level.</p>`
- **Facts** (`Program 3 facts`, same settings as Program 2):

  | Admin Label | Label | Value |
  |---|---|---|
  | `Fact - when` | `When` | `Each spring, on Ohio State's campus` |
  | `Fact - roles (state)` | `Roles` | `Event staff and supervisors` plus a yellow note. Text tab, the whole module: `<p>Roles</p>` on the first line, `<p>Event staff and supervisors <span class="so-placeholder-note">VP to confirm</span></p>` on the second |

- **Links** (`Program 3 links`): change the module's class to `so-text-link so-text-link--ext so-link-row`. The second link goes to another website, so it gets the arrow out of a box ↗ instead of →; the first link keeps its → (the CSS swaps the arrow only on links that open in a new tab). Text tab, one line:
  ```html
  <p><a href="/osuscioly/new/get-involved/volunteer/">Volunteer with us</a> <a href="https://ohso.osu.edu/participate/volunteer" target="_blank" rel="noopener">Ohio Science Olympiad volunteers</a></p>
  ```

**Program 4 (outreach)**
- **Text** (Text tab):
  ```html
  <p>Our outreach connects students with the people and facilities at Ohio State. Our cadaver lab sessions, connected with the Anatomy and Physiology event, give students a closer look at the human body than a textbook can. <span class="so-placeholder-note">Placeholder: officers to confirm wording</span></p>
  <p>We have also hosted seminars with Ohio State faculty on several Science Olympiad events.</p>
  ```
- **Link:** a **Text** module, preset **New - Body Text**, Attributes `class` / **Module** / `so-text-link`, **Admin Label** `Program 4 link`. Text tab: `<p><a href="/osuscioly/new/get-involved/">Help with outreach</a></p>`
- No facts.

**Save**, then check on the real page: desktop rows alternate photo left / right with the red frame on the outer side; tablet and phone show each photo above its text.

### 2d. By the numbers (the dark band)
It's Home's Impact band ([Phase 4, Step 7](phase-4.md#step-7-impact-25-min)) with this page's text.
1. Hover What we do → blue **+** → **Regular** → single column. Section preset **New - Section Dark** (84px padding, from the preset). Attributes `class` / **Module** / `so-impact so-im-band` (`so-impact` = the drifting dots). **Vertical Gap** `0px`. **Admin Label:** `By the numbers`.
2. **Row 1:** preset **New - Row** + class `so-section-head`, **Admin Label** `Numbers - heading`; column **Vertical Gap** `0px`, `Numbers - heading col`. Modules: Text **New - Eyebrow** `By the numbers` (`Numbers eyebrow`) → Heading **New - H2** `What it adds up to` (`Numbers heading`). The white colors come from 02-base.css; the CSS sets the 44px gap below.
3. **Row 2:** green **+** → single column, preset **New - Row**, **Admin Label** `Numbers - stats`. Its column: Attributes `class` / **Module** / `so-stats`, **Admin Label** `Numbers - stats col`. Leave its Layout options alone (0g).
4. Four modules in this column:

| # | Admin Label | Module | Content |
|---|---|---|---|
| 1 | `Stat - invitationals hosted` | **Number Counter**, preset **New - Stat** | Content → **Number** `5`, **Title** `invitationals hosted`. Content → Elements → **Percent Sign: Off** |
| 2 | `Stat - schools (PLACEHOLDER)` | **Text**, **no preset**, class `so-im-stat` | Text tab: `<p>[TBA]</p>` then `<p>schools have competed at our invitationals <span class="so-placeholder-note">VP will supply</span></p>` |
| 3 | `Stat - volunteers (PLACEHOLDER)` | **Text**, **no preset**, class `so-im-stat` | `<p>[TBA]</p>` then `<p>volunteers have helped run our tournaments <span class="so-placeholder-note">VP will supply</span></p>` |
| 4 | `Stat - students reached (PLACEHOLDER)` | **Text**, **no preset**, class `so-im-stat` | `<p>[TBA]</p>` then `<p>students reached through our outreach <span class="so-placeholder-note">Officers to count</span></p>` |

**Why three Text modules:** a Number Counter can only show digits, and these numbers aren't known yet. The CSS gives `[TBA]` the counter's large white serif number style, and the line under it the counter's label style. **When a real number arrives:** hover stat 1 → ⧉ → drag the copy into that stat's place → change its **Number** and **Title** (add class `so-stat--plus` for a "+") → delete the Text module.

### 2e. In their words (the quotes)
The three quotes are open columns, like Home's Start here ([Phase 4, Step 8](phase-4.md#step-8-start-here-25-min)): in each, a large red quote mark, the quote, then who said it.
1. Hover By the numbers → blue **+** → **Regular** → single column. Section preset **New - Section Surface**. **Vertical Gap** `0px`. **Admin Label:** `In their words`.
2. **Row 1:** preset **New - Row** + class `so-section-head`, **Admin Label** `Quotes - heading`; column **Vertical Gap** `0px`, `Quotes - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Quotes eyebrow` | Text | **New - Eyebrow** | `In their words` |
| `Quotes heading` | Heading | **New - H2** | `From coaches, members and volunteers` |
| `Placeholder - quotes` | Text | none | Text tab: `<p><span class="so-placeholder-note">Placeholder quotes: replace with real ones, with permission</span></p>` |

3. **Row 2:** hover the heading row → green **+** → **three equal columns**. Preset **New - Row** + Attributes `class` / **Module** / `so-paths-cols so-im-quotes`. **Admin Label:** `Quotes - columns`. (The CSS draws the dark top rule and the thin dividers, and stacks the columns on tablet and phone.)
4. Each column: **Vertical Gap** `0px`; **Admin Labels** `Quote 1 col`, `Quote 2 col`, `Quote 3 col`. Two modules in each:

| Admin Label | Module | Preset | Settings on this module |
|---|---|---|---|
| `Quote N text` | Text | none | Attributes `class` / **Module** / `so-quote-text`. The CSS adds the red quote mark and sets the quote in 20px serif (18px on phones). |
| `Quote N by` | Text | **New - Body Text** | Design → Text: **Text Size** `15px`, **Font Weight** **Semi Bold** (600), **Text Color** **New - Muted**. The CSS pushes it to the bottom of the column, so the three line up. |

| Column | Quote (Text tab of `Quote N text`) | Who said it (`Quote N by`) |
|---|---|---|
| 1 | `<blockquote><p>Our students look forward to this tournament every year. The day runs smoothly, the events are well organized, and the tests give us an honest sense of where we stand before regionals.</p></blockquote>` | `Coach, Columbus-area high school` |
| 2 | `<blockquote><p>Running an event is a real responsibility, but the club makes it manageable. By tournament day you know everyone, and it is rewarding to watch students do well in an event you prepared.</p></blockquote>` | `Event Supervisor, Chemistry Lab` |
| 3 | `<blockquote><p>I signed up for one shift and ended up staying for the whole day. Everything was organized, and the team made sure every volunteer knew where to be and what to do.</p></blockquote>` | `Volunteer, Ohio State student` |

   Build column 1 completely. For columns 2 and 3, copy its modules (hover a module → ⧉ → drag the copy into the next column), then change the text. Don't duplicate the column itself: that would make a fourth column.

**These quotes are placeholders, written for the prototype.** Before launch they're replaced by real quotes (with permission) or the section is hidden (0e). They're on the "Before launch" list.

### 2f. Follow along on Instagram
A white row before the closing band: the eyebrow, heading and one line on the left, an outline button on the right. It's laid out like the links row on Events & Rules ([phase-5.md, Step 10b](phase-5.md#10b-section-1-events-list)): one column that lines up its contents in a row.
1. Hover In their words → blue **+** → **Regular** → single column. Section preset **New - Section**. **Design → Spacing → Padding:** Top `88px`, Bottom `88px` (**Phone:** Top `64px`, Bottom `64px`). **Vertical Gap** `0px`. Attributes `class` / **Module** / `so-im-insta` (on phones, the CSS makes the button full width). **Admin Label:** `Instagram`.
2. Its row: preset **New - Row**. **Admin Label:** `Instagram - row`.
3. Its column (**Admin Label** `Instagram - row col`) → **Design → Layout**: Layout Style **Flex**; **Layout Direction** **Row**; **Justify Content** **Space Between**; **Align Items** **Center**; **Layout Wrapping** **Wrap**; **Horizontal Gap** `56px`; **Vertical Gap** `24px`. (Text left, button right; the button wraps below when there's no room.)
4. Two modules in the column, in this order:

| Admin Label | Module | Preset | Settings on this module |
|---|---|---|---|
| `Instagram - text` | Group (search `Group`) | none | Design → Layout: Layout Style **Flex**, **Vertical Gap** `0px`. It holds the three modules below |
| `Instagram button` | Button | **New - Button Outline** | below |

   **Inside the Group**, top to bottom:

| Admin Label | Module | Preset | Content | Settings on this module |
|---|---|---|---|---|
| `Instagram eyebrow` | Text | **New - Eyebrow** | `Instagram` | |
| `Instagram heading` | Heading | **New - H2** | `Follow along on Instagram` | Design → Spacing → **Margin Bottom** `8px` |
| `Instagram line` | Text | **New - Section Intro** | `Photos and updates from tournament day, our meetings and our outreach.` | |

5. **The button:** Button Text `@osu.scioly`. **Content → Link → Button Link URL** → the Dynamic Content icon → **New - Instagram**. **Link Target:** **In The New Tab**. It leaves our site, so change its icon to the "external" arrow ↗ (Design → Button → Icon; search `external`), as in [phase-5.md, "Text link and button pair"](phase-5.md#text-link-and-button-pair).

📸🛑 **Check on the live page:** on desktop the button sits at the right, level with the middle of the text; on the phone (390px) it's full width under the line. If not, screenshot the column's Layout group and stop.

### 2g. Closing band
As in the recipe ([Closing band (so-cta-band)](phase-5.md#closing-band-so-cta-band)), below Instagram. Section **Admin Label** `Closing band`.

| Module in the band | Text | Link | Admin Label |
|---|---|---|---|
| Heading | `Be part of the next one` | | |
| Text | `Bring a team to the next Ohio State Invitational, or help run it as an Ohio State student.` | | |
| Button 1 (filled) | `Register your team` | Dynamic Content icon → **New - Registration Form**, **In The New Tab** | `Register (before D1)` |
| Button 2 | `Join the club` | the **Get Involved** page | |

### 2h. Save and check
**📸 Checkpoint 2:** desktop full page and phone, next to `about-impact.html`. Check:
- [ ] Four program rows, the photo on the left, right, left, right, the red frame always on the outer side; 112px between rows.
- [ ] Rows 2 and 3: two facts with a dark rule, then two red links side by side; in row 3, **Ohio Science Olympiad volunteers** has the ↗ arrow and opens in a new tab. Row 1: the button pair; hovering **Register a team** moves the fill.
- [ ] The dark band with drifting dots: **5** counts up; the other three show **[TBA]** in the same large white style, with the yellow notes (logged in only).
- [ ] Quotes (gray): three open columns with a dark rule on top and thin dividers, a large red quote mark above each quote, the attributions lined up at the bottom.
- [ ] Instagram (white): "INSTAGRAM", **Follow along on Instagram** and the gray line on the left, the outline **@osu.scioly** button on the right. Clicking it opens Instagram in a new tab.
- [ ] Phone: every photo above its text; the numbers 2 × 2; the quotes stacked with thin rules between; the **@osu.scioly** button full width.

**Typed season facts:** the **5** in "invitationals hosted" (6 after the 2027 Invitational).

---

## Step 3: Our Team (75 min)
**Where:** Pages list → hover **Our Team** → **Edit With Divi**. Prototype: `about-team.html`.

Build the prototype's defaults: the officers in two groups (**Core officers**, **Executive board**), round **portraits** with a card only on hover, and **gray** group titles. These three choices are still open under **? Undecided**.

### 3a. The page shell
Follow [Recipe: build a subtab page](phase-5.md#recipe-build-a-subtab-page) with:

| Recipe item | This page |
|---|---|
| Subtab bar | **New - Subtab bar: About** |
| Banner background image | variable **New - Banner: About** |
| Banner title | `Our Team` |
| Banner line | `Meet the officers and faculty advisors behind Science Olympiad at Ohio State.` |
| Closing band | yes, in 3f |

One content section, **Admin Label** `Team`, preset **New - Section**, with five rows: `Team - heading` · `Team - core officers` · `Team - executive board` · `Team - faculty advisors` · `Team - note`. Then the closing band.

**How a group works:** each group is its own row. Its one column has the class `so-tm-grid` and holds the group title (a Text module) and then one **Person** module per person. The CSS lines the people up 5 across on desktop, 3 on tablets and 2 on phones, centering the last line, so no group leaves a lonely card at the edge.

### 3b. The section and the heading
1. The recipe's empty content section: delete its `so-todo` note. Section preset **New - Section**, **Layout Style: Flex**, **Vertical Gap** `0px`. **Admin Label:** `Team`.
2. Its row: preset **New - Row** + class `so-section-head`. **Admin Label:** `Team - heading`. Column **Vertical Gap** `0px`, `Team - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Team eyebrow` | Text | **New - Eyebrow** | `Leadership` |
| `Team heading` | Heading | **New - H2** | `Meet the team` |
| `Placeholder - team` | Text | none | Text tab: `<p><span class="so-placeholder-note">Placeholder names, photos and departments</span></p>` |

### 3c. Core officers, and the preset "New - Officer"
1. Hover `Team - heading` → green **+** → single column. Preset **New - Row**. **Admin Label:** `Team - core officers`.
2. Its column: Attributes `class` / **Module** / `so-tm-grid so-tm-grid--core`. **Admin Label** `Core officers col`. Leave its Layout options alone.
3. **The group title:** a **Text** module, **no preset**, Attributes `class` / **Module** / `so-tm-group`, **Admin Label** `Group title - core`. Text tab: `<h3>Core officers</h3>`. (The CSS makes it a small gray bold caps label with a thin rule to its right.)
4. **The first card:** hover the title → round **+** → search `Person` → **Person**. Make the preset on it:

**Make the preset** (top bar on **Desktop** first):
1. Select the module (hover → ⚙). The panel's top must say **Person**.
2. Preset selector at the top of the panel → **Add New Preset**. Never click the ★ or the ⚙ next to "Default".
3. **Content → Preset Settings → Preset name:** `New - Officer`.
4. Set everything in the table below. "(Phone: …)": hover the setting's name → responsive icon → type it in the **Phone** row. "Hover:": the mouse-pointer icon → the **Hover** row.
5. **Save Preset**. Then fill in the module's content.

| Where | Setting | Value |
|---|---|---|
| Design → **Text** | Text Alignment | **Center** |
| Design → **Title Text** (the name) | Font / Weight | **New - Heading Font** / **Semi Bold** (600) |
| | Text Size | `21px` (Phone: `18px`) |
| | Text Color | **New - Ink** |
| | Line Height | `1.2em` |
| Design → **Position Text** (the role) | Font / Weight | **New - Body Font** / **Bold** (700) |
| | Text Size | `12.5px` (Tablet: `12px`, Phone: `11.5px`) |
| | Text Color | **New - Red** |
| | Letter Spacing | `0.1em` |
| | Line Height | `1.35em` |
| | Capitalization (or **TT**) | **Uppercase** |
| Design → **Body Text** (Major · Year) | Font / Weight | **New - Body Font** / **Regular** (400) |
| | Text Size | `15px` (Phone: `14px`) |
| | Text Color | **New - Muted** |
| | Line Height | `1.6em` |
| Content → **Background** | Background Color | normal: none (leave empty). **Hover:** **New - White** |
| Design → **Spacing** → Padding | Top / Right / Bottom / Left | `20px` / `12px` / `30px` / `12px` (Phone: `16px` / `8px` / `24px` / `8px`) |
| Design → **Border** | Rounded Corners | `8px` (all four). Border Width stays `0px` |
| Design → **Box Shadow** | normal | none. **Hover:** a shadow with Horizontal `0px`, Vertical `12px`, Blur `32px`, Spread `-12px`, Color `rgba(16,24,40,0.22)` |
| Design → **Transform** | Translate Y | normal `0px`. **Hover:** `-4px` |
| Advanced → **Transitions** | Transition Duration | `350ms` |
| | Transition Speed Curve | **Ease-Out** |
| Advanced → **Attributes** | `class` / **Module** / `so-officer` | |

At rest the card has no box: just the round portrait and the text. On hover a white card with a soft shadow lifts 4px around it, with more room below the text (30px) than above the photo (20px). The portrait, the red ring on hover and the role's two-line space come from the CSS.

We haven't opened a Person module on our site yet, so the group names (**Title Text**, **Position Text**, **Body Text**) may differ slightly. **If your screen differs: 📸🛑**

📸🛑 **The first time:** if the Box Shadow or Transform group has no **Hover** row, or the shadow can only be set by first picking a style, screenshot the group and stop.

5. **The card's content:**
   - **Name:** `Officer Name`. **Position:** `President`.
   - **Image:** leave empty. With no photo, the CSS shows a gray silhouette in the circle.
   - **Body:** `Major · Year` (one paragraph; the dot is a middle dot `·`).
   - Social links (if the module has them): leave all empty.
   - **Admin Label:** `Officer - President`.
6. **Save**, **Exit**, look at the live page. 📸🛑 **Screenshot the card, and its hover**, and send me its markup: on the live page press **Ctrl+U**, **Ctrl+F** `so-officer`, and copy about 15 lines from there into a new VS Code file `wp-notes/officer-card-source.html`. The CSS assumes Divi's usual Person markup; this confirms it before you make 15 more.
7. After my OK: hover the card → **⧉** three times. Change each copy's **Position** and **Admin Label**:

| Position | Admin Label |
|---|---|
| `Vice President` | `Officer - Vice President` |
| `Secretary` | `Officer - Secretary` |
| `Treasurer` | `Officer - Treasurer` |

### 3d. Executive board
1. Hover the `Team - core officers` row → in its green toolbar, **⧉** (duplicate the row). On the copy:
   - Row **Admin Label:** `Team - executive board`.
   - Column: change the class to just `so-tm-grid` (delete ` so-tm-grid--core`). **Admin Label** `Executive board col`.
   - Title Text: `<h3>Executive board</h3>`, **Admin Label** `Group title - executive`.
2. It has four cards. Duplicate one (⧉) until there are **nine**, then set each one's **Position** and **Admin Label**, in this order:

| # | Position | Admin Label | Extra |
|---|---|---|---|
| 1 | `Treasurer Liaison` | `Officer - Treasurer Liaison` | Attributes **+ Add Attribute** `class` / **Module** / `so-officer--stack` (it puts the two words on two lines, like the roles beside it) |
| 2 | `Event Supervisor Coordinator` | `Officer - Event Supervisor Coordinator` | |
| 3 | `Test Writer Coordinator` | `Officer - Test Writer Coordinator 1` | |
| 4 | `Test Writer Coordinator` | `Officer - Test Writer Coordinator 2` | |
| 5 | `Build Event Coordinator` | `Officer - Build Event Coordinator 1` | |
| 6 | `Build Event Coordinator` | `Officer - Build Event Coordinator 2` | |
| 7 | `Volunteer Coordinator` | `Officer - Volunteer Coordinator` | |
| 8 | `Outreach Coordinator` | `Officer - Outreach Coordinator 1` | |
| 9 | `Outreach Coordinator` | `Officer - Outreach Coordinator 2` | |

   Names stay `Officer Name`, the Body stays `Major · Year`. Reorder in **Layers** by dragging if needed.

### 3e. Faculty advisors and the note
1. Duplicate `Team - executive board` (⧉ on the row). On the copy:
   - Row **Admin Label:** `Team - faculty advisors`.
   - Column class: `so-tm-grid so-tm-grid--adv` (the role gets no two-line space). **Admin Label** `Faculty advisors col`.
   - Title: `<h3>Faculty advisors</h3>`, **Admin Label** `Group title - advisors`.
   - Delete the first **six** cards (Treasurer Liaison through Build Event Coordinator: hover a card → 🗑, checking each time that it's a Person module). The Volunteer Coordinator and the two Outreach Coordinator copies are left: three cards.
   - All three: **Position** `Faculty Advisor`, **Body** `Department name`. **Name** `Alan Chalker`, `Maria`, `Nick Maurer` (full names and departments to come). **Admin Labels** `Advisor 1`, `Advisor 2`, `Advisor 3`.
2. **Row 5:** hover the advisors row → green **+** → single column, preset **New - Row**, **Admin Label** `Team - note`; column `Team - note col`. One **Text** module, **no preset**, class `so-todo`, **Admin Label** `Officer note - team`, Design → Spacing → **Margin Top** `28px`. Text tab:
   ```html
   <strong>To supply each year:</strong> a square headshot for each officer (at least 600&nbsp;&times;&nbsp;600&nbsp;px, face centered; it is cropped to a circle), plus name, major and class year. For the three faculty advisors: full name, title and department, and a headshot if they want one. Anyone who prefers not to share a photo keeps the silhouette.
   ```

### 3f. Closing band
As in the recipe ([Closing band (so-cta-band)](phase-5.md#closing-band-so-cta-band)), below Team. Section **Admin Label** `Closing band`.

| Module in the band | Text | Link |
|---|---|---|
| Heading | `Want to help run the next invitational?` | |
| Text | `Members run events as Event Supervisors, or help throughout the year as General Members.` | |
| Button 1 (filled) | `Join the club` | the **Get Involved** page |
| Button 2 | `Contact us` | the **Contact** page |

### 3g. Save and check
**📸 Checkpoint 3:** desktop, tablet (DevTools, 820px) and phone (390px), next to `about-team.html`. Check:
- [ ] Three group titles: small gray bold caps, a thin rule running to the right.
- [ ] Desktop: Core officers 4 centered in one line; Executive board 5, then 4 centered; Faculty advisors 3 centered.
- [ ] Round gray silhouettes with a thin ring; no card box at rest. **Hover** a card: a white card with a shadow lifts 4px, and the ring turns red.
- [ ] Every name in a line sits at the same height. A one-line role (e.g. PRESIDENT) is centered in the two-line space; TREASURER LIAISON is on two lines.
- [ ] Tablet: 3 per line, Core officers 2 + 2. Phone: 2 per line, the last one centered.
- [ ] Page source (**Ctrl+U**, **Ctrl+F** `so-officer--stack`): the same `class="…"` also has `so-officer`. If not, 📸🛑.

**For future officers (goes into the handoff guide):**
- **New officer next year:** click the card → change **Name**, **Position**, **Body**. Photo: Content → **Image** → upload a square headshot (600 × 600 px or larger). No photo wanted: leave Image empty and the silhouette shows.
- **Add a person:** hover a card in the right group → ⧉ → edit the copy. **Remove one:** hover that card → 🗑 (it deletes only that card). **Reorder:** drag cards in **Layers**. The grid re-flows by itself; never add columns.
- **A new role with two short words** (like Treasurer Liaison) that should break onto two lines: add the class `so-officer--stack` to that card.

**Typed season facts:** the officer and advisor cards (each spring).

---

## Step 4: Get Involved (Join the Club) (90 min)
**Where:** Pages list → hover **Get Involved** → **Edit With Divi**. Prototype: `get-involved.html` (the defaults: club roles as **open columns**, "Take on more as you go" as **three cards with arrows**, time commitment as **facts in one row**, core officers as a **two-column list**).

### 4a. The page shell
Follow [Recipe: build a subtab page](phase-5.md#recipe-build-a-subtab-page) with these values:

| Recipe item | This page |
|---|---|
| Subtab bar | **New - Subtab bar: Get Involved** |
| Banner background image | variable **New - Banner: Get Involved** |
| Banner title (Heading) | `Join the Club` |
| Banner line (Text) | `For OSU students: run an event at a Science Olympiad tournament, help plan the Invitational, and grow into a leadership role.` |
| Closing band | yes, in 4h |

**The sections, top to bottom** (backgrounds alternate white, gray, white, gray, white, gray):

| # | Section (Admin Label) | Section preset | Attributes | Rows (Admin Labels) |
|---|---|---|---|---|
| 1 | `What our club does` | **New - Section** | | `Club - split` |
| 2 | `Club roles` | **New - Section Surface** | `id` `jn-roles` | `Roles - heading` · `Roles - columns` |
| 3 | `The year` | **New - Section** | | `Year - row` |
| 4 | `Time commitment` | **New - Section Surface** | `id` `jn-time` | `Time - heading` · `Time - facts` |
| 5 | `Growing in the club` | **New - Section** | | `Grow - heading` · `Grow - path` · `Grow - officer board` |
| 6 | `Ways to join` | **New - Section Surface** | `id` `jn-join` | `Join - heading` · `Join - steps` · `Join - note` |
| 7 | the closing band | from the Library (**New - CTA band**) | | |

The three `id`s are jump targets: the Get Involved FAQ links to `#jn-roles`, `#jn-time` and `#jn-join` (Step 7c). The CSS leaves room under the sticky bars when a link lands on them.

### 4b. What our club does
The recipe's empty content section (under the subtab bar) becomes this one. Delete its `so-todo` note first (hover it → 🗑).
1. Select the section (blue outline → ⚙). Its preset is **New - Section**. Check **Layout Style: Flex**. **Admin Label:** `What our club does`.
2. This section needs a two-column row. Hover its row → green toolbar → 🗑 (delete the row). Then click the green **+** (Add Row) that the empty section shows → **two equal columns**. **If your screen differs: 📸🛑**
3. The new row: preset **New - Row**, Attributes `class` / **Module** / `so-split`. **Admin Label:** `Club - split`. Don't set its Layout options: `04-home.css` makes the two columns (80px apart, centered, stacked on tablet and phone), as in [phase-5.md, Image + text (so-split)](phase-5.md#image--text-so-split). The **photo column is first**, so on tablets and phones the photo sits above the text.
4. **Left column** (the photo). **Admin Label:** `Club - photo col`. One **Image** module, **Admin Label** `Club photo`:
   - Content → **Image:** `osu-thompson-dome.jpg`. **Alternative Text** (if the module has its own field): `Inside Thompson Library on Ohio State's campus`.
   - Attributes `class` / **Module** / `so-framed` (the red offset frame and the crop come from `05-blocks.css`).
5. **Right column** (the text): **Vertical Gap** `0px`. **Admin Label:** `Club - text col`.

| Admin Label | Module | Preset | Content | Settings on this module |
|---|---|---|---|---|
| `Club eyebrow` | Text | **New - Eyebrow** | `Our club` | |
| `Club heading` | Heading | **New - H2** | `What our club does` | |
| `Club text` | Text | **New - Section Intro** | the two paragraphs below | |
| `Club list` | Text | **New - Body Text** | the bulleted list below | Attributes `class` / **Module** / `so-checklist` (the red round ticks) |

   **Club text** (Content → Text → **Text** tab, paste exactly):
   ```html
   <p>Science Olympiad at Ohio State is a student organization that hosts the Ohio State Invitational, a Science Olympiad tournament for high school teams, every January. Our members prepare the events, plan the tournament and run it on the day.</p>
   <p>Students from any major are welcome, and you don't need to have competed in Science Olympiad before. As a member, you can:</p>
   ```

   **Club list** (Text tab):
   ```html
   <ul>
   <li>Write and run an event at a high school tournament</li>
   <li>Help plan and run the Ohio State Invitational on campus</li>
   <li>Take on more responsibility, up to a seat on the officer board</li>
   <li>Meet OSU students across majors who share your interests</li>
   </ul>
   ```

### 4c. Club roles
1. Hover What our club does → blue **+** at its bottom → **Regular** → single column. Section preset **New - Section Surface**. **Vertical Gap** `0px`. **Admin Label:** `Club roles`.
2. The section's anchor: **Advanced → Attributes → + Add Attribute** → Attribute Name `id`, Target Element **Module**, Attribute Value `jn-roles`. 📸🛑 **This is the first `id` in this phase** (0d): screenshot the filled-in attribute before going on.
3. **Row 1**, the heading: preset **New - Row** + Attributes `class` / **Module** / `so-section-head` ([phase-5.md, Section heading](phase-5.md#section-heading-so-section-head)). **Admin Label:** `Roles - heading`. Column **Vertical Gap** `0px`, **Admin Label** `Roles - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Roles eyebrow` | Text | **New - Eyebrow** | `What members do` |
| `Roles heading` | Heading | **New - H2** | `Club roles` |
| `Roles intro` | Text | **New - Section Intro** | Text tab: `<p>Every club member falls into one of these roles for the Invitational. Both are equally important to run the tournament. <span class="so-placeholder-note">Placeholder: check both role descriptions and fix later</span></p>` |

4. **Row 2**, the roles: hover the heading row → green **+** → **two equal columns**. Preset **New - Row** + Attributes `class` / **Module** / `so-paths-cols so-paths-cols--2 so-jn-roles`. **Admin Label:** `Roles - columns`. Don't set the row's Layout options. It is [phase-5.md, Open columns (so-paths-cols)](phase-5.md#open-columns-so-paths-cols) with two columns: a dark rule on top and a thin divider between them, stacked on tablet and phone.
5. Each column: **Vertical Gap** `0px`; **Admin Labels** `Role 1 col` and `Role 2 col`. Three modules in each:

| Admin Label | Module | Preset | Settings on this module |
|---|---|---|---|
| `Role N when` | Text | **New - Kicker** | |
| `Role N title` | Heading | **New - H3** | Design → Heading Text → **Text Size** `24px` |
| `Role N text` | Text | **New - Body Text** | Design → Text → **Text Color** **New - Muted**. Two paragraphs (Text tab); the CSS sets the 14px between them |

| Column | When | Title | Text (Text tab of `Role N text`) |
|---|---|---|---|
| 1 | `Fall semester and tournament day` | `Event Supervisor` | `<p>Write the test for one event in the fall, then run that event at the Invitational: give the test or judge the builds, and score the results. Each event has one or two Event Supervisors, who do both parts together.</p>` then `<p>Our test writer coordinators review every draft for length and quality. Event Supervisors should know the event or its subject well.</p>` |
| 2 | `Through the year` | `General Member` | `<p>Help out throughout the year, wherever you're needed or wherever your interests lie, from planning the Invitational to running it on tournament day. It's a flexible, low-commitment way to be part of the club.</p>` then `<p>No experience is needed. We train every member before the tournament.</p>` |

   Each text is two lines in the Text tab: the first `<p>` line, then the second. Build column 1 completely. For column 2, copy its modules (hover a module → ⧉ → drag the copy into the next column), then change the text. Don't duplicate the column itself.

### 4d. The year
1. Hover Club roles → blue **+** → **Regular** → **1/3 + 2/3**. Section preset **New - Section**. **Admin Label:** `The year`.
2. Its row: preset **New - Row**. **Admin Label:** `Year - row`. Set it up as in [phase-5.md, Two columns (so-cols-2)](phase-5.md#two-columns-so-cols-2) with: structure **1/3 + 2/3**, **Horizontal Gap** `72px`, **Align Items** **Start**, **Layout Wrapping** **Wrap**, stacked gap (**Tablet** Vertical Gap) `36px`. Each column: Design → **Sizing** → **Width**, **Tablet** row `100%`.
3. **Left column** (the heading): **Vertical Gap** `0px`. **Admin Label:** `Year - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Year eyebrow` | Text | **New - Eyebrow** | `The year` |
| `Year heading` | Heading | **New - H2** | `What a year in the club looks like` |
| `Year intro` | Text | **New - Section Intro** | `We work throughout the year to make the Invitational happen, with most of the work in the fall, leading up to the tournament in January.` |

   **Make the heading stay in view (desktop only):** select the **column** (hover its edge → ⚙, or click it in **Layers**; the panel's breadcrumb says Column) → Advanced → **Scroll Effects**: **Sticky Position** **Stick to Top**; **Top Offset** `0px`; **Offset From Surrounding Sticky Elements** **On**; **Bottom Sticky Limit** **Row** (it stops at the end of the timeline). Then use the tablet and phone icons next to Sticky Position to set **Do Not Stick** there. These are the same settings as the Invitational FAQ's topic list ([phase-5.md, Step 13b](phase-5.md#13b-section-1-the-questions)). 📸🛑 If the column has no Scroll Effects group or no Sticky Position, screenshot its Advanced tab and stop. (Without it, the heading simply scrolls with the page.)
4. **Right column** (the timeline). **Admin Label:** `Year - timeline col`. One **Text** module, **no preset**, Attributes `class` / **Module** / `so-jn-timeline`, **Admin Label** `Year timeline`. Text tab, paste exactly (one line per item):
   ```html
   <ol>
   <li><span>August</span><span><strong>Involvement fair and first meeting</strong> Meet us at the involvement fair, then come to the first general body meeting to hear about the roles and choose yours.</span></li>
   <li><span>September</span><span><strong>Event Supervisors announced</strong> Event Supervisors are announced, and several meetings teach the foundations and guidelines for writing tests and preparing events.</span></li>
   <li><span>October to December</span><span><strong>Writing the tests</strong> Event Supervisors draft and finalize their tests, and prepare everything their events need for the competition.</span></li>
   <li><span>Early January</span><span><strong>Mock invitational</strong> We hold a mock invitational and finish the last remaining preparations.</span></li>
   <li><span>Late January</span><span><strong>The Ohio State Invitational</strong> The tournament is held on campus. Event Supervisors run their events, and General Members help run the day.</span></li>
   <li><span>Post-Invitational</span><span><strong>Wrap-up, outreach and elections</strong> We prepare and send materials to teams, host Cadaver Labs and other outreach events, and hold officer elections and interviews.</span></li>
   <li><span>April</span><span><strong>Ohio State Tournament</strong> Members volunteer at the state tournament, held on campus.</span></li>
   </ol>
   ```
   In each line: the first `<span>` is the time of year (red caps), then the `<strong>` title (serif) and its sentence (gray). The CSS draws the gray line down the left and a red circle at each item. To add or remove an item, add or delete one whole `<li>…</li>` line.

### 4e. Time commitment
1. Hover The year → blue **+** → **Regular** → single column. Section preset **New - Section Surface**. **Vertical Gap** `0px`. **Admin Label:** `Time commitment`. Attributes: `id` / **Module** / `jn-time`.
2. **Row 1**, the heading: preset **New - Row** + class `so-section-head`. **Admin Label:** `Time - heading`; column **Vertical Gap** `0px`, `Time - heading col`. Modules: Text **New - Eyebrow** `Time commitment` (`Time eyebrow`) → Heading **New - H2** `How much time you spend` (`Time heading`). No intro line.
3. **Row 2**, the facts: green **+** → single column, preset **New - Row**, **Admin Label** `Time - facts`. Its column: Attributes `class` / **Module** / `so-jn-facts`; **Admin Label** `Time - facts col`. Leave its Layout options alone (0g).
4. Three **Text** modules, **no preset**. Each one is two paragraphs (Text tab): the number, then what it counts.

| Admin Label | HTML |
|---|---|
| `Fact - meetings` | `<p>4–6</p>` then `<p>general body meetings per semester</p>` |
| `Fact - hours` | `<p>&lt;5</p>` then `<p>hours per week of work</p>` |
| `Fact - tournament day` | `<p>1</p>` then `<p>full Saturday in January for the Invitational (usually the fourth Saturday)</p>` |

   Copy the dash in `4–6` from here. Type `&lt;5` exactly as shown in the Text tab: the page shows it as **<5**. The CSS puts the three facts in one row (one under the other on tablets and phones), each with a red line on its left, the number in large serif and the words in gray.

### 4f. Growing in the club
1. Hover Time commitment → blue **+** → **Regular** → single column. Section preset **New - Section**. **Vertical Gap** `0px`. **Admin Label:** `Growing in the club`.
2. **Row 1**, the heading: preset **New - Row** + class `so-section-head`. **Admin Label:** `Grow - heading`; column **Vertical Gap** `0px`, `Grow - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Grow eyebrow` | Text | **New - Eyebrow** | `Growing in the club` |
| `Grow heading` | Heading | **New - H2** | `Take on more as you go` |
| `Grow intro` | Text | **New - Section Intro** | `Most members start as an Event Supervisor, and General Members can take on an event too. Once you know how the tournament runs, you can run for a core officer role or apply for the executive board.` |

3. **Row 2**, the three cards: green **+** → single column, preset **New - Row**, **Admin Label** `Grow - path`. Its column: Attributes `class` / **Module** / `so-jn-ladder`; **Admin Label** `Grow - path col`. Leave its Layout options alone (0g). The CSS puts the cards three across with a red **→** between each two; on tablets and phones they stack and the arrows point down.
4. **The first card:** a **Text** module, **no preset**, **Admin Label** `Path 1 - General Member`. Text tab:
   ```html
   <h3>General Member</h3>
   <p>Help throughout the year, wherever you're needed or wherever your interests lie.</p>
   ```
   Then these settings on the module (top bar on **Desktop** first):

| Where | Setting | Value |
|---|---|---|
| Content → **Background** | Background Color | **New - White** |
| Design → **Heading Text** → the **H3** tab | Text Size | `26px` (Phone: `23px`) |
| Design → **Text** | Text Size | `18px` (Phone: `17px`) |
| | Line Height | `1.55em` |
| | Text Color | **New - Muted** |
| Design → **Spacing** → Padding | Top / Right / Bottom / Left | `40px` / `36px` / `44px` / `36px` (Phone: `28px` / `24px` / `30px` / `24px`) |
| Design → **Border** | Border Width / Color, **All** sides | `1px` / **New - Line**, style Solid |
| | Border Width / Color, **Top** side only | `3px` / **New - Red** |
| | Rounded Corners | leave at `0px` (square corners) |

5. Hover the card → ⧉ twice. Change each copy's text, **Admin Label** and colors. Each card is a little stronger in color than the last:

| # | Admin Label | `<h3>` | `<p>` | Background Color | Border Color, **All** sides | Text colors |
|---|---|---|---|---|---|---|
| 2 | `Path 2 - Event Supervisor` | `Event Supervisor` | `Write and run one event, on your own or with a second Event Supervisor.` | **New - Red Tint** | `#ECBBC5` | as card 1 |
| 3 | `Path 3 - Officer` | `Officer` | `Run for one of the four core officer roles, or apply for the executive board.` | **New - Second** | **New - Second** | Heading Text → H3 → **Text Color** **New - White**; Text → **Text Color** `rgba(255,255,255,0.82)` (type it in the color field's text box) |

   Change only the **All** sides color: the top side stays `3px` **New - Red** on all three cards. Check that after each change.
6. **Row 3**, the officer board: hover `Grow - path` → green **+** → **1/3 + 2/3**. Preset **New - Row**. **Admin Label:** `Grow - officer board`. Then on the row:
   - [Two columns (so-cols-2)](phase-5.md#two-columns-so-cols-2) with: **Horizontal Gap** `56px`, **Align Items** **Start**, **Layout Wrapping** **Wrap**, stacked gap (**Tablet** Vertical Gap) `28px`. Each column: **Width**, **Tablet** row `100%`.
   - Design → **Spacing**: **Margin Top** `80px` (**Tablet** `64px`), **Padding Top** `40px`.
   - Design → **Border**: Border Width / Color on the **Top** side only `2px` / **New - Ink**, style Solid (the dark rule across the top).
7. **Left column** (**Vertical Gap** `0px`, **Admin Label** `Board - intro col`):

| Admin Label | Module | Preset | Content | Settings on this module |
|---|---|---|---|---|
| `Board heading` | Heading | **New - H3** | `The officer board` | Design → Heading Text → **Text Size** `24px` |
| `Board text` | Text | **New - Body Text** | `We have a variety of roles on our board, each covering distinct and essential tasks. Every year, the Core officers are chosen by election, and the new Core then interviews and selects the Executive Board.` | Design → Text → **Text Color** **New - Muted**. Design → Spacing → **Margin Bottom** `24px` |
| `Button - meet our officers` | Button | **New - Button Outline** | Button Text `Meet our officers`, link: the **Our Team** page | |

8. **Right column** (**Vertical Gap** `0px`, **Admin Label** `Board - roles col`), top to bottom:

| Admin Label | Module | Preset | Content | Settings on this module |
|---|---|---|---|---|
| `Board label - core` | Text | **New - Kicker** | `Core officers` | Design → Spacing → **Margin Bottom** `4px` |
| `Core officers` | Group (search `Group`) | none | four Text modules, below | Attributes `class` / **Module** / `so-jn-exec`. Design → Spacing → **Margin Bottom** `32px`. Leave its Layout options alone |
| `Board label - executive` | Text | **New - Kicker** | `Executive board` | Design → Spacing → **Margin Bottom** `4px` |
| `Executive board` | Group | none | six Text modules, below | the same as `Core officers` |
| `Placeholder - board` | Text | none | Text tab: `<p><span class="so-placeholder-note">Placeholder: check every role and description here (core and executive board) and fix later</span></p>` | |

   Inside each Group, one **Text** module per role, **no preset**, typed as two paragraphs (Enter between them): the role, then what it does. The CSS lays them out two across (one across on phones), the role in bold and the sentence in gray, with a thin rule under each. Build the first one, then duplicate it (⧉) and change the text.

   **Core officers:**

   | Admin Label | Paragraph 1 (role) | Paragraph 2 (what it does) |
   |---|---|---|
   | `Board role - President` | `President` | `Leads the club and oversees the planning of the Invitational.` |
   | `Board role - Vice President` | `Vice President` | `Works with the President to lead the board and the Invitational.` |
   | `Board role - Secretary` | `Secretary` | `Keeps the club's records, meeting notes and communications.` |
   | `Board role - Treasurer` | `Treasurer` | `Manages the club's budget, school payments and sponsorships.` |

   **Executive board:**

   | Admin Label | Paragraph 1 (role) | Paragraph 2 (what it does) |
   |---|---|---|
   | `Board role - Test Writer Coordinator` | `Test Writer Coordinator` | `Guides Event Supervisors through writing their tests and reviews every draft.` |
   | `Board role - Event Supervisor Coordinator` | `Event Supervisor Coordinator` | `Recruits and trains Event Supervisors before tournament day.` |
   | `Board role - Build Event Coordinator` | `Build Event Coordinator` | `Coordinates the build events, from rules review to tournament day.` |
   | `Board role - Volunteer Coordinator` | `Volunteer Coordinator` | `Recruits and schedules tournament-day volunteers.` |
   | `Board role - Outreach Coordinator` | `Outreach Coordinator` | `Plans STEM activities for K–12 students in Central Ohio.` |
   | `Board role - Treasurer Liaison` | `Treasurer Liaison` | `Works with the Treasurer on school invoices and payments.` |

   Quickest: build the `Core officers` Group completely, then duplicate it (⧉) for the Executive board, drag it below `Board label - executive`, and change its Admin Label and roles (duplicate a role module twice more for six).

### 4g. Ways to join
1. Hover Growing in the club → blue **+** → **Regular** → single column. Section preset **New - Section Surface**. **Vertical Gap** `0px`. **Admin Label:** `Ways to join`. Attributes: `id` / **Module** / `jn-join`.
2. **Row 1**, the heading: preset **New - Row** + class `so-section-head`. **Admin Label:** `Join - heading`; column **Vertical Gap** `0px`, `Join - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Join eyebrow` | Text | **New - Eyebrow** | `Ways to join` |
| `Join heading` | Heading | **New - H2** | `How to join` |
| `Join intro` | Text | **New - Section Intro** | `Members can join at the start of the semester. After the introductory meeting, you may apply to be an Event Supervisor.` |

3. **Row 2**, the steps: green **+** → single column, preset **New - Row**, **Admin Label** `Join - steps`. Its column: Attributes `class` / **Module** / `so-steps so-jn-steps` ([phase-5.md, Numbered steps (so-steps)](phase-5.md#numbered-steps-so-steps); the second class makes the link in step 1 dark, with a red underline). **Admin Label** `Join - steps col`. Leave its Layout options alone.
4. Three **Text** modules, **no preset**, each an `<h3>` line and a `<p>` line in the Text tab:

| Admin Label | `<h3>` | `<p>` |
|---|---|---|
| `Step 1 - Student Life` | `Find us on Student Life` | `You may find us in the Student Life directory at <a href="https://activities.osu.edu/involvement/student_organizations/find_a_student_org?i=6610" target="_blank" rel="noopener">the following link</a>.` |
| `Step 2 - involvement fair` | `Meet us at the involvement fair` | `Find our table at the fair to fill out an interest form and learn more about our first meeting.` |
| `Step 3 - first meeting` | `Come to our first meeting` | `We will cover all the duties of the club, the two roles for members, and the year ahead of us.` |

   The CSS numbers them 1–3 in red circles, centered, with a thin line between the circles.
5. **Row 3**, the note: green **+** → single column, preset **New - Row**, **Admin Label** `Join - note`; column `Join - note col`. One **Text** module, **no preset**, Attributes `class` / **Module** / `so-callout so-jn-flag`, **Admin Label** `Missed the start`.
   - Design → **Sizing**: **Max Width** `760px`, **Module Alignment** **Center**. Design → **Spacing** → **Margin Top** `48px`.
   - Text tab:
     ```html
     <p><strong>Missed the start of the semester?</strong> <a href="/osuscioly/new/contact/">Contact us</a>, and a member of our team will tell you when you can join.</p>
     ```
   It's the [Notice box (so-callout)](phase-5.md#notice-box-so-callout), white because the section is gray. The second class makes only the bold phrase dark; the rest of the sentence stays gray.

### 4h. Closing band
Add it as in the recipe ([phase-5.md, Closing band (so-cta-band)](phase-5.md#closing-band-so-cta-band)), below Ways to join. **Admin Label** of the section: `Closing band`.

| Module in the band | Text | Link |
|---|---|---|
| Heading | `Questions before you join?` | |
| Text | `Check out the FAQ for getting involved, or contact us, and a member of our team will help you out.` | |
| Button 1 (filled) | `Get Involved FAQ` | the **FAQ** page under Get Involved |
| Button 2 | `Contact us` | the **Contact** page |

### 4i. Save and check
**Save** → **Exit** → look at the real page (logged in), next to `get-involved.html`.

**📸 Checkpoint 4:** desktop full page, tablet (DevTools, 820px) and phone (390px). Check:
- [ ] What our club does (white): framed photo left, text right; four red ticks under the two paragraphs.
- [ ] Club roles (gray): two open columns under a dark rule, a thin divider between them; the yellow note after the intro (logged in only).
- [ ] The year (white): the heading left, the timeline right, with red circles on a gray line. Scroll down: the heading stays in view until the timeline ends.
- [ ] Time commitment (gray): three facts in one row, each with a red line on its left; **4–6**, **<5** and **1** in large serif.
- [ ] Take on more as you go (white): three cards (white, light red, charcoal) with a red top edge and square corners, a red → between each two.
- [ ] The officer board: a dark rule across the page; the text and **Meet our officers** on the left; on the right, **CORE OFFICERS** (4 roles) and **EXECUTIVE BOARD** (6 roles), two across, a thin rule under each; the yellow note last.
- [ ] Ways to join (gray): three centered steps numbered 1–3; "the following link" is dark with a red underline; the white note box centered below, with only "Missed the start of the semester?" bold and dark.
- [ ] Closing band: **Get Involved FAQ** filled; hovering **Contact us** moves the fill.
- [ ] Tablet: the year, the facts, the cards and the officer board are one column; the arrows between the cards point down. Phone: the role lists are one column too.
- [ ] Type the page's address with `#jn-roles` at the end, and again with `#jn-time` and `#jn-join`: each time the page lands on that section, with its eyebrow visible below the sticky bars. (This is the check from 0d.)
- [ ] The subtab bar shows **Join the Club** in red, underlined.

**Typed season facts:** none. The time figures (4–6 meetings, under 5 hours a week, one Saturday) and the role descriptions are general; officers check them together with the Get Involved FAQ, which repeats the time figures.

---

## Step 5: Volunteer (90 min)
**Where:** Pages list → hover **Volunteer** → **Edit With Divi**. Prototype: `get-involved-volunteer.html` (the defaults: the opening as **text with When and Where on the side**, the shifts as **a labelled line above the roles**, and a **dark** line above the perks and above the shifts).

### 5a. The page shell
Follow [Recipe: build a subtab page](phase-5.md#recipe-build-a-subtab-page) with:

| Recipe item | This page |
|---|---|
| Subtab bar | **New - Subtab bar: Get Involved** |
| Banner background image | variable **New - Banner: Get Involved** |
| Banner title | `Volunteer` |
| Banner line | `Volunteer at the Ohio State Invitational, or at the other Science Olympiad tournaments held on campus.` |
| Closing band | yes, in 5g |

**The sections, top to bottom** (white, gray, white, gray, white):

| # | Section (Admin Label) | Section preset | Attributes | Rows (Admin Labels) |
|---|---|---|---|---|
| 1 | `Volunteer at the Invitational` | **New - Section** | | `Opening - row` |
| 2 | `What to expect` | **New - Section Surface** | | `Expect - heading` · `Expect - day` · `Expect - perks` |
| 3 | `Volunteer roles` | **New - Section** | `id` `vo-roles` | `Roles - heading` · `Roles - shifts` · `Roles - columns` · `Roles - questions` |
| 4 | `How to sign up` | **New - Section Surface** | | `Sign up - heading` · `Sign up - steps` · `Sign up - button` |
| 5 | `Other opportunities` | **New - Section** | | `Other - heading` · `Other - cards` |
| 6 | the closing band | from the Library (**New - CTA band**) | | |

The Get Involved FAQ links to `#vo-roles` (Step 7d).

### 5b. Volunteer at the Invitational (the opening)
The recipe's empty content section becomes this one. Delete its `so-todo` note.
1. Section: preset **New - Section**, **Layout Style: Flex**. **Admin Label:** `Volunteer at the Invitational`.
2. Replace its row with a two-column one, as in 4b: hover the row → green toolbar → 🗑, then the section's green **+** (Add Row) → **3/5 + 2/5**.
3. The new row: preset **New - Row**. **Admin Label:** `Opening - row`. [Two columns (so-cols-2)](phase-5.md#two-columns-so-cols-2) with: structure **3/5 + 2/5**, **Horizontal Gap** `72px`, **Align Items** **Center**, **Layout Wrapping** **Wrap**, stacked gap (**Tablet** Vertical Gap) `44px`. Each column: **Width**, **Tablet** row `100%`.
4. **Left column** (**Vertical Gap** `0px`, **Admin Label** `Opening - text col`):

| Admin Label | Module | Preset | Content | Settings on this module |
|---|---|---|---|---|
| `Opening eyebrow` | Text | **New - Eyebrow** | `Volunteer at the Invitational` | |
| `Opening heading` | Heading | **New - H2** | `Help run the Ohio State Invitational` | |
| `Opening lead` | Text | **New - Lead** | `Each year we host a Science Olympiad tournament for high school (Division C) teams on Ohio State's campus. It requires months of preparation and a large team of volunteers to make the day work.` | Design → Spacing → **Margin Bottom** `18px` |
| `Opening more` | Text | **New - Body Text** | Text tab: `<p><strong>Most roles need no Science Olympiad experience.</strong> Volunteers are mostly OSU students from any major, and alumni and community members are welcome too.</p>` | Design → Text → **Text Color** **New - Muted**. Design → Sizing → **Max Width** `640px`. Design → Spacing → **Margin Bottom** `30px`. Attributes `class` / **Module** / `so-vo-more` (keeps the bold sentence dark) |
| `Opening buttons` | Group (search `Group`) | none | two Buttons, below | Attributes `class` / **Module** / `so-btn-duo so-btn-duo--light`. No Layout options on this Group |

   **Inside the Group**, two **Button** modules, both preset **New - Button Outline** (the first is the filled one; hovering the second hands the fill over, as in [Text link and button pair](phase-5.md#text-link-and-button-pair)):

   | Admin Label | Button Text | Link URL | Link Target |
   |---|---|---|---|
   | `Button - sign up (opening)` | `Sign up to volunteer` | Dynamic Content icon → **New - Volunteer Form** | **In The New Tab** |
   | `Button - about the Invitational` | `About the Invitational` | the **Invitational** page | same tab |

5. **Right column** (**Admin Label** `Opening - facts col`): Attributes `class` / **Module** / `so-key-dates so-vo-facts`. Leave its Layout options alone. These are the [Key dates with red bars (so-key-dates)](phase-5.md#key-dates-with-red-bars-so-key-dates), one under the other with slightly larger values (the second class). Two **Text** modules, **no preset**; in each, type in the **Visual** tab, Enter between the lines:

   | Admin Label | Line 1 (label) | Line 2 (value) |
   |---|---|---|
   | `Fact - when` | `When` | the variable **New - Invitational Date** (click on line 2 → Dynamic Content icon → pick it) |
   | `Fact - where` | `Where` | `Ohio State's Columbus campus` |

### 5c. What to expect
1. Hover the opening → blue **+** → **Regular** → single column. Section preset **New - Section Surface**. **Vertical Gap** `0px`. **Admin Label:** `What to expect`.
2. **Row 1**, the heading: preset **New - Row** + Attributes `class` / **Module** / `so-section-head so-vo-expect-head` (the second class lets the intro run a little wider, 760px). **Admin Label:** `Expect - heading`; column **Vertical Gap** `0px`, `Expect - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Expect eyebrow` | Text | **New - Eyebrow** | `What to expect` |
| `Expect heading` | Heading | **New - H2** | `Your day as a volunteer` |
| `Expect intro` | Text | **New - Section Intro** | Text tab: `<p>Before the tournament, we'll email you your role and when to arrive, and you'll attend a short training. On the day, a member of our team is always nearby if questions come up. <span class="so-placeholder-note">Placeholder: confirm training and shifts</span></p>` |

3. **Row 2**, the day: hover the heading row → green **+** → **2/5 + 3/5**. Preset **New - Row**. **Admin Label:** `Expect - day`. [Two columns (so-cols-2)](phase-5.md#two-columns-so-cols-2) with: **Horizontal Gap** `72px`, **Align Items** **Center**, **Layout Wrapping** **Wrap**, stacked gap (**Tablet** Vertical Gap) `40px`. Each column: **Width**, **Tablet** row `100%`.
   - **Left column** (**Admin Label** `Expect - photo col`): one **Image** module, **Admin Label** `Expect photo`. Content → **Image:** `osu-university-hall.jpg`; **Alternative Text** `University Hall on Ohio State's campus`. Attributes `class` / **Module** / `so-framed so-vo-photo` (the red frame; the second class crops it taller, 4:5, and on tablets and phones 4:3 and at most 520px wide).
   - **Right column** (**Admin Label** `Expect - timeline col`): one **Text** module, **no preset**, Attributes `class` / **Module** / `so-vo-timeline`, **Admin Label** `Day timeline`. Text tab, paste exactly:
     ```html
     <ol>
     <li><span>Early morning</span><span><strong>Check in</strong> Check in with our team at the Help Desk, pick up your role details, and head to your room or station.</span></li>
     <li><span>Morning</span><span><strong>The first events</strong> Teams compete in the morning sessions. You'll help run your event room, or keep the building moving.</span></li>
     <li><span>Midday</span><span><strong>Lunch</strong> Lunch is provided for every volunteer.</span></li>
     <li><span>Afternoon</span><span><strong>The afternoon events</strong> The afternoon sessions run, and tests are graded and scored.</span></li>
     <li><span>Late afternoon</span><span><strong>Awards and wrap-up</strong> Teams gather for the awards ceremony, and we pack up the event rooms.</span></li>
     </ol>
     ```
     It's the same timeline as Join the Club's year (4d), with gray-filled circles on this gray band. The times of day stay general (no clock times), so the text needs no yearly edits.
4. **Row 3**, the perks: green **+** → single column, preset **New - Row**, **Admin Label** `Expect - perks`; column `Expect - perks col`. On the **row**:
   - Design → **Spacing**: **Margin Top** `64px` (**Tablet** `48px`), **Padding Top** `32px`.
   - Design → **Border**: Border Width / Color on the **Top** side only `2px` / **New - Ink**, style Solid (the dark line across).

   One **Text** module, **no preset**, Attributes `class` / **Module** / `so-vo-perks`, **Admin Label** `Perks`. Text tab:
   ```html
   <p>Every volunteer gets</p>
   <ul>
   <li>Free food and snacks</li>
   <li>Verified volunteer hours</li>
   <li>Free swag</li>
   </ul>
   ```
   The CSS centers it: the label in small gray caps, the perks larger below, split by red dots. Keep "Free swag" general; don't list the items.

### 5d. Volunteer roles
1. Hover What to expect → blue **+** → **Regular** → single column. Section preset **New - Section**. **Vertical Gap** `0px`. **Admin Label:** `Volunteer roles`. Attributes: `id` / **Module** / `vo-roles`.
2. **Row 1**, the heading: preset **New - Row** + class `so-section-head`. **Admin Label:** `Roles - heading`; column **Vertical Gap** `0px`, `Roles - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Roles eyebrow` | Text | **New - Eyebrow** | `Volunteer roles` |
| `Roles heading` | Heading | **New - H2** | `Find a role that fits` |
| `Roles intro` | Text | **New - Section Intro** | `Each event is run by one or two Event Supervisors from our club. Volunteers work alongside them and keep the rest of the tournament moving.` |

3. **Row 2**, the shifts: green **+** → single column, preset **New - Row**, **Admin Label** `Roles - shifts`; column `Roles - shifts col`. On the **row**:
   - Design → **Spacing**: **Padding Top** `22px`, **Margin Bottom** `32px`.
   - Design → **Border**: Border Width / Color on the **Top** side only `2px` / **New - Ink**, style Solid.

   One **Text** module, **no preset**, Attributes `class` / **Module** / `so-vo-shifts`, **Admin Label** `Shifts`. Text tab:
   ```html
   <p>Shifts</p>
   <ul>
   <li>Full day</li>
   <li>Morning</li>
   <li>Afternoon</li>
   </ul>
   ```
   The CSS puts the label on the left and the three shifts on the right, split by red dots (the label goes above them on tablets and phones).
4. **Row 3**, the roles: green **+** → **three equal columns**. Preset **New - Row** + Attributes `class` / **Module** / `so-paths-cols so-vo-roles`. **Admin Label:** `Roles - columns`. Don't set the row's Layout options. It is [Open columns (so-paths-cols)](phase-5.md#open-columns-so-paths-cols) (the dark rule on top); the second class makes the lines between the roles dark and adds room below them.
5. Each column: **Vertical Gap** `0px`; **Admin Labels** `Role 1 col`, `Role 2 col`, `Role 3 col`:

| Admin Label | Module | Preset | Settings on this module |
|---|---|---|---|
| `Role N title` | Heading | **New - H3** | Design → Heading Text → **Text Size** `24px` |
| `Role N text` | Text | **New - Body Text** | Design → Text → **Text Color** **New - Muted** |

| Column | Title | Text |
|---|---|---|
| 1 | `Proctor` | `Helps the Event Supervisor run an event room: hands out and collects tests, keeps time, and watches the room during each session.` |
| 2 | `Grader` | `Scores tests with the Event Supervisor after each session and double-checks the results. A good fit if you know a subject well.` |
| 3 | `Runner / general volunteer` | `Keeps the day moving outside the event rooms:` (this one also gets Design → Spacing → **Margin Bottom** `18px`) |

   Column 3 has one more module under its text: a **Text** module, **no preset**, Attributes `class` / **Module** / `so-vo-tasks`, **Admin Label** `Role 3 tasks`. Text tab:
   ```html
   <ul>
   <li><strong>Check-in</strong> and the Help Desk</li>
   <li><strong>Set-up and break-down</strong> of event rooms</li>
   <li><strong>Running</strong> score sheets and supplies, and directing teams</li>
   </ul>
   ```
   (Red dots, smaller gray text, the bold words dark.) Build column 1, then copy its two modules into columns 2 and 3 (⧉, then drag), as in 4c.
6. **Row 4**, the two questions: green **+** → **two equal columns**. Preset **New - Row** + Attributes `class` / **Module** / `so-paths-cols so-paths-cols--2 so-vo-asks`. **Admin Label:** `Roles - questions`. Don't set its Layout options. Its dark top rule is the line under the roles; the third class adds the dark line under the questions and the dark line between them.
7. Each column: **Vertical Gap** `0px`; **Admin Labels** `Question 1 col`, `Question 2 col`:

| Admin Label | Module | Preset | Settings on this module |
|---|---|---|---|
| `Question N title` | Heading | **New - H3** | Design → Heading Text → **Text Size** `19px` |
| `Question N text` | Text | **New - Body Text** | Design → Text → **Text Color** **New - Muted** |

| Column | Title | Text |
|---|---|---|
| 1 | `Not sure which role?` | `Let us know on the sign-up form, and we'll place you where you're needed.` |
| 2 | `Want a certain event?` | `Ask for it on the sign-up form, whether the event interests you or a friend is helping run it.` |

### 5e. How to sign up
1. Hover Volunteer roles → blue **+** → **Regular** → single column. Section preset **New - Section Surface**. **Vertical Gap** `0px`. **Admin Label:** `How to sign up`.
2. **Row 1**, the heading: preset **New - Row** + class `so-section-head`. **Admin Label:** `Sign up - heading`; column **Vertical Gap** `0px`, `Sign up - heading col`. Modules: Text **New - Eyebrow** `How to sign up` (`Sign up eyebrow`) → Heading **New - H2** `Three steps to tournament day` (`Sign up heading`). No intro line.
3. **Row 2**, the steps: green **+** → single column, preset **New - Row**, **Admin Label** `Sign up - steps`. Its column: Attributes `class` / **Module** / `so-steps`; **Admin Label** `Sign up - steps col`. Leave its Layout options alone. Three **Text** modules, **no preset** ([Numbered steps (so-steps)](phase-5.md#numbered-steps-so-steps)):

| Admin Label | `<h3>` | `<p>` |
|---|---|---|
| `Step 1 - form` | `Fill out the form` | `Choose the full day or a shift, and tell us which roles or events you'd prefer.` |
| `Step 2 - assignment` | `Get your assignment` | `We email your role and report time before the tournament.` |
| `Step 3 - training` | `Attend training` | `A short session covers your role and the day's schedule. <span class="so-placeholder-note">Placeholder</span>` |

4. **Row 3**, the button: green **+** → single column, preset **New - Row**, **Admin Label** `Sign up - button`; column `Sign up - button col`. Row → Design → Spacing → **Margin Top** `48px` (**Phone** `36px`).
   - In the column, a **Group** module, **Admin Label** `Sign up`, Attributes `class` / **Module** / `so-btn-row` ([Button row (so-btn-row)](phase-5.md#button-row-so-btn-row); on phones the button goes full width). Group → Design → **Layout**: Layout Style **Flex**, **Layout Direction** **Row**, **Layout Wrapping** **Wrap**, **Justify Content** **Center**, **Align Items** **Center**, **Horizontal Gap** `14px`, **Vertical Gap** `6px`. If the Group has no **Justify Content**: 📸🛑.
   - Inside the Group:

   | Admin Label | Module | Preset | Content |
   |---|---|---|---|
   | `Button - sign up (steps)` | Button | **New - Button Red** | Button Text `Sign up to volunteer`; Link URL: Dynamic Content icon → **New - Volunteer Form**; Link Target **In The New Tab** |
   | `Placeholder - form link` | Text | none | Text tab: `<p><span class="so-placeholder-note">Placeholder form link</span></p>` |

### 5f. Other volunteer opportunities
1. Hover How to sign up → blue **+** → **Regular** → single column. Section preset **New - Section**. **Vertical Gap** `0px`. **Admin Label:** `Other opportunities`.
2. **Row 1**, the heading: preset **New - Row** + class `so-section-head`. **Admin Label:** `Other - heading`; column **Vertical Gap** `0px`, `Other - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Other eyebrow` | Text | **New - Eyebrow** | `Beyond the Invitational` |
| `Other heading` | Heading | **New - H2** | `Other volunteer opportunities` |
| `Other intro` | Text | **New - Section Intro** | `Ohio State also hosts this season's state and national tournaments. Each is run by its own organizers, who recruit and sign up volunteers directly.` |

3. **Row 2**, the cards: green **+** → single column, preset **New - Row**, **Admin Label** `Other - cards`. Its column: Attributes `class` / **Module** / `so-cards so-cards--2 so-vo-other`; **Admin Label** `Other - cards col`. Leave its Layout options alone. ([Cards (so-cards, so-card)](phase-5.md#cards-so-cards-so-card), two across, at most 980px wide; one across on phones.)
4. Two **Blurb** modules, preset **New - Card**, **no icon** (Use Icon stays **Off**). Settings on each Blurb:
   - Attributes `class` / **Module** / `so-text-link so-text-link--ext` (the link at the bottom gets the arrow out of a box ↗: it opens another website in a new tab).
   - Design → **Border**: on the **Top** side only, change the Border Color to **New - Second** (the width stays `3px`).
   - Design → **Spacing** → Padding: `26px` / `28px` / `24px` / `28px` (top / right / bottom / left).
   - **Body**: three paragraphs, the date, the sentence, the link. The CSS shows the date in dark serif under the title.

| Admin Label | Title | Body (Text tab) |
|---|---|---|
| `Card - State Tournament` | `Ohio State Tournament` | `<p>[New - State Tournament Date]</p>` then `<p>The state championship for Ohio's middle and high school teams, held at Ohio State.</p>` then `<p><a href="https://ohso.osu.edu/participate/volunteer" target="_blank" rel="noopener">State tournament volunteer page</a></p>` |
| `Card - National Tournament` | `National Tournament` | `<p>May 14–15, 2027</p>` then `<p>The National Science Olympiad Tournament, hosted at Ohio State.</p>` then `<p><a href="https://www.soinc.org/participants/volunteers" target="_blank" rel="noopener">Science Olympiad volunteer page</a></p>` |

   Each body is three lines in the Text tab, one per `<p>`. Copy the dash in `May 14–15` from here.
   - **The State date is the variable New - State Tournament Date** (0b). Paste the State card's three lines in the Text tab, then switch to the **Visual** tab: select `[New - State Tournament Date]` on the first line, delete it, and with the cursor on that empty line click the Body's **Dynamic Content** icon → **New - State Tournament Date** (0f). The line shows the variable as a small chip. 🛑 If the Body has no Dynamic Content icon, type `April 17, 2027` on that line instead, 📸 the Body field, and tell me.
   - The National date stays typed: that tournament is at Ohio State in the 2027 season only.

### 5g. Closing band
As in the recipe ([Closing band (so-cta-band)](phase-5.md#closing-band-so-cta-band)), below Other opportunities. Section **Admin Label** `Closing band`.

| Module in the band | Text | Link |
|---|---|---|
| Heading | `Questions about volunteering?` | |
| Text | `Contact us, and a member of our team will help you out.` | |
| Button 1 (filled) | `Contact us` | the **Contact** page |

**Only one button:** delete **Button 2** (hover it → 🗑). Keep the column's class: the single button stays white-filled with its arrow.

### 5h. Save and check
**Save** → **Exit** → look at the real page (logged in), next to `get-involved-volunteer.html`.

**📸 Checkpoint 5:** desktop full page, tablet (DevTools, 820px) and phone (390px). Check:
- [ ] Opening (white): the text on the left; **WHEN** and **WHERE** on the right, one under the other, each with a red line on its left; the date reads **Saturday, January 23, 2027** (from the variable). **Sign up to volunteer** is filled; hovering **About the Invitational** moves the fill.
- [ ] "Most roles need no Science Olympiad experience." is dark and semi-bold; the rest of that paragraph is gray.
- [ ] What to expect (gray): the yellow note after the intro (logged in only); a tall framed photo on the left; the day's five steps on the right, with red circles filled gray. Then a dark line across, and below it, centered, **EVERY VOLUNTEER GETS** and the three perks in larger serif, split by red dots.
- [ ] Volunteer roles (white): a dark line, **SHIFTS** on the left and Full day · Morning · Afternoon on the right; another dark line; three roles with dark dividers between them; a dark line; the two questions with a dark divider; a dark line under them.
- [ ] How to sign up (gray): three centered steps; the red **Sign up to volunteer** button centered below, with its yellow note.
- [ ] Other volunteer opportunities (white): two cards, not full width, with a charcoal top edge; the date dark under the title (the State card's reads **April 17, 2027**, from the variable); each link with the ↗ arrow, opening in a new tab.
- [ ] Closing band: one white-filled **Contact us** button.
- [ ] Tablet: the When and Where facts go under the text; the photo sits above the timeline (wider crop); the shifts label goes above the shifts; the roles and the questions stack, with dark lines between them.
- [ ] Phone: the buttons are full width.
- [ ] The page's address with `#vo-roles` at the end lands on Volunteer roles, with its eyebrow visible below the sticky bars.
- [ ] The subtab bar shows **Volunteer** in red, underlined.

**Typed season facts:** the National Tournament date on its card (`May 14–15, 2027`). That tournament is at Ohio State in the 2027 season only: after it, delete that card and change the intro's "this season's state and national tournaments". The variables: When is **New - Invitational Date**, the State card's date is **New - State Tournament Date**, and the sign-up buttons use **New - Volunteer Form**.

---

## Step 6: Sponsor Us (60 min)
**Where:** Pages list → hover **Sponsor Us** → **Edit With Divi**. Prototype: `get-involved-sponsor.html` (the default version: opening **Centered**, levels as **Open columns**, order **Why sponsor → Where funds go → Sponsorship levels**).

### 6a. The page shell
Follow [Recipe: build a subtab page](phase-5.md#recipe-build-a-subtab-page) with these values:

| Recipe item | This page |
|---|---|
| Subtab bar | **New - Subtab bar: Get Involved** |
| Banner background image | variable **New - Banner: Get Involved** |
| Banner title (Heading) | `Sponsor Us` |
| Banner line (Text) | `Help us keep the Ohio State Invitational well supplied and affordable for high school teams.` |
| Closing band | yes, in 6g |

**The sections, top to bottom** (backgrounds alternate white, gray, white, gray, white):

| # | Section (Admin Label) | Section preset | Rows (Admin Labels) |
|---|---|---|---|
| 1 | `Opening` | **New - Section** | `Opening - text` |
| 2 | `Why sponsor` | **New - Section Surface** | `Why - heading` · `Why - reasons` |
| 3 | `Where funds go` | **New - Section** | `Funds - row` |
| 4 | `Sponsorship levels` | **New - Section Surface** | `Levels - heading` · `Levels - columns` |
| 5 | `Join us` | **New - Section** | `Join - heading` · `Join - sponsors` · `Join - button` · `Join - note` |
| 6 | the closing band | from the Library (**New - CTA band**) | |

**Sections 3 and 4 may swap.** The VP is still deciding whether Sponsorship levels comes before Where funds go (the prototype's **? Undecided** panel, "Section order"). Build this order. If they swap later: drag one section above the other in **Layers**, then give the one that is now third the preset **New - Section** and the one that is now fourth **New - Section Surface**, so white and gray still alternate.

### 6b. Opening
The recipe's empty content section (under the subtab bar) becomes the Opening. Delete its `so-todo` note first (hover it → 🗑).
1. Select the section (blue outline → ⚙). Its preset is **New - Section**. Check **Layout Style: Flex**, **Vertical Gap** `0px`. **Admin Label:** `Opening`.
2. Select its row → preset **New - Row**. **Admin Label:** `Opening - text`. Don't set its Layout options.
3. Select its column: **Vertical Gap** `0px`. **Advanced → Attributes:** `class` / **Module** / `so-intro-center`. **Admin Label:** `Opening - text col`. Don't set its other Layout options. This is [phase-5.md, Centered opening (so-intro-center)](phase-5.md#centered-opening-so-intro-center): `05-blocks.css` keeps the column 820px wide and centers every line, the eyebrow's red line and the button pair.
4. Five modules, top to bottom:

| Admin Label | Module | Preset | Content | Settings on this module |
|---|---|---|---|---|
| `Opening eyebrow` | Text | **New - Eyebrow** | `Sponsor the Invitational` | |
| `Opening heading` | Heading | **New - H2** | `Support Science Olympiad at Ohio State` | Design → Spacing → **Margin Bottom** `18px` |
| `Opening lead` | Text | **New - Lead** | `Science Olympiad at Ohio State is a student organization that hosts the Ohio State Invitational, a Science Olympiad tournament for high school teams, each January. Teams and their coaches come from schools across Ohio for a full day of competition on campus.` | Design → Spacing → **Margin Bottom** `16px` |
| `Opening more` | Text | **New - Body Text** | `Sponsorship keeps the tournament well supplied and affordable for the schools that attend.` | Design → Text → **Text Color** **New - Muted**. Attributes `class` / **Module** / `so-intro-center__more` (the 640px width) |
| `Opening buttons` | Group (search `Group`) | none | the two Buttons below | Attributes `class` / **Module** / `so-btn-duo so-btn-duo--light so-intro-center__actions` (centered, 36px below the text, 28px apart). Leave its Layout and Spacing options alone. |

   🛑 As the recipe says: on the real page, if a line still sits on the left, set that one module's **Design → Text → Text Alignment** to **Center** (on the Heading module: **Design → Heading Text**), and tell me which module it was.

   Inside the Group, two **Button** modules, both preset **New - Button Outline** (the first is the filled one; hovering the second hands the fill over):

   | Admin Label | Button Text | Link URL | Link Target |
   |---|---|---|---|
   | `Button - get in touch` | `Get in touch` | type `/osuscioly/new/contact/#form` (the `#form` ending jumps to the contact form, which the page picker can't add) | same tab |
   | `Button - about the Invitational` | `About the Invitational` | the **Invitational** page | same tab |

### 6c. Why sponsor
1. Hover Opening → blue **+** at its bottom → **Regular** → single column. Section preset **New - Section Surface**. **Vertical Gap** `0px`. **Admin Label:** `Why sponsor`.
2. **Row 1**, the heading: preset **New - Row** + Attributes `class` / **Module** / `so-section-head` ([phase-5.md, Section heading](phase-5.md#section-heading-so-section-head)). **Admin Label:** `Why - heading`. Column **Vertical Gap** `0px`, **Admin Label** `Why - heading col`. Modules: Text **New - Eyebrow** `Why sponsor` (`Why eyebrow`) → Heading **New - H2** `Why sponsor the Invitational` (`Why heading`). No intro line.
3. **Row 2**, the reasons: hover the heading row → green **+** → single column. Preset **New - Row**. **Admin Label:** `Why - reasons`.
4. Its column: Attributes `class` / **Module** / `so-sp-reasons`. **Admin Label:** `Why - reasons col`. Leave its Layout options alone (0g).
5. Three **Text** modules, **no preset**. Content → Text → **Text** tab, paste each one's HTML:

| Admin Label | HTML |
|---|---|
| `Reason 1 - reach students` | `<h3>Reach Ohio's STEM students</h3>` `<p>High school teams bring students, coaches and parents from schools across Ohio to campus for a full day of competition.</p>` |
| `Reason 2 - hands-on science` | `<h3>Support hands-on science</h3>` `<p>Your support goes straight into the tournament, from the materials for each event to the awards for the top teams.</p>` |
| `Reason 3 - commitment` | `<h3>Show your commitment to science education</h3>` `<p>Sponsors are recognized on our website and, at higher levels, at the awards ceremony and on a banner at the tournament.</p>` |

   Each HTML is two lines: the `<h3>` line, then the `<p>` line. Build the first module, then duplicate it (⧉) twice and replace the HTML. The CSS draws a large red **01**, **02**, **03** above each reason in module order, with a dark rule under the number (3 across, 48px apart; one under the other on tablets and phones). Moving a module in Layers renumbers them.

### 6d. Where funds go
1. Hover Why sponsor → blue **+** → **Regular** → the **2/5 + 3/5** structure (hover the shapes in the picker). Section preset **New - Section**. **Vertical Gap** `0px`. **Admin Label:** `Where funds go`.
2. Its row is a [Two columns](phase-5.md#two-columns-so-cols-2) row, the same as Event Day's What to bring ([phase-5.md, 11c](phase-5.md#11c-section-2-what-to-bring)): preset **New - Row**, **2/5 + 3/5**, **Horizontal Gap** `64px`, **Align Items** **Start**, stacked gap `28px`, each column **Width** `100%` on **Tablet**. **Admin Label:** `Funds - row`.
3. **Left column** (the heading): **Vertical Gap** `0px`. **Admin Label:** `Funds - heading`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Funds eyebrow` | Text | **New - Eyebrow** | `Where funds go` |
| `Funds heading` | Heading | **New - H2** | `What your support makes possible` |
| `Funds intro` | Text | **New - Section Intro** | `We are a student organization with no paid staff, so sponsorship goes to putting on the Ohio State Invitational.` |

4. **Right column** (the list): **Admin Label** `Funds - list`. One **Text** module, **no preset**, Attributes `class` / **Module** / `so-ed-list`, **Admin Label** `Funds list`. It's Event Day's ruled list (a 2px dark rule on top, the first line in bold, thin rules between the items, red dots); its CSS is already in `05-pages-invitational.css`. Text tab:
   ```html
   <p>Your support pays for:</p>
   <ul>
   <li>Materials and supplies for each event</li>
   <li>Rooms and event spaces on campus</li>
   <li>Printing the tests and tournament materials</li>
   <li>Medals and awards for the top teams</li>
   <li>Food on tournament day</li>
   <li>Swag for our organizers</li>
   </ul>
   ```
   The list stays general on purpose (no amounts or percentages), so it needs no yearly edits.

### 6e. Sponsorship levels
1. Hover Where funds go → blue **+** → **Regular** → single column. Section preset **New - Section Surface**. **Vertical Gap** `0px`. **Admin Label:** `Sponsorship levels`.
2. **Row 1**, the heading: preset **New - Row** + class `so-section-head`. **Admin Label:** `Levels - heading`; column **Vertical Gap** `0px`, `Levels - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Levels eyebrow` | Text | **New - Eyebrow** | `Sponsorship levels` |
| `Levels heading` | Heading | **New - H2** | `Ways to support the Invitational` |
| `Levels intro` | Text | **New - Section Intro** | Text tab: `<p>Any amount helps. We're glad to shape a sponsorship around what your organization wants to support. <span class="so-placeholder-note">Placeholder: levels may change; officers to confirm</span></p>` |

3. **Row 2**, the levels: hover the heading row → green **+** → **three equal columns**. Preset **New - Row** + Attributes `class` / **Module** / `so-paths-cols` ([phase-5.md, Open columns](phase-5.md#open-columns-so-paths-cols): the dark rule on top, thin dividers, stacked on tablets and phones). Don't set the row's Layout options. **Admin Label:** `Levels - columns`.
4. Each column: **Vertical Gap** `0px`; **Admin Labels** `Level 1 col`, `Level 2 col`, `Level 3 col`. One **Text** module in each, **no preset**, Attributes `class` / **Module** / `so-sp-tier`. Text tab, in this order: the level (`<h3>`), the amount, the "Includes" line, the list of benefits.

   **Column 1**, Admin Label `Level - Entry-Level`:
   ```html
   <h3>Entry-Level Sponsor</h3>
   <p>$500–$749</p>
   <p>Includes:</p>
   <ul>
   <li>Recognition on our website</li>
   <li>Your organization's brochures, flyers or other approved materials handed out to participating teams</li>
   </ul>
   ```
   **Column 2**, Admin Label `Level - Featured`:
   ```html
   <h3>Featured Sponsor</h3>
   <p>$750–$1,999</p>
   <p>Everything in Entry-Level, plus:</p>
   <ul>
   <li>Recognition during the awards ceremony</li>
   <li>Your logo on a sponsor banner displayed at the tournament</li>
   </ul>
   ```
   **Column 3**, Admin Label `Level - Premier`:
   ```html
   <h3>Premier Sponsor</h3>
   <p>$2,000+</p>
   <p>Everything in Entry-Level and Featured, plus:</p>
   <ul>
   <li>A promotional table throughout tournament day</li>
   <li>The chance to meet students, coaches and other attendees</li>
   <li>The option to run a workshop for attendees, subject to availability</li>
   </ul>
   ```
   Build column 1 completely. For columns 2 and 3, copy its module (hover it → ⧉ → drag the copy into the next column), then replace the HTML. Don't duplicate the column itself: that would make a fourth column. The dash in the amounts is an en dash `–` (copy it from here).

   The CSS sets the amount in large red serif with a thin rule under it, the second line in small dark caps, and red dots before the benefits. To change a level later, edit its text in the Text tab and keep the four parts in this order.

### 6f. Join us
1. Hover Sponsorship levels → blue **+** → **Regular** → single column. Section preset **New - Section**. **Vertical Gap** `0px`. **Admin Label:** `Join us`.
2. **Row 1**, the heading: preset **New - Row** + Attributes `class` / **Module** / `so-center` (it centers the eyebrow's line). Design → Spacing → **Padding Bottom** `44px` (**Phone** `32px`). **Admin Label:** `Join - heading`. Column **Vertical Gap** `0px`, **Admin Label** `Join - heading col`.

| Admin Label | Module | Preset | Content | Settings on this module |
|---|---|---|---|---|
| `Join eyebrow` | Text | **New - Eyebrow** | `Join us` | Design → Text → **Text Alignment:** Center |
| `Join heading` | Heading | **New - H2** | `Join us in supporting Ohio's Science Olympiad students` | Design → Heading Text → **Text Alignment:** Center. Design → Sizing: **Max Width** `720px`, **Module Alignment** Center |
| `Join intro` | Text | **New - Section Intro** | `Past sponsors have helped us give high school teams a full, well-run day of competition. If you or your organization would like to help, we would be glad to hear from you.` | Design → Text → **Text Alignment:** Center. Design → Sizing: **Max Width** `720px`, **Module Alignment** Center |

3. **Row 2**, the past sponsors: hover the heading row → green **+** → single column. Preset **New - Row**. **Admin Label:** `Join - sponsors`. Column **Vertical Gap** `0px`, **Admin Label** `Join - sponsors col`. Two modules in it:
   - A **Text** module, **no preset**, Attributes `class` / **Module** / `so-sp-past-label`, **Admin Label** `Past sponsors label`. Text tab:
     ```html
     <p>With thanks to our past sponsors <span class="so-placeholder-note">Placeholder names</span></p>
     ```
     (The CSS makes it a small gray caps line, centered.)
   - Below it, a **Group** module, **no preset**, Attributes `class` / **Module** / `so-sp-past`, **Admin Label** `Past sponsors`. Leave its Layout options alone: the CSS lines up the sponsors 3 across and centered (one per line on phones).
4. **The first sponsor:** inside the Group, a **Blurb** module. Set:

| Where | Setting | Value |
|---|---|---|
| Content → **Text** | Title | `Organization name` |
| | Body | leave empty |
| Content → **Image & Icon** | Use Icon | **Off**. Image: leave empty for now |
| Content → **Background** | Background Color | **New - White** |
| Design → **Text** | Text Alignment | **Center** |
| Design → **Title Text** | Font / Weight | **New - Heading Font** / **Semi Bold** (600) |
| | Text Size | `19px` |
| | Text Color | **New - Ink** |
| | Line Height | `1.3em` |
| Design → **Body Text** | Text Size | `14.5px` |
| | Text Color | **New - Muted** |
| Design → **Sizing** | Min Height | `196px` (Tablet: `172px`, Phone: `148px`) |
| Design → **Spacing** → Padding | Top / Right / Bottom / Left | `24px` on all four (Tablet: `20px` / `16px` / `20px` / `16px`) |
| Design → **Border** | Border Width / Color | `1px` / **New - Line** (all sides) |
| | Rounded Corners | `6px` (all four) |
| Advanced → **Attributes** | `class` / **Module** | `so-sp-sponsor` |
| Content → Meta | Admin Label | `Sponsor 1` |

   With no logo uploaded, the CSS draws an empty dashed box with a small gray shape above the name, where the logo will go, so the layout already looks like the finished one.
5. Hover the Blurb → ⧉ twice. Change the copies:

| Admin Label | Title | Body | Also |
|---|---|---|---|
| `Sponsor 2` | `Organization name` | empty | |
| `Sponsor 3` | `Supporter name` | `Individual supporter` | Design → Title Text → **Text Size** `23px`. Attributes: change the class to `so-sp-sponsor so-sp-sponsor--text` (a sponsor listed by name only: no logo box) |

6. **Row 3**, the button: hover `Join - sponsors` → green **+** → single column. Preset **New - Row** + Attributes `class` / **Module** / `so-sp-join-cta`. Design → Spacing → **Margin Top** `44px` (**Phone** `32px`). **Admin Label:** `Join - button`; column **Admin Label** `Join - button col`. One **Button** module:
   - preset **New - Button Red**, **Admin Label** `Button - get in touch (join)`
   - **Button Text** `Get in touch`; **Button Link URL** type `/osuscioly/new/contact/#form`; same tab
   - Design → **Alignment** → **Button Alignment:** Center. (On phones the CSS makes it full width.)
7. **Row 4**, the officer note: green **+** → single column, preset **New - Row**, **Admin Label** `Join - note`; column `Join - note col`. One **Text** module, **no preset**, Attributes `class` / **Module** / `so-todo`, **Admin Label** `Officer note - sponsors`. Design → Sizing: **Max Width** `960px`, **Module Alignment** Center. Design → Spacing → **Margin Top** `48px`. Text tab:
   ```html
   <strong>Officers to supply:</strong> the names of our three past sponsors, a logo for any that are organizations, and their permission to be listed. A person may prefer to be listed by name only, or not at all.
   ```

**When the real sponsors arrive:**
- **Name:** the Blurb's **Title**.
- **Logo:** Content → **Image** → upload it (a PNG with a transparent or white background works best). The stand-in box disappears and the logo shows up to 150px wide and 60px tall (120px wide on tablets), never cropped.
- **A sponsor with no logo** (usually a person): give the Blurb the class `so-sp-sponsor so-sp-sponsor--text`, Title Text Size `23px`, and a short Body line such as `Individual supporter`.
- **More or fewer sponsors:** duplicate (⧉) or delete (🗑) one Blurb inside the Group. A fourth or fifth sponsor wraps onto a centered line.

### 6g. Closing band
As in the recipe ([phase-5.md, Closing band (so-cta-band)](phase-5.md#closing-band-so-cta-band)), below Join us. **Admin Label** of the section: `Closing band`. It has **one button**, as on the Invitational FAQ ([phase-5.md, 13c](phase-5.md#13c-section-2-closing-band-one-button)):

| Module in the band | Text | Link | Admin Label |
|---|---|---|---|
| Heading | `Questions about sponsoring?` | | |
| Text | `Contact us, and a member of our team will help you out.` | | |
| Button 1 | `Contact us` | the **Contact** page | `Contact us` |
| Button 2 | delete it (hover → 🗑). Keep the column's class `so-btn-duo so-btn-duo--dark`: the one button stays white-filled with its arrow. | | |

### 6h. Save and check
**Save** → **Exit** → look at the real page (logged in), next to `get-involved-sponsor.html`.

**📸 Checkpoint 6:** desktop full page and phone (DevTools, 390px). Check:
- [ ] Opening (white): everything centered, the eyebrow with its red line; **Get in touch** red-filled, and hovering **About the Invitational** moves the fill to it.
- [ ] Why sponsor (gray): three reasons side by side, each under a large red **01**, **02**, **03** and a dark rule.
- [ ] Where funds go (white): the heading on the left; on the right, "Your support pays for:" in bold, then six items with red dots and thin rules between them.
- [ ] Sponsorship levels (gray): the yellow note after the intro (logged in only); three open columns under a dark rule with thin dividers; the red amounts **$500–$749**, **$750–$1,999**, **$2,000+**; the small caps lines; red dots before the benefits.
- [ ] Join us (white): the centered heading; the gray caps label with its yellow tag; three white boxes, the first two with an empty dashed box (a gray circle, then a gray square) above "Organization name", the third with a larger "Supporter name" and "Individual supporter"; the red **Get in touch** button centered; the dashed officer note.
- [ ] Closing band: "Questions about sponsoring?" and one white **Contact us** button.
- [ ] Phone: the reasons, the levels and the sponsor boxes one under the other; the list under its heading; both Get in touch buttons full width.
- [ ] The subtab bar shows **Sponsor Us** in red, underlined.
- [ ] Once Contact is built (Step 8): **Get in touch** opens the Contact page at "Send us a message".

**Typed season facts:** none. The level amounts are typed in the level texts; they change only when the officers change the levels.

---

## Step 7: Get Involved FAQ (60 min)
**Where:** Pages list → hover **Get Involved FAQ** (under Get Involved, not the Invitational FAQ) → **Edit With Divi**. Prototype: `get-involved-faq.html`.

**This page is built exactly like the Invitational FAQ** ([phase-5.md, Step 13](phase-5.md#step-13-invitational-faq-75-min)): the same row, the same sticky Topics list, the same classes (`so-fq-side`, `so-fq-main`, `so-fq-group-title`) and their CSS in `05-pages-invitational.css`. Only the topics, the questions and one section class differ. Keep the Invitational FAQ open in another tab to compare.

### 7a. The page shell
Follow [Recipe: build a subtab page](phase-5.md#recipe-build-a-subtab-page) with:

| Recipe item | This page |
|---|---|
| Subtab bar | **New - Subtab bar: Get Involved** |
| Banner background image | variable **New - Banner: Get Involved** |
| Banner title | `Get Involved FAQ` |
| Banner line | `Common questions about joining the club, volunteering on tournament day and sponsoring our work.` |
| Closing band | yes, in 7f |

| # | Section (Admin Label) | Section preset / class |
|---|---|---|
| 1 | `FAQ` | **New - Section** (the layout's Content section) / `so-sf-section` |
| 2 | the closing band | from the Library (**New - CTA band**) |

### 7b. The questions: the layout
1. Select the **Content** section → **Admin Label** `FAQ`. Attributes `class` / **Module** / `so-sf-section` (it spaces the bulleted lists inside some answers). Delete the `Officer note`.
2. Its row: exactly as [13b item 2](phase-5.md#13b-section-1-the-questions): **Admin Label** `FAQ - row`, a [Two columns](phase-5.md#two-columns-so-cols-2) row, **1/4 + 3/4**, Horizontal Gap `80px`, Align Items **Start**, stacked gap `40px`.
3. **Left column** (**Admin Label** `FAQ - topics`): one **Text** module, **no preset**, **Admin Label** `Topics`, class `so-fq-side`. Text tab:
   ```html
   <p>Topics</p>
   <ul>
   <li><a href="#sf-joining">Joining the club</a></li>
   <li><a href="#sf-volunteering">Volunteering</a></li>
   <li><a href="#sf-sponsoring">Sponsoring</a></li>
   </ul>
   ```
   **Make it sticky (desktop only)** with the same values as 13b item 3: Advanced → **Scroll Effects** → **Sticky Position** **Stick to Top**; **Top Offset** `30px`; **Offset From Surrounding Sticky Elements** **On**; **Bottom Sticky Limit** **Row**; then **Do Not Stick** on tablet and phone. If you changed the Top Offset on the Invitational FAQ, use your value here too.
4. **Right column** (**Admin Label** `FAQ - questions`): class `so-fq-main`, **Vertical Gap** `0px`. In it, for each of the three groups: a **group heading**, then that group's **Toggles**, straight in the column (no Group modules), as in 13b item 4:
   - **Group heading:** Text module, preset **New - Group Title**, its line set as **Heading 3**, Attributes `class` = `so-fq-group-title` and the `id` below. **Admin Label** `Group - <name>`.
   - **Toggles:** preset **New - FAQ**, State **Close**, **Admin Label** `Q: <first words>`. The Body goes in the **Text** tab. Build one, then duplicate it (⧉) for the rest.

| Group heading | `id` | Questions |
|---|---|---|
| `Joining the club` | `sf-joining` | 12 (7c) |
| `Volunteering` | `sf-volunteering` | 5 (7d) |
| `Sponsoring` | `sf-sponsoring` | 4 (7e) |

   Several answers hold a bulleted list. Paste them exactly as given, all on one line in the Text tab (a list item per `<li>`, no empty lines inside the list).

### 7c. Joining the club (12)

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| How do I join? | `<p>There are three ways to join:</p><ul><li>Find us on Student Life</li><li>Talk to us at the involvement fair</li><li>Come to our first general body meeting</li></ul><p>You may learn more about each one at <a href="/osuscioly/new/get-involved/#jn-join">the following link</a>.</p>` |
| When can I join? | `<p>New members can join at the start of the semester, or later depending on available Event Supervisor positions. If you miss it, <a href="/osuscioly/new/contact/">contact us</a>, and a member of our team will help guide you from there.</p>` |
| Do I need Science Olympiad experience? | `<p>No. Experience helps, but it is not required to join. No matter which role you take on, we will provide all the training, resources and support you need to excel.</p>` |
| Do I need to be a certain major? | `<p>No. Membership is open to students in any major. Our events cover biology, chemistry, physics, earth science, engineering and more, so you will likely find an event that fits your background.</p>` |
| Can graduate students join? | `<p>Yes. Graduate and professional students are welcome as members and Event Supervisors. Under our constitution, officer positions are held by undergraduates. <span class="so-placeholder-note">Placeholder: officers to confirm graduate membership</span></p>` |
| Is there a membership fee? | `<p>No. There are no membership dues. <span class="so-placeholder-note">Officers to confirm</span></p>` |
| What roles are there? | `<p>Members take on one of these roles:</p><ul><li>Event Supervisor: writes the test for one event in the fall, then runs that event on tournament day.</li><li>General Member: helps throughout the year, wherever help is needed or wherever their interests lie.</li></ul><p>You may learn more about our roles at <a href="/osuscioly/new/get-involved/#jn-roles">the following link</a>.</p>` |
| How are Event Supervisors chosen? | `<p>After the first meeting, there is an application to submit your interest. Our Event Supervisor Coordinator then matches applicants to events, based on the information in the form and on availability. You do not need to have competed in an event, as long as you are interested in hosting it.</p>` **This Toggle also gets** Attributes **+ Add Attribute** `id` / **Module** / `sf-es`, so a link ending in `#sf-es` can point at this question. |
| Do Event Supervisors work alone? | `<p>Not always. Most events have two Event Supervisors, who write the test and run the event together on tournament day. Several volunteers also help on tournament day with set-up, proctoring, grading and cleaning up.</p>` |
| How much time does it take? | `<p>You will attend about 4&ndash;6 meetings a semester, spend up to five hours a week (usually less), and need to be available on one Saturday in January for the Invitational. You may learn more about the time commitment at <a href="/osuscioly/new/get-involved/#jn-time">the following link</a>.</p>` |
| When and where are meetings? | `<p>Meeting days, times and locations change every year. Join us for our first general body meeting to get this year's details.</p>` |
| Can I take on a bigger role later? | `<p>Yes. Members can take on an event as an Event Supervisor, and Event Supervisors can run for the executive board or a core officer role. Officers for the next year are chosen after the Invitational.</p>` |

### 7d. Volunteering (5)

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| Who can volunteer? | `<p>Anyone is welcome to volunteer at the Invitational, and the more the merrier! Our past volunteers include OSU students, alumni, community members, and family and friends.</p>` |
| Do I need experience? | `<p>No. Most volunteer roles need no Science Olympiad experience. We will give you all the training and instructions you need beforehand, and an Event Supervisor or officer will be nearby at all times if any questions or concerns come up.</p>` |
| What roles are there? | `<p>We have a variety of roles you can take on as a volunteer:</p><ul><li>Proctor: helps an Event Supervisor run an event room.</li><li>Grader: scores tests with the Event Supervisor after each session.</li><li>Runner / general volunteer: helps with check-in, set-up and score sheets, and directs teams around campus.</li></ul><p>You may learn more about the volunteer roles at <a href="/osuscioly/new/get-involved/volunteer/#vo-roles">the following link</a>.</p>` |
| How do I sign up? | `<p>Use the sign-up form on our <a href="/osuscioly/new/get-involved/volunteer/">Volunteer page</a>. Let us know when you are available and what you would prefer, and we will email your assignment and details before the tournament.</p>` |
| Do I need to stay all day? | `<p>No. You can sign up for the full day, or for a morning or afternoon shift.</p>` |

### 7e. Sponsoring (4)

| Toggle **Title** | Toggle **Body** (Text tab) |
|---|---|
| How can my company or organization sponsor? | `<p>Depending on your budget, your organization can sponsor at one of three tiers: Entry-Level, Featured or Premier. Each tier comes with its own benefits, from recognition on our website and at the awards ceremony to a promotional table on tournament day. We are also glad to shape a sponsorship around your organization. You may view the tiers at <a href="/osuscioly/new/get-involved/sponsor/">the following link</a>.</p>` |
| What do sponsorships pay for? | `<p>All support goes to putting on the Ohio State Invitational, including event materials and supplies, rooms on campus, printed tests, awards, food on tournament day and swag for our organizers. How it is used depends on each year's needs.</p>` |
| Is my contribution tax-deductible? | `<p>[TBA: our tax status, and whether gifts are tax-deductible.] Contact us and we will confirm before you give. <span class="so-placeholder-note">Placeholder: officers to confirm; do not state that gifts are deductible until confirmed</span></p>` |
| How do we get in touch? | `<p>Send us a message through our <a href="/osuscioly/new/contact/">Contact page</a>, and a member of our team will help you out. If your organization needs our W-9, we provide it on request.</p>` |

The `[TBA: …]` sentence is visible to everyone, so it must be replaced before launch (it's on the "Before launch" list).

### 7f. Closing band (one button)
Recipe step 6, then, as in [phase-5.md, 13c](phase-5.md#13c-section-2-closing-band-one-button):
- **Closing H2:** `Can't find an answer?`
- **Closing line:** `Contact us, and a member of our team will help you out.`
- **Button 1:** `Contact us`, the **Contact** page. **Admin Label** `Contact us`.
- Delete **Button 2** (hover → 🗑). Keep the column's class `so-btn-duo so-btn-duo--dark`: the one button stays white-filled with its arrow.

### 7g. Save and check
**Save** → **Exit** → look at the real page (logged in), next to `get-involved-faq.html`.

**📸 Checkpoint 7:** desktop full page and phone (DevTools, 390px). Check:
- [ ] Desktop: the Topics list on the left (three links with a gray line on their left), 21 questions on the right in three groups, each with a red caps heading and a dark rule above its first question.
- [ ] Scroll down: the Topics list follows you, about 30px under the subtab bar, and stops at the end of the questions.
- [ ] Click **Sponsoring**: the page jumps to that group, its heading visible below the sticky bars.
- [ ] Open **How do I join?**: the three ways as a bulleted list, then "the following link" with a single underline. Click it: Join the Club opens at "How to join" (once Step 4 is built).
- [ ] The two yellow tags (graduate students, the fee) and the one in the tax answer show (logged in only).
- [ ] Closing band: "Can't find an answer?" and one white **Contact us** button.
- [ ] Tablet and phone: the topics are pill links above the questions.
- [ ] The subtab bar shows **FAQ** in red, underlined.

**Typed season facts:** none.

---

## Step 8: Contact (60 min)
**Where:** Pages list → hover **Contact** → **Edit With Divi**. Prototype: `contact.html` (the default version: Helpful pages as a **two-column list with arrows**; the form with **underlined fields, centered**; the Topic as a **dropdown** with a slim red arrow and a styled open list).

**Contact has no subtab bar and no closing band.**

### 8a. The page shell
Follow [Recipe: build a subtab page](phase-5.md#recipe-build-a-subtab-page), but **skip its step 3** (no subtab bar) and **its step 6** (no closing band):

| Recipe item | This page |
|---|---|
| Subtab bar | none |
| Banner background image | the photo itself, not a variable: select the **Banner** section → Content → **Background** → the **Image** tab → clear the variable (the ✕ or 🗑 on its chip) → choose `osu-mirror-lake.jpg` from the Media Library. **Size** Cover, **Position** Center, **Repeat** No Repeat stay as they are. 🛑 If the variable won't clear, 📸 the Image tab and stop. |
| Banner title | `Contact` |
| Banner line | `Find answers to common questions, or send us a message.` |
| Closing band | none |

The crumbs read *Home / New site / Contact* until launch.

**The sections, top to bottom:**

| # | Section (Admin Label) | Section preset / attributes | Rows (Admin Labels) |
|---|---|---|---|
| 1 | `Helpful pages` | **New - Section** (the layout's Content section) | `Pages - heading` · `Pages - list` |
| 2 | `Contact form` | **New - Section Surface** / `id` = `form` | `Form - heading` · `Form - form` · `Form - note` |

### 8b. Helpful pages
1. Select the **Content** section → **Admin Label** `Helpful pages` (preset stays **New - Section**). Delete its `Officer note`. Check **Layout Style: Flex**, **Vertical Gap** `0px`.
2. **Row 1**, the heading (the section's existing row): preset **New - Row** + class `so-section-head`. **Admin Label:** `Pages - heading`; column **Vertical Gap** `0px`, `Pages - heading col`.

| Admin Label | Module | Preset | Content |
|---|---|---|---|
| `Pages eyebrow` | Text | **New - Eyebrow** | `Common questions` |
| `Pages heading` | Heading | **New - H2** | `Helpful pages` |
| `Pages intro` | Text | **New - Section Intro** | `Most questions are answered on the site already. Please view the following pages to find what you need.` |

3. **Row 2**, the list: hover the heading row → green **+** → single column. Preset **New - Row**. **Admin Label:** `Pages - list`.
4. Its column: Attributes `class` / **Module** / `so-ct-index`. **Admin Label:** `Pages - list col`. Leave its Layout options alone (0g).
5. Six **Text** modules, **no preset**. Content → Text → **Text** tab, each one line: one link holding the page name in `<strong>` and its line in `<span>`:

| Admin Label | HTML |
|---|---|
| `Page - Invitational FAQ` | `<p><a href="/osuscioly/new/invitational/faq/"><strong>Invitational FAQ</strong> <span>Registration, team limits, events and tournament day.</span></a></p>` |
| `Page - Payment Details` | `<p><a href="/osuscioly/new/invitational/treasurers/"><strong>Payment Details</strong> <span>Payment methods, the deadline and our W-9.</span></a></p>` |
| `Page - Join the Club` | `<p><a href="/osuscioly/new/get-involved/"><strong>Join the Club</strong> <span>Membership for OSU students and the club roles.</span></a></p>` |
| `Page - Get Involved FAQ` | `<p><a href="/osuscioly/new/get-involved/faq/"><strong>Get Involved FAQ</strong> <span>Joining, the roles and the time it takes.</span></a></p>` |
| `Page - Volunteer` | `<p><a href="/osuscioly/new/get-involved/volunteer/"><strong>Volunteer</strong> <span>Helping on tournament day.</span></a></p>` |
| `Page - Sponsor Us` | `<p><a href="/osuscioly/new/get-involved/sponsor/"><strong>Sponsor Us</strong> <span>Supporting the Invitational and our outreach.</span></a></p>` |

   Build the first module, then duplicate it (⧉) five times and replace the HTML. The CSS lays them out two across in module order (left, right, then the next line) under a dark rule, with thin rules between the rows. Each whole row is the link: the page name in serif, its line in gray under it, and a red → on the right. On hover the name turns red and the arrow nudges right. Phones: one column.

### 8c. Contact form: the section, the heading and the note
1. Hover Helpful pages → blue **+** → **Regular** → single column. Section preset **New - Section Surface**. **Vertical Gap** `0px`. **Admin Label:** `Contact form`. Advanced → Attributes → **+ Add Attribute** → `id` / **Module** / `form` (the Sponsor Us **Get in touch** buttons jump here).
2. **Row 1**, the heading: preset **New - Row** + Attributes `class` / **Module** / `so-center`. Design → Spacing → **Padding Bottom** `32px`. **Admin Label:** `Form - heading`. Column **Vertical Gap** `0px`, `Form - heading col`.

| Admin Label | Module | Preset | Content | Settings on this module |
|---|---|---|---|---|
| `Form eyebrow` | Text | **New - Eyebrow** | `Contact form` | Design → Text → **Text Alignment:** Center |
| `Form heading` | Heading | **New - H2** | `Send us a message` | Design → Heading Text → **Text Alignment:** Center. Design → Spacing → **Margin Bottom** `0px` |

3. **Row 2**, the form: green **+** → single column. Preset **New - Row**. Design → Sizing → **Max Width** `760px`. **Admin Label:** `Form - form`; column **Vertical Gap** `0px`, `Form - form col`. The Contact Form goes in this column (8d).
4. **Row 3**, the officer note: green **+** → single column. Preset **New - Row**. Design → Sizing → **Max Width** `820px`. **Admin Label:** `Form - note`; column `Form - note col`. One **Text** module, **no preset**, Attributes `class` / **Module** / `so-todo`, **Admin Label** `Officer note - form`. Design → Spacing → **Margin Top** `28px`. Text tab:
   ```html
   <strong>Officers, before launch:</strong> test that messages arrive at osuscienceolympiad@gmail.com (check spam), and that pressing Reply answers the sender.
   ```

No email address or Instagram link goes near the form: the footer already has them.

### 8d. The Contact Form module
Divi's own **Contact Form** module emails every message to the club's Gmail. Officers change its fields in the builder; nothing to keep up outside WordPress.

1. In `Form - form col`: the round **+** → search `Contact Form` → **Contact Form**. It comes with three fields: Name, Email and Message.
2. **The module's settings:**

| Where | Setting | Value |
|---|---|---|
| Content → **Text** | Title | leave empty (the heading above is its own module) |
| | Success Message | `Thank you for your message. A member of our team will reply by email.` |
| | Submit Button Text | `Send message` |
| Content → **Email** | Email | `osuscienceolympiad@gmail.com` |
| | Message Pattern | leave empty (Divi then sends every field) |
| Content → **Spam Protection** | Use Basic Captcha | **Off** |
| | Use A Spam Protection Service | **Off** |
| Content → **Redirect** | Enable Redirect URL | **Off** |
| Design → **Fields** | everything | leave as it is: the CSS draws the fields |
| Advanced → **Attributes** | `class` / **Module** | `so-ct-form` |
| Content → Meta | Admin Label | `Contact form` |

   The group names may differ a little on 5.19. **If a setting isn't where the table says: 📸🛑.**
3. **The fields.** They're listed in the module's Content tab (**Fields**), and in **Layers** under the module as Contact Field items. Open each with its ⚙:

| # | Field ID | Title | Type | Required Field | Make Fullwidth | Admin Label |
|---|---|---|---|---|---|---|
| 1 | `name` | `Name` | **Input Field** | **On** | **Off** | `Field - Name` |
| 2 | `email` | `Email` | **Email Field** | **On** | **Off** | `Field - Email` |
| 3 | `topic` | `Topic` | **Select Dropdown** | **On** | **On** | `Field - Topic` |
| 4 | `message` | `Message` | **Textarea** | **On** | **On** | `Field - Message` |

   - Fields 1, 2 and 4 come with the module: check their values. **Keep the Field IDs `name` and `email` exactly.** Divi uses them to make the email's **Reply-To** the sender, so pressing Reply in Gmail answers them.
   - Field 3 is new: the field list's **+** (Add New Field). Its **Options** (the dropdown's list), one item each, in this order: `The Invitational` · `Payment` · `Joining the club` · `Volunteering` · `Sponsoring` · `Something else`. Then drag it between Email and Message (in the field list, or in Layers).
   - Name and Email sit side by side (half width); Topic and Message take the full width.
4. 🛑 **The "Choose a topic" line.** The Topic dropdown must start on `Choose a topic`, shown in gray, and that line must not count as an answer. Divi usually makes the first line of a dropdown from the field's Title, with an empty value, so a required dropdown can't be sent on it.
   - If the Topic field has its own **Placeholder** box, type `Choose a topic` there.
   - Then open the dropdown in the builder. If it starts with `Topic` (and there's no Placeholder box), or if it starts straight away with `The Invitational`, 📸 the field's settings and the open list, and stop.
   - Don't add `Choose a topic` as one of the Options: it would then be a real answer that can be sent.
5. **The button** (the module's Design → **Button**). A Contact Form can't take a Button preset, so set the same values as **New - Button Red** ([Phase 2, Step 5](phase-2.md#step-5-the-button-presets-30-min)) here once:

| Where | Setting | Value |
|---|---|---|
| Design → **Button** | Use Custom Styles For Button | **On** |
| | Font / Weight | **New - Body Font** / **Semi Bold** (600) |
| | Text Size / Line Height / Letter Spacing | `16px` / `1em` / `0px` |
| | Text Color | **New - White**. **Hover:** **New - White** |
| | Background Color | **New - Red**. **Hover:** **New - Red Dark** |
| | Border Width | `2px` |
| | Border Color | **New - Red**. **Hover:** **New - Red Dark** |
| | Border Radius | `4px` (all corners) |
| | Show Button Icon | **On**: the plain **right arrow** → (search `arrow`), Icon Color **New - White**, Placement **Right**, Only Show Icon On Hover **Off** |
| | Button Padding | `14px` / `22px` / `14px` / `22px` |

   🛑 If the Button group offers to apply a saved preset to it (an "option group preset"), pick **New - Button Red** there instead of typing the values, and 📸 it. The CSS centers the button, and makes it full width on phones.

### 8e. Check Divi's form markup (📸🛑)
The CSS assumes Divi's usual Contact Form markup: each field a `p` with class `et_pb_contact_field`, its label `et_pb_contact_form_label`, the dropdown `et_pb_contact_select`, the button `et_pb_contact_submit`. Divi 5.19 may name some of them differently, so check once on the real page before going on.
1. **Save** → **Exit** → the live page (logged in).
2. Press **Ctrl+U** (page source) → **Ctrl+F** `so-ct-form`. Select from that line down to and including the next `</form>`, copy it, and paste it into a new VS Code file `wp-notes/contact-form-source.html`. Save it and send it to me.
3. Also right-click the **Topic** field → **Inspect** (DevTools). 📸 the highlighted `select` line and the lines just above and below it.
4. 📸 the form on the page.

**If the fields show as gray boxes with their names inside, or the labels are missing,** the names differ: stop here and wait for my CSS fix. Don't change the Design → Fields settings to make up for it.

### 8f. Save and check
Look at the real page (logged in), next to `contact.html`.

**📸 Checkpoint 8:** desktop full page and phone (DevTools, 390px). Check:
- [ ] No subtab bar; the banner says **Contact**, over the Mirror Lake photo.
- [ ] Helpful pages (white): six rows two across under a dark rule, thin rules between the rows, a red → on each. Hover a row: the name turns red, the arrow nudges right, and the whole row is clickable.
- [ ] Contact form (gray): "CONTACT FORM" with its red line and "Send us a message", centered. Name and Email side by side, then Topic, then Message: each a single gray underline with a small gray caps label above it, a red * after Name, Email and Message. No gray boxes, no text inside the fields. The red **Send message** button, centered.
- [ ] Topic reads **Choose a topic** in gray, with a slim red arrow. In Chrome or Edge the open list drops below the field: white, a dark top line, the hovered row light red. Picking a topic turns the text dark. Safari and Firefox show their normal list.
- [ ] Click into a field: its underline turns red.
- [ ] Phone: one field per line; the button full width; the Helpful pages one per line.
- [ ] From Sponsor Us, **Get in touch** lands here with "Send us a message" visible below the header.

**The officers' launch test** (before launch, with an officer who reads the club's inbox):
1. Open the page in an incognito window (enter the page password). Fill in a test message with **your own** email address and Topic **Something else**, then **Send message**. The success message replaces the form.
2. Reload, fill in everything but leave Topic on **Choose a topic**, and send. Divi must refuse it and mark the Topic field.
3. In the club's Gmail, the message should arrive within a few minutes. Check the **Spam** folder too; if it's there, open it → **Not spam**.
4. Press **Reply** on it. The **To** line must show the address you typed in the form, not the club's or the website's. 📸 it.
5. Delete the test email. Then delete the note `Officer note - form` (hover → 🗑) and **Save**.

📸🛑 **If no email arrives** (not even in Spam), or Reply goes to the wrong address: stop and send what you see. CampusPress handles the site's outgoing mail; don't change the module's Email settings to work around it.

**Typed season facts:** none. The club's address is typed once, in the Contact Form's Email setting.

---

## Duplicates (and what I propose)
Some facts appear on more than one of these pages. Each copy is typed, so a change has to be made in every place listed.

| Where | What's duplicated | Proposal |
|---|---|---|
| Our Team (the cards) and Join the Club ("The officer board") | The officer roles. Our Team has one card per person; Join describes each role once. | Keep both: one shows who holds a role, the other what it does. When a role is added, renamed or dropped, change both pages. |
| Join the Club ("Club roles"), Get Involved FAQ ("What roles are there?" under Joining the club), Our Impact (row 02's Roles fact) and Our Team (the closing band line) | The two member roles, Event Supervisor and General Member. | Fine as is: only Join describes them in full, and the FAQ answer links there. If a role is renamed, change all four. |
| Join the Club ("Time commitment") and Get Involved FAQ ("How much time does it take?") | The time figures: 4–6 meetings a semester, under five hours a week, one Saturday in January. | Both are on the yearly checklist. The FAQ answer already links to Join's Time commitment; if the figures change often, shorten the answer to that link. |
| Volunteer ("Volunteer roles") and Get Involved FAQ ("What roles are there?" under Volunteering) | The three volunteer roles. | The FAQ answer is one line per role and links to the Volunteer page. Change both together. |
| Sponsor Us ("Where funds go", "Sponsorship levels") and Get Involved FAQ (Sponsoring) | The three level names, and what sponsorship pays for. | The FAQ names no amounts, so only a renamed level or a new use of the money needs both pages. |
| Get Involved FAQ and Invitational FAQ | The same page layout: the Topics column beside the grouped questions. | One set of CSS for both, the Invitational FAQ's `so-fq-` rules in `05-pages-invitational.css`. Keep the questions separate: coaches and students need different answers. |

---

## Before launch: placeholders on these pages
Nothing in this list may go live as if it were real. Each is either confirmed by officers, or hidden or removed at launch. Check them while logged in: the yellow tags and dashed notes only show then.

| Page | Placeholder | Why it matters |
|---|---|---|
| All pages | The campus stand-in photos (a gray label in the prototype): Who We Are's Our story photo (a club group photo), the four Our Impact program photos, Join the Club's "What our club does" photo (members at a meeting), Volunteer's "What to expect" photo (volunteers at check-in) | Fine to launch with. Replace them when officers have real photos, with no recognizable students without permission |
| Who We Are | The founding story (yellow tag), the founding year `[Year TBA]`, the five values (draft wording), the officer note (founding year, who started the club, a group photo) | `[Year TBA]` is visible to everyone: replace it, or delete that fact |
| Our Impact | The three `[TBA]` numbers (schools, volunteers, students reached); "5 invitationals hosted" (confirm the count); the three **quotes** (written for the prototype); the cadaver-lab wording; the State Tournament roles ("VP to confirm") | `[TBA]` is visible to everyone: a number not known by launch is deleted (its Text module), not launched as `[TBA]`. The quotes read as real: replace them with real quotes (with permission), or hide the section (0e) |
| Our Team | All 13 officer names, majors and years; the faculty advisors' full names (Maria), titles and departments (`Department name`); photos | Use real people only with their OK. Photos are optional: the silhouette stays |
| Join the Club | The two role descriptions (yellow tag under "Club roles"); every officer role and description on "The officer board" (yellow tag) | The roles are what students sign up for |
| Volunteer | Training and shifts (yellow tag under "Your day as a volunteer"); the training step ("Attend training"); the sign-up form link (**New - Volunteer Form** is `#`; "Placeholder form link" tag) | The sign-up buttons go nowhere until the form exists |
| Sponsor Us | The sponsorship levels and amounts ("levels may change; officers to confirm"); the three sample past sponsors, "Organization name" twice and "Supporter name / Individual supporter", with their empty dashed logo boxes ("Placeholder names" tag, and the officer note: names, logos, permission) | The sample names are visible to everyone: replace them before launch, or hide the `Join - sponsors` row (0e). A sponsor is listed only with their permission |
| Get Involved FAQ | Graduate membership (yellow tag); "no membership dues" ("Officers to confirm"); the tax status, `[TBA: our tax status, …]` | The `[TBA: …]` sentence is visible to everyone. Never say gifts are tax-deductible until it's confirmed |
| Contact | The officer note: test that messages arrive at the club Gmail (check spam), and that pressing Reply answers the sender (the launch test in 8f); the form's Success Message, `Thank you for your message. A member of our team will reply by email.` (VP to approve the wording) | A form that silently loses messages is worse than none |

**Yearly checklist additions** (for the handoff guide): Impact's "5 invitationals hosted" (after each Invitational), the Our Team cards (each spring), the Volunteer page's tournament dates (the variable **New - State Tournament Date**, and the typed National Tournament date; after the 2027 season, delete the National card and change that section's intro), and the time figures on Join the Club and the Get Involved FAQ.

---

## If something goes wrong
- **Anything in the builder:** Ctrl+Z, or leave with **Exit** → don't save, which returns the page to its last save.
- **A grid shows one long column, or the officer cards look like plain text:** check the class is on the right element via Layers (the **column** for `so-tm-grid`, `so-ab-diff`, `so-ab-values`, `so-stats`, `so-jn-facts`, `so-jn-ladder`, `so-sp-reasons`, `so-ct-index`, `so-intro-center`; the **Group** for `so-jn-exec`, `so-sp-past`; the **row** for `so-split`, `so-im-row`, `so-paths-cols`), that the column's Layout options were left alone, and that the CSS was saved (0a). Screenshot and send.
- **Our Impact: a program photo is on the wrong side, or its frame isn't mirrored:** the photo must be the row's **first** column, and only rows 2 and 4 get `so-im-flip`. Don't swap columns by hand.
- **Our Impact: the Instagram button sits under the text on a wide screen:** check the column's Layout settings in 2f (Layout Direction **Row**, Layout Wrapping **Wrap**), and that the eyebrow, heading and line are inside the Group.
- **Our Team: the card doesn't turn white, lift or get a shadow on hover:** the preset's hover values went into the normal row. Open **New - Officer** → Background, Box Shadow, Transform → the mouse-pointer icon, and check the **Hover** rows. 📸 them if they look right but nothing happens.
- **Our Team: the names in a row don't line up:** a role has more than two lines. Tell me which one; don't shorten the role.
- **A jump link (`#jn-join`, `#vo-roles`, `#form`, …) lands at the top of the page, or with its heading under the bars:** check the `id` is on the **section** (not its row), spelled exactly, with Target Element **Module** (0d).
- **Contact: the fields show as gray boxes with their names inside:** 8e. Don't change the form's Design → Fields settings.
- **What We Do shows in a menu or the Pages list:** 0i.
- **You deleted a Global subtab bar and the other pages lost it too:** Ctrl+Z right away, before saving. If already saved: stop and 📸🛑; don't try to rebuild it.
- **The CSS broke something on an old page:** impossible by design (every rule needs `.so-header`), but if you suspect it, open an old page in an incognito window and compare. To undo: delete this file's START…END block in Custom CSS and Save CSS.

---

## Checkpoint 5b
- [ ] `05-pages-about-involved.css` pasted last, after `05-pages-invitational.css`, between its START and END markers
- [ ] Variables added: **New - State Tournament Date**, **New - Volunteer Form**
- [ ] Preset made: **New - Officer** (Person, with class `so-officer`; the white card, shadow and 4px lift on hover)
- [ ] Subtab bars: **Subtabs - About** (Who We Are, Impact, Our Team) on the three About pages, **Subtabs - Get Involved** (Join the Club, Volunteer, Sponsor Us, FAQ) on the four Get Involved pages; each marks the page you're on
- [ ] Who We Are, Our Impact, Our Team: match the prototype on desktop, tablet and phone; Our Impact's **@osu.scioly** button opens Instagram in a new tab
- [ ] Join the Club, Volunteer, Sponsor Us, Get Involved FAQ: same. On the FAQ, the Topics links jump to the three groups (`#sf-joining`, `#sf-volunteering`, `#sf-sponsoring`), and the "following link" links jump to Join the Club's How to join, Club roles and Time commitment (`#jn-join`, `#jn-roles`, `#jn-time`) and to Volunteer's roles (`#vo-roles`), each with its eyebrow visible below the sticky bars
- [ ] Volunteer: the State card's date comes from **New - State Tournament Date**; the two card links show ↗ and open in a new tab (and so does Impact's **Ohio Science Olympiad volunteers**)
- [ ] Contact: the banner with no subtab bar, the Helpful pages list and the contact form (class `so-ct-form`, in the section with id `form`); Sponsor Us's two **Get in touch** buttons land on the form; Divi's form markup sent (8e); the officers' launch test (8f) is done before launch. (The footer's **Contact form** link opens the top of Contact until launch; Phase 8, C12 points it at `#form`.)
- [ ] No What We Do page is published, and it's in no menu
- [ ] Every page still **Password protected** in the Pages list
- [ ] Old site unchanged (incognito window)
