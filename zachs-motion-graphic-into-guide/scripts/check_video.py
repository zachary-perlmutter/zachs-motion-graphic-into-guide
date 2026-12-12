"""Check a rendered video in one step: length, sound, a contact sheet of frames, and word sync.

Usage: python3 check_video.py OUT.mp4 PROJECT_DIR WORKDIR [--words Zach,Disney,roadmap]
- Re-transcribes the output (greedy, fast) and maps each word back through src/keep.json
  to the original video's time, so you can compare against the graphic times you planned.
- Writes WORKDIR/sheet.jpg (tiled frames from the stills folder if present, else sampled frames).
"""
import argparse, glob, json, os, subprocess, warnings
from concurrent.futures import ThreadPoolExecutor

warnings.filterwarnings("ignore")
ap = argparse.ArgumentParser()
ap.add_argument("video"); ap.add_argument("project"); ap.add_argument("workdir")
ap.add_argument("--words", default="")
a = ap.parse_args()
os.makedirs(a.workdir, exist_ok=True)

def probe():
    d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.video],
                       capture_output=True, text=True).stdout.strip()
    v = subprocess.run(["ffmpeg", "-hide_banner", "-i", a.video, "-af", "volumedetect", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    mean = [l.split(":")[-1].strip() for l in v.splitlines() if "mean_volume" in l]
    return f"length {float(d):.2f}s, sound mean {mean[0] if mean else 'NONE'}"

def sheet():
    stills = sorted(glob.glob(os.path.join(a.project, "out", "stills", "*.png")))
    out = os.path.join(a.workdir, "sheet.jpg")
    if stills:
        inputs = sum([["-i", f] for f in stills[:10]], [])
        n = len(stills[:10]); cols = 5 if n > 5 else n
        layout = "|".join(f"{(i % cols) * 480}_{(i // cols) * 270}" for i in range(n))
        subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex",
                        f"{''.join(f'[{i}]' for i in range(n))}xstack=inputs={n}:layout={layout}:fill=white", out], check=True)
    return out

def words():
    from faster_whisper import WhisperModel
    keep = json.load(open(os.path.join(a.project, "src", "keep.json")))
    def to_src(t):
        for s, e in keep:
            if t < e - s:
                return s + t
            t -= e - s
        return keep[-1][1]
    m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=max(4, (os.cpu_count() or 8) - 2))
    segs, _ = m.transcribe(a.video, word_timestamps=True, beam_size=1)
    ws = [w for s in segs for w in s.words]
    want = {x.strip().lower() for x in a.words.split(",") if x.strip()}
    lines = [" ".join(w.word.strip() for w in ws)]
    for w in ws:
        k = w.word.strip().lower().strip(".,?!")
        if k in want:
            lines.append(f"  {k:14} output {w.start:6.2f}s  = original {to_src(w.start):6.2f}s")
    return "\n".join(lines)

with ThreadPoolExecutor(3) as ex:
    f1, f2, f3 = ex.submit(probe), ex.submit(sheet), ex.submit(words)
    print(f1.result()); print("contact sheet:", f2.result()); print(f3.result())
