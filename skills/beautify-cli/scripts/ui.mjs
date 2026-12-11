// Pretty console output for Node scripts: import * as ui from "./ui.mjs".
// Colour rules: green = done, cyan = structure, grey = notes, yellow = warning, red = failure ONLY.
// ANSI only on a terminal and when NO_COLOR is unset; the glyphs keep the meaning without colour.
const useColor = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR;
const code = (n) => (useColor ? `\x1b[${n}m` : '');
const c = { green: code(32), cyan: code(36), grey: code(90), yellow: code(33), red: code(31), white: code(97), off: code(0) };
const WIDTH = 62;
const out = (s = '') => process.stdout.write(`${s}\n`);

export function box(lines, color = c.cyan, textColor = c.white) {
  out(`${color}╔${'═'.repeat(WIDTH - 2)}╗${c.off}`);
  for (const l of lines) {
    out(`${color}║${c.off} ${textColor}${l}${' '.repeat(Math.max(0, WIDTH - 4 - l.length))}${c.off} ${color}║${c.off}`);
  }
  out(`${color}╚${'═'.repeat(WIDTH - 2)}╝${c.off}`);
}

export const banner = (title, subtitle) => { out(); box(['', `  ${title}`, `  ${subtitle}`, '']); out(); };
export const step = (n, total, text) => out(`\n  ${c.grey}[${c.cyan}${n}/${total}${c.grey}]${c.off} ${c.white}${text}${c.off}`);
export const ok = (text) => out(`      ${c.green}√${c.off} ${text}`);
export const info = (text) => out(`      ${c.grey}• ${text}${c.off}`);
export const warn = (text) => out(`      ${c.yellow}! ${text}${c.off}`);
/** The ONLY place red is used. */
export const fail = (text) => { out(); box(['', '  x  Something went wrong', ''], c.red, c.red); out(); out(`  ${c.red}${text}${c.off}\n`); };
export const summary = (title, lines = []) => { out(); box(['', `  √  ${title}`, '', ...lines, ''], c.green, c.white); out(); };
export const mask = (value, keep = 4) => value.slice(0, keep) + '*'.repeat(Math.max(0, value.length - keep));

// Typical skeleton:
//   banner('My tool', 'What it does');
//   try { step(1, 2, 'Preparing'); ok('Ready'); summary('All done', ['  Installed → 12 packages']); }
//   catch (e) { fail(e.message); info('Fix it, then run: node run.mjs'); process.exit(1); }
