#!/usr/bin/env node
// Finds which OpenAI image model ids your key can use. The key stays in Autobots.
//
//   node check-image-models.mjs [--candidates id1,id2,...] [--verify]
//
// Stage 1 (free): each candidate gets an image-edit request with a deliberately invalid size. OpenAI rejects
// it before drawing anything, so nothing is billed. A model that passes this is only IN CATALOG: the size is
// checked BEFORE your key's access, so this does NOT prove the key may use it.
// Stage 2 (--verify, a few cents): one real call per catalog hit (1024x1024, low quality, a 1x1 input, cheapest
// model first), stopping at the first that draws. Verdict USABLE means a real image came back.
// Verdicts: IN CATALOG, NOT FOUND (no such model), BLOCKED (access error, message shown), NO ACCESS (passed the
// size check but the real call said the model does not exist: the key or project is not entitled, e.g. missing
// organization verification), USABLE, UNKNOWN (anything else, shown as is).
// Env: AUTOBOTS_URL (default http://127.0.0.1:4790), AUTOBOTS_TOKEN (only when the gateway has a token).
const args = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  if (!argv[i].startsWith('--')) continue;
  const next = argv[i + 1];
  if (next === undefined || next.startsWith('--')) args[argv[i].slice(2)] = true;
  else { args[argv[i].slice(2)] = next; i++; }
}
const base = (process.env.AUTOBOTS_URL || 'http://127.0.0.1:4790').replace(/\/+$/, '');
const headers = { 'X-VVD-App': 'vvd-ui-critique' };
if (process.env.AUTOBOTS_TOKEN) headers.Authorization = `Bearer ${process.env.AUTOBOTS_TOKEN}`;

const candidates = (typeof args.candidates === 'string'
  ? args.candidates.split(',')
  : ['gpt-image-1-mini', 'gpt-image-1', 'gpt-image-1.5', 'gpt-image-2', 'chatgpt-image-latest', 'dall-e-3', 'dall-e-2']
).map((s) => s.trim()).filter(Boolean);

// 1x1 transparent PNG.
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');

async function probe(model, real = false) {
  const form = new FormData();
  form.set('model', model);
  form.set('prompt', 'probe');
  form.set('size', real ? '1024x1024' : '1x1'); // stage 1: invalid on purpose, rejected before any image is drawn
  if (real) form.set('quality', 'low');
  form.set('n', '1');
  form.append('image', new Blob([png], { type: 'image/png' }), 'p.png');
  let res;
  try {
    res = await fetch(`${base}/ai/v1/images/edits`, { method: 'POST', headers, body: form });
  } catch (e) {
    console.error(`FAIL Autobots not reachable at ${base} (${e.cause?.code || e.message}). Start it, or set AUTOBOTS_URL.`);
    process.exit(1);
  }
  const text = await res.text();
  let err = {};
  try { err = JSON.parse(text).error || {}; } catch { /* not JSON */ }
  const msg = String(err.message || text).replace(/\s+/g, ' ').slice(0, 160);
  if (res.ok) return real ? ['USABLE', 'a real image came back'] : ['USABLE?', 'it accepted the fake size and may have drawn an image: check Autobots usage'];
  if (/does not exist|not found|no such model|model_not_found/i.test(msg + (err.code || ''))) return [real ? 'NO ACCESS' : 'NOT FOUND', msg];
  if (res.status === 401 || res.status === 403 || /verif|organization|access|permission/i.test(msg)) return ['BLOCKED', msg];
  if (res.status === 400 && /size|invalid value|param/i.test(msg + (err.param || ''))) return ['IN CATALOG', `passed the model check, rejected our fake size (${msg.slice(0, 60)})`];
  return ['UNKNOWN', `${res.status} ${msg}`];
}

const hits = [];
for (const model of candidates) {
  const [verdict, detail] = await probe(model);
  if (verdict === 'IN CATALOG') hits.push(model);
  console.log(`${verdict.padEnd(11)} ${model.padEnd(22)} ${detail}`);
}
let usable = null;
if (args.verify && hits.length) {
  console.log('\nVerifying with one real low-quality call each (stops at the first that draws):');
  for (const model of hits) {
    const [verdict, detail] = await probe(model, true);
    console.log(`${verdict.padEnd(11)} ${model.padEnd(22)} ${detail}`);
    if (verdict === 'USABLE') { usable = model; break; }
  }
}
if (usable) console.log(`\nUse: mockup.mjs --image-model ${usable}`);
else if (args.verify) console.log("\nNo image model is usable with this key. Check the OpenAI project's model access and organization verification (platform.openai.com settings), then run again.");
else console.log(hits.length ? '\nThese are only in the catalog. Run again with --verify to confirm which one your key can really use.' : '\nNothing in the catalog matched.');
process.exit(usable ? 0 : 2);
