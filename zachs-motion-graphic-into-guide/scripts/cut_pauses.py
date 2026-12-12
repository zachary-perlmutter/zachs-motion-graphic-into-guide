"""Cut every quiet pause from a section of a video.

Usage: python3 cut_pauses.py INPUT.mp4 AUDIO.wav START END PROJECT_DIR
         [--db -35] [--min 0.2] [--pad 0.06] [--software]
         [--encoder libx264|h264_videotoolbox]
- AUDIO.wav: 16 kHz mono audio of INPUT (from transcribe.py).
- START/END: the section to keep, in seconds of the original video.
Finds runs of 20 ms windows quieter than --db (RMS) lasting >= --min seconds,
keeps --pad seconds of air on each side, then writes:
  PROJECT_DIR/public/raw.mp4   the section with pauses removed (30 fps)
  PROJECT_DIR/src/keep.json    kept [start, end] spans, in original seconds
Needs ffmpeg and numpy.
Encoder: h264_videotoolbox on macOS, libx264 on Linux and other systems.
--software (or --encoder libx264) forces libx264. The Mac hardware path is unchanged
when you pass neither flag.
"""
import argparse, json, os, platform, subprocess, wave
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("input"); ap.add_argument("audio")
ap.add_argument("start", type=float); ap.add_argument("end", type=float)
ap.add_argument("project")
ap.add_argument("--db", type=float, default=-35)
ap.add_argument("--min", type=float, default=0.2)
ap.add_argument("--pad", type=float, default=0.06)
ap.add_argument("--software", action="store_true")
ap.add_argument("--encoder", choices=["libx264", "h264_videotoolbox"])
a = ap.parse_args()

def video_encoder():
    if a.software or a.encoder == "libx264" or (a.encoder is None and platform.system() != "Darwin"):
        return ["-c:v", "libx264", "-crf", "17", "-preset", "veryfast"]
    return ["-c:v", "h264_videotoolbox", "-b:v", "14M"]

w = wave.open(a.audio)
sr = w.getframerate()
w.setpos(int(a.start * sr))
x = np.frombuffer(w.readframes(int((a.end - a.start) * sr)), dtype=np.int16).astype(np.float32) / 32768
hop = int(0.02 * sr)
n = len(x) // hop
db = 20 * np.log10(np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(axis=1)) + 1e-9)

runs, s = [], None
for i, quiet in enumerate(list(db < a.db) + [False]):
    if quiet and s is None:
        s = i
    if not quiet and s is not None:
        if (i - s) * 0.02 >= a.min:
            runs.append((a.start + s * 0.02, a.start + i * 0.02))
        s = None

cuts = []
for rs, re_ in runs:
    cs = rs if rs <= a.start else rs + a.pad
    ce = re_ - a.pad if re_ < a.end - 0.02 else re_
    if ce - cs >= 0.08:
        cuts.append((cs, ce))

keep, t = [], a.start
for cs, ce in cuts:
    if cs > t:
        keep.append([round(t, 3), round(cs, 3)])
    t = ce
if a.end > t:
    keep.append([round(t, 3), round(a.end, 3)])

os.makedirs(os.path.join(a.project, "public"), exist_ok=True)
os.makedirs(os.path.join(a.project, "src"), exist_ok=True)
json.dump(keep, open(os.path.join(a.project, "src", "keep.json"), "w"))

# Decode only the section (seek before input); trim times are relative to START.
parts, labels = [], ""
for i, (ks, ke) in enumerate(keep):
    rs, re_ = ks - a.start, ke - a.start
    d = re_ - rs
    parts.append(f"[0:v]trim={rs:.3f}:{re_:.3f},setpts=PTS-STARTPTS[v{i}];"
                 f"[0:a]atrim={rs:.3f}:{re_:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st={max(0, d - 0.01):.3f}:d=0.01[a{i}]")
    labels += f"[v{i}][a{i}]"
fc = ";".join(parts) + f";{labels}concat=n={len(keep)}:v=1:a=1[vc][a];[vc]fps=30[v]"
venc = video_encoder()
out = os.path.join(a.project, "public", "raw.mp4")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a.start), "-t", str(a.end - a.start + 0.5), "-i", a.input,
                "-filter_complex", fc, "-map", "[v]", "-map", "[a]", *venc, "-g", "15",
                "-c:a", "aac", "-b:a", "192k", out], check=True)

removed = sum(ce - cs for cs, ce in cuts)
print(f"{len(cuts)} pauses cut, {removed:.2f}s removed, new length {sum(e - s for s, e in keep):.2f}s")
print(f"wrote {out} and src/keep.json")
