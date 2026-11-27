# Phase 8: Launch

**What you'll end with:** the new site live at `https://org.osu.edu/osuscioly/`; the old pages kept (not deleted) under **Old site (2019–2026)**; old addresses such as `/resources/` redirected to the matching new page; no W-9 anywhere on the site; backups of everything from just before the swap; and a written way back for every step.

**Time:** Part A over a few days before launch. Parts B–C in **one sitting of about 2½ hours**, on a quiet day (not the week of the registration deadline, Dec 4, or the tournament). Have one other officer reachable to check from their phone.

**Before you start:** Phases 1–7 and 7b are done and their checkpoints passed (Phase 6 has nothing to build).

**Order matters in Part C.** Each step lists its own undo. Don't skip ahead: some steps only work because the one before freed an address or a slot.

**The 15 new pages** (used in A1, C5 and Part D):

| Tab | Pages |
|---|---|
| (top) | Home |
| Invitational | Invitational (Overview), Payment Details, Events & Rules, Event Day, Past Tests & Results, Invitational FAQ |
| About | About (Who We Are), Our Impact, Our Team |
| Get Involved | Get Involved (Join the Club), Volunteer, Sponsor Us, Get Involved FAQ |
| (top) | Contact |

Not counted: the test page, and any page Phase 4b set to **Draft** ("… (not used)"). Those stay as they are.

---

## Decision for you (before Part C): what happens to the old pages?
From [WORDPRESS-PLAN.md](../WORDPRESS-PLAN.md):
- **(a) Private** (recommended): officers can still open every old page while logged in; the public can't. The past president's phone number on the old Updates page disappears with it.
- **(b) Public at `/old-site/…`**, linked from nowhere.

Either way nothing is deleted. The old **W-9 page** is made Private in A3 whatever you choose. Write your choice here: **(a) / (b)**. Steps C1 and C8 depend on it.

---

## Part A: pre-launch checklist (the days before)

Part A starts with the changes to pieces built in Phases 3 and 4 (A0–A0c), then checks everything.

**A0. Home: "Start here" columns, one per tab (15 min).** In the final prototype, each "Start here" column stands for one tab, in the header's order: Invitational, About, Get Involved. Column 1 is already right. Prototype: `index.html`, section "Find what you're looking for".

**Where:** Pages → **Home** → **Edit With Divi**. Open **Layers** (the stacked-squares icon in the builder's left toolbar).

1. In Layers, open **Page › Start here › Start - heading** and click the **Text** with the **New - Lead** preset (the one under the Heading). In **Content → Text**, replace the sentence with:
   `Whether you're bringing a team, getting to know us, or looking to get involved.`
2. Open **Page › Start here › Start - columns**. Don't touch the **1st Column**.
3. Click the **2nd Column**, then change its four modules from top to bottom:

   | Module | New content |
   |---|---|
   | Text (who, **New - Kicker**) | `Our club` |
   | Heading (**New - H3**) | `Get to know us` |
   | Text (description) | `Our mission and story, the impact of the Invitational, and the officers who run the club.` |
   | Text (link, class `so-text-link`) | In its **Text** tab (the HTML view, next to Visual), replace everything with `<a href="/osuscioly/new/about/">About us</a>` |

4. Click the **3rd Column** and do the same:

   | Module | New content |
   |---|---|
   | Text (who, **New - Kicker**) | `Students, volunteers & sponsors` |
   | Heading (**New - H3**) | `Get involved` |
   | Text (description) | `Join the club as an OSU student, help on tournament day, or support the tournament as a sponsor.` |
   | Text (link, class `so-text-link`) | In its **Text** tab, replace everything with `<a href="/osuscioly/new/get-involved/">Ways to get involved</a>` |

5. **Save**. View the page, desktop and phone (Chrome **Ctrl+Shift+M**, 390 px). Click each of the three links: they open Overview, Who We Are and Join the Club.

- **Links:** leave the `/new/` in these addresses for now. **C12** fixes every `/new/` link after the swap, these two included.
- **Admin Labels:** none change. The columns stay **Start - columns** › Column 1/2/3.
- **If your screen differs:** for example, if the 3rd column's kicker wraps onto two lines on desktop and looks crowded: 📸🛑 send a screenshot. The prototype fits it on one line at 1440 px.

**A0b. Footer: remove the email link (3 min).** The footer's Contact column lists Instagram and the Contact form only. On the site, the club email appears only on Payment Details, where Zelle and PayPal need it.

**Where:** Dashboard → **Appearance** → **Menus**.

1. At the top, **Select a menu to edit** → **Footer - Contact (new)** → **Select**.
2. Click the ▾ on the item **osuscienceolympiad@gmail.com** (Custom Link) → **Remove**.
3. **Save Menu**. View any new page: the footer's Contact column shows **@osu.scioly** and **Contact form** only.

**A0c. Phone menu: check only (5 min).** The prototype's phone menu (`prototype/assets/site.js`) is **Home** followed by the four tabs, each with its pages. It has **no Register button and no "Questions?" line** inside the menu: the bar's red **Register** button stays in view while the menu is open, and Contact is a menu item. Phase 3 never added either, so there's nothing to remove.

**Where:** any new page (not the builder; logged in is fine), at phone width: F12 → **Ctrl+Shift+M** → **iPhone 12 Pro** → reload → **☰ Menu**.
1. The menu lists **Home**, **Invitational**, **About**, **Get Involved** and **Contact**, and each tab's pages fold under its ▾. Both come from [FIX-LATER.md](FIX-LATER.md) item 6 (Phase 7b). If Home is missing or the pages don't fold, do item 6 now.
2. Below Contact there's nothing else: no button, no email line. If there is, 📸🛑.
3. The bar above the menu still shows ☰, the badge and **Register**. 📸 the open menu.

**A1. Every page reviewed.** Logged in, desktop **and** phone (a real phone, or Chrome **Ctrl+Shift+M** at 390 px wide). Compare each with its prototype file.

| Page | Prototype file | Desktop | Phone |
|---|---|---|---|
| Home | `index.html` | ☐ | ☐ |
| Invitational (Overview) | `invitational.html` | ☐ | ☐ |
| Payment Details | `invitational-treasurers.html` | ☐ | ☐ |
| Events & Rules | `invitational-events.html` | ☐ | ☐ |
| Event Day | `invitational-event-day.html` | ☐ | ☐ |
| Past Tests & Results | `invitational-past-tests.html` | ☐ | ☐ |
| Invitational FAQ | `invitational-faq.html` | ☐ | ☐ |
| About (Who We Are) | `about.html` | ☐ | ☐ |
| Our Impact | `about-impact.html` | ☐ | ☐ |
| Our Team | `about-team.html` | ☐ | ☐ |
| Get Involved (Join the Club) | `get-involved.html` | ☐ | ☐ |
| Volunteer | `get-involved-volunteer.html` | ☐ | ☐ |
| Sponsor Us | `get-involved-sponsor.html` | ☐ | ☐ |
| Get Involved FAQ | `get-involved-faq.html` | ☐ | ☐ |
| Contact | `contact.html` | ☐ | ☐ |

The prototype files `invitational-announcements.html`, `invitational-past-updates.html` and `about-what-we-do.html` are not built: skip them.

On phone, also open the menu and every dropdown, and scroll the header to check the sticky shrink. On every page, scroll to the very bottom: there must be **no comment box** ("Leave a Reply") above the footer. If one shows: Pages list → hover that page → **Quick Edit** → untick **Allow Comments** → **Update**.

**A2. Placeholders removed or confirmed.** Do this **logged in**: the yellow placeholder boxes (`so-todo`) and "Placeholder" tags (`so-placeholder-note`) only show to logged-in users, so a visitor would see the made-up value next to them as if it were real.
1. On each page, **Ctrl+F** for: `placeholder`, `TBA`, `TBD`, `confirm`, `Officer Name`, `Advisor Name`, `Department name`, `sample`, `test`, `lorem`, `2025 times`.
2. Check every yellow box and "Placeholder" tag on the page.
3. Each hit is either fixed or consciously kept (write down which). The prototype's gray "placeholder" notes must not survive anywhere.

The ones to look for, page by page (from the prototype and [OPEN-QUESTIONS.md](../OPEN-QUESTIONS.md), "Placeholders that look real" and the VP's list):

| Page | Placeholder | Answer from |
|---|---|---|
| Home | "36 teams in 2023" counter (Duosmium says 35) and "100+ volunteers" (Admin Label contains `PLACEHOLDER`); the gallery photos (buildings, not tournament photos: hidden until real ones exist) | OPEN-QUESTIONS → Placeholders, Photos |
| Overview, Payment Details, Invitational FAQ | The deadline (**Dec 4, 2026, 11:59 PM**) and the payment details (Zelle or PayPal to osuscienceolympiad@gmail.com; check payable to Science Olympiad at The Ohio State University, 1739 N. High Street, Columbus, OH 43210) are **real** (received Nov 22). Check them once against the variables and the prototype. | Payments and the W-9 |
| Payment Details | The W-9 request form works (A3). The officers' note under the W-9 steps is gone. | A3 |
| Events & Rules | The four event lists match this season on soinc.org | soinc.org |
| Event Day | Schedule times ("2025 times"), the check-in time, the detailed-schedule link ("Link TBA"), the self-scheduling "Deadline: to confirm", "Vans: to confirm", the dining places' "Saturday hours: [TBA]"; the parking map (`EMBED - Parking map`) is the real Google My Maps embed (not a mock) with its pins in the right places; venue **Baker Systems Engineering** | OPEN-QUESTIONS → The 2027 Invitational |
| Past Tests & Results | Each year's Drive folder link (only 2022 has one), the 2026 results link, the terms of use, Duosmium or our own score files | OPEN-QUESTIONS → Tests and results |
| Invitational FAQ | Purchase orders, the awards stream, the refund policy (not set yet: it goes on Payment Details, and the FAQ links to it) | OPEN-QUESTIONS → Payments, Policies |
| Who We Are | The founding year ("Founded [Year TBA]") and story, the draft values, a real group photo | OPEN-QUESTIONS → The club |
| Our Impact | The three "[TBA]" numbers ("VP will supply", "Officers to count"), the State Tournament row's Roles ("VP to confirm"), the outreach wording ("officers to confirm wording"), the three quotes (real ones with permission, or hidden) | Urgent → VP list; The club → Numbers, Outreach |
| Our Team | 13 officer names, "Major · Year" and photos; the 3 faculty advisors' full names, titles, departments and photos (Alan Chalker, Maria, Nick Maurer) | OPEN-QUESTIONS → Officers |
| Join the Club | The two Club role descriptions and every officer role description (each has a placeholder tag); the Student Life link | OPEN-QUESTIONS → The club, "Check every role description" |
| Volunteer | The volunteer form link (the variable **New - Volunteer Form** must not still be `#`), the training and shifts ("confirm training and shifts") | OPEN-QUESTIONS → Placeholders |
| Sponsor Us | The levels tag ("levels may change; officers to confirm"); the past sponsors' names, logos and permission (the officers' note box). The three sample names ("Organization name" twice, "Supporter name") are visible to visitors: replace them, or hide the `Join - sponsors` row | OPEN-QUESTIONS → Volunteering and sponsors |
| Get Involved FAQ | "No dues", graduate students, the tax status "[TBA]" (never say gifts are deductible until confirmed) | OPEN-QUESTIONS → The club, Payments |
| Contact | A test message arrives at osuscienceolympiad@gmail.com (check spam) and Reply answers the sender (Phase 5b, 8f); the form's Success Message wording is approved by the VP. Then the officers' note box is deleted | the Contact page note; OPEN-QUESTIONS → Contact |
| Every page | Campus stand-in photos: source and license known, or replaced; no recognizable student's face without permission | OPEN-QUESTIONS → Photos |

**A3. The W-9: off the old site, and the request form on the new one.** The W-9 has the club's tax ID on it, so it's never public. The old site has it on a **public page in the main menu**, linking a PDF anyone can download. Do this now if it isn't done yet (OPEN-QUESTIONS → Urgent); it doesn't have to wait for launch.

*Remove it from the old site* (none of this opens the Divi builder):
1. **Keep a copy where it belongs.** Ask the treasurer whether the club's Google Drive already has the W-9 PDF (the request form below sends it from there). If not: on the old W-9 page, download the PDF and put it in the club's Drive, in a folder shared with nobody. Don't keep it in `wp-notes/` or the repo, and delete it from your Downloads folder afterwards.
2. **Note its address.** Admin → **Media → Library** → search `W-9` → click the PDF ("OSU ScioOly W-9 2025-2026") → copy the **File URL** into a note.
3. **Out of the old menu.** **Appearance → Menus** → "Select a menu to edit": **Home** → **Select**. Open the item **Science Olympiad W-9** (▾) → **Remove**. Check the Menu Name box says **Home** (this time it's the right one) → **Save Menu**. Change nothing else in that menu.
4. **Page to Private.** **Pages → All Pages** → hover **Science Olympiad W-9** → **Quick Edit** → tick **Private** → **Update**. Never **Edit With Divi** on it.
5. **PDF deleted.** **Media → Library** → the PDF → **Delete permanently** → **OK**. (Files stay public by their address even when the page linking them is private, so this step is the one that matters.)
6. **Check, in an incognito window:** the File URL from step 2 shows "not found" (if it still opens, wait for the cache delay and try with `?nocache=1`); `https://org.osu.edu/osuscioly/science-olympiad-w-9/` shows "not found"; the old home page's menu has no W-9 item. ☐ 📸
7. **Media → Library** → search `W-9` and `W9`: no results. ☐

*Check the new request form* (built on Payment Details in Phase 5: a Google Form in the club's Google account with School Name, Full Name and Email, and a small Apps Script that emails the W-9 PDF from the club's Drive):
1. Incognito, on Payment Details → **Request a W-9**: fill in a test school name, your name and **your own** email → submit.
2. Within a few minutes, an email from the club's account arrives with the W-9 attached. ☐
3. The form's response sheet (in the club's Drive) has a row for the request. ☐
4. If it's embedded with a Code module, its Admin Label starts with `EMBED -` (only Administrators save that page; Phase 9). ☐

*Never:* upload a W-9 to Media, or link the Drive file itself from the site.

**A4. Other open questions.** In [OPEN-QUESTIONS.md](../OPEN-QUESTIONS.md):
- **Urgent → phone number on old Updates:** with decision **(a)** it goes private in C8. With **(b)** it stays public: ask me for a safe way to remove it first. ☐
- **Urgent → form sign-in:** checked. ☐
- **D1, the registration deadline:** every D1 condition says **Dec 5, 2026, 12:00 AM** (Phase 7 table). If launch is after that, the site launches showing "Registration closed" and "See you on Saturday, January 23": that's correct. ☐
- Anything still open is either visible on the site as a reasonable default, or hidden.

**A5. Links checked.**
1. Click every link and button on every page (logged in). Anything that goes nowhere: fix it now.
2. **Links that will break at launch:** links typed with `/new/` in them stop working when `/new/` goes away. On each page press **Ctrl+U**, then **Ctrl+F** for `osuscioly/new/`. Note each hit: page + which link. Known ones: the header logo's **Logo Link URL**, the footer brand link (Phase 3), Home's typed button and text links (Phase 4), the announcement bar and card links from Phase 7, and every typed link in Phases 5–5b. Also check **Appearance → Menus**: any **Custom Link** item whose URL contains `/new/` (page items update themselves; custom links don't).
   - Don't fix them yet: the new addresses don't exist until launch. C7 adds a safety redirect for `/new/…`, and C12 fixes them properly.

**A6. Dates and conditions.** Every date condition matches the Phase 7 table. In **Layers**, check the Admin Labels and their dates:
- header: announcement bar ×3 rows, **Register (header)** + **Registration closed (header)**
- Home → Invitational card (Component): Countdown, Event today, Results, Register + Registration closed
- Overview: 2 pairs ("Ready to register?" and the closing band)
- Our Impact: 2 pairs (row 01 and the closing band) ☐

**A7. An officer review.** Every new page has the New site password, so officers can review without an account:
1. Send them the list of the 15 pages (top of this file) and the password.
2. They open each page, enter the password once (their browser remembers it for about 10 days), and check it on desktop and phone.
3. **They're logged out, so they won't see the yellow placeholder notes.** Send them OPEN-QUESTIONS.md too, so they know which facts are still placeholders.
4. Collect their notes before Part C.

**A8. You know the cache delay** from Phase 7, Step 2 (or plan to measure it in C11).

---

## Part B: backups (start of the launch sitting, 15 min)
Put everything in a new folder `wp-notes/backups/launch/`.

1. **All content:** Admin → **Tools → Export** → **All content** → **Download Export File**. Move the `.xml` into the folder.
2. **Theme Builder:** **Divi → Theme Builder** → **⇅** (Portability) → **Export** tab → name `theme-builder-before-launch` → **Export**. Close the window. Top-left still says **All Changes Saved**.
3. **Custom CSS:** **Appearance → Custom CSS** → click in the box → **Ctrl+A**, **Ctrl+C** → VS Code: new file → paste → save as `wp-notes/backups/launch/custom-css-before-launch.css`. Don't save anything in WordPress.
4. **Divi Library:** **Divi → Divi Library** → the **Import & Export** button at the top (next to **Add New**). If it's called **Portability** (⇅) instead, use that → **Export** → all items → name `divi-library-before-launch` → **Export**. If neither exists: 📸🛑.
5. **Variables and presets:** Divi keeps these in its settings, not in the Tools export. In the builder on any new page, open **Variable Manager** and screenshot each category (Colors, Fonts, Text, Links, Images). If the builder's page settings have a **Portability** (⇅) export that offers "include global presets / variables", export that too as `presets-variables-before-launch`. If not, the screenshots are the backup.
6. **Screenshots** into the folder:
   - **Settings → Reading**
   - **Appearance → Menus**: the **Main menu (new)**, the **Home** menu, and the **Manage Locations** tab
   - **Pages → All Pages** (the full list, all statuses)
   - **Divi → Theme Builder** (all cards)

📸 The folder with all files.

---

## Part C: the swap (in this order)

### C1. Create the "Old site (2019–2026)" parent (5 min)
1. **Where:** **Pages → Add Page**. Don't click **Use The Divi Builder**.
2. **Title:** `Old site (2019–2026)`. **Permalink → Edit:** `old-site` → **OK**.
3. **Divi Page Settings → Page Layout:** **No Sidebar**.
4. **Body** (plain editor): `This is an archive of the club's website from 2019 to 2026. The current site is at org.osu.edu/osuscioly.`
5. **Publish box → Visibility → Edit:**
   - **Decision (a):** **Password protected**, with the same password as New site → **OK**. (WordPress won't let a Private page be a parent, so the parent is password-protected, exactly like New site.)
   - **Decision (b):** leave **Public**.
6. **Publish.** Check the permalink ends in `/old-site/`.

**Undo:** Pages list → hover it → **Trash**.

### C2. Move the old pages under it (10 min) 🛑
This changes only the old pages' **parent** (so their address), never their content. Quick Edit and Bulk Edit don't open the builder, so rule 2 is respected.

**First, one page as a test:**
1. **Where:** **Pages → All Pages** → hover **Newsletters** → **Quick Edit** → **Parent:** **Old site (2019–2026)** → **Update**.
2. Incognito: `https://org.osu.edu/osuscioly/old-site/newsletters/`. It looks exactly as `/newsletters/` did (old header, old footer). 📸🛑 If it looks different in any way, stop: Quick Edit → Parent **Main Page (no parent)** → **Update**, and send me the screenshot.

**Then the rest, in one go:**
1. Tick these old top-level pages (and only these):
   - **Home**, **Outreach**, **Membership**, **Event Modifications(2021-2022)**, **Seminars**, **Resources**, **Updates**, **Science Olympiad W-9** (Private since A3; it moves too)
   - **Don't tick:** New site, Old site (2019–2026), any page under New site, **Redesign – Home Page** (your old draft; it has no public address, leave it).
2. **Bulk actions** dropdown (above the list) → **Edit** → **Apply**.
3. In the Bulk Edit panel: **Parent:** **Old site (2019–2026)**. Leave every other dropdown on **— No Change —**.
4. Click **Update**.
5. The list shows the 9 old pages indented under **Old site (2019–2026)**.

**Check (incognito):**
- `https://org.osu.edu/osuscioly/` still shows the **old** home page. The front page is linked by page, not by address, so it keeps working.
- The old menu's links now point to `/old-site/…` and work. (Menu items that are pages follow the page automatically.)
- `/old-site/outreach/` still has its own Outreach template.

**Undo:** tick the same pages → Bulk Edit → **Parent: Main Page (no parent)** → **Update**.

### C3. Theme Builder: our template for everything except the old site (10 min) 🛑
**Why the Exclude:** today, old pages without a template of their own (Home, Seminars, Resources, Updates, Membership, Newsletters, Event Modifications, W-9) fall back to the Default Website Template, whose slots are off, so they show Divi's classic header. If our template simply gets **All Pages**, those old pages get **our** header, plus our CSS (it switches on wherever `.so-header` appears). Excluding the Old site branch keeps them exactly as they are. The old **Outreach** template keeps its page anyway: Divi always prefers the more specific assignment ("Specific Pages" beats "All Pages").

**Never click on** the old cards, any 👁 or 🗑.

1. **Where:** **Divi → Theme Builder** → **our** card → open its assignments. Hover the card: there should be a **⚙ gear** (it may be labeled **Manage Template Assignments**). If you only see ⋮ menus on the slots, click the ⋮ next to **Custom Header**: its menu may contain **Manage Template Assignments**. **If your screen differs: 📸🛑.**
2. **Use On** tab:
   - **Pages:** tick **All Pages**. Leave **Specific Pages: New site** and **Children of Specific Pages: New site** ticked for now (C9 removes them).
   - **Posts:** leave **All Posts** unticked. The site has no posts.
   - **Other** (or similar section): tick **404 Page** and **Search Results**, so a mistyped address shows our header too. If they're not there, skip.
   - Leave **Homepage** unticked (but see C6).
3. **Exclude From** tab, **Pages** section:
   - **Specific Pages ›** → tick **Old site (2019–2026)** → back.
   - **Children of Specific Pages ›** → tick **Old site (2019–2026)** → back.
4. **Save** in the window. If any warning mentions another template: **Cancel**, 📸🛑.
5. **Save Changes** (top left) → **All Changes Saved**.
6. 📸 our card and its neighbors.

**Check (incognito):** `/old-site/seminars/` and `/old-site/outreach/` look exactly as before (old header). 🛑 If either shows our header: undo now.

**Undo:** same window → untick **All Pages**, **404 Page**, **Search Results**; on **Exclude From**, untick both → **Save** → **Save Changes**.

### C4. Move the new pages out of "New site" (5 min)
1. **Where:** **Pages → All Pages**. Tick the **five** new top-level pages, the ones directly under New site: **Home**, **Invitational**, **About**, **Get Involved**, **Contact**. Not the test page.
2. **Bulk actions → Edit → Apply** → **Parent: Main Page (no parent)** → **Update**. Their children come with them (including any Draft "(not used)" pages, which stay Draft).
3. **The Home slug:** hover the **new** Home (not indented) → **Quick Edit** → **Slug** must be `home`. If it says `home-2`, change it to `home` → **Update**. It was blocked only while the old Home was still top-level; C2 freed it.
4. The other slugs should be `invitational`, `about`, `get-involved`, `contact`. None of them conflict with an old page.

The pages are still password-protected. Their addresses are now `/invitational/…` instead of `/new/invitational/…`.

**Undo:** tick the same five → Bulk Edit → **Parent: New site** → **Update**.

### C5. Remove the passwords from the new pages (15 min)
Bulk Edit can't remove passwords, so this is done one page at a time with Quick Edit.

1. **Pages → All Pages.**
2. For each of the **15 new pages** (the table at the top of this file):
   - hover it → **Quick Edit**
   - **Password:** delete it so the box is empty
   - **Private:** unticked
   - **Status:** Published
   - **Update**
3. **Not:** the test page; any **Draft** page ("… (not used)"); **Science Olympiad W-9**; any old page.
4. Check: no new page says "— Password protected" any more. Count **15**.
5. Incognito: `https://org.osu.edu/osuscioly/invitational/` shows the new Overview with our header, with no password box. 📸

**Undo (fast):** tick the 15 → **Bulk actions → Edit → Apply** → **Status: Private** → **Update**. That hides them all in one step; add the passwords back later if needed.

### C6. The new home page (3 min)
1. Find the new Home's page number first: Pages list → hover the **new Home** → look at the **Edit** link's address at the bottom-left of the browser: `post=NNNN`. The **old** Home is `post=1002`.
2. **Where:** **Settings → Reading**.
3. **Your homepage displays: A static page** (already chosen). **Homepage:** the dropdown has two "Home"s. Choose the one at the **top level** (not indented under "Old site (2019–2026)").
4. **Posts page:** leave **— Select —**.
5. **Search engine visibility:** leave **Discourage search engines from indexing this site** **unticked**.
6. **Save Changes.**
7. Open `https://org.osu.edu/osuscioly/` logged in. It must be the **new** home. If it's the old one, go back, choose the other "Home" and save.
8. **The new home shows our header?** If it shows the old classic header, the disabled old **Homepage** template is claiming it: Theme Builder → our card → **Use On** → tick **Homepage** → **Save** → **Save Changes**. 📸🛑 if a warning appears.

**Undo:** **Settings → Reading → Homepage:** the indented **Home** (old, post 1002) → **Save Changes**. (If the old pages are already Private (C8), set the old Home back to Published first. WordPress only lists published pages here.)

### C7. Redirects for old addresses (20 min)
WordPress does **not** redirect a page whose address changed. These are the addresses people bookmarked or Google knows.

**Order rule:** Safe Redirect Manager redirects an address **even if a page still exists there**. So a rule is only added for an address that C2 or C4 has already freed. That's the case for all of them now: each old page lives at `/old-site/…`, which these rules don't touch (a rule matches the whole address, not part of it).

1. **Where:** **Plugins** → **Safe Redirect Manager** → **Activate**. It does nothing until a rule exists.
2. **Get the real new addresses:** for each new page in the table, Pages list → hover → **View** → copy the address bar. The "likely" column comes from the slugs in Phase 4b; use what you copied.
3. **Where:** **Tools → Safe Redirect Manager** → **Create Redirect Rule** (or **Add New**). For each row:
   - **Redirect From:** the path as shown, **relative to the site** (it starts after `/osuscioly`).
   - **Redirect To:** the full new address you copied.
   - **HTTP Status Code:** **302** for now (temporary). Browsers remember 301s for a long time, so a typo in a 301 is hard to undo. Switch them to 301 after a week (Part E).
   - **Enable Regular Expressions:** unticked.
   - **Publish.**

| Redirect From | → New page | Likely new address | Why |
|---|---|---|---|
| `/resources/` | Past Tests & Results | `…/osuscioly/invitational/past-tests/` | old test links |
| `/updates/` | Invitational (Overview) | `…/osuscioly/invitational/` | There's no Announcements page; updates go to coaches by email |
| `/membership/` | Get Involved | `…/osuscioly/get-involved/` | |
| `/science-olympiad-w-9*` | Payment Details | `…/osuscioly/invitational/treasurers/` | The new W-9 request form is there. The `*` also covers the old PDF's attachment page under it |
| `/seminars/` | Our Impact | `…/osuscioly/about/impact/` | Our Impact covers the seminars and outreach |
| `/outreach/` | Our Impact | `…/osuscioly/about/impact/` | Same |
| `/about/what-we-do/` | Our Impact | `…/osuscioly/about/impact/` | Only matters if the page existed under `/new/` (Phase 4b); harmless otherwise |
| `/newsletters/` | About | `…/osuscioly/about/` | The old page is empty |
| `/event-modifications/` | Events & Rules | `…/osuscioly/invitational/events/` | The real old slug is `event-modifications` (from the export) |
| `/new/` | Home | `https://org.osu.edu/osuscioly/` | |
| `/new/*` | same page, without `/new` | `https://org.osu.edu/osuscioly/*` | Safety net for the A5 links; the `*` is copied over |

- **Never** write `/new*` (without the slash): it would also catch `/newsletters/`.
- `/home/` needs no rule: the new Home has the slug `home`, and WordPress sends `/home/` to the front page.
- **A WordPress quirk this also fixes:** when an address is not found, WordPress sometimes guesses a page with the same slug. With decision (b), `/resources/` could otherwise land on `/old-site/resources/`. The rules run first.

**Test each row** in incognito: type the old address, e.g. `https://org.osu.edu/osuscioly/resources/`, and you should land on the new page. Also `…/osuscioly/new/invitational/event-day/` → `…/osuscioly/invitational/event-day/`. 📸 the redirect list.

**Undo:** Tools → Safe Redirect Manager → hover a rule → **Trash**. Or deactivate the plugin to switch all of them off at once.

### C8. The old pages: decision (a) or (b) (3 min)
- **(a) Private:** Pages list → tick the 9 old pages under **Old site (2019–2026)** → **Bulk actions → Edit → Apply** → **Status: Private** → **Update**. Incognito: `/old-site/seminars/` → "not found". The Old site parent stays password-protected.
- **(b) Public:** change nothing, except that **Science Olympiad W-9** stays Private (A3). Optional: see C10.

**Undo:** same, **Status: Published** (but never for the W-9 page).

### C9. Remove "New site" (5 min)
1. **Pages list:** hover **Test - new site (delete later)** → **Trash**. Now New site has no children.
2. **Theme Builder** → our card → **Use On:** untick **Specific Pages: New site** and **Children of Specific Pages: New site** (they'd point to a trashed page) → **Save** → **Save Changes**. **All Pages** still covers everything.
3. **Pages list:** hover **New site** → **Trash**.
4. Don't open **Trash** → **Delete Permanently**. The Trash keeps pages for 30 days, and that's our undo.

**Undo:** **Pages → Trash** → hover → **Restore**; then re-tick the two New site assignments in the Theme Builder.

### C10. Menus (optional, 2 min)
Our header uses a **Menu module** that points directly at **Main menu (new)**, so it doesn't need a menu location. The **Primary Menu** location only feeds Divi's **classic** header, which now only appears on the old-site pages.
- **(a) Private:** leave **Manage Locations** as it is. Only officers see the old pages.
- **(b) Public:** **Appearance → Menus → Manage Locations** → **Primary Menu:** **Main menu (new)** → **Save Changes**. Then visitors on an archive page get the new navigation instead of links to other archive pages. Undo: set it back to **Home**.

Either way: the menu items are real page items, so they follow the pages automatically. Only check that no **Custom Link** in any menu has `/new/` in its URL (from A5); if one does, fix it → **Save Menu**.

### C11. Cache, then check everything (30 min)
1. Visitors may see the old home page for up to the delay measured in Phase 7 (or until the cache expires). Use `?nocache=1` on an address to see the fresh version, e.g. `https://org.osu.edu/osuscioly/?nocache=1`.
2. **If Phase 7's test showed MISS on `/new/`,** measure now: note when the plain `https://org.osu.edu/osuscioly/` (no parameter) first shows the new home in incognito. That's the real delay. Write it in the Phase 9 guide.
3. Incognito, desktop and phone: go through the A1 list on the **real addresses**. Click the menu, every dropdown, the footer links, and **Register** (before D1 it opens the Google Form; after D1 it reads "Registration closed" and opens Contact).
4. Ask the other officer to open the site on their phone, on mobile data.
5. **View source** of the new home (Ctrl+U) → **Ctrl+F** `gtag` or `googletagmanager`: Google Analytics (from **Advanced settings**) is still there. ☐

### C12. Fix the `/new/` links (20 min)
Go through the A5 list. In the builder, change each link to its real address (or pick the page from the link field's page search, if it has one). The `/new/*` redirect covers them in the meantime.
- **Header** (Theme Builder → our card → Custom Header): the Main menu's **Logo Link URL**, and the two announcement-bar links (Phase 7).
- **Footer** (Custom Footer): the brand link in column 1 (its Text tab HTML).
- **Home**: the hero buttons, the card's **Full invitational details** and Phase 7 links (inside the Component: **Edit Component**), "More about us", and the three Start here links.
- Every other page: the hits from A5.

Also check **Appearance → Menus** → each **Subtabs - …** menu (Invitational, About, Get Involved): any **Custom Link** item whose URL contains `/new/` gets the `/new` removed. Open the item (▾), edit **URL**, then **Save Menu**. Page items (not Custom Links) need nothing.

**The footer's "Contact form" link (5 min).** In the prototype it jumps straight to the form on Contact (`#form`). A page item can't do that, so now that the address is final, it becomes a Custom Link ([FIX-LATER.md](FIX-LATER.md) item 7):
1. **Where:** **Appearance → Menus** → "Select a menu to edit": **Footer - Contact (new)** → **Select**.
2. Left column → **Custom Links** → **URL** `/osuscioly/contact/#form`, **Link Text** `Contact form` → **Add to Menu**.
3. Drag the new item up to sit right under **@osu.scioly**. Open the old **Contact form** item (the page item) with its ▾ → **Remove**.
4. Check the Menu Name box says **Footer - Contact (new)** → **Save Menu**.
5. On any page, click **Contact form** in the footer: Contact opens at the **Send us a message** section (Phase 5b gives that section the id `form`). If it opens at the top instead, 📸🛑.

---

## Part D: rollback plan
If something is badly wrong and can't be fixed quickly, undo **in reverse order**: C10 → C1. Each step's **Undo** line above says how. The fastest way to get the **old site back on the front page** (about 5 minutes):

| # | Do | Where |
|---|---|---|
| 1 | Old pages **Published** again (only if C8 made them Private), except the W-9 page | Pages list → tick the 8 → Bulk Edit → Status **Published** |
| 2 | Front page = old Home (post 1002) | Settings → Reading → the indented **Home** |
| 3 | Our template off the old pages, if it's showing there | Theme Builder → our card → untick **All Pages** → Save → Save Changes |
| 4 | Old pages back to the top level (their old addresses) | Pages list → tick the 9 → Bulk Edit → **Parent: Main Page (no parent)** |
| 5 | Redirects off (they'd hide the restored old pages) | Plugins → **Safe Redirect Manager → Deactivate** |
| 6 | New pages hidden | Pages list → tick the 15 → Bulk Edit → Status **Private** |

Then tell me what broke. The new pages keep their content through all of this. The W-9 stays off the site even in a rollback: it's not coming back.

**Last resort:** the Part B files. **Don't** import the Tools → Export file over the live site without asking me first: an import adds copies rather than undoing changes.

---

## Part E: after launch
- **Day 1:** check `https://org.osu.edu/osuscioly/` in incognito once more after the cache delay.
- **After a week with no problems:** Tools → Safe Redirect Manager → edit each rule → **HTTP Status Code 301** → **Update**. 301 tells Google the move is permanent.
- **Google:** nothing needs submitting. Google re-crawls on its own, and WordPress publishes a sitemap (`/osuscioly/wp-sitemap.xml`) automatically. After a week, search Google for `site:org.osu.edu/osuscioly` and check that the results open new pages (an old result should redirect). If Google still shows the old W-9 PDF, its address now says "not found", and Google drops it within a few weeks.
- **Settings → Reading:** **Discourage search engines** stays **unticked**.
- **Updates to the guide:** the measured cache delay, and anything that differed from these steps.

---

## Checkpoint 8
- [ ] Home's Start here has one column per tab (Invitational, About, Get Involved), and its three links work (A0)
- [ ] The footer's Contact column has no email link, only Instagram and the Contact form (A0b); after launch, **Contact form** opens the form section (C12)
- [ ] The phone menu lists Home and the four tabs with folding pages, and nothing below Contact (A0c)
- [ ] Part B backups are in `wp-notes/backups/launch/`
- [ ] `https://org.osu.edu/osuscioly/` shows the new home to a logged-out visitor, desktop and phone
- [ ] All 15 pages in A1 work at their real address, with our header and footer, and no comment box
- [ ] The old pages sit under Old site (2019–2026): Private (a) or Public (b), with their old look
- [ ] No W-9 on the site: the old page is Private and out of the old menu, the PDF is deleted from Media, and the request form emails it from the club's Drive
- [ ] Every old address in the C7 table lands on its new page; `/new/…` addresses redirect
- [ ] No page shows a placeholder to visitors
- [ ] New site and the test page are in the Trash (not deleted permanently)
- [ ] Google Analytics is still on the page

**Next:** Phase 9, the handoff guide for future officers.
