# Automations wishlist

Things the site should handle on its own, so nobody has to remember to edit the site every year.
We're **not building these yet**. This list is so we design for them now and pick a WordPress approach later.

Add new items at the bottom. Fill in "How" once we decide.

| # | Automation | Trigger | Status |
|---|---|---|---|
| 1 | Top announcement bar shows, hides, or changes its message by date | Registration opens or closes, event day | Idea |
| 2 | Updates move to "See past updates" when the season ends | End of season | Idea |
| 3 | Register buttons switch to "Registration closed" | Registration deadline | Idea |
| 4 | Countdown on the Invitational card hides or changes on event day | Event start time | Idea |
| 5 | Year, edition ("6th annual") and dates all come from one place | New season | Idea |
| 6 | Footer copyright year updates itself | January 1 | Idea |

---

## 1. Announcement bar by date

**What:** The red bar at the top of every page shows a message only while it's relevant. One possible schedule:

| When | Message |
|---|---|
| Registration open → deadline | "Registration is open for the 2027 Ohio State Invitational…" + Register link |
| Deadline → event day | Nothing, or "See you on January 23" + Event Day link |
| After the event | Nothing, or "Results are posted" + Results link |

**Inputs needed:** registration open date, registration deadline, event date.

**How (to decide):**
- Divi's **Condition Options** on a module (*Date & Time*: show only before or after a date). This needs no code. We still need to confirm it's in our Divi 5 install.
- Or a small script in Divi → Theme Options → Integration that reads the dates and hides the bar. It only works if the OSU network keeps scripts saved there (still untested).

## 2. Past updates archive

**What:** This season's updates show on the Invitational page. When the season ends they disappear from there but stay readable under "See past updates."

**How (to decide):** Make each update a WordPress **Post** with a season category (e.g. `season-2027`).
- The Invitational page shows only the current season's category.
- "See past updates" is the archive of the other seasons.
- Each year, someone changes one category setting instead of moving content by hand.

## 3. Registration closed

**What:** After the deadline, every "Register your team" button becomes "Registration closed" (or disappears).

**How (to decide):** Same options as #1. Both buttons could be on the page, each with an opposite date condition.

## 4. Countdown on event day

**What:** When the countdown hits zero, show "Happening today" or hide it, instead of 00:00:00:00.

**How (to decide):** Divi's Countdown Timer module has no "after" state. We'd use Condition Options (#1) or a tiny script.

## 5. One source for season facts

**What:** The year, edition number, date, venue and form link are typed in one place, and every page uses them. The prototype already does this: `SITE` in `prototype/assets/site.js`.

**How (to decide):** Divi doesn't have site-wide variables out of the box. Options:
- A **Global** module (edit once, updates everywhere) for the card and the announcement.
- A shortcode plugin, if the OSU network allows plugins.

## 6. Copyright year

**What:** The footer shows the current year.

**How (to decide):** Divi's footer usually supports a dynamic year. If not, a one-line script.
