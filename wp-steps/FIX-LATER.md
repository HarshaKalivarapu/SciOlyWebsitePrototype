# Fix later (Phase 7b: polish pass)

Small things to fix in what's already built, so it matches the final prototype. This is its own phase, **7b**, done in one pass before launch, once there are real pages to compare with the prototype. Add to it as we go. Nothing here blocks the next phase.

**Order for the pass:** first the preset fixes below (in Desktop view), then re-run the preset audit, then the CSS fixes, then the phone check, page by page.

## How to check every preset at once
You don't need to open each preset. The page source of the test page lists every preset's real values, for desktop, tablet and phone separately.
1. View the test page (not the builder) → **Ctrl+U** → **Ctrl+A**, **Ctrl+C**.
2. Paste it into a new file in VS Code, saved as `wp-notes/<anything>.html`.
3. Tell me, and I run `python tools/preset-audit.py wp-notes/<file>.html`. It prints each preset's values per device, and I compare them against the phase files.

**Keep one of each preset on the test page.** It stays our "preset sampler", so this check keeps working.

**Why some settings only reached the phone:** Divi saves desktop, tablet and phone values separately. When the device icon at the top of the builder is on **phone**, every change goes into the phone value only. **Desktop values apply to every device unless tablet/phone override them.** So always set presets in **Desktop** view first, then switch to phone only for the values that the steps say differ ("Phone: 18px").

## Preset audit (Nov 16, from `wp-notes/phase2-sampler-source.html`)
| Preset | Result | To fix (in **Desktop** view) |
|---|---|---|
| New - Section | ✅ | |
| New - Row | ⚠ width | Width is `92% - 48px`. It should be `100% - 48px`, and on phone `100% - 32px`. Divi wraps whatever you type in `calc()` itself, so type just `100% - 48px` (no "calc"). **Max Width 1200px:** set it on desktop only. Phone inherits it, as the source shows (one rule, no phone override), and on a phone 100% is narrower anyway. |
| New - H1 | ✅ | |
| New - Lead | ✅ | |
| New - Body Text | ⚠ | On desktop, **Font Weight** is missing (so it falls back to Divi's Medium 500, which is why it looked heavy) and **Line Height** is missing. Both were set on phone only. Set **Regular (400)** and **1.6em** in Desktop view. (`02-base.css` makes Regular the default on our pages anyway, so the weight is a tidy-up, not a visible fix.) |
| New - Eyebrow | ⚠ | **Letter Spacing** is missing. Set `0.14em` (or `1.8px`). |
| New - H2 | ⚠ | On desktop, **Text Color** (New - Ink) and **Line Height** (1.15em) are missing; both are on phone only. Set them in Desktop view. |
| New - H3 | ✅ | |
| New - Button Red / Outline / On Dark | ✅ colors, hover, the 75% border | See "Button arrow" below. |
| New - FAQ | ⚠ | **Max Width** is `880%`; it should be `880px`. "Closed Title Text" has no Heading Level: that's fine. Divi always makes toggle titles a small heading, and the font settings already look right. |
| New - Section Surface | ✅ | |
| New - Card | ✅ (icon disc 48px, left-aligned) | |
| New - Section Dark | ✅ | |

## Other fixes
1. **Button arrow touches the right edge.** Divi places the arrow *outside* the text flow, so the 22px right padding has to hold it, and our hover nudge moves it 4px further. Fix: a few lines in `02-base.css` that put the arrow back in line with the text, with an 8px gap. I'll write it in the CSS pass.
2. **The first sampler section** still has Divi's sample text ("Your content goes here…"). Replace it with the Body Text content from phase-2.md Step 4f, so the sampler shows the real look.
3. **Header badge may be a little large.** Compare it with the prototype at the same browser zoom (Ctrl+0 in both tabs). If it's still bigger, right-click the logo → **Inspect** and send me a screenshot of the highlighted element's size, and I'll adjust the CSS.
4. **Move CSS into Divi wherever Divi can do it.** Go through each `wp-css/` file and, for every rule that a Divi setting or preset could do instead (e.g. menu text colors, the dropdown's look), try the setting. If it works on the real page, including hover and the current-page color, delete the CSS rule. Goal: CSS only holds looks Divi has no setting for.
5. **Home Impact stats.** The grid works. Still to match the prototype:
   - the gap between each number and its label (about 60px; the prototype has 12px; C3 below);
   - the labels look heavier than Regular (H5 below);
   - "OUR IMPACT" has no letter spacing (H10 below).
6. **Phone menu vs. the prototype.** The prototype's phone menu lists **Home** first, then the four tabs, each with its pages folded under a ▾ button. The menu panel has no Register button and no "Questions?" line: the bar's **Register** button stays in view while the menu is open, and Contact is a menu item. So nothing is added at the bottom of the menu.
   - **Collapsible sub-items:** Divi 5.19 has them (5.16+). **Where:** Theme Builder → our card → **Custom Header** → ✏ → the **Main menu** module. Look for the setting (likely **Content → Elements** or **Design → Mobile Menu**) and turn it on. 🛑 If you can't find it, 📸 the module's list of groups and stop. The phone-menu CSS may then need a small adjustment (me).
   - **"Home" item:** **Where:** Appearance → Menus → **Main menu (new)**. Add the **Home** page (under New site) from the Pages box, drag it to the **top** of the menu (first tab, no sub items), Navigation Label `Home`, then **Save Menu**. It must be first, so the logo still sits between About and Get Involved.
   - **Its CSS class:** `03-header-footer.css` hides the item with the class `so-menu-home` in the desktop and tablet bar, so only the phone menu shows it. **Where:** Appearance → Menus → **Main menu (new)**. At the top right of the screen, click **Screen Options** and tick **CSS Classes**. Open the **Home** item (the ▾ on its right) → **CSS Classes (optional)**: `so-menu-home` → **Save Menu**.
   - **Check:** on a computer the header still shows four tabs with the logo between About and Get Involved, and on a phone (DevTools, 390px) the menu starts with Home. If either looks wrong: 📸🛑
7. **Footer "Contact form" link.** In the prototype it jumps straight to the form (`contact.html#form`; the form section has the id `form`). A page item in a WordPress menu can't carry `#form`, so until launch it opens the top of Contact. That's fine for now: page items follow the page when it moves. The fix is made after launch, in [Phase 8, C12](phase-8.md#c12-fix-the-new-links-20-min).

## Home page vs. the prototype (Nov 18, from `wp-notes/phase4-home-source.html`)
How this was checked: the saved source and `prototype/index.html` were rendered side by side at 1440px and 390px, and every block was measured. The page width, the section heights, the card overlap, the gallery and most of the type already match within a few px. Everything below is a real difference. Each item says **who fixes it**:
- **You:** a Divi setting, done in the builder with the **monitor (Desktop)** icon selected unless it says Phone.
- **Me:** a CSS change; you re-paste that file afterwards.

### Divi settings (you)
| # | Where | What's wrong | Fix |
|---|---|---|---|
| H1 | Home › **Hero** section, Design → Sizing → **Min Height**, **Phone** value | The phone value was saved as `min(0)`, which browsers reject, so phones get the desktop 720px. The phone hero is 144px taller than the prototype's (576px). | Phone value: `0px` (with "px"). |
| H2 | Home › **Card - intro** › Column, Design → Layout → **Vertical Gap** | Still 30px on desktop (the 0 is phone-only). Pushes the title and the paragraph down about 30px each. | `0px` in **Desktop** view. |
| H3 | Preset **New - Kicker** → Design → Text | **Line Height** is `0.12em` (the letter spacing went into the wrong box), so the kicker is 2px tall. Letter spacing is empty, so "COACHES & TEAMS" etc. look tighter than the prototype. | Line Height `1em`, Letter Spacing `0.12em`. (The card's "FEATURED EVENT" keeps its own `0.16em`.) |
| H4 | Preset **New - Fact Label** → Design → Text | **Line Height** `0.1em` (1px tall). The facts row is 19px shorter than the prototype (81 vs 100px; on phones 186 vs 244px). | Line Height `1em`. Letter spacing `1.3px` is right. |
| H5 | Preset **New - Stat** → Design → **Title Text** | Weight is Divi's heading 600; prototype 400. | Font Weight **Regular (400)**. |
| H6 | Preset **New - Stat** → Number Text → **Text Size**, **Phone** value | Saved as `44px,5vw,60pxpx` (broken; it works by luck). | Phone value `44px`. |
| H7 | Home › Start here › the heading row → Advanced → Attributes | The class is typed **`so-section-header`**; it should be **`so-section-head`**. That's why the heading block there is 1200px wide (prototype 680px), the paragraph wraps differently, and the spacing under it is off. | Change it to `so-section-head`. |
| H8 | Theme Builder › New site template › **Footer** section, Design → Layout → **Vertical Gap** | Divi's 60px gap between the footer's top part and its bottom line. The footer is 36px taller than the prototype. | `0px`. |
| H9 | Preset **New - Row** (also in the audit table above) | Phone width is `92% - 32px`, so phones have **32px side margins instead of 16px**. Every text block is 31px narrower, and headings wrap an extra line (the hero title is 3 lines instead of 2). | Width `100% - 48px` desktop, `100% - 32px` phone. |
| H10 | Preset **New - Eyebrow** (also in the audit table) | No letter spacing on WHO WE ARE / OUR IMPACT / START HERE / GALLERY. | Letter Spacing `0.14em`. |

### CSS (me)
| # | File | What's wrong | Fix (tested on the saved source) |
|---|---|---|---|
| C1 | `04-home.css` | **Hero:** 86px between the paragraph and the buttons (prototype 34px), so the title sits 25px too high. Divi gives every row `margin: auto`, and inside our vertically centered hero that spreads the two rows apart. | `.so-hero > .et_pb_row { margin-block: 0 }`. Tested: title and buttons land within 7px of the prototype. |
| C2 | `04-home.css` | **Phone:** the button pairs (hero and card) aren't full width. Divi 5 caps buttons at `max-width: max-content`. | Add `max-width: none` to the phone rule. |
| C3 | `04-home.css` | **Impact:** 32px between each number and its label (prototype 12px). The Number Counter module has its own 20px gap, plus the 12px margin. | `.so-stats .et_pb_number_counter { row-gap: 0 }`. |
| C4 | `02-base.css` | Single buttons ("More about us") are 26px narrower than the prototype, with the arrow in the padding. | Item 1 above. |

### Content (you)
Do these in the builder on **Home**. The card is a Component: **Save** Home → select the **Invitational card** section → **Edit Component**, make the change, save the Component, then go back to Home.
- **Hero lead.** In Layers open Page › Hero › Hero - text › Column › **Text** (the one under the Heading) and delete ", many of us Science Olympiad alumni," so it reads `We're OSU students who write the tests, run the events, and host the annual Ohio State Invitational for high school teams.`
- **Card date.** The prototype says `Saturday, Jan 23, 2027` (it fits better on phones). In the card, Layers → **Card - facts** → column 1 → the value Text module (under `Date`). Remove the **New - Invitational Date** chip, type `Saturday, ` (with the space), then insert **New - Invitational Date Short** with the Dynamic Content icon, right after the space. 🛑 The first time you put a variable after typed words, 📸 the module and check the real page shows `Saturday, Jan 23, 2027`.
- **Card division.** The value under `Division` reads "Division C (**High** school)". Retype it as `Division C (high school)`.
- **Start here and the footer email:** not here. They're [Phase 8, steps A0 and A0b](phase-8.md#part-a-pre-launch-checklist-the-days-before).
- **Prototype-only notes.** The prototype's gray "IMAGE - …" and "Placeholder number" tags aren't on the WP page, and don't need to be. The real placeholders are tracked in OPEN-QUESTIONS.md (the "100+ volunteers" stat, team counts, photos), and the counters have `PLACEHOLDER` in their Admin Label.

### Build rules from Home (the later phase files follow them)
- **Starter items are Block:** a new page's first section, row and column come out as Divi's **Block** layout; everything added later with **+** is Flex. Every phase that builds a new page switches them to Flex.
- **Section gap:** any section with more than one row that should touch (like the card) needs "Section → Vertical Gap 0".
- **Column gap:** "Column → Vertical Gap 0" plus the margins in the tables gives the prototype's spacing between modules. No site-wide gap rule is needed.
- **Min Height on phone:** always type the unit (`0px`, not `0`).
- **Links in Text modules:** always the HTML line in the Text tab, never Module Link URL.
- **No "<" and no backslash in Custom CSS,** not even in a comment: the Custom CSS box deletes everything from a `<` to the next `>`, and every backslash. `tools/css-safe.py` checks the `wp-css/` files.
- Phase 4's own tables still show the values as first typed. H1–H8 above are the corrections, so a rebuild of Home uses both.
