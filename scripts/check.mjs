// Validates the plugin before it reaches the marketplace: JSON files, skill front matter,
// a plugin version bump whenever a skill changes, a fr: pair for every changelog line,
// and no em dashes in any tracked file (AGENTS.md rule 10).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

// The version bump is judged against this ref. CI checks out full history so it exists.
const BASE = process.env.CHECK_BASE || 'origin/main';
const EM_DASH = String.fromCharCode(0x2014);

let failed = false;
const fail = (msg) => { console.error(`FAIL ${msg}`); failed = true; };
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

// 1. JSON files parse.
for (const f of ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json']) {
  try { readJson(f); } catch (e) { fail(`${f}: ${e.message}`); }
}

// 2. Every skill has a SKILL.md with name and description in its front matter.
for (const dir of readdirSync('skills')) {
  const file = `skills/${dir}/SKILL.md`;
  if (!existsSync(file)) { fail(`${file} is missing`); continue; }
  const head = readFileSync(file, 'utf8').replace(/\r/g, '').match(/^---\n([\s\S]*?)\n---/);
  if (!head) { fail(`${file}: no front matter`); continue; }
  for (const key of ['name', 'description']) {
    if (!new RegExp(`^${key}:\\s*\\S`, 'm').test(head[1])) fail(`${file}: front matter has no ${key}`);
  }
}

// 3. When a SKILL.md changed since BASE, the plugin version must be higher than BASE's.
const changedSkills = (() => {
  try {
    return git('diff', '--name-only', `${BASE}...HEAD`, '--', 'skills')
      .split('\n')
      .filter((f) => /^skills\/[^/]+\/SKILL\.md$/.test(f));
  } catch {
    return null;
  }
})();
if (changedSkills === null) {
  console.warn(`WARN version check skipped: ${BASE} is not available (fetch full history)`);
} else if (changedSkills.length > 0) {
  const now = readJson('.claude-plugin/plugin.json').version;
  let before = null;
  try { before = JSON.parse(git('show', `${BASE}:.claude-plugin/plugin.json`)).version; } catch { /* no base file */ }
  const parts = (v) => String(v).split('.').map(Number);
  const newer = (a, b) => {
    for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
    return false;
  };
  if (!before) {
    console.warn(`WARN version check skipped: ${BASE} has no .claude-plugin/plugin.json`);
  } else if (!newer(parts(now), parts(before))) {
    fail(`${changedSkills.join(', ')} changed but the plugin version is still ${now} (base ${before}). Bump "version" in .claude-plugin/plugin.json.`);
  }
}

// 4. Every changelog bullet is followed by its fr: line.
const changelog = readFileSync('CHANGELOG.md', 'utf8').replace(/\r/g, '').split('\n');
changelog.forEach((line, i) => {
  if (!line.startsWith('- ')) return;
  if (!/^ {2}fr: \S/.test(changelog[i + 1] ?? '')) {
    fail(`CHANGELOG.md:${i + 1}: changelog line has no fr: pair on the next line`);
  }
});

// 5. No em dashes in any tracked text file.
let tracked = [];
try { tracked = git('ls-files', '-z').split('\0').filter(Boolean); } catch { fail('git ls-files failed: run the check inside the repository'); }
for (const file of tracked) {
  if (!existsSync(file)) continue;
  const text = readFileSync(file, 'utf8');
  if (text.includes('\0')) continue; // binary file
  text.split('\n').forEach((line, i) => {
    if (line.includes(EM_DASH)) fail(`${file}:${i + 1}: em dash (use a comma, colon or parentheses)`);
  });
}

if (failed) process.exit(1);
console.log('ok');
