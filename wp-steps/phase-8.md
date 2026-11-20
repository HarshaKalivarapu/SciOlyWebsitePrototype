# Phase 8: Launch

**What you'll end with:** the new site live at `https://org.osu.edu/osuscioly/`; the old pages kept (not deleted) under **Old site (2019–2026)**; old addresses such as `/resources/` redirected to the matching new page; backups of everything from just before the swap; and a written way back for every step.

**Time:** Part A over a few days before launch. Parts B–C in **one sitting of about 2½ hours**, on a quiet day (not the week of the registration deadline or the tournament). Have one other officer reachable to check from their phone.

**Before you start:** Phases 1–7 are done and their checkpoints passed.

**Order matters in Part C.** Each step lists its own undo. Don't skip ahead: some steps only work because the one before freed an address or a slot.

---

## Decision for you (before Part C): what happens to the old pages?
From [WORDPRESS-PLAN.md](../WORDPRESS-PLAN.md):
- **(a) Private** (recommended): officers can still open every old page while logged in; the public can't. The public W-9 and the past president's phone number on the old Updates page disappear with it.
- **(b) Public at `/old-site/…`**, linked from nowhere.

Either way nothing is deleted. Write your choice here: **(a) / (b)**. Steps C1 and C9 depend on it.

---

## Part A: pre-launch checklist (the days before)

**A1. Every page reviewed.** Logged in, desktop **and** phone (a real phone, or Chrome **Ctrl+Shift+M** at 390 px wide). Compare each with its prototype file.

| Page | Prototype file | Desktop | Phone |
|---|---|---|---|
| Home | `index.html` | ☐ | ☐ |
| Invitational (Overview) | `invitational.html` | ☐ | ☐ |
| Announcements | `invitational-announcements.html` | ☐ | ☐ |
| Past updates | `invitational-past-updates.html` | ☐ | ☐ |
| Event Day | `invitational-event-day.html` | ☐ | ☐ |
| Events & Rules | `invitational-events.html` | ☐ | ☐ |
| Past Tests & Results | `invitational-past-tests.html` | ☐ | ☐ |
| FAQ (Invitational) | `invitational-faq.html` | ☐ | ☐ |
| For School Treasurers | `invitational-treasurers.html` | ☐ | ☐ |
| About (Who We Are) | `about.html` | ☐ | ☐ |
| What We Do | `about-what-we-do.html` | ☐ | ☐ |
| Impact | `about-impact.html` | ☐ | ☐ |
| Our Team | `about-team.html` | ☐ | ☐ |
| Get Involved (Join the Club) | `get-involved.html` | ☐ | ☐ |
| Volunteer | `get-involved-volunteer.html` | ☐ | ☐ |
| Sponsor Us | `get-involved-sponsor.html` | ☐ | ☐ |
| FAQ (Get Involved) | `get-involved-faq.html` | ☐ | ☐ |
| Contact | `contact.html` | ☐ | ☐ |
| A single post (click any Read more) | | ☐ | ☐ |

On phone, also open the menu and every dropdown, and scroll the header to check the sticky shrink.

**A2. Placeholders removed or confirmed.** Do this **logged in**: the yellow placeholder boxes and "Placeholder" tags only show to logged-in users, so a visitor would see the made-up value next to them as if it were real. On each page, **Ctrl+F** for: `placeholder`, `TBA`, `confirm`, `TBD`, `sample`, `test`, `lorem`. Also check every yellow box (`so-todo`) and "Placeholder" tag. Specifically confirm or remove the made-up numbers listed in OPEN-QUESTIONS.md under "Placeholders that look real". Each hit is either fixed or consciously kept (write down which). The prototype's gray "placeholder" notes must not survive anywhere.
- **Posts → All Posts:** trash **Test post – delete before launch** (hover → **Trash**). That's the only post to trash.
- Announcements now shows the empty state (or the real posts). 📸

**A3. Open questions.** In [OPEN-QUESTIONS.md](../OPEN-QUESTIONS.md):
- **Urgent → W-9:** the page is out of the old menu, set to Private (Quick Edit, never the builder), and the PDF is deleted from **Media** (files stay public by URL even when the page is private). ☐
- **Urgent → phone number on old Updates:** with decision **(a)** it goes private in C9. With **(b)** it stays public: ask me for a safe way to remove it first. ☐
- **Urgent → form sign-in:** checked. ☐
- **D1, the registration deadline:** the real date is in every D1 condition (Phase 7 table), or you've accepted the placeholder for now. ☐
- Anything still open is either visible on the site as a reasonable default, or hidden.

**A4. Links checked.**
1. Click every link and button on every page (logged in). Anything that goes nowhere: fix it now.
2. **Links that will break at launch:** links typed with `/new/` in them stop working when `/new/` goes away. On each page press **Ctrl+U**, then **Ctrl+F** for `osuscioly/new/`. Note each hit: page + which link. Also check **Appearance → Menus → Main menu (new)**: any **Custom Link** item whose URL contains `/new/` (page items update themselves; custom links don't).
   - Don't fix them yet: the new addresses don't exist until launch. C8 adds a safety redirect for `/new/…`, and C13 fixes them properly.

**A5. Dates and conditions.** Every date condition matches the Phase 7 table (header bar ×3, header Register ×2, Home card ×3 + Register ×2, Overview, CTAs). Check the **Admin Labels** in **Layers**. ☐

**A6. An officer review.** Every new page has the New site password, so officers can review without an account:
1. Send them the list of pages from the page tree (README.md) and the password.
2. They open each page, enter the password once (their browser remembers it for about 10 days), and check it on desktop and phone.
3. **They're logged out, so they won't see the yellow placeholder notes.** Send them OPEN-QUESTIONS.md too, so they know which facts are still placeholders.
4. Collect their notes before Part C.

**A7. You know the cache delay** from Phase 7, Step 2 (or plan to measure it in C12).

---

## Part B: backups (start of the launch sitting, 15 min)
Put everything in a new folder `wp-notes/backups/launch/`.

1. **All content:** Admin → **Tools → Export** → **All content** → **Download Export File**. Move the `.xml` into the folder.
2. **Theme Builder:** **Divi → Theme Builder** → **⇅** (Portability) → **Export** tab → name `theme-builder-before-launch` → **Export**. Close the window. Top-left still says **All Changes Saved**.
3. **Custom CSS:** **Appearance → Custom CSS** → click in the box → **Ctrl+A**, **Ctrl+C** → VS Code: new file → paste → save as `wp-notes/backups/launch/custom-css-before-launch.css`. Don't save anything in WordPress.
4. **Divi Library:** **Divi → Divi Library** → the **Import & Export** button at the top (next to **Add New**). If it's called **Portability** (⇅) instead, use that → **Export** → all items → name `divi-library-before-launch` → **Export**. If neither exists: 📸🛑.
5. **Variables and presets:** Divi keeps these in its settings, not in the Tools export. In the builder on any new page, open **Variable Manager** and screenshot each category (Colors, Fonts, Text, Links). If the builder's page settings have a **Portability** (⇅) export that offers "include global presets / variables", export that too as `presets-variables-before-launch`. If not, the screenshots are the backup.
6. **Screenshots** into the folder:
   - **Settings → Reading**
   - **Appearance → Menus**: the **Main menu (new)**, the **Home** menu, and the **Manage Locations** tab
   - **Pages → All Pages** (the full list, all statuses)
   - **Divi → Theme Builder** (all cards)
   - **Posts → All Posts**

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
   - **Home**, **Outreach**, **Membership**, **Event Modifications(2021-2022)**, **Seminars**, **Resources**, **Updates**, **Science Olympiad W-9**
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

1. **Where:** **Divi → Theme Builder** → **our** card → open its assignments (the same ⚙ / **Manage Template Assignments** as in Phase 6, Step 4).
2. **Use On** tab:
   - **Pages:** tick **All Pages**. Leave **Specific Pages: New site** and **Children of Specific Pages: New site** ticked for now (C10 removes them).
   - **Posts:** **All Posts** is already ticked (Phase 6).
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
2. **Bulk actions → Edit → Apply** → **Parent: Main Page (no parent)** → **Update**. Their children come with them.
3. **The Home slug:** hover the **new** Home (not indented) → **Quick Edit** → **Slug** must be `home`. If it says `home-2`, change it to `home` → **Update**. It was blocked only while the old Home was still top-level; C2 freed it.
4. The other slugs should be `invitational`, `about`, `get-involved`, `contact`. None of them conflict with an old page.

The pages are still password-protected. Their addresses are now `/invitational/…` instead of `/new/invitational/…`.

**Undo:** tick the same five → Bulk Edit → **Parent: New site** → **Update**.

### C5. Remove the passwords from the new pages (15 min)
Bulk Edit can't remove passwords, so this is done one page at a time with Quick Edit.

1. **Pages → All Pages.**
2. For each of the **18 new pages** (Home; Invitational, Announcements, Past updates, Event Day, Events & Rules, Past Tests & Results, FAQ, For School Treasurers; About, What We Do, Impact, Our Team; Get Involved, Volunteer, Sponsor Us, FAQ; Contact):
   - hover it → **Quick Edit**
   - **Password:** delete it so the box is empty
   - **Private:** unticked
   - **Status:** Published
   - **Update**
3. **Not:** the test page; **Science Olympiad W-9**; any old page.
4. Check: no new page says "— Password protected" any more. Count **18**.
5. Incognito: `https://org.osu.edu/osuscioly/invitational/` shows the new Overview with our header, with no password box. 📸

**Undo (fast):** tick the 18 → **Bulk actions → Edit → Apply** → **Status: Private** → **Update**. That hides them all in one step; add the passwords back later if needed.

### C6. The new home page (3 min)
1. Find the new Home's page number first: Pages list → hover the **new Home** → look at the **Edit** link's address at the bottom-left of the browser: `post=NNNN`. The **old** Home is `post=1002`.
2. **Where:** **Settings → Reading**.
3. **Your homepage displays: A static page** (already chosen). **Homepage:** the dropdown has two "Home"s. Choose the one at the **top level** (not indented under "Old site (2019–2026)"). 
4. **Posts page:** leave **— Select —**.
5. **Search engine visibility:** leave **Discourage search engines from indexing this site** **unticked**.
6. **Save Changes.**
7. Open `https://org.osu.edu/osuscioly/` logged in. It must be the **new** home. If it's the old one, go back, choose the other "Home" and save.
8. **The new home shows our header?** If it shows the old classic header, the disabled old **Homepage** template is claiming it: Theme Builder → our card → **Use On** → tick **Homepage** → **Save** → **Save Changes**. 📸🛑 if a warning appears.

**Undo:** **Settings → Reading → Homepage:** the indented **Home** (old, post 1002) → **Save Changes**. (If the old pages are already Private (C9), set the old Home back to Published first. WordPress only lists published pages here.)

### C7. Publish the posts (3 min)
1. **Posts → All Posts.** Tick every real post (all Private). The test post is already in the trash (A2).
2. **Bulk actions → Edit → Apply** → **Status: Published**, **Comments: Do not allow** → **Update**.
3. Their dates stay as they were. The "Private:" prefix disappears.
4. Incognito: Announcements and Past updates list them.

**Undo:** same, **Status: Private**.

### C8. Redirects for old addresses (20 min)
WordPress does **not** redirect a page whose address changed. These are the addresses people bookmarked or Google knows.

**Order rule:** Safe Redirect Manager redirects an address **even if a page still exists there**. So a rule is only added for an address that C2 or C4 has already freed. That's the case for all of them now: each old page lives at `/old-site/…`, which these rules don't touch (a rule matches the whole address, not part of it).

1. **Where:** **Plugins** → **Safe Redirect Manager** → **Activate**. It does nothing until a rule exists.
2. **Get the real new addresses:** for each new page in the table, Pages list → hover → **View** → copy the address bar. The "likely" column is a guess from the page titles; use what you copied.
3. **Where:** **Tools → Safe Redirect Manager** → **Create Redirect Rule** (or **Add New**). For each row:
   - **Redirect From:** the path as shown, **relative to the site** (it starts after `/osuscioly`).
   - **Redirect To:** the full new address you copied.
   - **HTTP Status Code:** **302** for now (temporary). Browsers remember 301s for a long time, so a typo in a 301 is hard to undo. Switch them to 301 after a week (Part E).
   - **Enable Regular Expressions:** unticked.
   - **Publish.**

| Redirect From | → New page | Likely new address | Why |
|---|---|---|---|
| `/resources/` | Past Tests & Results | `…/osuscioly/invitational/past-tests/` | old test links |
| `/updates/` | Announcements | `…/osuscioly/invitational/announcements/` | |
| `/membership/` | Get Involved | `…/osuscioly/get-involved/` | |
| `/science-olympiad-w-9*` | For School Treasurers | `…/osuscioly/invitational/treasurers/` | The `*` also covers the old PDF's attachment page under it |
| `/seminars/` | What We Do | `…/osuscioly/about/what-we-do/` | |
| `/outreach/` | What We Do | `…/osuscioly/about/what-we-do/` | |
| `/newsletters/` | About | `…/osuscioly/about/` | The old page is empty |
| `/event-modifications/` | Events & Rules | `…/osuscioly/invitational/events/` | The real old slug is `event-modifications` (from the export) |
| `/new/` | Home | `https://org.osu.edu/osuscioly/` | |
| `/new/*` | same page, without `/new` | `https://org.osu.edu/osuscioly/*` | Safety net for the A4 links; the `*` is copied over |

- **Never** write `/new*` (without the slash): it would also catch `/newsletters/`.
- `/home/` needs no rule: the new Home has the slug `home`, and WordPress sends `/home/` to the front page.
- **A WordPress quirk this also fixes:** when an address is not found, WordPress sometimes guesses a page with the same slug. With decision (b), `/resources/` could otherwise land on `/old-site/resources/`. The rules run first.

**Test each row** in incognito: type the old address, e.g. `https://org.osu.edu/osuscioly/resources/`, and you should land on the new page. Also `…/osuscioly/new/invitational/event-day/` → `…/osuscioly/invitational/event-day/`. 📸 the redirect list.

**Undo:** Tools → Safe Redirect Manager → hover a rule → **Trash**. Or deactivate the plugin to switch all of them off at once.

### C9. The old pages: decision (a) or (b) (3 min)
- **(a) Private:** Pages list → tick the 9 old pages under **Old site (2019–2026)** → **Bulk actions → Edit → Apply** → **Status: Private** → **Update**. Incognito: `/old-site/seminars/` → "not found". The Old site parent stays password-protected.
- **(b) Public:** change nothing. Optional: see C11.

**Undo:** same, **Status: Published**.

### C10. Remove "New site" (5 min)
1. **Pages list:** hover **Test - new site (delete later)** → **Trash**. Now New site has no children.
2. **Theme Builder** → our card → **Use On:** untick **Specific Pages: New site** and **Children of Specific Pages: New site** (they'd point to a trashed page) → **Save** → **Save Changes**. **All Pages** still covers everything.
3. **Pages list:** hover **New site** → **Trash**.
4. Don't open **Trash** → **Delete Permanently**. The Trash keeps pages for 30 days, and that's our undo.

**Undo:** **Pages → Trash** → hover → **Restore**; then re-tick the two New site assignments in the Theme Builder.

### C11. Menus (optional, 2 min)
Our header uses a **Menu module** that points directly at **Main menu (new)**, so it doesn't need a menu location. The **Primary Menu** location only feeds Divi's **classic** header, which now only appears on the old-site pages.
- **(a) Private:** leave **Manage Locations** as it is. Only officers see the old pages.
- **(b) Public:** **Appearance → Menus → Manage Locations** → **Primary Menu:** **Main menu (new)** → **Save Changes**. Then visitors on an archive page get the new navigation instead of links to other archive pages. Undo: set it back to **Home**.

Either way: the menu items are real page items, so they follow the pages automatically. Only check that no **Custom Link** in any menu has `/new/` in its URL (from A4); if one does, fix it → **Save Menu**.

### C12. Cache, then check everything (30 min)
1. Visitors may see the old home page for up to the delay measured in Phase 7 (or until the cache expires). Use `?nocache=1` on an address to see the fresh version, e.g. `https://org.osu.edu/osuscioly/?nocache=1`.
2. **If Phase 7's test showed MISS on `/new/`,** measure now: note when the plain `https://org.osu.edu/osuscioly/` (no parameter) first shows the new home in incognito. That's the real delay. Write it in the Phase 9 guide.
3. Incognito, desktop and phone: go through the A1 list on the **real addresses**. Click the menu, every dropdown, the footer links, Register (it opens the Google Form) and one Read more.
4. Ask the other officer to open the site on their phone, on mobile data.
5. **View source** of the new home (Ctrl+U) → **Ctrl+F** `gtag` or `googletagmanager`: Google Analytics (from **Advanced settings**) is still there. ☐

### C13. Fix the `/new/` links (15 min)
Go through the A4 list. In the builder, change each link to its real address (or pick the page from the link field's page search, if it has one). The `/new/*` redirect covers them in the meantime.

Also check **Appearance → Menus** → each **Subtabs - …** menu (Invitational, About, Get Involved): any **Custom Link** item whose URL contains `/new/` gets the `/new` removed. Open the item (▾), edit **URL**, then **Save Menu**. Page items (not Custom Links) need nothing.

---

## Part D: rollback plan
If something is badly wrong and can't be fixed quickly, undo **in reverse order**: C11 → C1. Each step's **Undo** line above says how. The fastest way to get the **old site back on the front page** (about 5 minutes):

| # | Do | Where |
|---|---|---|
| 1 | Old pages **Published** again (only if C9 made them Private) | Pages list → tick the 9 → Bulk Edit → Status **Published** |
| 2 | Front page = old Home (post 1002) | Settings → Reading → the indented **Home** |
| 3 | Our template off the old pages, if it's showing there | Theme Builder → our card → untick **All Pages** → Save → Save Changes |
| 4 | Old pages back to the top level (their old addresses) | Pages list → tick the 9 → Bulk Edit → **Parent: Main Page (no parent)** |
| 5 | Redirects off (they'd hide the restored old pages) | Plugins → **Safe Redirect Manager → Deactivate** |
| 6 | New pages hidden | Pages list → tick the 18 → Bulk Edit → Status **Private** |

Then tell me what broke. The new pages keep their content through all of this.

**Last resort:** the Part B files. **Don't** import the Tools → Export file over the live site without asking me first: an import adds copies rather than undoing changes.

---

## Part E: after launch
- **Day 1:** check `https://org.osu.edu/osuscioly/` in incognito once more after the cache delay.
- **After a week with no problems:** Tools → Safe Redirect Manager → edit each rule → **HTTP Status Code 301** → **Update**. 301 tells Google the move is permanent.
- **Google:** nothing needs submitting. Google re-crawls on its own, and WordPress publishes a sitemap (`/osuscioly/wp-sitemap.xml`) automatically. After a week, search Google for `site:org.osu.edu/osuscioly` and check that the results open new pages (an old result should redirect).
- **Settings → Reading:** **Discourage search engines** stays **unticked**.
- **Updates to the guide:** the measured cache delay, and anything that differed from these steps.

---

## Checkpoint 8
- [ ] Part B backups are in `wp-notes/backups/launch/`
- [ ] `https://org.osu.edu/osuscioly/` shows the new home to a logged-out visitor, desktop and phone
- [ ] Every page in A1 works at its real address, with our header and footer
- [ ] The old pages sit under Old site (2019–2026): Private (a) or Public (b), with their old look
- [ ] Every old address in the C8 table lands on its new page; `/new/…` addresses redirect
- [ ] No post or page shows "Private:" or a placeholder
- [ ] New site and the test page are in the Trash (not deleted permanently)
- [ ] Google Analytics is still on the page

**Next:** Phase 9, the handoff guide for future officers.
