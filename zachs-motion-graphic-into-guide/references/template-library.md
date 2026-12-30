# Template library

`assets/motion-samples.html` holds 61 animated cards. Open it in a browser; tap a card to replay. Live copy (Zach's account): https://claude.ai/artifact/KqtjBWU3j15ntupdEuGhD8

## Templates by section
**Your first picks:** Flow diagram · Numbered steps · Big number · Screen recording (rounded frame, zoom on click, box + arrow) · You on camera (name tag + key word) · Slider (by hand → with AI) · Funnel · Shape kit (circle, square, triangle, arrow, person, cloud, document, message) · Org chart (people + AI agents) · Graphics with your face · Face that moves

**How automations work:** Trigger and action · If / else branch · Loop · Webhook · Schedule · Queue · Parallel tasks · Retry · Human in the loop · Hub and spoke

**Data and numbers:** Bar chart · Line chart · Donut chart · Before and after · KPI tiles · Progress steps · Timeline · Calendar week · Leaderboard · Money saved

**Ideas as drawings:** Balance scale · Lever · Iceberg · Leaky bucket · Stairs · Road map · Puzzle pieces · Magnet · Rocket · Lightbulb

**Video parts:** Intro title · Chapter title · Checklist · Pros vs cons · Myth vs fact · Quote card · Pro tip · Mistake warning · Join call to action ("Join Coding Classmates") · End screen (**do not use unless Zach asks**)

**Screens and AI tools:** AI chat · Prompt box · Code editor · Inbox sorter · Phone alerts · Self-filling sheet · Drag and drop · Before and after · Form to CRM · Page callouts

## Adding a card
Each card is a `<figure>` in `<main>`:
```html
<figure>
<div class="stage"><svg viewBox="0 0 1600 900" role="img" aria-label="...">
<rect width="1600" height="900" class="sb"/>
... content ...
</svg></div>
<figcaption><div><b>Name</b><small>One short sentence.</small></div><button class="play" aria-label="Play Name">▶</button></figcaption>
</figure>
```
Group cards under `<h2>Section</h2>`. IDs inside a card must be unique on the page (prefix them).

## Engine attributes (no new JS needed)
- `data-a="fx@ms"`: fx = `fade | up | pop | draw | wipe | ripple | k`; ms = start delay.
  - `draw` strokes a path/line/rect/circle on. `wipe` grows from 0 width (add class `wl` to grow from the left).
  - `k` = custom keyframes in `data-k='[...]'` (JSON) with `data-d="ms"`. Default transform origin is the element's own center; for a view-box origin use inline `style="transform-box:view-box;transform-origin:Xpx Ypx"`.
  - Note: `fade`/`pop` animate opacity to 1, which overrides an inline `opacity`. For see-through shapes, use a tint color instead of opacity.
- `data-d="ms"` duration override. `data-s="pop|whoosh|click|ding|tick"` sound (sound is off by default).
- `data-count="to@ms@dur[@from]"` on `<text>` counts numbers.
- `data-bar="count,maxLength,x,base,thickness,radius"` with `data-a="grow@ms"` sizes a bar from the card's Nth number (path = up, rect = right). `data-ride="N"` on the number makes it follow the bar. `data-ring="N"` with `data-a="ring@ms"` fills a ring to that percent.
- `data-strike="textId"` on a `<path>` crosses out that text at its real width.
- An arrow drawn as one path (`line M head`) draws the line first, then the head.
- `data-along="pathId@ms@dur"` on `<circle>` moves it along a path.
- `data-cam='[[t,x,y,w,h],...]'` moves a face-cam box (see "Face that moves").
- `data-fit="textId"` on a `<rect>` sizes it around that text with padding.

## Classes (colors come from these)
Fills: `sb` background, `bx` white card + thin gray border, `ab` blue, `tn` light blue, `tr` light gray. Strokes: `ln` black, `la` blue, `lo` white. Text: `t` black, `tm` gray, `to` white (on blue). `fo` white shape on blue. Add `ink` to shapes. Page buttons let you switch color/drawing style/background/sound; his defaults are blue / clean / white / off.

## Remotion scenes

Each card above is a scene type in `assets/remotion-template/src/Intro.tsx` (`SCENE_TYPES`). Names, params, and a one-line `plan.json` example are in `references/scene-catalog.md`. The six original intro scenes (`bigNumber`, `bigStat`, `roadmap`, `bars`, `list`, `steps`) stay as they are; the sample cards that share an idea use their own names (`countUp`, `routeMap`, `barChart`, `numberedSteps`).

## Checks before sharing
Parse every card as XML, check `data-k` is valid JSON, check no duplicate IDs, and estimate text widths so nothing leaves the 1600×900 frame.
