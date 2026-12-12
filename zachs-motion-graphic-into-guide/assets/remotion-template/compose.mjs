// Cut a long edit into short pieces so Chrome and ffmpeg never hold the whole
// timeline. Graphics stretches are rendered on their own. Plain stretches are
// the face video only. Every piece is forced to an exact frame count, then
// concatenated, then loudness-normalized.
import {execFileSync, spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export const CHUNK_FRAMES = 600; // 20s at 30fps. Keeps one ProRes piece small.
const GOP = 15; // cut_pauses.py writes a keyframe every 15 frames.

export const OVERLAY_SCENES = new Set(['onCamera', 'proTip']);

export function needsGraphics(t, camAt, plan, overlayScenes = OVERLAY_SCENES) {
  if (camAt(t).graphic) return true;
  for (const o of plan.overlays || []) {
    if (t >= o.at && t < o.to) return true;
  }
  for (const s of plan.scenes || []) {
    if (t >= s.from && t < s.to && overlayScenes.has(s.type)) return true;
  }
  return false;
}

// flags[i] true means output frame i has graphics. Long graphic runs are split
// so a 10–15 min section is not one ProRes file.
export function planPieces(flags, chunkFrames = CHUNK_FRAMES) {
  const parts = [];
  let cur = null;
  for (let f = 0; f < flags.length; f++) {
    const gfx = !!flags[f];
    if (!cur || cur.gfx !== gfx) {
      cur = {gfx, start: f, end: f + 1};
      parts.push(cur);
    } else cur.end = f + 1;
  }
  const out = [];
  for (const p of parts) {
    if (!p.gfx || p.end - p.start <= chunkFrames) {
      out.push(p);
      continue;
    }
    for (let s = p.start; s < p.end; s += chunkFrames) {
      out.push({gfx: true, start: s, end: Math.min(p.end, s + chunkFrames)});
    }
  }
  return out;
}

export function evenBox(box, W, H) {
  const even = (v) => v - (v % 2);
  const x = Math.max(0, even(Math.floor(box.x)));
  const y = Math.max(0, even(Math.floor(box.y)));
  const w = Math.min(W - x, even(Math.ceil(box.x + box.w) - x + 1));
  const h = Math.min(H - y, even(Math.ceil(box.y + box.h) - y + 1));
  return {x, y, w, h};
}

export function boxRuns(start, end, boxAt) {
  const runs = [];
  for (let f = start; f < end; f++) {
    const b = boxAt(f);
    const key = `${b.x},${b.y},${b.w},${b.h}`;
    const last = runs[runs.length - 1];
    if (last && last.key === key) last.end = f + 1;
    else runs.push({key, ...b, start: f, end: f + 1});
  }
  return runs;
}

export function fitFilter(b, W, H) {
  if (b.w === W && b.h === H) return null;
  const even = (v) => v - (v % 2);
  const ar = b.w / b.h;
  const cw = ar < W / H ? even(Math.round(H * ar)) : W;
  const ch = ar < W / H ? H : even(Math.round(W / ar));
  return `crop=${cw}:${ch}:${(W - cw) / 2}:${(H - ch) / 2},scale=${b.w}:${b.h},pad=${W}:${H}:${b.x}:${b.y}:white`;
}

export function packetCount(file) {
  const out = execFileSync('ffprobe', [
    '-v', 'error', '-count_packets', '-select_streams', 'v:0',
    '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', file,
  ], {encoding: 'utf8'}).trim();
  const n = Number(out);
  if (!Number.isFinite(n)) throw new Error(`could not count frames in ${file}`);
  return n;
}

function hasAudio(file) {
  const out = execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', file,
  ], {encoding: 'utf8'}).trim();
  return out.length > 0;
}

function ffmpeg(args) {
  execFileSync('ffmpeg', ['-hide_banner', '-v', 'error', '-y', ...args], {stdio: 'inherit'});
}

// Trim [start, end) to an exact frame count. Seek to the previous keyframe first;
// if that piece is short or long, decode from the start of the file.
export function extractExact({src, start, end, fps, dest, venc, videoFilters = []}) {
  const count = end - start;
  const audio = hasAudio(src);
  const attempts = [...new Set([start - (start % GOP), 0])];
  let last = -1;
  for (const seek of attempts) {
    const localStart = start - seek;
    const localEnd = end - seek;
    const vf = [`trim=start_frame=${localStart}:end_frame=${localEnd}`, 'setpts=PTS-STARTPTS', ...videoFilters, `fps=${fps}`, 'setsar=1', 'format=yuv420p'].join(',');
    // -ss before -i resets timestamps to 0, so audio trim is relative to the seek.
    const a0 = ((start - seek) / fps).toFixed(6);
    const a1 = ((end - seek) / fps).toFixed(6);
    const args = [];
    if (seek > 0) args.push('-ss', (seek / fps).toFixed(6));
    args.push('-i', src, '-vf', vf, '-frames:v', String(count));
    if (audio) {
      args.push('-af', `atrim=start=${a0}:end=${a1},asetpts=PTS-STARTPTS,aresample=48000`,
        '-c:a', 'aac', '-b:a', '192k', '-ar', '48000');
    } else args.push('-an');
    args.push(...venc, '-pix_fmt', 'yuv420p', dest);
    ffmpeg(args);
    last = packetCount(dest);
    if (last === count) return;
  }
  throw new Error(`piece ${start}-${end} has ${last} frames, wanted ${count}`);
}

export function overlayExact({face, gfx, faceStart, faceEnd, gfxStart, gfxEnd, fps, dest, venc, fit}) {
  const count = faceEnd - faceStart;
  const faceVf = [`trim=start_frame=${faceStart}:end_frame=${faceEnd}`, 'setpts=PTS-STARTPTS', fit, 'setsar=1'].filter(Boolean).join(',');
  const gfxVf = `trim=start_frame=${gfxStart}:end_frame=${gfxEnd},setpts=PTS-STARTPTS,setsar=1`;
  const audio = hasAudio(face);
  const fc = `[0:v]${faceVf}[face];[1:v]${gfxVf}[gfx];[face][gfx]overlay=format=auto,format=yuv420p[v]` +
    (audio ? `;[0:a]atrim=start=${(faceStart / fps).toFixed(6)}:end=${(faceEnd / fps).toFixed(6)},asetpts=PTS-STARTPTS,aresample=48000[a]` : '');
  const fcFile = dest + '.txt';
  fs.writeFileSync(fcFile, fc);
  const args = ['-i', face, '-i', gfx, '-filter_complex_script', fcFile, '-map', '[v]'];
  if (audio) args.push('-map', '[a]', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000');
  else args.push('-an');
  args.push('-frames:v', String(count), ...venc, '-pix_fmt', 'yuv420p', dest);
  try {
    ffmpeg(args);
  } catch (err) {
    // ffmpeg 9 takes -/filter_complex instead of -filter_complex_script.
    const i = args.indexOf('-filter_complex_script');
    args.splice(i, 1, '-/filter_complex');
    ffmpeg(args);
  } finally {
    fs.rmSync(fcFile, {force: true});
  }
  const got = packetCount(dest);
  if (got !== count) throw new Error(`overlay ${faceStart}-${faceEnd} has ${got} frames, wanted ${count}`);
}

export function concatPieces(files, dest) {
  if (files.length === 1) {
    fs.copyFileSync(files[0], dest);
    return;
  }
  const list = dest + '.concat.txt';
  fs.writeFileSync(list, files.map((f) => `file '${f.replace(/'/g, "'\\''")}'`).join('\n') + '\n');
  ffmpeg(['-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', dest]);
  fs.rmSync(list, {force: true});
}

function loudnormJson(stderr) {
  const start = stderr.lastIndexOf('{');
  const end = stderr.lastIndexOf('}');
  if (start < 0 || end < start) return null;
  try {
    return JSON.parse(stderr.slice(start, end + 1));
  } catch {
    return null;
  }
}

// Two-pass EBU loudness to -14 LUFS, true peak -1 dBTP. Video is copied.
export function loudnormFile(input, output) {
  const pass = spawnSync('ffmpeg', [
    '-hide_banner', '-i', input, '-af', 'loudnorm=I=-14:TP=-1:LRA=11:print_format=json', '-f', 'null', '-',
  ], {encoding: 'utf8'});
  const m = loudnormJson(pass.stderr || '');
  if (!m || m.input_i === '-inf' || m.input_i == null) {
    console.log('loudnorm skipped (no measurable sound)');
    if (path.resolve(input) !== path.resolve(output)) fs.copyFileSync(input, output);
    return;
  }
  const af = `loudnorm=I=-14:TP=-1:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true:print_format=summary`;
  const tmp = output + '.loud.mp4';
  ffmpeg(['-i', input, '-af', af, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', tmp]);
  fs.renameSync(tmp, output);
  console.log('loudnorm -14 LUFS, true peak -1 dBTP');
}
