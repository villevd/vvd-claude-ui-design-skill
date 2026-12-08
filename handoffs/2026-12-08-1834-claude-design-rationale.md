# Design rationale in skill responses
- **Agent:** claude (Opus 5.5)
- **Asked at:** 2026-12-08 18:34
- **Finished at:** 2026-12-08 18:37

## Asked
Make each UI design skill response include a brief "Design rationale" section: 3 to 5 key choices, one sentence each. Read as applying to the UI design skill only, not `ensure-high-quality`.

## Plan
- [x] add the rule and an example to the skill
- [x] bump the plugin version
- [x] changelog line
- [x] check the JSON and the diff (Autobots commits and delivers)

## Decisions
- Own section (18) after "Design autonomy", whose last sentence now points to it, so the two do not compete.
- A tiny change lists only its real choices, to avoid invented reasons.

## Files touched
- `skills/vvd-claude-ui-design-skill/SKILL.md`
- `.claude-plugin/plugin.json` (1.2.0 to 1.3.0)
- `CHANGELOG.md`

## Changelog line
The UI design skill now ends each response with a short "Design rationale": 3 to 5 key choices, one sentence each.

## Retro
- **Duration:** 3 minutes.
- **Verified how:** JSON parse and diff read; the repo has no tests. The skill was not run on a live prompt.
- **Wasted time on:** nothing.
- **Faster next time:** nothing.
- **Perfect?** yes, apart from the live prompt not tried.
- **Follow-up:** none.
