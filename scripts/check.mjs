// Validates the plugin files so a broken skill never reaches the marketplace.
import { readFileSync, readdirSync, existsSync } from 'node:fs';

let failed = false;
const fail = (msg) => { console.error(`FAIL ${msg}`); failed = true; };

for (const f of ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json']) {
  try { JSON.parse(readFileSync(f, 'utf8')); } catch (e) { fail(`${f}: ${e.message}`); }
}

for (const dir of readdirSync('skills')) {
  const file = `skills/${dir}/SKILL.md`;
  if (!existsSync(file)) { fail(`${file} is missing`); continue; }
  const head = readFileSync(file, 'utf8').replace(/\r/g, '').match(/^---\n([\s\S]*?)\n---/);
  if (!head) { fail(`${file}: no front matter`); continue; }
  for (const key of ['name', 'description']) {
    if (!new RegExp(`^${key}:\\s*\\S`, 'm').test(head[1])) fail(`${file}: front matter has no ${key}`);
  }
}

if (failed) process.exit(1);
console.log('ok');
