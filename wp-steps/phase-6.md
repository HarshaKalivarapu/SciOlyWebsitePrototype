# Phase 6: Announcements

**What you'll end with:**
- Comments switched off for new posts
- Season categories (**2027 season**, **2025 season**) and topic categories (Schedule, Parking, Rules, Registration, Results)
- Posts using our **New site** template (our header and footer)
- A **Blog module** on **Announcements** that lists only "2027 season" posts, newest first, styled like the prototype, with a friendly empty state when there are no posts
- One block per past season on **Past updates**, with the real 2025 update moved over from the old Updates page
- `wp-css/06-posts.css` pasted into Custom CSS

**Time:** about 1½ hours. **Before you start:** Phases 1–5 are done. The **Announcements** and **Past updates** pages exist (password-protected) and each has an empty, clearly marked spot where the post list goes.

New to the builder? See "Getting around the Divi 5 builder" in [README.md](README.md).

---

## How we preview posts before launch (read this first)

Posts must stay hidden from visitors until launch, but you need to see them in the list while you build. There are three options:

| Option | Shows in our Blog module for you? | Visitors see it? | Verdict |
|---|---|---|---|
| **Draft** | **No.** The Blog module only lists posts that are out (Published, or Private for people allowed to read them). | No | You couldn't check the list at all. |
| **Published**, in a category nobody links to | Yes | **Yes.** Published posts appear in the site's RSS feed (`/osuscioly/feed/`), in the old site's search (the 🔍 in the old header), in category pages (`/category/…/`) and to anyone who guesses the address. | Not safe. |
| **Private** ✅ | **Yes, very likely.** WordPress lets logged-in Administrators and Editors see Private posts in lists, and Divi's Blog module has historically included them for those users. Step 6 tests this. | **No.** Private posts are left out of the feed, of search and of category pages for logged-out visitors, and their address shows "not found". | **We use this.** |

So every post written before launch is saved as **Private**. While you're logged in, its title shows with a **"Private: "** prefix (WordPress adds that). The prefix disappears when the post is published at launch (Phase 8). Publishing keeps each post's date.

**If Step 6 shows that the Blog module ignores Private posts:** 📸🛑 stop and tell me. The fallback is to keep posts as Drafts and check the design with one temporary published post for a few minutes.

---

## Step 1: comments off for new posts (2 min)
Old pages already have comments closed (checked in the Tools → Export backup), so this changes nothing on the old site.

1. **Where:** Admin → **Settings → Discussion**.
2. 📸 Screenshot the page before changing anything, so it can be undone.
3. Under **Default post settings**, untick:
   - **Allow link notifications from other blogs (pingbacks and trackbacks) on new posts**
   - **Allow people to submit comments on new posts**
4. Leave everything else as it is. Click **Save Changes** at the bottom.

**Why not the "Disable Comments Completely" plugin?** It also works, but it acts on the whole site at once. The old pages have no comments anyway, so it wouldn't break anything, but the Discussion setting does the job without switching on a plugin. If an officer ever sees a comment box on a post, open that post, find the **Discussion** box (turn it on in **Screen Options** at the top right if it's hidden) and untick **Allow comments**.

**If something goes wrong:** tick the two boxes again and click **Save Changes**.

---

## Step 2: categories (5 min)
**Why categories for topics, not tags:** the Blog module can show a post's **categories** under its date, but it has no setting to show **tags**. So the topic label (the red "SCHEDULE" chip in the prototype) is a category too. Our CSS hides the season category from the chip line, because its slug ends in `-season`.

1. **Where:** Admin → **Posts → Categories**.
2. For each row below, fill in the **Add New Category** form on the left: **Name**, **Slug**, leave **Parent Category** on **None**, leave **Description** empty. Then click **Add New Category**.

| Name | Slug | What it's for |
|---|---|---|
| `2027 season` | `2027-season` | This season. Announcements lists only this one. |
| `2025 season` | `2025-season` | The one real old update (Step 11). |
| `Schedule` | `schedule` | Topic chip |
| `Parking` | `parking` | Topic chip |
| `Rules` | `rules` | Topic chip |
| `Registration` | `registration` | Topic chip |
| `Results` | `results` | Topic chip |

3. **The rule for every future season category:** name `YYYY season`, slug `YYYY-season`. The CSS relies on the slug ending in `-season`.
4. Leave **Uncategorized** alone. WordPress won't let it be deleted anyway.

The topic list comes from the prototype's empty state. It's still an open question for the officers (OPEN-QUESTIONS → Announcements: "Which topic tags should posts use?"). Adding or renaming a topic later is just another category.

📸 The categories list.

---

## Step 3: default category (1 min, recommended)
If an officer forgets to tick a category, WordPress files the post under the default one. Making the current season the default means a forgotten post still shows up in the right list instead of vanishing. This setting only affects posts, and the old site has none.

1. **Where:** Admin → **Settings → Writing**.
2. **Default Post Category:** choose **2027 season**.
3. Leave everything else. Click **Save Changes**.

This goes on the yearly checklist (Phase 9).

---

## Step 4: posts get our template (5 min) 🛑
A single post page (what "Read more" opens) uses the Theme Builder too. Right now our **New site** template only covers pages, so a post would show the **old** header and footer. We add **All Posts** to our template's **Use On**.

**Why "All Posts" is safe:** the site has **0 posts** (checked in Phase 0), so every post that will ever exist is one of ours. Old pages aren't posts, so they're not affected.

**Never click on** the old cards, any 👁 eye or any 🗑 trash icon.

1. **Where:** Admin → **Divi → Theme Builder**.
2. Find **our** card. Its bottom reads **Specific Pages: New site / Children of Specific Pages: New site**.
3. Open its assignment settings. Hover the card: there should be a **⚙ gear** at the card's top or bottom (it may be labeled **Manage Template Assignments**). If you only see ⋮ menus on the slots, click the ⋮ next to **Custom Header**: its menu may contain **Manage Template Assignments**.
   - **If your screen differs: 📸🛑.**
4. The **Template Settings** window opens on **Use On**. Scroll to the **Posts** section and tick **All Posts**. Leave everything already ticked (New site, Children of New site) ticked.
5. Don't touch the **Exclude From** tab.
6. Click **Save** (or **Update Template**) at the bottom of the window.
7. If a warning says another template already uses "All Posts": click **Cancel** and 📸🛑.
8. The card's bottom now also lists **All Posts**. Click **Save Changes** (top left). It turns into **All Changes Saved**.
9. 📸 Our card, plus the cards on either side of it.

**If something goes wrong:** open the same window, untick **All Posts**, save, then **Save Changes**.

---

## Step 5: write a test post (the recipe for every post) (10 min)
This is the full recipe. Phase 9 copies it into the officers' guide.

**Where:** Admin → **Posts → Add New Post**. It opens the classic editor, like Add Page.

**Don't click "Use The Divi Builder"** on posts. Posts are plain text in the normal editor, so any officer can write one.

1. **Title:** `Test post – delete before launch`
2. **Body:** the big box. Use the **Visual** tab. Paste:
   > The final event schedule is posted, along with each team's homeroom. A few rooms changed since the draft, so please check yours before you leave on Saturday.
   >
   > This is a test post. It gets deleted before launch.
3. **Excerpt** (the short text shown in the list). If you don't see an **Excerpt** box under the body: click **Screen Options** (top right), tick **Excerpt** and **Discussion**, and close Screen Options. Then in **Excerpt** type:
   `The final event schedule is posted, along with each team's homeroom. Please check yours before Saturday.`
   - An excerpt is optional. Without one, the list shows the first ~270 characters of the body.
4. **Categories** box (right): tick **2027 season** and **Schedule**. Exactly one season and one topic per post.
5. **Tags** box: leave empty. We don't use tags.
6. **Featured image:** none. The list doesn't show images.
7. **Discussion** box (below the body): check that **Allow comments** and **Allow trackbacks and pingbacks** are **unticked**.
8. **Divi Post Settings** box: leave it as it is. Our CSS hides the sidebar on posts (Step 9).
9. **Publish** box:
   - **Visibility: Public → Edit** → choose **Private** → **OK**.
   - The blue button now says **Update** (or **Publish**). Click it. The status reads **Privately Published**.
   - **The date:** "Published on: [today]" is the date shown in the list. To show a different date (e.g. for an old update), click **Edit** next to the date, set the month, day, year and time, click **OK**, then **Update**.
10. 📸 The whole edit screen after saving.

**After launch,** posts are published normally: same recipe, but skip the Private part and click **Publish**.

---

## Step 6: the Blog module on Announcements (20 min) 🛑
**Where:** Pages list → hover **Announcements** (under Invitational) → **Edit With Divi**.

The Blog module, its empty-state message and (if Phase 5 built it) the "Older posts…" note must all be **in the same column**: the CSS uses that to decide when to show the empty state.

**6a. Add the module**
1. Find the marked empty spot for the post list (in the wide left column, under the "Latest updates" heading). If the placeholder is a Text module saying something like "POST LIST GOES HERE", hover it and click the round **+** at its bottom edge.
2. Search `Blog` and click the **Blog** tile (not "Post Slider", not "Fullwidth…").
3. Delete the placeholder Text module: hover it → 🗑. Only that placeholder.

**6b. Content tab** (the setting names below come from Divi 5's docs. Some may sit in the **Content** group, others in **Elements**. Open both.)

| Setting | Value |
|---|---|
| **Post Type** (if shown) | **Posts** |
| **Post Count** | `20` |
| **Include Categories** | tick **2027 season** only |
| **Date Format** | `M j, Y` (shows "Jan 19, 2027") |
| **Show Content** | **Show Excerpt** |
| **Use Post Excerpts** (if shown) | **On** |
| **Excerpt Length** | `270` |
| **Show Featured Image** | **Off** |
| **Show Read More Button** | **On** |
| **Show Author** | **Off** |
| **Show Date** | **On** |
| **Show Categories** | **On** |
| **Show Comments Count** | **Off** |
| **Show Pagination** | **Off** |
| **Offset** | empty / `0` |

The order is always newest first. The Blog module has no sort setting, and newest-first is its built-in order.

**6c. Layout: one post per line.** On the **Design** tab, open **Layout**.
- If you see a choice **Fullwidth / Grid**: choose **Fullwidth**.
- Divi 5's docs also show **Block / Flex / Grid** layout styles in that group. If that's what you see and there's no Fullwidth/Grid choice anywhere (check **Content → Elements** too): 📸🛑. Don't guess; the CSS needs the one-post-per-line layout.

**6d. Text styles (a preset, so both pages share them)**
**Make the preset** (top bar on **Desktop** first):
1. Select the module (hover → ⚙). The panel's top must say its type.
2. Preset selector at the top of the panel → **Add New Preset**. Never click the ★ or the ⚙ next to "Default".
3. **Content → Preset Settings → Preset name:** `New - Post List`.
4. Set everything in the table below. A value like "(Phone: 18px)": hover the setting's name → responsive icon → type it in the **Phone** row.
5. **Save Preset**. Then fill in the module's content (text, links).

In it, on the **Design** tab:

| Group | Setting | Desktop | Phone |
|---|---|---|---|
| **Title Text** | Heading Level | **H2** | |
| | Font | **New - Heading Font** (variable) | |
| | Font Weight | **Semi Bold (600)** | |
| | Font Size | `23px` | `20px` |
| | Line Height | `1.25em` | |
| | Text Color | **New - Ink** | |
| **Body Text** | Font | **New - Body Font** | |
| | Font Size | `17px` | |
| | Line Height | `1.6em` | |
| | Text Color | **New - Muted** | |
| **Read More Text** | Font Weight | **Semi Bold (600)** | |
| | Font Size | `17px` | |
| | Text Color | **New - Red** | |
| **Spacing** | Margin | all `0` | |

Leave **Meta Text** alone: the date and topic chip are styled by CSS. The meta line holds hidden separators (" | ", ", ") that only CSS can remove.

**6e. The class**
**Advanced → Attributes → + Add Attribute:** Attribute Name `class`, Target Element **Module**, Attribute Value `so-posts`. Close with X.

📸🛑 **Screenshot the module in the builder** (it should list your test post with "Private: Test post – delete before launch"), plus the Content tab with its groups open. Then **Save**.

**If the list is empty in the builder,** save, **Exit**, and look at the real page while logged in. If the test post isn't there either, the Blog module is skipping Private posts: 📸🛑 (see "How we preview posts" above).

---

## Step 7: the empty state (10 min)
A Text module that only shows when the season has no posts yet. By default Divi prints a gray "No Results Found" in an empty Blog module. Our CSS hides that, and the whole empty Blog module, and shows this message instead.

**Where:** still on Announcements in the builder.

1. Hover the Blog module → round **+** at its bottom edge → **Text**.
2. **Admin Label** (Content → **Meta** group, or the label at the top of the panel): `Empty state (shows only when no posts)`.
3. **Content → Text:** switch the editor to its **Text** / HTML tab (if there's no such tab: 📸🛑). Paste:
   ```html
   <h3>No announcements yet for the 2027 season</h3>
   <p>Updates for registered teams will appear here as the tournament gets closer: the schedule, rooms, parking and any changes. Registered teams will also receive updates by email.</p>
   <h4>What we post here</h4>
   <ul>
   <li><span class="so-tag">Schedule</span><span>Final schedule, homerooms and build-event time slots</span></li>
   <li><span class="so-tag">Parking</span><span>Bus and car parking, drop-off and unloading</span></li>
   <li><span class="so-tag">Rules</span><span>Clarifications for how an event will run</span></li>
   <li><span class="so-tag">Results</span><span>Results, score sheets and tests after the tournament</span></li>
   </ul>
   ```
   - "Registered teams will also receive updates by email" is still unconfirmed (OPEN-QUESTIONS → Announcements). Delete that sentence if the club doesn't email updates.
   - The year is typed, not a variable: our Divi version can't mix a variable into the middle of a sentence (that arrived in a later Divi 5 version). It's on the yearly checklist.
4. **Design** tab (plain Divi settings):
   - **Background:** color **New - Surface**
   - **Spacing → Padding:** top `40px`, right `40px`, bottom `36px`, left `40px`. Phone: `30px` / `22px` / `28px` / `22px`.
   - **Border:** top width `2px`, color **New - Ink**. Other sides `0`.
   - **Heading Text → H3:** New - Heading Font, Semi Bold, `23px` (phone `20px`), color New - Ink.
5. **Advanced → Attributes:** `class` = `so-an-empty`.
6. **Save.**

In the builder you may see both the list and the empty state. That's fine; the real page shows only one of them. Once the CSS is in (Step 9), this module may disappear from the builder canvas while posts exist. To edit it then, use **Layers** (2nd icon in the far-left bar) and click **Empty state (shows only when no posts)**.

---

## Step 8: check the real markup (3 min) 📸🛑
The CSS is written for the markup Divi's Blog module has always used. Divi 5 may differ slightly, so we check before pasting.

1. **Exit** the builder. You're on the real Announcements page (logged in).
2. Press **Ctrl+U**, then **Ctrl+F** and search `so-posts`.
3. Select from that line down to the end of the first `</article>`, copy it, and save it in VS Code as `wp-notes/announcements-blog-markup.html`.
4. Tell me it's saved. 🛑 I check it against `06-posts.css` and adjust the CSS if needed **before** you paste it.

---

## Step 9: paste the CSS (5 min)
1. **Where:** Admin → **Appearance → Custom CSS**.
2. Find the block between `/* ===== NEW SITE CSS (so-) START …` and `/* ===== NEW SITE CSS (so-) END ===== */`.
3. Click at the start of the **END** marker line, press **Enter** once to make an empty line above it, and click on that empty line. `06-posts.css` goes **last**, after `05-pages-about-involved.css` and directly before the END marker.
4. In VS Code, open `wp-css/06-posts.css`, press **Ctrl+A**, **Ctrl+C**, and paste (**Ctrl+V**) into the empty line.
5. Click **Save CSS**. Ignore red ✗ marks.
6. Reload the Announcements page.

📸 The Announcements page on desktop, and on a phone (or Chrome DevTools phone view, Ctrl+Shift+M). Compare it with `prototype/invitational-announcements.html` (Page options → "Posts this season" = 1).

**To update it later:** select everything from the line `/* === 06-posts.css` down to the line just before the END marker, delete it, and paste the new file in the same spot.

---

## Step 10: what visitors can and can't see (5 min)
Results go in the table. 📸 each check.

| # | Check | How | Expected |
|---|---|---|---|
| 1 | You see the test post | Logged in, open Announcements | Listed, titled "Private: Test post – delete before launch", date, SCHEDULE chip, excerpt, "Read more →" |
| 2 | The single post | Click its title | Our header and footer; no sidebar; no comment box |
| 3 | The RSS feed | Incognito: `https://org.osu.edu/osuscioly/feed/` | The test post is **not** there |
| 4 | Search | Incognito: `https://org.osu.edu/osuscioly/?s=test+post` | The test post is **not** there |
| 5 | The post's own address | Copy its address from check 2 and open it in incognito | "Not found" / no content |
| 6 | Category page | Incognito: `https://org.osu.edu/osuscioly/category/2027-season/` | No posts |
| 7 | Old site | Incognito: `https://org.osu.edu/osuscioly/` and `/updates/` | Unchanged |

**Empty-state check:** Posts → All Posts → hover the test post → **Quick Edit** → untick **2027 season**, tick **2025 season** → **Update**. Reload Announcements: the empty state should show and the list disappear. 📸 Then put it back (tick 2027 season, untick 2025 season).

---

## Step 11: Past updates (25 min)
One **row** per earlier season. Each row has a label column (¼) and a Blog module (¾) filtered to that season's category. Only seasons that have posts get a row. So for now that's **2025** only: the old site has one real update, and the 2026 and 2024 posts in the prototype are placeholders.

**Is moving old updates over worth it?** Yes, but only this one. It's the only real announcement the old site has, and it's a good example for future officers. We leave out the past president's name and phone number (OPEN-QUESTIONS → Urgent).

**11a. The 2025 post** (the Step 5 recipe)
1. **Posts → Add New Post.**
2. **Title:** `Update #1: schedule, homerooms, parking and awards`
3. **Body** (Visual tab), paste:
   > **Schedule.** The full 2025 schedule has been updated.
   >
   > **Team numbers.** Check the spreadsheet we emailed for changes, and use your team number when you self-schedule build events. Self-scheduling closes Wednesday, January 22 at 11:59 PM EST.
   >
   > **Homerooms.** Some rooms were changed or swapped. Please check yours before tournament day.
   >
   > **Materials Science** runs as a dry lab this year. Please let your students know.
   >
   > **Impound** opens at 7:30 AM in the RPAC lower gym.
   >
   > **Parking.** School buses and equipment vans park free in the St. John Arena south lot. Other vehicles pay $10.25 for the day.
   >
   > **Food.** Bring your own or buy it nearby, including on-campus options such as Curl Market and Union Market.
   >
   > **Supervision.** Ohio State does not take custodial responsibility for minors. Teachers, parents, guardians and chaperones remain responsible for their students.
   >
   > **Awards** are held in person in McPherson 1000 and on Zoom.
4. **Excerpt:** `The 2025 schedule was updated, build-event self-scheduling closed January 22, Materials Science ran as a dry lab, and awards were held in McPherson 1000 and on Zoom.`
5. **Categories:** **2025 season** and **Schedule**. Untick **2027 season** if it got ticked by default (Step 3).
6. **Date:** the old page shows no date. Set **Jan 20, 2025, 12:00**. Past updates only shows the month ("Jan 2025"), so the exact day doesn't matter.
7. **Visibility: Private**, then **Update**.

**11b. The season row**
**Where:** Pages list → **Past updates** → **Edit With Divi**. Find the marked spot for the season blocks.
1. Add a new **row** there with two columns, **¼ + ¾** (in the row layout picker: the narrow + wide layout). If the marked spot is inside an existing row, add the new row below that row instead (hover the row → round **+** under it), then delete the placeholder module.
2. **Row settings** (hover until the green outline → ⚙):
   - **Advanced → Attributes:** two attributes:
     - `class` = `so-an-season`
     - `id` = `season-2025` (the jump links at the top of the page point to `#season-2025`)
   - **Design → Spacing → Padding:** top `56px`, bottom `56px` (tablet and phone: `48px`).
   - **Design → Border:** top width `2px`, color **New - Ink**, other sides `0`. This is the first season row. Every later row (older seasons below it) gets **1px** in **New - Line** instead.
   - **Admin Label:** `Season 2025`.
3. **Left column (¼):**
   - A **Text** module with preset **New - Eyebrow**: `Season`
   - A **Heading** module with preset **New - H2**: `2025`. Design → **Title Text** (or **Heading Text**): Font Size `52px` (tablet `40px`), Line Height `1em`. Spacing → Margin bottom `10px`.
   - A **Text** module with preset **New - Body Text**: `Ohio State Invitational, January 2025`. Design → Text: size `15px`, color **New - Muted**.
4. **Right column (¾):** a **Blog** module:
   - Choose preset **New - Post List**.
   - Same Content settings as Step 6b, except: **Post Count** `50`, **Include Categories** = **2025 season** only, **Date Format** `M Y` (shows "Jan 2025").
   - **Design → Title Text:** Heading Level **H3**, Font Size `21px` (phone `19px`). These override the preset for this module only.
   - **Advanced → Attributes:** `class` = `so-posts`.
5. **Save this row to the Library** for next year: hover the row → ⋮ (or the toolbar's save icon) → **Save to Library**. Name `New - Past season row`. **Not** global: each season's row has its own category.
6. **Jump links:** if Phase 5 built the "2026 season / 2025 season / 2024 season" pills at the top, make them match the rows that exist: for now keep **2025 season** (`#season-2025`) and delete the other two links.
7. **Save**, **Exit**, and look at the real page. 📸 desktop and phone.

The CSS hides a season row whose Blog module comes back empty (e.g. if a category was emptied by mistake), so the page never shows a bare "2025" with nothing under it.

---

## Step 12: clean up (2 min)
1. **Posts → All Posts:** keep the **Test post** for now (Phase 7 and Phase 8 use the Announcements page). The pre-launch checklist in Phase 8 trashes it.
2. Keep the 2025 post Private. It's published at launch with everything else.

---

## Each new season (goes into the yearly checklist, Phase 9)
1. **Posts → Categories:** add `2028 season` (slug `2028-season`).
2. **Settings → Writing → Default Post Category:** **2028 season**.
3. **Announcements** page → Blog module → **Include Categories:** untick **2027 season**, tick **2028 season**. Change the empty state's heading year. That one switch moves every 2027 post off the page.
4. **Past updates** page: Divi Library → insert **New - Past season row** **above** the 2025 row (newest season first). In it: row `id` → `season-2027`; Admin Label `Season 2027`; heading `2027`; line `Ohio State Invitational, January 2027`; Blog module **Include Categories** → **2027 season** only. Give the new top row the **2px New - Ink** top border and change the row below it to **1px New - Line**. Add a `2027 season` jump link (`#season-2027`).

---

## If something goes wrong
- **The list shows old posts or nothing:** check the Blog module's **Include Categories** and each post's **Categories** box.
- **A post shows the old header:** Step 4 wasn't saved. Theme Builder → our card → check **All Posts** is listed.
- **The page looks broken after pasting CSS:** Appearance → Custom CSS → delete everything from `/* === 06-posts.css` to just above the END marker → **Save CSS**. The page goes back to Divi's own look.
- **A post is visible to visitors before launch:** Posts → All Posts → hover it → **Quick Edit** → Status **Private** → **Update**.

---

## Checkpoint 6
- [ ] New posts have comments and pingbacks off
- [ ] Categories: 2027 season, 2025 season, Schedule, Parking, Rules, Registration, Results
- [ ] Our template lists **All Posts**; a single post shows our header/footer and no sidebar
- [ ] Announcements lists the Private test post (logged in), newest first, with date + chip + excerpt + Read more
- [ ] Empty state shows when the season has no posts, and "No Results Found" never shows
- [ ] Past updates shows the 2025 row with the moved update
- [ ] Feed, search, category page and the post address show nothing to logged-out visitors
- [ ] The old site is unchanged in incognito

**Next:** Phase 7, automations (date conditions, variables, copyright year).
