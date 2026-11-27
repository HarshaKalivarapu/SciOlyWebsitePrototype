# Phase 9: Handoff

**What you'll end with:**
- The right people with the right WordPress roles
- **"How to edit the OSU SciOly website"**: a Google Doc owned by the club's Google account, with a screenshot for every recipe
- A copy of our CSS where officers who don't use git can find it
- Proof it works: an officer swaps an officer card using only the guide

**Time:** about 2 hours, plus 20 minutes with an officer for the test. **Before you start:** Phase 8 is done and the new site is live.

---

## Step 1: accounts and roles (15 min)
**Where:** Admin → **Users → All Users** (to check) and **Users → Add New** (to add). On CampusPress, adding a person may ask for their OSU username or email. If it doesn't accept them, 📸🛑.

| Role | Who | Can |
|---|---|---|
| **Administrator** | **Two people:** the webmaster/VP and the President (so the site never depends on one person who graduates) | Everything: Theme Builder, plugins, Custom CSS, menus, users. The only role whose saves keep **embeds** (scripts, iframes) intact. |
| **Editor** | Officers who update pages (team page, past tests, event info) | Edit every page, upload files. **No** plugins, settings, Theme Builder or users. |

There's no Author role: Authors can only write posts, and the site has no posts.

Rules that go with the roles:
- **Pages with embeds are edited by Administrators only.** WordPress may strip `<script>` and `<iframe>` code when someone with a lower role (Editor) saves a page that contains them. Find every Code module with an embed and check its **Admin Label** starts with `EMBED -`. At least:
  - **Event Day**: the Google My Maps parking map
  - **Payment Details**: the W-9 request form, if Phase 5 embedded it (if it's a Button that opens the form, it's not an embed)
  - any `SCRIPT -` module (e.g. Home's countdown fix inside the Invitational card)

  Then list those pages in the guide (sections 9 and 11), and paste each embed's code into an appendix at the end of the Google Doc, so it can be restored.
- When an officer leaves: **Users → All Users** → hover them → change their role to **Subscriber**, or **Remove** them.

📸 The Users list.

## Step 2: put the guide in a Google Doc the club owns (60 min)
1. Sign in to Google as the club's account (`osuscienceolympiad@gmail.com`), not your personal one. That way the doc survives when officers graduate.
2. Google Drive → **New → Folder** `Website`. Inside it: **New → Google Docs** → title `How to edit the OSU SciOly website`.
3. Copy everything under **"The editing guide"** below (from its first heading to the end of this file) and paste it into the doc. In VS Code: open this file's **Preview** (Ctrl+Shift+V), select from the first guide heading to the end, copy, and paste into Google Docs. That keeps headings and tables.
4. **Fill in the blanks:** the cache delay (Phase 7/8) at the top of section 2, the typed season facts table (Phase 7, Step 7b) in section 2, the embed pages in section 9, and the embed codes in the appendix.
5. **Screenshots:** do each recipe once on the real site (sections 3–8), taking a screenshot (**Win+Shift+S**) at each numbered step that has a button to find. Paste each one under its step in the doc. For recipes you don't want to really change (e.g. a color), stop before saving and click **Exit → Don't save**.
6. **Share:** **Share** button → add the officers as **Editors** of the doc. Under **General access**, keep **Restricted**.
7. Put the doc's link in the club's officer group chat and in the officer transition notes.

## Step 3: a copy of the CSS for officers without git (10 min)
1. Admin → **Appearance → Custom CSS** → select from the `NEW SITE CSS (so-) START` line to the `END` line → **Ctrl+C**.
2. In the `Website` Drive folder: **New → Google Docs** → title `Website CSS (copy of the live block)` → paste.
3. At the top of that doc, type: `Source of truth: the wp-css/ folder in the webmaster's repo. If that's unavailable, this copy. Last copied: [date].`
4. Every time the CSS changes, update both (the guide says so too).

## Step 4: the test (20 min)
Sit with an officer who hasn't done it before. They open only the Google Doc and do **section 5, "Swap officer cards"**: change one card's name and photo, check the real page, then put it back (or keep it, if it's a real update). You don't help. Write down every spot where they hesitated, and fix the guide there.

## Checkpoint 9
- [ ] Two Administrators; the other officers who edit are Editors
- [ ] The guide is a Google Doc in the club's Drive, with screenshots, shared with the officers
- [ ] The CSS copy is in the same folder
- [ ] An officer swapped an officer card using only the guide
- [ ] The measured cache delay (Phase 7/8) is filled in at the top of section 2, and the typed season facts table is filled in

---

# The editing guide (copy to a shared doc)

**How to edit the OSU SciOly website**
For officers of Science Olympiad at Ohio State. Site: `https://org.osu.edu/osuscioly/`. Admin: `https://org.osu.edu/osuscioly/wp-admin/`.

## 0. Five rules before you touch anything
1. **Change things in one place.** Colors, fonts, the year, dates, the deadline, the fee and the form link are **variables** (section 7). Repeated blocks (the subtab bars, the Invitational card on Home) are **Components** (Divi's word for a "global" block): editing one copy edits all of them.
2. **Never edit an old page** (anything under "Old site (2019–2026)"), and never open one in the Divi builder. They're an archive in an older format.
3. **Never edit anything marked "Default"** in Divi: the Default Website Template, a starred (default) preset, Divi's built-in colors/fonts, Theme Options or the Customizer. Each one restyles every page. Everything we made starts with **"New -"**.
4. **Look at the real page after saving,** not just the builder. Some things only show (or break) on the real page. Check phones on the real page too (F12 → Ctrl+Shift+M): the builder's phone preview doesn't run the menu.
5. **When in doubt, stop and screenshot.** Ctrl+Z undoes in the builder. Leaving the builder with **Exit → Don't save** throws away the changes.

**Words used below:**
- **The builder:** Divi's page editor. Open a page → **Edit With Divi** (or **Enable Visual Builder** on the black bar at the top of the page).
- **Settings panel:** opens on the right when you click a module. Tabs **Content / Design / Advanced**.
- **Layers:** the 2nd icon in the builder's far-left bar. Lists everything on the page by name. Use it to select the right thing.
- **Variable Manager:** the **stacked-cylinder** icon in the builder's far-left bar.
- **Admin Label:** the name a module shows in Layers. Ours say what the module is, e.g. `Register (before D1)`.

## 1. Where things are
| What | Where |
|---|---|
| Pages | Admin → **Pages** |
| Header and footer (every page) | Admin → **Divi → Theme Builder** → the card **New site** → ✏ on **Custom Header** or **Custom Footer** |
| Menu items | Admin → **Appearance → Menus** → **Main menu (new)** (the header), the three **Footer - …** menus, the three **Subtabs - …** menus |
| Files (photos) | Admin → **Media** |
| Past tests | The club's Google Drive, one folder per year (section 6) |
| Parking map on Event Day | **Google My Maps**, in the club's Google account (section 3) |
| Registration form | **Google Forms**, in the club's Google account |
| W-9 requests | **Google Forms** (the W-9 request form) and its response sheet, in the club's Google account. The W-9 PDF itself is in the club's Drive, never on the website. |
| Contact form messages | The club's Gmail (`osuscienceolympiad@gmail.com`) |
| Old-address redirects | Admin → **Tools → Safe Redirect Manager** |
| Our CSS | Admin → **Appearance → Custom CSS**, between the `NEW SITE CSS` markers (section 10) |

## 2. The yearly checklist (each new season, around August)
**Page caching:** visitors can see a change up to **___ minutes** late (measured at launch). Logged-in officers see it immediately. To check what visitors see right away, add `?nocache=1` to the address.

**The three dates of the season** (used in every date condition):

| Name | 2027 season | Next season |
|---|---|---|
| D1: registration deadline (enter midnight **after** the last day) | Deadline Fri, Dec 4, 2026, 11:59 PM → type **Dec 5, 2026, 12:00 AM** | |
| D2: event starts | Jan 23, 2027, 7:30 AM | |
| D3: event day over (midnight after) | Jan 24, 2027, 12:00 AM | |

**Checklist:**

| ☐ | What | Where | How |
|---|---|---|---|
| ☐ | **Season facts** | Builder (any page) → **Variable Manager** → **Text** and **Links** | Change: **New - Season Year**, **New - Edition**, **New - Invitational Date**, **New - Invitational Date Short**, **New - Venue**, **New - Team Fee**, **New - Deadline date** (same format as now: `Friday, December 4, 2026`), **New - Deadline time** (`11:59 PM`), **New - State Tournament Date** (no weekday: `April 17, 2027`), **New - Registration Form** (the new Google Form link) and **New - Volunteer Form** (if the volunteer sign-up form is new). Click **Save Variables**. The deadline variables are what pages *print*; the D1 conditions below are what *switches*. Change both. |
| ☐ | **Date conditions** | See "Every date condition" below | Each module → **Advanced → Conditions** → set the date to D1, D2 or D3 as its Admin Label says |
| ☐ | **Countdown date** | **Home** → the Invitational card (a Component: **Edit Component**) → **Countdown Timer** | Its date = **D2** |
| ☐ | **Typed season facts** (text a variable can't reach) | The "Typed season facts" table below | Edit each spot by hand. Then on each page press Ctrl+F for last year (e.g. `2027`) to catch any you missed. |
| ☐ | **Event lists** | **Events & Rules** page | Section 4b |
| ☐ | **Past tests and results** (five years shown) | **Past Tests & Results** page | Section 6 |
| ☐ | **Officer cards** (Portraits) | **Our Team** page | Section 5. If a role is added, renamed or dropped, also update its line under **The officer board** on **Join the Club**. |
| ☐ | **Parking map** | Google My Maps (club account), and the key beside the map on **Event Day** | Section 3 |
| ☐ | **Event Day** | **Event Day** page | Reread it: the schedule times and link, rooms, the self-scheduling deadline, the dining places and their Saturday hours, the awards ceremony, who to contact |
| ☐ | **Payment Details and the FAQs** | Those pages | Reread them for last year's policies (refunds, purchase orders, the awards stream). The fee and deadline update with the variables. |
| ☐ | **Other volunteer opportunities** | **Volunteer** page → its last section | The State Tournament date follows **New - State Tournament Date**. The **National Tournament** card is typed: its date (`May 14–15, 2027`) and its link. The National Tournament has a new host each year, so if it isn't at Ohio State this season, delete its card and change the sentence above the cards so it names only the state tournament. |
| ☐ | **Sponsorship levels** | **Sponsor Us** page → **Sponsorship levels** and **Join us** | Check the three levels' amounts and benefits with the Treasurer (`$500–$749`, `$750–$1,999`, `$2,000+` for 2027), and the past sponsors (names, logos and their permission to be listed). |
| ☐ | **The club's numbers** | **Our Impact** → the dark numbers band; **Home** → Impact | After each Invitational: `5 invitationals hosted` goes up by one, and the schools, volunteers and outreach numbers are updated. On Home: `6th` + "annual invitational in 2027" and the team count. |
| ☐ | **The registration form** | Google Forms | Make the new form, put its link in **New - Registration Form**. At D1, turn **Accepting responses** off (the website only stops advertising it). |
| ☐ | **The W-9** | The club's Google Drive | When the treasurer gets a new W-9 (the old one was "2025-2026"), replace the PDF that the W-9 request form sends. Either upload the new PDF over the old file in Drive (right-click → **File information → Manage versions → Upload new version**), which keeps its ID so nothing else changes; or add it as a new file and paste its ID into `W9_FILE_ID` at the top of the "W-9 auto-reply" Apps Script (phase-5.md, Step 9e). Then send yourself a test request. Never upload it to the website. |
| ☐ | **Copyright year** | Footer | Only if its Admin Label says "edit every January": change the year. "(automatic)" means it updates itself. |

**Every date condition on the site** (the Admin Label says which date it uses):

| Where | Modules (Admin Label) | Dates |
|---|---|---|
| Header → announcement bar (3 rows) | Announce: registration open (before D1) · Announce: see you (D1 → D3) · Announce: thank you (after D3) | D1, D3 |
| Header → main bar | Register (header) · Registration closed (header) | D1 |
| Home → Invitational card (**Edit Component**) | Countdown (before D2) · Event today (D2 → D3) · Results (after D3) · Register (before D1) · Registration closed (after D1) | D1, D2, D3 |
| Invitational (Overview) → "Ready to register?" and the closing band | Register (before D1) · Registration closed (after D1), twice | D1 |
| About → Our Impact → row 01 and the closing band | Register (before D1) · Registration closed (after D1), twice | D1 |

**Typed season facts** (filled in from the launch audit, Phase 7 Step 7b; add to it whenever you find one):

| Page | Module | What's typed |
|---|---|---|
| Header | the three announcement-bar rows | the year, and "Saturday, January 23" |
| Home | Invitational card → title | "The 2027 Ohio State Invitational" |
| Home | Invitational card → intro | "Our 6th annual invitational…" |
| Home | Impact → the first two counters | `6` and "annual invitational in 2027"; `36` and "teams competed in 2023" |
| Invitational (Overview) | Key details | `23 events`, `Up to 2`, `Division C (high school)` |
| Event Day | schedule, parking key, dining | the times, buildings, parking prices and Saturday hours |
| Our Impact | the numbers band | `5 invitationals hosted` and the other three numbers |
| Volunteer | Other volunteer opportunities | the National Tournament's date and the sentence above the cards |
| Sponsor Us | Sponsorship levels | the three amounts and their benefits |
| | | |

## 3. Update the parking map
The map on **Event Day** is a **Google My Maps** map in the club's Google account. The website shows the live map, so moving or renaming a pin needs **no WordPress edit**.

**Where:** `https://www.google.com/mymaps`, signed in as `osuscienceolympiad@gmail.com` → open the tournament parking map.

1. **Move a pin:** click the pin, then drag it to its new place. **Rename it or change its note:** click the pin → the ✏ (edit) icon in its box → change the name or description → **Save**. (Google changes this screen now and then; if it looks different, look for "Edit" on the pin.)
2. My Maps saves by itself. Reload the **Event Day** page: the change shows within a few minutes (plus the cache delay).
3. **The key beside the map is typed on the page.** It lists the numbered places (1 Drop-off, 2 Check-In Desk, 3 Bus parking, 4 Car parking). If a place, its number or its directions change, edit the key too: **Event Day** → **Edit With Divi** → click the key's text → change it → **Save**. The numbers on the pins and in the key must match.
4. **Don't change the map's sharing.** It must stay viewable by anyone with the link, or the website shows an empty box. Don't delete the map or make a new one: a new map means new embed code, which only an Administrator can paste (section 11).

## 4. Edit text on a page
1. Open the page (logged in) → **Edit With Divi** on the black bar.
2. Click the text and type. If clicking selects the wrong thing, use **Layers** and click the module by name.
3. If a field shows a colored **chip** instead of text, it's a **variable**: change it in the Variable Manager (section 7), not here.
4. **Links in text:** click the **Text** tab of the editor (next to **Visual**) and edit the `<a href="…">…</a>` there. Don't use **Content → Link → Module Link URL**: it makes a link that keyboards and our styles can't see.
5. **Save** (top right, the word "Save", not the arrow). Then **Exit** and check the real page.

### 4b. This season's event lists (Events & Rules)
**Where:** **Events & Rules** → **Edit With Divi** → the section **Events list**, four columns: **Test**, **Lab**, **Hybrid**, **Build**.

1. Open the official list: `https://www.soinc.org/learn/c-event-short-descriptions` (Division C). Note each event's type.
2. In each column, click its Text module → **Text** tab. Each event is one line `<li>Event name</li>` in the list under "This season's events". Add, remove or rename lines so the column lists exactly this season's events of that type, in A–Z order.
3. Don't change the type names, the one-sentence descriptions or the label: they don't change by season.
4. **Save**, **Exit**, check the real page.

## 5. Swap officer cards
**Where:** **Our Team** page → **Edit With Divi**.

The page has three groups, each a small title over its cards: **Core officers** (4: President, Vice President, Secretary, Treasurer), **Executive board** (9) and **Faculty advisors** (3). Each person is one **Person** module with preset **New - Officer**. The look is "Portraits": a round photo and no box; on hover, a white card lifts out around the person. That look comes from the preset and the CSS, so **never change a card's Design tab**.

1. **Change a card:** hover the card → ⚙. **Content** tab: **Name** (e.g. `Jordan Lee`), **Position** (the role, e.g. `President`), and the short text under it (`Major · Year`, e.g. `Biology · 3rd year`; for advisors, their department). Keep it to these fields. The exact field names are in phase-5b.md, Step 3 (Our Team).
2. **Photo:** in the **Image** field → **Upload** → choose the file → **Upload Image**/**Select**. Use a **square** headshot, at least **600 × 600 px**, face in the middle (it's cut to a circle), JPG, named like `officer-firstname-lastname-2027.jpg`. In the Media window, fill **Alternative Text** with `Photo of Firstname Lastname`. Get the person's permission first. No photo? Remove the image; the card shows a gray silhouette.
3. **Add a card:** hover a card in the same group → **⧉ duplicate**, then change the copy. Drag it into place (hover → hold the move handle). The cards rearrange themselves on phones.
4. **Remove a card:** hover it → 🗑 (only that card).
5. **The Treasurer Liaison card** has an extra class, `so-officer--stack` (Advanced → Attributes), so its two-word role sits on two lines like the others. Keep it when you edit that card.
6. **Never put a personal phone number or personal email on a card.** Use the club email for contact.
7. **Save**, **Exit**, check desktop and phone. Hover a card on desktop: the white card lifts out.

## 6. Add a past test (and results)
**Where:** **Past Tests & Results** page → **Edit With Divi** → the section **Tests and results by year**.

**Where the files live:** one **Google Drive folder per year** in the club's Drive (tests and answer keys, as PDFs), shared as **Anyone with the link → Viewer**. The page links to the folder, so replacing a file never needs a website edit. Results link to **Duosmium** (`duosmium.org`), if they post ours.

**Never upload a W-9 or anything with a tax ID, signature, address or phone number** to the website or to a public folder. Every file in Media is public to anyone who has its address, even if the page linking it is private or deleted.

**A new year (after the tournament):**
1. Click the year table's Text module (in **Layers**: the section **Tests and results by year** → its year-list row → **Text**) → the **Text** tab of the editor.
2. The table has one line per year, newest first, like this:
   `<tr><th scope="row">2026</th><td><a href="DRIVE FOLDER LINK" target="_blank" rel="noopener">View tests</a></td><td><a href="RESULTS LINK" target="_blank" rel="noopener">View results</a></td></tr>`
3. Copy the **top** `<tr>…</tr>` line, paste it **above** itself, and change the year and the two links (Drive: right-click the folder → **Share → Copy link**).
4. A year whose tests aren't posted yet: in that line, put `Not posted` in place of the whole `<a …>View tests</a>`.
5. **Keep five years:** delete the **bottom** `<tr>…</tr>` line (the oldest year). Its Drive folder stays in the club's Drive.
6. **Save**, **Exit**, click each new link on the real page (in an incognito window, to check the folder really is shared).

## 7. Change a color, a font or a season fact
**A season fact** (year, date, venue, fee, deadline, form link): builder → **Variable Manager** → **Text** or **Links** → click the value → type → **Save Variables**. Every page using it updates. **The deadline:** change **New - Deadline date** and **New - Deadline time** here, and also the **D1** date conditions (section 2): the variables only change the printed date.

**A color: change it in two places, or the site ends up with two shades.**
1. **Divi:** builder → **Variable Manager** → **Colors** → e.g. **New - Red** → new hex code (e.g. `#BA0C2F`) → **Save Variables**.
2. **CSS:** the same color is also a CSS custom property at the top of our CSS (`02-base.css`), e.g. `--so-red: #BA0C2F;`. Change it in the CSS source (section 10), then paste the whole CSS block again. Our CSS also repeats each color as a fallback inside `var(--so-red, #BA0C2F)`. Use **Find and Replace** (Ctrl+H) for the old hex code across all the CSS files so those change too.
3. **Check** a page with red buttons and the header.
4. The color names and values are listed in the CSS file's first lines and in the Variable Manager. **Never** change Divi's built-in **Primary/Secondary Color**: that restyles the old pages.

**A font:** Variable Manager → **Fonts** → **New - Heading Font** or **New - Body Font**. If it's also named in the CSS (`02-base.css`), change it there too.

## 8. Menus
**Where:** **Appearance → Menus** → check that the dropdown at the top says the menu you mean (**Main menu (new)** for the header) → **Select**.
- **Add a page:** left column **Pages** → tick it → **Add to Menu** → drag it under its tab (indented = dropdown item). Give it a **Title Attribute** (the gray line under it in the dropdown).
- **A new subtab** goes in **three** menus: **Main menu (new)**, the tab's **Subtabs - …** menu, and (for Invitational and Get Involved) its **Footer - …** menu if it should be in the footer.
- **Remove:** click the item's ▾ → **Remove**.
- **Save Menu.**
- Don't tick any box under **Menu Settings → Display location**. Our header uses the menu directly.
- Never add another item at the top level. Divi places the logo by counting the top-level items: **Home** (first, shown only in the phone menu) and the four tabs. One more would move the logo.

## 9. Never touch
| Don't | Why |
|---|---|
| **Divi → Divi 5 Migrator → "Migrate This Site to Divi 5"** | Rewrites every old page at once |
| Open an **old page** (under "Old site (2019–2026)") in the builder | Saving converts it to the new format and may break it |
| **Divi → Theme Builder:** the **Default Website Template**, the old cards (About Us, Outreach, Membership, Sponsors, Newsletter, Homepage), any **Global Header/Body/Footer**, any 👁 eye or 🗑 trash icon | Changes old pages or switches templates off |
| A **starred (default) preset** | Restyles every module of that type, old pages included. Make or edit a "New -" preset instead |
| Divi's **built-in variables** (Primary/Secondary Color, Heading/Body Font), **Theme Options**, **Appearance → Customize** | Same: site-wide, old pages included |
| **Appearance → Custom CSS:** the first 22 lines (old site) and the two `NEW SITE CSS` marker lines | The old site needs its lines; the markers show where ours go |
| **Settings → Advanced Settings → Header Tag** | It holds Google Analytics |
| **Settings → Reading:** "Discourage search engines" | Must stay unticked, or Google drops the site |
| **Appearance → Menus → Manage Locations** | Not needed by our header |
| **Uploading a W-9** or any file with tax IDs, signatures or personal phone numbers to Media | Media files are public by address, forever. W-9 requests go through the request form. |
| **Pages with embeds** (Code modules labeled `EMBED -`): Event Day (`EMBED - Parking map`), Payment Details (`EMBED - W-9 request form`, if embedded) | Only Administrators edit these pages, or the embed may be stripped |
| **Tools → Safe Redirect Manager** rules | Old links depend on them. Add rules, don't delete them |

## 10. Where the CSS lives
- **Live copy:** **Appearance → Custom CSS**, between `/* ===== NEW SITE CSS (so-) START …` and `/* ===== NEW SITE CSS (so-) END ===== */`. Don't edit there directly.
- **Source:** the `wp-css/` folder in the webmaster's project, one file per part, pasted in this order: `02-base.css`, `03-header-footer.css`, `04-home.css`, `05-blocks.css`, `05-pages-invitational.css`, `05-pages-about-involved.css`.
- **No git?** The Drive doc **Website CSS (copy of the live block)** in the club's `Website` folder. Edit that, then select everything between the markers in Custom CSS, delete it, paste the whole block back, and click **Save CSS**. Write the date at the top of the doc.
- **Never type a `<` or a backslash** anywhere in the CSS, not even in a comment: the Custom CSS box deletes everything from a `<` to the next `>`, and every backslash, when it saves.
- **Ignore** the red ✗ marks in the Custom CSS editor: its checker is old.
- **Every rule starts with `body:has(.so-header)`.** That keeps our CSS off the old pages. Keep it on any rule you add.
- **Prefer Divi settings over CSS.** If a Divi setting can do it, officers can change it later without code.

## 11. Roles and embeds
- **Administrator** (2 people): everything, and the only role that should edit pages with embeds.
- **Editor:** pages and Media. Can't change plugins, the Theme Builder, CSS or users.
- Adding someone: **Users → Add New** → role → **Add New User**. Removing: **Users → All Users** → hover → **Remove** (or set them to Subscriber).
- **Why embeds are admin-only:** WordPress strips `<script>` and `<iframe>` code from pages saved by people who don't have permission for "unfiltered HTML". On our network that's everyone below Administrator. A page can look fine in the builder and lose its map when an Editor saves it. If an embed ever disappears, an Administrator re-pastes it from this guide's appendix (add the embed codes here at handoff).
- Every embed must be complete (ending in `</iframe>`), last in its own Code module, and checked on the real page. A missing closing tag hides everything after it.

## 12. If something breaks
1. **In the builder, before saving:** Ctrl+Z, or **Exit → Don't save**.
2. **After saving a page:** Divi keeps a history: in the builder, look for the **History** (clock) icon to step back.
3. **A page shows something wrong to visitors and you can't fix it now:** hide just that module: select it → **Advanced → Visibility** → tick **Phone**, **Tablet** and **Desktop** → **Save**. Untick them once it's fixed.
4. **The whole site looks wrong:** Appearance → Custom CSS → check that nothing outside the markers changed. Paste the CSS block from the Drive copy again.
5. Ask the webmaster, with a screenshot of what you see and what you clicked.
