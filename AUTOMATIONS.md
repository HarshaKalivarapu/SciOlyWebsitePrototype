# Automations

Things the site handles on its own, so nobody has to remember to edit it every year. The click-by-click build is in [wp-steps/phase-7.md](wp-steps/phase-7.md), and announcements are in [wp-steps/phase-6.md](wp-steps/phase-6.md). Add new items at the bottom.

| # | Automation | Trigger | Status |
|---|---|---|---|
| 1 | The top announcement bar changes its message by date | Registration deadline, event day | Planned: Phase 7, Step 3 |
| 2 | Updates move to "Past updates" when the season ends | End of season | Planned: Phase 6 |
| 3 | Register buttons switch to "Registration closed" | Registration deadline | Planned: Phase 7, Step 4 |
| 4 | The countdown on the Invitational card changes on event day | Event start time | Planned: Phase 7, Step 5 |
| 5 | Year, edition and dates come from one place | New season | Partly possible: Phase 7, Step 7 |
| 6 | Footer copyright year updates itself | January 1 | Planned: Phase 7, Step 8 |

**Page caching:** public pages are cached, so a date switch may reach visitors a little late. Phase 7, Step 2 measures by how much.

---

## 1. Announcement bar by date
| When | Message |
|---|---|
| Until the registration deadline | "Registration for the 2027 Ohio State Invitational is now open." + Register link |
| Deadline → day after the event | "Registration is closed. See you on Saturday, January 23." + Event Day link |
| After the event | "Thank you for joining the 2027 Ohio State Invitational." + Results link |

**How:** three copies of the announcement row in the header, each with a Divi **Conditions → Date & Time** rule. Exactly one shows at a time. No code needed.

## 2. Past updates archive
**How:** each update is a WordPress **Post** in a season category (e.g. "2027 season"). The Announcements page lists the current season; Past updates has one block per earlier season. Each new season: switch one category and add one block (it's on the yearly checklist).

## 3. Registration closed
**How:** each Register button has a twin, "Registration closed", and the two have opposite date conditions (before / after the deadline).

## 4. Countdown on event day
**How:** three versions with date conditions: the countdown before the event, "Happening today" on the day, and "Results" afterwards. Divi's Countdown Timer has no "after" state of its own.

## 5. One source for season facts
**How:** Divi's **Variable Manager** holds Text and Links variables (names in [wp-steps/CONVENTIONS.md](wp-steps/CONVENTIONS.md)), e.g. "New - Invitational Date" and "New - Registration Form". Each season you change them once, and every field that uses them updates.

**Divi version:** the site was updated to **5.19.0** around Nov 17, 2026. Since 5.18, a variable can sit inside a sentence ("The [New - Season Year] Invitational"), so far fewer facts need retyping each season. Test it once on the real site first.

## 6. Copyright year
**How:** Divi's **Current Date** dynamic content with the format `Y`, if it works in the footer text. If it doesn't, the year is typed, and the module's Admin Label says "edit every January".
