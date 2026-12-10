#!/usr/bin/env node
// Asks an OpenAI image model, through the local Autobots gateway, to DRAW a redesigned version of a screenshot.
// The result is a PNG mockup (a picture, not code) to compare with the real screen before implementing anything.
//
//   node imagine.mjs --model <image-model-id> --image tmp/before-1280x720.png --prompt-file tmp/mockup.txt \
//        --out tmp/mockup-1280x720.png [--size 1536x1024] [--quality medium]
//
// Env: AUTOBOTS_URL (default http://127.0.0.1:4790), AUTOBOTS_TOKEN (only when the gateway has a token).
// The OpenAI key is held by Autobots. This script never sees it. One JSON line (model, request id, usage) goes to stderr.
// Autobots relays /ai/v1/images/edits to OpenAI first; the model id is explicit on purpose (no default: images cost money).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const args = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  if (!argv[i].startsWith('--')) continue;
  const next = argv[i + 1];
  if (next === undefined || next.startsWith('--')) args[argv[i].slice(2)] = true;
  else { args[argv[i].slice(2)] = next; i++; }
}
const die = (msg) => { console.error(`FAIL ${msg}`); process.exit(1); };

if (!args.model || args.model === true) die('--model <image model id> is required. No default on purpose: a wrong model costs money.');
for (const k of ['image', 'prompt-file', 'out']) if (!args[k] || args[k] === true) die(`--${k} is required`);

const base = (process.env.AUTOBOTS_URL || 'http://127.0.0.1:4790').replace(/\/+$/, '');
const headers = { 'X-VVD-App': 'vvd-ui-critique' };
if (process.env.AUTOBOTS_TOKEN) headers.Authorization = `Bearer ${process.env.AUTOBOTS_TOKEN}`;

const form = new FormData();
form.set('model', String(args.model));
form.set('prompt', readFileSync(args['prompt-file'], 'utf8'));
form.set('size', String(args.size || '1536x1024'));
form.set('quality', String(args.quality || 'medium'));
form.set('n', '1');
form.append('image', new Blob([readFileSync(args.image)], { type: 'image/png' }), 'screen.png');

let res;
try {
  res = await fetch(`${base}/ai/v1/images/edits`, { method: 'POST', headers, body: form });
} catch (e) {
  die(`Autobots not reachable at ${base} (${e.cause?.code || e.message}). Start it, or set AUTOBOTS_URL.`);
}
const raw = await res.text();
if (!res.ok) die(`gateway answered ${res.status}: ${raw.slice(0, 500)}`);
const body = JSON.parse(raw);
const item = body.data?.[0];
if (!item) die('no image in the answer');
let png;
if (item.b64_json) png = Buffer.from(item.b64_json, 'base64');
else if (item.url) png = Buffer.from(await (await fetch(item.url)).arrayBuffer());
else die('the answer has neither b64_json nor url');

mkdirSync(dirname(args.out), { recursive: true });
writeFileSync(args.out, png);
console.log(args.out);
console.error(JSON.stringify({
  model: args.model,
  requestId: res.headers.get('x-autobots-request-id'),
  provider: res.headers.get('x-autobots-provider') || 'openai (image route, not reported)',
  usage: body.usage ?? null,
}));
