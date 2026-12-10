#!/usr/bin/env node
// Screenshots a URL at several sizes in one call, with headless Edge or Chrome. No dependencies (Node 22+).
//
//   node shot.mjs --url http://localhost:5173/ --sizes 2000x1000,1280x720 --prefix tmp/before
//   -> tmp/before-2000x1000.png, tmp/before-1280x720.png (paths printed, one per line)
//
// Big pages, focus on parts:
//   --list                  print the page's candidate regions (selector, box, text start) instead of shooting
//   --full                  capture the whole scroll height, not only the first screen
//   --selector "<css>"      capture only that element (repeat the flag for several); output
//                           <prefix>-<size>-<slug>.png, where slug comes from the selector
//   --pad <px>              margin around a selector capture (default 16)
// Other options: --wait <ms> to let the page settle (default 4000), --browser <path> to force one.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

const args = { selector: [] };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const k = argv[i].replace(/^--/, '');
  if (k === 'list' || k === 'full') { args[k] = true; continue; }
  const v = argv[++i];
  if (k === 'selector') args.selector.push(v); else args[k] = v;
}
const die = (m) => { console.error(`FAIL ${m}`); process.exit(1); };

if (!args.url) die('--url is required');
const prefix = args.prefix || 'tmp/shot';
const sizes = (args.sizes || '2000x1000').split(',').map((s) => s.trim());
for (const s of sizes) if (!/^\d{3,5}x\d{3,5}$/.test(s)) die(`bad size "${s}", use WIDTHxHEIGHT`);
const pad = Number(args.pad ?? 16);
const wait = Number(args.wait ?? 4000);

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
if (typeof WebSocket === 'undefined') die('Node 22 or newer is required (global WebSocket)');

// Runs in the page: the regions a person would point at on a big screen.
const LIST_REGIONS = `(() => {
  const vis = (r) => r.width >= 120 && r.height >= 60;
  const sel = (el) => {
    if (el.id) return '#' + CSS.escape(el.id);
    const parts = [];
    for (let n = el; n && n.nodeType === 1 && n !== document.body && parts.length < 4; n = n.parentElement) {
      let p = n.tagName.toLowerCase();
      const cls = [...n.classList].filter((c) => !/^\\d|:/.test(c)).slice(0, 2);
      if (cls.length) p += '.' + cls.map((c) => CSS.escape(c)).join('.');
      const sib = n.parentElement ? [...n.parentElement.children].filter((s) => s.tagName === n.tagName) : [];
      if (sib.length > 1) p += ':nth-of-type(' + (sib.indexOf(n) + 1) + ')';
      parts.unshift(p);
      if (n.id) break;
    }
    return parts.join(' > ');
  };
  const seen = new Set(), out = [];
  const add = (el) => {
    if (seen.has(el)) return; const r = el.getBoundingClientRect();
    if (!vis(r)) return; seen.add(el);
    const text = (el.getAttribute('aria-label') || el.querySelector('h1,h2,h3,h4,legend,[role=heading]')?.textContent || el.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 60);
    out.push({ selector: sel(el), x: Math.round(r.left + scrollX), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height), text });
  };
  document.querySelectorAll('header,nav,main,aside,footer,section,article,form,dialog,table,[role=region],[role=main],[role=navigation],[role=dialog],[id],[data-testid],[class*=card],[class*=panel]').forEach(add);
  const main = document.querySelector('main,[role=main]') || document.body;
  [...main.children].forEach(add);
  return out.sort((a, b) => a.y - b.y || a.x - b.x).slice(0, 60);
})()`;

const slug = (s) => s.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').slice(-40) || 'region';

async function launch() {
  const dir = mkdtempSync(join(tmpdir(), 'shot-'));
  const child = spawn(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=0',
    `--user-data-dir=${dir}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  const portFile = join(dir, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await new Promise((r) => setTimeout(r, 100));
  if (!existsSync(portFile)) { child.kill(); die('browser did not start'); }
  const [port] = readFileSync(portFile, 'utf8').split('\n');
  const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const ws = new WebSocket(list.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('devtools socket failed')); });
  let id = 0; const pending = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const n = ++id; pending.set(n, (m) => (m.error ? rej(new Error(m.error.message)) : res(m.result)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  const close = () => { try { ws.close(); } catch {} child.kill(); setTimeout(() => { try { rmSync(dir, { recursive: true, force: true }); } catch {} }, 500); };
  return { send, close };
}

const evalJs = async (send, expression) => (await send('Runtime.evaluate', { expression, returnByValue: true })).result.value;

mkdirSync(dirname(resolve(prefix)), { recursive: true });
const { send, close } = await launch();
try {
  await send('Page.enable');
  for (const [i, size] of sizes.entries()) {
    // stderr, so stdout stays a clean list of paths or regions.
    console.error(`[${i + 1}/${sizes.length}] ${args.list ? 'Listing regions' : 'Capturing screenshot'} at ${size}...`);
    const [w, h] = size.split('x').map(Number);
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
    await send('Page.navigate', { url: args.url });
    await new Promise((r) => setTimeout(r, 500));
    for (let i = 0; i < 40 && (await evalJs(send, 'document.readyState')) !== 'complete'; i++) await new Promise((r) => setTimeout(r, 250));
    await new Promise((r) => setTimeout(r, wait));

    if (args.list) {
      const rows = await evalJs(send, LIST_REGIONS);
      console.log(`# ${size}: ${rows.length} regions (page ${await evalJs(send, 'document.documentElement.scrollWidth')}x${await evalJs(send, 'document.documentElement.scrollHeight')})`);
      for (const r of rows) console.log(`${r.selector}\t${r.w}x${r.h} at ${r.x},${r.y}\t${r.text}`);
      continue;
    }

    const shoot = async (out, clip) => {
      const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, ...(clip ? { clip: { ...clip, scale: 1 } } : {}) });
      writeFileSync(out, Buffer.from(data, 'base64'));
      console.log(out);
    };

    if (args.selector.length) {
      for (const css of args.selector) {
        const r = await evalJs(send, `(() => { const e = document.querySelector(${JSON.stringify(css)}); if (!e) return null; e.scrollIntoView({block:'center'}); const b = e.getBoundingClientRect(); return { x: b.left + scrollX, y: b.top + scrollY, width: b.width, height: b.height }; })()`);
        if (!r || !r.width || !r.height) die(`selector "${css}" matched nothing visible at ${size} (use --list to see regions)`);
        const x = Math.max(0, r.x - pad), y = Math.max(0, r.y - pad);
        await shoot(resolve(`${prefix}-${size}-${slug(css)}.png`), { x, y, width: r.width + (r.x - x) + pad, height: r.height + (r.y - y) + pad });
      }
    } else if (args.full) {
      const height = await evalJs(send, 'Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)');
      await shoot(resolve(`${prefix}-${size}-full.png`), { x: 0, y: 0, width: w, height: Math.min(height, 16000) });
    } else {
      await shoot(resolve(`${prefix}-${size}.png`));
    }
  }
} finally { close(); }
