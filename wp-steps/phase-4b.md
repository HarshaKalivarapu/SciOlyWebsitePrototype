# Phase 4b: Subpages, menus and deadline variables (do before Phase 5)

Phases 1–4 are done on the real site. Phase 3 created only the five top-level pages and the four tabs (its Steps 1, 3 and 4 were shortened on Nov 16), so the subpages and their menu items are made here, with the final names from the prototype.

[phase-3.md](phase-3.md) and [phase-4.md](phase-4.md) stay as the record of what was built. **This file's page table and menu tables are the final ones**; where Phase 3's tables differ, follow this file.

**What you'll end with:**
- the final page tree: **10 subpages** under Invitational, About and Get Involved, all password-protected, with their final titles and slugs ([README.md](README.md#the-page-tree-were-building))
- **Main menu (new)** complete: 4 tabs and 13 dropdown items, with their gray description lines, and no sample items
- **Footer - Invitational (new)** and **Footer - Get Involved (new)** complete
- two Text variables, **New - Deadline date** and **New - Deadline time**
- a short list of the Home and footer changes that come later (Step 7)

**Time:** about 1¼ hours, in one sitting.

**Before you start:**
- Checkpoint 4 passed.
- Have the **New site password** at hand. Step 2 uses it for every new page.
- Open `prototype\invitational.html` in a browser. Its header dropdowns show the final menu.
- **Names use a plain hyphen**, e.g. `New - Deadline date`, like the ones you made in Phases 2–4.

---

## The final names (read once)

| What | Final version |
|---|---|
| **Invitational subtabs**, in menu order | Overview, Payment Details, Events & Rules, Event Day, Past Tests & Results, FAQ |
| **About subtabs** | Who We Are, Impact, Our Team |
| **Get Involved subtabs** | Join the Club, Volunteer, Sponsor Us, FAQ |
| **Pages that are not part of the site** | Announcements, Past updates and What We Do. Coaches get tournament updates by email, and Our Impact covers what the club does. Their prototype files are kept for reference only. |
| **The deadline** | Registration and payment share one deadline, Friday, December 4, 2026, 11:59 PM, held in two variables (Step 6) |
| **Variables that are not used** | New - Interest Form (there's no interest form), New - Registration Deadline and New - Payment Due (the two deadline variables do their job) |

**Page titles are the prototype's banner titles** (CONVENTIONS → Pages). Phase 5's banner uses a **Breadcrumbs** module, which prints the page title, so the title must read the way the prototype's crumbs do: "Home / About / **Our Impact**", "Home / Invitational / **Invitational FAQ**". The short names ("Impact", "FAQ") are the **menu labels**.

---

## Step 1: check what's already there (5 min, look only)
**Where:** Admin → **Pages → All Pages**.

Phase 3 (shortened) created only the five top-level pages. Check whether anything else was made since.

1. Look at the pages indented under **New site**. Write down every page you see besides **Home**, **Invitational**, **About**, **Get Involved**, **Contact** and **Test - new site (delete later)**.
2. Also click **Drafts** and **Trash** at the top of the list (if they're shown) and note any of our page names there.
3. 📸 the Pages list.

What you do with each extra page:

| If you find | Do |
|---|---|
| **What We Do**, **Announcements** or **Past updates** | Step 1a: set it to Draft |
| **For School Treasurers**, **FAQ** (either one) or **Impact** | Step 2: rename it instead of creating it again |
| **Event Day**, **Events & Rules**, **Past Tests & Results**, **Our Team**, **Volunteer** or **Sponsor Us** | Step 2: check its parent and slug, then skip creating it |
| Nothing else | Skip 1a and go to Step 2 |

### 1a. Set an unused page to Draft (2 min per page; only if Step 1 found one)
A Draft page has no address, isn't listed in the menu editor and can't be seen by visitors. Nothing is deleted, so it can come back.

1. **Where:** Pages list → hover the page (e.g. **What We Do**) → **Quick Edit**. Never **Edit With Divi**.
2. **Title:** add ` (not used)` at the end, e.g. `What We Do (not used)`. That way nobody mistakes it for a page to build.
3. **Status:** **Draft**.
4. Leave **Password**, **Parent** and **Slug** as they are.
5. Click **Update**.
6. The row now reads "**— Draft**". 📸

Repeat for each of the three that exists.

**Why Draft and not Trash:** the Trash empties itself after 30 days. A Draft keeps the page in case an officer wants to look at it.

**If something goes wrong:** Quick Edit → **Status: Published** → **Update** brings it back with its password.

---

## Step 2: create the subpages (30 min)
**Where:** Admin → **Pages → Add Page** (the classic editor).

Use Phase 3's page recipe, repeated here so you don't have to switch files. **Don't click Use The Divi Builder** on any of them: Phase 5 builds them.

### The recipe (one page)
1. **Pages → Add Page.** Type the **Title** from the table below.
2. Right column, **Page Attributes → Parent:** choose the parent from the table (it's indented under **New site** in the list).
3. **Divi Page Settings → Page Layout:** **No Sidebar**.
4. **Publish → Visibility: Edit** → choose **Password protected** → type the New site password → **OK** → click **Publish**.
5. The page reloads. Under the title is **Permalink: https://org.osu.edu/osuscioly/new/…/** with an **Edit** button. Check the last part against the **Slug** column:
   - It matches: done.
   - It doesn't: click **Edit**, type the slug from the table, click **OK**, then **Update**. Six of the ten won't match (the ones marked ✎), because WordPress makes the slug from the title (e.g. `payment-details`, `events-rules`).

**A page that already exists** (Step 1): don't make it twice. Pages list → hover it → **Quick Edit** → set **Title**, **Slug** and **Parent** to the table's values → **Update**. Check that it still says **— Password protected**.

### The pages, in this order

| # | Title | Parent | Visibility | Slug |
|---|---|---|---|---|
| 6 | `Payment Details` | Invitational | **Password** | `treasurers` ✎ |
| 7 | `Events & Rules` | Invitational | **Password** | `events` ✎ |
| 8 | `Event Day` | Invitational | **Password** | `event-day` |
| 9 | `Past Tests & Results` | Invitational | **Password** | `past-tests` ✎ |
| 10 | `Invitational FAQ` | Invitational | **Password** | `faq` ✎ |
| 11 | `Our Impact` | About | **Password** | `impact` ✎ |
| 12 | `Our Team` | About | **Password** | `team` |
| 13 | `Volunteer` | Get Involved | **Password** | `volunteer` |
| 14 | `Sponsor Us` | Get Involved | **Password** | `sponsor` |
| 15 | `Get Involved FAQ` | Get Involved | **Password** | `faq` ✎ |

Rows 1–5 are the top-level pages from Phase 3. Not created: Announcements, Past updates, What We Do.

**Two pages with the slug `faq`** is fine: WordPress only keeps slugs unique among pages with the **same parent**, so their addresses are `/new/invitational/faq/` and `/new/get-involved/faq/`. If WordPress turns one into `faq-2`, a page with that slug already exists under the same parent (look in **Drafts** and **Trash** too). Tell me rather than deleting anything.

📸🛑 **Do the first page (Payment Details), then screenshot its editor after saving, and stop.** I want to see that the slug edit stuck before you do the other nine.

### Check
1. **Pages → All Pages.** Under **Invitational**: 5 pages. Under **About**: 2. Under **Get Involved**: 3. Every one says **— Password protected**. The test page still says **— Private**.
2. Hover each new page → **View** and check the address bar ends in the slug, e.g. `/new/invitational/treasurers/`. If one is different, fix it in Quick Edit now. Phase 5 types these addresses.
3. Incognito window (Ctrl+Shift+N) → `https://org.osu.edu/osuscioly/new/invitational/treasurers/`: a password box, nothing else.
4. 📸 the Pages list.

**If something goes wrong:** a wrong title, parent or slug is fixed in **Quick Edit**. A page made twice: hover the extra one → **Trash** (it's empty, nothing is lost). Never trash an old page.

---

## Step 3: finish Main menu (new) (20 min)
**Where:** Admin → **Appearance → Menus** → "Select a menu to edit": **Main menu (new)** → **Select**. Before every save, check the **Menu Name** box says **Main menu (new)**, never **Home**.

Right now the menu has the four tabs, plus Phase 3's two temporary items under Invitational. New items are always added at the **bottom** of the menu. So, to get the right order without a lot of dragging, you take the three tabs after Invitational out and add them back in their place.

### 3a. Clear the way
1. Open **Sample item one** with its **▾** → **Remove** (red link at the bottom of its box). Same for **Sample item two**.
2. Open **About** (the tab) → **Remove**. Same for **Get Involved** and **Contact**.
3. Only **Invitational** is left. Don't save yet.

### 3b. Add the items, one at a time, in this order
1. Left column → **Pages** box → **View All** tab. It lists every page, indented by parent, including the new password-protected ones.
2. Tick **one** page → **Add to Menu**. Untick it, tick the next, and so on, in the order of the table below. Some pages are added **twice** (Invitational, About, Get Involved): the second copy becomes the first dropdown item.
3. If a page is missing from the list, check in the Pages list that it says **Password protected** and not Draft or Private. Don't use a Custom Link instead: a typed `/new/` address breaks at launch.

### 3c. Labels, descriptions and nesting
Click each item's **▾** to open it. Set **Navigation Label** and **Title Attribute** exactly as in the table. (The **Title Attribute** field is there because Phase 3 Step 2 turned it on in Screen Options. If it's missing: **Screen Options** at the top right → tick **Title Attribute**.) Leave **Open link in a new tab** unticked.

To make an item a **dropdown item**, drag it a little to the right under its tab until it indents and reads **sub item**.

| # | Page added | Navigation Label | Title Attribute (the gray line) | Level |
|---|---|---|---|---|
| 1 | Invitational | `Invitational` (already there) | | tab |
| 2 | Invitational (again) | `Overview` | `Date, venue, fees and registration` | sub |
| 3 | Payment Details | `Payment Details` | `Fees, due dates and the W-9` | sub |
| 4 | Events & Rules | `Events & Rules` | `This season's events and the official rules` | sub |
| 5 | Event Day | `Event Day` | `Schedule, map, parking and food` | sub |
| 6 | Past Tests & Results | `Past Tests & Results` | `Practice with our previous exams` | sub |
| 7 | Invitational FAQ | `FAQ` | `Common questions about the tournament` | sub |
| 8 | About | `About` | | tab |
| 9 | About (again) | `Who We Are` | `Our mission and our story` | sub |
| 10 | Our Impact | `Impact` | `What we do and the difference it makes` | sub |
| 11 | Our Team | `Our Team` | `Our officers and advisors` | sub |
| 12 | Get Involved | `Get Involved` | | tab |
| 13 | Get Involved (again) | `Join the Club` | `For OSU students: roles and how to join` | sub |
| 14 | Volunteer | `Volunteer` | `Help run a tournament day` | sub |
| 15 | Sponsor Us | `Sponsor Us` | `Support Science Olympiad at Ohio State` | sub |
| 16 | Get Involved FAQ | `FAQ` | `Joining, volunteering and sponsoring` | sub |
| 17 | Contact | `Contact` | | tab |

The labels and lines are the prototype's (`prototype/assets/site.js`, `NAV`). If a label starts with "Protected: ", remove that part. Not in the menu: **Home** (the logo is the home link) and the test page.

**Check before saving:** 4 tabs at the left edge, in the order Invitational, About, Get Involved, Contact. Under them, 6 / 3 / 4 sub items. Nothing is indented twice.

### 3d. Save
1. **Menu Settings** at the bottom: everything still **unticked** (no Auto add, no Display location).
2. Check the Menu Name box says **Main menu (new)** → **Save Menu**.
3. 📸 the whole menu structure (zoom out with Ctrl+− if needed).

**If something goes wrong:** an item in the wrong place is dragged back. A wrong item: its ▾ → **Remove**. A missing tab: add the page again from the Pages box, and drag it into place.

---

## Step 4: finish the two footer menus (10 min)
**Where:** Appearance → Menus → "Select a menu to edit".

Each menu already has its first item from Phase 3. Add the rest from the **Pages** box (**View All**), one at a time, in the order shown. They land at the bottom, which is the right place. All items stay at the top level (no sub items).

**Footer - Invitational (new)** (choose it → **Select**)

| Page | Navigation Label |
|---|---|
| Invitational | `Overview` (already there) |
| Payment Details | `Payment Details` |
| Events & Rules | `Events & Rules` |
| Event Day | `Event Day` |
| Past Tests & Results | `Past Tests & Results` |

The FAQ isn't in this column; the prototype's footer lists the first five subtabs.

Check the Menu Name box → **Save Menu**.

**Footer - Get Involved (new)** (choose it → **Select**)

| Page | Navigation Label |
|---|---|
| Get Involved | `Join the Club` (already there) |
| Volunteer | `Volunteer` |
| Sponsor Us | `Sponsor Us` |
| Get Involved FAQ | `FAQ` |
| Our Team | `Our Team` |

Check the Menu Name box → **Save Menu**.

**Footer - Contact (new)**: don't change it here. Its email item comes out before launch, in [Phase 8, step A0b](phase-8.md#part-a-pre-launch-checklist-the-days-before).

📸 both menus. Then select the old **Home** menu and check it's untouched (look, don't save).

---

## Step 5: check the header and footer (5 min)
**Where:** the test page as visitors see it (Pages list → hover **Test - new site (delete later)** → **View**), next to `prototype\invitational.html`.

1. **Desktop:** hover **Invitational**. The dropdown lists Overview, Payment Details, Events & Rules, Event Day, Past Tests & Results, FAQ, each with its gray line. Hover **About** and **Get Involved** too.
2. Click **Payment Details**. The address is `/new/invitational/treasurers/`, the password box shows (or the empty page, if your browser remembers the password), and the **Invitational** tab is red.
3. **Footer:** the Invitational column has 5 links, the Get Involved column 5.
4. **Phone:** press **F12** → **Ctrl+Shift+M** → **iPhone 12 Pro** → reload. Open the ☰ menu: each tab now lists its pages under it. (The builder's phone preview doesn't run the menu script, so always check the phone menu here.)

📸 the open Invitational dropdown (desktop) and the open phone menu.

The sub items may all show expanded. The prototype's phone menu lists **Home** first and folds each tab's pages under a ▾ button; both are [FIX-LATER.md](FIX-LATER.md) item 6, done in the Phase 7b polish pass. The menu panel has no Register button and no "Questions?" line: the bar's **Register** button stays in view while the menu is open, and Contact is a menu item.

---

## Step 6: variables (10 min)
**Where:** the test page in the builder (Pages list → hover **Test - new site (delete later)** → **Edit With Divi**) → far-left icon bar → **stacked-cylinder icon** (the **Variable Manager**).

### 6a. Add the two deadline variables
Registration and payment share one deadline. It's two variables, so the date and the time can sit on separate lines (Payment Details shows "Friday, December 4, 2026" with "at 11:59 PM" under it), or in one sentence ("due by 11:59 PM on Friday, December 4, 2026").

1. Open the **Text** category (click its name if it's collapsed).
2. Click its add button, the same one you used in Phase 2 Step 2d (at the end of the list, or the **+** that appears when you hover the **Text** heading). A new row appears.
3. Add these two, typing the values exactly:

| Name | Value |
|---|---|
| `New - Deadline date` | `Friday, December 4, 2026` |
| `New - Deadline time` | `11:59 PM` |

4. Click **Save Variables** (bottom of the panel).

Phase 5 uses them on the Overview, Payment Details and the Invitational FAQ. Phase 7 explains why the date switches still have to be typed separately (a date condition can't read a variable).

### 6b. Check the old ones
1. Still in **Text**: **New - Team Fee** reads `$110 per team`. If it doesn't, click the value, type `$110 per team`.
2. **New - Registration Deadline** and **New - Payment Due** should **not** exist (the two variables from 6a do their job). If either is there, delete it (below).
3. Open **Links**. **New - Interest Form** should **not** exist (there's no interest form). If it's there, delete it (below).
4. Click **Save Variables** if you changed anything.

**Deleting a variable** (only for the three above, and only because nothing uses them yet): hover its row and look for a 🗑 trash icon or a ⋮ menu with **Delete**. **If your screen differs: 📸🛑.** Never delete any other variable, and never touch Divi's built-in ones (Primary Color, Secondary Color, Heading/Body fonts, and so on).

### 6c. Check
1. Close the Variable Manager and open it again. **Text** now has 8 "New -" variables (Season Year, Edition, Invitational Date, Invitational Date Short, Venue, Team Fee, Deadline date, Deadline time). **Links** has 3 (Registration Form, Email, Instagram).
2. 📸 the **Text** and **Links** categories.
3. **Exit** the builder. If it asks, there's nothing to save on the page itself.

**If something goes wrong:** before saving, **Cancel Changes** throws away everything since the last save. After saving, a wrong value is simply edited in place.

---

## Step 7: what changes later on Home and the footer (look only here)
A few things built in Phases 3 and 4 differ from the final prototype. Each is written out click by click where it's done. None of them blocks Phase 5. The first four take about 25 minutes in all, if you'd rather do them now.

| What | Final version | Where the steps are |
|---|---|---|
| **Home hero lead** | `We're OSU students who write the tests, run the events, and host the annual Ohio State Invitational for high school teams.` | [FIX-LATER.md](FIX-LATER.md), "Home page vs. the prototype" → Content (Phase 7b) |
| **Home card: date and division** | `Saturday, Jan 23, 2027` and `Division C (high school)` | FIX-LATER.md, same list (Phase 7b) |
| **Home "Start here"** | One column per tab: Invitational, About, Get Involved, with a new lead sentence | [Phase 8, step A0](phase-8.md#part-a-pre-launch-checklist-the-days-before) |
| **Footer, Contact column** | Instagram and the Contact form only, no email | Phase 8, step A0b |
| **Phone menu** | Home first; each tab's pages fold under a ▾ | FIX-LATER.md, item 6 (Phase 7b) |

Everything else in the header and footer stays as Phase 3 built it. The date switches come in Phase 7.

---

## If something goes wrong
- **A page shows up twice in the Pages list:** trash the empty copy (hover → **Trash**), never an old page.
- **A slug ends in `-2`:** a page with that slug already exists under the same parent, maybe in Drafts or Trash. Tell me before deleting anything.
- **The header lost a tab:** Appearance → Menus → Main menu (new): add the missing page from the Pages box, drag it into place, **Save Menu**.
- **A menu item still says "Protected: …":** open it (▾) and fix its Navigation Label.
- **You saved the wrong menu:** if the old **Home** menu changed, stop and send a screenshot. Don't try to fix it from memory.

---

## Checkpoint 4b
- [ ] No **Announcements**, **Past updates** or **What We Do** page is published (none exists, or each is a Draft marked "(not used)")
- [ ] 10 subpages exist, password-protected, with the titles, parents and slugs from Step 2
- [ ] **Main menu (new)**: Invitational (6), About (3), Get Involved (4), Contact, with the labels and gray lines from Step 3; no sample items; no display location
- [ ] **Footer - Invitational (new)** and **Footer - Get Involved (new)** have 5 items each
- [ ] Variables: **New - Deadline date** and **New - Deadline time** exist; **New - Interest Form**, **New - Registration Deadline** and **New - Payment Due** don't
- [ ] The old site is unchanged in an incognito window (`https://org.osu.edu/osuscioly/`)

**Next:** Phase 5, the inner pages. Every page it builds now exists.
