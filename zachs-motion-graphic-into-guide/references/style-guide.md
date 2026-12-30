# Zach's style guide

Goal: a look people recognize as "Zach's brand." Inspired by Apple/Tesla simplicity, Alex Hormozi's simple concept drawings, Nick Saraev. He knows what he likes when he sees it — show samples, then adjust.

## Colors
- Background: **white**. Text: **black** (#0b0b0b). Muted text: #6b6b6b.
- One accent: **blue #0a5cd8** (from his Coding Classmates logo: yellow owl on blue).
- Light blue tint: #9dbeef (40% blue on white). Light gray track/bars: #e2e2e2.
- **Always contrast text with its background**: white text on blue, black on white. Never black on blue.
- No gradients, no drop shadows, no emoji, no other colors (fake app UI and camera placeholders may use neutral grays).

## Type
- Inter only. Titles 54–66px weight 800. Labels 32–48px weight 600–700 (on a 1600×900 canvas).
- Key words only. 1–4 words per label. Third-grade words for adults.
- Text must fit with room to spare: estimate bold width ≈ 0.6 × font size × characters. Keep ≥ 40px padding inside boxes (he called out text "too close to the border").

## Shapes
- **Clean** (not hand-drawn). Flat fills, rounded corners (radius 18–32).
- Simple kid-drawing ideas, drawn neatly (scale, iceberg, bucket, rocket…). Make them look like the real thing, not boxy (he rejected a boxy iceberg).
- Person icon: one solid blue shape, head touching the body. Never half filled, half outlined.
- Bars and stairs: **flat bottoms sitting on the baseline**, rounded tops only, **gaps between them**. Stacked blocks never touch.
- Arrows: arrowhead at the **end** of a line, not the middle. Lines stop short of boxes; never touch them.
- Water should look like water (wavy edge, flowing stream), not dots.
- No extra lines that aren't needed (he removed a stray outline and a double wave line).

## Motion
- Mix: calm base, punchy on key moments.
- Things **just appear** (quick fade) or **pop** (small overshoot). Name tags and key-word cards just appear — no slide-ins, no wipes.
- Lines/arrows draw on. Numbers count up.
- Travelling dots/cursors move slowly and smoothly (he said a loop dot was "too fast").
- Each graphic: 2–5 s; stagger items 150–500 ms.
- Sound effects: **off** by default.

## Face (camera) layouts
- Full screen face with overlays (name tag bottom-left, key-word blue card bottom center).
- Graphic full screen with his face in a **rounded box, bottom-right**, white border, **no shadow**.
- Face box can move between spots (bottom-right → right half → bottom-left) as graphics change.

## Vertical Reels (1080×1920)
- Set `"format": "vertical"` in `plan.json`. Leave it out for the usual 1920×1080 video.
- Keep words out of the top ~250px, the bottom ~20%, and the right-side icon column.
- Default reel layout: graphic on top, then a one-line caption, then his face in a rounded card. `cam` value `corner`, `right`, or `split` all use that card. `full` is full-screen face.
- End-of-video call to action: move `cam` from the card to `full`. The card grows to fill the frame.
- Captions: `{"type":"caption","at","to","text"}` sits between the graphic and the face card. `word` overlays move into that same band.
- Type on a phone is larger and stacked. Do not shrink a 16:9 board into the tall frame.

## Editing
- Cut **every** quiet pause and breath ("I don't like any low points"). Jump cuts are fine.
- First ~3 seconds need a very eye-catching moment (hook). Use AI-made, free-stock, or motion-graphic hooks — never ripped viral clips.
- Graphics land on the exact word they illustrate.

## Name tag
"Zach" (800) / "AI automation" (gray) on a white card with a thin black border and a blue dot.
