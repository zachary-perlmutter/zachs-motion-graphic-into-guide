// Bundle once, open Chrome once, render test frames, then the video.
// Usage: node render.mjs OUT.mp4 [--stills DIR] [--frames 60,300] [--no-video] [--classic]
//        [--software] [--encoder libx264|h264_videotoolbox]
// Final encode: h264_videotoolbox on macOS, libx264 everywhere else. --software forces libx264.
//
// Fast path (default): Chrome draws only the graphics, with a see-through hole for the face box
// (ProRes 4444 with alpha). ffmpeg then puts the face video in the hole, frame by frame, using the
// same box math as the video (src/timing.ts). Skips Chrome decoding the face video, which was the slow part.
// --classic: the old way, Chrome draws everything (slower, use if something looks off).
import {bundle} from '@remotion/bundler';
import {openBrowser, selectComposition, renderStill, renderMedia} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';
import {makeToSrc, makeCamAt} from './src/timing.ts';

const args = process.argv.slice(2);
const out = path.resolve(args[0] || 'out/video.mp4');
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const stillsDir = opt('--stills');
const noVideo = args.includes('--no-video');
const classic = args.includes('--classic');
const encoderFlag = opt('--encoder');
const encoder = encoderFlag || (args.includes('--software') || process.platform !== 'darwin' ? 'libx264' : 'h264_videotoolbox');
if (encoder !== 'libx264' && encoder !== 'h264_videotoolbox') {
  console.error('encoder must be libx264 or h264_videotoolbox');
  process.exit(1);
}
const venc = encoder === 'libx264'
  ? ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17']
  : ['-c:v', 'h264_videotoolbox', '-b:v', '16M'];
const t0 = Date.now();
const lap = (label) => console.log(`${label.padEnd(14)} ${((Date.now() - t0) / 1000).toFixed(2)}s`);
fs.mkdirSync(path.dirname(out), {recursive: true});

const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
lap('bundled');
const browser = await openBrowser('chrome');
const all = {layer: 'all'};
const comp = await selectComposition({serveUrl, id: 'Intro', puppeteerInstance: browser, inputProps: all});
const n = comp.durationInFrames;

if (stillsDir) {
  fs.mkdirSync(stillsDir, {recursive: true});
  const frames = (opt('--frames') || '').split(',').filter(Boolean).map(Number);
  const list = frames.length ? frames : Array.from({length: 10}, (_, i) => Math.round(((i + 0.5) * n) / 10));
  await Promise.all(list.filter((f) => f < n).map((frame) => renderStill({
    serveUrl, composition: comp, frame, scale: 0.25, puppeteerInstance: browser, inputProps: all,
    output: path.join(stillsDir, `f${String(frame).padStart(5, '0')}.png`),
  })));
  lap('stills');
}

const concurrency = Math.max(2, os.cpus().length - 2);
if (!noVideo && classic) {
  await renderMedia({serveUrl, composition: comp, codec: 'h264', outputLocation: out, puppeteerInstance: browser, inputProps: all,
    concurrency, jpegQuality: 80, hardwareAcceleration: 'if-possible'});
  lap('rendered');
}

if (!noVideo && !classic) {
  // 1. Graphics only, with alpha.
  const gfx = path.join(path.dirname(out), 'graphics.mov');
  const g = {layer: 'graphics'};
  const gcomp = await selectComposition({serveUrl, id: 'Intro', puppeteerInstance: browser, inputProps: g});
  await renderMedia({serveUrl, composition: gcomp, codec: 'prores', proResProfile: '4444', imageFormat: 'png',
    pixelFormat: 'yuva444p10le', outputLocation: gfx, puppeteerInstance: browser, inputProps: g, concurrency, muted: true});
  lap('graphics');

  // 2. Face box for every frame (same math as the video), grouped into runs where it stays put.
  const keep = JSON.parse(fs.readFileSync('src/keep.json', 'utf8'));
  const plan = JSON.parse(fs.readFileSync('src/plan.json', 'utf8'));
  const toSrc = makeToSrc(keep), camAt = makeCamAt(plan.cam);
  const fps = comp.fps, W = comp.width, H = comp.height;
  const even = (v) => v - (v % 2);
  const runs = [];
  for (let f = 0; f < n; f++) {
    const {box: b} = camAt(toSrc(f / fps));
    // Cover the hole fully: round outward to even pixels (the graphics layer hides any spill).
    const x = Math.max(0, even(Math.floor(b.x))), y = Math.max(0, even(Math.floor(b.y)));
    const w = Math.min(W - x, even(Math.ceil(b.x + b.w) - x + 1)), h = Math.min(H - y, even(Math.ceil(b.y + b.h) - y + 1));
    const key = `${x},${y},${w},${h}`;
    const last = runs[runs.length - 1];
    if (last && last.key === key) last.end = f + 1; else runs.push({key, x, y, w, h, start: f, end: f + 1});
  }

  // 3. ffmpeg: place the face in each run's box (cover crop), then lay the graphics on top.
  const parts = runs.map((r, i) => {
    const ar = r.w / r.h;
    const cw = ar < W / H ? even(Math.round(H * ar)) : W, ch = ar < W / H ? H : even(Math.round(W / ar));
    const fit = r.w === W && r.h === H ? 'null' :
      `crop=${cw}:${ch}:${(W - cw) / 2}:${(H - ch) / 2},scale=${r.w}:${r.h},pad=${W}:${H}:${r.x}:${r.y}:white`;
    return `[s${i}]trim=start_frame=${r.start}:end_frame=${r.end},setpts=PTS-STARTPTS,${fit},setsar=1[f${i}]`;
  });
  const fc = `[0:v]fps=${fps},split=${runs.length}${runs.map((_, i) => `[s${i}]`).join('')};` + parts.join(';') +
    `;${runs.map((_, i) => `[f${i}]`).join('')}concat=n=${runs.length}:v=1:a=0,setpts=N/${fps}/TB[face];[1:v]setpts=N/${fps}/TB[gfx];[face][gfx]overlay=format=auto,format=yuv420p[v]`;
  const fcFile = path.join(path.dirname(out), 'compose.txt');
  fs.writeFileSync(fcFile, fc);
  console.log(`encoder ${encoder}`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', 'public/raw.mp4', '-i', gfx, '-/filter_complex', fcFile,
    '-map', '[v]', '-map', '0:a', '-frames:v', String(n), ...venc,
    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], {stdio: 'inherit'});
  lap(`composed (${runs.length} runs)`);
}
await browser.close({silent: true});
