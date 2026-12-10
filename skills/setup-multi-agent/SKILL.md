---
name: setup-multi-agent
description: Sets up a repo so many agents (Claude, Codex, Cursor) and the owner can work in it at the same time without losing work - everything lands on main in small commits, every agent pulls often, merge conflicts are resolved on their merits, parallel work uses git worktrees, append-only files never conflict, and a sync script does fetch, merge, check and push. Use when the user says "setup multi-agent", "set up the repo for agents", "agents keep conflicting", "push to main and pull often", "work with many agents", or starts a new project that several agents will touch.
---

# Set up a repo for many agents

Goal: any number of agents and the owner work in the same repo at once, and nobody loses, overwrites or blocks anyone's work. Audit first, show a table (done, missing, not applicable), then fix what is missing. Each fix is small and idempotent: running this skill twice changes nothing the second time.

## Rules that never bend
- **Never destroy work.** No `git reset --hard`, `git checkout -- <path>`, `git restore`, `git clean`, `git stash`, `git rebase`, force-push, or branch deletion unless the owner typed that exact command. If work is lost: stop, run nothing that changes the tree, read `git reflog` and `git fsck --lost-found`, tell the owner which files.
- **Files you did not change belong to another session.** Never touch, stage or revert them. Re-read a file just before editing it; if it changed on disk, the new content is the truth.
- **Stage files by name.** Never `git add -A` or `git add .`.
- **Never pull, merge, switch branches or rebase on a dirty tree.** Commit your own files first. If the dirty files are not yours, use a worktree instead.
- **Never force-push `main`.**

## The flow every agent follows
1. **Start:** `git status`, then `git fetch origin`. Read `AGENTS.md`, `handoffs/MEMORY.md` and `handoffs/OPEN.md`.
2. **Work small.** One task, a few files, one commit. Small commits conflict less and are easy to resolve.
3. **Pull often:** before the first edit, after every commit, and right before pushing. `git fetch origin` then `git merge --ff-only origin/main`. If that fails, merge `origin/main` (never rebase) and resolve conflicts.
4. **Push `main` as soon as the checks for what you touched pass.** An unpushed commit is invisible to every other agent and will conflict later. Do not batch a day of work.
5. **Cannot push `main`** (protected branch, cloud session): push a branch, open a PR, and merge it yourself as soon as it is mergeable. A finished PR left open is not done.
6. **After the push**, if `main` deploys, watch the run (`gh run watch`) and report "Live: <subject>" or the failing step. If `main` breaks because of you, fix it on `main` in the same task.

## Resolving merge conflicts automatically
Resolve each conflicting file on its own merits. Never take one side wholesale (`--ours`, `--theirs` on everything, "Accept all").
1. List the files: `git diff --name-only --diff-filter=U`.
2. For each file, read both sides and the surrounding code, and work out what each change was for (`git log origin/main -3 -- <file>`).
3. Keep both intents. Two agents adding different lines to a list keep both lines. Two edits to the same line: merge the meaning, then check the result still parses and still does what both commits said.
4. Generated files (lockfiles, build output, compiled assets): do not hand-merge. Take the merge result, regenerate with the project's command, stage the output.
5. Remove every conflict marker (`grep -rn "^<<<<<<<\|^>>>>>>>"` must return nothing), run the checks for what you touched, then `git add <file>` and commit the merge.
6. Cannot tell what a side meant (two real behaviors that exclude each other): that is a decision for the owner. Stop, list the file and both versions in the reply, and leave the merge unfinished. Never guess and push.
7. Merge went wrong: `git merge --abort` is allowed (it restores the pre-merge state). Nothing else that discards work.

## What to set up in the repo

### 1. Git config (this repo only, no `--global`)
```
git config pull.ff only
git config merge.conflictstyle zdiff3
git config rerere.enabled true
git config fetch.prune true
```
`pull.ff only` makes a pull fail loudly instead of creating surprise merges. `zdiff3` shows the common ancestor in conflicts so both intents are visible. `rerere` remembers a resolution so the same conflict is never solved twice.

### 2. `.gitattributes`
Append-only files merge without conflicts, and scripts keep their line endings:
```
* text=auto eol=lf
CHANGELOG.md merge=union
handoffs/LOG.md merge=union
handoffs/OPEN.md merge=union
handoffs/MEMORY.md merge=union
*.bat text eol=crlf
*.cmd text eol=crlf
*.sh text eol=lf
```
`merge=union` is only for files where agents add lines and never edit old ones (changelog, logs, open items). Never put code or JSON there.

### 3. One file per agent task
Agents never share a file for their notes: `handoffs/YYYY-MM-DD-HHMM-<agent>-<slug>.md`, one per task, created before the first edit and committed with the work. Never edit another session's file. Shared logs (`LOG.md`, `OPEN.md`, `MEMORY.md`) get one new line at the top or bottom, never a rewrite. Create `handoffs/TEMPLATE.md`, `LOG.md`, `OPEN.md` and `MEMORY.md` if missing.

### 4. Worktrees for parallel work
Anything bigger than a small edit, and any time another session has uncommitted files in the tree, works in its own worktree, never in a copy of the repo folder:
```
git worktree add ..\<repo>-<slug> -b agent/<slug> origin/main
```
Rules: one worktree per task, branch from `origin/main`, merge back into `main` (fast-forward when possible), then `git worktree remove ..\<repo>-<slug>`. Worktrees live outside the repo, so nothing goes in `.gitignore`. List them with `git worktree list` at the start of a task so you know who else is working.

### 5. A sync script
Add `scripts/sync.mjs` (or `sync.ps1` for PowerShell-only projects, ASCII only) and an `npm run sync` entry. It must:
1. Refuse to run when there are files you did not name (print them and stop).
2. `git fetch origin`, then `git merge --ff-only origin/main`; if that fails, `git merge origin/main`.
3. On conflict: print the conflicting files and exit non-zero (the agent resolves them as described above, then re-runs the same command). Never auto-pick a side.
4. Run the project's check command.
5. `git push origin main`. If the push is rejected because someone pushed first, go back to step 2 (at most 3 tries), then stop and report.
6. Print the exact re-run command on any failure, so the script is resumable.

### 6. CI is the shared referee
CI runs on every push to `main` and on every PR, with the same check command as `npm run sync`. Add a `concurrency` group so two pushes do not deploy over each other:
```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: false
```
Never cancel a deploy in progress. Keep `main` unprotected from direct pushes by the owner's agents, but turn on "Require status checks" only if the owner asks; a protected `main` needs the PR path in step 5 of the flow.

### 7. `AGENTS.md` section
Add or update a section "Working with many agents" in the project's `AGENTS.md` (and make `CLAUDE.md` import it with `@AGENTS.md`). It states, in under 30 lines: the flow above, the never-bend rules, the conflict procedure, the worktree rule, the handoff naming, and the sync command. Standing rules only, no dated notes. If a shared `AGENTS.md` block already covers a rule, link it instead of copying (one source of truth).

## Verify
- `git config --get pull.ff` prints `only`; `rerere.enabled` prints `true`.
- Make two throwaway branches that each add a line to `CHANGELOG.md`, merge both: no conflict. Delete the branches afterwards (these are your own, so deleting them is fine; say so).
- Run `npm run sync` on a clean tree and on a dirty one: the dirty one must stop before touching anything.
- `git worktree add` then `git worktree remove` works.
- Report what you verified and what you could not run (for example the push, if the remote is not reachable).

## Never
- Never run a destructive Git command to "get unstuck". Stop and ask.
- Never auto-resolve by taking one whole side.
- Never leave a merge half done on the shared tree: finish it, abort it, or move the work to a worktree.
- Never wait to push. The longer a commit stays local, the more it costs everyone else.
