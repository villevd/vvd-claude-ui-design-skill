# ui-critique-loop skill
- **Agent:** claude (Sonnet 5.5)
- **Asked at:** 2026-12-10 14:00 (local)
- **Finished at:** 2026-12-10 14:25

## Asked
New skill: screenshot the app, send to GPT 6.2 via Autobots (2 passes: critique, then implementation brief), implement fixes. One test run with cost.

## Plan
- [x] `skills/ui-critique-loop/scripts/ask.mjs` and `SKILL.md`
- [x] version 1.16.0, changelog, both READMEs
- [ ] test run and cost (blocked: Autobots has no `openai` provider, no GPT 6.2 listed)
- [ ] checks pass; committed; on `main`

## Decisions
- Script has no default model and rejects non-OpenAI providers, so a cheap free provider can never silently answer.
- Pass 2 is text only to keep it cheap.

## Files touched
- `skills/ui-critique-loop/SKILL.md`, `skills/ui-critique-loop/scripts/ask.mjs`
- `.claude-plugin/plugin.json`, `CHANGELOG.md`, `README.md`, `README.en.md`

## Changelog line
New skill `ui-critique-loop` (see CHANGELOG.md).

## Retro
- **Duration:** 25 min.
- **Verified how:** `--list-models` against live Autobots; no real call made.
- **Wasted time on:** other: no OpenAI key in Autobots.
- **Faster next time:** check `/v1/models` for the openai provider first.
- **Perfect?** no: the paid test run was not done.
- **Follow-up:** add `OPENAI_API_KEY` in Autobots, restart it, re-run the test.
