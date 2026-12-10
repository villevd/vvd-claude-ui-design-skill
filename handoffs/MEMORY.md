# Lessons

Mistakes earlier agents already paid for, grouped by topic, newest first. Read the topic you are about to touch.
Add one line only for something new: `YYYY-MM-DD <agent>: what went wrong, what to do instead.`
A lesson seen three times moves into the "This project" section of AGENTS.md (or into a script that prevents it) and leaves this file.

## General
2026-12-10 claude: a Write of a JS file turned an escaped `'\u2014'` into a literal em dash. Build such characters with `String.fromCharCode(0x2014)`, then run `node scripts/check.mjs`.
2026-12-10 claude: the version-bump check diffs against origin/main, so CI needs `fetch-depth: 0`. A scratch clone tests committed files only, so copy the working script into it before testing.
