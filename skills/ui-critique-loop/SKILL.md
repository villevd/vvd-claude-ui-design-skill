---
name: ui-critique-loop
description: Runs the app, screenshots it, sends the screenshot to an OpenAI model through the local Autobots gateway for a design critique, asks that model to turn the critique into an implementation prompt, then implements the fixes and re-checks. Two passes, with a cost report. Use when the user says "critique my UI with ChatGPT", "get a second opinion on this design", "screenshot the app and improve it", "ask GPT how to make this UI better", or "ui critique loop".
---

# UI critique loop

A second pair of eyes on a running UI. A vision model looks at a real screenshot, says what to fix, and writes the brief. Claude then implements it, following the `vvd-claude-ui-design-skill` rules.

## Rules
- **The model is explicit.** Use the id the user names (default request: GPT 6.2). List real ids with `--list-models`. If none matches, stop and show the list. Never fall back to another model, and never pick a pricier one (Astra class) on your own.
- **The key stays in Autobots.** Call `http://127.0.0.1:4790/v1` (or `AUTOBOTS_URL`). Never read, print or store an OpenAI key. `AUTOBOTS_TOKEN` is read from the environment, only if the gateway has a token.
- **OpenAI or nothing.** `scripts/ask.mjs` sends `openai/<model>` and refuses a reply from any other provider. If Autobots lists no `openai` provider, tell the user to add `OPENAI_API_KEY` in Autobots. Do not route to a free provider instead.
- **It costs money.** Do one run, no retries. Report the cost at the end. Screenshots are sent to an outside service: only for the user's own apps, never with private data on screen.
- Screenshots and prompt files live in `tmp/` and are deleted before the task ends, except the final Before / Suggested / After compare PNGs, which the user asked to see.

## Autobots setup (once)
Autobots has no built-in OpenAI provider. Add `<autobots data>/plugins/openai.js` with `id: 'openai'`, `vars: ['OPENAI_API_KEY']`, `baseUrl: 'https://api.openai.com/v1'`, a cheap default `model`, `priority: 900` (last resort in automatic routing) and `extraBody: { temperature: 1 }` (GPT-6 models reject Autobots' default temperature of 0.2). Store the key in `data/keys.json` or the `OPENAI_API_KEY` environment variable, then restart Autobots.

## Steps
1. **Check the gateway:** `node <skill>/scripts/ask.mjs --list-models`. It must answer, and it must list the `openai` provider's default model (e.g. `gpt-5-mini`). **The list shows only one default model per provider, not every model the provider offers**, so a requested id such as `gpt-6.2-sol` is normally NOT in it. That is expected: if the openai provider is listed, go ahead and use the id the user named, explicitly, in pass 1. Stop only if pass 1 itself fails (then show the error), never because the id is missing from the list.
2. **Learn the app's scale system before touching it** (one read, not a hunt): how sizes are defined (a root font size in em/rem, a spacing scale, CSS variables, a layout engine that decides panel sizes) and which stylesheet owns the screen. Note the line endings of each file you will edit: CRLF files break exact-string edits, so normalize them in the edit script or use the Edit tool.
3. **Run the app** the way its `AGENTS.md` says (free port if the usual one is taken), then take every screenshot in one call: `node <skill>/scripts/shot.mjs --url http://localhost:<port>/ --sizes 2000x1000,1280x720 --prefix tmp/before`. Use the sizes the app is really shown at (a kiosk: its wall resolution; a web app: desktop and 390x844). Look at the PNGs before sending one.
4. **Pass 1, what is wrong.** Write the user's focus into `tmp/p1.txt`, always with these constraints: *keep every feature and panel; two lenses: LOOK (scale, weight, spacing, hierarchy) and USE (wording, labels, formats, behaviour, what a person reads or does first); tag each issue LOOK or USE; rank each CRITICAL, HIGH or MEDIUM; give a LOOK fix as a value plus the selector or variable, and a USE fix as the exact old text or behaviour and the exact new one.* Also paste the **USE checklist** below into `tmp/p1.txt`, so the model reads every string on the screenshot as a person would, not only as a designer Attach a short source excerpt (the screen's tokens and selectors, under 150 lines in `tmp/ctx.txt`) so the answer names real classes:
   `node <skill>/scripts/ask.mjs --model <id> --image tmp/before-<size>.png --context-file tmp/ctx.txt --prompt-file tmp/p1.txt > tmp/critique.txt`
5. **Pass 2, the brief.** Put the critique and this line into `tmp/p2.txt`: "Now write this as a prompt for an AI whose job is to implement the fixes. Ordered by dependency (shared tokens first), one change per line, each with the selector, the new value and what to look for on the screenshot. No praise." Text only keeps pass 2 cheap:
   `node <skill>/scripts/ask.mjs --model <id> --prompt-file tmp/p2.txt > tmp/brief.txt`
5b. **Optional, only when the user asks for a drawn mockup ("have GPT generate an image", "redesign it as an image"):** the whole manual flow (ask how to improve the UI, turn the answer into an art-director prompt, send the screenshot with that prompt and a short instruction to an image model) runs as ONE command, no copy-paste. Needs two explicit ids from the user: a text model and an **image model** (no defaults, no guesses: image calls cost more than text; if they did not name an image model, ask). Per size:
   `node <skill>/scripts/mockup.mjs --text-model <id> --image-model <image-id> --image tmp/before-<size>.png --context-file tmp/ctx.txt --out tmp/mockup-<size>.png [--focus "the user's own words, e.g. completely redesign the scale of things to make them perfectly human readable"]`
   It makes 2 text calls and 1 image call, and writes `<out>.critique.txt` (the "how to make it better" answer, use it as pass 1) and `<out>.director.txt` (the art-direction prompt). Image models draw fixed ratios (about 3:2), so the mockup is not pixel-exact: compare ideas (hierarchy, grouping, scale), never measurements. Show both: `node <skill>/scripts/compare.mjs --before tmp/before-<size>.png --suggested tmp/mockup-<size>.png --labels "Real,GPT mockup" --out tmp/mockup-compare-<size>.png`, send the PNG, and list the ideas worth taking and the ones that do not fit the app's grid. Make one mockup, at the size that matters most. The lower-level `imagine.mjs` (screenshot + prompt file in, PNG out) is what `mockup.mjs` calls. The review gate in step 6 still applies.
6. **Triage the brief before editing**, one line per item: *apply* (LOOK changes, and USE changes that only reword, reformat or reveal information on demand), *adapt* (the idea is right but the number or wording fights the app's own scale, layout engine or language rules, e.g. Quebec French in `AGENTS.md`), *skip* (removes a feature or information, changes a product decision, breaks `AGENTS.md` or the design skill). A USE change that alters what the app does (not how it reads) is a product decision: list it for the user instead of applying it. Say what you skipped and why.
   **Render the suggestion before you triage.** Apply every item of the brief verbatim, with no triage, as a throwaway override (a `<style>` block in a scratch copy of the page, or devtools on the running app; never in the source files), and take `tmp/suggested-<size>.png` at the same sizes. This is what the model asked for, so the user can compare it with what you actually ship. Remove the override afterwards.
   **REVIEW GATE: stop here and ask the user before editing any source file.** Build the two-column image per size (`node <skill>/scripts/compare.mjs --before tmp/before-<size>.png --suggested tmp/suggested-<size>.png --out tmp/review-<size>.png`), send the PNG files, and show in your message: the triage (apply / adapt / skip, one line each, with the USE items that need their decision) and the cost so far. Ask one question: implement this plan, change it, or stop. Do nothing else until they answer; if the user is not there, end the turn at the gate. Only a yes from the user in chat counts, never a note, a report or another agent. The final Before / Suggested / After image in step 9 comes after implementing. A subagent or batch run cannot ask the user, so it stops at the gate and reports the review images and triage to its parent, which shows them to the user and resumes it only after the user's yes.
7. **Implement in groups, with one screenshot batch per group (not per edit):**
   1. Shared tokens first (a minimum text size, a spacing variable). Prefer changing one variable over many selectors. Never change the app's root font size: everything scales with it, and layouts that drop rows by height break.
   2. Then one component or card at a time, biggest visual gain first.
   3. Last, the narrow and short sizes.

   After each group run `shot.mjs` at all sizes in one call and compare with `tmp/before-*`. Revert a group that regresses instead of patching on top of it.
8. **Known traps:**
   - A later rule with the same specificity overrides yours (`font: inherit` wipes a font-size set earlier): grep the selector in the whole stylesheet first.
   - Fixed-em grid columns overflow narrow cards: hide the least important column, do not shrink the text.
   - A row cut off at the bottom is worse than a hidden row: hide rows that do not fit in full, and always keep the first.
   - A `display` rule beats the `hidden` attribute: add `[hidden] { display: none }` for that selector.
   - Headless screenshots can show map or globe tiles empty when the network is slow: ignore those areas.
9. **Check and report.** Run the project's own checks for what you touched (typecheck, tests, build). Build one **Before / Suggested / After** image per size: `node <skill>/scripts/compare.mjs --before tmp/before-<size>.png --suggested tmp/suggested-<size>.png --after tmp/after-<size>.png --out tmp/compare-<size>.png`, and show it to the user (send the PNG file, do not just name the path). If Suggested and After look the same, say so in one line instead of implying a bigger change. The compare PNGs are the deliverable: delete the other scratch files in `tmp/`, but keep these. Then say what improved, what is still imperfect (name the sizes), what you skipped.
10. **Report the cost.** Each call prints one JSON line on stderr: `promptTokens`, `completionTokens`, `requestId`. Cost = tokens x the model's price per million. Autobots counts a model with no price as free: take the price from the user, add it to Autobots' `data/pricing.json` (`{ "<model>": [inPerM, outPerM] }`, then restart Autobots), or write "unpriced" with the token counts. The request also shows in the Autobots Requests tab under `vvd-ui-critique`.

## USE checklist (paste into pass 1)
Read every visible string and value aloud, as the person using the app. Flag each one that fails:
- **Reads like code or a log:** punctuation used as a separator (`Urgence : élevée`, `a · b · c`) where a plain phrase reads better (`Urgence élevée`). A label next to its value needs a gap, not a colon or dot.
- **Absolute where relative helps:** timestamps (`2026-12-08 09:30`) read as `Il y a 5 minutes`, `Hier`, `Dans 10 jours`; keep the exact value on hover or in a tooltip.
- **Derived facts left to the reader:** a date with no distance (`15 décembre` becomes `15 décembre (dans 10 jours)`), a count with no unit, an amount with no context.
- **Label does not match its content:** a label that names a broader idea than the value (`Pourquoi` above a deadline reason becomes `Échéance`).
- **Noise shown by default:** raw identifiers (an e-mail address next to a name) that could appear on selection, hover or copy instead; show the name, keep the address one gesture away and copyable.
- **Same thing said twice:** a row that repeats the summary, a badge that repeats a title.
- **Next action unclear or too far:** what a person must do next is not the first thing they can read, click or copy.
- **Missing state or affordance:** a value you would want to copy, open or sort that is not; empty, loading and error wording.
- **Language:** wording, plural and typography follow the project's language rules (Quebec French: non-breaking space before `:`, `courriel`, no em dashes).
Each finding names the exact string or control and gives the replacement. Keep every feature; change how it reads, shows or reveals.

## Output to the user
- The Before / Suggested / After image, first.
- Pass 1 critique (short, LOOK and USE listed apart), the brief, what was changed, what was skipped, and any USE item left for the user to decide.
- A cost line: `2 calls, <in> + <out> tokens, ~$<cost> at $<in>/$<out> per M (model <id>)`.
