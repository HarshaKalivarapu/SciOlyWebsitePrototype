# Phase 7: Automations

**What you'll end with** (the items in [AUTOMATIONS.md](../AUTOMATIONS.md)):
1. The announcement bar changes its message by itself at the registration deadline and after the event
2. Every "Register" button turns into "Registration closed" at the deadline
3. The countdown hides when the event starts; "Happening today" shows on the day, then a "Results" button
4. The footer's copyright year updates itself (or is on the yearly checklist, if Divi can't)
5. The season facts come from variables, tested by changing one and watching every page update

Plus a measured number: **how late visitors see a date switch** because of page caching.

**Time:** about 2 hours. **Before you start:**
- Phases 4b and 5 (both parts) are done. (Phase 6 has nothing to build.)
- You know where Phase 3 put the announcement bar and the header **Register** button, and where Phase 4 put the countdown (the invitational card on Home).

**No CSS in this phase.** Everything is Divi's own **Conditions** and **variables**.

New to the builder? See "Getting around the Divi 5 builder" in [README.md](README.md).

---

## The dates (one table, used everywhere below)
Every date condition on the site uses one of these three moments. They're entered by hand in each condition (a condition can't read a variable), so they're all on the yearly checklist (Phase 9).

| Name | Moment | What you type in a condition | Status |
|---|---|---|---|
| **D1: registration deadline** | Friday, December 4, 2026, 11:59 PM (registration **and** payment) | **Dec 5, 2026, 12:00 AM** (00:00) | Confirmed Nov 22. The same deadline is printed by the variables **New - Deadline date** / **New - Deadline time**. |
| **D2: event starts** | Saturday, January 23, 2027, 7:30 AM | **Jan 23, 2027, 7:30 AM** | From the prototype (check-in time) |
| **D3: event day over** | Midnight after the event | **Jan 24, 2027, 12:00 AM** (00:00) | |

Using midnight (00:00) of the next day avoids an "11:59 PM" gap of one minute between two opposite conditions.

**If you do this phase after Dec 5, 2026:** D1 is already in the past, so the real page shows the "closed" versions right away. That's correct. Step 6 tells you how to test the "open" versions anyway.

**The form itself:** the site only stops *advertising* registration. The Google Form keeps accepting answers until someone turns it off: Google Forms → **Responses** tab → **Accepting responses** off. That's a person's job at D1, and it's on the checklist.

---

## Step 1: check the site's timezone (1 min, look only)
Phase 4 (Step 3a) changed it from UTC+0 to **New York** on Nov 18. Divi's date conditions most likely use the WordPress timezone (its docs don't say; Step 2 tests it).

1. **Where:** Admin → **Settings → General**.
2. Look at **Timezone**. 📸 Don't change anything and don't click Save.
   - **"New York"**: good. Type Columbus times as they are.
   - Anything else: tell me before going on.

---

## Step 2: learn Conditions, and measure the cache delay (25 min) 📸🛑
We add one temporary test module to **our header** with a condition 10 minutes ahead, then watch for it as a visitor. The only public page with our header right now is **New site** itself (`/new/`): visitors see its password box, with our header above it. So the test is visible there, and only there.

**2a. Add the test module**
1. **Where:** Admin → **Divi → Theme Builder** → **our** card (its bottom reads **Specific Pages: New site / Children of Specific Pages: New site**) → **Custom Header** → ✏. Never click on the old cards, any 👁 eye or any 🗑 trash icon.
2. In the **Main bar** row, hover the **Main menu** module → round **+** at its bottom edge → **Text**.
3. **Content → Text → Body:** `CACHE TEST – delete me`
4. **Content → Meta → Admin Label:** `CACHE TEST – delete me`.

**2b. Its condition**
1. **Advanced** → **Conditions** → **+ Add Condition**.
2. In the list, choose **Date & Time**.
3. 📸🛑 **Screenshot the condition's settings before filling anything in.** Divi 4 called the fields **Display Only If Current Date** (choices like **Is After**, **Is Before**, **Is On Specific Date**…) plus a **date** and **time** picker. Divi 5.19 may name them differently. If you can't wait for my reply, follow the next steps with the closest names you see.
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
- If `/new/` shows **MISS** every time, this page isn't cached and the test proves nothing about the delay. Then we repeat it on the real home page after launch (Phase 8, C11).

**2d. Delete the test module:** header layout → **Layers** (2nd icon in the far-left bar) → **CACHE TEST – delete me** → hover it on the canvas → 🗑 (only that module) → **Save** → **Exit**.

---

## The swap recipe (used by Steps 3–5)
Each automation is **two or three versions of the same module**, each with a date condition, so exactly one shows at any time.

1. Select the existing module (e.g. a Register button). **Content → Meta → Admin Label:** give it its time slot, e.g. `Register (before D1)`.
2. **Advanced → Conditions → + Add Condition → Date & Time → Is Before → [date].**
3. Hover the module → **⧉ duplicate**. The copy appears right after it, with the same preset, class and condition.
4. On the copy: change its text and link, change its **Admin Label**, and switch its condition to **Is After** the same date.
5. For a "between two dates" version, give it **two** Date & Time conditions (Is After X **and** Is Before Y) with **All Conditions Are Met**.

The builder shows every version at once (it ignores conditions). Only the real page shows one. Hidden versions aren't sent to visitors at all, so layouts that expect exactly two buttons (like `so-btn-duo`) still get two.

**Links in a Button:** use the **Button Link URL** field (Content → **Link**). For our own pages, type the page's address, e.g. `/osuscioly/new/invitational/event-day/` (slugs in [phase-4b.md](phase-4b.md), Step 2), or pick the page if the field offers a page search. Every typed `/osuscioly/new/…` address goes on Phase 8's list of typed `/new/` links (A5).

---

## Step 3: announcement bar (15 min)
**Where:** Theme Builder → our card → **Custom Header** → ✏. The bar is the header's top **row**, Admin Label **Announcement bar** (class `so-announce`). Phase 3 built it from **two modules**: a Text module (Admin Label `Announce: text`) and a Button styled as a link (`Announce: link`, class `so-announce-link`).

Each version below is one **copy of the whole row**. Duplicate the row with the ⧉ in its green toolbar, and put the conditions on the **row** (Row → Advanced → Conditions). Then the text and link always switch together.

| Row Admin Label | Condition(s) | Text (`Announce: text`) | Link (`Announce: link`) |
|---|---|---|---|
| `Announce: registration open (before D1)` | Is Before **D1** | (as now) `Registration for the 2027 Ohio State Invitational is now open.` | (as now) `Register your team`, link: the **New - Registration Form** variable, new tab |
| `Announce: see you (D1 → D3)` | Is After **D1** + Is Before **D3** | `Registration is closed. See you on Saturday, January 23.` | `Event Day details`, link: `/osuscioly/new/invitational/event-day/`, same tab |
| `Announce: thank you (after D3)` | Is After **D3** | `Thank you for joining the 2027 Ohio State Invitational.` | `Results and tests`, link: `/osuscioly/new/invitational/past-tests/`, same tab |

1. Apply the recipe to the existing **row** (version 1): select the row (green outline → ⚙; the panel says **Row**) → **Content → Meta → Admin Label** `Announce: registration open (before D1)` → **Advanced → Conditions** → its condition.
2. Duplicate the row twice (⧉ in its green toolbar) for versions 2 and 3. On each copy: the row's Admin Label and condition(s) from the table.
3. In versions 2 and 3, edit only the Text module's words and the Button's **Button Text**, **Button Link URL** and **Button Link Target** (**In The Same Window**). Keep the formatting Phase 3 set up. The arrow after the link comes from the CSS.
4. The bar is never empty: one version always matches.
5. **Save**, **Exit**.

**The year and the date are typed** in these sentences. Since Divi 5.18 a variable can sit inside a sentence; if Step 7a shows that works, you may swap `2027` for **New - Season Year** and `Saturday, January 23` stays typed (no variable holds it without the year). Either way it's on the yearly checklist.

---

## Step 4: "Register" → "Registration closed" (25 min)
Use the recipe on every Register button. The closed version is a **duplicate** of the Register button (same preset and class), with:
- **Button Text:** `Registration closed`
- **Button Link URL:** `/osuscioly/new/contact/` (late requests go to the club), **Button Link Target:** **In The Same Window**
- **Admin Label:** `Registration closed (after D1)`
- Condition **Is After D1**. The Register button gets **Is Before D1** and the Admin Label `Register (before D1)` (except the header one, row 1).

These are all the Register buttons on the final pages (checked against the prototype and `prototype/assets/site.js`):

| # | Where | Module (button text) | Notes |
|---|---|---|---|
| 1 | Theme Builder → our card → **Custom Header** ✏ → **Main bar** row | **Register** (Admin Label `Register (header)`, phones and tablets only) | Keep its Admin Label `Register (header)` (CONVENTIONS name; Phase 3 set it). Its twin's label: `Registration closed (header)`. `Registration closed` may be too long for the bar: if it wraps on a phone, use `Closed` there, or make the closed twin `Event Day` (link `/osuscioly/new/invitational/event-day/`). Tell me which you prefer. |
| 2 | (none) | Phase 3 has no separate phone-menu Register button: the bar's Register button also shows on phones | |
| 3 | **Home** → the **Invitational card** (a Component) → **Card - buttons** row | **Register your team** | Inside the `so-btn-duo` pair. See "Editing inside the card" below. |
| 4 | **Invitational** (Overview) → "How registration works" section → the right side under **Ready to register?** | **Register your team** | Inside the `so-btn-duo` pair, next to **Payment Details** |
| 5 | Overview → "How registration works" → step 1, "Register each team using our registration form" | a link inside a Text module | A condition can't hide part of a text. Leave it: after D1 the form itself is closed. |
| 6 | Overview → the closing band **Bring your team to Ohio State** | **Register your team** | Next to **Contact us** |
| 7 | About → **Our Impact** → the first row, **01 · Our tournament** | **Register a team** | Next to **Invitational details**. Closed twin: Button Text `Registration closed`, as everywhere. |
| 8 | Our Impact → the closing band **Be part of the next one** | **Register your team** | Next to **Join the club** |
| 9 | Invitational → **Invitational FAQ** → "How does a school register a team?" | a link inside a Toggle's text ("the following link") | Leave it, like row 5. |

The closing bands are separate copies of the Library section **New - CTA band** (not Global), so each one gets its own twin. Past Tests & Results, Payment Details, Events & Rules and Event Day have no Register button.

**Find each button in Layers:** on each page in the builder, **Layers** (2nd icon in the far-left bar) → open the section → look for the **Button** whose text matches the table. Its Admin Label may already be set by Phase 5; change it to the time-slot label.

**Editing inside the card (row 3).** On Divi 5.19 the Invitational card is a **Component** (Phase 4 Step 5g). Clicking it in Home's builder shows only **Edit Component**:
1. **Save** the Home page first.
2. Select the **Invitational card** section → **Edit Component**. You're now editing the Component itself; every page that uses it changes.
3. Apply the recipe to its **Register your team** button.
4. Save the Component (the save button at the top right while editing it), then go back to Home.
5. **If your screen differs: 📸🛑.** We haven't yet tested a Date & Time condition on a module inside a Component; check on the real page (Step 6) that it switches.

**After D1, "Ready to register?" (row 4) still shows its heading and sentence.** That's accepted: the button underneath says "Registration closed". If you'd rather hide the whole right side after D1, tell me and I'll add it to this table.

📸 Each page in the builder showing both buttons, with their Admin Labels visible in **Layers**.

---

## Step 5: countdown → "Happening today" → "Results" (15 min)
**Where:** **Home** → the **Invitational card** (a Component: **Save** Home → select the card → **Edit Component**, as in Step 4). The Countdown Timer (Admin Label `Countdown`) has class `so-countdown` and preset **New - Countdown**, in the row **Card - countdown**.

| Admin Label | Module | Condition(s) | Content |
|---|---|---|---|
| `Countdown (before D2)` | the existing **Countdown Timer** | Is Before **D2** | Its own date stays **Jan 23, 2027, 7:30 AM** (set in Phase 4) |
| `Event today (D2 → D3)` | new **Text**, preset **New - Lead**, right after the countdown (hover it → round **+** → **Text**) | Is After **D2** + Is Before **D3** | the HTML below |
| `Results (after D3)` | new **Button**, preset **New - Button Outline** (the same as the card's other buttons) | Is After **D3** | Button Text `See results and tests`, Button Link URL `/osuscioly/new/invitational/past-tests/`, same window |

**The "Happening today" text:** in the new Text module's **Content → Text**, click the **Text** tab (the HTML view, next to **Visual**), and paste:
```html
<p><strong>Happening today.</strong> Teams are competing across campus.</p>
<p><a href="/osuscioly/new/invitational/event-day/">Event Day details</a></p>
```
Then **Design → Text → Text Alignment:** **Center** (the card is centered). Don't use **Content → Link → Module Link URL**: it makes the module clickable by script, with no real link. Add the address to Phase 8's `/new/` list.

**Where the Results button goes:** put it in the **Card - countdown** row, under the "Happening today" text (hover the text → round **+** → **Button**), not in **Card - buttons** (that column expects exactly two buttons). Center it: **Design → Button** (or **Alignment**) → **Button Alignment:** **Center**. **If there's no such setting, or it doesn't center on the real page: 📸🛑**.

The SCRIPT module after the countdown (`SCRIPT - Countdown days (no leading zero)`) needs no condition: it does nothing when the countdown is hidden.

The countdown hides at D2 instead of showing 00:00:00:00. "Results" says "results and tests" because results are usually posted the evening of the event or later; the Past Tests page says what's posted.

Save the Component, then **Save** and **Exit** Home.

---

## Step 6: test every switch without waiting (20 min)
Conditions can be tested by temporarily moving one date.

1. **Header:** in `Announce: registration open (before D1)` change **Is Before D1** to **yesterday**. In `Announce: see you (D1 → D3)` change **Is After D1** to **yesterday**. Do the same on the two header Register buttons.
2. **Save.** Logged in, view any new page. The bar says "Registration is closed…", and on a phone width (F12 → Ctrl+Shift+M) the header button reads "Registration closed". 📸
3. **Put the dates back to D1.** Check the table at the top, field by field. **Save.** View again: back to "Registration … is now open". 📸
4. **If today is already after D1:** do it the other way round. Move D1 to **tomorrow** in the same four conditions, check that the "open" versions show, then put D1 back.
5. Optional, same idea for the Home card's countdown (D2) and Results (D3). Do at least one switch inside the card, to prove conditions work inside a Component.

**If you forget to put a date back,** the site shows the wrong state. Phase 8's pre-launch checklist (A6) re-checks every condition date.

---

## Step 7: one source for season facts (variables) (25 min) 📸🛑
The variables were created in Phases 2 and 4b (names in [CONVENTIONS.md](CONVENTIONS.md)). Here we check where they're accepted, then prove that changing one updates every page.

**7a. Which fields accept a variable** (on the test page)
**Where:** Pages list → **Test - new site (delete later)** → **Edit With Divi**. Add a temporary section at the bottom with one Text, one Heading and one Button module; delete it at the end.

For each field below, hover it and look for the **Dynamic Content** icon (the small icon at the field's right end that you used in Phases 2–4). Click it and see if your **New -** variables are listed. Fill in ✓/✗:

| Module → field | Icon? | Variables listed? | Notes |
|---|---|---|---|
| Text → body | | | Type `Registration and payment are both due by ` and then insert **New - Deadline time**, type ` on `, insert **New - Deadline date**, type `.` Does the sentence keep both the typed words and the two variables? |
| Heading → title text | | | Try `The ` + **New - Season Year** + ` Ohio State Invitational` |
| Button → Button Text | | | |
| Button → Button Link URL (try **New - Registration Form**) | | | |
| Countdown Timer → its date | | | probably ✗ |
| A Date & Time condition's date | | | probably ✗ |
| After choosing a variable: a ⚙ on the "chip" with **Before** / **After** text fields? | | | Only matters for "© 2026" in Step 8 |

📸🛑 Send the filled table plus one screenshot of the Dynamic Content list. **Expected on Divi 5.19:** a variable can sit inside a sentence (this arrived in 5.18), so the first two rows should be ✓. If they are, any year or date still typed in a sentence can be switched to its variable later (Phase 7b), which shortens the yearly list in 7b below.

Delete the temporary section (hover its blue outline → 🗑). **Save**.

**7b. Where facts are still typed** (the yearly "year sweep" list)
For each new page, view it live (logged in) and press **Ctrl+F**. Search each of: `2027`, `2026`, `January 23`, `Jan 23`, `December 4`, `11:59`, `6th`, `$110`, `Baker`, `April 17`, `May 14`, `$500`, `$750`, `$2,000`, `invitationals hosted`. For every hit that is **typed** (not a variable), note the page and the module, e.g. "Home → Invitational card → Heading → 2027". This list becomes the **typed season facts** table in the officers' guide (Phase 9). It replaces "remember every place the year appears".

Known typed spots already:
- the announcement bar sentences (Step 3)
- Home: the card's title and intro, and the first two Impact counters (Phase 4, "Season facts on this page")
- the Invitational pages' typed facts (phase-5.md, "Season facts on these pages"), e.g. the Overview's `23 events` and the Event Day times
- Our Impact: `5 invitationals hosted` (it goes up by one after each Invitational)
- Volunteer → **Other volunteer opportunities**: the National Tournament's date `May 14–15, 2027`, and the sentence "Ohio State also hosts this season's state and national tournaments" (the National Tournament has a different host each year)
- Sponsor Us → **Sponsorship levels**: the three amounts and their benefits

**7c. The change test**
1. In the builder (any new page): **Variable Manager** (stacked-cylinder icon) → **Text** → **New - Invitational Date Short** → change `Jan 23, 2027` to `Jan 23, 2027 TEST`.
2. Click **Save Variables**. If the builder then asks to save the page, **Save**.
3. **Exit**, and open every page that should show the short date. Each should read **Jan 23, 2027 TEST**. 📸 two of them.
4. Any page that still says "Jan 23, 2027" without TEST is typed, not linked: add it to the 7b list, or replace it with the variable now.
5. **Change it back** to `Jan 23, 2027` → **Save Variables**. Check one page again.
6. **The deadline:** same test with **New - Deadline date** → `Friday, December 4, 2026 TEST`. Check the **Overview** (the "Deadline" fact under "How registration works"), **Payment Details** (the "Deadline" fact) and the **Invitational FAQ** ("When is registration due?"). All three must show TEST. Change it back to `Friday, December 4, 2026` → **Save Variables**.
7. Repeat once with a **Links** variable: **New - Registration Form** → `https://forms.gle/TEST` → check that a Register button now points there (hover it, look at the bottom-left of the browser) → change it back to `https://forms.gle/yP8EdqAqbEzgXrN56` → **Save Variables**.

**The deadline lives in two places.** The variables **New - Deadline date** and **New - Deadline time** print it on the pages. The **D1** conditions (Steps 3 and 4) switch on it. They can't be linked, so the yearly checklist changes both.

---

## Step 8: copyright year (5 min, check only)
Phase 3 (Step 8.6) already built the copyright as its own Text module, and tried the automatic year there.

1. **Where:** Theme Builder → our card → **Custom Footer** → ✏ → **Layers** → **Footer** → **Footer bottom** → its 2nd column.
2. Read the copyright module's **Admin Label**:
   - `Copyright year (automatic)`: nothing to do. Check the real footer reads **© 2026 ·**. Done.
   - `Copyright year (edit every January)`: try once more, now that Divi is 5.19. In the module's body: hover → **Dynamic Content** icon → **Current Date** → ⚙ on the chip: **Date Format** **Custom** → `Y`, **Before** `© ` (with a space after ©), **After** ` ·` (a space, then the middle dot). If all three exist, delete the typed `© 2026 ·`, change the Admin Label to `Copyright year (automatic)`, **Save**, **Exit**, check the footer. If any of them is missing, leave it typed; it stays on the yearly checklist.

A page cache doesn't matter here: a few hours' delay on January 1 is fine.

---

## If something goes wrong
- **A version shows when it shouldn't:** open it → **Advanced → Conditions** → check **Is Before / Is After** and the date against the table. Remember the cache delay before deciding it's broken: check logged in, or with `?nocache=1`.
- **Nothing shows at all in a slot:** two versions have the same direction (both Is Before). Fix one.
- **All versions show on the live page:** conditions aren't working on our setup. 📸🛑 Delete the extra versions (by Admin Label) to get back to one module.
- **A condition inside the Invitational card doesn't switch, but the header ones do:** the Component may not keep conditions. 📸🛑 Don't rebuild the card; tell me.
- **A variable change broke a page:** set the variable back to the value in [CONVENTIONS.md](CONVENTIONS.md) → **Save Variables**.

---

## Checkpoint 7
- [ ] Timezone is New York; the cache delay is measured and written in the results table
- [ ] The CACHE TEST module is deleted
- [ ] The announcement bar has 3 versions (before D1 / D1→D3 / after D3)
- [ ] Every Register button in the Step 4 table (rows 1, 3, 4, 6, 7, 8) has a "Registration closed" twin
- [ ] The card has Countdown (before D2), Event today (D2→D3), Results (after D3)
- [ ] The Step 6 flip test worked (header and inside the card), and every date is back to the table values: D1 = **Dec 5, 2026, 12:00 AM**
- [ ] The 7a field table and the 7b typed-facts list are sent
- [ ] The variable change tests (short date, deadline date, registration form) updated every page, and the variables are back to normal
- [ ] Copyright year is automatic, or labeled "edit every January"

**Next:** Phase 7b, the polish pass ([FIX-LATER.md](FIX-LATER.md)), then Phase 8, launch.
