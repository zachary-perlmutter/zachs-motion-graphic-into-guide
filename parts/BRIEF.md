# Brief: 10 motion graphics templates

You are adding 10 new animated sample cards to a motion graphics style library for a YouTube creator who teaches AI automation (5–15 min videos, plus Reels).

## Read first
`../motion-samples.html` (one folder up from this brief) is the existing page. Read ALL of it. It has a tiny animation engine and 12 cards. Copy its patterns exactly. Do NOT edit that file.

## Output
Write ONE file: `parts/part-N.html` (N is given in your task). It contains exactly 10 `<figure>...</figure>` blocks and nothing else (no html/head/body/script/style). I will paste them into `<main>` of the page.

Each figure:
```html
<figure>
<div class="stage"><svg viewBox="0 0 1600 900" role="img" aria-label="...">
<rect width="1600" height="900" class="sb"/>
... content ...
</svg></div>
<figcaption><div><b>Name</b><small>One short sentence.</small></div><button class="play" aria-label="Play Name">▶</button></figcaption>
</figure>
```

## The engine (attributes you can use — no new JavaScript, no new CSS)
- `data-a="fx@ms"` with fx = `fade | up | pop | draw | wipe | ripple | k`. `ms` = start delay.
  - `draw` works on `<path>`, `<line>`, `<polyline>`, `<rect>`, `<circle>` strokes (sets pathLength=1).
  - `wipe` scales X from 0; add class `wl` to grow from the left.
  - `k` = custom keyframes in `data-k='[...]'` (JSON, single-quoted attr) with `data-d="ms"` duration. Use for translate/rotate/scale/opacity moves. Elements get `transform-box:fill-box; transform-origin:center` by default; for view-box origin use inline style like the zoom group in the screen-recording card.
- `data-d="ms"` overrides duration.
- `data-s="pop|whoosh|click|ding|tick"` sound at the same time (sound is off by default; still add them sensibly).
- `data-count="to@ms@dur"` or `"to@ms@dur@from"` on a `<text>`: counts numbers.
- `data-along="pathId@ms@dur"` on a `<circle>`: moves it along a path.
- `data-cam='[[t,x,y,w,h],...]'` face-cam box mover (see "Face that moves" card).
- `data-fit="textId"` on a `<rect>`: sizes the rect to that text plus padding.

## Classes (colors come from these; never hardcode brand colors)
- Fills: `sb` stage bg, `bx` card (white + thin gray border), `ab` accent blue fill, `tn` light blue tint, `tr` light gray track.
- Strokes (no fill): `ln` ink, `la` accent, `lo` white-on-accent.
- Text: `t` ink, `tm` muted gray, `to` white-on-accent. `fo` = white fill for shapes on accent.
- Add `ink` to shapes (harmless in clean mode; keep it for consistency).
- Stroke width override: inline `style="stroke-width:4px"`.
- Fixed neutral colors are OK only for fake app UI or camera placeholders (#111, #f4f4f6, #dcdcdf, #2b2f35, #4a5059 like the existing cards).

## Style rules (the creator chose these — follow strictly)
- White background, black text, ONE accent: blue (via classes). Clean shapes, Inter font. No gradients, no drop shadows, no emoji.
- Simple, like a kid's drawing that explains an idea, but neat. Flat shapes, rounded corners (rx 18–32).
- Text: key words only. Third-grade words for adults. Short labels (1–4 words). Titles 54–64px weight 800; labels 32–48px.
- TEXT MUST FIT. Estimate bold text width ≈ 0.6 × font-size × characters. Keep ≥ 40px padding inside boxes and ≥ 60px from stage edges. Nothing outside 1600×900.
- Motion: things just appear or pop. Use `up` for titles, `pop` for objects, `draw` for lines/arrows, `fade` for small labels. No slide-ins from off screen for text or tags. A slow, smooth move is fine for objects that travel (dots, cursors, face cam).
- Whole animation 2–5 s. Stagger items 150–500 ms apart.
- Person icon: one solid `ab` color, head circle touching the body.
- IDs (clipPath, paths for data-along, text for data-fit) must start with `pN-` (your N) so they never clash.
- Use believable sample text about AI, automation, business, leads, email, CRM, hours saved, etc. Made-up numbers are fine.

## Before you finish
1. Check every `<svg>` parses as XML, e.g. with python: extract each `<figure>` and `xml.etree.ElementTree.fromstring` it (wrap in a root). Fix any errors.
2. Check each `data-k` value is valid JSON.
3. Re-read each card and confirm text fits its box using the width estimate.
4. Reply with only: the file path and the 10 card names, one line each.
