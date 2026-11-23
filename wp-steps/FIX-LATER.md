# Fix later (Phase 7b: polish pass)

Small things to fix in what's already built. This is its own phase, **7b**, done in one pass before launch, once there are real pages to compare with the prototype. Add to it as we go. Nothing here blocks the next phase.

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
| New - Body Text | ⚠ | On desktop, **Font Weight** is missing (so it falls back to Divi's Medium 500, which is why it looked heavy) and **Line Height** is missing. Both were set on phone only. Set **Regular (400)** and **1.6em** in Desktop view. (Since Nov 17, `02-base.css` makes Regular the default on our pages anyway, so the weight is a tidy-up, not a visible fix.) |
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
2. **Gaps between modules are about twice the prototype's.** Divi 5 puts a **30px** gap between every module in a column (its "module gutter", from its own stylesheet), on top of the headings' own bottom margin. Fix: one rule in `02-base.css` that sets that gap for our pages, so headings and paragraphs space themselves like the prototype. I'll write it once we can compare a real page (Phase 4). **Nov 18:** on Home, "Column: Vertical Gap 0" plus the margins in the tables already gives the prototype's spacing wherever it was set on desktop (the one miss is H2 below). A site-wide rule isn't needed; the phase files just keep the Vertical Gap step.
3. **The first sampler section** still has Divi's sample text ("Your content goes here…"). Replace it with the Body Text content from phase-2.md Step 4f, so the sampler shows the real look.

4. **Header badge may be a little large** (Nov 17). Compare it with the prototype at the same browser zoom (Ctrl+0 in both tabs). If it's still bigger, right-click the logo → **Inspect** and send me a screenshot of the highlighted element's size, and I'll adjust the CSS.

5. **Move CSS into Divi wherever Divi can do it** (Nov 17). Go through each `wp-css/` file and, for every rule that a Divi setting or preset could do instead (e.g. menu text colors, the dropdown's look), try the setting. If it works on the real page, including hover and the current-page color, delete the CSS rule. Goal: CSS only holds looks Divi has no setting for.

6. **Phone menu vs the prototype** (Nov 17). Decide in Phase 5, once the real subpages are in the menu:
   - **Collapsible sub-items:** the site is now on Divi 5.19, which has them (5.16+). Look for the setting in the Menu module (likely Content → Elements or Design → Mobile Menu) and turn it on. The phone-menu CSS may then need a small adjustment.
   - **"Home" item:** add a Home menu item that CSS hides on desktop. Put it first, so the logo still sits between About and Get Involved.
   - **"Register for the 2027 Invitational" button and "Questions? email" line** at the bottom of the menu: add them as menu items styled by CSS, or leave them out (the bar's Register button covers it). The Register one can't switch off by date, so it would need editing by hand after the deadline.

7. **Do new columns default to Block on Divi 5.19?** (Nov 18). The Home hero's column was on **Block**, and we don't know whether that's the new default or was changed by accident. Check once: add a throwaway row, look at its column's **Layout Style**, then delete the row. If the default is Block, every phase file gets a "set the column to Flex" line. Until then, the Quick reference in Phases 3–4 says to check it. The page-source check in Phase 4 Step 11 will also show it (columns marked `et_block_column` instead of `et_flex_column`). Nov 18 partial source: all 16 columns so far are Flex, but the hero's was switched by hand, so the default is still unknown. **Answered by the final source (Nov 18):** the Hero section and its "Hero - text" row are still Block. They were the starter items Divi created with the page, and everything added with + is Flex. So it's only a new page's first section, row and column (see "Fix in the phase files" below).

8. ~~**Hero button arrow sits too high**~~ Fixed Nov 18 in `04-home.css`: Divi's `.et_pb_button::after { top: 50%; transform: translateY(-50%) }` is meant for an absolutely placed icon, and our arrow is inline, so the transform just lifted it 8px. The arrow rule now says `transform: none`.

9. **Home Impact stats** (Nov 18). The grid works. Still to match the prototype:
   - the gap between each number and its label (about 60px; the prototype has 12px);
   - the labels look heavier than Regular (check the New - Stat preset's Title Text weight in Desktop view);
   - "OUR IMPACT" has no letter spacing (the New - Eyebrow item in the preset audit above).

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
| H9 | Preset **New - Row** (already in the audit table above) | Phone width is `92% - 32px`, so phones have **32px side margins instead of 16px**. Every text block is 31px narrower, and headings wrap an extra line (the hero title is 3 lines instead of 2). | Width `100% - 48px` desktop, `100% - 32px` phone. |
| H10 | Preset **New - Eyebrow** (already in the audit table) | No letter spacing on WHO WE ARE / OUR IMPACT / START HERE / GALLERY. | Letter Spacing `0.14em`. |

### CSS (me)
| # | File | What's wrong | Fix (tested on the saved source) |
|---|---|---|---|
| C1 | `04-home.css` | **Hero:** 86px between the paragraph and the buttons (prototype 34px), so the title sits 25px too high. Divi gives every row `margin: auto`, and inside our vertically centered hero that spreads the two rows apart. | `.so-hero > .et_pb_row { margin-block: 0 }`. Tested: title and buttons land within 7px of the prototype. |
| C2 | `04-home.css` | **Phone:** the button pairs (hero and card) aren't full width. Divi 5 caps buttons at `max-width: max-content`. | Add `max-width: none` to the phone rule. |
| C3 | `04-home.css` | **Impact:** 32px between each number and its label (prototype 12px). The Number Counter module has its own 20px gap, plus the 12px margin. | `.so-stats .et_pb_number_counter { row-gap: 0 }`. |
| C4 | `02-base.css` | Single buttons ("More about us") are 26px narrower than the prototype, with the arrow in the padding. | Item 1 above. |

### Content (decide when reviewing)
- Card date reads "Saturday, **January** 23, 2027"; the prototype says "Saturday, **Jan** 23, 2027" (it fits better on phones).
- Card division reads "Division C (**High** school)"; the prototype says "(high school)".
- The prototype's gray "IMAGE - …" and "Placeholder number" tags aren't on the WP page. Those were prototype-only notes. The real placeholders are tracked in OPEN-QUESTIONS.md (the "100+ volunteers" stat, team counts, photos), and the counters have `PLACEHOLDER` in their Admin Label.
- The footer columns only list Overview and Join the Club until Phase 5 creates the subpages. Expected.
- **Hero lead (decided Nov 19):** the alumni point lives only on About → Who We Are. On the Home hero, in Layers open Page › Hero › Hero - text › Column › **Text** (the one under Heading) and delete ", many of us Science Olympiad alumni," so it reads "We're OSU students who write the tests, run the events, and host the annual Ohio State Invitational for high school teams." The prototype is already changed; phase-4.md gets the new wording when we update it.
- **"Join the club" column (decided Nov 21: no committees, and the alumni point stays on About):** in Layers open Page › Start here › Start - columns › **Column** (the 2nd one).
  - The **Text** under the Heading: replace it with `Run an event, help plan the tournament, and support Science Olympiad in Ohio. Experience helps, but isn't required.`
  - The last **Text** (the link): open its **Text** tab and change only the words between `>` and `</a>` from `Committees &amp; membership` to `Roles &amp; how to join`.
  - The prototype is already changed; phase-4.md gets the new wording when we update it.

### Fix in the phase files (when we update them)
- **Starter items are Block:** a new page's first section, row and column come out as Divi's **Block** layout; everything added later with **+** is Flex (answers item 7). Every phase that builds a new page gets a "switch the first section, row and column to Flex" step.
- **Section gap:** any section with more than one row that should touch (like the card) needs "Section → Vertical Gap 0". Phase 5's page heroes, subnav bars and CTA bands need checking for this.
- **Min Height on phone:** always type the unit (`0px`, not `0`).
- **Links in Text modules:** always the HTML line in the Text tab, never Module Link URL. Already fixed in Phase 4; Phases 5, 5b, 6 and 7 need the same wording.
- Phase 4's own steps for H1–H8 get corrected, so a rebuild comes out right the first time.

## Done already (Nov 16–17)
- **The Custom CSS box was deleting parts of our CSS** (anything between a `<` and the next `>`, and every backslash). That's what broke the phone header. All CSS files are now written without those characters, and `tools/css-safe.py` checks it.
- Header fixes: no gap between the two bars, the announcement link on one line, the tabs centered, and dropdown items full width.
- All names in the steps now use a plain hyphen (`New - Body Text`), matching what you typed in Divi.
- Every new page will be password-protected instead of Private (Phases 3, 4, 5, 5b, 6 and 8 updated).
- phase-2.md's card table now matches Divi 5.13.1's Blurb (nested icon groups, the two alignment settings).
