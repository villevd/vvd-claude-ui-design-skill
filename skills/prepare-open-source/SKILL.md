---
name: prepare-open-source
description: Prepares a private project to be published as open source - audits for secrets, personal data, internal hostnames and agent files, moves private values into secrets, adds the license, cleans and sorts the folder, builds a fresh single-commit history, and hands the owner the exact push command. Use when the user says "open source this", "prepare open source", "make this repo public", "open sourcing preparation", "publish this project", or asks whether a repo is safe to make public.
---

# Prepare open source

Goal: the repo can go public without leaking anything, looks tidy to a stranger, and the owner never loses work. Everything here was learned by doing it on a real project.

## Rules that never bend
- **Publishing is the owner's decision.** Never make a repo public, never push to a public remote, never force-push. Prepare, verify, then give the owner the exact command in a `powershell` block (see `AGENTS.md` section 7) and let them run it.
- **Never destroy work.** No `git reset --hard`, `git clean`, `git checkout --`, branch deletion or history rewrite on the working branch. A new history is built on a new branch, and a backup bundle is made first.
- **Untrack, do not delete.** `git rm --cached` removes a file from the repo and keeps it on disk. Local databases, CSV exports and local config stay where they are.
- **Ask only for what is truly the owner's:** license and copyright holder, making it public, deleting data. Everything else: pick a default, say which.
- Never print a secret value in chat, a handoff or a commit.

## Steps
Mark each `done`, `n/a` (with the reason) or `blocked`. Do not mark `done` without looking.

### 1. Inventory
- `git ls-files | wc -l`, biggest files (`du -k`), count per folder, `.git` size, `git remote -v`, `git log --format='%an <%ae>'`.
- Read `.gitignore`. Note what is tracked that should not be (databases, exports, logs, screenshots, caches).

### 2. Scan for private data (working tree AND history)
- Keys and tokens: `git grep -nIE "AIza[0-9A-Za-z_-]{20,}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{12,}|BEGIN (RSA |EC )?PRIVATE"`, and `(api[_-]?key|secret|token|password)\s*[:=]\s*['"]?\w{12,}`.
- Files that should never have been added: `git log --all --diff-filter=A --name-only --format=` filtered for `.env`, `.dev.vars`, `credential`, `service.?account`, `.pem`.
- Personal data: the owner's Windows user name, `C:\Users\...` paths, email addresses, internal IPs (`10.x`, `192.168.x`), machine names. Logs are the usual culprit (`autostart.log`).
- Non-public hostnames: staging, preview, intranet, internal APIs. A staging address is not a password but it should not be public.
- SQLite databases: list tables and read the small config tables (`select * from <config_table>`) for saved URLs, tokens and settings. Databases hide values that grep cannot see.
- Documents that quote real sessions (cookies, admin URLs, ids): read them, redact.
- Report findings by file and line, never the secret itself.

### 3. Move private values out of the code
- Never hardcode a private URL, host or key. Read it from an environment variable first, then from a git-ignored `secrets.json` or `.env`, then fall back to a safe public default.
- Frontends must not carry the value either: serve it from the API (for example the last run's saved base URL) and let the page read it.
- Scripts take a parameter or an environment variable and exit with a clear message when it is missing.
- Add `.env`, `secrets.json` and local config to `.gitignore`, and keep a `.env.example` with empty values and one comment per variable.
- Check CRLF: edit files with line endings preserved (these repos are often CRLF on Windows).
- Run the tests that cover the change and a syntax check of the touched files.

### 4. Remove what is private to the owner's workflow
- Internal agent files (`AGENTS.md`, `CLAUDE.md`, `.cursor/`, `handoffs/`, `.tokenade`, `*.tokenade-original`) describe the owner's private workflow. `git rm -r --cached` them and add them to `.gitignore`, so the owner keeps working locally.
- Local databases (`*.db`), derived exports (`*.csv` at the root, caches), logs (`*.log`), generated screenshots: untrack and ignore. Data files that the project rules protect are untracked, never reset or rebuilt.
- A project's internal notes that explain real decisions can stay as `docs/decisions.md` if they hold nothing private.

### 5. License
- Ask once, in one question: which license and which copyright holder. If the code was written for or at an employer or a city, the employer may own the copyright: say so and let the owner decide. Recommend MIT for tools.
- Write `LICENSE` with the year and holder. Do not invent a holder.

### 6. Sort the folder
Target layout, adapted to the stack:
- Root: `README.md`, `README.en.md`, `LICENSE`, `CHANGELOG.md`, `CONTRIBUTING.md`, `.gitignore`, `.gitattributes`, the main entry script, and the top-level source folders. Nothing else loose.
- `docs/`: guides, specs, decisions, index in `docs/README.md`.
- `tools/` or `scripts/`: helper scripts.
- Use `git mv` so history follows. After every move, grep for the old path (code, docs, config, CI, launch scripts) and fix each reference.
- Do not reorganize the source code itself unless asked: moving modules breaks imports and is a separate, tested task.
- A real README pair (French first when the project is Québec: `README.md` French, `README.en.md` English): what it is, what it does, requirements, install, run, configure (secrets, environment variables), tests, folder map, license, security note (for example a server bound to `0.0.0.0` with no login must say so). Replace any generated "Local Development Setup" stub.
- `CONTRIBUTING.md`: how to run the tests, the commit style, and where to report security problems.

### 7. Fresh history, built safely
Only when the old history holds things that must not be published (secrets, databases, huge binaries, private paths) or the owner asks for it.
1. Backup first, outside the repo folder: `git bundle create <backups>\<repo>-pre-public.bundle --all`.
2. Build the new history on a new branch without touching the working tree or the old branch. With a temporary index:
   `GIT_INDEX_FILE=.git/tmp-idx git read-tree HEAD`, remove what must not ship with `git rm -r --cached`, edit `.gitignore` through `git hash-object -w` and `git update-index --cacheinfo`, then `git write-tree`, `git commit-tree <tree> -m "Initial public release"` (no parent) and `git branch public-main <commit>`. Delete the temporary index afterwards.
3. Verify the new branch: `git ls-tree -r --name-only public-main` has no databases, agent files or screenshots, and `git grep -n "<private host>\|<user name>" public-main` returns nothing.
4. Never delete the old branch. To make the working branch follow the new history without touching files on disk, use `git reset --soft public-main` then `git rm -r --cached` for what the new tree drops. (`--soft` leaves the files alone; `--hard` is forbidden.)
5. Pushing the new history over an existing remote is a force-push. Check the remote first (`gh repo view --json visibility,forkCount`, branches, PRs). If the repo is private with no forks, tell the owner the exact command (`git push --force-with-lease origin public-main:main`) and let them run it. A new empty repo is cleaner, because GitHub can serve old commits by SHA for a while. Say so, then follow the owner's choice.
6. After the owner pushes, check the remote: `git ls-remote --heads origin` and the commit count through `gh api`.

### 8. Before the owner clicks "public"
Tell the owner, in a short list:
- visibility is still private until they change it in Settings, Danger Zone;
- old commits may stay fetchable by SHA for a while (GitHub Support can purge them);
- secrets files stay on their machine only; keep private values out of the repo description, issues and Actions secrets;
- turn on secret scanning and push protection;
- a stale local `main` must not be pushed again.

### 9. Close the task
- Handoff file, changelog line only if the product changed, commit by file name. Never stage someone else's files.
- Reply: what changed, what was verified, what was not (for example "did not open the UI in a browser"), and the one decision or command left to the owner.
