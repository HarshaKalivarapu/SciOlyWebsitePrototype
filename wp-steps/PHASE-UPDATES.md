# Phase-file updates waiting for the final prototype

The prototype changed a lot in the Nov 19–22 review rounds. This file collects every change the phase files (and wp-css/) will need, so nothing is lost before we update them. Work through it once the prototype is final. Tick items off as they're done.

## Site-wide decisions
- [ ] **Invitational subtabs, new order:** Overview, Payment Details, Events & Rules, Event Day, Past Tests & Results, FAQ.
  - Phase 3: the page tree, menu order and the Subtabs - Invitational menu.
  - Phase 5: the subtab bar.
- [ ] **Announcements removed** (Nov 22). Only coaches need announcements, and they get emails.
  - Phase 3: drop the Announcements and Past Updates pages (or set them to Draft).
  - Phase 6 (posts, season categories, Past Updates) becomes unnecessary or optional; review it.
  - AUTOMATIONS.md items that depend on posts need review.
  - Phase 8: remove those pages from the checklist.
- [ ] **"For School Treasurers" renamed "Payment Details"** (the slug can stay `treasurers`).
  - Phase 3: lines ~112 and ~173.
  - Phase 5: Step 5 (~lines 486, 516) and Step 15.
- [ ] **"Coach FAQ" renamed "Invitational FAQ"**, written for everyone. Phase 5 Step 14.
- [ ] **What We Do merged into Impact.**
  - Phase 3: drop page 13 and its subtab row. Impact's description becomes "What we do and the difference it makes".
  - Phase 5b: delete Step 2 and rewrite Step 3.
  - Phase 7: row 8's Register button moves to Impact.
  - Phase 8: the page count drops to 17, and the `/seminars/` and `/outreach/` redirects point to Impact.
  - **The real site:** the empty "What We Do" page (slug `what-we-do`) needs to be set to Draft or deleted, then redirected to Impact.
- [ ] **"Student FAQ" becomes "Get Involved FAQ"** (menu label "FAQ"). Join's description becomes "For OSU students: roles and how to join".
  - Phase 3: lines ~180, 183, 222.
  - Phase 5b: lines ~14, 122, 125, and the FAQ step.
- [ ] **No interest form.** Delete the "New - Interest Form" variable.
  - CONVENTIONS.md: line ~35.
  - Phase 5b: lines ~84 and 846.
- [ ] **No committees anywhere.** The club roles are Event Supervisor and Member / Volunteer.
- [ ] **Officers:** Core 4 + Exec 9 = 13, plus 2 faculty advisors. No past officers.
- [ ] **New variable:** "New - Payment Due" (a Text variable). Used on Payment Details, the Overview and the FAQ.
- [ ] **Contact form:** Divi's Contact Form module, which emails the club Gmail. It replaces the Google Form embed plan in Phase 5b Step 9 (9b/9c get rewritten).
- [ ] **W-9:** a request form that auto-sends the W-9 (a Google Form + Apps Script in the club's Google account), not "email us".
- [ ] **Help Desk replaces "HQ"** in every tournament-day text.
- [ ] **Home (already built):** the hero lead and the "Join the club" column. See FIX-LATER.md → Content.
- [ ] **General build fixes from Phase 4** (FIX-LATER.md → "Fix in the phase files"):
  - Starter items are Block, not Flex.
  - Section Vertical Gap.
  - Type units in Min Height.
  - Links as `<a>` in the Text tab.

## Round 11 (Nov 22, latest)
- **Past Tests:** the year list is decided as "Like Key details": the table (Year | Tests & answer keys | Results) with no box, a 2px dark top rule, thin rules between rows, gray small caps column labels, and each year in bold body text (600, 18px). The other designs are removed.

## Round 10 (Nov 22)
- **Payment Details:** the Details part is the Split layout (decided): the h3 + sentence on the left, the fee and due date with red side bars on the right (`so-tr-dates`).
- **Events & Rules:**
  - The "Knowing the type…" sentence is removed. The label is "This season's events" (decided).
  - Type columns use the site's standard type: H3 24px; description in body text (17px, muted); event names 17px regular ink with red dots; label 13px gray small caps.
- **Event Day:** What to bring is the open column (decided): one bulleted list on the right, 2px top rule, thin rules between items, no box.
- **Past Tests:**
  - Best practices sits below the list (decided).
  - Year list designs still compared: Table with columns (default) / **Like Key details** (new: no box, 2px top rule, gray small caps labels, years in bold body text) / Open columns, table layout / Open columns / Year with links below.

## Round 9 (Nov 22)
- **Who We Are:** the mission is decided: "We work to strengthen Science Olympiad in Ohio by hosting a fair and accessible invitational tournament and championing the next generation of scientists and engineers."
- **Impact:** quotes are decided as "Quote mark first" (open columns: red quote mark, quote, attribution).
- **Our Team:** group titles are bold (700) in both colors. The color (gray / red) is still Undecided.

## Round 8 (Nov 22)
- **Events & Rules:** the H2 is **"Events list"** (decided). Each type column has a small gray label on a thin rule between the description and the list. Wording is still being compared (`ev-kicker`: "This season's events" (default) / "This season" / "This year").
- **Event Day:**
  - All sections are left-aligned (decided); the Awards photo is on the right.
  - The food heading is **"Dining"** (decided).
  - What to bring: heading left, one bulleted list right. `ed-bring-look` compares "Open column" (default: 2px top rule, thin rules between items, no box) with the boxed list.

## Round 7 (Nov 22)
- **Who We Are:** heading sizes unified. The Different titles and value names are 24px, like Home's Start-here titles. Every heading is IBM Plex Serif 600.
- **Impact quotes:** open columns with a large red quote mark, then the quote, then the attribution (muted, below). The alternative is "Label first".
- **Our Team:** the H2 is "Meet the team". With Pres & VP first, a single "Officers" group title replaces Core / Exec. Group title color is now Undecided.
- **Payment Details:** the Details part has a `tr-details-look` toggle. The default "Split" is the Overview's registration ending flipped: the h3 + sentence on the left, the fee and due date with red side bars on the right.

## Invitational, round 6 (Nov 22, latest): supersedes Rounds 4–5 where they conflict
- **Overview:** Key details is the ruled `so-kv` grid. Registration ends with the split row: two dates (red side bars) on the left; "Ready to register?", a sentence and the buttons on the right. The Overview has no toggles left.
- **Payment Details:**
  - The fee section (eyebrow "Fee and payment") has two parts with the same head style: **Details** (`#tr-details`: a sentence plus the two-column facts strip) and **Payment options** (`#tr-options`).
  - Options layout: open columns, numbered list or rows (decided once the VP sends the 3 methods).
- **Events & Rules:** plain columns with a red top rule. Each column gets a small gray "This season" label (`ev-kicker`). H2 per `ev-heading` (default "Events by type").
- **Past Tests:** a new option, "Open columns, table layout". The default is still the table.
- **Event Day:**
  - Schedule notes are cards with a red top. Who to contact is three Text columns like Impound (Discord / Help Desk / Email).
  - What to bring: `ed-bring-look` (default: open columns in 3 groups).
  - Undecided: `ed-jump-look` (bar / dividers / arrows) and `ed-key-look` (place name first / numbered).
- **Removed large-value variants:** the CSS recipe is saved in wp-notes/backups/facts-block-variants.md.

## About, round 4 (Nov 22): supersedes earlier About notes
- **Who We Are:**
  - The mission is one sentence (the chosen `ab-mission`, default: "…championing the next generation of scientists and engineers.").
  - Different is a numbered list: a 2-column row of Text modules with a 2px top border and red 01–04. The members/alumni line is removed.
  - The order is Undecided (Mission·Different·Values·Story or Mission·Story·Different·Values). Story is hidden by default.
- **Impact:**
  - Row 1 has no facts table (two general paragraphs plus buttons). Row 2's label is "What we offer". Row 3 says "Each spring, on Ohio State's campus", with no date.
  - The numbers are always the dark band (no `im-numbers`).
  - Quotes use role + one detail, in the chosen `im-quote-look` (default: Start-here open columns). This needs a `so-quote-text` serif style in the CSS.
- **Our Team:**
  - Group titles are a small uppercase label with a rule to the right, gray or red (`tm-group-color`).
  - No role descriptions.
  - Faculty advisors are a third group inside the officer section (H2 "Officers and faculty advisors"). There's no separate advisors section and no advisors sentence.
  - Layout (Core+Exec / Pres & VP first) and card style (Photo cards / Portraits) are Undecided.

## Round 5 (Nov 22, latest): supersedes Round 4 where they conflict
- **Overview:**
  - The intro is three fixed paragraphs, ending on the season.
  - Key details use the chosen `ov-facts-look` (default: red top rules, large serif values). This becomes a **shared facts block** (`.facts` + modifiers) in styles.css / 05-blocks.css.
  - Registration ends with the chosen `ov-reg-end` (default: a gray "Key dates" panel with a lead-in and buttons; no "Team spots" cell). A new variable is likely: "New - Registration Deadline".
  - "Ways to support" uses Home's `so-paths-cols` columns, not Blurbs.
- **Payment Details:** `tr-due` uses the same facts block. Payment options become 3 options in the chosen `tr-options-look` (default: Start-here columns). The VP will supply the methods.
- **Events & Rules:** the type blocks use the chosen `ev-cards` (default: plain column with a red top rule). The links are buttons only.
- **Past Tests:** the table is the default; the alternatives are open columns or year with links below.
- **Event Day:**
  - `ed-align` (default: all left), `ed-jump-look` (default: bordered bar with label), `ed-side-look` (default: outlined boxes), `ed-key-look` (default: place name first), `ed-contact-look` (default: open columns).
  - What to bring is plain bullets. The Impound intro is "Their own procedures". Dining is open columns.
  - Place names are bold in Parking.
- **FAQ:** the topic list is beside the questions (decided, toggle removed).
- **Undecided (site-wide):** "Numbered steps" left or centered. If centered, `.steps` gets the centering rules in 05-blocks.css.
- **Shared CSS:** `.paths-cols` / `.pc` are now used on inner pages too, so move them from "Home" into the shared blocks (04-home.css to 05-blocks.css, or note it).

## Round 4 (Nov 22, later): this supersedes the per-page notes below wherever they conflict
- **Overview:**
  - H2 "What is the Ohio State Invitational?" with the chosen `ov-intro` text (default: two paragraphs).
  - Key details: eyebrow "This year's tournament", built in the chosen `ov-facts-look` (default: a white panel with dividers, like Home's card).
  - Registration has **3** steps (Register your teams / Pay the entry fee / Look out for confirmation), *then* the dates strip, then the buttons.
  - The section is renamed "Ways to support the Invitational".
- **Payment Details:**
  - Eyebrow "Fee and deadline"; the fee strip uses the chosen `tr-due` look.
  - No how-to-pay steps. A new **Payment options** table (`#tr-options`: methods, payee, mailing address; the VP will supply these).
  - The W-9 form has School Name / Full Name / Email only.
  - Closing: "Contact us, and a member of our team will help you out."
- **Events & Rules:**
  - Two sections. Events: 4 type cards (Test/Lab/Hybrid/Build) with the shortened text and this season's event names, plus the event links. Official rules: the Rules Manual and Corrections links.
  - No Helpful resources section.
  - Toggles: `ev-cards`, `ev-links-look`.
- **Past Tests:** a year table (Year / Tests & answer keys / Results) by default, with Best practices below it in the same section. Toggles: `pt-list-look`, `pt-layout`.
- **Event Day:**
  - Jump links with dividers, not pills. The schedule's side notes are plain.
  - What to bring has new text and filled checkboxes.
  - "Parking and drop-off": the map beside a numbered key.
  - Arrival: the **Check-In Desk**, which serves as the Help Desk for the rest of the day.
  - Impound has an informative intro and no times or rooms. The `ed-impound` and `ed-offcampus` toggles are gone.
  - Food is titled "Dining" and laid out as open columns, like Home's Start here.
  - Awards: coaches get the location and Zoom link by email.
  - Contact: 3 white cards.
  - Toggles: `ed-jump-look`, `ed-side-look`, `ed-check-look`, `ed-parking-look`, `ed-impound-intro`, `ed-food-title`, `ed-food-look`, `ed-contact-look`, `ed-bring`.

## Per page (details are in the agents' notes below; re-read the prototype page when updating)
- [ ] **Overview** (Phase 5 Step 8): rewrite it.
  - The intro leads with the Invitational (the chosen `ov-intro` version) and has no buttons.
  - Six key facts with no notes, 3 per row, under the chosen `ov-facts-title` heading.
  - Registration section: a dates strip (closes / payment due / first come, first served), 4 steps, then Register + Payment Details buttons. The W-9 callout is removed.
  - A new "Other ways to support" section: 3 Blurbs with no icons.
  - The closing band has Register + Contact us.
- [ ] **Event Day** (Phase 5 Step 11): rewrite it.
  - Order and backgrounds: Schedule W, What to bring S, Parking W, Arrival S, Impound & self-scheduling W, Food S, Awards W, Who to contact S.
  - Removed: Quick facts and the stamp, Rules of the day, the buildings list, all icons, the phone tile.
  - Jump links sit inside Schedule. The ids are now `parking` (was `getting-there`) and `arrival` (was `check-in`).
  - The map is a Google My Maps embed with 4 pins (drop-off, Help Desk, bus, car) plus a key and a Vehicle/Where/Notes table.
  - The food list (6 places plus North High Street) needs Saturday hours.
  - Contact has 3 cells: Discord, Help Desk, Email.
- [ ] **Events & Rules** (Phase 5 Step 12), round 3: rewrite it as Events (the 4 types Test/Lab/Hybrid/Build, no icons, plus an "Event descriptions" strip), then Rules (Rules Manual only), then Helpful resources (4 plain cards: event descriptions, Rules Manual, corrections & clarifications, Scioly.org wiki). The `ev-list` and `ev-mods` toggles are gone. Earlier notes:
  - Trial events are removed, as are Local rules and the `ev-mods` toggle.
  - No "2027".
  - The event list uses the chosen `ev-list` option.
  - The event-list URL is soinc.org/learn/c-event-short-descriptions.
  - A Helpful resources block replaces the closing band.
- [ ] **Past Tests** (Phase 5 Step 13): rebuild it as one section, a 7/12 year list (`pt-yrs`: year, Tests & keys, Results) next to a 5/12 "Best practices" box. No closing band.
- [ ] **FAQ** (Phase 5 Step 14): rename it.
  - Every answer is rewritten in the "at the following link" style, with plain links and no icons.
  - No intro line and no help card; the sticky Topics list stays.
  - The score-dispute question is removed.
  - The closing band is "Can't find an answer?".
- [ ] **Payment Details** (Phase 5 Step 15): rename it.
  - The fee/due block is the chosen `tr-due` option.
  - Three steps: Fill out the registration, Send payment, Look out for confirmation.
  - The W-9 is a request form (Google Form + Apps Script auto-email; embed or button).
  - Closing: "…a member of our team will help you out."
  - The phase-5 principle at line ~37 ("opens a pre-filled email") changes too.
- [ ] **Who We Are** (Phase 5b Step 1), round 3: the order is Mission, Different, Values, then Story (hidden by default). The new mission has no supporting line. Different is 4 plain cards with no icons (Run by students, Original tests, Explore Ohio State, Familiar ground for state), and the intro mentions the faculty advisor team. Values are 5 ruled rows (Fairness, Accessibility, Attention to detail, Integrity, Community). Story keeps 2 facts only. Earlier notes:
  - the chosen mission
  - the section order
  - the "Different" section is 4 Blurbs, with the alumni point as one line only
  - the "Our impact" link
- [ ] **Impact** (Phase 5b Step 3), round 3: no intro line, and the heading is "Four ways we make a difference". The rows are Tournament, Our club (bi-weekly meetings, workshops, socials), State Tournament (no Nationals), and Cadaver labs & outreach. The band has 4 stats: invitationals, schools, volunteers, students reached. "How a season comes together" is removed. There are 3 quotes (coach / Event Supervisor / volunteer) as Testimonial modules. Earlier notes:
  - program rows
  - "By the numbers" band (copy Home's)
  - a 3-step season
  - the quote and the CTA
  - no table and no milestones
- [ ] **Our Team** (Phase 5b Step 4), round 3: no intro line. Group titles are the chosen `tm-group-look` (default: serif H3 + thin rule). Exec order: Treasurer Liaison, ES Coordinator, Test Writer ×2, Build Event ×2, Volunteer, Outreach ×2. Treasurer Liaison gets the `so-officer--stack` class. The advisors sentence is the chosen `tm-advisor-text`. The CTA has no "experience" line, and its second button is "Contact us". Earlier notes:
  - Leadership / Our officers
  - 13 Person cards in groups (the chosen layout)
  - an Advisors section
  - no committees, no past officers
  - new CTA copy
- [ ] **Join the Club** (Phase 5b Step 5): Two roles, Time commitment (3 tiles + outline + Meetings), the leadership path, the officer board, Three ways to join, a new CTA.
- [ ] **Volunteer** (Phase 5b, ~lines 500–570):
  - Invitational-first intro
  - What to expect, then roles (3 or 5)
  - 3 steps to sign up
  - Other opportunities (State Apr 17, 2027; Nationals May 14–15, 2027 at OSU)
  - no Key dates, no t-shirts
- [ ] **Sponsor Us** (Phase 5b Step 7):
  - new order
  - no facts table, no bars
  - general "What your support makes possible" cards
  - Join us + past sponsors + Get in touch
- [ ] **Get Involved FAQ:** 3 groups (Joining, Volunteering, Sponsoring).
- [ ] **Contact** (Phase 5b Step 9):
  - one "Find the right page first" section
  - the Contact Form module (email `osuscienceolympiad@gmail.com`, Name/Email/Message, basic captcha, success message)
  - no Google Form, no routing
- [ ] **wp-css:** `05-pages-invitational.css` and `05-pages-about-involved.css` get rewritten from the final page CSS. The removed blocks' rules can go: `wd-`, `so-sp-bars`, `so-sp-wall`, `so-tm-past`, `so-tm-committees`, `so-pt-list`.
