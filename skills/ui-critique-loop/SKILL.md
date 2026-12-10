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
1. **Check the gateway:** `node <skill>/scripts/ask.mjs --list-models`. Pick the requested model id.
2. **Run the app** the way its `AGENTS.md` says (pick a free port if the usual one is taken). Screenshot desktop and, for responsive apps, a phone width, light and dark when the app has both. Save as PNG in `tmp/`. A reliable way on Windows is headless Edge from PowerShell: `& 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' --headless=new --hide-scrollbars --window-size=2000,1000 --virtual-time-budget=15000 "--screenshot=$PWD\tmp\before.png" 'http://localhost:<port>/'`. Look at the PNG before sending it.
3. **Pass 1, what is wrong.** Write the user's focus into `tmp/p1.txt` (default: "Completely redesign the scale of things so they are perfectly human readable. No fluff, very clean. Rank each issue CRITICAL, HIGH or MEDIUM and give the exact fix: sizes in px, spacing, weight, what to remove."). Run:
   `node <skill>/scripts/ask.mjs --model <id> --image tmp/shot.png --prompt-file tmp/p1.txt > tmp/critique.txt`
4. **Pass 2, the brief.** Put the critique and "Now write this as a prompt for an AI whose job is to implement the fixes. Concrete, ordered, testable, no praise." into `tmp/p2.txt`. Text only (no image) keeps pass 2 cheap:
   `node <skill>/scripts/ask.mjs --model <id> --prompt-file tmp/p2.txt > tmp/brief.txt`
5. **Implement the brief.** Treat it as advice, not orders: drop anything that breaks the project's `AGENTS.md` or the design skill (usability problems beat taste). Edit the app's own files only. Say which items you skipped and why.
6. **Re-screenshot** the same views and compare with the first shot. Fix regressions (clipping at 200% zoom, wrapped text, dark mode).
7. **Report the cost.** Each call prints one JSON line on stderr: `promptTokens`, `completionTokens`, `requestId`. Cost = tokens x the model's price per million. Autobots has no price for unknown models and counts them as free, so take the price from the user or `pricing.json`, or write "unpriced" and give the token counts. The same request is visible in the Autobots Requests tab under the app name `vvd-ui-critique`.

## Output to the user
- Pass 1 critique (short), the brief, what was changed, what was skipped.
- A cost line: `2 calls, <in> + <out> tokens, ~$<cost> at $<in>/$<out> per M (model <id>)`.
