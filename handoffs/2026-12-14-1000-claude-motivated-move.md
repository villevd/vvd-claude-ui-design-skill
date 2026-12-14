# Motivated-move anti-slop rules

- **Agent:** claude (Sonnet 5.5)
- **Asked at:** 2026-12-14 10:00 (local)
- **Finished at:** 2026-12-14 10:10

## Asked
Adapt the design skill to the "unmotivated camera move" philosophy (a pasted guide on UI slop).

## Plan
- [x] Rewrite section 6 around the motivated move and the 8 smells
- [x] Add to common mistakes and checklist
- [x] Bump plugin to 1.23.0, changelog line
- [x] `node scripts/check.mjs`; committed; on `main`

## Decisions
- Folded into existing section 6 (kept its bullets under "Also avoid"); emoji and ALL CAPS stay in section 5, referenced not duplicated.
- Dropped the guide's essay parts (RLHF detail, tables) to keep the skill short.

## Files touched
- `skills/vvd-claude-ui-design-skill/SKILL.md`
- `.claude-plugin/plugin.json`
- `CHANGELOG.md`

## Changelog line
Added at top of `CHANGELOG.md` under 2026-12-14.

## Retro
- **Duration:** 10 min.
- **Verified how:** check script; text-only change, rendered preview PNG in `tmp/`.
- **Wasted time on:** nothing.
- **Faster next time:** n/a.
- **Perfect?** yes. French changelog line should be checked by a native speaker.
- **Follow-up:** none.
