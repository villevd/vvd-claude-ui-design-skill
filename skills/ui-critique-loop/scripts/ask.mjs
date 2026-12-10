#!/usr/bin/env node
// Sends a prompt (and optionally a screenshot) to an OpenAI model through the local Autobots gateway.
// Reply text goes to stdout. One JSON line (model, provider, request id, tokens) goes to stderr.
//
//   node ask.mjs --list-models
//   node ask.mjs --model gpt-6.2-sol --image tmp/shot.png --prompt-file tmp/p1.txt [--context-file tmp/ctx.txt] [--system "..."]
//
// Env: AUTOBOTS_URL (default http://127.0.0.1:4790), AUTOBOTS_TOKEN (only when the gateway has a token).
// The OpenAI key is held by Autobots. This script never sees it.
import { readFileSync } from 'node:fs';

const args = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  if (!argv[i].startsWith('--')) continue;
  const key = argv[i].slice(2);
  const next = argv[i + 1];
  if (next === undefined || next.startsWith('--')) args[key] = true;
  else { args[key] = next; i++; }
}

const base = (process.env.AUTOBOTS_URL || 'http://127.0.0.1:4790').replace(/\/+$/, '');
const headers = { 'Content-Type': 'application/json', 'X-VVD-App': 'vvd-ui-critique' };
if (process.env.AUTOBOTS_TOKEN) headers.Authorization = `Bearer ${process.env.AUTOBOTS_TOKEN}`;
const die = (msg) => { console.error(`FAIL ${msg}`); process.exit(1); };

async function call(path, init) {
  try {
    return await fetch(base + path, { ...init, headers });
  } catch (e) {
    return die(`Autobots not reachable at ${base} (${e.cause?.code || e.message}). Start it, or set AUTOBOTS_URL.`);
  }
}

if (args['list-models']) {
  const res = await call('/v1/models');
  if (!res.ok) die(`/v1/models answered ${res.status}: ${await res.text()}`);
  const body = await res.json();
  for (const m of body.data || []) console.log(m.id);
  process.exit(0);
}

if (!args.model || args.model === true) die('--model is required (list ids with --list-models). No default on purpose: a wrong model costs money.');
if (!args['prompt-file']) die('--prompt-file is required');

const content = [{ type: 'text', text: readFileSync(args['prompt-file'], 'utf8') }];
// Source excerpt (e.g. the app's CSS tokens and the selectors of the screen) so the brief names real classes.
if (args['context-file']) {
  const ctx = readFileSync(args['context-file'], 'utf8');
  content.push({ type: 'text', text: `Source excerpt from the app (use its real selectors, units and variables):\n\n${ctx}` });
}
if (args.image) {
  const png = readFileSync(args.image).toString('base64');
  const mime = /\.jpe?g$/i.test(args.image) ? 'image/jpeg' : 'image/png';
  content.push({ type: 'image_url', image_url: { url: `data:${mime};base64,${png}`, detail: 'high' } });
}

const messages = [];
if (args.system) messages.push({ role: 'system', content: String(args.system) });
messages.push({ role: 'user', content });
// A second pass can include the first answer so the model continues from it.
if (args.history) {
  messages.push({ role: 'assistant', content: readFileSync(args.history, 'utf8') });
  messages.push({ role: 'user', content: readFileSync(args['followup-file'] || die('--followup-file is required with --history'), 'utf8') });
}

const res = await call('/v1/chat/completions', {
  method: 'POST',
  body: JSON.stringify({ model: `openai/${args.model}`, messages }),
});
const raw = await res.text();
if (!res.ok) die(`gateway answered ${res.status}: ${raw.slice(0, 500)}`);
const body = JSON.parse(raw);
const provider = res.headers.get('x-autobots-provider') || '?';
if (provider !== 'openai') die(`answered by provider "${provider}", not openai. Refusing to use that reply.`);

console.log(body.choices?.[0]?.message?.content ?? '');
console.error(JSON.stringify({
  model: body.model,
  provider,
  requestId: res.headers.get('x-autobots-request-id'),
  promptTokens: body.usage?.prompt_tokens,
  completionTokens: body.usage?.completion_tokens,
}));
