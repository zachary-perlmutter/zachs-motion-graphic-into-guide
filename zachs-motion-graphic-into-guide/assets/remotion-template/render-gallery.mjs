// Render one still per scene in the Gallery composition.
// Usage: node render-gallery.mjs [OUT_DIR] [--vertical]
// --vertical writes 1080×1920 stills from GalleryVertical into gallery-stills-vertical/.
import {bundle} from '@remotion/bundler';
import {openBrowser, selectComposition, renderStill} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';

const vertical = process.argv.includes('--vertical');
const outArg = process.argv.slice(2).find((a) => a !== '--vertical');
const outDir = path.resolve(outArg || (vertical ? 'gallery-stills-vertical' : 'gallery-stills'));
fs.mkdirSync(outDir, {recursive: true});
const plan = JSON.parse(fs.readFileSync('src/motion/gallery.json', 'utf8'));
const fps = plan.fps;

const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browser = await openBrowser('chrome', {chromiumOptions: {args: ['--no-sandbox', '--disable-dev-shm-usage']}});
try {
  const comp = await selectComposition({serveUrl, id: vertical ? 'GalleryVertical' : 'Gallery', puppeteerInstance: browser});
  const files = [];
  for (const seg of plan.segments) {
    const frame = Math.min(comp.durationInFrames - 1, Math.max(0, Math.round(seg.still * fps)));
    const file = path.join(outDir, `${seg.type}.png`);
    await renderStill({
      serveUrl,
      composition: comp,
      frame,
      puppeteerInstance: browser,
      output: file,
    });
    files.push(file);
    console.log(`${seg.type} frame ${frame}`);
  }
  const sheet = path.join(outDir, 'contact-sheet.png');
  const cols = 8;
  const rows = Math.ceil(files.length / cols);
  const blank = path.join(outDir, '_blank.png');
  const tw = vertical ? 180 : 320;
  const th = vertical ? 320 : 180;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `color=c=white:s=${tw}x${th}`, '-frames:v', '1', blank], {stdio: 'inherit'});
  const tiles = files.concat(Array.from({length: cols * rows - files.length}, () => blank));
  const scales = tiles.map((_, i) => `[${i}:v]scale=${tw}:${th},setsar=1[s${i}]`).join(';');
  const chain = `${tiles.map((_, i) => `[s${i}]`).join('')}concat=n=${tiles.length}:v=1:a=0,tile=${cols}x${rows}:padding=8:color=white`;
  const fcFile = path.join(outDir, '_sheet.txt');
  fs.writeFileSync(fcFile, `${scales};${chain}`);
  const ff = ['-v', 'error', '-y', ...tiles.flatMap((f) => ['-i', f])];
  try {
    execFileSync('ffmpeg', [...ff, '-filter_complex_script', fcFile, sheet], {stdio: 'inherit'});
  } catch {
    execFileSync('ffmpeg', [...ff, '-/filter_complex', fcFile, sheet], {stdio: 'inherit'});
  }
  fs.rmSync(blank, {force: true});
  fs.rmSync(fcFile, {force: true});
  console.log(`wrote ${files.length} stills and ${sheet}`);
} finally {
  await browser.close({silent: true});
}
