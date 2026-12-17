# Page title standard
- **Status:** done

- **Agent:** claude (Sonnet 5.5)
- **Asked at:** 2026-12-09 12:20 (local)
- **Finished at:** 2026-12-09 12:30

## Asked
Standardize every page title as "App name · Page" (owner's preferred of three shown), including brand pages: "Management · Brand", "Autobots · Marque", "Chess XP · Brand".

## Plan
- [x] Rule in the design skill (section 13) and in ensure-high-quality item 25
- [x] Plugin version 1.4.0 to 1.5.0
- [x] changelog line
- [x] checks pass; committed; on `main`

## Decisions
- Middle dot with a space on each side, app first, page name in the page's language; landing page is the app name alone.

## Files touched
- `skills/vvd-claude-ui-design-skill/SKILL.md`, `skills/ensure-high-quality/SKILL.md`
- `.claude-plugin/plugin.json`, `CHANGELOG.md`, this file

## Changelog line
"Both skills now standardize page titles as "App name · Page"..." (with fr line).

## Retro
- **Duration:** 10 minutes.
- **Verified how:** `node scripts/check.mjs`.
- **Wasted time on:** nothing.
- **Faster next time:** nothing.
- **Perfect?** yes.
- **Follow-up:** none.
