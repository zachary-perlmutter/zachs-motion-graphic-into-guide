// Load every card with a long label in each text slot, run containLabels, and
// report any label that still sticks out of its box or its frame. Checks the
// 16:9 and the 9:16 drawing of each card.
// Usage: node check-labels.mjs
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const CARDS = fs.readdirSync(new URL('./src/motion/cards/', import.meta.url))
  .filter((name) => name.endsWith('.ts') && name !== 'index.ts')
  .map((name) => {
    const text = fs.readFileSync(new URL('./src/motion/cards/' + name, import.meta.url), 'utf8');
    const start = text.indexOf('const card = ') + 'const card = '.length;
    const end = text.lastIndexOf(' satisfies');
    return Function(`return (${text.slice(start, end)})`)();
  });

const LONG = 'Marketing agencies';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'labels-'));
const esbuild = path.join(path.dirname(new URL(import.meta.url).pathname), 'node_modules/.bin/esbuild');
const bundled = path.join(dir, 'contain.js');
const legacyFile = path.join(dir, 'legacy.mjs');
execFileSync(esbuild, [
  new URL('./src/motion/contain-labels.ts', import.meta.url).pathname,
  '--bundle', '--format=iife', '--global-name=labels', '--outfile=' + bundled,
], {stdio: 'inherit'});
execFileSync(esbuild, [
  new URL('./src/motion/legacy-labels.ts', import.meta.url).pathname,
  '--bundle', '--format=esm', '--outfile=' + legacyFile,
], {stdio: 'inherit'});
const {legacyScenes} = await import(legacyFile);
const src = fs.readFileSync(bundled, 'utf8') + '\nconst containLabels = labels.containLabels;\nconst labelOverflows = labels.labelOverflows;\nconst rawOverflows = labels.rawOverflows;\n';

const TALL = JSON.parse(fs.readFileSync(new URL('./src/motion/vertical.json', import.meta.url), 'utf8'));
const body = [];
for (const card of CARDS) {
  if (card.hold) continue;
  for (const [size, source] of [['wide', card.svg], ['tall', TALL[card.type]]]) {
  let svg = source;
  card.texts.forEach((slot, i) => {
    const value = i === card.titleIndex ? slot.def : LONG;
    svg = svg.split(`{{${slot.id}}}`).join(value.replace(/&/g, '&amp;').replace(/</g, '&lt;'));
  });
  svg = svg.replace(/\{\{[^}]+\}\}/g, '0');
  body.push(`<div data-type="${card.type} (${size})">${svg}</div>`);
  }
}
for (const scene of legacyScenes(LONG)) {
  body.push(`<div data-type="${scene.type}" data-legacy="1">${scene.svg}</div>`);
}
const measure = `
const fails = [];
for (const wrap of document.querySelectorAll('[data-type]')) {
  const svg = wrap.querySelector('svg');
  if (wrap.dataset.legacy) {
    for (const msg of rawOverflows(svg)) fails.push(wrap.dataset.type + ': ' + msg);
  } else {
    containLabels(svg);
    for (const msg of labelOverflows(svg)) fails.push(wrap.dataset.type + ': ' + msg);
  }
}
document.title = JSON.stringify([...new Set(fails)]);
`;
const html = `<!doctype html><meta charset="utf-8"><style>text{font-family:Inter,sans-serif}</style>${body.join('\n')}<script>${src}\n${measure}</script>`;
const file = path.join(dir, 'run.html');
fs.writeFileSync(file, html);
let dom = '';
try {
  const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  dom = execFileSync(process.env.CHROME || (fs.existsSync(mac) ? mac : 'google-chrome'), [
    `--user-data-dir=${path.join(dir, 'chrome')}`,
    '--headless', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage', '--virtual-time-budget=2000', '--dump-dom', file,
  ], {encoding: 'utf8', timeout: 25000, stdio: ['ignore', 'pipe', 'ignore']});
} catch (err) {
  dom = err.stdout || '';
  if (!dom.includes('<title>')) throw err;
}
const title = dom.match(/<title>([\s\S]*?)<\/title>/);
if (!title) {
  console.error('no title in dump');
  process.exit(1);
}
const fails = JSON.parse(title[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
if (!fails.length) console.log(`no overflows across ${body.length} scenes`);
else {
  console.log(fails.join('\n'));
  process.exitCode = 1;
}
