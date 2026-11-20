# Phase 1: Set up the new site's space

**What you'll end with:**
- a password-protected **New site** parent page, with the test page moved under it
- an empty **Main menu (new)**
- a **"New site" Theme Builder template** with a placeholder header and footer, used only on our pages

After this phase, every page we build automatically gets the new header and footer, and the old site still looks exactly the same.

**Time:** about 30–40 minutes. **Before you start:** finish the two cleanups from Phase 0 (add `</iframe>`; remove the CSS test block). See the end of [phase-0.md](phase-0.md).

New to the builder? Read "Where things are" and "Getting around the Divi 5 builder" in [README.md](README.md) first.

---

## Step 1: back up (5 min)
Nothing changes on the site. These files let us undo anything later. They go in `wp-notes/` (git-ignored), in a new subfolder `wp-notes/backups/`.

**1a. All content**
1. **Where:** Admin → **Tools → Export**.
2. Choose **All content** (it's usually already selected).
3. Click **Download Export File**. An `.xml` file downloads.
4. Move it from Downloads into `wp-notes/backups/`.

**1b. Theme Builder templates**
1. **Where:** Admin → **Divi → Theme Builder**.
2. At the top right of the white "Divi Theme Builder" box is a row of small icons: **+**, a power symbol, a trash can, a clock, and **⇅ (two arrows)**. Click **⇅**. That's Portability.
3. A window opens. Choose the **Export** tab.
4. Name the export `theme-builder-before-new-site`. Leave any options as they are (all templates).
5. Click the **Export** button. A `.json` file downloads.
6. Move it into `wp-notes/backups/`.
7. Close the window with the X. Nothing on this screen has changed: the top-left button still says "All Changes Saved".

📸 A screenshot of the `wp-notes/backups/` folder showing both files.

---

## Step 2: create the "New site" parent page (5 min)

You'll do all of this on the **Add Page** screen: the classic editor, with the big "Add title" box, the blue **Use The Divi Builder** button and the **Publish** box on the right. **Don't click "Use The Divi Builder"** for this page. It stays empty on purpose; visitors only ever see its password box.

**2a. Title and address**
1. **Where:** Admin → **Pages → Add Page**.
2. Click in **Add title** and type `New site`.
3. Click anywhere below the title (e.g. in the empty text area). A line appears under the title: **Permalink: https://org.osu.edu/osuscioly/new-site/ [Edit]**. It can take a second.
4. Click that **Edit** button. Replace `new-site` with `new` and click **OK**.
   - If no Permalink line appears, skip this. We'll set the address in 2d.

**2b. Sidebar setting** (right column, **Divi Page Settings** box)
1. **Page Layout:** change **Right Sidebar** to **No Sidebar** (or **Fullwidth**, if that's the option). This only affects this page.
2. Leave **Hide Nav Before Scroll** on Default.

**2c. Password and publish** (right column, **Publish** box)
1. Next to **Visibility: Public**, click **Edit**.
2. Choose **Password protected**. A password box appears.
3. Enter a password to share with the officers. Not your personal password, and don't write it in this project. Send it to the officers in your group chat.
4. Click **OK**. The line now reads **Visibility: Password protected**.
5. **Page Attributes** box (below): leave **Parent** on **(no parent)** and **Template** on **Default template**.
6. Click the blue **Publish** button.
7. The page reloads with "Page published". At the top, check that the title is `New site` and that the Permalink ends in `/new/`.

**2d. Double-check in the Pages list**
1. **Where:** **Pages → All Pages**.
2. The list shows **New site — Password protected**.
3. If the address isn't `/new/` (you skipped step 2a.4): hover **New site** → **Quick Edit** → **Slug:** `new` → **Update**.

**2e. Check it as a visitor**
1. Open an **incognito window** (Ctrl+Shift+N) and go to `https://org.osu.edu/osuscioly/new/`.
2. You should see a page asking for a password, and nothing else of ours.
3. Also open `https://org.osu.edu/osuscioly/` in the same window. The old home page should be unchanged, with no "New site" in the menu.

📸 The password screen, and the Pages list row for New site.

---

## Step 3: move the test page under New site (2 min)
1. **Where:** **Pages → All Pages** → hover **Test - new site (delete later)** → **Quick Edit**.
2. **Parent:** choose **New site**.
3. Check that **Private** is still ticked (next to the Password field). Leave the password field empty.
4. Click **Update**.
5. The list now shows the test page indented under New site ("— Test - new site…"), still marked **Private**.
6. Hover it → **View**. The address is now `…/osuscioly/new/test-new-site-delete-later/` (or similar). The page looks the same as before.

📸 The Pages list showing New site with the test page under it.

---

## Step 4: create "Main menu (new)" (3 min)
This menu is empty for now. Its items get added as pages are built. The old menu, "Home", must not change.

1. **Where:** Admin → **Appearance → Menus**.
2. Near the top: "Select a menu to edit: [Home ▾] … or **create a new menu**." Click **create a new menu**.
3. **Menu Name:** `Main menu (new)`.
4. Under **Menu Settings** (bottom), leave **everything unticked**: Auto add pages, Primary Menu, Secondary Menu, Footer Menu. Ticking a location would replace the old site's menu.
5. Click **Create Menu**.
6. Add one placeholder item so the menu isn't empty:
   - In the left column, open **Custom Links**.
   - **URL:** `#`. **Link Text:** `Placeholder`.
   - Click **Add to Menu**.
7. Before saving, check that the **Menu Name** box says **Main menu (new)**, not "Home". Then click **Save Menu**.
8. Check the old menu is untouched: in "Select a menu to edit", choose **Home** and click **Select**. It still has Home, Seminars, Resources, Updates and Science Olympiad W-9, with **Primary Menu** ticked. Don't save anything here.

📸 "Main menu (new)" with its placeholder item and settings.

---

## Step 5: create the "New site" Theme Builder template (5 min)
This is the riskiest screen in WordPress for us, because one wrong click here can change old pages. Go slowly and stop at the 🛑.

**Never click on these:** the old cards (About Us, Outreach, Membership, Sponsors, Newsletter, Homepage, Default Website Template), any **👁 eye** icon, or any 🗑 trash icon.

1. **Where:** Admin → **Divi → Theme Builder**.
2. Click the empty card **+ Add New Template**, then **Build New Template**.
3. The **Template Settings** window opens on the **Use On** tab. In the **Pages** section:
   - Click the **›** arrow next to **Specific Pages**. A list of pages opens. Tick **New site**. Go back (the arrow or "back" at the top of that list).
   - Click the **›** arrow next to **Children of Specific Pages**. Tick **New site**. Go back.
   - Leave everything else unticked. In particular, **don't** tick "All Pages" or "Homepage".
4. Click **Create Template** (bottom).
5. A new card appears at the end of the list.

📸🛑 **Screenshot the new card and stop.** Don't click anything on the card and don't save yet. The card will show three slots (header, body, footer). What they say decides the next click. If a slot says **"Global Header"** or **"Global Footer"**, clicking it would edit the old site's shared footer, so I'll give you the exact clicks for your screen.

If you have to leave before I reply: click **Save Changes** (top left) so the template isn't lost. That's safe at this point, because the template only applies to New site and the test page.

---

## Step 6: placeholder header and footer
**What Step 5 showed:** the new card came with **Global Header, Global Body and Global Footer**, all green, meaning switched on. They are old shared layouts the old site already has. The Outreach and About Us cards also use the Global Footer. If we left them, our pages would get the old site's header and footer, and **editing them (✏) would change the old site**. So first we disconnect them from **our card only**. The global layouts themselves stay, untouched.

**Which card is ours:** the one whose bottom reads **Specific Pages: New site / Children of Specific Pages: New site**. Everything in this step happens on that card only.

**6.0 Disconnect the three global slots (our card only)**
1. On **our** card, on the **Global Header** slot, click the **🗑 trash** icon (the small can between the name and the ⋮). Don't click the ✏ pencil or the name.
2. **If a confirmation box appears, read it before clicking anything:**
   - If it says something like "remove from this template", confirm.
   - If it mentions **deleting the global header**, **all templates**, or **everywhere**: click **Cancel** and send me a screenshot. 🛑
3. The slot should now read **Add Custom Header** (gray, with a +).
4. **Check that the old site's cards didn't change:** Outreach, About Us, Membership, Sponsors and Newsletter still show their **Global Footer** in green. The Default Website Template still shows its pale "Global Header / Global Body / Global Footer".
   - If anything else on the screen changed, **don't save**. Reload the page (F5), choose **Leave**, and send me a screenshot. 🛑 Reloading throws away everything since the last save.
5. If all is well, do the same for **Global Body** (it becomes "Add Custom Body"), then **Global Footer** ("Add Custom Footer"). Repeat the check in 4 after each.
6. Leave the body slot as **Add Custom Body**. An empty body slot means "show the page's own content", which is what we want.
7. 📸 Our card with the three empty slots, plus the cards next to it.

**6a. Header**
1. On the new card's header slot, click **Add Custom Header** → **Build Custom Header**.
2. The slot now says **Custom Header**. Click its **✏ pencil**. The builder opens on an empty header layout. This is not a page; it's the header that will appear on every new page.
3. Add a **Text** module (dark **+** in the empty row → search `Text`). Content: `NEW HEADER (placeholder)`.
4. Select the **section** (hover until the **blue** outline appears → click its ⚙). The panel's top should say **Section**.
5. **Advanced** → **Attributes** → **+ Add Attribute**: Name `class`, Target Element **Module**, Value `so-header`. Close with X.
   - This class is the "fence": our site-wide CSS only switches on for pages that contain it.
6. **Save**, then **Exit**. You return to the Theme Builder.

**6b. Footer**
1. Same as 6a, using the footer slot: **Add Custom Footer** → **Build Custom Footer** → ✏.
2. Text module: `NEW FOOTER (placeholder)`.
3. Section attribute: `class` = `so-footer`.
4. **Save**, then **Exit**.

**6c. Name and save the template**
1. If the card has a name you can click (e.g. "Template" or "Specific Pages: New site"), click it and rename it `New site`. If it isn't clickable, skip this.
2. Click **Save Changes** (top left). It turns into "All Changes Saved".

📸 The full Theme Builder screen after saving.

---

## Step 7: check everything (5 min)
1. **The test page** (logged in): Pages list → test page → **View**.
   - The top now shows **NEW HEADER (placeholder)** instead of the old header with the W-9 menu.
   - The bottom shows **NEW FOOTER (placeholder)** instead of the old dark footer.
   - The test modules are in between.

   📸
2. **The old site** (incognito, Ctrl+Shift+N). Open each and confirm it looks exactly as before, with the old header and footer:
   - `https://org.osu.edu/osuscioly/`
   - `https://org.osu.edu/osuscioly/outreach/`
   - `https://org.osu.edu/osuscioly/membership/`
   - `https://org.osu.edu/osuscioly/updates/`

   📸 Any one of them.
3. If an old page **did** change: Theme Builder → on our **New site** card only, click the **👁 eye** icons to switch its header and footer off, then **Save Changes**. That turns our template off, and the old pages go back to normal. Then send me a screenshot.

---

## Checkpoint 1
- [ ] Backups saved in `wp-notes/backups/`
- [ ] New site is password-protected at `/new/`
- [ ] The test page is a Private child of New site
- [ ] Main menu (new) exists, with no display location
- [ ] The "New site" template shows the placeholder header/footer on the test page only
- [ ] The old site looks the same in an incognito window

**Next:** Phase 2, colors, fonts and button styles (Divi variables and presets) on the test page.
