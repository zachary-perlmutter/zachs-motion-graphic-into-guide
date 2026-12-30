# Zach's motion graphics + AI video editing

Turns raw talking-head recordings into edited videos with clean motion graphics (white, black, one blue #0a5cd8, Inter).

- `zachs-motion-graphic-into-guide/` — the Claude skill: style guide, template library, fast 4-command video workflow, scripts, Remotion template.
- `motion-samples.html` — the 61-card motion graphics template library (open in a browser, tap to play).
- `intro-edit/` — the first real edit (Coding Classmates intro) in Remotion.
- `speedup/` — timing scripts and ideas used to make the flow 2.7x faster.
- `parts/` — raw output from the 5 helpers that drew the 50 extra templates.

Videos are not stored here. Run `npm install` in a Remotion project before rendering.

Vertical Reels: set `"format": "vertical"` in `plan.json`, or run `node render.mjs out/reel.mp4 --vertical`. Preview every scene with `node render-gallery.mjs --vertical`.
