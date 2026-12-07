# Add Photothèque logging rules to ensure-high-quality
- **Agent:** claude (Sonnet 5.5)
- **Asked at:** 2026-12-07 12:20 (local)
- **Finished at:** 2026-12-07 12:35

## Asked
Study the Photothèque server console output and browser console log (great for debugging) and make them part of the quality standard.

## Plan
- [x] Read `vvd-photo-metadata` logging_config.py, console_host.py, console_dialog.py, crash_report.py, telemetry/http_trace.py, web/static/app.js fetch wrapper
- [x] Expand skill items 17-19 (server console, browser console, crash report), renumber
- [x] changelog line, plugin 1.2.0
- [x] committed; on `main`

## Decisions
- Rules name the Photothèque files as the reference implementation so agents can copy the pattern instead of reinventing it.

## Files touched
- `skills/ensure-high-quality/SKILL.md`, `.claude-plugin/plugin.json`, `CHANGELOG.md`

## Changelog line
See CHANGELOG.md 2026-12-07, first entry.

## Retro
- **Duration:** ~15 min
- **Verified how:** read the source files; did not run Photothèque to see live output.
- **Wasted time on:** nothing.
- **Faster next time:** n/a
- **Perfect?** no: not checked against a live Photothèque console.
- **Follow-up:** none.
