# Add setup-multi-agent skill
- **Agent:** claude (Sonnet 5.5)
- **Asked at:** 2026-12-10 12:15 (local)
- **Finished at:** 2026-12-10 12:25

## Asked
New setup skill so a repo works with many agents: push to main, pull often, auto-resolve merge conflicts, worktrees.

## Plan
- [x] write skills/setup-multi-agent/SKILL.md
- [x] README pair, plugin version 1.13.0
- [x] changelog line
- [x] node scripts/check.mjs passes; committed; on `main`

## Decisions
- Named `setup-multi-agent`. Conflict resolution is "on merits, never a whole side", with owner escalation for exclusive behaviors.
- Skill never runs destructive git commands, matching AGENTS.md section 3.

## Files touched
- `skills/setup-multi-agent/SKILL.md`, `README.md`, `README.en.md`, `CHANGELOG.md`, `.claude-plugin/plugin.json`

## Changelog line
New skill `setup-multi-agent` (see CHANGELOG.md).

## Retro
- **Duration:** 10 minutes.
- **Verified how:** node scripts/check.mjs; skill not run on a real repo.
- **Wasted time on:** nothing.
- **Faster next time:** n/a.
- **Perfect?** no, the sync script it describes is untested on a real project.
- **Follow-up:** run `/vvd:setup-multi-agent` on one real repo and fix gaps.
