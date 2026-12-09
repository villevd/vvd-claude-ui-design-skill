# Insights from sibling projects into the design skill
- **Agent:** claude (Sonnet 5.5)
- **Asked at:** 2026-12-09 11:01 (local)
- **Finished at:** 2026-12-09 11:30

## Asked
Study vvd-calendrier (the kiosk feed), vvd-ai-proxy, vvd-lexique, vvd-stitch, storage and management, and add new insight to the UI skill. Mid-task: every table must have icons, sorting, search and editable columns; no ALL CAPS in buttons, pills, headers. `vvd-kiosk` has no repo here: it is the consumer of vvd-calendrier.

## Plan
- [x] read skill and the six AGENTS.md, docs, changelogs, CSS tokens
- [x] add tables, text case, provenance, remembered state, shared components, verification rules
- [x] bump plugin version, changelog line
- [x] committed; on `main`

## Decisions
- New sections 12 (tables) and 13 (trust, state, URL); later sections renumbered.
- Case rule written as a ban on `text-transform: uppercase` and on typed capitals: storage still has uppercase labels, management's own review flagged "heavy uppercase headers".

## Files touched
- `skills/vvd-claude-ui-design-skill/SKILL.md`, `.claude-plugin/plugin.json`, `CHANGELOG.md`, this file

## Changelog line
See CHANGELOG.md, 2026-12-09.

## Retro
- **Duration:** 29
- **Verified how:** read back the edited skill; no render needed.
- **Wasted time on:** wide search (repo names guessed).
- **Faster next time:** none
- **Perfect?** yes. Storage's remaining uppercase CSS is not fixed here.
- **Follow-up:** none
