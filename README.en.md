# vvd-claude-ui-design-skill

[🇫🇷 Français](README.md) · 🇬🇧 English

A Claude skill that applies UI/UX design principles when building, redesigning, or reviewing interfaces: visual hierarchy, progressive disclosure, state handling, microcopy, design systems, accessibility, and a final UX checklist.

## Install

In Claude Code, one command:

```
/plugin install vvd --marketplace villevd/vvd-claude-ui-design-skill
```

The repo is public: no account is needed. To update: `/plugin marketplace update villevd`.

## Use

### Automatically

Claude loads the skill on its own when a request is about interface design. Phrases that trigger it:

- "Redesign this settings page"
- "Build a login form"
- "Review the UX of this screen"
- "Improve the empty state and error messages"
- "Make this dashboard feel better"

### Explicitly

Type the skill name in the message box:

```
/vvd:vvd-claude-ui-design-skill redesign the export dialog
```

### What it does

For a UI task Claude will:

1. Inspect the existing interface and code before changing anything.
2. Simplify the user journey and set a clear primary action.
3. Design every relevant state (empty, loading, error, success, disabled).
4. Rewrite interface text in plain, human language.
5. Reuse a consistent design system and meet accessibility basics.
6. Check the result against the UX quality checklist and report its design decisions.

### Tips

- Say who the users are and what they want to do; the skill designs around goals.
- Mention platform and existing branding so the result matches the product.
- Ask for a review only ("audit this screen, don't change code") to get findings without edits.

## Second skill: ensure-high-quality
Audits a project and brings it up to standard: build version and build time in Settings > About, "new version available" banner, hot reload, one-click `launch.bat`, `AGENTS.md` and handoff files for agents, logs to file, crash report, backups, never losing files or input, undo, URL state, favicon, CI, OpenAPI docs, bilingual READMEs and a changelog.

Claude first reports a table (pass, fail, n/a), then fixes the failures in priority order.

```
/vvd:ensure-high-quality
```
Phrases that trigger it: "Ensure high quality", "Do a quality pass", "Set up this new project".

## Third skill: prepare-open-source
Prepares a private project for publication: scans the files and the git history for secrets, personal data and private hostnames, moves private values into git-ignored secrets, untracks internal agent files, local databases and exports, adds the license, sorts the folder, writes a real README pair, and builds a fresh single-commit history on a new branch with a backup first. It never publishes or force-pushes: the owner gets the exact command to run.

```
/vvd:prepare-open-source
```
Phrases that trigger it: "Prepare open source", "Make this repo public", "Is this safe to publish?".

## Fourth skill: setup-multi-agent
Sets up a repo so many agents (Claude, Codex, Cursor) and the owner can work at the same time without losing anything: everything lands on `main` in small commits, every agent pulls often, merge conflicts are resolved file by file on their merits, parallel work uses git worktrees, append-only files never conflict, and a `sync` script does fetch, merge, checks and push. No destructive command, ever.

```
/vvd:setup-multi-agent
```
Phrases that trigger it: "Set up the repo for many agents", "Agents keep conflicting", "Push to main and pull often".

## Fifth skill: ui-critique-loop
Screenshots your running app and sends it to an OpenAI model through your local Autobots gateway (the key never leaves Autobots). Pass 1 asks what to fix, pass 2 turns the answer into a prompt for an implementing AI, then Claude applies the fixes, re-checks the screenshot and reports the cost. The model is always named explicitly, and the skill refuses replies from any other provider.

```
/vvd:ui-critique-loop
```
Phrases that trigger it: "Critique my UI with ChatGPT", "Screenshot the app and improve it", "Get a second opinion on this design".

## Sixth skill: beautify-cli
Turns plain, noisy script output into a clear, colourful run: boxed banner, numbered steps, green ticks, grey notes, yellow warnings, a summary box and a red box for failures only. Includes drop-in helpers for PowerShell 5.1, bash and Node, and a renderer that paints the output into a PNG so you can see it before running anything.

```
/vvd:beautify-cli
```
Phrases that trigger it: "Beautify the command line", "Make the script output nice", "Add colors to the output".

## Why a shared vision

An agent starts every session from a blank page, so the quality of its work depends on what you remembered to tell it. Writing your standards down once, where every session reads them (`AGENTS.md`, these skills), turns one person's taste into something an agent can apply while you are not watching. Keep standing rules short and separate from history, name the mistakes you have already paid for, and move a lesson from a memory line to a rule to a script as it repeats. Every project then starts from your standard instead of from zero.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
