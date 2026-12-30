// Bundle once, open Chrome once, render test frames, then the video.
// Usage: node render.mjs OUT.mp4 [--stills DIR] [--frames 60,300] [--no-video] [--classic]
//        [--software] [--encoder libx264|h264_videotoolbox] [--vertical]
// plan.json "format": "vertical" (or --vertical) renders 1080×1920. Omit both for 1920×1080.
// Final encode: h264_videotoolbox on macOS, libx264 everywhere else. --software forces libx264.
//
// Fast path (default): Chrome draws only the stretches that have graphics, in pieces of at most
// 20s, with a see-through hole for the face box (ProRes 4444 with alpha). ffmpeg composites each
// piece on its own, passes plain talking-head stretches through without Chrome, forces every piece
// to an exact frame count, concatenates, then loudness-normalizes to -14 LUFS / -1 dBTP.
// A 10–15 min video never holds the whole timeline in one filter graph.
// --classic: the old way, Chrome draws everything (slower, use if something looks off).
import {bundle} from '@remotion/bundler';
import {openBrowser, selectComposition, renderStill, renderMedia} from '@remotion/renderer';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';
import {makeToOut, planToOut, makeCamAt} from './src/timing.ts';
import {readFormat} from './src/format.ts';
import {
  needsGraphics, planPieces, evenBox, boxRuns, fitFilter,
  extractExact, overlayExact, concatPieces, muxSourceAudio, loudnormFile, assertLength, packetCount,
} from './compose.mjs';

const args = process.argv.slice(2);
const out = path.resolve(args[0] || 'out/video.mp4');
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const stillsDir = opt('--stills');
const noVideo = args.includes('--no-video');
const classic = args.includes('--classic');
const encoderFlag = opt('--encoder');
const planPreview = JSON.parse(fs.readFileSync('src/plan.json', 'utf8'));
const format = args.includes('--vertical') ? 'vertical' : readFormat(planPreview.format);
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
const all = {layer: 'all', format};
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
  const plain = out + '.noloud.mp4';
  await renderMedia({serveUrl, composition: comp, codec: 'h264', outputLocation: plain, puppeteerInstance: browser, inputProps: all,
    concurrency, jpegQuality: 80, hardwareAcceleration: 'if-possible'});
  loudnormFile(plain, out);
  fs.rmSync(plain, {force: true});
  lap('rendered');
}

if (!noVideo && !classic) {
  const keep = JSON.parse(fs.readFileSync('src/keep.json', 'utf8'));
  const plan = planToOut(JSON.parse(fs.readFileSync('src/plan.json', 'utf8')), makeToOut(keep));
  const camAt = makeCamAt(plan.cam, format);
  const fps = comp.fps, W = comp.width, H = comp.height;
  const flags = [];
  for (let f = 0; f < n; f++) flags.push(needsGraphics(f / fps, camAt, plan));
  const pieces = planPieces(flags);
  const gfxFrames = flags.filter(Boolean).length;
  console.log(`encoder ${encoder}; ${pieces.length} pieces, ${gfxFrames}/${n} graphics frames`);

  const dir = path.join(path.dirname(out), 'pieces');
  fs.rmSync(dir, {recursive: true, force: true});
  fs.mkdirSync(dir, {recursive: true});
  const g = {layer: 'graphics', format};
  const gcomp = pieces.some((p) => p.gfx)
    ? await selectComposition({serveUrl, id: 'Intro', puppeteerInstance: browser, inputProps: g})
    : null;
  const files = [];
  let pi = 0;
  const raw = 'public/raw.mp4';
  if (!fs.existsSync(raw)) throw new Error('missing public/raw.mp4');
  const rawFrames = packetCount(raw);
  if (Math.abs(rawFrames - n) > 1) throw new Error(`edit is ${n} frames but source raw.mp4 is ${rawFrames}`);
  try {
    for (const piece of pieces) {
      const count = piece.end - piece.start;
      if (!piece.gfx) {
        const dest = path.join(dir, `p${String(pi++).padStart(4, '0')}.mp4`);
        extractExact({src: raw, start: piece.start, end: piece.end, fps, dest, venc,
          videoFilters: format === 'vertical' ? ['scale=1080:1920:force_original_aspect_ratio=increase', 'crop=1080:1920'] : []});
        files.push({file: dest, frames: count, fps});
        console.log(`plain    ${piece.start}-${piece.end} (${count}f)`);
        continue;
      }
      const gfx = path.join(dir, 'gfx.mov');
      const face = path.join(dir, 'face.mp4');
      await renderMedia({serveUrl, composition: gcomp, codec: 'prores', proResProfile: '4444', imageFormat: 'png',
        pixelFormat: 'yuva444p10le', outputLocation: gfx, puppeteerInstance: browser, inputProps: g, concurrency, muted: true,
        frameRange: [piece.start, piece.end - 1]});
      const rendered = packetCount(gfx);
      if (rendered !== count) throw new Error(`graphics ${piece.start}-${piece.end} rendered ${rendered} frames, wanted ${count}`);
      extractExact({src: raw, start: piece.start, end: piece.end, fps, dest: face, venc});
      const runs = boxRuns(piece.start, piece.end, (f) => evenBox(camAt(f / fps).box, W, H));
      for (const run of runs) {
        const dest = path.join(dir, `p${String(pi++).padStart(4, '0')}.mp4`);
        const local0 = run.start - piece.start;
        const local1 = run.end - piece.start;
        overlayExact({face, gfx, faceStart: local0, faceEnd: local1, gfxStart: local0, gfxEnd: local1, fps, dest, venc, fit: fitFilter(run, W, H)});
        files.push({file: dest, frames: run.end - run.start, fps});
      }
      fs.rmSync(gfx, {force: true});
      fs.rmSync(face, {force: true});
      console.log(`graphics ${piece.start}-${piece.end} (${count}f, ${runs.length} box runs)`);
    }
    const sum = files.reduce((total, f) => total + packetCount(f.file), 0);
    if (sum !== n) throw new Error(`pieces add up to ${sum} frames, video is ${n}`);
    const joined = path.join(dir, 'joined.mp4');
    concatPieces(files, joined);
    if (packetCount(joined) !== n) throw new Error(`concat frame count is not ${n}`);
    const withAudio = path.join(dir, 'with-audio.mp4');
    muxSourceAudio({video: joined, raw, frames: n, fps, dest: withAudio});
    loudnormFile(withAudio, out);
    assertLength(out, n, fps);
    fs.rmSync(dir, {recursive: true, force: true});
  } catch (err) {
    console.error(`pieces kept in ${dir}`);
    throw err;
  }
  lap(`composed (${pieces.length} pieces)`);
}
await browser.close({silent: true});
