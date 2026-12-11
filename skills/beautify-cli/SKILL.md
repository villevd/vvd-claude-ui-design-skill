---
name: beautify-cli
description: Makes the output of a command-line script clear and beautiful - a boxed banner, numbered steps, green ticks for success, grey notes, yellow warnings, red only for failures, and a closing summary box - for PowerShell, bash and Node scripts, then renders the result to a PNG so the owner sees it. Use when the user says "beautify the command line", "make the script output nice", "add colors to the output", "pretty console output", "make the setup script look amazing", or hands over a .ps1, .bat, .sh or .mjs script whose output is plain, noisy or hard to read.
---

# Beautify command lines
Goal: someone who runs the script once understands in two seconds what happened, what worked, and what to do next. Colour carries meaning, never decoration.

## The look (same in every language)
1. **Banner**: one boxed title with a short subtitle at the start. Cyan frame, white text.
2. **Steps**: `[2/4] Doing the thing` with the counter in cyan and the title in white. One line per step, then its results indented under it. Total known up front.
3. **Results** under a step, indented:
   - `√ text` green tick: something is done.
   - `• text` grey dot: a note or a hint.
   - `! text` yellow: a warning that did not stop the run.
4. **Summary box** at the end, green frame: what is ready, the key facts (counts, time, where), masked secrets (`abcd****`).
5. **Failure box** in red with the plain message and the exact command to re-run. Nothing else in the script is ever red.
6. **Quiet noise**: send tool chatter (npm, git, installers) to `Out-Null` or a log file and replace it with one human line ("Downloading the dependency (first run only)").

## Colour rules (never break)
| Colour | Means |
|---|---|
| Green | done, success, ready |
| Cyan | structure: banner, step counters |
| Grey | notes, hints, secondary text |
| Yellow | warning, something to look at |
| Red | failure ONLY. Never for a good thing, a counter, a highlight or a name |
- Avoid magenta and bright pink: on many palettes they read as red.
- Never rely on colour alone: the tick, dot, `!` and `x` carry the meaning when colour is off.
- Honour `NO_COLOR`, and drop colours when output is redirected to a file.

## Steps
1. **Read the script and run it once** (or read its last output) to see what it prints today. List every message: successes, notes, warnings, errors.
2. **Pick the language kit** from `scripts/` next to this file and copy it beside the script, do not rewrite it:
   - PowerShell (also `.bat` wrappers): `ui.ps1`, dot-sourced with `. (Join-Path $PSScriptRoot "ui.ps1")`.
   - bash / sh: `ui.sh`, `source "$(dirname "$0")/ui.sh"`.
   - Node: `ui.mjs`, `import * as ui from "./ui.mjs"`.
3. **Replace** every raw `Write-Host` / `echo` / `console.log` with the matching helper (`banner`, `step`, `ok`, `info`, `warn`, `fail`, `summary`). Keep one narrative owner: the top-level script prints banner, steps and summary; sub-scripts only print `ok`/`info`/`warn` lines so they also look right when run alone.
4. **Wrap the body in try/catch** (`trap` in bash): any error prints the failure box with the message and the re-run command, then exits with code 1. Cleanup that must always happen (restarting an app that was closed) goes in `finally`.
5. **Preview**: render the output to a PNG with `scripts/render-preview.ps1` (it runs your real helper calls with their console colours), read the PNG, fix alignment and colours, and send it to the user. Do not claim it looks right without looking.
6. **Run it for real** when it is safe (a script that restarts apps or rewrites profiles: ask or say it was not run). Parse-check PowerShell (`[System.Management.Automation.Language.Parser]::ParseFile`).

## PowerShell 5.1 rules (the owner's shell)
- `.ps1` files stay **ASCII only**: Windows PowerShell reads BOM-less UTF-8 as ANSI and garbles box glyphs. Build glyphs and accents from code points: `[char]0x2550` (box), `[char]0x221A` (tick, safe in Consolas), `[char]0xE9` (e-acute).
- Use `Write-Host -ForegroundColor`, not ANSI escapes: it works in every Windows console without enabling virtual terminal mode.
- `[Console]::OutputEncoding = [Text.Encoding]::UTF8` once, in the helper.
- Pipe native tool output to `Out-Null`/`Out-Host`, and return `[int]$LASTEXITCODE`; a function returns everything it prints.
- A `.bat` launcher calls the `.ps1` with `-NoProfile -ExecutionPolicy Bypass` and ends with `pause` so a double-clicked window stays readable.
- Name helpers with approved verbs or `Write-` (`Write-Step`), never a name that matches a built-in alias.

## bash and Node rules
- Use ANSI only when `[ -t 1 ]` (bash) or `process.stdout.isTTY` (Node) and `NO_COLOR` is unset; otherwise print the same text without escapes.
- Box widths are fixed (62 columns) and padding is computed from the text length, so frames line up in a monospace terminal.
- Exit codes keep their meaning: 0 only when everything worked.

## Final checklist
- [ ] Colour table respected: red appears only in the failure box.
- [ ] Banner, numbered steps, summary box, failure box all present.
- [ ] No raw tool noise; secrets masked; no em dashes; PowerShell source is ASCII.
- [ ] Works with `NO_COLOR=1` and when piped to a file (still readable).
- [ ] PNG preview read and sent; what was run and what was not is stated.
