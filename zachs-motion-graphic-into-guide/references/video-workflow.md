# Video workflow (raw recording → edited section with graphics)

Tools (ask before installing): ffmpeg, Python with `faster-whisper` (small.en model, ~300 MB), Node + Remotion (~200 MB). All run locally.

Fast path = **4 commands**, about 38 s of computer time for a 50 s intro on an M5 Pro
(the first version took 81 s and ~15 separate steps). Don't add extra steps between them.

## 1. Transcribe only what you need
```bash
python3 scripts/transcribe.py INPUT.mp4 work/ --max 90
```
`--max 90` = only the first 90 s (an intro lives there; drop it for other sections). Greedy decoding (`--beam 1`, default) is 2x faster with the same words and timings. Prints each line with times; writes `work/transcript.json` and `work/audio.wav`. His raw videos so far: 1920×1080 60 fps, him talking to camera — no need to look at frames unless the setup is new.

## 2. Find the section, cut every pause
Read the transcript. Intro = "who I am, what I've done, why join" (≈30–60 s). End on a finished sentence. Then:
```bash
cp -R assets/remotion-template PROJECT && (cd PROJECT && npm install)   # first time only
python3 scripts/cut_pauses.py INPUT.mp4 work/audio.wav START END PROJECT/
```
Cuts every run ≥ 0.2 s quieter than −35 dB, keeps 0.06 s of air each side, writes `PROJECT/public/raw.mp4` (30 fps) and `PROJECT/src/keep.json`. The video encoder is `h264_videotoolbox` on macOS and `libx264` on Linux. Pass `--software` or `--encoder libx264` to force the software encoder; pass `--encoder h264_videotoolbox` to force the Mac hardware encoder. The Mac fast path is unchanged when you pass neither flag.

## 3. Plan and write the graphics
Make a table: time (original seconds) · what he says · graphic. One idea per graphic, from the template library. Mix layouts:
- Full face + overlay (name tag at his name; key-word card for short punchy lines).
- Graphic full screen + face in rounded corner box for numbers, roadmaps, charts.
- Face box on the right half when a list fills the left side.
Write it as `PROJECT/src/plan.json` — no code. A 50 s intro is ~20 lines (the old way was ~130 lines of code).
All times are **original-video seconds** (word starts from transcript.json); cuts never break sync.
- `format`: omit it (or `"wide"`) for 1920×1080. `"vertical"` makes a 1080×1920 Reel.
- `cam`: `[[time, "full" | "corner" | "right"], ...]` — where his face box goes (moves over 0.45 s). On a vertical plan, `corner` and `right` (and `split`) put his face in the rounded card under the graphic.
- `overlays` (on top of his face): `{"type":"name","at","to","title","sub"}`, `{"type":"word","at","to","text"}`. On a Reel you can also use `{"type":"caption","at","to","text"}` for one word between the graphic and the face card.
- `scenes` (full screen, face in the box), each `{"type", "from", "to", ...}`; every `[text, time]` pair pops in at that time:
  - `bigNumber`: `label [text,t]`, `prefix`, `value`, `at` (counts up), `underline t`, `chips [[text,t,blue?]]`
  - `bigStat`: `value "1%"`, `at`, `lines [[text,t]]`, `stairs t`
  - `roadmap`: `title`, `road t`, `progress [t,dur]`, `stops` (3 keep the original spots; more are spread along the same road), `goal [text,t]`
  - `bars`: `title`, `axis t`, `bars [[label,height(≤360),t,blue?]]`, `note [text,t]`
  - `list`: `title`, `items [[text,t,blue?]]` (4 rows use the original spacing; more rows shrink to fit, and stay left of the right-hand face box)
  - `steps`: `title`, `items [[text,t]]` (4 steps use the original spacing; more steps shrink to fit)
The worked example in `src/plan.json` is his real intro. Every sample card is already a scene type — pick it from `references/scene-catalog.md` and put it in `scenes` (or, for `onCamera` and `proTip`, it draws on top of a full-screen face). Times are original-video seconds. Omit `start` and the sample motion begins at `from`. `title`, `texts`, and `counts` replace the sample copy. `fit` defaults to scaling the card out of the face box (`"none"` keeps the full-bleed sample). Need a kind of scene that is not in the catalog? Add one component to `SCENE_TYPES` in `src/Intro.tsx` (copy the look from the template library), then use it from the plan. Keep content out of the face box: corner box covers x>1150, y>540 (1600×900 scene space); right box covers x>860.

## 4. Render (test frames + video in one process)
```bash
cd PROJECT && node render.mjs out/video.mp4 --stills out/stills
```
Bundles once, opens Chrome once, renders 10 test frames, then the video. Fast path: Chrome draws only the stretches that actually show a graphic or an overlay, in pieces of about 20 seconds, with a see-through hole for his face. ffmpeg composites each piece on its own (so a 10–15 min video is not one giant graph), cuts the plain talking-head stretches straight through, and locks every piece to an exact frame count before concatenating. The final H.264 encoder matches the pause cut: `h264_videotoolbox` on macOS, `libx264` otherwise (`--software` or `--encoder` to override). After the picture is assembled, the audio is the source track from `public/raw.mp4` (not a splice of each piece), then normalized to **−14 LUFS** with a true peak of **−1 dBTP**. The render checks that the finished file has the same frame count as the edit and that the audio is still there. If that check fails, the render stops. Do not add `endScreen` unless Zach asks. To look at frames first: add `--no-video`. If anything looks off, `--classic` renders the old all-in-Chrome way (slower, same look) and still runs the loudness step. To see every scene in order (no face video): `node render-gallery.mjs` writes a still of each card to `gallery-stills/`. For Reels: `node render-gallery.mjs --vertical` writes `gallery-stills-vertical/`. Render a vertical video with `"format": "vertical"` in the plan, or `node render.mjs out/video.mp4 --vertical`.

## 5. Check (one command, runs in parallel)
```bash
python3 scripts/check_video.py PROJECT/out/video.mp4 PROJECT work/check --words zach,disney,roadmap
```
Prints length and sound level, writes a contact sheet (`work/check/sheet.jpg`, look at it once), and re-transcribes the output mapping chosen words back to original time — compare against your plan (should be within ~0.1 s). Tell him what you checked and that you haven't watched it end to end.

## Where the time goes (50 s intro, M5 Pro)
transcribe 5 s · cut pauses 5 s · test frames + graphics + face 16 s · check 3 s = **~30 s** (first version: 81 s, ~15 steps, ~130 lines of code to write).
