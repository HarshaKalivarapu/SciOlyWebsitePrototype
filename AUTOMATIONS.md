# Automations

Things the site handles on its own, so nobody has to remember to edit it every year. The click-by-click build is in [wp-steps/phase-7.md](wp-steps/phase-7.md). Add new items at the bottom.

| # | Automation | Trigger | Status |
|---|---|---|---|
| 1 | The top announcement bar changes its message by date | Registration deadline, event day | Planned: Phase 7, Step 3 |
| 2 | Register buttons switch to "Registration closed" | Registration deadline | Planned: Phase 7, Step 4 |
| 3 | The countdown on the Invitational card changes on event day | Event start time | Planned: Phase 7, Step 5 |
| 4 | Footer copyright year updates itself | January 1 | Built in Phase 3, checked in Phase 7, Step 8 |
| 5 | Year, edition, dates, deadline and fee come from one place | New season | Planned: Phase 7, Step 7 (variables made in Phases 2, 4b and 5b) |
| 6 | W-9 requests are answered automatically | Someone submits the W-9 request form | Planned: Phase 5 (Payment Details), checked in Phase 8 (A3) |
| 7 | The parking map updates without a website edit | An officer moves a pin in Google My Maps | Planned: Phase 5 (Event Day) |

**The 2027 season's dates:** the registration deadline (registration **and** payment) is **Friday, December 4, 2026, 11:59 PM**, so the deadline switches (items 1 and 2) happen at **Dec 5, 2026, 12:00 AM**. The event starts **Jan 23, 2027, 7:30 AM** (item 3), and the event day is over at **Jan 24, 2027, 12:00 AM** (items 1 and 3).

**Page caching:** public pages are cached, so a date switch may reach visitors a little late. Phase 7, Step 2 measures by how much.

**No announcements:** the site has no news posts or past-updates archive. Coaches get tournament updates by email ([wp-steps/phase-6.md](wp-steps/phase-6.md)).

---

## 1. Announcement bar by date
| When | Message |
|---|---|
| Until the registration deadline (before Dec 5, 2026, 12:00 AM) | "Registration for the 2027 Ohio State Invitational is now open." + Register link |
| Deadline → day after the event | "Registration is closed. See you on Saturday, January 23." + Event Day link |
| After the event | "Thank you for joining the 2027 Ohio State Invitational." + Results link (Past Tests & Results) |

**How:** three copies of the announcement row in the header, each with a Divi **Conditions → Date & Time** rule. Exactly one shows at a time. No code needed.

## 2. Registration closed
**How:** each Register button has a twin, "Registration closed" (linking to Contact), and the two have opposite date conditions (before / after the deadline). The buttons: the header bar (phones and tablets), the Invitational card on Home, the Overview (twice: "Ready to register?" and the closing band) and Our Impact (twice: the "Our tournament" row and the closing band). Links inside a sentence (Overview step 1, the Invitational FAQ) can't switch; they stay, and the Google Form itself closes at the deadline.

## 3. Countdown on event day
**How:** three versions with date conditions: the countdown before the event, "Happening today" on the day, and "Results" afterwards. Divi's Countdown Timer has no "after" state of its own.

## 4. Copyright year
**How:** Divi's **Current Date** dynamic content with the format `Y`, if it works in the footer text (tried in Phase 3, Step 8.6). If it doesn't, the year is typed, and the module's Admin Label says "edit every January".

## 5. One source for season facts
**How:** Divi's **Variable Manager** holds Text and Links variables (names in [wp-steps/CONVENTIONS.md](wp-steps/CONVENTIONS.md)), e.g. "New - Invitational Date", "New - Team Fee", "New - Deadline date" / "New - Deadline time", "New - State Tournament Date" and "New - Registration Form". Each season you change them once, and every field that uses them updates.

**One thing a variable can't do:** a date **condition** can't read a variable. So the deadline is typed twice each year: once in **New - Deadline date** / **New - Deadline time** (what the pages print) and once in the D1 conditions (what switches). Both are on the yearly checklist (Phase 9).

**Divi version:** the site was updated to **5.19.0** around Nov 17, 2026. Since 5.18, a variable can sit inside a sentence ("The [New - Season Year] Invitational"), so few facts need retyping each season. Phase 7, Step 7a tests it on the real site. The facts that stay typed are listed in the Phase 9 guide.

## 6. W-9 requests
**How:** the "Request a W-9" form on Payment Details is a **Google Form** in the club's Google account (School Name, Full Name, Email). A small **Google Apps Script** attached to the form emails the W-9 PDF, kept privately in the club's Google Drive, to the address entered, and the response sheet logs every request. The W-9 is never uploaded to the website; the old site's public W-9 page and PDF are removed (Phase 8, A3). Each time the club gets a new W-9, the PDF in Drive is replaced (yearly checklist).

## 7. Parking map
**How:** the map on Event Day is a **Google My Maps** map in the club's Google account, embedded with its `<iframe>` code. Officers move or rename pins in Google My Maps, and the website shows the change by itself. Only the numbered key beside the map is typed on the page, so it's edited when a place changes (Phase 9, section 3).
