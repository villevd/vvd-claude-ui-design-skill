#!/usr/bin/env node
// One command for the "ask GPT, then have it draw the redesign" workflow, no copy-paste between steps:
//   --mode direct (default, 1 text call): the screenshot becomes a concrete description of the target picture (exact strings copied), like ChatGPT does on its own.
//   --mode analyzed (2 text calls) adds a critique step first, for precise or complex redesigns. Steps of analyzed:
//   1. critique: the screenshot goes to a text model: "how to make this UI better" (text)
//   2. director: that critique becomes an art-direction prompt for an image model (text)
//   3. mockup:   screenshot + director prompt + the short instruction go to an image model (PNG)
//
//   node mockup.mjs --text-model gpt-6.2-sol --image-model <image id> --image tmp/before-1280x720.png \
//        --out tmp/mockup-1280x720.png [--context-file tmp/ctx.txt] [--focus "..."] [--size 1536x1024] [--quality medium]
//
// Both model ids are required (no defaults: they cost money). Files next to --out: <out>.critique.txt, <out>.director.txt.
// Uses ask.mjs and imagine.mjs from this folder; the key stays in Autobots. 2 text calls + 1 image call per run.
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, writeSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  if (!argv[i].startsWith('--')) continue;
  const next = argv[i + 1];
  if (next === undefined || next.startsWith('--')) args[argv[i].slice(2)] = true;
  else { args[argv[i].slice(2)] = next; i++; }
}
const die = (msg) => { console.error(`FAIL ${msg}`); process.exit(1); };
for (const k of ['text-model', 'image-model', 'image', 'out']) if (!args[k] || args[k] === true) die(`--${k} is required`);

const here = dirname(fileURLToPath(import.meta.url));
const out = String(args.out);
mkdirSync(dirname(out), { recursive: true });
const run = (script, list) => {
  const r = spawnSync(process.execPath, [join(here, script), ...list], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (r.stdout === '' && r.status !== 0) die(`${script}: ${r.stderr.trim().split('\n')[0]}`);
  if (/^FAIL /m.test(r.stderr)) die(`${script}: ${r.stderr.match(/^FAIL .*/m)[0].slice(5)}`);
  return r;
};
const usage = [];
const note = (r) => { const line = r.stderr.trim().split('\n').find((l) => l.startsWith('{')); if (line) usage.push(line); };

const mode = args.mode && args.mode !== true ? String(args.mode) : 'direct';
if (!['direct', 'analyzed'].includes(mode)) die('--mode is direct or analyzed');
// Progress goes to stderr (stdout stays the output path). writeSync, because spawnSync blocks the event loop
// and console.error is asynchronous on Windows: the line could show only after the step it announces.
const total = mode === 'direct' ? 2 : 3;
let stage = 0;
const progress = (msg) => writeSync(2, `[${++stage}/${total}] ${msg}...
`);
let director;
if (mode === 'direct') {
  // Same shape as what ChatGPT does by itself: one concrete description of the TARGET picture, with the exact
  // strings and values copied from the screenshot, not a critique. The screenshot also goes to the image model.
  const pd = `${out}.p1.txt`;
  writeFileSync(pd, [
    'Write the prompt for an AI image model that will redraw the attached screenshot as a redesigned UI mockup.',
    'Describe the FINISHED picture, not the problems: overall look (theme, background, card style, corner radius, shadows, accent colours), the layout region by region, and the type scale (what is largest, what is the smallest allowed).',
    'Copy EVERY visible label, title and value from the screenshot verbatim in quotes (keep the language and accents); the image model must not invent or translate text. Keep every panel and feature.',
    'Make it much easier to read from a distance: bigger text and numbers, clear hierarchy, generous spacing, nothing cropped or truncated. No people. Plain text, under 400 words, no preamble.',
    args.focus && args.focus !== true ? `User goal: ${args.focus}` : '',
  ].join('\n'));
  progress('Writing art direction');
  director = run('ask.mjs', ['--model', args['text-model'], '--image', args.image, '--prompt-file', pd, ...(args['context-file'] ? ['--context-file', args['context-file']] : [])]);
  note(director);
  writeFileSync(`${out}.director.txt`, director.stdout);
} else {
  // 1. The critique, in the user's own words for the task.
  const p1 = `${out}.p1.txt`;
  writeFileSync(p1, [
    'How to make this UI better? It is a dashboard shown on a wall display and read from 3 meters.',
    'Say what the main problem is, then the structural changes in order of importance: scale of text and numbers, hierarchy, grouping, spacing, what to remove or de-emphasise.',
    'Keep every feature and panel and every string. No praise, no filler.',
  ].join('\n'));
  progress('Running critique');
  const critique = run('ask.mjs', ['--model', args['text-model'], '--image', args.image, '--prompt-file', p1, ...(args['context-file'] ? ['--context-file', args['context-file']] : [])]);
  note(critique);
  writeFileSync(`${out}.critique.txt`, critique.stdout);

  // 2. The critique becomes the art direction for the image model.
  const p2 = `${out}.p2.txt`;
  writeFileSync(p2, [
    critique.stdout,
    '',
    'Turn this critique into a prompt for an AI image model that will redraw the screenshot as a redesigned mockup.',
    'Write it as an art director: the goal, a type scale (what is largest, what is the smallest allowed), spacing rules, grouping, what stays identical (every panel, every French string, the theme), and what to avoid (cropped or truncated text, tiny metadata, decorative noise).',
    'Plain text, under 350 words, no praise.',
  ].join('\n'));
  progress('Writing art direction');
  director = run('ask.mjs', ['--model', args['text-model'], '--prompt-file', p2]);
  note(director);
  writeFileSync(`${out}.director.txt`, director.stdout);
}

// 3. The mockup: director prompt plus the short human instruction.
const focus = args.focus && args.focus !== true ? args.focus : 'Completely redesign the scale of things to make them perfectly human readable. No bullshit, very clean.';
const p3 = `${out}.p3.txt`;
writeFileSync(p3, `${director.stdout}\n\nInstruction: ${focus}\nRedraw the attached screenshot as a single finished UI mockup.`);
progress('Rendering mockup');
const image = run('imagine.mjs', ['--model', args['image-model'], '--image', args.image, '--prompt-file', p3, '--out', out, ...(args.size ? ['--size', args.size] : []), ...(args.quality ? ['--quality', args.quality] : [])]);
note(image);

console.log(out);
for (const l of usage) console.error(l);
