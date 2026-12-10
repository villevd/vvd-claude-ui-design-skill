#!/usr/bin/env node
// Screenshots a URL at several sizes in one call, with headless Edge or Chrome. No dependencies.
//
//   node shot.mjs --url http://localhost:5173/ --sizes 2000x1000,1280x720 --prefix tmp/before
//   -> tmp/before-2000x1000.png, tmp/before-1280x720.png (paths printed, one per line)
//
// Options: --wait <ms> virtual time to let the page load (default 15000), --browser <path> to force one.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const args = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i += 2) args[argv[i].replace(/^--/, '')] = argv[i + 1];
const die = (m) => { console.error(`FAIL ${m}`); process.exit(1); };

if (!args.url) die('--url is required');
const prefix = args.prefix || 'tmp/shot';
const sizes = (args.sizes || '2000x1000').split(',').map((s) => s.trim());
for (const s of sizes) if (!/^\d{3,5}x\d{3,5}$/.test(s)) die(`bad size "${s}", use WIDTHxHEIGHT`);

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

mkdirSync(dirname(resolve(prefix)), { recursive: true });
for (const size of sizes) {
  const out = resolve(`${prefix}-${size}.png`);
  const [w, h] = size.split('x');
  spawnSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    `--window-size=${w},${h}`, `--virtual-time-budget=${args.wait || 15000}`,
    `--screenshot=${out}`, args.url,
  ], { stdio: 'ignore', timeout: 120_000 });
  if (!existsSync(out)) die(`no screenshot written for ${size} (is ${args.url} up?)`);
  console.log(out);
}
