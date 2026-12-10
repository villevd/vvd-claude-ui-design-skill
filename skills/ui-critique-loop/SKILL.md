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
- Screenshots and prompt files live in `tmp/` and are deleted before the task ends.

## Autobots setup (once)
Autobots has no built-in OpenAI provider. Add `<autobots data>/plugins/openai.js` with `id: 'openai'`, `vars: ['OPENAI_API_KEY']`, `baseUrl: 'https://api.openai.com/v1'`, a cheap default `model`, `priority: 900` (last resort in automatic routing) and `extraBody: { temperature: 1 }` (GPT-6 models reject Autobots' default temperature of 0.2). Store the key in `data/keys.json` or the `OPENAI_API_KEY` environment variable, then restart Autobots.

## Steps
1. **Check the gateway:** `node <skill>/scripts/ask.mjs --list-models`. It must answer, and it must list the `openai` provider's default model (e.g. `gpt-5-mini`). **The list shows only one default model per provider, not every model the provider offers**, so a requested id such as `gpt-6.2-sol` is normally NOT in it. That is expected: if the openai provider is listed, go ahead and use the id the user named, explicitly, in pass 1. Stop only if pass 1 itself fails (then show the error), never because the id is missing from the list.
2. **Learn the app's scale system before touching it** (one read, not a hunt): how sizes are defined (a root font size in em/rem, a spacing scale, CSS variables, a layout engine that decides panel sizes) and which stylesheet owns the screen. Note the line endings of each file you will edit: CRLF files break exact-string edits, so normalize them in the edit script or use the Edit tool.
3. **Run the app** the way its `AGENTS.md` says (free port if the usual one is taken), then take every screenshot in one call: `node <skill>/scripts/shot.mjs --url http://localhost:<port>/ --sizes 2000x1000,1280x720 --prefix tmp/before`. Use the sizes the app is really shown at (a kiosk: its wall resolution; a web app: desktop and 390x844). Look at the PNGs before sending one.
4. **Pass 1, what is wrong.** Write the user's focus into `tmp/p1.txt`, always with these constraints: *keep every feature and panel; change scale, weight, spacing and hierarchy only; rank each issue CRITICAL, HIGH or MEDIUM; give each fix as a value plus the selector or variable it belongs to.* Attach a short source excerpt (the screen's tokens and selectors, under 150 lines in `tmp/ctx.txt`) so the answer names real classes:
   `node <skill>/scripts/ask.mjs --model <id> --image tmp/before-<size>.png --context-file tmp/ctx.txt --prompt-file tmp/p1.txt > tmp/critique.txt`
5. **Pass 2, the brief.** Put the critique and this line into `tmp/p2.txt`: "Now write this as a prompt for an AI whose job is to implement the fixes. Ordered by dependency (shared tokens first), one change per line, each with the selector, the new value and what to look for on the screenshot. No praise." Text only keeps pass 2 cheap:
   `node <skill>/scripts/ask.mjs --model <id> --prompt-file tmp/p2.txt > tmp/brief.txt`
6. **Triage the brief before editing**, one line per item: *apply* (scale, weight, spacing, hierarchy), *adapt* (the idea is right but the number fights the app's own scale or layout engine), *skip* (removes a feature, changes a product decision, breaks `AGENTS.md` or the design skill). Say what you skipped and why.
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
9. **Check and report.** Run the project's own checks for what you touched (typecheck, tests, build). Show final screenshots at every size next to the first ones: what improved, what is still imperfect (name the sizes), what you skipped.
10. **Report the cost.** Each call prints one JSON line on stderr: `promptTokens`, `completionTokens`, `requestId`. Cost = tokens x the model's price per million. Autobots counts a model with no price as free: take the price from the user, add it to Autobots' `data/pricing.json` (`{ "<model>": [inPerM, outPerM] }`, then restart Autobots), or write "unpriced" with the token counts. The request also shows in the Autobots Requests tab under `vvd-ui-critique`.

## Output to the user
- Pass 1 critique (short), the brief, what was changed, what was skipped.
- A cost line: `2 calls, <in> + <out> tokens, ~$<cost> at $<in>/$<out> per M (model <id>)`.
