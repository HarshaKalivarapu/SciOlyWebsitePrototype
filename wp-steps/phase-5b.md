# Phase 5 (part B): About, Get Involved and Contact pages

**What you'll end with:** nine finished password-protected pages, each matching its prototype file on desktop and phone:

| Page (Pages list name) | Prototype file | Banner title |
|---|---|---|
| About | `prototype/about.html` | Who We Are |
| What We Do | `prototype/about-what-we-do.html` | What We Do |
| Impact | `prototype/about-impact.html` | Our Impact |
| Our Team | `prototype/about-team.html` | Our Team |
| Get Involved | `prototype/get-involved.html` | Join the Club |
| Volunteer | `prototype/get-involved-volunteer.html` | Volunteer |
| Sponsor Us | `prototype/get-involved-sponsor.html` | Sponsor Us |
| FAQ (under Get Involved) | `prototype/get-involved-faq.html` | Student FAQ |
| Contact | `prototype/contact.html` | Contact |

Plus: one CSS file pasted, a few new variables, and one new preset (**New - Officer**).

**Time:** about 7–9 hours in total. Do **one page per sitting** and send the 📸 checkpoint before the next page. Start with About (simplest) and do Contact last.

**Before you start:**
- Phases 1–4 are done.
- [phase-5.md](phase-5.md) Part A is done, and at least its Overview page: the presets **New - Row**, **New - Section Intro**, **New - Fact Label**, **New - Group Title**; the Library layout **New - Subtab page** and section **New - CTA band**; `05-blocks.css` and `05-pages-invitational.css` pasted. Step 0h below makes the About and Get Involved subtab bars the same way phase-5.md made the Invitational one.
- Like phase-5.md, these pages have **no Previous/Next links** (the sticky subtab bar does that job) and the CTA band is the non-Global Library section **New - CTA band**, edited per page.
- All nine pages already exist as **empty password-protected pages** (made in Phase 3). Open each one with **Pages list → hover the page → Edit With Divi**.
- Open the prototype page you're rebuilding in your browser (double-click the `.html` file in File Explorer). To see the phone layout: press **F12**, then **Ctrl+Shift+M**, and pick a phone width (e.g. 390). Leave the prototype's **Prototype labels** on **Show**, so you can see which bits are placeholders.

---

## How to read this file

Every page follows the same pattern: **Open** → **Recipe** → **Sections table** → **Copy** (the exact text) → **Page details** (only where something is new) → **📸 Checkpoint**.

**Recipes from phase-5.md.** This file never repeats them. In the tables:
- **Recipe** = "Recipe: build a subtab page" in phase-5.md (layout, banner, subtab bar, CTA band).
- A name in brackets, like **[so-kv]**, means "build it with that block recipe under **Block recipes** in phase-5.md". The bracket is the part in the recipe's heading, e.g. **[so-kv]** = `### Key facts (so-kv)`. The ones used here: **[so-prose]**, **[lead]**, **[so-cols-2]**, **[so-kv]**, **[Card]** (Blurb preset New - Card), **[so-steps]**, **[FAQ]** (Toggle preset New - FAQ), **[so-callout]**, **[so-schedule]**, **[so-table]**, **[so-cta-band]**, **[Surface]** (Section preset New - Section Surface), **[checklist]**, **[stats]**, **[split]**, **[Placeholder]**.

**Short forms in the tables:**

| Short form | Means |
|---|---|
| **Head** | A section-head row: phase-5.md's **Section heading (so-section-head)** recipe (Text **New - Eyebrow**, Heading **New - H2**, Text **New - Section Intro**). The tables give the three texts, separated by ·. |
| **Head (row)** | The section-heading recipe's "with buttons on the right" version (`so-section-head so-section-head--row`), but the right column holds one **Link** (below) instead of a button pair. |
| **Link** | One red "text →" link on its own line: a **Text** module, preset **New - Body Text**, class `so-text-link`, containing just the link, with no arrow typed (phase-5.md, "Text link and button pair"). |
| **Links** | Two or more such links side by side: a Text module with classes `so-text-link so-link-row`, all links in **one** paragraph separated by a space. `so-text-link` (04-home.css) adds the arrows; `so-link-row` spaces them out. |
| **[P]** | A placeholder, built with the **[Placeholder]** block recipe: inline it's a `so-placeholder-note` span, as a block a `so-todo` Text module. Use the yellow note text given. These notes are **hidden from visitors** (only logged-in officers see them), so the fact next to a note looks real to the public. That's why every [P] is in "Before launch" at the end. |
| **[Hide]** | Build it, then hide it until it's ready (Step 0e). |
| **{New - …}** | This whole field is that variable (Step 0f). Only used where the variable fills the entire field. |
| **⟨2027⟩** | A season fact **typed** into a sentence (a variable can't sit inside a sentence on our Divi). Each page lists its typed facts; they go on the yearly checklist. |
| **→ Page** | A link to one of our new pages. In a Button or Blurb link field, use Divi's page picker if the field offers one (search the page by name), so the link follows the page when its address changes at launch. If there's no picker (and inside Text modules, where the WordPress link box stores the address as text), paste the address from Pages list → hover → **View**. A typed address contains `/new/` and **breaks at launch**: the launch phase must fix or redirect those (see the report). |
| **↗** | An outside link: also switch on **Open in new tab** (Button: Content → Link → Link Target **In The New Tab**; Text links: tick "Open link in a new tab" in the link box). |
| **H3** | A Heading module with preset **New - H3**. |
| **Key facts** | **[so-kv]**: one Text module per fact. Written here as `label` · `value` · `small note`, which are its paragraphs 1, 2 and 3. |
| **Cards** | **[Card]**: Blurbs with **New - Card**, all in one column with class `so-cards` (`so-cards so-cards--4` for 4 per row). More than one row of cards still goes in the same column: the grid wraps. |
| **Body** | A Text module with preset **New - Body Text**. |
| **Muted** | A Text module with preset **New - Body Text**, then Design → Text → Text Color **New - Muted**. |

**Icons.** The prototype's icons don't exist in Divi. Each card says which icon to look for: in the Blurb's icon picker, type the word in its search box (if there's no search box, scroll and pick the closest one).

**Images.** All photos are in `prototype/assets/img/`. Photos marked [P] are campus stand-ins; the text after [P] says what the real photo should show. They get **no** marker on the page (an Image module can't hold one); they're listed under "Before launch" instead.

---

## Step 0: once, before the first page (20 min)

### 0a. Paste this phase's CSS
**Where:** Admin → **Appearance → Custom CSS**.
1. In VS Code, open `wp-css/05-pages-about-involved.css`. Press **Ctrl+A**, then **Ctrl+C**.
2. In the Custom CSS box, find where it goes. The order inside the NEW SITE CSS markers is: `02-base.css`, `03-header-footer.css`, `04-home.css`, `05-blocks.css`, `05-pages-invitational.css`, **this file**, `06-posts.css`.
   - If `06-posts.css` is already there: click at the very start of its first line (it begins `/* === 06-posts.css`).
   - If not: click at the very start of the line `/* ===== NEW SITE CSS (so-) END ===== */`.
3. Press **Enter** once, press **↑** (up arrow) once, then **Ctrl+V**.
4. Check: the pasted part starts with `/* ----- wp-css/05-pages-about-involved.css START` and ends with `/* ----- wp-css/05-pages-about-involved.css END ----- */`, and the END marker line of the whole block is still below it.
5. Click **Save CSS**. Ignore the red ✗ marks.

**To update it later:** select from this file's START line down to its END line, delete, and paste the new version in the same place.

### 0b. New variables
**Where:** any of our new pages in the builder → **Variable Manager** (stacked-cylinder icon). Add them the same way Phase 2 added the "New –" variables, then click **Save Variables**.

| Category | Name | Value |
|---|---|---|
| Text | New - State Tournament Date | `Saturday, April 17, 2027` |
| Links | New - Interest Form | `#` (placeholder until officers send the link) |
| Links | New - Volunteer Form | `#` (placeholder) |

Why: each fills a whole field somewhere on these pages (a button's link, or a date line on its own). The State date fills the Volunteer page's date line; the two forms fill buttons on Join and Volunteer.

### 0c. Upload the photos
**Where:** Admin → **Media → Add New**. Upload any of these that aren't in the Media Library yet (Phase 4 may have uploaded some): `page-thompson-dome.jpg`, `photo-oval-spring.jpg`, `photo-mirror-lake.jpg`, `photo-rpac.jpg`, `photo-university-hall.jpg`, `about-thompson.jpg`.

### 0d. More you can do with Attributes
You already add classes this way (module → **Advanced → Attributes → + Add Attribute**, Target Element **Module**). These pages also use:
- **Two classes in one attribute.** Type both into Attribute Value with a space between them, e.g. `so-table so-im-table`.
- **A class on a Row or Column.** Same steps, but select the Row (green outline) or the Column first (hover its edge → ⚙, or click it in **Layers**). Check the panel's breadcrumb says Row or Column.
- **A class on a module whose preset already adds one** (e.g. a Blurb with **New - Card**, which adds `so-card`). Both classes should end up on the page. 📸🛑 **The first time** (Step 5, the first Blurb with `so-card--kicker`): on the live page press **Ctrl+U**, **Ctrl+F** the new class, and check the same `class="…"` also contains the preset's class (`so-section`, `so-card`…). If the preset's class is gone, stop and tell me.
- **An anchor (`id`).** Attribute Name `id`, Value e.g. `jn-join`. Links ending in `#jn-join` then jump there. 📸🛑 **The first time** (Step 5, section 5): screenshot the filled-in attribute, then check on the live page that `…/get-involved/#jn-join` jumps to that section.

### 0e. "Hide until ready" [Hide]
Some pieces are built now but must not show yet (a sponsor wall with no sponsors, a quote we don't have).
1. Select the module or row.
2. **Advanced → Visibility**. Tick **Disable On: Phone, Tablet, Desktop** (all three).
3. In the builder it now looks faded, but it's still there to edit. On the live page it's gone.

To show it later: untick all three. 📸🛑 **The first time** (Step 3, the coach quote): screenshot the Visibility group. If it has different options, stop and send it.

### 0f. Season facts: variables where they fit, typed everywhere else
On Divi 5.13.1 a variable fills a **whole field**: it can't sit in the middle of a sentence. So:
- **{New - …}** in this file = the entire field is the variable. Examples: a Button's **Link URL** set to **New - Registration Form**; the Volunteer page's date line, a Text module holding nothing but **New - Invitational Date**. Pick it the same way Phase 2/4 did (the field's dynamic-content / variable icon).
- **⟨…⟩** = typed into a sentence. Each page's step ends with a **Typed season facts** line listing them. They're collected again in "Yearly checklist additions" at the end.

### 0g. Grids of items: one column, many modules
The values (About) and the officer cards (Our Team) use the same grid as the cards: **one column** whose class includes `so-cards so-cards--4` (4 per row on desktop, 2 on tablet, 1 on phone; from `05-blocks.css`). Officers then add or remove an item by duplicating or deleting one module, without touching columns. Don't add columns to these rows.

### 0h. Subtab bars and banner photos for About and Get Involved (25 min)
Repeat phase-5.md **Steps 3, 4 and 5** (banner variable, subtab menu, Global subtab bar) twice, with these values. Everything else in those steps is the same.

| | About | Get Involved |
|---|---|---|
| Images variable (Step 3) | `New - Banner: About`, image `page-thompson-dome.jpg` | `New - Banner: Get Involved`, image `photo-oval-spring.jpg` |
| Menu name (Step 4) | `Subtabs - About` | `Subtabs - Get Involved` |
| Page items, in order, with their Navigation Label (Step 4) | About → `Who We Are` · What We Do → `What We Do` · Impact → `Impact` · Our Team → `Our Team` | Get Involved → `Join the Club` · Volunteer → `Volunteer` · Sponsor Us → `Sponsor Us` · FAQ (the one under Get Involved) → `Student FAQ` |
| Global section (Step 5) | `New - Subtab bar: About`, Menu **Subtabs - About** | `New - Subtab bar: Get Involved`, Menu **Subtabs - Get Involved** |

Typed links later on this page use the addresses from Phase 3's table (e.g. `…/new/about/team/`, where `…` = `https://org.osu.edu/osuscioly`). If one of your slugs differs, use yours. Skip the `so-sub-announcements` class step (Invitational only). Step 4's labels are the prototype's subtab names, which differ from some page titles ("Who We Are" for About, "Join the Club" for Get Involved, "Student FAQ" for FAQ).

📸 Both menus, and the Divi Library list showing both new Global sections.

---

## Step 1: About (Who We Are) (45 min)
**Where:** Pages list → hover **About** → **Edit With Divi**. Prototype: `about.html`.

**Recipe** with: subtab bar **New - Subtab bar: About** · banner image variable **New - Banner: About** · title `Who We Are` · subtitle `OSU students who give back to the competition that shaped them.`

| # | Section | Divi structure | Recipe / preset / class |
|---|---|---|---|
| 1 | Mission | Section → 1 row, 1 column: Text (eyebrow), Text (statement) | Section **New - Section**. The row: class `so-center` (centers the eyebrow's line). Eyebrow **New - Eyebrow**, Text Alignment center. Statement: settings below |
| 2 | Our story | **[Surface]** section. Row 1: **[split]** with the **text column first** (left) and the photo second (right), the reverse of the other split rows. Row 2: **[so-kv]**, 4 columns. Row 3: **[Placeholder]** | Text column: eyebrow, H2, **[so-prose]**. Row 2: Design → Spacing → Margin Top **72px** (phone **48px**) |
| 3 | What makes us different | Section → Head → 3 **[Card]** Blurbs | **New - Section** |
| 4 | Values | **[Surface]**. Row 1: Head. Row 2: 1 column, 4 Text modules. Row 3: **[Placeholder]** | Row 2's column: classes `so-cards so-cards--4 so-ab-values` (0g) |
| 5 | Pointer to Our Team | **[so-cta-band]** | |

**Copy**
1. Eyebrow: `Our mission`. Statement: `We create Science Olympiad competitions for high school teams, and we work to inspire those students to become capable leaders in science and engineering.`
2. Eyebrow `Our story` · H2 `From a student idea to an annual invitational` · prose, 3 paragraphs:
   - `Science Olympiad at Ohio State was started by OSU students who had competed in Science Olympiad in high school and wanted to keep the competition going for the teams that came after them.` [P] `Placeholder: confirm the founding story`
   - `Our first constitution, filed with the university in February 2021, set two goals that still guide us: create Science Olympiad competitions for Division C teams, and build interest in STEM through outreach. That winter we hosted a series of online seminars with Ohio State faculty on event topics, from anatomy to rocks and minerals.`
   - `In 2022 we held our first Ohio State Invitational. It has run every year since, and 36 teams competed in 2023. The ⟨2027⟩ Invitational, on ⟨Saturday, January 23, 2027⟩, will be our ⟨sixth⟩.` ("36" is disputed, see Before launch.)
   - Photo: `photo-oval-spring.jpg`, alt text `The Oval on Ohio State's campus in spring`. [P] `4:3 · club group photo, e.g. officers and volunteers at the invitational`
   - Key facts (label · value · small line): `Founded` · `[Year TBA]` · `Constitution on file since Feb 2021` / `First invitational` · `2022` · `Annual every year since` / `Status` · `OSU-sponsored student organization` / `Membership` · `Open to any Ohio State student` · `No application to join`
   - [P] `Officers to supply: the founding year, who started the club and why, and a real group photo (officers or volunteers at the invitational).`
3. Head: `What makes us different` · `A tournament made by people who competed in one` · `Every part of the invitational, from the tests to the event-day staff, comes from Ohio State students.`

   | Icon | Title | Text | Link |
   |---|---|---|---|
   | pencil | Student-written tests | Every test at the invitational is written and reviewed by OSU students who know the event well, often because they competed in it themselves. | See past tests → Past Tests & Results |
   | graduation cap | Science Olympiad alumni | Many of our members competed in high school. We remember what makes a tournament fair, well run and worth the drive, and we build ours around that. | Meet the officers → Our Team |
   | users | Run entirely by students | Planning, fundraising, test writing and event-day staffing are all handled by student committees, with support from a faculty advisor. | What we do → What We Do |
4. Head: `What we value` · `The principles behind our work` (no intro line). Each Text module: the title on its own line set to **Heading 3** (the Body editor's paragraph dropdown), then the sentence as a normal paragraph:
   - `Fair competition` / `Every test is checked for accuracy and balance before it reaches a competitor.`
   - `Students first` / `We plan every decision, from the schedule to the venue, around the competitors and their coaches.`
   - `Giving back` / `Science Olympiad shaped many of us. Running a tournament is how we return the favor.`
   - `Open to everyone` / `Any Ohio State student can join, from any major. Experience helps, but is not required.`
   - Row 3 [P]: `Draft wording: officers to confirm these values`
5. CTA: H2 `Meet the people behind the tournament` · text `Our officers and committee leads plan the invitational each year.` · buttons `Our team` → Our Team, `Join the club` → Get Involved.

**Page details**
- **Mission statement** (Text module → Design → Text): Font **New - Heading Font**, Weight **Medium (500)**, Size **38px** (tablet **30px**, phone **25px**), Line Height **1.3em**, Text Color **New - Ink**, Text Alignment **center**. Design → Sizing: Max Width **900px**, Module Alignment **center**. Section → Design → Spacing → Padding: top **96px**, bottom **100px** (phone **68px** / **72px**).
- **Values:** the numbers 01–04 and the dark rule above each value are drawn by the CSS, in order. To add a value, duplicate a Text module (⧉); the numbers renumber themselves. Keep the yellow note in its **own row** (row 3): inside the grid it would get a number.

**📸 Checkpoint 1:** the live page (Exit → View), desktop full page and phone (builder phone preview is fine, but also check the real page on your phone). Compare with `about.html`.

**Typed season facts:** story paragraph 3 (year, date, "sixth", "36 teams in 2023").

---

## Step 2: What We Do (50 min)
**Where:** Pages list → hover **What We Do** → **Edit With Divi**. Prototype: `about-what-we-do.html`.

**Recipe** with: subtab bar **New - Subtab bar: About** · banner image variable **New - Banner: About** · title `What We Do` · subtitle `The invitational, test writing, volunteering, and outreach.`

| # | Section | Divi structure | Recipe / preset / class |
|---|---|---|---|
| 1 | Activities | **New - Section**. Row 1: Head. Rows 2–5: one **[split]** per activity (photo column + text column) | Rows 3 and 5 are flipped (below). Rows 3–5: Design → Spacing → Margin Top **112px** (tablet **88px**, phone **72px**) |
| 2 | Our year | **[Surface]** → Head → **[so-steps]**, 4 steps | Each step gets a "when" label (below) |
| 3 | CTA | **[so-cta-band]** | |

**Inside each activity's text column**, top to bottom:
1. Text with class `so-kicker` (the "01 · …" label).
2. **H3**, then Design → Title Text → Font Size **34px** (tablet **30px**, phone **26px**).
3. The text, then the extras listed per row.

**Copy**
1. Head: `What we do` · `Four ways we support Science Olympiad` · `Our year runs on one tournament we host, one we help staff, the tests behind them, and outreach to students in Central Ohio.`

   **Row 2 (01):** photo `photo-rpac.jpg` (alt empty) [P] `4:3 · teams competing at the invitational, e.g. a build event or the awards ceremony`
   - Kicker `01 · Our tournament` · H3 `Running the Ohio State Invitational`
   - Body: `Each January we host a full day of Division C competition on Ohio State's campus. Members plan the schedule, book rooms, train volunteers and run every event, from impound in the morning to the awards ceremony.`
   - **[so-kv]**, 2 columns: `Next invitational` · ⟨`Saturday, January 23, 2027`⟩ / `Events` · `23 per tournament`
   - Buttons in one column with class `so-btn-duo`: `Invitational details` (preset **New - Button Red**) → Invitational; `Register a team` (preset **New - Button Outline**) → link {New - Registration Form} ↗

   **Row 3 (02, flipped):** photo `photo-university-hall.jpg` [P] `4:3 · test writers at a meeting, or students taking a written test`
   - Kicker `02 · Our tests` · H3 `Writing and reviewing tests`
   - Body: `Every invitational test is written by our members. Test writers apply and interview for an event, and need experience in it or a strong grounding in its subject.`
   - **[checklist]**: `Drafted over the fall from the season's official rules` [P] `Placeholder timing` / `Reviewed for accuracy and difficulty before tournament day` [P] `Placeholder: confirm review steps` / `Shared with answer keys afterward, so any team can practice with them`
   - Links: `Become a test writer` → Get Involved, `Past tests` → Past Tests & Results

   **Row 4 (03):** photo `photo-mirror-lake.jpg` [P] `4:3 · club members volunteering at the Ohio State Tournament`
   - Kicker `03 · The state tournament` · H3 `Volunteering at the Ohio State Tournament`
   - Body: `The Ohio Science Olympiad State Tournament is held at Ohio State each spring. Our members volunteer there, so the students we meet in January can compete at the next level.`
   - **[so-kv]**, 2 columns: `⟨2027⟩ state tournament` · ⟨`Saturday, April 17, 2027`⟩ · `At The Ohio State University` / `Roles` · `Event staff and supervisors` · `Plus remote test reviewers`
   - Muted, Font Size **15.5px**: `Ohio State also hosts the 2027 National Tournament, on May 14–15.`
   - Links: `Volunteer with us` → Volunteer, `Ohio Science Olympiad volunteers` → `https://ohso.osu.edu/participate/volunteer` ↗

   **Row 5 (04, flipped):** photo `about-thompson.jpg` [P] `4:3 · an outreach session or seminar with students`
   - Kicker `04 · Outreach` · H3 `Seminars and STEM outreach`
   - Body, 2 paragraphs: `Our outreach committee connects competitors with Ohio State researchers. In early 2021 we hosted four online seminars with OSU faculty and the Byrd Polar and Climate Research Center, on Anatomy and Physiology, Forensics, Chemistry Lab, and Rocks and Minerals.` / `We also plan STEM activities for younger students in Central Ohio, led by our members and volunteers.` [P] `Placeholder: confirm current outreach`
   - [P] (the prototype's yellow "Needs confirmation" box): `Needs confirmation: cadaver lab. A cadaver lab session for Anatomy and Physiology students has been mentioned as an outreach activity. The club's role in it is not confirmed. Officers should confirm or remove this before launch.`
   - Link: `Join the outreach committee` → Get Involved
2. Head: `Our year` · `How a season comes together`

   | When label | Title | Text |
   |---|---|---|
   | Fall [P] `Placeholder` | Recruit and write | New members join committees, and test writers start drafting for the season's events. |
   | January | Host the invitational | High school teams compete on campus for a full day. |
   | April | Staff the state tournament | Members volunteer at the Ohio State Tournament, held at Ohio State. |
   | Spring semester | Elect new officers | Officer applications and elections are held each spring to plan the next season. |
3. CTA: `Help run next season's tournaments` · `Join a committee as an OSU student, or volunteer for a single tournament day.` · `Join the club` → Get Involved, `Volunteer` → Volunteer.

**Page details**
- **Flipped rows (3 and 5).** Put the photo in the **first** column on every row, so on phones every photo comes first, like the prototype. Then, on rows 3 and 5 only:
  1. Row → **Advanced → Attributes**: change the class value from `so-split` to `so-split so-wd-flip`.
  2. That's all. On desktop the CSS moves the photo to the right and mirrors its red frame; on tablet and phone the photo stays on top. Don't swap the columns by hand.
- **"When" labels on the steps.** Each step is a Text module (H3 + paragraph, per **[so-steps]**). Add the label as a new first line **above** the H3, in the Body's **Text** (HTML) tab: `<p><span class="so-when">January</span></p>`. For "Fall", put the [P] span right after the word, inside the same `<p>`.
- **Two buttons on a light background:** the first is red, the second outlined; the `so-btn-duo` class swaps them on hover (from Phase 2).

**📸 Checkpoint 2:** desktop: the four rows alternate photo left/right with the frame on the outer side. Phone: every photo above its text. Compare with `about-what-we-do.html`.

**Typed season facts:** the "Next invitational" date; the 2027 state tournament year and date; "the 2027 National Tournament, on May 14–15".

---

## Step 3: Impact (60 min)
**Where:** Pages list → hover **Impact** → **Edit With Divi**. Prototype: `about-impact.html`.

**Recipe** with: subtab bar **New - Subtab bar: About** · banner image variable **New - Banner: About** · title `Our Impact` · subtitle `Our reach since the first invitational in 2022, by the numbers.`

| # | Section | Divi structure | Recipe / preset / class |
|---|---|---|---|
| 1 | By the numbers | **New - Section** → Head → **[stats]** (4 Number Counters, preset **New - Stat**) → **[Placeholder]** row | Light version, as **[stats]** builds it by default. "+": below |
| 2 | Year by year | **[Surface]** → **Head (row)** → **[so-table]** → Muted note → **[Placeholder]** | Table Text module class `so-table so-im-table` |
| 3 | Milestones | **New - Section** → 1 row, column structure **2/5 + 3/5** | Row class `so-im-time`. Left: Head, sticky (below). Right: **[so-schedule]** |
| 4 | Coach quote | **[Surface]** → 1 row → Text | Text class `so-im-quote`. The whole section [Hide] |
| 5 | CTA | **[so-cta-band]** | |

**Copy**
1. Head: `By the numbers` · `What five invitationals have added up to` · `Every number below comes from a tournament planned, written and staffed by Ohio State students.`

   | Number | "+" | Title |
   |---|---|---|
   | 5 | no | invitationals held since our first in 2022 |
   | 36 | no | high school teams at the 2023 invitational |
   | 500 | yes | students competing each year |
   | 100 | yes | OSU students helping on tournament day |

   [P] row under the counters: `Placeholder numbers: 500+ and 100+. Also confirm 36 vs 35 teams in 2023 (see OPEN-QUESTIONS.md).`
2. Head (row): eyebrow `Year by year` · H2 `Every Ohio State Invitational` · link `Past tests and results` → Past Tests & Results.
   - Table: paste the HTML below, the way the **[so-table]** recipe pastes a table.
   - Muted, Font Size **15px**: `Each invitational runs 23 events. Figures marked [TBA] are still being collected from past registration records.`
   - [P] `Officers to supply: the dates for 2022, 2024 and 2026, and for every year the number of teams, competitors and volunteers. Team counts are in each year's registration form or Scilympiad results.`
3. Left column: eyebrow `Since we started` · H2 `Milestones` · intro `From a seminar series over Zoom to a full-day tournament on campus each January.` Right column, schedule (when · title · text):
   - `Early 2021` · `First seminar series` · `Four online seminars with Ohio State faculty and researchers, each on a Science Olympiad event.`
   - `Feb 2021` · `Constitution filed` · `Our purpose is set: create competitions for Division C teams and promote STEM through outreach.`
   - `2022` · `First Ohio State Invitational` · `Tests and answer keys for every event are shared afterward for teams to practice with.`
   - `Jan 2023` · `36 teams compete` · `Our second invitational.`
   - `Jan 2025` · `Fourth invitational` · `The awards ceremony is held in person and streamed on Zoom.`
   - `Jan 2027` · `Sixth invitational` · `Set for ⟨Saturday, January 23, 2027⟩.`
   - `Spring 2027` · `State and national tournaments at Ohio State` · `Ohio State hosts the state tournament on April 17 and the national tournament on May 14–15.`
4. Quote Text, in the Body's **Text** (HTML) tab:
   ```html
   <blockquote><p>The tests were clearly written by people who know the events. Our students came home with a better sense of where they stood before regionals.</p></blockquote>
   <p><strong>[Coach name]</strong>, Science Olympiad coach, [High school]</p>
   ```
   **This quote is invented.** The section stays hidden until a coach gives a real quote and permission to use their name.
5. CTA: `Be part of the next one` · `Registration for the ⟨2027⟩ Ohio State Invitational is open.` · `Register your team` → {New - Registration Form} ↗, `Invitational details` → Invitational.

**Year-by-year table HTML.** Paste exactly; the `data-label` parts make the phone layout work, and the `so-im-…` classes do the red "next year" row and the gray [TBA] cells.
```html
<table>
<caption class="screen-reader-text">Ohio State Invitational by year: date, teams, competitors and volunteers</caption>
<thead><tr><th scope="col">Season</th><th scope="col">Date</th><th scope="col">Teams</th><th scope="col">Competitors</th><th scope="col">Volunteers</th><th scope="col">Notes</th></tr></thead>
<tbody>
<tr class="so-im-next"><th scope="row">2027<small>6th annual</small></th><td data-label="Date">Saturday, January 23, 2027</td><td data-label="Teams"><span class="so-im-tag">Registration open</span></td><td class="so-im-tba" data-label="Competitors">Upcoming</td><td class="so-im-tba" data-label="Volunteers">Upcoming</td><td data-label="Notes">Venue to be confirmed</td></tr>
<tr><th scope="row">2026<small>5th annual</small></th><td class="so-im-tba" data-label="Date">[TBA]</td><td class="so-im-tba" data-label="Teams">[TBA]</td><td class="so-im-tba" data-label="Competitors">[TBA]</td><td class="so-im-tba" data-label="Volunteers">[TBA]</td><td data-label="Notes"></td></tr>
<tr><th scope="row">2025<small>4th annual</small></th><td data-label="Date">Saturday, January 25, 2025</td><td class="so-im-tba" data-label="Teams">[TBA]</td><td class="so-im-tba" data-label="Competitors">[TBA]</td><td class="so-im-tba" data-label="Volunteers">[TBA]</td><td data-label="Notes">Awards held in McPherson Lab and streamed on Zoom</td></tr>
<tr><th scope="row">2024<small>3rd annual</small></th><td class="so-im-tba" data-label="Date">[TBA]</td><td class="so-im-tba" data-label="Teams">[TBA]</td><td class="so-im-tba" data-label="Competitors">[TBA]</td><td class="so-im-tba" data-label="Volunteers">[TBA]</td><td data-label="Notes"></td></tr>
<tr><th scope="row">2023<small>2nd annual</small></th><td data-label="Date">Saturday, January 21, 2023</td><td data-label="Teams"><strong>36</strong></td><td class="so-im-tba" data-label="Competitors">[TBA]</td><td class="so-im-tba" data-label="Volunteers">[TBA]</td><td data-label="Notes"></td></tr>
<tr><th scope="row">2022<small>1st annual</small></th><td class="so-im-tba" data-label="Date">[TBA]</td><td class="so-im-tba" data-label="Teams">[TBA]</td><td class="so-im-tba" data-label="Competitors">[TBA]</td><td class="so-im-tba" data-label="Volunteers">[TBA]</td><td data-label="Notes">Tests and answer keys for all events shared publicly</td></tr>
</tbody>
</table>
```
The table's date is typed, not a variable (a table cell can't hold a chip reliably). It's on the yearly list below. When a year's number arrives, replace `[TBA]` and remove `class="so-im-tba"` from that cell. Each new season: copy the 2027 row to the top, change it to the new year, and remove `class="so-im-next"` from the old one.

**Page details**
- **The "+" after 500 and 100:** on those two counters add class `so-stat--plus` (from Phase 4) and keep **Percent Sign: Off** (Content → Elements), like the home page. All four counters: Percent Sign **Off**.
- **Sticky left column (Milestones)**, desktop only:
  1. Select the **left column** → **Advanced → Scroll Effects** → **Sticky Position: Stick to Top**.
  2. Use the same values as the Coach FAQ's side list in phase-5.md (Step 14): **Top Offset** `90px`, **Bottom Sticky Limit** **Row**. If that page ended up with different numbers that worked, use those.
  3. Click the device icon next to Sticky Position: tablet and phone **Do Not Stick**.
  4. If the Coach FAQ's sticky column misbehaved, skip this: it's a nicety.
- **Section 3 row gap:** Row → Design → Layout → Horizontal Gap **64px**.
- **Coach quote** Text: Text Alignment **center**; Sizing → Max Width **880px**, Module Alignment **center**; Body Text **16px**, Color **New - Muted** (the caption line; the CSS styles the quote itself). Then the section → [Hide] (0e).

**📸 Checkpoint 3:** desktop + phone. On the phone the table becomes one block per year with gray labels (Date, Teams…), with no sideways scrolling. Scroll the Milestones on desktop: the heading should stay in view. Compare with `about-impact.html` (the quote is hidden on ours on purpose).

**Typed season facts:** "What five invitationals have added up to"; the four stats; the whole table (dates, "6th annual", "Registration open"); the Jan 2027 and Spring 2027 milestones; the CTA's "2027 … is open".

---

## Step 4: Our Team (60 min)
**Where:** Pages list → hover **Our Team** → **Edit With Divi**. Prototype: `about-team.html`.

**Recipe** with: subtab bar **New - Subtab bar: About** · banner image variable **New - Banner: About** · title `Our Team` · subtitle `Meet the officers and committees who run Science Olympiad at Ohio State.`

| # | Section | Divi structure | Recipe / preset / class |
|---|---|---|---|
| 1 | Officer board | **New - Section**. Row 1: Head + [P]. Row 2: 1 column with 8 Person modules. Row 3: [P] | Row 2's column: classes `so-cards so-cards--4 so-tm-grid` (0g). Each Person: preset **New - Officer** |
| 2 | Committees | **[Surface]** → **Head (row)** → 4 Cards | The cards column: classes `so-cards so-cards--4 so-tm-committees` |
| 3 | Past officers | **New - Section** → **[so-cols-2]**: left text, right 3 Toggles | Toggles: **[FAQ]** |
| 4 | Join pointer | **[so-cta-band]** | |

**Copy**
1. Head: eyebrow `Officer board · 2026–27` · H2 `The students behind the invitational` · intro `Our officers plan the Ohio State Invitational, lead the club's committees, and are the first point of contact for coaches, members and partners. Every officer is a current OSU student.` · [P] `Placeholder names, roles and bios`

   Officer cards (Name is always `Officer Name`; the Body's first line is always `Major · Year`):

   | # | Position | Bio (2nd line of the Body; blank = none) |
   |---|---|---|
   | 1 | President | Competed in Chemistry Lab and Forensics in high school. |
   | 2 | Vice President | Plans the invitational schedule and coordinates the test writers. |
   | 3 | Treasurer | Handles the club budget, registration fees and school payments. |
   | 4 | Secretary | |
   | 5 | Planning Committee Manager | Former Wright Stuff competitor; keeps the event-day plan on track. |
   | 6 | Fundraising Committee Manager | Works with sponsors and university funding offices. |
   | 7 | Marketing Committee Manager | |
   | 8 | Outreach Committee Manager | Runs STEM activities for K–12 students in Central Ohio. |

   The prototype's "12 officers" option adds 4 more: `Test Writing Coordinator` (Sets the test review timeline and pairs writers with events.), `Event Supervisor Coordinator` (Trains event supervisors before tournament day.), `Volunteer Coordinator` (Recruits and schedules tournament-day volunteers.), `Webmaster` (Keeps this website and the event pages up to date.). Add them only if the officers confirm those roles exist.

   Row 3 [P]: `Officers to supply each year: a square headshot for each officer (at least 600 × 600 px, face centered; it is cropped to a circle), plus name, role, major, class year and an optional one-line bio. Confirm the official role titles; the old site did not list them. Officers who prefer not to share a photo can keep the silhouette.`
2. Head (row): eyebrow `Committees` · H2 `Four committees, one tournament` · link `How to join a committee` → Get Involved. Cards (the last line is its own paragraph):

   | Icon | Title | Text | Last line |
   |---|---|---|---|
   | calendar | Planning | Plans and runs the invitational, from the venue and schedule to coordinating test writing. | Led by the Planning Committee Manager |
   | dollar | Fundraising | Secures the funds that make the invitational possible, including sponsorships. | Led by the Fundraising Committee Manager |
   | bullhorn | Marketing | Runs the newsletter and social media, so coaches and members get accurate, timely information. | Led by the Marketing Committee Manager |
   | users | Outreach | Recruits members and volunteers, and plans STEM activities for K–12 students in Central Ohio. | Led by the Outreach Committee Manager |
3. Left: eyebrow `Past officers` · H2 `The boards that came before` · **[lead]** `Each spring the outgoing board moves here, so the students who started and grew the tournament stay on record.`

   Right, 3 Toggles (all closed). Titles `2025–26 officers`, `2024–25 officers`, `Earlier boards`. Body of the first two, in the **Text** (HTML) tab:
   ```html
   <ul class="so-tm-past">
   <li><span>President</span>Officer Name</li>
   <li><span>Vice President</span>Officer Name</li>
   <li><span>Treasurer</span>Officer Name</li>
   <li><span>Secretary</span>Officer Name</li>
   </ul>
   ```
   then [P] `Placeholder names`. Body of `Earlier boards`: `[TBA] Boards back to the first invitational, once the officers confirm the names.`
4. CTA: `Want to help run the next invitational?` · `Core members work on a committee year-round. Science Olympiad experience helps, but isn't required.` · `Join the club` → Get Involved, `Contact the officers` → Contact.

**Page details: the officer card (preset New - Officer)**

Make the preset on card 1, fill in its content, check it, then duplicate it 7 times.
1. In row 2's empty column, add a **Person** module (search `Person`).
2. Make the preset:

   **Make the preset** (top bar on **Desktop** first):
   1. Select the module (hover → ⚙). The panel's top must say its type.
   2. Preset selector at the top of the panel → **Add New Preset**. Never click the ★ or the ⚙ next to "Default".
   3. **Content → Preset Settings → Preset name:** `New - Officer`.
   4. Set everything in the table below. A value like "(Phone: 18px)": hover the setting's name → responsive icon → type it in the **Phone** row.
   5. **Save Preset**. Then fill in the module's content (text, links).

   While editing the preset, set (the group names may differ slightly; 📸🛑 if you can't find one):
   - **Design → Title Text** (the name): Font **New - Heading Font**, Weight **Semi Bold (600)**, Size **21px** (phone **19px**), Color **New - Ink**, Line Height **1.2em**.
   - **Design → Position Text:** Font **New - Body Font**, Weight **Bold (700)**, Size **12.5px** (phone **12px**), Letter Spacing **0.12em**, Font Style **uppercase** (TT), Color **New - Red**.
   - **Design → Body Text:** Font **New - Body Font**, Size **15px** (phone **14.5px**), Color **New - Muted**, Line Height **1.5em**.
   - Text Alignment: **center**. Leave borders, padding and background alone: the CSS draws the card.
   - **Advanced → Attributes:** `class` / **Module** / `so-officer`. It travels with the preset, like `so-card` in New - Card, so every officer card gets it.
   - **Save Preset.**
3. Now the module's **Content:**
   - **Name:** `Officer Name`. **Position:** `President`.
   - **Image:** leave empty. With no photo, the CSS shows a gray silhouette in the circle.
   - **Body:** two lines, each its own paragraph: `Major · Year`, then the bio. (No bio? Leave just the first line.)
   - Social links (if the module has them): leave all empty.
4. **Save**, **Exit**, look at the live page. 📸🛑 **Screenshot the card**, and send me its markup: on the live page press **Ctrl+U**, **Ctrl+F** `so-officer`, and copy about 15 lines from there into a new VS Code file `wp-notes/officer-card-source.html`. The CSS assumes Divi's usual Person markup; this confirms it before you make 7 more.
5. After my OK: hover the card → **⧉ duplicate**, 7 times. Change each copy's Position and Body (table above).

**For future officers (goes into the handoff guide):**
- **New officer next year:** click the card → change Name, Position, Body. Photo: Content → Image → upload a square headshot (600 × 600 px or larger). No photo wanted: leave Image empty and the silhouette shows.
- **Add an officer:** hover any card → ⧉ duplicate → edit the copy. **Remove one:** hover that card → 🗑 (it deletes only that card). **Reorder:** drag cards in **Layers**. The grid re-flows by itself; never add columns.
- **Each spring:** before replacing the cards, duplicate the top Past officers Toggle, rename it (e.g. `2026–27 officers`) and type the outgoing names into its list.

**📸 Checkpoint 4:** desktop (4 cards per row, names lined up even where a role wraps to 2 lines), tablet (2 per row), phone (one per row, silhouette on the left). Compare with `about-team.html` (it shows 8 by default).

**Typed season facts:** the eyebrow "Officer board · 2026–27"; the officer cards; the Past officers toggles (each spring).

---

## Step 5: Get Involved (Join the Club) (60 min)
**Where:** Pages list → hover **Get Involved** → **Edit With Divi**. Prototype: `get-involved.html`.

**Recipe** with: subtab bar **New - Subtab bar: Get Involved** · banner image variable **New - Banner: Get Involved** · title `Join the Club` · subtitle `For OSU students: write tests, plan the tournament, and stay close to Science Olympiad.`

| # | Section | Divi structure | Recipe / preset / class |
|---|---|---|---|
| 1 | Why join | **New - Section** → **[split]**, photo **left** | Text column: eyebrow, H2, Body, **[checklist]**, note, Button **New - Button Outline** |
| 2 | What members do | **New - Section** → Head → 3 Cards with a kicker | Each Blurb: extra class `so-card--kicker` |
| 3 | Committees | **[Surface]** → Head → 4 Cards (`so-cards so-cards--4`) → **[Placeholder]** | Placeholder row: Margin Top **40px** |
| 4 | Time commitment | **New - Section**. Row 1: Head. Row 2: **[so-kv]** 4 columns. Row 3: **[so-cols-2]** | Row 3: class `so-jn-year`, Margin Top **64px** (tablet **48px**) |
| 5 | How to join + Meetings | **[Surface]**, section id `jn-join` (0d). Row 1: Head. Row 2: **[so-steps]** 4. Row 3: H3 + **[so-kv]** 4 | Row 3: Margin Top **72px** (phone **56px**) |
| 6 | CTA | **[so-cta-band]** | |

**Copy**
1. Photo `page-thompson-dome.jpg`, alt `Inside Thompson Library on Ohio State's campus` [P] `4:3 · members at a general body meeting`
   - Eyebrow `Why join` · H2 `Stay part of Science Olympiad after high school`
   - Body: `Our members are OSU students who build a full Division C tournament each year. Many of us competed in Science Olympiad; others simply enjoy science and want to help high school students do the same.`
   - Checklist: `Write an original test for an event you know well` / `Plan and run the Ohio State Invitational on campus` / `Stay connected to the competition you grew up with` / `Meet OSU students across majors who share your interests`
   - Note Text: `Science Olympiad experience helps, but it is not required to join.` Design → Text: Size **16px**, Weight **Semi Bold (600)**, Color **New - Ink**.
   - Button `How to join` → link `#jn-join`
2. Head: `What members do` · `Three ways to help on tournament day` · `Most members take on one or more of these roles for the Invitational. You choose the ones that fit your schedule.`

   | Icon | Kicker | Title | Text | Link |
   |---|---|---|---|---|
   | pencil | Fall semester | Test writer | Write the test for one event, then revise it with feedback from our test-writer coordinators, who review every draft for length and quality. Test writers should know the event or its subject well. | How test writers are chosen → FAQ page + `#sf-tests` at the end of the address |
   | clipboard | Tournament day | Event supervisor | Run one event on the day of the competition: check in teams, give the test or judge the build, and score the results. Supervisors are trained before the tournament. | See tournament-day roles → Volunteer |
   | users | Tournament day | Volunteer | Proctor tests, guide teams between buildings, and help at check-in, at our Invitational and at the Ohio State Tournament. No experience is needed, and training is provided. | Volunteer roles → Volunteer |

   The kicker is the **first paragraph of the Blurb's Body** (then the text as the second paragraph); class `so-card--kicker` moves it above the title.
3. Head: `Committees` · `Year-round work behind the tournament` · `Members who want a larger role join a committee, which meets on its own between general meetings. Each committee has a manager.`

   | Icon | Title | Text |
   |---|---|---|
   | calendar | Planning | Plans and runs the Invitational: rooms, the schedule, the test-writing timeline, and the logistics of the day itself. |
   | dollar | Fundraising | Secures the funds that make the tournament possible, through sponsors, grants, and university funding. |
   | bullhorn | Marketing | Runs our Instagram, newsletter, and website, so coaches and students get clear, accurate information. |
   | graduation cap | Outreach | Recruits members and volunteers, and organizes seminars and STEM activities for students in Central Ohio. |

   [P] `Officers: confirm the committees. These four come from our 2021 membership page. The current constitution lists coordinator roles instead (test writing, event supervisors, build events, volunteers, social media, outreach). Keep the committees, rename them, or replace this section with those roles.`
4. Head: `Time commitment` · `Take on as much as you have time for` · `You tell us how involved you want to be when you join, and we match you with tasks to fit. You can change that at any point in the year.`
   - Key facts: `General member` · `2 meetings a semester` · `The minimum to stay an active member.` / `Committee member` · `1–2 hours a week` [P] `Placeholder` · `Committee meetings and tasks.` / `Test writer` · `10–15 hours per test` [P] `Placeholder` · `Spread over the fall semester.` / `Tournament day` · `One Saturday` · `About 7:00 AM to 5:00 PM.` [P] `Placeholder times`
   - Row 3, left column: H3 `A typical year`, then schedule: `September` · `First general meeting` · `Learn about the club, fill out the interest form, and pick your roles.` / `Sept – Dec` · `Tests are written` · `Test writers draft and revise; committees plan the tournament.` / `January` · `The Ohio State Invitational` · `⟨Saturday, January 23, 2027⟩, on campus.` / `Spring` · `Ohio State Tournament` · `Members volunteer at the state tournament, and officers for next year are elected.` Then Muted, Size **14.5px**: `Months are approximate.` [P] `Placeholder timeline: officers to confirm`
   - Row 3, right column (Design → Spacing → Padding Top **48px**, tablet/phone **0**): Image `photo-mirror-lake.jpg`, alt empty, class `so-jn-photo` [P] `16:10 · test writers reviewing a draft together`; then **[so-callout]** (its charcoal "info" version, if the recipe has one), Margin Top **24px**: `Busy semester?` / `Membership has no fixed term. You can join at any point in the year and step back when you need to. Just let the officers know.`
5. Head: `How to join` · `Joining takes four steps` · `Membership is open to every OSU student, with no application and no dues.`

   | Title | Text | Link |
   |---|---|---|
   | Find us on Student Life | Our listing in the OSU student-organization directory shows our officers, advisor, and constitution. | Open the listing → `https://activities.osu.edu/involvement/student_organizations/find_a_student_org?i=6610` ↗ |
   | Fill out the interest form | Tell us which roles interest you and how much time you have. You can also email us instead. | Interest form → `#` for now (a link inside text is typed; put the real form address here when officers send it) [P] `Placeholder link` |
   | Come to a general meeting | Meet the officers and other members, and hear what the club is working on this semester. | |
   | Pick your roles | Sign up to write a test, supervise an event, volunteer, or join a committee. | |

   Row 3: H3 `Meetings`, then key facts: `Day & time` · `Mondays, 5:30 PM` · `As listed with Student Life.` / `How often` · `Every other week` [P] `Placeholder` · `At least two general meetings a semester.` / `Location` · `[TBA], Columbus campus` · `Room posted before each meeting.` / `Updates` · `Email and Instagram` · `Day-to-day updates on Slack.`
6. CTA: `Ready to join?` · `Fill out the interest form and we will send you the details for the next general meeting. Questions first? Email us or read the Student FAQ.` · `Fill out the interest form` → {New - Interest Form} [P link], `Read the Student FAQ` → FAQ (under Get Involved).

**Page details**
- **The anchor:** Section 5 → Advanced → Attributes → name `id`, value `jn-join` (the 🛑 from 0d). The "How to join" button and the Student FAQ both link here.
- The committees here and on Our Team say nearly the same thing. They're built twice for now, as in the prototype; see "Duplicates" at the end.

**📸 Checkpoint 5:** desktop + phone, plus: click **How to join**. The page should scroll to section 5 with its heading visible below the sticky header. Compare with `get-involved.html`.

**Typed season facts:** the January date in "A typical year"; "Mondays, 5:30 PM"; the time figures in Key facts.

---

## Step 6: Volunteer (60 min)
**Where:** Pages list → hover **Volunteer** → **Edit With Divi**. Prototype: `get-involved-volunteer.html`.

**Recipe** with: subtab bar **New - Subtab bar: Get Involved** · banner image variable **New - Banner: Get Involved** · title `Volunteer` · subtitle `Help run a tournament day, at our invitational in January or the Ohio State Tournament in April.`

| # | Section | Divi structure | Recipe / preset / class |
|---|---|---|---|
| 1 | Two tournaments | **New - Section**. Row 1: Head. Row 2: 2 columns (1/2 + 1/2), Horizontal Gap **24px**. Row 3: **[so-callout]** | Panels: Column settings below (State column: class `so-vo-tourney--state`). Row 3: Margin Top **32px**, callout Max Width **880px** |
| 2 | Roles | **[Surface]** → Head → 6 Cards (one `so-cards` column, 3 per row) → **[Placeholder]** | Cards 1–5: class `so-vo-role`. Card 6: class `so-vo-any` |
| 3 | What to expect | **New - Section** → **[split]**, photo left | Text column: eyebrow, H2, Body, **[checklist]**, Button **New - Button Outline** |
| 4 | How to sign up + key dates | **[Surface]**, section id `vo-signup`. Row 1: Head. Row 2: **[so-steps]** 4. Row 3: H3 + **[so-schedule]** | Row 3: class `so-vo-dates`, Margin Top **80px** (phone **56px**) |
| 5 | CTA | **[so-cta-band]** with **one** button | |

**Each tournament column (Column settings, both columns):** Background **New - White**; Border: all sides **1px New - Line**, top side **4px New - Red** (State column: top **New - Second**); Rounded Corners **0 0 6px 6px**; Box Shadow: custom, Horizontal **0**, Vertical **12px**, Blur **32px**, Spread **-12px**, Color `rgba(16,24,40,0.22)`; Padding **36px 36px 32px** (phone **28px 22px 26px**). The State column also gets class `so-vo-tourney--state` (it turns the kicker charcoal).

**Inside each column**, top to bottom: Text class `so-kicker` · **H3** with Title Text Size **30px** (tablet **27px**, phone **24px**) · the date: a Text module that is **only** the date variable, Design → Text: **New - Heading Font**, **600**, **19px**, Color **New - Red** (State column: **New - Second**) · Muted text · Text class `so-vo-facts` (HTML below) · the sign-up pieces.

**The "Sign-up opens" note** (`so-vo-soon` Text) is Divi settings only: Background **New - Surface**; Border left **3px New - Line**; Rounded Corners **0 6px 6px 0**; Padding **14px 18px**; Text Size **15.5px**, Color **New - Muted**.

**Copy**
1. Head: `Two tournaments` · `Volunteer at one tournament or both` · `Each season, OSU students staff two Science Olympiad tournaments on campus. Sign-up is separate for each, so you can choose one or help at both.`

   **Invitational column:** kicker `Hosted by our club` · H3 `Ohio State Invitational` · date {New - Invitational Date} · text `Our own tournament for high school (Division C) teams. We write every test, run every event, and need volunteers in every role on this page.` · facts:
   ```html
   <dl>
   <div><dt>Where</dt><dd>Ohio State campus, building [TBA]</dd></div>
   <div><dt>Roles</dt><dd>All roles below</dd></div>
   <div><dt>Sign-up</dt><dd>Through our volunteer form</dd></div>
   </dl>
   ```
   - Button **New - Button Red** `Sign up for the Invitational` → {New - Volunteer Form} ↗ [P] `Placeholder form link`
   - Text class `so-vo-soon` [Hide]: **Sign-up opens [Month TBA].** `Check back, or follow` @osu.scioly (link `https://www.instagram.com/osu.scioly/` ↗) `for the announcement.`

   **State column:** kicker `Hosted by Ohio Science Olympiad` · H3 `Ohio State Tournament` · date {New - State Tournament Date} · text `The state championship for Ohio's middle and high school teams, held at Ohio State. Ohio Science Olympiad runs the tournament, and our members help staff it.` · facts: same HTML with `Where` · `The Ohio State University` / `Roles` · `Proctor, runner, check-in` [P] `To confirm` / `Sign-up` · `Through our club or directly with Ohio Science Olympiad`
   - Button **New - Button Outline** `Sign up for the State Tournament` → `#` [Hide]
   - Text class `so-vo-soon`: **Sign-up opens [Month TBA].** `We'll post the form here once Ohio Science Olympiad sets its volunteer deadline.`
   - Link: `Ohio Science Olympiad volunteer page` → `https://ohso.osu.edu/participate/volunteer` ↗

   Row 3 callout (charcoal "info" version): `Also at Ohio State in 2027: the National Tournament` / `Ohio State hosts the National Science Olympiad Tournament on May 14–15, 2027. It is organized separately and recruits its own volunteers; see` Ohio Science Olympiad (link `https://www.ohso.osu.edu/` ↗) `for details.`
2. Head: `Volunteer roles` · `Find a role that fits` · `Most roles need no Science Olympiad experience. Each card lists what the role involves, the time it takes, and which tournaments it applies to.`

   | Icon | Title | Text | Time line | Tournaments |
   |---|---|---|---|---|
   | clipboard | Event supervisor | Runs one event for the day: sets up the room, briefs proctors, keeps time, and answers teams' questions. Usually writes or co-writes that event's test. | Tournament day, plus test preparation in the fall | Invitational |
   | pencil | Test writer / grader | Writes or reviews an exam and its answer key before the tournament, then helps grade and check scores on the day. A good fit if you know an event well. | A few hours a week, October to January | Invitational |
   | stopwatch | Proctor | Helps an event supervisor run test sessions: checks teams into the room, hands out and collects tests, and keeps time and order. | Tournament day, about 8 hours | Invitational, State Tournament |
   | route / arrows | Runner / general volunteer | Carries score sheets and supplies between event rooms and headquarters, directs teams around the building, and fills gaps wherever help is needed. | Half day or full day | Invitational, State Tournament |
   | user check | Check-in | Greets coaches in the morning, hands out team packets, and staffs the help desk for questions during the day. | Morning shift, about 4 hours | Invitational, State Tournament |

   Every time line gets [P] `Placeholder`. Body of a role card, in the **Text** (HTML) tab (this one is the Proctor):
   ```html
   <p>Helps an event supervisor run test sessions: checks teams into the room, hands out and collects tests, and keeps time and order.</p>
   <p class="so-vo-time">Tournament day, about 8 hours</p>
   <ul class="so-vo-where"><li>Invitational</li><li>State Tournament</li></ul>
   ```
   Card 6 (class `so-vo-any`, icon: question): title `Not sure which role?` · text `Choose "Any role" on the sign-up form. We'll place you where you're needed and tell you exactly what to do before the day.` · link `How sign-up works` → `#vo-signup`

   [P] `Officers to confirm: time commitments for each role, and which roles OSU volunteers fill at the State Tournament (Ohio Science Olympiad lists its own roles as event supervisor, event staff and event reviewer).`
3. Photo `photo-university-hall.jpg`, alt `University Hall on Ohio State's campus` [P] `4:3 · volunteers in matching shirts at the check-in desk`
   - Eyebrow `What to expect` · H2 `We'll prepare you for the day` · Body `Volunteers are mostly OSU students from any major. Alumni and community members are welcome too.`
   - Checklist, the bold part bold, each item with [P] `Placeholder`: **Training before the tournament**`, in person or online, so you know your role` / **Lunch and snacks** `on tournament day` / **A volunteer t-shirt** `to wear on the day` / **A record of your hours** `for service requirements, on request`
   - Button `Read the Student FAQ` → FAQ (under Get Involved)
4. Head: `How to sign up` · `Four steps to tournament day`. Steps: `Choose a tournament` · `Use the sign-up button for the Invitational, the State Tournament, or both.` / `Fill out the form` · `Tell us your availability and any roles you'd prefer. It takes about five minutes.` / `Get your assignment` · `We email your role, building and report time about two weeks ahead.` [P] / `Attend training` · `A short session the week before covers your role and the day's schedule.` [P]

   Row 3: H3 `Key dates, 2026–27 season` (Title Text Size **22px**), then the schedule. Build it with **[so-schedule]**; then, in its HTML, add a tag at the end of each title and the class `so-vo-day` on the two tournament days:

   | When | Title | Tag | Text | Day? |
   |---|---|---|---|---|
   | [November TBA] | Invitational volunteer sign-up opens | Invitational | Test writers are recruited earlier, at the start of fall semester. [P] | |
   | [Early Jan TBA] | Role assignments sent | Invitational | Check your OSU email for your role and report time. | |
   | [Mid Jan TBA] | Volunteer training | Invitational | (none) | |
   | ⟨Jan 23, 2027⟩ | Ohio State Invitational | Invitational | Saturday, all day on Ohio State's campus. | yes |
   | [February TBA] | State Tournament sign-up opens | State | Ohio Science Olympiad has not yet set its 2027 volunteer deadline. | |
   | Apr 17, 2027 | Ohio State Tournament | State | Saturday, at The Ohio State University. | yes |

   Tags: `<span class="so-vo-tag">Invitational</span>` and `<span class="so-vo-tag so-vo-tag--state">State</span>`, inside the title's `<strong>…</strong>` after the words. Day rows: the `<li>` becomes `<li class="so-vo-day">`. The dates are typed (yearly list).
5. CTA: `Questions about volunteering?` · `Email us and an officer will get back to you.` · one button `Email us` → `mailto:osuscienceolympiad@gmail.com?subject=Volunteering%20question` (typed, because of the subject line). The CTA band comes with two buttons: delete the **second** Button module (hover it → 🗑) and remove the class `so-btn-duo` from that column, so the single button keeps its normal **New - Button On Dark** look (📸 it; the prototype's is white-filled, tell me if yours is only outlined).

**Page details: sign-up status** (the prototype's "Sign-up status" option). The default, built above, is **"Invitational only"**. To switch later, use [Hide] (0e) on these modules:

| Status | Invitational column | State column |
|---|---|---|
| Not open yet | hide the button, show the `so-vo-soon` note | hide the button, show the note |
| **Invitational only** (now) | show the button, hide the note | hide the button, show the note |
| Both open | show the button, hide the note | show the button, hide the note |

Phase 7 can make these switch by date (Conditions). When a real form exists, put its link in the variable **New - Volunteer Form** and remove the [P].

**📸 Checkpoint 6:** desktop + phone. The two panels: red top edge on the left, charcoal on the right. On the phone they stack, and the facts' labels sit above their values. Compare with `get-involved-volunteer.html` (its default is also "Invitational only").

**Typed season facts:** "Key dates, 2026–27 season" and every date in it; the National Tournament callout ("May 14–15, 2027"). The two panel dates are variables.

---

## Step 7: Sponsor Us (60 min)
**Where:** Pages list → hover **Sponsor Us** → **Edit With Divi**. Prototype: `get-involved-sponsor.html`.

**Recipe** with: subtab bar **New - Subtab bar: Get Involved** · banner image variable **New - Banner: Get Involved** · title `Sponsor Us` · subtitle `Support a Science Olympiad tournament for Ohio high school teams, run entirely by OSU students.`

| # | Section | Divi structure | Recipe / preset / class |
|---|---|---|---|
| 1 | Why sponsor | **New - Section**. Row 1: **[split]**, photo left. Row 2: **[so-kv]** 4 columns | Row 2: Margin Top **88px** (tablet **64px**, phone **48px**). Button **New - Button Red** |
| 2 | Where funds go | **[Surface]**. Row 1: **[so-cols-2]**, Align Items **center**. Row 2: **[Placeholder]** | Left: eyebrow, H2, **[lead]**, **[so-callout]** (info version). Right column: class `so-sp-bars` |
| 3 | Sponsorship levels | **New - Section** → Head → Text `so-sp-draft` → 3 **[Card]** → Text `so-sp-inkind` | Cards: class `so-sp-tier` (middle one `so-sp-tier so-sp-tier--mid`) |
| 4 | Sponsor wall | **[Surface]**: Row A "Become our first sponsor" (shown). Rows B1–B3 "Thank you" (all [Hide]) | Row A class `so-center`, Max Width **640px**. Details below |

**Copy**
1. Photo `photo-rpac.jpg`, alt `The RPAC on Ohio State's campus` [P] `4:3 · awards ceremony, teams on stage with medals`
   - Eyebrow `Why sponsor` · H2 `Put your support where Ohio's STEM students compete`
   - Body: `Each January, the Ohio State Invitational brings high school Science Olympiad teams and their coaches to campus for a full day of competition. OSU students write every test and run every event. Sponsorship helps us keep the tournament well supplied and affordable for schools.`
   - Checklist: `Reach high school STEM students, coaches and families from schools across Ohio` / `Support an event planned and staffed entirely by OSU student volunteers` / `Show your organization's commitment to science education in Ohio`
   - Button `Get in touch` → `mailto:osuscienceolympiad@gmail.com?subject=Sponsorship%20inquiry`
   - Key facts: `Next tournament` · ⟨`Saturday, January 23, 2027`⟩ / `Edition` · `⟨6th⟩ annual Invitational` / `Teams` · `36` · `competed in 2023` / `Events` · `23` · `at each tournament`
2. Eyebrow `Where funds go` · H2 `What sponsorship pays for` · lead `We are a student organization with no paid staff. Sponsorship pays for the things teams see and use on the day of the tournament.`
   - Callout (charcoal "info" version; on a gray section it turns white by itself): `Need our W-9 or payment details?` / `Our W-9 is available on request.` Email us (link `mailto:osuscienceolympiad@gmail.com?subject=W-9%20request`) ` and we'll send it directly.` **Never upload the W-9 to the Media Library**: files there are public by URL.
   - Right column: Text, Font **New - Heading Font**, **600**, **19px**: `Planned budget, 2027 Invitational` [P] `Placeholder breakdown`; then a **Bar Counters** module (details below).
   - Row 2 [P], Margin Top **48px**: `Officers to supply: the real budget breakdown, how sponsors pay (check, OSU account, online), and whether gifts are tax-deductible. Don't state that they are until it's confirmed.`
3. Head: `Sponsorship levels` · `Ways to support the Invitational` · `Any amount helps. We're glad to shape a sponsorship around what your organization wants to support.`
   - Text class `so-sp-draft`, Margin Bottom **28px**, with these Divi settings: Background **New - White**, Border **2px dashed** color `#BFC1C3`, Rounded Corners **6px**, Padding **16px 22px**, Text Color **New - Muted**. Text: **Example levels only.** ` These are not current offers. Amounts and benefits will be set by our officers before we accept sponsors.`
   - Tier cards: **no icon** (Use Icon off, no image). **Title** = the tier name. **Body** in the Text (HTML) tab, e.g. the first:
     ```html
     <span class="so-sp-flag">Example</span>
     <p class="so-sp-amt">$[TBA]</p>
     <ul class="so-sp-perks"><li>Name listed on this page</li><li>Thank-you post on our Instagram</li></ul>
     ```
     | Title | Perks |
     |---|---|
     | Supporter | Name listed on this page · Thank-you post on our Instagram |
     | Partner (middle) | Everything in Supporter · Logo on this page and in the tournament program · Logo on volunteer t-shirts |
     | Presenting sponsor | Everything in Partner · Recognition at the awards ceremony · Option to table or speak at the tournament |
   - Text class `so-sp-inkind`, Muted, Max Width **760px**, Margin Top **32px**: **In-kind gifts are welcome too.** ` Printing, lab and build supplies, food for volunteers, or prizes for teams all go directly into tournament day.`
4. **Row A** (all modules centered; Text Alignment center):
   - Text (HTML tab), Margin Bottom **40px**: `<div class="so-sp-ghosts" aria-hidden="true"><span></span><span>Your logo here</span><span></span></div>`
   - Eyebrow `Our sponsors` · H2 `Become our first sponsor`
   - Muted, Size **18px** (phone **17px**): `We're building our sponsor program for the ⟨2027⟩ Invitational. Your organization's logo would be the first one here, on the page coaches and students visit to plan their tournament day.`
   - Button **New - Button Red** `Get in touch` → the Sponsorship mailto above. Module Alignment center; on phone, Button → Design → Sizing → Width **100%**.

   **Row B1** [Hide], class `so-center`: eyebrow `Our sponsors` · H2 `Thank you to our sponsors` · Muted `These organizations make the Ohio State Invitational possible.`
   **Row B2** [Hide]: 1 column with class `so-sp-wall`, holding one Blurb per sponsor, each with class `so-sp-logo` (details below).
   **Row B3** [Hide]: Muted, centered, Margin Top **40px**: `Interested in sponsoring?` + link `Get in touch` (Sponsorship mailto).

**Page details**
- **Bar Counters** (the budget bars):
  1. Add a **Bar Counters** module (search `Bar`). In its Content tab, it holds one item per bar (📸🛑 the first time you add an item, if it looks different).
  2. The right column itself (Column settings): Background **New - White**, Border **1px New - Line**, Rounded Corners **6px**, Box Shadow: custom, Horizontal **0**, Vertical **12px**, Blur **32px**, Spread **-12px**, Color `rgba(16,24,40,0.22)`, Padding **36px** (phone **26px 20px**), class `so-sp-bars`.
  3. Four items, **Title** · **Percent**: `Awards and medals · 35%` · `35` / `Event supplies and build materials · 30%` · `30` / `Printing tests and score sheets · 20%` · `20` / `Volunteer meals and t-shirts · 15%` · `15`.
  4. The percentage is typed into the title on purpose: the CSS draws thin bars (10px), too thin to show a number inside. If there's a **Use Percentages** switch, turn it **Off**.
  5. The CSS draws thin bars, red and charcoal alternately.
- **Sponsor wall (when the first sponsor signs):**
  1. Un-hide rows B1–B3 (0e), and hide row A.
  2. The Blurb in row B2: Content → **Image**: upload the sponsor's logo (Use Icon **off**). **Title**: the sponsor's name. **Title Link URL** (or Module Link): the sponsor's website ↗.
  3. More sponsors: hover the Blurb → ⧉ duplicate → change logo, name and link. Wall layout: 4 per row on desktop, 3 on tablet, 2 on phone, always centered. With exactly one sponsor, its tile is shown wider. Never fill it with sample logos.
- **The tiers** are clearly labeled examples, per the prototype. Whether to show them before they're final is an open question (OPEN-QUESTIONS.md, Volunteering and sponsors). Hiding all three: [Hide] the Head row, the draft notice, the cards row and the in-kind note.

**📸 Checkpoint 7:** desktop + phone. The wall area shows "Become our first sponsor" with three dashed boxes. Also one screenshot **in the builder** of rows B1–B3 (faded, hidden). Compare with `get-involved-sponsor.html` (its default is also "None yet").

**Typed season facts:** the "Next tournament" date; "6th annual Invitational"; "36 · competed in 2023"; "Planned budget, 2027 Invitational"; "the 2027 Invitational" in Become our first sponsor.

---

## Step 8: Student FAQ (45 min)
**Where:** Pages list → hover **FAQ** (the one under Get Involved, not the Invitational one) → **Edit With Divi**. Prototype: `get-involved-faq.html`.

**Recipe** with: subtab bar **New - Subtab bar: Get Involved** · banner image variable **New - Banner: Get Involved** · title `Student FAQ` · subtitle `Joining, time commitment, test writing and volunteering: answers for OSU students.`

**This page is built exactly like the Coach FAQ** (Invitational → FAQ, in phase-5.md), with the same classes (`so-fq-…`). Its CSS is in `05-pages-invitational.css`, so this page needs no CSS of its own. If phase-5.md's Coach FAQ steps differ from the outline below, follow phase-5.md and just swap in this page's text.

| # | Section | Divi structure | Recipe / preset / class |
|---|---|---|---|
| 1 | FAQ | **New - Section**. Row 1: the intro (**[lead]**). Row 2: columns **1/4 + 3/4**, as on the Coach FAQ | Intro Text: class `so-fq-intro`. Left column: one Text with class `so-fq-side`, sticky as on the Coach FAQ. Right column: the groups |
| 2 | Still have a question? | **[so-cta-band]** | |

**Left column:** one Text module, class `so-fq-side`, in the **Text** (HTML) tab. The CSS styles its first paragraph as the "Topics" title, the list as the topic links (pills on tablet/phone), and the paragraph after the list as the gray help box (hidden on tablet/phone):
```html
<p>Topics</p>
<ul>
<li><a href="#sf-joining">Joining the club</a></li>
<li><a href="#sf-time">Time &amp; commitment</a></li>
<li><a href="#sf-tests">Test writing</a></li>
<li><a href="#sf-volunteering">Volunteering</a></li>
</ul>
<p><strong>Can't find your answer?</strong> Email us and an officer will reply. <a href="mailto:osuscienceolympiad@gmail.com?subject=Student%20question">Email the team →</a></p>
```

**Right column** (the same structure as the Coach FAQ in phase-5.md):
- Set the column's class to `so-fq-main` and its **Vertical Gap** to `0`.
- Per group, put these straight in the column:
  1. The group heading: a **Text** module, preset **New - Group Title**, text set as **Heading 3**, class `so-fq-group-title`, plus an `id` attribute (see 0d).
  2. The group's Toggles (**[FAQ]**, all closed).
- Don't wrap the toggles in a Group module, and don't add `so-faq` by hand: the New - FAQ preset already puts it on each Toggle.

**Copy**
- Row 1 lead: `Answers for OSU students thinking about joining the club or helping on tournament day. For the roles themselves, see` Join the Club (→ Get Involved) `and` Volunteer (→ Volunteer)`.`

**Group `Joining the club`** (id `sf-joining`)
| Question | Answer |
|---|---|
| Do I need Science Olympiad experience? | No. Many members competed in Science Olympiad in middle or high school, but it is not required to join. Members without experience often start as volunteers or on a committee. ¶ Experience does matter for writing a test, since test writers need to know the event or its subject well. |
| Do I need to be a certain major? | No. Membership is open to students in any major. Our events cover biology, chemistry, physics, earth science, engineering and more, so a wide range of backgrounds is useful. |
| Can graduate students join? | Yes. Graduate and professional students are welcome as members, test writers, and volunteers. Under our constitution, officer positions on the executive board are held by undergraduates. |
| Is there a membership fee? | No. There are no membership dues. [P] `Officers to confirm for this year` |
| How do I join? | Fill out our interest form, or email us to say you would like to join. There is no application. We will send you the details for the next general meeting. ¶ link `How to join →` → Get Involved + `#jn-join` |
| Can I join partway through the year? | Yes. You can join at any point in the year. If you want to write a test, join early in the fall, since tests are written in the months before the January tournament. |

**Group `Time & commitment`** (id `sf-time`)
| Question | Answer |
|---|---|
| How much time does it take? | It depends on the roles you take on. When you join, you tell us how involved you want to be, and we match you with tasks to fit. Then a bulleted list: **General member:** at least two general meetings a semester. / **Committee member:** about 1–2 hours a week. [P] / **Test writer:** about 10–15 hours per test, spread over the fall. [P] / **Tournament day:** one Saturday in January, most of the day. |
| Do I have to come to every meeting? | No. To stay an active member, attend at least two general meetings each semester. Committees and test writers may meet more often on their own schedules. |
| When and where are meetings? | General meetings are on Mondays at 5:30 PM, in [TBA]. We post the room before each meeting. [P] `Placeholder location and frequency` |
| What if I get busy partway through the semester? | Let the officers know. Membership has no fixed term, so you can step back and return later. If you have committed to a task, such as a test, tell us early so we can plan around it. |

**Group `Test writing`** (id `sf-tests`)
| Question | Answer |
|---|---|
| How do test writers get chosen? | Test writers apply through a short form that asks about your Science Olympiad experience and which event you would like to write for. Our test-writer coordinators review the applications and may follow up with a short interview. ¶ Applications open in [TBA: month]. [P] `Placeholder: officers to confirm the process and timing` |
| Can I write a test for an event I never competed in? | Yes, if you know the subject well. Test writers should have prior experience in the event or a solid grasp of the concepts it covers, for example from coursework in that field. |
| What support do test writers get? | Our test-writer coordinators review every draft for length and quality and send feedback before the test is final. They also handle printing for tournament day. |
| Can I write with a partner? | [TBA: whether two writers can share one event.] [P] `Placeholder` |

**Group `Volunteering`** (id `sf-volunteering`)
| Question | Answer |
|---|---|
| Can I volunteer without joining the club? | Yes. Any OSU student can volunteer on tournament day without becoming a member. Volunteers sign up separately and are trained before the tournament. ¶ link `Volunteer roles and sign-up →` → Volunteer |
| Which tournaments need volunteers? | Our own Ohio State Invitational in January, and the Ohio State Tournament, the state-level competition held on campus in the spring. |
| Do volunteer hours count for anything? | We keep a record of volunteer hours. [TBA: whether we can confirm hours for service requirements, and how to request a record.] [P] `Placeholder` |

(¶ = start a new paragraph in the Toggle's body.)

- CTA: `Still have a question?` · `Email us at osuscienceolympiad@gmail.com or use the contact page.` · `Email us` → `mailto:osuscienceolympiad@gmail.com?subject=Student%20question`, `Contact page` → Contact.

**Page details**
- On tablet and phone the topics turn into round "pill" links above the questions, and the help box disappears (both from the Coach FAQ's CSS).

**📸 Checkpoint 8:** desktop: scroll down; the Topics column stays in view; click **Test writing**, it jumps to that group with its heading visible. Phone: pills on top, no help box. Also open Join the Club and click the **How test writers are chosen** link: it should land on the Test writing group. Compare with `get-involved-faq.html`.

**Typed season facts:** "Mondays at 5:30 PM" in the meetings answer; the time figures in "How much time does it take?".

---

## Step 9: Contact (60 min)
**Where:** Pages list → hover **Contact** → **Edit With Divi**. Prototype: `contact.html`.

**Contact has no subtab bar and no closing band.**
1. Follow the **Recipe**, but **skip its step 3** (no subtab bar: Contact has no subtabs) and **its step 6** (no closing band). Banner: title `Contact` · line `Questions about the invitational, joining the club, or volunteering. Here is how to reach the right person.` · background image: pick `photo-mirror-lake.jpg` directly (no variable; it's the only Contact banner).
2. Nothing to delete: the layout has neither a subtab bar nor a closing band.

| # | Section | Divi structure | Recipe / preset / class |
|---|---|---|---|
| 1 | Ways to reach us | **New - Section**, Padding top/bottom **72px** → 3 **[Card]** | Each card: extra class `so-ct-card` |
| 2 | Who to contact for what | **[Surface]**. Row 1: Head. Rows 2–6: one per audience, columns **1/4 + 1/2 + 1/4**, Align Items **Center** | Each of rows 2–6: class `so-ct-guide` |
| 3 | Contact form | **New - Section**, id `form`. 1 row, columns **2/5 + 3/5**, Horizontal Gap **72px** (tablet **48px**) | Left: text. Right: Code module class `so-ct-embed` + fallback Text + **[Placeholder]** |

**Copy**
1. Cards:
   | Icon | Title | Text | Link |
   |---|---|---|---|
   | envelope | Email | The most reliable way to reach the officer team, for any question. | `osuscienceolympiad@gmail.com` → `mailto:osuscienceolympiad@gmail.com` (typed) |
   | instagram | Instagram | Photos, reminders and club news. For questions, email or the form below is faster. | `@osu.scioly` → `https://www.instagram.com/osu.scioly/` ↗ (typed) |
   | clipboard | Coaches | Registration, fees and event-day questions are usually answered in the coach FAQ. | Read the coach FAQ → Invitational FAQ |
2. Head: `Who to contact for what` · `The fastest route to an answer` · `Many questions are already answered on the site. Check the page for your situation first, then write to us if you still need help.`

   | Row | Column 1 (icon · audience) | Column 2 (Muted) | Column 3 (Links) |
   |---|---|---|---|
   | 2 | clipboard · Coaches | Registration, team limits, fees, the event list, rules questions and tournament-day logistics. | Coach FAQ → Invitational FAQ · Email us → `mailto:osuscienceolympiad@gmail.com` |
   | 3 | credit card · School treasurers | Payment methods, invoices and receipts. Our W-9 is sent on request; it is not posted on the site. | For School Treasurers → that page |
   | 4 | graduation cap · OSU students | Joining the club, committees, writing tests and membership. | Join the Club → Get Involved · Student FAQ → FAQ |
   | 5 | heart · Volunteers | Helping on tournament day at our invitational or at the Ohio State Tournament. | Volunteer roles → Volunteer |
   | 6 | award · Sponsors and partners | Supporting the invitational or the club's outreach work. | Sponsor Us → Sponsor Us · Email us → `mailto:osuscienceolympiad@gmail.com` |
3. Left column: eyebrow `Contact form` · H2 `Send us a message` · Muted, Size **18px**: `Tell us who you are and what you need. Your first answer tells us which officer should reply, so your message does not wait in a general inbox.`
   - Text class `so-ct-route` (HTML tab), then [P] `Placeholder roles` right after it:
     ```html
     <p class="so-ct-route__head">Who replies</p>
     <dl>
     <div><dt>I'm a coach</dt><dd>Vice President</dd></div>
     <div><dt>I'm an OSU student</dt><dd>Outreach Committee</dd></div>
     <div><dt>I'm a volunteer</dt><dd>Volunteer Coordinator</dd></div>
     <div><dt>I'm a sponsor</dt><dd>Fundraising Committee</dd></div>
     <div><dt>Other</dt><dd>President</dd></div>
     </dl>
     ```
   - Muted, Size **15px**: `Please do not send payment card details or other sensitive information through the form.`

   Right column: the Code module (9b), then Text, Muted, Size **15px**, Margin Top **18px**, [Hide] until the form exists: `Form not loading?` + link `Open it in a new tab ↗` → the form's link (typed in 9c) ↗. Then [P]: `Officers to set up: a Google Form with the questions in 9c. Google Forms emails every response to the form's owners only; to send each answer to a different officer, use a notification add-on, or share the response sheet and have each officer filter by the first answer.`

**9a. The audience rows (section 2)**
Build row 2 fully, then duplicate it 4 times (hover the row → ⧉) and change the text.
- **Column 1:** a Blurb with class `so-ct-who`, no Body text. **Content:** Title `Coaches`; **Use Icon: On**, icon **clipboard**. **Design → Image & Icon:** Icon Color **New - Red**, **Circle Icon: On**, Circle Color **New - Red Tint**, Icon Font Size **20px**, Image/Icon Placement **Left**. **Design → Title Text:** **New - Heading Font**, **600**, **20px** (phone **19px**), **New - Ink**. (📸🛑 if the circle options are missing.)
- **Column 2:** Muted text. **Column 3:** Links (classes `so-text-link so-link-row`, one paragraph; the CSS stacks them on desktop and lines them up on tablet).
- The CSS joins the five rows into one white box with lines between them and indents columns 2 and 3 on tablet.

**9b. The contact form: my recommendation**

| Option | Good | Not so good |
|---|---|---|
| **A. Embed the Google Form** (Code module) | Visitors fill it in on our page. Officers edit questions in Google, never in WordPress. Routing by "Which best describes you?" is a Google Form setting. Tested: iframes survive and work. | Fixed height (the form scrolls inside its box if it gets longer). Only an Administrator may save this page (WORDPRESS-PLAN rule 4). Must be checked on the live page every time. |
| **B. A button** that opens the form | Simplest; nothing can break. | Visitors leave our site; one more click. |
| **C. Formidable Forms** (plugin) | A real WordPress form; answers stored in WordPress. | The plugin must be switched on and kept up; personal data then lives on our WordPress; email from the site to officers is untested on CampusPress; routing answers to different officers may need the paid version. A lot for future officers. |

**Recommendation: A, with B as its fallback link** (the "Form not loading? Open it in a new tab" line, which the prototype already has). If the embed ever misbehaves, [Hide] the Code module and turn the fallback line into a Button: that's option B in two minutes.

**Now (no form yet):** the Code module shows an honest "being set up" box instead of a fake form. The prototype's mock form is not built.
1. In the right column, add a **Code** module. Advanced → Attributes: class `so-ct-embed`. Design: Background **New - White**, Border **1px New - Line**, Rounded Corners **10px**, Box Shadow: custom, Horizontal **0**, Vertical **12px**, Blur **32px**, Spread **-12px**, Color `rgba(16,24,40,0.22)`.
2. Paste into its dark code box (Ctrl+A, Delete first):
   ```html
   <div class="so-ct-embed__empty">
   <p><strong>The contact form is being set up.</strong></p>
   <p>Until it's ready, email us at <a href="mailto:osuscienceolympiad@gmail.com">osuscienceolympiad@gmail.com</a>.</p>
   </div>
   ```
3. Check it's 4 lines and ends with `</div>`.

**9c. When the officers have made the form** (an Administrator does this):
1. **The officers make the form** in the club's Google account. First question `Which best describes you?` (required, multiple choice): `I'm a coach` / `I'm an OSU student` / `I'm a volunteer` / `I'm a sponsor` / `Other`, with **Go to section based on answer**, so each choice gets its own short follow-up section. Then `Name`*, `Email`*, `School or team (coaches)`, `Message`*. In **Settings → Responses**, make sure the form does **not** require sign-in or limit answers to OSU accounts (coaches use school accounts).
2. **The link:** in the form, **Send** → the link tab → copy it. Paste it as the link of the "Open it in a new tab" text, then un-hide the "Form not loading?" line.
3. **The embed code:** **Send** → the **< >** tab → **Copy**. It starts with `<iframe src="https://docs.google.com/forms/` and ends with `</iframe>`.
4. **Where:** the Contact page in the builder → click the **Code** module → in its code box, **Ctrl+A**, **Delete**, **Ctrl+V**. Leave Google's width/height numbers; our CSS makes it full width and 1250px tall (1450px on phones).
5. Check the code box: one line, ending in exactly `</iframe>`. A missing `</iframe>` makes everything after it disappear from the live page (we saw this in Phase 0).
6. **Save**, **Exit**, and check the **live page**, not the builder: the form shows, and the footer is still there below it. Send one test message, then delete that response in Google Forms. Update the [P] note's text to say who receives answers, or remove it once routing is decided.

**📸 Checkpoint 9:** desktop + phone. The audience rows look like one white box; on the phone each row stacks (icon + name, text, links). The form area shows the "being set up" box. Compare with `contact.html` (its mock form isn't built on purpose).

---

## Duplicates (and what I propose)
| Where | What's duplicated | Proposal |
|---|---|---|
| Our Team §2 and Join the Club §3 | The four committee cards, with slightly different wording. And the committees themselves are unconfirmed (OPEN-QUESTIONS: committees vs coordinator roles). | Once officers confirm, keep **one** version: build it once as a Global Library row **"New - Committees"** (Join's wording plus the "Led by" line), and use it on both pages. Then a rename happens once. Built twice for now, as in the prototype. |
| Student FAQ and Coach FAQ | The same page layout (topics column + grouped toggles). Few questions overlap ("Who writes the tests?" vs "How do test writers get chosen?"). | **Done here:** the Student FAQ reuses the Coach FAQ's `so-fq-…` classes, so there's one set of CSS. Later, move those rules from `05-pages-invitational.css` to `05-blocks.css`, since two pages share them. Keep the questions separate: coaches and students need different answers. Optional: each FAQ's help box links to the other FAQ. |
| Join the Club §4 and Student FAQ "How much time" | The same time figures (1–2 hours, 10–15 hours). | When officers confirm them, update both (they're on the yearly checklist), or shorten the FAQ answer to link to Join's "Time commitment". |
| Meeting time | Join §5 and the FAQ. | Typed in both (a variable can't sit in a sentence); both are on the yearly checklist. |
| State tournament date | What We Do, Volunteer (2×), Impact. | The Volunteer date line uses **New - State Tournament Date**; the others are typed (yearly checklist). |

---

## Before launch: placeholders on these pages
Nothing in this list may go live as if it were real. Each is either confirmed by officers, or hidden/removed at launch.

| Page | Placeholder | Why it matters |
|---|---|---|
| All pages | The stand-in photos marked [P] (campus photos, not club photos) | Replace with real club photos when the officers have them; the campus ones are fine to launch with |
| About | Founding story, founding year, the 4 values, group photo | |
| About, Impact, Sponsor | "36 teams in 2023" (Duosmium shows 35) | A visible fact, repeated 4 times. Confirm one number. |
| What We Do | Test timing and review steps; current outreach; the cadaver-lab note | The cadaver-lab note must be confirmed or deleted |
| Impact | **500+ and 100+** stats; the [TBA] table cells; the coach quote (hidden) | Large numbers read as fact. If not confirmed by launch, replace those two counters with confirmed ones (e.g. teams in 2025) |
| Our Team | All officer names, roles, bios, photos; past boards | Use real officers only with their OK; photos optional |
| Join | Committee hours, test-writer hours, tournament-day times, meeting frequency and room, interest-form link, committees section, "no dues" (stated as fact in §5 but unconfirmed in the FAQ) | |
| Volunteer | Form links; role time lines; State roles; **lunch, t-shirt, hours record, training** | These are promises to volunteers; confirm each |
| Sponsor | Budget breakdown; tiers (examples); tax status (not stated: keep it that way until confirmed) | |
| Student FAQ | Dues, meeting room, test-writer timing, partner writing, volunteer hours | |
| Contact | "Who replies" roles; the form itself | |

**Yearly checklist additions** (for the handoff guide): Impact table (new row, move the red "next" row, "Registration open" tag), Impact milestones, the stats, the "Officer board · 2026–27" eyebrow, the officer cards and Past officers, the Volunteer key dates, the Join and FAQ time figures, "our sixth" on About, "What five invitationals have added up to" on Impact, and the CTA "Registration … is open" lines (or a Phase 7 date condition).

---

## If something goes wrong
- **Anything in the builder:** Ctrl+Z, or leave with **Exit** → don't save, which returns the page to its last save.
- **A grid shows one long column, or the officer cards look like plain text:** check the class is on the right element (Column vs Module) via Layers, and that the CSS was saved (0a). Screenshot and send.
- **Everything below the contact form vanished on the live page:** the Code module lost its closing `</iframe>` (or `</div>`). Open the Code module and fix the last line.
- **You deleted a Global subtab bar and the other pages lost it too:** Ctrl+Z right away, before saving. If already saved: stop and 📸🛑; don't try to rebuild it.
- **The CSS broke something on an old page:** impossible by design (every rule needs `.so-header`), but if you suspect it, open an old page in an incognito window and compare. To undo: delete this file's START…END block in Custom CSS and Save CSS.

---

## Checkpoint 5b
- [ ] `05-pages-about-involved.css` pasted in the right place, between its START and END markers
- [ ] Variables added: New - State Tournament Date, New - Interest Form, New - Volunteer Form
- [ ] Preset made: **New - Officer** (Person, with class `so-officer`)
- [ ] About, What We Do, Impact, Our Team: match the prototype on desktop and phone; the subtab bar marks the right page
- [ ] Join the Club, Volunteer, Sponsor Us, Student FAQ: same; `#jn-join` and `#sf-tests` jump correctly
- [ ] Contact: no subtab bar; "being set up" box in place of the form
- [ ] Hidden for now: the coach quote, the sponsor wall rows B1–B3, the State sign-up button, the Invitational "opens soon" note, the form fallback line
- [ ] Every page still **Password protected** in the Pages list
- [ ] Old site unchanged (incognito window)
