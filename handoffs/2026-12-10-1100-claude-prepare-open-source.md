# prepare-open-source skill
- **Agent:** claude (Sonnet 5.5)
- **Asked at:** 2026-12-10 10:30 (local)
- **Finished at:** 2026-12-10 11:00

## Asked
Create a skill for open-sourcing preparation from everything done on vvd-website-health.

## Plan
- [x] skills/prepare-open-source/SKILL.md
- [x] README pair, plugin version 1.6.0, changelog
- [x] scripts/check.mjs passes; committed

## Decisions
- Named `prepare-open-source`; never publishes or force-pushes, hands the owner the command.

## Files touched
- `skills/prepare-open-source/SKILL.md`, `README.md`, `README.en.md`, `CHANGELOG.md`, `.claude-plugin/plugin.json`

## Changelog line
New skill `prepare-open-source` (see CHANGELOG).

## Retro
- **Duration:** 30
- **Verified how:** check.mjs only; skill not run on a project yet.
- **Wasted time on:** nothing
- **Faster next time:** n/a
- **Perfect?** no, untested in a live run.
