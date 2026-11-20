# Phase 7: Automations

**What you'll end with** (the six items in [AUTOMATIONS.md](../AUTOMATIONS.md)):
1. The announcement bar changes its message by itself at the registration deadline and after the event
2. *(Past updates archive: done in Phase 6)*
3. Every "Register your team" button turns into "Registration closed" at the deadline
4. The countdown hides when the event starts; "Happening today" shows on the day, then a "Results" button
5. The season facts come from variables, tested by changing one and watching every page update
6. The footer's copyright year updates itself (or is on the yearly checklist, if Divi can't)

Plus a measured number: **how late visitors see a date switch** because of page caching.

**Time:** about 2 hours. **Before you start:** Phase 6 is done. You know where Phase 3 put the announcement bar and the header **Register** button, and where Phase 4 put the countdown (the invitational card on Home).

**No CSS in this phase.** Everything is Divi's own **Conditions** and **variables**.

---

## The dates (one table, used everywhere below)
Every date condition on the site uses one of these three moments. They're entered by hand in each condition (conditions can't read variables), so they're all on the yearly checklist (Phase 9).

| Name | Moment | What you type in a condition | Status |
|---|---|---|---|
| **D1: registration deadline** | End of Friday, January 8, 2027 | **Jan 9, 2027, 12:00 AM** (00:00) | ⚠ **PLACEHOLDER.** The real deadline is unknown (OPEN-QUESTIONS → "Registration deadline"). Change it before launch. |
| **D2: event starts** | Saturday, January 23, 2027, 7:30 AM | **Jan 23, 2027, 7:30 AM** | From the prototype (check-in time) |
| **D3: event day over** | Midnight after the event | **Jan 24, 2027, 12:00 AM** (00:00) | |

Using midnight (00:00) of the next day avoids an "11:59 PM" gap of one minute between two opposite conditions.

**The form itself:** the site only stops *advertising* registration. The Google Form keeps accepting answers until someone turns it off: Google Forms → **Responses** tab → **Accepting responses** off. That's a person's job at D1, and it's on the checklist.

---

## Step 1: check the site's timezone (1 min, look only)
Divi's date conditions most likely use the WordPress timezone (its docs don't say; Step 2 tests it).

1. **Where:** Admin → **Settings → General**.
2. Look at **Timezone**. 📸 Don't change anything and don't click Save.
   - **"New York"** (or "UTC-5"): type Columbus times as they are.
   - **"UTC+0"** or anything else: tell me. I'll convert the table above (in January, Columbus is UTC−5, so 7:30 AM becomes 12:30 PM UTC).

---

## Step 2: learn Conditions, and measure the cache delay (25 min) 📸🛑
We add one temporary test module to **our header** with a condition 10 minutes ahead, then watch for it as a visitor. The only public page with our header right now is **New site** itself (`/new/`): visitors see its password box, with our header above it. So the test is visible there, and only there.

**2a. Add the test module**
1. **Where:** Admin → **Divi → Theme Builder** → **our** card → **Custom Header** → ✏.
2. In the main bar's row, hover any module → round **+** → **Text**. Content: `CACHE TEST – delete me`.
3. **Admin Label:** `CACHE TEST – delete me`.

**2b. Its condition**
1. **Advanced** → **Conditions** → **+ Add Condition**.
2. In the list, choose **Date & Time**.
3. 📸🛑 **Screenshot the condition's settings before filling anything in.** Divi 4 called the fields **Display Only If Current Date** (choices like **Is After**, **Is Before**, **Is On Specific Date**…) plus a **date** and **time** picker. Divi 5 may name them differently. If you can't wait for my reply, follow the next steps with the closest names you see.
4. **Display Only If Current Date:** **Is After**.
5. **Date / time:** today, **10 minutes from now**, rounded to the next 5 minutes. Write the time down: `T = __:__`.
6. If there's an **All Day** or **Repeat** switch: leave it **off**.
7. Below the list of conditions there may be a choice **Display Only If: All Conditions Are Met / Any Condition Is Met**. Leave it on **All**.
8. Close the condition (✓ / X) and the panel. In the builder the module still shows: the builder always shows everything.
9. **Save**, **Exit**.

**2c. Watch**
1. Open an incognito window → `https://org.osu.edu/osuscioly/new/` → press **F12** → **Network** tab → reload (**F5**) → click the first row (`new/`) → **Headers** → look for **X-Cache** (HIT or MISS). Note it.
2. Before T: the test text must **not** be there. If it is, the condition or timezone is wrong: 📸🛑.
3. From T on, reload every 2 minutes (plain **F5**, no tricks). Note the time it first appears: `appeared at __:__`.
4. Also try `https://org.osu.edu/osuscioly/new/?nocache=1` (any made-up parameter) right after T. If it shows there first, the parameter skips the cache. That's a handy check for later.
5. Stop after 60 minutes if it never appears, and tell me.

**Results (fill in):**

| Question | Answer |
|---|---|
| Timezone confirmed (appeared at T, not 5 h off) | |
| X-Cache on `/new/` | HIT / MISS |
| Delay (appeared − T) | ___ minutes |
| Does `?nocache=1` show it sooner? | |

**What the delay means:** a message or button can switch up to that many minutes late for visitors. Logged-in officers always see it on time (they skip the cache). For a registration deadline that's fine: the Google Form closes on time anyway.
- If `/new/` shows **MISS** every time, this page isn't cached and the test proves nothing about the delay. Then we repeat it on the real home page after launch (Phase 8).

**2d. Delete the test module:** header layout → hover **CACHE TEST – delete me** → 🗑 (only that module) → **Save** → **Exit**.

---

## The swap recipe (used by Steps 3–5)
Each automation is **two or three versions of the same module**, each with a date condition, so exactly one shows at any time.

1. Select the existing module (e.g. the Register button). **Admin Label** it with its time slot, e.g. `Register (before D1)`.
2. **Advanced → Conditions → + Add Condition → Date & Time → Is Before → [date].**
3. Hover the module → **⧉ duplicate**. The copy appears right after it, with the same preset, class and condition.
4. On the copy: change its text/link, change its **Admin Label**, and switch its condition to **Is After** the same date.
5. For a "between two dates" version, give it **two** Date & Time conditions (Is After X **and** Is Before Y) with **All Conditions Are Met**.

The builder shows every version at once (it ignores conditions). Only the real page shows one. Hidden versions aren't sent to visitors at all, so layouts that expect exactly two buttons (like `so-btn-duo`) still get two.

---

## Step 3: announcement bar (15 min)
**Where:** Theme Builder → our card → **Custom Header** → ✏. The bar is the header's top **row** (class `so-announce`). Phase 3 built it from **two modules**: a Text module (Admin Label `Announce: text`) and a Button styled as a link (`Announce: link`, class `so-announce-link`).

Each version below is one **copy of the whole row**. Duplicate the row with the ⧉ in its green toolbar, and put the conditions on the **row** (Row → Advanced → Conditions). Then the text and link always switch together.

| Admin Label | Condition(s) | Text | Link |
|---|---|---|---|
| `Announce: registration open (before D1)` | Is Before **D1** | (as now) Registration for the 2027 Ohio State Invitational is now open. | (as now) **Register your team →**, the New - Registration Form variable |
| `Announce: see you (D1 → D3)` | Is After **D1** + Is Before **D3** | Registration is closed. See you on Saturday, January 23. | **Event Day details →**, the Event Day page |
| `Announce: thank you (after D3)` | Is After **D3** | Thank you for joining the 2027 Ohio State Invitational. | **Results and tests →**, the Past Tests & Results page |

1. Apply the recipe to the existing **row** (version 1): Admin Label the row, then add its condition. Then duplicate the row twice for versions 2 and 3.
2. In versions 2 and 3, edit only the Text module's words and the Button's text and **Button Link URL**; keep the formatting Phase 3 set up. Page links in a Button URL are typed addresses (`/osuscioly/new/…`): add each one to Phase 8's list of typed `/new/` links.
3. The bar is never empty: one version always matches.
4. **Save**, **Exit**.

---

## Step 4: "Register" → "Registration closed" (25 min)
Use the recipe on every Register button. The closed version is a **duplicate** of the Register button (same preset and class), with:
- **Button Text:** `Registration closed`
- **Button Link URL:** the **Contact** page (late requests go to the club)
- Condition **Is After D1**. The Register button gets **Is Before D1**.

| # | Where | Module | Notes |
|---|---|---|---|
| 1 | Theme Builder → our card → **Custom Header** ✏ | The **Register** button in the main bar | Text `Registration closed` may be too long for the bar. If it wraps, use `Closed` there, or switch the bar button to `Event Day` (link: Event Day page) after D1. Tell me which you prefer. |
| 2 | (none) | Phase 3 has no separate phone-menu Register button: the bar's Register button also shows on phones | |
| 3 | **Home** → the invitational card (global Library item, edit once) | **Register your team** | Inside the `so-btn-duo` pair |
| 4 | **Invitational** (Overview) → hero | **Register your team** | `so-btn-duo` pair |
| 5 | Overview → "How registration works" | the **Open the form** link (if it's its own module) | Give it **Is Before D1** only; no closed version |
| 6 | Overview → closing CTA band (global, if Phase 5 made it one) | **Register your team** | If it's global, this also fixes rows 7–9 |
| 7 | About → **Impact**, closing CTA | **Register your team** | Skip if it's the global band |
| 8 | About → **What We Do** | **Register a team** | |
| 9 | Invitational → **Past Tests & Results**, closing CTA | **Register your team** | Skip if it's the global band |
| 10 | Invitational → **FAQ**, the answer "Open the 2027 registration form" | a link inside a Toggle's text | A condition can't hide part of a text. Leave it; it's on the yearly checklist. |

📸 Each page in the builder showing both buttons, with their Admin Labels visible in **Layers**.

---

## Step 5: countdown → "Happening today" → "Results" (15 min)
**Where:** **Home** → the invitational card (global: edit once). The Countdown Timer has class `so-countdown` and preset **New - Countdown**.

| Admin Label | Module | Condition(s) | Content |
|---|---|---|---|
| `Countdown (before D2)` | the existing **Countdown Timer** | Is Before **D2** | Its own date stays **Jan 23, 2027, 7:30 AM** (set in Phase 4) |
| `Event today (D2 → D3)` | new **Text**, preset **New - Lead**, right after the countdown | Is After **D2** + Is Before **D3** | `<strong>Happening today.</strong> Teams are competing across campus.` + a line with a link **Event Day details →** to the Event Day page |
| `Results (after D3)` | new **Button**, preset **New - Button On Dark** (or whatever the card's other buttons use) | Is After **D3** | Text `See results and tests`, link: the Past Tests & Results page |

The countdown hides at D2 instead of showing 00:00:00:00. "Results" says "results and tests" because results are usually posted the evening of the event or later; the Past Tests page says what's posted.

**Save**, **Exit**.

---

## Step 6: test every switch without waiting until January (20 min)
Conditions can be tested by temporarily moving one date into the past.

1. **Header:** in `Announce: registration open` change **Is Before D1** to **yesterday**. In `Announce: see you` change **Is After D1** to **yesterday**. Do the same on the two header Register buttons.
2. **Save.** Logged in, view any new page. The bar says "Registration is closed…", and the header button reads "Registration closed". 📸
3. **Put the dates back to D1.** Check the table at the top, field by field. **Save.** View again: back to "Registration is now open". 📸
4. Optional, same idea for the Home card's countdown (D2) and Results (D3).

**If you forget to put a date back,** the site shows the wrong state. Phase 8's pre-launch checklist re-checks every condition date.

---

## Step 7: one source for season facts (variables) (25 min) 📸🛑
The variables were created in Phase 2 (names in [CONVENTIONS.md](CONVENTIONS.md)). Here we check where they're accepted, then prove that changing one updates every page.

**7a. Which fields accept a variable** (on the test page)
**Where:** Pages list → **Test - new site (delete later)** → **Edit With Divi**.

For each field below, hover it and look for the **Dynamic Content** icon (Divi's docs show it as a small icon at the field's right end, often a stacked-cylinder or "$" symbol). Click it and see if your **New –** variables are listed. Fill in ✓/✗:

| Module → field | Icon? | Variables listed? | Notes |
|---|---|---|---|
| Text → body | | | Does the variable replace the whole body, or can you type text around it? |
| Heading → title text | | | |
| Button → Button Text | | | |
| Button → Button Link URL (try **New - Registration Form**) | | | |
| Blurb → title / body | | | |
| Countdown Timer → its date | | | probably ✗ |
| A Date & Time condition's date | | | probably ✗ |
| After choosing a variable: a ⚙ on the "chip" with **Before** / **After** text fields? | | | Needed for "© 2026" in Step 8 |

📸🛑 Send the filled table plus one screenshot of the Dynamic Content list. **Expected on Divi 5.13.1:** a field holds *either* typed text *or* one variable. Mixing text and variables in one sentence arrived in a later Divi version (Oct 2026). So sentences like "the 2027 Invitational" keep a typed year.

**7b. Where facts are still typed** (the yearly "year sweep" list)
For each new page, view it live (logged in) and press **Ctrl+F**. Search each of: `2027`, `January 23`, `Jan 23`, `6th`, `$110`, `Baker`. For every hit that is **typed** (not a variable), note the page and the module, e.g. "FAQ → Toggle 'How do we register?' → 2027". This list becomes the **typed season facts** table in the officers' guide (Phase 9). It replaces "remember every place the year appears".

**7c. The change test**
1. In the builder (any new page): **Variable Manager** (stacked-cylinder icon) → **Text** → **New - Invitational Date Short** → change `Jan 23, 2027` to `Jan 23, 2027 TEST`.
2. Click **Save Variables**. If the builder then asks to save the page, **Save**.
3. **Exit**, and open every page that should show the short date (at least Home, Invitational, and the header/footer if they use it). Each should read **Jan 23, 2027 TEST**. 📸 two of them.
4. Any page that still says "Jan 23, 2027" without TEST is typed, not linked: add it to the 7b list, or replace it with the variable now.
5. **Change it back** to `Jan 23, 2027` → **Save Variables**. Check one page again.
6. Repeat once with a **Links** variable: **New - Registration Form** → `https://forms.gle/TEST` → check that a Register button now points there (hover it, look at the bottom-left of the browser) → change it back to `https://forms.gle/yP8EdqAqbEzgXrN56` → **Save Variables**.

**Optional new variable:** `New - Registration Deadline` (Text), value `TBD` until the officers decide. Use it wherever the deadline is printed (Overview, FAQ). Its date still has to be typed into the D1 conditions separately.

---

## Step 8: copyright year (10 min)
**Where:** Theme Builder → our card → **Custom Footer** → ✏ → the bottom-row Text module with "© 2026" (Phase 3).

**8a. If 7a showed a "Current Date" dynamic option with a custom format:**
1. Make sure the copyright is its **own** Text module. If "© 2026 · Back to top ↑" is one module, duplicate it (⧉) and keep only "Back to top ↑" in the copy.
2. In the copyright module: hover the body → **Dynamic Content** icon → **Current Date**.
3. Its settings (⚙ on the chip): **Date Format** **Custom** → `Y`. **Before:** `© ` (with a trailing space). **After:** leave empty.
4. Save, Exit, check the footer reads **© 2026**.
5. **Admin Label:** `Copyright year (automatic)`.

**8b. If there's no Before field,** or no Current Date option: leave "© 2026" typed. **Admin Label:** `Copyright year (edit every January)`. It's on the yearly checklist. A page cache doesn't matter here: a few hours' delay on January 1 is fine.

---

## Step 9: past updates archive
Done in Phase 6 (season categories + one row per season). The yearly switch is in Phase 6, "Each new season".

---

## If something goes wrong
- **A version shows when it shouldn't:** open it → **Advanced → Conditions** → check **Is Before / Is After** and the date against the table. Remember the cache delay before deciding it's broken: check logged in, or with `?nocache=1`.
- **Nothing shows at all in a slot:** two versions have the same direction (both Is Before). Fix one.
- **All versions show on the live page:** conditions aren't working on our setup. 📸🛑 Delete the extra versions (by Admin Label) to get back to one module.
- **A variable change broke a page:** set the variable back to the value in [CONVENTIONS.md](CONVENTIONS.md) → **Save Variables**.

---

## Checkpoint 7
- [ ] Timezone confirmed; the cache delay is measured and written in the results table
- [ ] The CACHE TEST module is deleted
- [ ] The announcement bar has 3 versions (before D1 / D1→D3 / after D3)
- [ ] Every Register button in the Step 4 table has a "Registration closed" twin
- [ ] The card has Countdown (before D2), Event today (D2→D3), Results (after D3)
- [ ] The Step 6 flip test worked, and every date is back to the table values
- [ ] The 7a field table and the 7b typed-facts list are sent
- [ ] The variable change test updated every page, and the variables are back to normal
- [ ] Copyright year is automatic, or labeled "edit every January"
- [ ] D1 is still marked as a placeholder in OPEN-QUESTIONS until the officers set it

**Next:** Phase 8, launch.
