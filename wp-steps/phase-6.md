# Phase 6: No announcements (nothing to build)

The new site has **no announcements**. Only coaches need tournament updates, and they get them by email from the club. So the site has:
- no posts, no categories and no Blog module
- no **Announcements** page and no **Past updates** page (neither is in the [page tree](README.md#the-page-tree-were-building))
- no posts CSS in `wp-css/`
- no "past updates" automation ([AUTOMATIONS.md](../AUTOMATIONS.md))

**Time:** 0 minutes. Go straight to [Phase 7](phase-7.md).

---

## What this means for the settings
| Setting | What to do |
|---|---|
| **Settings → Discussion** | Leave it as it is. WordPress creates new **pages** with comments closed, and Phase 8 (A1) checks that no new page shows a comment box. |
| **Theme Builder → our card → Use On → All Posts** | Leave it unticked (Phase 8, C3). |
| **Posts → Categories** and **Settings → Writing** | Leave them as they are. |
| The old site's Updates page | It stays in the old-site archive (Phase 8), and `/updates/` redirects to the Invitational Overview (Phase 8, C7). |

## If the club ever wants announcements
An earlier plan (season categories, a Blog module on an Announcements page, one row per past season on Past updates) is in the git history: `git show ef17870:wp-steps/phase-6.md`, with its CSS in `git show ef17870:wp-css/06-posts.css`. The prototype pages `invitational-announcements.html` and `invitational-past-updates.html` show that design, but they aren't built. Bringing it back would also mean adding the two pages to the page tree and the Invitational menus, and ticking **All Posts** in the Theme Builder.

## Checkpoint 6
- [ ] Nothing to check. **Posts → All Posts** is still empty (0 posts), as it was in Phase 0.

**Next:** Phase 7, automations.
