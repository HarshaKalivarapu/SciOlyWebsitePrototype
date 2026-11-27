# Science Olympiad at Ohio State — website redesign

Prototype and build notes for the redesign of https://org.osu.edu/osuscioly/ (WordPress + Divi 5).
The pages are designed here first, as a static prototype, then rebuilt in Divi page by page.

## Open the prototype

Double-click `prototype/index.html`. No install or server needed.

## Where things live

| File | What it holds |
|---|---|
| `prototype/*.html` | Page content: `index` (Home), then one file per tab and subtab (`invitational*.html`, `about*.html`, `get-involved*.html`, `contact.html`). `about-what-we-do.html`, `invitational-announcements.html` and `invitational-past-updates.html` are kept for reference only; they aren't part of the site. |
| `prototype/assets/site.js` | Site facts (invitational date, registration link, Instagram), the tabs and their subtabs, the shared header, phone menu and footer |
| `prototype/assets/styles.css` | Shared styling. Colors and fonts are tokens at the top (`:root`). Each page's own CSS is in `prototype/assets/pages/` |
| `prototype/assets/img/` | Images (current ones are campus stand-ins for real event photos) |
| `WORDPRESS-PLAN.md` | The build plan: the rules, how the old site stays live, and the phases |
| `wp-steps/` | The click-by-click steps, one file per phase ([wp-steps/README.md](wp-steps/README.md) is the index) |
| `wp-css/` | The CSS pasted into WordPress (Appearance → Custom CSS), one file per part |
| `AUTOMATIONS.md` | What the site does on its own: the announcement bar and Register buttons by date, the countdown, the season variables, W-9 requests, the parking map |
| `OPEN-QUESTIONS.md` | Facts still to confirm with the officers |
| `tools/` | `css-safe.py` (checks that `wp-css/` has no characters the Custom CSS box deletes) and `preset-audit.py` (reads Divi preset values from a saved page source) |

The **? Undecided** button at the bottom right of the prototype lists the choices that are still open, on every page: the global ones first, then each page's own, with an ⓘ description and a link to the part of the site it changes. It is not part of the real site.
