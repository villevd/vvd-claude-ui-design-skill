# Add Autobots UI patterns to the design skill
- **Status:** done

- **Agent:** claude (Haiku 5.5)
- **Asked at:** 2026-12-10 06:37 (UTC, from the project thread)
- **Finished at:** pending

## Asked
Study the UI practices of the Autobots app (repo AldeRoberge/autobots) and add the ones the design skill lacks to `skills/vvd-claude-ui-design-skill/SKILL.md`, matching its tone and structure, without duplicating what is already there. Reading taken: "Claude Ui skull" means this repo, `villevd/vvd-claude-ui-design-skill`.

## Plan
- [x] Read the skill and the Autobots UI (`ui/lib/dialog.js`, `ui/lib/progress.js`, `ui/views/ideas.js`, `ui/views/projects/switches.js`, `ui/views/projects/bulk.js`, `ui/lib/i18n.js`, `ui/shell/tabbar.js`, `ui/views/settings.js`, `ui/lib/context-menu.js`)
- [x] Add sections: undo instead of confirmation, dialogs, progress that tells the truth, bulk operations, notices, phone More sheet, attributed text, estimates marked, translation keys, color themes as token sets, mono text, copy submenu
- [x] Bump plugin version 1.6.0 to 1.7.0 in `.claude-plugin/plugin.json`
- [x] Changelog line (EN and FR)
- [x] `node scripts/check.mjs` passes
- [x] Commit, push `claude/project-thread-z960j3`, open draft PR to `main`
- [x] Mark ready, assign AldeRoberge, request review, merge when checks pass

## Decisions
- Patterns taken only where Autobots has working code: each one names the file it comes from in the reasoning, not in the skill text (the skill stays product-neutral).
- No new file: all additions go in SKILL.md, which is already the single reference.
- Wording of the skill's examples uses neutral product names (alpha, Auto-merge), not Autobots names.

## Files touched
- `skills/vvd-claude-ui-design-skill/SKILL.md`
- `.claude-plugin/plugin.json`
- `CHANGELOG.md`
- `handoffs/2026-12-10-0637-claude-autobots-ui-patterns.md`

## Changelog line
Added to the top of `CHANGELOG.md` under 2026-12-10 (EN and FR).

## Retro
- **Duration:** pending
- **Verified how:** `node scripts/check.mjs` (plugin JSON and front matter); grep for em dashes (none in SKILL.md). Skill text was not rendered; no UI was changed.
- **Wasted time on:** nothing yet.
- **Faster next time:** n/a
- **Perfect?** pending
- **Follow-up:** none yet.
