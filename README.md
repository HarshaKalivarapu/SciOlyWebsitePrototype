# Science Olympiad at Ohio State — website redesign

Prototype for the redesign of https://org.osu.edu/osuscioly/ (WordPress + Divi 5).
Pages are designed here first, then rebuilt in Divi page by page.

## Open the prototype

Double-click `prototype/index.html`. No install or server needed.

## Where things live

| File | What it controls |
|---|---|
| `prototype/assets/site.js` | Site facts (invitational date, registration link, email, Instagram), the tabs and their subtabs, the shared header and footer |
| `prototype/assets/styles.css` | All styling. Colors and fonts are tokens at the top (`:root`). In WordPress this goes in Appearance → Custom CSS |
| `prototype/*.html` | Page content: `index` (Home), `invitational`, `about`, `get-involved`, `contact` |
| `prototype/assets/img/` | Images (current ones are campus stand-ins for real event photos) |
| `AUTOMATIONS.md` | Things the site should do on its own (announcement bar by date, past updates, etc.). Ideas only for now |

The buttons on the prototype (Design options and Compare options at the bottom left, Undecided at the bottom right) are for trying versions side by side. They are not part of the real site.
