"""Transcribe a video with word-level timestamps (runs locally).

Usage: python3 transcribe.py INPUT.mp4 WORKDIR [--max SECONDS] [--model small.en] [--beam 1]
- --max: only transcribe the first N seconds (an intro lives in the first ~90 s). Default: whole file.
- --beam 1 (greedy) is ~2x faster than beam 5 with the same words and timings (checked: max 0.18 s apart).
Writes WORKDIR/audio.wav (16 kHz mono, whole file, for cut_pauses.py) and WORKDIR/transcript.json:
  [{"start", "end", "text", "words": [[start, end, word], ...]}, ...]
Needs ffmpeg and `pip install faster-whisper`.
"""
import argparse, json, os, subprocess, warnings

warnings.filterwarnings("ignore")
ap = argparse.ArgumentParser()
ap.add_argument("input")
ap.add_argument("workdir")
ap.add_argument("--model", default="small.en")
ap.add_argument("--max", type=float, default=0)
ap.add_argument("--beam", type=int, default=1)
a = ap.parse_args()
os.makedirs(a.workdir, exist_ok=True)
wav = os.path.join(a.workdir, "audio.wav")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.input, "-ac", "1", "-ar", "16000", wav], check=True)

import numpy as np
from faster_whisper import WhisperModel
from faster_whisper.audio import decode_audio

audio = decode_audio(wav, sampling_rate=16000)
if a.max:
    audio = audio[: int(a.max * 16000)]
model = WhisperModel(a.model, device="cpu", compute_type="int8", cpu_threads=max(4, (os.cpu_count() or 8) - 2))
segs, _ = model.transcribe(audio, word_timestamps=True, beam_size=a.beam)
out = []
for s in segs:
    out.append({"start": s.start, "end": s.end, "text": s.text,
                "words": [[w.start, w.end, w.word] for w in s.words]})
    print(f"[{s.start:7.2f}-{s.end:7.2f}]{s.text}")
json.dump(out, open(os.path.join(a.workdir, "transcript.json"), "w"))
