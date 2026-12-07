# Add the ensure-high-quality skill
- **Agent:** claude (Sonnet 5.5)
- **Asked at:** 2026-12-07 11:40 (local)
- **Finished at:** 2026-12-07 12:15

## Asked
Add a second skill, "Ensure high quality", that brings any project up to the owner's standard (build version + timestamp in Settings > About, hot reload, handoff files...). Mine past prompts across all projects for recurring themes and turn them into a rich checklist.

## Plan
- [x] Mine ~4,200 unique past prompts from `~/.claude/projects` transcripts (200 projects)
- [x] Write `skills/ensure-high-quality/SKILL.md` (audit workflow + checklist)
- [x] Bump plugin to 1.1.0, update plugin/marketplace descriptions, both READMEs
- [x] changelog line
- [x] committed; on `main`

## Decisions
- Separate skill, not a section of the UI skill: it is about project plumbing (versioning, dev loop, data safety, CI, docs). UI rules stay in the UI skill and are only pointed to.
- Handoffs/AGENTS.md item defers to the `agent-standard` repo (`repos.txt` + `sync.bat -Apply`) when present, with a from-scratch fallback.
- Skill audits first and reports a pass/fail table, then fixes in priority order; villevd-only items (vvd-ai-proxy, control center) are marked conditional.

## Files touched
- `skills/ensure-high-quality/SKILL.md`
- `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`
- `README.md`, `README.en.md`, `CHANGELOG.md`

## Changelog line
New skill "ensure-high-quality": audits a project and adds build version/time in Settings > About, hot reload, handoffs, logs, backups, URL state, CI and bilingual READMEs.

## Retro
- **Duration:** ~35 min
- **Verified how:** read the skill back; frontmatter parsed by eye; not run on a real project yet.
- **Wasted time on:** wide search (grep over all of GitHub timed out).
- **Faster next time:** read `agent-standard/README.md` first for anything about handoffs.
- **Perfect?** no: skill not yet exercised on a real repo.
- **Follow-up:** run `/vvd:ensure-high-quality` on one project (e.g. vvd-calendrier) and tune the checklist.
