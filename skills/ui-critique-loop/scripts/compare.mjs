#!/usr/bin/env node
// Puts Before / Suggested / After screenshots side by side in one labelled PNG. No dependencies.
//
//   node compare.mjs --before tmp/before-1280x720.png --suggested tmp/suggested-1280x720.png \
//        --after tmp/after-1280x720.png --out tmp/compare.png
//
// Without --after it makes the two-column Before / Suggested image used for the review gate before any code is edited.
// Options: --labels "Before,Suggested,After" (rename the columns), --browser <path> to force Edge or Chrome.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const args = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i += 2) args[argv[i].replace(/^--/, '')] = argv[i + 1];
const die = (m) => { console.error(`FAIL ${m}`); process.exit(1); };

const keys = args.after ? ['before', 'suggested', 'after'] : ['before', 'suggested'];
for (const k of keys) if (!args[k] || !existsSync(args[k])) die(`--${k} <png> is required and must exist`);
if (!args.out) die('--out <png> is required');
const labels = (args.labels || 'Before,Suggested,After').split(',').map((s) => s.trim());

// PNG header: width at byte 16, height at byte 20 (big endian). The widest and tallest shot sets the page size.
const dims = keys.map((k) => { const b = readFileSync(args[k]); return [b.readUInt32BE(16), b.readUInt32BE(20)]; });
const cellW = Math.max(...dims.map((d) => d[0]));
const cellH = Math.max(...dims.map((d) => d[1]));
const gap = 24, pad = 24, head = 44;
const width = pad * 2 + cellW * keys.length + gap * (keys.length - 1);
const height = pad * 2 + head + cellH;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const cells = keys.map((k, i) => {
  const data = readFileSync(args[k]).toString('base64');
  return `<figure><figcaption>${esc(labels[i] || k)}</figcaption><img src="data:image/png;base64,${data}"></figure>`;
}).join('');
const html = `<!DOCTYPE html><meta charset="utf-8"><style>
body{margin:0;background:#fff;font:600 22px Segoe UI,Arial,sans-serif;color:#111}
main{display:flex;gap:${gap}px;padding:${pad}px;align-items:flex-start}
figure{margin:0;width:${cellW}px}figcaption{height:${head}px;line-height:${head - 8}px}
img{display:block;width:${cellW}px;border:1px solid #cbd5e1}
</style><main>${cells}</main>`;

const candidates = [
  args.browser,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/microsoft-edge',
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) die('no Edge or Chrome found; pass --browser <path>');

const out = resolve(args.out);
mkdirSync(dirname(out), { recursive: true });
const page = out.replace(/\.png$/i, '') + '.compare.html';
writeFileSync(page, html);
spawnSync(browser, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=${width},${height}`,
  '--virtual-time-budget=3000', `--screenshot=${out}`, `file:///${page.replace(/\\/g, '/')}`,
], { stdio: 'ignore', timeout: 120_000 });
rmSync(page, { force: true });
if (!existsSync(out)) die('no comparison written');
console.log(out);
