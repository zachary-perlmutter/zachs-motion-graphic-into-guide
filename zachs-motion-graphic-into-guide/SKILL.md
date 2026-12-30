---
name: zachs-motion-graphic-into-guide
description: Zach's motion graphics style and video-editing workflow for his YouTube videos and Reels about AI automation (Coding Classmates). Use whenever making, editing or reviewing motion graphics, animated explainers, templates, or video edits for Zach — e.g. "add motion graphics to my video", "make a template for X", "edit my intro", "cut the pauses", "make a graphic that shows Y". Covers his brand look (white, black, one blue, Inter, clean shapes), 61 ready templates, the Remotion setup for putting graphics over his face footage, and the transcribe → cut pauses → place graphics → render pipeline.
---

# Zach's motion graphics + intro guide

Zach teaches AI automation (5–15 min YouTube videos, plus Reels). AI makes his videos from raw talking-head recordings; he does not edit by hand. He knows software well but not video terms — explain in plain words, at a third-grade reading level for adults.

## Files in this skill
- `references/style-guide.md` — **read first, every time.** His look and every rule he has given (colors, motion, layout, what he disliked).
- `references/template-library.md` — the 61 templates by section, and how the sample engine works.
- `references/scene-catalog.md` — every Remotion scene type: name, look, params, and a minimal `plan.json` example. Drop one into `src/plan.json` without writing a component.
- `references/video-workflow.md` — step-by-step: transcribe, find the section, cut pauses, map words to graphics, render, check.
- `assets/motion-samples.html` — the live template library (one HTML page, 61 animated cards). Copy patterns from it.
- `assets/remotion-template/` — Remotion project that puts graphics over his face video, with a moving face box. `src/plan.json` is his real 50-second intro as a worked example; `src/Intro.tsx` holds the scene templates.
- `scripts/transcribe.py` — word-level timestamps (faster-whisper, runs locally; `--max 90` for intros).
- `scripts/cut_pauses.py` — finds every quiet pause, cuts it, writes `keep.json` for timing.
- `assets/remotion-template/render.mjs` — test frames + full video in one process. Add `"format": "vertical"` to `plan.json` (or pass `--vertical`) for 1080×1920 Reels.
- `scripts/check_video.py` — length, sound, contact sheet and word sync in one step.
- `references/speed-notes.md` — what was tried to make the flow faster, and what is left.

## Two kinds of jobs

**A. New template or graphic** (no video): add a `<figure>` card to `assets/motion-samples.html` (or a copy) using the engine in `references/template-library.md`. Follow the style guide. Publish/share it so he can tap to play and mark things up.

**B. Edit a video with graphics**: follow `references/video-workflow.md`. In short:
1. Transcribe with word times. Find the part he asked for (e.g. intro = who he is, what he's done, why join).
2. Cut every quiet pause (he hates low points / breaths). Jump cuts are fine.
3. For each idea he says, pick a template and time it to the exact word.
4. Write `src/plan.json` (no code). For a Reel, set `"format": "vertical"`. Render with `render.mjs`, check with `check_video.py`.
Use the 4-command fast path in the workflow file (~30 s of computer time for a 50 s intro). Don't add extra steps.

## Things to always do
- Never download other people's viral clips to put in his videos (copyright strikes). For eye-catching hooks use AI-made clips, free stock (Pexels/Pixabay), or a motion graphic. He wants a very eye-catching moment in the first ~3 seconds.
- Keep his video private: run transcription and rendering on his Mac; do not upload his footage without asking.
- Ask before installing tools or spending credits.
- Say what you could not check (e.g. "I haven't watched it play").
- Do not put the end screen (`endScreen`) in a video unless Zach asks. He has no YouTube end screens set up. The scene stays in the library.
- No label may spill out of its box. Node boxes grow to the words. Words inside bars shrink to fit. `node check-labels.mjs` in the Remotion project fails if any of the 67 scenes clips a long label.
