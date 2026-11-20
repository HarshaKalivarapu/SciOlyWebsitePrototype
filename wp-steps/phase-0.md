# Phase 0: Look around and test ✅ done

**0a. Look only** (changes nothing). Screenshots of:
1. **Pages → All Pages**: the full list, with the Status column.
2. **Appearance → Menus**: including the "Menu Settings" box at the bottom (auto-add pages, display location).
3. **Plugins**: the full list.
4. **Divi → Theme Builder**.
5. **Divi → Theme Options**, General and Integration tabs.
6. **Users → All Users**: your row, showing your role.
7. **Settings → Reading**.
8. **The Divi version**: Dashboard → Updates, or the version shown in Divi → Theme Options. The latest Divi is 5.19, so CampusPress may have updated it.

## What 0a showed (Nov 14, 2026)

| Area | Finding | What it means for us |
|---|---|---|
| Divi version | **5.13.1** (read from the live site's file versions). | No collapsible phone submenus (they need 5.16+). Our phone menu will show subtabs expanded unless CampusPress updates Divi. |
| Your role | **Administrator** of this site. | As expected; network-level things (new sites, new plugins) belong to CampusPress. |
| Pages | 10 pages. 9 old ones, plus **"Redesign – Home Page"** (your draft from Aug 2026). **"Science Olympiad W-9" is a published page.** | We leave all of them alone. Your old draft stays as is. You can delete it later if it has nothing worth keeping. |
| Menus | One menu, **"Home"**, on the Primary Menu location: Home, Seminars, Resources, Updates, Science Olympiad W-9. **Auto-add pages is off.** | New pages can't appear in the old menu by accident. |
| Theme Builder | **Default Website Template:** header, body and footer all switched off, so old pages use Divi's classic header from Theme Options. **"Homepage" template:** switched off entirely. **"Specific Pages: Outreach":** the only template that is clearly assigned. **About Us, Membership, Sponsors, Newsletter:** listed in red, which most likely means they aren't assigned to any existing page (checked in test 3). | Our new template sits beside these and is assigned only to our new pages. We never click the eye (on/off) icons on the old templates. |
| Theme Options | Logo set, fixed navigation bar on, Google Fonts on. The Facebook, X and Instagram links are `#`. Header code is enabled but empty. | All of this drives the old classic header only. We don't change it. |
| Reading | Static homepage "Home". No posts page. Search engines allowed. | At launch we only switch the homepage. |
| Caching | Public pages are cached: a second visit returns `X-Cache: HIT`. | Date-based conditions (announcement bar, "Registration closed") may update a little late for visitors. Phase 6 tests how late. |
| Plugins in use | Only **Advanced settings** and **Custom CSS** are on. | |
| Plugins available | Available but off, and useful later: **Safe Redirect Manager**, **Duplicate Posts & Pages**, **Public Post Preview**, **Formidable Forms**, **Divi Accessibility**, **Disable Comments Completely**. | Redirects for old links at launch; copying pages; preview links for officers who have no account; a native contact form (decide); accessibility fixes; turning off comments. Each one is switched on only when its phase needs it. |

**0b. Safe tests**: one private test page. Nothing a visitor can see changes. Send a screenshot whenever a step says 📸.

See [README.md](README.md) for getting around the Divi 5 builder.

## Step 1: the test page ✅ done
`Test - new site (delete later)` exists, is Private, and is open in the builder.

## Step 2: four test modules
You have the empty green row from Step 1.

**2a. Text module ✅ done** (`Test 1 – fence check`, with the attribute `class` = `so-fence-test`)

**2b. Code module**
1. Hover the Text module and click the round **+** at its bottom edge.
2. In the search box type `Code`, then click the **Code** tile.
3. The panel opens on the **Content** tab. Open the group with the code box (it may be called **Code** or **Text**). You'll see a dark box with line numbers.
4. Click inside the dark box. Delete anything already there (Ctrl+A, then Delete), then paste (Ctrl+V):
   ```html
   <p id="so-script-test">Test 2 – code module text.</p>
   <script>document.getElementById('so-script-test').textContent += ' SCRIPT RAN.';</script>
   <iframe src="https://www.google.com/maps?q=Baker+Systems+Engineering+Columbus&output=embed" width="320" height="200" title="Map test" style="border:0"></iframe>
   ```
5. Check that it's **exactly 3 lines** and that line 3 **ends with `</iframe>`**. Without that closing tag, everything after the Code module disappears from the live page.
6. Close the panel (X). The module may look empty or show no map inside the builder. That's normal; the builder doesn't run scripts.

**2c. Button module**
1. Hover the Code module, click the round **+** at its bottom edge, search `Button`, and click the **Button** tile.
2. **Content** tab → **Text** group → **Button Text**: `Test button`.
3. **Content** tab → **Link** group → **Button Link URL**: `https://org.osu.edu/osuscioly/`. Leave the other link options as they are.
4. Close the panel.

**2d. Menu module**
1. Hover the Button, click the round **+** at its bottom edge, search `Menu`, and click the **Menu** tile. Not "Fullwidth Menu", if both exist.
2. **Content** tab → **Menu** group → **Menu** dropdown: choose **Home**. This only displays the old menu; nothing about the menu changes.
3. Close the panel. A copy of the old site's menu now shows inside the row.

**2e. Save and check**
1. Click **Save** (top right). A short "saved" message appears.
2. In a **new browser tab**, open Pages → All Pages. The test page must still read **"— Private"**. If not: hover the page, click **Quick Edit**, set Status to **Private**, then click **Update**.
3. Back in the builder tab, click **Exit**. You now see the page as it looks live.
4. 📸 **Screenshot 1**: the whole page.
   - Does test 2 read "Test 2 – code module text. **SCRIPT RAN.**"?
   - Is there a small **map**?
5. Open the builder again: on the black bar at the top of the page, click **Enable Visual Builder** (or **Edit With Divi**).
6. Click the Code module.
7. 📸 **Screenshot 2**: its code box. Are the `<script>` and `<iframe>` lines still there?

## Step 3: look at settings in the builder (look only)
You're still in the builder on the test page.

1. **Menu module styles.** Click the Menu module and open the **Design** tab.
   - 📸 **Screenshot 3**: the list of group names.
   - Open the group that sounds like layout or style (e.g. **Layout**, **Menu**, or **Style**). Look for a dropdown with choices like *Left Aligned / Centered / Inline Centered Logo*. Open that dropdown. 📸 **Screenshot 4**.
   - Then on the **Content** tab, open the **Logo** group if there is one. 📸 **Screenshot 5**.
   - Don't change anything. If you changed something by accident, press Ctrl+Z.
2. **Font list.** Click the Text module → **Design** tab → open the **Text** group. Click the **Font** dropdown, type `IBM Plex` in its search box, and 📸 **Screenshot 6**. Then press Esc so no font gets chosen. If one got chosen anyway, press Ctrl+Z.
3. **Variable Manager.** The thin icon bar on the far left of the builder holds the builder's tools. Hover each icon to see its name; the Variable Manager is likely the **stacked-cylinder** icon, about 4th from the top. Click it, and 📸 **Screenshot 7**: the list. Don't add anything. Close it.
4. Click **Exit**. If it asks to save, save: you only looked, so nothing changed.

## Step 4: Theme Builder (look only, don't save)
1. In the WordPress admin menu on the left: **Divi → Theme Builder**.
2. Click the empty card **"+ Add New Template"**, then **Build New Template**. A window opens with two tabs, **Use On** and **Exclude From**.
3. On **Use On**, find the **Pages** section and expand it if it's collapsed. 📸 **Screenshot 8**. We're looking for "Children of Specific Pages".
4. Close that window with the **X** at its top right. **Don't** click "Create Template".
5. On the **About Us** card (the red name), click the **⋮** next to "Custom Header". If the menu has **Manage Template Assignments**, click it. 📸 **Screenshot 9**, then close with the X.
6. The top-left button should still say **"All Changes Saved"**. If it says **"Save Changes"**, don't click it: reload the page (F5) and choose **Leave** if the browser asks.

## Step 5: copy the old CSS (look only)
In VS Code, for each item: File → New Text File, paste, then File → Save As into the `wp-notes` folder with the name given.

1. WordPress admin → **Appearance → Custom CSS**. Click inside the code box, press **Ctrl+A** (selects only the box's text), then **Ctrl+C**. Save it as `wp-notes/old-custom-css.css`. Don't save anything in WordPress. 📸 **Screenshot 10**: the whole screen, including any options above or below the box.
2. **Divi → Theme Options → General** tab. Scroll to the bottom to the **Custom CSS** box. Click inside it, Ctrl+A, Ctrl+C, and save as `wp-notes/old-theme-options-css.css`. If the box is empty, tell me and skip the file. Don't click Save Changes.
3. The **Advanced settings** plugin: look under **Settings** in the admin menu for an "Advanced Settings" item. 📸 **Screenshot 11**: its page. Don't save.

## Step 6: CSS test (the only step that touches a site-wide setting; fenced, and easy to delete)
1. **Appearance → Custom CSS**. Click anywhere inside the code box, then press **Ctrl+End** to jump to the very end of the existing text.
2. Press **Enter** twice, then paste:
   ```css
   /* ===== New site (so-) TEST: delete after Phase 0 ===== */
   .so-fence-test { --so-t: #BA0C2F; outline: 4px dashed var(--so-t); outline-offset: 6px; translate: 0 0; }
   body:has(.so-fence-test) .so-fence-test::after { content: "CSS + :has() OK"; display: block; margin-top: 8px; font-weight: 700; color: var(--so-t); }
   ```
3. Click the page's save button (likely **Save Stylesheet** or **Update**).
4. Reload (F5) and scroll to the end of the box. 📸 **Screenshot 12**: are the 3 lines still exactly as pasted? Look especially at `:has(`, `var(` and `translate`.
5. Open the test page (Pages → All Pages → hover it → **View**). 📸 **Screenshot 13**. Test 1 should have a **red dashed outline** and the line **"CSS + :has() OK"** below it.
6. Open a **private/incognito window** (Ctrl+Shift+N in Chrome/Edge) and go to `https://org.osu.edu/osuscioly/`. It should look exactly as before. 📸 **Screenshot 14**.

**If anything looks wrong on the live site:** go back to Appearance → Custom CSS, delete the 3 pasted lines, and save. That fully undoes Step 6.

## Step 7: page source
1. View the test page (not the builder), logged in, as in Step 6.5.
2. Press **Ctrl+U**. A new tab opens with the page's code.
3. Click anywhere in it, press **Ctrl+A**, then **Ctrl+C**.
4. In VS Code: File → New Text File, paste, and Save As `wp-notes/test-page-source.html`.
5. Tell me it's saved and I'll read it from there. It shows Divi's real markup and exactly what got stripped.

**Leave everything in place** after 0b. The test page becomes our Phase 1 practice page. The CSS test block gets deleted once I've read the results.

## What 0b showed (Nov 14, 2026)
| Test | Result |
|---|---|
| Private page in Divi 5 | Works. It stays Private through saves. |
| Script + iframe in a Code module | **Both survive saving and run.** The map embed works without an API key. |
| ⚠ Broken embed | The iframe lost its closing `</iframe>`, and **everything after it vanished from the live page** (the button, the menu), though it still showed in the builder. Every embed must be complete, sits **last** in its own Code module, and gets checked on the live page, not just in the builder. |
| Adding a class | Advanced → Attributes → `class`. It merges into Divi's own classes: `et_pb_text … so-fence-test`. |
| Menu module | Styles: Left Aligned / Centered / **Inline Centered Logo** ✓. It has its own Logo setting ✓, plus Dropdown Menu, Icons and Logo design groups. |
| Fonts | **IBM Plex Sans and IBM Plex Serif** are in the list ✓. |
| Variable Manager | Colors, Fonts, Gradients, Images, **Links**, Numbers, **Text**. Text and Links variables give us "one place for season facts" (AUTOMATIONS.md #5). |
| Theme Builder | **"Children of Specific Pages" exists** ✓, so one assignment covers every new page under "New site". |
| Custom CSS | Saved exactly as pasted. Custom properties, `translate` and `:has()` work. It loads before Divi's module styles (see the CSS fence). |
| Live site | Unchanged (checked in a private window). |
| Already on the site | Google Analytics, in Settings → Advanced Settings → Header Tag. Leave it as is. |
| Divi markup | Recorded from `wp-notes/test-page-source.html`: Button = `div.et_pb_button_module_wrapper > a.et_pb_button`; Menu = `.et_pb_menu--style-…` → `nav.et-menu-nav > ul.et-menu`, with phone toggle `.et_mobile_nav_menu`. Built-in variables: `--gcid-primary-color` etc. and Open Sans. Ours will be separate. |

**Checkpoint 0:** we know what gets stripped, what the Theme Builder and Menu module offer, that our CSS survives saving, and that private building is safe.

## Cleanups before Phase 1
1. **Fix the embed.**
   - **Where:** the test page in the builder (Pages list → hover it → **Edit With Divi**).
   - Select the **Code** module (hover → ⚙). Click at the very end of line 3, after `style="border:0">`, and type `</iframe>`.
   - **Save**, then **Exit**. The **Test button** and the **menu** now show below the map on the real page. 📸
2. **Remove the CSS test.**
   - **Where:** Admin → **Appearance → Custom CSS**.
   - Select from the blank line after line 22's `}` down to the end: the comment line and the two `.so-fence-test` lines. Delete them. Line 22's `}` must stay.
   - Click **Save CSS**. On the test page, the red dashed box disappears. 📸
