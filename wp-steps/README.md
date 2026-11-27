# Step-by-step instructions for building the new site

One file per phase, with every click written out. The overview, rules and reasons are in [../WORDPRESS-PLAN.md](../WORDPRESS-PLAN.md).

| Phase | File | Status |
|---|---|---|
| 0. Look around and test | [phase-0.md](phase-0.md) | ✅ done |
| 1. Set up the new site's space | [phase-1.md](phase-1.md) | ✅ done |
| 2. Colors, fonts, button styles | [phase-2.md](phase-2.md) | ✅ done (fixes collected in [FIX-LATER.md](FIX-LATER.md)) |
| 3. Header and footer (starts by creating the 5 top-level pages) | [phase-3.md](phase-3.md) | ✅ done (the footer's email link comes out in Phase 8, A0b) |
| 4. Home page | [phase-4.md](phase-4.md) | ✅ done Nov 18 (differences from the final prototype: [FIX-LATER.md](FIX-LATER.md) and Phase 8, A0) |
| 4b. Subpages, menus and deadline variables (do before Phase 5) | [phase-4b.md](phase-4b.md) | ready: written from the final prototype |
| 5. Inner pages: shared system + Invitational pages | [phase-5.md](phase-5.md) | ready: written from the final prototype |
| 5b. Inner pages: About, Get Involved, Contact | [phase-5b.md](phase-5b.md) | ready: written from the final prototype |
| 6. Announcements | [phase-6.md](phase-6.md) | nothing to build (no announcements; coaches get updates by email) |
| 7. Automations | [phase-7.md](phase-7.md) | ready: written from the final prototype |
| 7b. Polish pass: match the prototype exactly | [FIX-LATER.md](FIX-LATER.md) | a running list; done before launch |
| 8. Launch | [phase-8.md](phase-8.md) | ready: written from the final prototype |
| 9. Handoff guide | [phase-9.md](phase-9.md) | ready: written from the final prototype |

**The site runs Divi 5.19.0** (updated from 5.13.1 around Nov 17, 2026; Phases 0–3 were written for 5.13.1). Confirmed while building Home: "Global" Library items are **Components** (edit one with **Edit Component**); variables can sit inside sentences (5.18+); phone submenus can collapse (5.16+); a new page's starter section, row and column are **Block** (switch them to Flex where the layout needs it), while everything added with **+** is Flex.

All names (variables, presets, classes, menus, Library items) are in [CONVENTIONS.md](CONVENTIONS.md). The CSS to paste is in [../wp-css/](../wp-css/).

**The steps were written ahead of time.** Every step we couldn't confirm on your Divi version is marked 🛑 or "If your screen differs: 📸🛑". Stop there and send a screenshot, and I'll adjust the step before you go on. Expect a few per phase, most of them in Phases 5, 5b and 7.

### Every new page is password-protected
WordPress's menu editor and Parent dropdown only list *published* pages, and a password-protected page counts as published. So every new page gets the New site password instead of being Private:
- menus use real page items, which follow the pages when they move at launch;
- officers can review everything with the password.

Before launch, only page *titles* can show up anywhere (e.g. "Protected: Event Day" in the site's search). At launch, Phase 8 removes the passwords one page at a time. The test page stays Private.

## How to use a phase file
- Every step starts with **Where:**, meaning the exact admin screen or page you should be on.
- 📸 means "send me a screenshot of this".
- 🛑 means "stop and wait for my reply before going on".
- If what you see doesn't match the instructions, stop and screenshot it. Don't guess.

## Where things are

| Name in the steps | What it is | How to get there |
|---|---|---|
| **Admin** | The WordPress dashboard with the black menu on the left | `https://org.osu.edu/osuscioly/wp-admin/` |
| **Pages list** | Every page and its status | Admin → **Pages → All Pages** |
| **Quick Edit** | Change a page's title, address (slug), parent, password or status without opening the builder | Pages list → hover the page's name → **Quick Edit** link under it |
| **The test page** | `Test - new site (delete later)`, our practice page. Private. | Pages list → hover it → **Edit With Divi** (or **View**) |
| **"New site"** | The password-protected parent page for every new page (created in Phase 1) | Pages list |
| **Theme Builder** | Where the site-wide header/footer templates live | Admin → **Divi → Theme Builder** |
| **The "New site" template** | Our Theme Builder template, used only on "New site" and its children (created in Phase 1) | Theme Builder → its card |
| **Menus** | The navigation menus | Admin → **Appearance → Menus** |
| **Custom CSS** | Site-wide CSS | Admin → **Appearance → Custom CSS** |
| **Variable Manager** | Divi's site-wide colors, fonts, text and links | In the builder: the **stacked-cylinder icon** in the far-left icon bar |
| **Incognito window** | Shows the site the way a visitor sees it (logged out) | Chrome/Edge: **Ctrl+Shift+N** |

## The page tree we're building
Everything new lives under **New site** until launch. At launch, each top-level page moves out from under it, keeping its children.

The top-level pages are made in [Phase 3](phase-3.md), the subpages in [Phase 4b](phase-4b.md). Page title, then the menu label where it differs, then the slug. Listed in menu order.

```
New site                  (published, password-protected; address /new/)
├── Home                  home
├── Invitational          invitational   (menu: Overview)
│   ├── Payment Details   treasurers
│   ├── Events & Rules    events
│   ├── Event Day         event-day
│   ├── Past Tests & Results   past-tests
│   └── Invitational FAQ  faq            (menu: FAQ)
├── About                 about          (menu: Who We Are)
│   ├── Our Impact        impact         (menu: Impact)
│   └── Our Team          team
├── Get Involved          get-involved   (menu: Join the Club)
│   ├── Volunteer         volunteer
│   ├── Sponsor Us        sponsor
│   └── Get Involved FAQ  faq            (menu: FAQ)
├── Contact               contact
└── Test - new site (delete later)
```
**Status:** every page here is published with **the same password as New site**. Only the test page is **Private**. 15 pages, plus the test page.

**Not part of the site:** Announcements and Past updates (coaches get updates by email) and What We Do (Our Impact covers it). Their prototype files are kept for reference only. If one of these pages exists on the real site, Phase 4b sets it to Draft.

## Making a new page (used in Phase 3, Step 1 and Phase 4b, Step 2)
**Pages → Add Page** opens the classic editor: an "Add title" box, a blue **Use The Divi Builder** button, and **Publish**, **Page Attributes** and **Divi Page Settings** boxes on the right.
1. Type the title.
2. **Page Attributes → Parent:** choose its parent from the page tree above (e.g. **Invitational** for Event Day).
3. **Divi Page Settings → Page Layout:** **No Sidebar**.
4. **Publish → Visibility: Edit** → **Password protected** → the New site password → **OK** → **Publish**.
5. Check the **Permalink** line against the slug in the page tree; if it differs, **Edit** → type the slug → **OK** → **Update**.

The order matters: set the password **before** publishing. That way the page is never public, not even for a second.

## Getting around the Divi 5 builder

| What | Where |
|---|---|
| **Outlines while you hover** | Blue = section, green = row, gray/dark = module (Text, Button, …). |
| **Add a module** | In an **empty row**, click the dark **+** in its middle. In a row that **already has modules**, hover a module: a small round **+** appears at its bottom edge. Click it to add the new module right after. |
| **The module list** | It opens as a window with a **search box** at the top. Type the module's name, e.g. `Code`, and click its tile. |
| **Settings panel** | It opens on the right whenever you add or click a module. Tabs: **Content** (text, links), **Design** (fonts, colors, spacing), **Advanced** (classes, CSS, conditions). Each tab holds **groups**. Click a group's name (▸) to open it. The top of the panel shows what you selected (e.g. "Menu", "Section"); check it before changing anything. |
| **Select the right thing** | Clicking on text often selects the wrong level. Instead, hover until the outline appears and click the **⚙** in its small toolbar. Or use **Layers** (2nd icon in the far-left bar) and click the item by name. |
| **Close the panel** | The **X** at its top right. Changes apply as you type, so there's no OK button. |
| **Module toolbar** | Hover a module to get a small dark toolbar on its top left: ⚙ settings, ⧉ duplicate, 🗑 delete, ⋮ more. |
| **Add a CSS class** | Settings panel → **Advanced** → **Attributes** → **+ Add Attribute**. Attribute Name `class`, Target Element **Module**, Attribute Value e.g. `so-card`. Close with X. |
| **Desktop vs phone values** | Divi keeps separate desktop, tablet and phone values. While the device icon in the top bar is on **phone**, every change goes into the phone value only. **Always set things in Desktop view first**; desktop values apply everywhere unless overridden. Switch to tablet/phone only for values the steps list as "Phone: …". |
| **Undo** | Ctrl+Z. |
| **Save** | The dark **Save** button at the top right. Click the word "Save", not the small ▾ arrow next to it. |
| **Leave the builder** | **Exit** at the top right. If it asks about unsaved changes, choose to save. |
| **Check the real result** | After Exit, look at the page itself, not the builder. Some things (scripts, embeds) only show or break on the real page. |
