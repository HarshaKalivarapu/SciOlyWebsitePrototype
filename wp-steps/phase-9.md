# Phase 9: Handoff

**What you'll end with:**
- The right people with the right WordPress roles
- **"How to edit the OSU SciOly website"**: a Google Doc owned by the club's Google account, with a screenshot for every recipe
- A copy of our CSS where officers who don't use git can find it
- Proof it works: an officer adds an announcement using only the guide

**Time:** about 2 hours, plus 20 minutes with an officer for the test. **Before you start:** Phase 8 is done and the new site is live.

---

## Step 1: accounts and roles (15 min)
**Where:** Admin → **Users → All Users** (to check) and **Users → Add New** (to add). On CampusPress, adding a person may ask for their OSU username or email. If it doesn't accept them, 📸🛑.

| Role | Who | Can |
|---|---|---|
| **Administrator** | **Two people:** the webmaster/VP and the President (so the site never depends on one person who graduates) | Everything: Theme Builder, plugins, Custom CSS, menus, users. The only role whose saves keep **embeds** (scripts, iframes) intact. |
| **Editor** | Officers who update pages (team page, past tests, event info) | Edit every page and post, upload files. **No** plugins, settings, Theme Builder or users. |
| **Author** | Officers who only post announcements | Write and publish their own posts. Can't edit pages. |

Rules that go with the roles:
- **Pages with embeds are edited by Administrators only.** WordPress may strip `<script>` and `<iframe>` code when someone with a lower role (Editor) saves a page that contains them. Find every Code module with an embed (at least the Event Day map; the Contact form if it was embedded) and give it an **Admin Label** starting with `EMBED –`, e.g. `EMBED - campus map`. Then list those pages in the guide (sections 9 and 11), and paste each embed's code into an appendix at the end of the Google Doc, so it can be restored.
- When an officer leaves: **Users → All Users** → hover them → change their role to **Subscriber**, or **Remove** them. Their posts are kept (WordPress asks who should own them: pick an Administrator).

📸 The Users list.

## Step 2: put the guide in a Google Doc the club owns (60 min)
1. Sign in to Google as the club's account (`osuscienceolympiad@gmail.com`), not your personal one. That way the doc survives when officers graduate.
2. Google Drive → **New → Folder** `Website`. Inside it: **New → Google Docs** → title `How to edit the OSU SciOly website`.
3. Copy everything under **"The editing guide"** below (from its first heading to the end of this file) and paste it into the doc. In VS Code: open this file's **Preview** (Ctrl+Shift+V), select from the first guide heading to the end, copy, and paste into Google Docs. That keeps headings and tables.
4. **Screenshots:** do each recipe once on the real site (sections 3–8), taking a screenshot (**Win+Shift+S**) at each numbered step that has a button to find. Paste each one under its step in the doc. For recipes you don't want to really change (e.g. a color), stop before saving and click Exit → **Don't save**.
5. **Share:** **Share** button → add the officers as **Editors** of the doc. Under **General access**, keep **Restricted**.
6. Put the doc's link in the club's officer group chat and in the officer transition notes.

## Step 3: a copy of the CSS for officers without git (10 min)
1. Admin → **Appearance → Custom CSS** → select from the `NEW SITE CSS (so-) START` line to the `END` line → **Ctrl+C**.
2. In the `Website` Drive folder: **New → Google Docs** → title `Website CSS (copy of the live block)` → paste.
3. At the top of that doc, type: `Source of truth: the wp-css/ folder in the webmaster's repo. If that's unavailable, this copy. Last copied: [date].`
4. Every time the CSS changes, update both (the guide says so too).

## Step 4: the test (20 min)
Sit with an officer who hasn't done it before. They open only the Google Doc and do **section 3, "Add an announcement"**, with a real or a test post. You don't help. Write down every spot where they hesitated, and fix the guide there.

## Checkpoint 9
- [ ] Two Administrators; officers have Editor or Author
- [ ] The guide is a Google Doc in the club's Drive, with screenshots, shared with the officers
- [ ] The CSS copy is in the same folder
- [ ] An officer added an announcement using only the guide
- [ ] The measured cache delay (Phase 7/8) is filled in at the top of section 2

---

# The editing guide (copy to a shared doc)

**How to edit the OSU SciOly website**
For officers of Science Olympiad at Ohio State. Site: `https://org.osu.edu/osuscioly/`. Admin: `https://org.osu.edu/osuscioly/wp-admin/`.

## 0. Five rules before you touch anything
1. **Change things in one place.** Colors, fonts, the year, dates and the form link are **variables** (section 7). Repeated blocks (the subtab bars, the invitational card, the closing call-to-action band) are **global**: editing one copy edits all of them.
2. **Never edit an old page** (anything under "Old site (2019–2026)"), and never open one in the Divi builder. They're an archive in an older format.
3. **Never edit anything marked "Default"** in Divi: the Default Website Template, a starred (default) preset, Divi's built-in colors/fonts, Theme Options or the Customizer. Each one restyles every page. Everything we made starts with **"New –"**.
4. **Look at the real page after saving,** not just the builder. Some things only show (or break) on the real page.
5. **When in doubt, stop and screenshot.** Ctrl+Z undoes in the builder. Leaving the builder with **Exit → Don't save** throws away the changes.

**Words used below:**
- **The builder:** Divi's page editor. Open a page → **Edit With Divi** (or **Enable Visual Builder** on the black bar at the top of the page).
- **Settings panel:** opens on the right when you click a module. Tabs **Content / Design / Advanced**.
- **Layers:** the 2nd icon in the builder's far-left bar. Lists everything on the page by name. Use it to select the right thing.
- **Variable Manager:** the **stacked-cylinder** icon in the builder's far-left bar.

## 1. Where things are
| What | Where |
|---|---|
| Pages | Admin → **Pages** |
| Announcements | Admin → **Posts** |
| Season and topic categories | Admin → **Posts → Categories** |
| Header and footer (every page) | Admin → **Divi → Theme Builder** → the card **New site** → ✏ on **Custom Header** or **Custom Footer** |
| Menu items | Admin → **Appearance → Menus** → **Main menu (new)** |
| Files (PDFs, photos) | Admin → **Media** |
| Old-address redirects | Admin → **Tools → Safe Redirect Manager** |
| Our CSS | Admin → **Appearance → Custom CSS**, between the `NEW SITE CSS` markers (section 10) |

## 2. The yearly checklist (each new season, around August)
**Page caching:** visitors can see a change up to **___ minutes** late (measured at launch). Logged-in officers see it immediately. To check what visitors see right away, add `?nocache=1` to the address.

**The three dates of the season** (used in every date condition):

| Name | 2027 season | Next season |
|---|---|---|
| D1: registration deadline (enter midnight after the last day) | ⚠ Jan 9, 2027, 12:00 AM (placeholder until set) | |
| D2: event starts | Jan 23, 2027, 7:30 AM | |
| D3: event day over (midnight after) | Jan 24, 2027, 12:00 AM | |

**Checklist:**

| ☐ | What | Where | How |
|---|---|---|---|
| ☐ | **Season facts** | Builder (any page) → **Variable Manager** → **Text** and **Links** | Change: **New - Season Year**, **New - Edition**, **New - Invitational Date**, **New - Invitational Date Short**, **New - Venue**, **New - Team Fee**, **New - Registration Form** (the new Google Form link), and **New - Registration Deadline** if it exists. Click **Save Variables**. |
| ☐ | **Typed season facts** (text a variable can't reach) | The pages in the "Typed season facts" table below | Edit each spot by hand. Then on each page press Ctrl+F for last year (e.g. `2027`) to catch any you missed. |
| ☐ | **New season category** | **Posts → Categories** | Add `2028 season` with slug `2028-season`. The slug **must** end in `-season`. |
| ☐ | **Default category** | **Settings → Writing → Default Post Category** | The new season |
| ☐ | **Announcements list** | **Announcements** page → builder → the **Blog** module | **Content → Include Categories:** untick last season, tick the new one. In the **Empty state** Text module (find it in **Layers**), change the year in the heading. |
| ☐ | **Past updates** | **Past updates** page → builder | Insert the Library item **New - Past season row** at the top of the seasons. In it: row **id** `season-2027`, Admin Label, the year heading, the line under it, and the Blog module's **Include Categories** = last season only. Newest row: top border 2px New - Ink; the row below it: 1px New - Line. Add a jump link `#season-2027`. |
| ☐ | **Countdown date** | **Home** → the invitational card (global) → **Countdown Timer** | Its date = **D2** |
| ☐ | **Date conditions** | See the table below | Each module → **Advanced → Conditions** → set the date to D1, D2 or D3 as its Admin Label says |
| ☐ | **Past tests and results** | **Past Tests & Results** page | Section 6 |
| ☐ | **Officer cards** | **Our Team** page | Section 5 |
| ☐ | **Copyright year** | Footer | Only if its Admin Label says "edit every January": change the year. "(automatic)" means it updates itself. |
| ☐ | **The Google Form** | Google Forms | Make the new form. At D1, turn **Accepting responses** off (the website only stops advertising it). |
| ☐ | **Events & Rules, Event Day, FAQ** | Those pages | Reread them for last year's events, rooms, times and policies |

**Every date condition on the site** (the Admin Label says which date it uses):

| Where | Modules (Admin Label) | Dates |
|---|---|---|
| Header → announcement bar | Announce: registration open (before D1) · Announce: see you (D1 → D3) · Announce: thank you (after D3) | D1, D3 |
| Header → main bar | Register (before D1) · Registration closed (after D1) | D1 |
| Home → invitational card | Countdown (before D2) · Event today (D2 → D3) · Results (after D3) · Register (before D1) · Registration closed (after D1) | D1, D2, D3 |
| Invitational (Overview), the CTA band and other pages with Register buttons | Register (before D1) · Registration closed (after D1) | D1 |

**Typed season facts** (filled in from the launch audit; add to it whenever you find one):

| Page | Module | What's typed |
|---|---|---|
| Announcements | Empty state | the year in the heading |
| Invitational → FAQ | the registration answer | "Open the 2027 registration form" |
| | | |

## 3. Add an announcement
**Where:** Admin → **Posts → Add New Post**. Don't click "Use The Divi Builder": posts are plain text.

1. **Title:** short and specific, e.g. `Final schedule and homeroom assignments`.
2. **Body:** write it like an email to coaches. Use **Bold** for labels, and the link button (🔗) for links.
3. **Excerpt:** 1–2 sentences for the list. (No Excerpt box? **Screen Options** at the top right → tick **Excerpt**.) If empty, the list uses the start of the body.
4. **Categories** (right): tick **the current season** (e.g. `2027 season`) **and one topic** (Schedule, Parking, Rules, Registration or Results). Without the season, the post won't appear on the Announcements page.
5. Leave **Tags** and **Featured image** empty.
6. **Discussion** box: **Allow comments** stays unticked.
7. Click **Publish**.
8. Open the **Announcements** page. Your post is at the top. Within the cache delay, visitors see it too.

**Fix a typo:** Posts → hover the post → **Edit** → change → **Update**.
**Take it down:** Posts → hover → **Quick Edit** → Status **Draft** → **Update** (keeps it; nothing is deleted).
**When two updates disagree,** post a new one that says what changed. Don't silently edit an old one that coaches may have printed.

## 4. Edit text on a page
1. Open the page (logged in) → **Edit With Divi** on the black bar.
2. Click the text and type. If clicking selects the wrong thing, use **Layers** and click the module by name.
3. If a field shows a colored **chip** instead of text, it's a **variable**: change it in the Variable Manager (section 7), not here.
4. **Save** (top right, the word "Save", not the arrow). Then **Exit** and check the real page.

## 5. Swap officer cards
**Where:** **Our Team** page → **Edit With Divi**.

Each officer is one card module with preset **New - Officer**.
1. **Change a card:** hover the card → ⚙. **Content** tab: **Name**, **Position** (or **Title**, the role, e.g. "President"), the short text (major · year, one line about them). Keep it to these fields.
2. **Photo:** in the image field → **Upload** → choose the file → **Upload Image**/**Select**. Use a square photo, at least **600 × 600 px**, JPG, named like `officer-firstname-lastname-2027.jpg`. Fill **Alt text** in the Media window with `Photo of Firstname Lastname`. No photo? Remove the image; the card's silhouette style stays.
3. **Add a card:** hover a card → **⧉ duplicate**, then change the copy. Drag it into place (hover → hold the move handle).
4. **Remove a card:** hover it → 🗑 (only that card).
5. **Past officers:** if the page has the "boards that came before" toggles, add last year's names to a new toggle for that year: hover the newest toggle → ⧉ → change its title to the year → replace the names.
6. **Never put a personal phone number or personal email on a card.** Use the club email for contact.
7. **Save**, **Exit**, check desktop and phone.

## 6. Add a past test (and results)
**Where:** **Past Tests & Results** page → **Edit With Divi**.

**Where the files live:** link to the club's **Google Drive** folder copies (preferred: they're easy to replace), or upload PDFs in **Media → Add New**. Convert Word/Docs files to PDF first.

**Never upload a W-9 or anything with a tax ID, signature, address or phone number.** Every file in Media is public to anyone who has its address, even if the page linking it is private or deleted. A W-9 is emailed to a school that asks for one, never posted.

**New year of tests:**
1. **Move last year down:** the newest year is shown open at the top (heading + a file list). Below it, older years are **Toggles**. Hover the newest Toggle → **⧉ duplicate**. In the copy: title `2026 Invitational` (last year), and paste last year's file list into it (copy it from the top block: click its Text module → Text/HTML tab → Ctrl+A, Ctrl+C).
2. **Put the new year on top:** in the top block, change the heading (e.g. `2027 Invitational`), the facts line (date · place · number of teams), and the Results link.
3. **The file list** (a Text module with class `so-doc-list`): switch the editor to its **Text/HTML** tab. Each event is one line item. Copy an existing line, then change the event name and the two links (Test, Key). For a file in Media: Media → click the file → **Copy URL to clipboard**.
4. **Results table:** the Text module with the table under "Results by year" → **Text/HTML** tab → copy the top `<tr>…</tr>` row, paste it above itself, change the year, date, place, teams, first place and the results link (Duosmium, if they post it).
5. **Save**, **Exit**, click each new link on the real page.

## 7. Change a color, a font or a season fact
**A season fact** (year, date, venue, fee, form link): builder → **Variable Manager** → **Text** or **Links** → click the value → type → **Save Variables**. Every page using it updates.

**A color: change it in two places, or the site ends up with two shades.**
1. **Divi:** builder → **Variable Manager** → **Colors** → e.g. **New - Red** → new hex code (e.g. `#BA0C2F`) → **Save Variables**.
2. **CSS:** the same color is also a CSS custom property at the top of our CSS (`02-base.css`), e.g. `--so-red: #BA0C2F;`. Change it in the CSS source (section 10), then paste the whole CSS block again. Our CSS also repeats each color as a fallback inside `var(--so-red, #BA0C2F)`. Use **Find and Replace** (Ctrl+H) for the old hex code across all the CSS files so those change too.
3. **Check** a page with red buttons and the header.
4. The color names and values are listed in the CSS file's first lines and in the Variable Manager. **Never** change Divi's built-in **Primary/Secondary Color**: that restyles the old pages.

**A font:** Variable Manager → **Fonts** → **New - Heading Font** or **New - Body Font**. If it's also named in the CSS (`02-base.css`), change it there too.

## 8. Menus
**Where:** **Appearance → Menus** → check that the dropdown at the top says **Main menu (new)** → **Select**.
- **Add a page:** left column **Pages** → tick it → **Add to Menu** → drag it under its tab (indented = dropdown item).
- **Remove:** click the item's ▾ → **Remove**.
- **Save Menu.**
- Don't tick any box under **Menu Settings → Display location**. Our header uses the menu directly.

## 9. Never touch
| Don't | Why |
|---|---|
| **Divi → Divi 5 Migrator → "Migrate This Site to Divi 5"** | Rewrites every old page at once |
| Open an **old page** (under "Old site (2019–2026)") in the builder | Saving converts it to the new format and may break it |
| **Divi → Theme Builder:** the **Default Website Template**, the old cards (About Us, Outreach, Membership, Sponsors, Newsletter, Homepage), any **Global Header/Body/Footer**, any 👁 eye or 🗑 trash icon | Changes old pages or switches templates off |
| A **starred (default) preset** | Restyles every module of that type, old pages included. Make or edit a "New –" preset instead |
| Divi's **built-in variables** (Primary/Secondary Color, Heading/Body Font), **Theme Options**, **Appearance → Customize** | Same: site-wide, old pages included |
| **Appearance → Custom CSS:** the first 22 lines (old site) and the two `NEW SITE CSS` marker lines | The old site needs its lines; the markers show where ours go |
| **Settings → Advanced Settings → Header Tag** | It holds Google Analytics |
| **Settings → Reading:** "Discourage search engines" | Must stay unticked, or Google drops the site |
| **Appearance → Menus → Manage Locations** | Not needed by our header |
| **Uploading a W-9** or any file with tax IDs, signatures or personal phone numbers to Media | Media files are public by address, forever |
| **Pages with embeds** (Code modules labeled `EMBED –`): [list them here, e.g. Event Day (map)] | Only Administrators edit these pages, or the embed may be stripped |
| **Tools → Safe Redirect Manager** rules | Old links depend on them. Add rules, don't delete them |

## 10. Where the CSS lives
- **Live copy:** **Appearance → Custom CSS**, between `/* ===== NEW SITE CSS (so-) START …` and `/* ===== NEW SITE CSS (so-) END ===== */`. Don't edit there directly.
- **Source:** the `wp-css/` folder in the webmaster's project, one file per part, pasted in this order: `02-base.css`, `03-header-footer.css`, `04-home.css`, `05-blocks.css`, `05-pages-invitational.css`, `05-pages-about-involved.css`, `06-posts.css`.
- **No git?** The Drive doc **Website CSS (copy of the live block)** in the club's `Website` folder. Edit that, then select everything between the markers in Custom CSS, delete it, paste the whole block back, and click **Save CSS**. Write the date at the top of the doc.
- **Ignore** the red ✗ marks in the Custom CSS editor: its checker is old.
- **Every rule starts with `body:has(.so-header)`.** That keeps our CSS off the old pages. Keep it on any rule you add.
- **Prefer Divi settings over CSS.** If a Divi setting can do it, officers can change it later without code.

## 11. Roles and embeds
- **Administrator** (2 people): everything, and the only role that should edit pages with embeds.
- **Editor:** pages, posts, Media. Can't change plugins, the Theme Builder, CSS or users.
- **Author:** posts only.
- Adding someone: **Users → Add New** → role → **Add New User**. Removing: **Users → All Users** → hover → **Remove** (or set them to Subscriber).
- **Why embeds are admin-only:** WordPress strips `<script>` and `<iframe>` code from pages saved by people who don't have permission for "unfiltered HTML". On our network that's everyone below Administrator. A page can look fine in the builder and lose its map when an Editor saves it. If an embed ever disappears, an Administrator re-pastes it from this guide's appendix (add the embed codes here at handoff).
- Every embed must be complete (ending in `</iframe>`), last in its own Code module, and checked on the real page. A missing closing tag hides everything after it.

## 12. If something breaks
1. **In the builder, before saving:** Ctrl+Z, or **Exit → Don't save**.
2. **After saving a page:** Divi keeps a history: in the builder, look for the **History** (clock) icon to step back. WordPress also keeps **Revisions** for posts (Edit post → **Revisions** in the Publish box).
3. **A post went out wrong:** Quick Edit → Status **Draft** while you fix it.
4. **The whole site looks wrong:** Appearance → Custom CSS → check that nothing outside the markers changed. Paste the CSS block from the Drive copy again.
5. Ask the webmaster, with a screenshot of what you see and what you clicked.
