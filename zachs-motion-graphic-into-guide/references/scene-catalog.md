# Remotion scene catalog

Every card in `assets/motion-samples.html` has a scene type you can drop into `src/plan.json`. The six original intro scenes (`bigNumber`, `bigStat`, `roadmap`, `bars`, `list`, `steps`) are unchanged and listed first. Times are **original-video seconds**, the same clock as the worked example in `src/plan.json`.

## How a library scene plays

- `from` / `to`: when the scene is on screen (original-video seconds).
- The sample motion starts at `start`. If you omit `start`, it starts at `from`. Built-in delays (a box that pops 0.5s into the sample) are measured from `start` in finished-video time, so a pause cut never skips part of a graphic.
- `title`: replaces the headline.
- `texts`: array of strings, index-aligned with the defaults below. A shorter array overrides only the leading slots. Each entry replaces that text exactly, including a leading space on slots that are a tail after a bold number.
- `counts`: the numbers that count up (or down), in order. `countFrom`, `countAt` (original-video seconds), and `countDur` (seconds) override the start value, the moment the count begins, and how long it takes. In `barChart`, `leaderboard`, and `donut`, the bars and the ring are sized from these numbers (the donut is a percent, 0-100).
- `beats`: optional array of original-video seconds, one per animated element in the order they appear in the sample. Omit it to keep the sample's stagger. `null` in a slot keeps that element's sample delay.
- `fit`: `"auto"` (default) scales the card so it stays out of the face box. `corner` keeps clear of x>1150, y>540. `right` keeps clear of x>860. `"none"` leaves the full 1600×900 sample (the face box may cover a corner). Cards that already sit outside the corner box are not scaled on `corner`.
- `faceCorner` and `onCamera` / `proTip` draw a gray stand-in for the camera in the gallery. In a real edit the stand-in is hidden and the footage shows through. `onCamera` and `proTip` are overlays: they render on top of a full-screen face (`cam` layout `full`). Other scenes render only while the face is in `corner` or `right`, same as the original intro scenes.
- `faceMoves` is the sample of a moving face box. It does not drive the real camera. Move the real box with `cam` in the plan, and use the other scenes for the graphics.
- Sound effects from the HTML sample are not rendered. They stay off.
- A label stays inside its box. Chips and hub nodes grow to the words, up to the box next door. Words in bars, panels, and badges shrink until they fit. `node check-labels.mjs` in `assets/remotion-template` loads every scene, wide and tall, with a long label and fails if any word is clipped.
- Gallery stills (full 1600×900, no face crop) live in `assets/remotion-template/gallery-stills/`. The `Gallery` composition plays every scene in order, including the six original ones.
- Vertical stills (1080×1920, graphic on top, face card below) live in `assets/remotion-template/gallery-stills-vertical/`. Render them with `node render-gallery.mjs --vertical`.

## Vertical mode

Put `"format": "vertical"` at the top of `plan.json`, or pass `--vertical` to `render.mjs`. The frame becomes 1080×1920. Every scene type has its own tall layout: bigger type, stacked rows, and content kept in the top band so the face card does not cover it.

- `cam`: `full` is full-screen face. `corner`, `right`, and `split` put the face in the rounded card under the graphic. A change from the card to `full` is the end-of-video move.
- Overlays: `name`, `word`, and `caption`. On a vertical frame, `caption` and `word` sit between the graphic and the face card.
- 16:9 plans with no `format` field render exactly as before.

Style notes vs the HTML sample: window traffic lights are neutral grays (no extra colors), the screen-recording drop shadow is gone, the code editor is Inter (not a monospace font) on `#0b0b0b`, and track gray `.tr` is the sample's 14% ink mix `#dddddd`.

## Original intro scenes

These are the scenes already used by `src/plan.json`. Their params are absolute original-video seconds. Do not rename them.

### `bigNumber`

Big count with a label, an underline, and chips.

```json
{"type":"bigNumber","from":2.6,"to":7.9,"label":["Made in my career",3.05],"prefix":"$","value":750000,"at":2.84,"underline":4.0,"chips":[["Software",5.48],["Automations",6.08,true]]}
```

### `bigStat`

One huge stat, two lines, and a rising stair line.

```json
{"type":"bigStat","from":12.8,"to":16.2,"value":"1%","at":13.58,"lines":[["better",14.28],["every day",14.64]],"stairs":14.7}
```

### `roadmap`

A road, stops, and a goal flag. Three stops use the original spots. More stops spread along the same road, leaving the end for the flag.

```json
{"type":"roadmap","from":16.2,"to":27,"title":["Your roadmap",18.9],"road":19.24,"progress":[22.4,3.7],"stops":[["Start",19.3],["Tools",20.7],["Automations",21.9]],"goal":["First client",26.14]}
```

### `bars`

Bars that grow from a shared baseline. Height is pixels, max about 360.

```json
{"type":"bars","from":27,"to":31.4,"title":["Your first client pays",27.1],"axis":27.2,"bars":[["$5K",120,27.86],["$10K",240,28.36],["$15K",360,29.08,true]],"note":["per job",29.7]}
```

### `list`

Rows on the left. Use with the face box on the right. Four rows use the original spacing. More rows shrink to fit the frame and stay left of x=860.

```json
{"type":"list","from":35,"to":40.3,"title":["The tools",35.4],"items":[["Grok",37.2],["Claude",37.9,true],["ChatGPT",38.8]]}
```

### `steps`

Numbered steps. Four steps use the original spacing. More steps shrink to fit the frame.

```json
{"type":"steps","from":40.3,"to":48.4,"title":["Level up",40.4],"items":[["Know the tools",40.52],["Use the tools",41.66],["Make it a superpower",44.84],["Learn the connectors",46.96]]}
```

## Library scenes

61 scenes, one per sample card. `routeMap` is the sample road map; the intro's `roadmap` scene is separate. `countUp` is the sample big number; the intro's `bigNumber` scene is separate. `barChart` and `numberedSteps` match the sample cards the same way.

## Your first picks

### `flow` — Flow diagram

Shows how an automation moves, one step at a time. About 5.7s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'How the automation works' (title)
- 1. 'Email comes in' (text)
- 2. 'AI reads it' (text)
- 3. 'CRM updates' (text)

Beats: 10 (first `up` at 0.00s, last `pop` at 4.70s).

```json
{"type": "flow", "from": 12.0, "to": 17.65, "title": "How the automation works", "texts": ["How the automation works", "Email comes in", "AI reads it"]}
```

### `numberedSteps` — Numbered steps

A workflow is just steps. Each one pops in. About 3.5s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. '3 steps to automate anything' (title)
- 1. '1' (text)
- 2. 'Find the boring task' (text)
- 3. '2' (text)
- 4. 'Write down each step' (text)
- 5. '3' (text)
- 6. 'Let AI do it' (text)

Beats: 12 (first `up` at 0.00s, last `pop` at 2.50s).

```json
{"type": "numberedSteps", "from": 12.0, "to": 15.55, "title": "3 steps to automate anything", "texts": ["3 steps to automate anything", "1", "Find the boring task"]}
```

### `countUp` — Big number

Counts up fast, then a smooth underline. About 3.2s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'hours saved every week' (title)

Counts: c0 0 → 20 at 0.40s.

Beats: 4 (first `pop` at 0.20s, last `up` at 2.00s).

```json
{"type": "countUp", "from": 12.0, "to": 15.2, "title": "hours saved every week", "counts": [20.0]}
```

### `screenRec` — Screen recording

Rounded frame, zoom on the click, box and arrow. About 4.8s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Automations' (title)
- 1. 'Run automation' (text)
- 2. 'Click Run' (text)

Beats: 6 (first `k` at 2.20s, last `pop` at 3.90s).

```json
{"type": "screenRec", "from": 12.0, "to": 16.85, "title": "Automations", "texts": ["Automations", "Run automation", "Click Run"]}
```

### `onCamera` — You on camera

Name tag and key word just appear. About 2.8s. Face: full-screen overlay.

Text slots:

- 0. 'Your camera here' (text)
- 1. 'Zach' (text)
- 2. 'AI automation' (text)
- 3. 'Save 20 hours' (title)

Beats: 3 (first `fade` at 0.40s, last `fade` at 1.60s).

```json
{"type": "onCamera", "from": 12.0, "to": 14.8, "title": "Save 20 hours", "texts": ["Your camera here", "Zach", "AI automation", "Save 20 hours"]}
```

### `slider` — Slider

Slide from "by hand" to "with AI". The number drops. About 3.5s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Time spent each week' (title)
- 1. 'hours' (text)
- 2. 'By hand' (text)
- 3. 'With AI' (text)

Counts: c0 40 → 5 at 0.90s.

Beats: 8 (first `up` at 0.00s, last `pop` at 2.60s).

```json
{"type": "slider", "from": 12.0, "to": 15.55, "title": "Time spent each week", "texts": ["Time spent each week", "hours", "By hand"], "counts": [5.0]}
```

### `funnel` — Funnel

Many go in the top. Few come out the bottom. About 3.7s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'How a sales funnel works' (title)
- 1. '100' (text)
- 2. ' leads' (text)
- 3. '20' (text)
- 4. ' calls' (text)
- 5. '5' (text)
- 6. ' clients' (text)

Beats: 11 (first `up` at 0.00s, last `draw` at 2.50s).

```json
{"type": "funnel", "from": 12.0, "to": 15.7, "title": "How a sales funnel works", "texts": ["How a sales funnel works", "100", " leads"]}
```

### `shapes` — Shape kit

Simple building blocks for any idea. About 2.8s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Circle' (title)
- 1. 'Square' (text)
- 2. 'Triangle' (text)
- 3. 'Arrow' (text)
- 4. 'Person' (text)
- 5. 'Cloud' (text)
- 6. 'Document' (text)
- 7. 'Message' (text)

Beats: 8 (first `pop` at 0.20s, last `pop` at 1.46s).

```json
{"type": "shapes", "from": 12.0, "to": 14.8, "title": "Circle", "texts": ["Circle", "Square", "Triangle"]}
```

### `orgChart` — Org chart

Who does what. AI agents and people side by side. About 4.0s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Who does what' (title)
- 1. 'You' (text)
- 2. 'Sales' (text)
- 3. 'Operations' (text)
- 4. 'Marketing' (text)
- 5. 'AI agent' (text)
- 6. 'Closer' (text)
- 7. 'AI agent' (text)
- 8. 'Assistant' (text)
- 9. 'AI agent' (text)
- 10. 'Editor' (text)
- 11. 'AI' (text)
- 12. 'Person' (text)

Beats: 14 (first `up` at 0.00s, last `fade` at 3.00s).

```json
{"type": "orgChart", "from": 12.0, "to": 16.0, "title": "Who does what", "texts": ["Who does what", "You", "Sales"]}
```

### `faceCorner` — Graphics with your face

You stay in a rounded box. Graphics fill the rest. About 3.8s. Face: corner, already clear.

Text slots:

- 0. 'How AI answers leads' (title)
- 1. 'New lead' (text)
- 2. 'AI replies' (text)
- 3. 'Email sent' (text)
- 4. 'Reply time: ' (text)
- 5. 'under 1 minute' (text)
- 6. 'Your face' (text)

Beats: 6 (first `up` at 0.00s, last `up` at 2.60s).

```json
{"type": "faceCorner", "from": 12.0, "to": 15.8, "title": "How AI answers leads", "texts": ["How AI answers leads", "New lead", "AI replies"]}
```

### `faceMoves` — Face that moves

Your box moves from corner, to right side, to left as graphics change. About 9.5s. Face: full sample (not auto-scaled).

Text slots:

- 0. 'How AI answers leads' (title)
- 1. 'New lead' (text)
- 2. 'AI replies' (text)
- 3. 'Email sent' (text)
- 4. '3 steps' (text)
- 5. '1' (text)
- 6. 'Find the task' (text)
- 7. '2' (text)
- 8. 'Map the steps' (text)
- 9. '3' (text)
- 10. 'Let AI run it' (text)
- 11. 'The result' (text)
- 12. 'hours saved every week' (text)

Counts: c0 0 → 20 at 7.20s.

Beats: 14 (first `k` at 0.00s, last `up` at 8.30s).

```json
{"type": "faceMoves", "from": 12.0, "to": 21.5, "title": "How AI answers leads", "texts": ["How AI answers leads", "New lead", "AI replies"], "counts": [20.0]}
```

## How automations work

### `trigger` — Trigger and action

One event starts a chain of steps. About 4.2s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'One event starts the chain' (title)
- 1. 'Trigger' (text)
- 2. 'Actions' (text)
- 3. 'New form' (text)
- 4. 'Add to CRM' (text)
- 5. 'Send email' (text)
- 6. 'Tell team' (text)

Beats: 16 (first `up` at 0.00s, last `pop` at 3.30s).

```json
{"type": "trigger", "from": 12.0, "to": 16.25, "title": "One event starts the chain", "texts": ["One event starts the chain", "Trigger", "Actions"]}
```

### `ifElse` — If / else branch

One question splits the flow two ways. About 5.0s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'If / else: pick a path' (title)
- 1. 'New lead' (text)
- 2. 'Hot lead?' (text)
- 3. 'Yes' (text)
- 4. 'No' (text)
- 5. 'Book a call' (text)
- 6. 'Send guide' (text)

Beats: 11 (first `up` at 0.00s, last `pop` at 4.10s).

```json
{"type": "ifElse", "from": 12.0, "to": 17.05, "title": "If / else: pick a path", "texts": ["If / else: pick a path", "New lead", "Hot lead?"]}
```

### `loop` — Loop

Steps go around and repeat for every row. About 10.2s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'A loop repeats the steps' (title)
- 1. 'Get row' (text)
- 2. 'Write email' (text)
- 3. 'Send it' (text)
- 4. 'Next row' (text)
- 5. 'emails sent' (text)

Counts: c0 0 → 50 at 2.70s.

Beats: 11 (first `up` at 0.00s, last `fade` at 1.90s).

```json
{"type": "loop", "from": 12.0, "to": 22.2, "title": "A loop repeats the steps", "texts": ["A loop repeats the steps", "Get row", "Write email"], "counts": [50.0]}
```

### `webhook` — Webhook

App A pings App B the moment something happens. About 3.9s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'A webhook pings the next app' (title)
- 1. 'Store' (text)
- 2. 'CRM' (text)
- 3. 'New sale' (text)
- 4. 'App A' (text)
- 5. 'App B' (text)
- 6. 'Ping!' (text)
- 7. 'Sale added' (text)

Beats: 10 (first `up` at 0.00s, last `pop` at 2.90s).

```json
{"type": "webhook", "from": 12.0, "to": 15.85, "title": "A webhook pings the next app", "texts": ["A webhook pings the next app", "Store", "CRM"]}
```

### `schedule` — Schedule

A clock fires the task every Monday on its own. About 4.5s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Runs every Monday at 9' (title)
- 1. 'December' (text)
- 2. 'M' (text)
- 3. 'T' (text)
- 4. 'W' (text)
- 5. 'T' (text)
- 6. 'F' (text)
- 7. 'S' (text)
- 8. 'S' (text)
- 9. '9:00 AM' (text)
- 10. 'Send report' (text)

Beats: 11 (first `up` at 0.00s, last `pop` at 3.50s).

```json
{"type": "schedule", "from": 12.0, "to": 16.45, "title": "Runs every Monday at 9", "texts": ["Runs every Monday at 9", "December", "M"]}
```

### `queue` — Queue

Jobs line up and get done one at a time. About 5.3s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Jobs wait in line' (title)
- 1. 'Waiting' (text)
- 2. 'done' (text)

Counts: c0 0 → 5 at 1.30s.

Beats: 17 (first `up` at 0.00s, last `pop` at 4.40s).

```json
{"type": "queue", "from": 12.0, "to": 17.35, "title": "Jobs wait in line", "texts": ["Jobs wait in line", "Waiting", "done"], "counts": [5.0]}
```

### `parallel` — Parallel tasks

One job splits into three, then they join. About 4.8s. Face: corner, already clear.

Text slots:

- 0. 'Do three things at once' (title)
- 1. 'New client' (text)
- 2. 'Make invoice' (text)
- 3. 'Send welcome' (text)
- 4. 'Add to CRM' (text)
- 5. 'All done' (text)

Beats: 11 (first `up` at 0.00s, last `pop` at 3.90s).

```json
{"type": "parallel", "from": 12.0, "to": 16.85, "title": "Do three things at once", "texts": ["Do three things at once", "New client", "Make invoice"]}
```

### `retry` — Retry

A step fails, tries again, then works. About 4.8s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'If it fails, try again' (title)
- 1. 'Send to CRM' (text)
- 2. 'Failed' (text)
- 3. 'Try again' (text)
- 4. 'Sent!' (text)

Beats: 10 (first `up` at 0.00s, last `fade` at 3.80s).

```json
{"type": "retry", "from": 12.0, "to": 16.8, "title": "If it fails, try again", "texts": ["If it fails, try again", "Send to CRM", "Failed"]}
```

### `humanLoop` — Human in the loop

AI writes it. You say yes. Then it goes out. About 4.8s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'AI drafts. You approve.' (title)
- 1. 'AI' (text)
- 2. 'AI drafts' (text)
- 3. 'Approve' (text)
- 4. 'Approved' (text)
- 5. 'You approve' (text)
- 6. 'It sends' (text)

Beats: 18 (first `up` at 0.00s, last `pop` at 3.90s).

```json
{"type": "humanLoop", "from": 12.0, "to": 16.85, "title": "AI drafts. You approve.", "texts": ["AI drafts. You approve.", "AI", "AI drafts"]}
```

### `hub` — Hub and spoke

One AI in the middle talks to all your apps. Each node box grows so its label fits. About 4.7s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'One AI, many apps' (title)
- 1. 'AI' (text)
- 2. 'Email' (text)
- 3. 'CRM' (text)
- 4. 'Calendar' (text)
- 5. 'Chat' (text)
- 6. 'Sheets' (text)
- 7. 'Invoices' (text)

Beats: 11 (first `up` at 0.00s, last `pop` at 3.70s).

```json
{"type": "hub", "from": 12.0, "to": 16.65, "title": "One AI, many apps", "texts": ["One AI, many apps", "AI", "Email"]}
```

## Data and numbers

### `barChart` — Bar chart

Four bars grow. The last one is blue. About 2.8s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'New leads each month' (title)
- 1. 'Jan' (text)
- 2. 'Feb' (text)
- 3. 'Mar' (text)
- 4. 'Apr' (text)

Counts: c0 0 → 120 at 0.40s; c1 0 → 190 at 0.75s; c2 0 → 250 at 1.10s; c3 0 → 410 at 1.45s.

Beats: 14 (first `up` at 0.00s, last `fade` at 0.50s).

```json
{"type": "barChart", "from": 12.0, "to": 14.8, "title": "New leads each month", "texts": ["New leads each month", "Jan", "Feb"], "counts": [120.0, 190.0, 250.0, 410.0]}
```

### `lineChart` — Line chart

The line draws up and to the right. A dot lands at the end. About 3.6s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Sales each month' (title)
- 1. '+240%' (text)
- 2. 'Jan' (text)
- 3. 'Jun' (text)

Beats: 8 (first `up` at 0.00s, last `fade` at 0.60s).

```json
{"type": "lineChart", "from": 12.0, "to": 15.65, "title": "Sales each month", "texts": ["Sales each month", "+240%", "Jan"]}
```

### `donut` — Donut chart

The ring fills while the number counts up. About 3.3s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. '%' (text)
- 1. 'Emails' (title)
- 2. 'answered by AI' (text)
- 3. 'AI' (text)
- 4. 'You' (text)

Counts: c0 0 → 74 at 0.60s.

Beats: 7 (first `pop` at 0.20s, last `fade` at 2.30s).

```json
{"type": "donut", "from": 12.0, "to": 15.3, "title": "Emails", "texts": ["%", "Emails", "answered by AI"], "counts": [74.0]}
```

### `compare` — Before and after

Two numbers side by side. The after one drops. About 3.8s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Admin time each week' (title)
- 1. 'Before' (text)
- 2. '40' (text)
- 3. 'hrs' (text)
- 4. 'By hand' (text)
- 5. 'After' (text)
- 6. 'With AI' (text)
- 7. 'hrs' (text)

Counts: c0 40 → 5 at 1.50s.

Beats: 7 (first `up` at 0.00s, last `pop` at 2.80s).

```json
{"type": "compare", "from": 12.0, "to": 15.75, "title": "Admin time each week", "texts": ["Admin time each week", "Before", "40"], "counts": [5.0]}
```

### `kpi` — KPI tiles

Three numbers count up at once: leads, replies, sales. About 3.6s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'This month' (title)
- 1. 'Leads' (text)
- 2. '+32%' (text)
- 3. 'Replies' (text)
- 4. '+18%' (text)
- 5. 'Sales' (text)
- 6. '+41%' (text)

Counts: c0 0 → 1240 at 0.60s; c1 0 → 486 at 0.90s; c2 0 → 72 at 1.20s.

Beats: 10 (first `up` at 0.00s, last `fade` at 2.60s).

```json
{"type": "kpi", "from": 12.0, "to": 15.6, "title": "This month", "texts": ["This month", "Leads", "+32%"], "counts": [1240.0, 486.0, 72.0]}
```

### `progress` — Progress steps

The bar fills. Each step gets a check. About 3.4s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Setting up your automation' (title)
- 1. '1' (text)
- 2. 'Connect' (text)
- 3. '2' (text)
- 4. 'Add steps' (text)
- 5. '3' (text)
- 6. 'Test' (text)
- 7. '4' (text)
- 8. 'Go live' (text)
- 9. '5' (text)
- 10. 'Review' (text)
- 11. 'of 5 done' (text)

Counts: c0 1 → 4 at 0.50s.

Beats: 21 (first `up` at 0.00s, last `fade` at 0.50s).

```json
{"type": "progress", "from": 12.0, "to": 15.35, "title": "Setting up your automation", "texts": ["Setting up your automation", "1", "Connect"], "counts": [4.0]}
```

### `timeline` — Timeline

Dots pop along a line, one date at a time. About 3.6s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'From idea to launch' (title)
- 1. 'Jan 5' (text)
- 2. 'Idea' (text)
- 3. 'Feb 2' (text)
- 4. 'First test' (text)
- 5. 'Mar 10' (text)
- 6. 'Live' (text)
- 7. 'Apr 1' (text)
- 8. '100 leads' (text)
- 9. 'May 20' (text)
- 10. 'Hands-free' (text)

Beats: 21 (first `up` at 0.00s, last `fade` at 2.45s).

```json
{"type": "timeline", "from": 12.0, "to": 15.6, "title": "From idea to launch", "texts": ["From idea to launch", "Jan 5", "Idea"]}
```

### `week` — Calendar week

Each day fills as its tasks get automated. About 3.5s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Your week on autopilot' (title)
- 1. 'Mon' (text)
- 2. 'Tue' (text)
- 3. 'Wed' (text)
- 4. 'Thu' (text)
- 5. 'Fri' (text)
- 6. 'tasks done by AI' (text)

Counts: c0 0 → 15 at 0.70s.

Beats: 23 (first `up` at 0.00s, last `fade` at 0.70s).

```json
{"type": "week", "from": 12.0, "to": 15.5, "title": "Your week on autopilot", "texts": ["Your week on autopilot", "Mon", "Tue"], "counts": [15.0]}
```

### `leaderboard` — Leaderboard

Ranked rows. Bars grow to show who wins. About 2.8s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Top lead sources' (title)
- 1. '1' (text)
- 2. 'YouTube' (text)
- 3. '2' (text)
- 4. 'Website' (text)
- 5. '3' (text)
- 6. 'Referrals' (text)
- 7. '4' (text)
- 8. 'Cold email' (text)
- 9. '5' (text)
- 10. 'Ads' (text)

Counts: c0 0 → 312 at 0.55s; c1 0 → 240 at 0.80s; c2 0 → 180 at 1.05s; c3 0 → 96 at 1.30s; c4 0 → 54 at 1.55s.

Beats: 21 (first `up` at 0.00s, last `fade` at 1.55s).

```json
{"type": "leaderboard", "from": 12.0, "to": 14.8, "title": "Top lead sources", "texts": ["Top lead sources", "1", "YouTube"], "counts": [312.0, 240.0, 180.0, 96.0]}
```

### `moneySaved` — Money saved

Big costs pop away. A small AI cost is left. About 3.5s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'What you pay each month' (title)
- 1. 'Assistant ' (text)
- 2. '$4,000' (text)
- 3. 'Agency ' (text)
- 4. '$2,500' (text)
- 5. 'Software ' (text)
- 6. '$1,500' (text)
- 7. 'AI ' (text)
- 8. '$500' (text)
- 9. 'Cost per month' (text)
- 10. '$' (text)
- 11. 'Save $7,500 a month' (text)

Counts: c0 8000 → 500 at 0.90s.

Beats: 13 (first `up` at 0.00s, last `pop` at 2.50s).

```json
{"type": "moneySaved", "from": 12.0, "to": 15.45, "title": "What you pay each month", "texts": ["What you pay each month", "Assistant ", "$4,000"], "counts": [500.0]}
```

## Ideas as drawings

### `balance` — Balance scale

Put hand work and AI side by side. The scale tips. About 4.2s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Manual work vs AI' (title)
- 1. 'By hand' (text)
- 2. 'AI' (text)
- 3. 'With AI' (text)
- 4. 'AI wins' (text)

Beats: 9 (first `up` at 0.00s, last `pop` at 3.30s).

```json
{"type": "balance", "from": 12.0, "to": 16.25, "title": "Manual work vs AI", "texts": ["Manual work vs AI", "By hand", "AI"]}
```

### `lever` — Lever

A small push on the long end lifts a lot of work. The blue weight grows to fit its word. About 3.5s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Small push, big result' (title)
- 1. 'Work' (text)
- 2. 'Small push' (text)

Beats: 9 (first `up` at 0.00s, last `draw` at 1.40s).

```json
{"type": "lever", "from": 12.0, "to": 15.5, "title": "Small push, big result", "texts": ["Small push, big result", "Work", "Small push"]}
```

### `iceberg` — Iceberg

People see a little. Most of the work is under the water. The white tip sits above the waterline, with a dark outline, and the hidden part is below. About 4.1s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Most work is hidden' (title)
- 1. 'What they see' (text)
- 2. 'Lead follow-up' (text)
- 3. 'CRM updates' (text)
- 4. 'Email replies' (text)
- 5. 'Booking calls' (text)
- 6. 'Hidden work' (text)

Beats: 10 (first `up` at 0.00s, last `up` at 2.90s).

```json
{"type": "iceberg", "from": 12.0, "to": 16.1, "title": "Most work is hidden", "texts": ["Most work is hidden", "What they see", "Lead follow-up"]}
```

### `leakyBucket` — Leaky bucket

Leads leak out like water. Plug the holes and the bucket fills. About 5.2s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Plug the leaks' (title)
- 1. 'Leads in' (text)
- 2. 'Leads lost' (text)
- 3. 'No leaks' (text)

Beats: 18 (first `up` at 0.00s, last `pop` at 3.90s).

```json
{"type": "leakyBucket", "from": 12.0, "to": 17.2, "title": "Plug the leaks", "texts": ["Plug the leaks", "Leads in", "Leads lost"]}
```

### `stairs` — Stairs

Each step is a level of automation. Climb one at a time. The word inside a step shrinks so it stays inside the bar. About 5.2s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Levels of automation' (title)
- 1. 'By hand' (text)
- 2. 'Templates' (text)
- 3. 'Tools' (text)
- 4. 'AI agents' (text)

Beats: 9 (first `up` at 0.00s, last `pop` at 4.20s).

```json
{"type": "stairs", "from": 12.0, "to": 17.15, "title": "Levels of automation", "texts": ["Levels of automation", "By hand", "Templates"]}
```

### `routeMap` — Road map

A trip from start to goal, one stop at a time. About 4.2s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Your road to 10 clients' (title)
- 1. 'Start' (text)
- 2. 'Get leads' (text)
- 3. 'Book calls' (text)
- 4. '10 clients' (text)

Beats: 10 (first `up` at 0.00s, last `up` at 3.00s).

```json
{"type": "routeMap", "from": 12.0, "to": 16.2, "title": "Your road to 10 clients", "texts": ["Your road to 10 clients", "Start", "Get leads"]}
```

### `puzzle` — Puzzle pieces

Each tool is a piece. They snap into one system. About 4.5s. Face: corner, already clear.

Text slots:

- 0. 'Tools that fit together' (title)
- 1. 'Email' (text)
- 2. 'CRM' (text)
- 3. 'Calendar' (text)
- 4. 'AI' (text)
- 5. 'One system' (text)

Beats: 7 (first `up` at 0.00s, last `up` at 3.30s).

```json
{"type": "puzzle", "from": 12.0, "to": 16.5, "title": "Tools that fit together", "texts": ["Tools that fit together", "Email", "CRM"]}
```

### `magnet` — Magnet

A strong offer pulls leads in on its own. About 4.3s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Pull leads to you' (title)
- 1. 'Your offer' (text)
- 2. 'new leads' (text)

Counts: c0 0 → 48 at 2.00s.

Beats: 26 (first `up` at 0.00s, last `fade` at 1.90s).

```json
{"type": "magnet", "from": 12.0, "to": 16.3, "title": "Pull leads to you", "texts": ["Pull leads to you", "Your offer", "new leads"], "counts": [48.0]}
```

### `rocket` — Rocket

The rocket lifts off as the number climbs. About 4.6s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Growth takes off' (title)
- 1. 'leads a month' (text)

Counts: c0 40 → 320 at 1.80s.

Beats: 11 (first `up` at 0.00s, last `draw` at 3.40s).

```json
{"type": "rocket", "from": 12.0, "to": 16.6, "title": "Growth takes off", "texts": ["Growth takes off", "leads a month"], "counts": [320.0]}
```

### `lightbulb` — Lightbulb

The idea turns on right above your head. About 4.0s. Face: corner, already clear.

Text slots:

- 0. 'The idea clicks' (title)
- 1. 'Same task' (text)
- 2. 'every day?' (text)
- 3. 'Automate it' (text)

Beats: 8 (first `up` at 0.00s, last `pop` at 3.00s).

```json
{"type": "lightbulb", "from": 12.0, "to": 15.95, "title": "The idea clicks", "texts": ["The idea clicks", "Same task", "every day?"]}
```

## Video parts

### `introTitle` — Intro title

Episode tag, big title, then a small subtitle. About 2.8s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'EPISODE 12' (text)
- 1. 'Automate Your Inbox With AI' (title)
- 2. 'A simple guide for busy owners' (text)

Beats: 4 (first `pop` at 0.00s, last `fade` at 1.50s).

```json
{"type": "introTitle", "from": 12.0, "to": 14.8, "title": "Automate Your Inbox With AI", "texts": ["EPISODE 12", "Automate Your Inbox With AI", "A simple guide for busy owners"]}
```

### `chapterTitle` — Chapter title

A color block with the part number and chapter name. About 3.3s. Face: corner, already clear.

Text slots:

- 0. 'Part 2' (title)
- 1. 'Chapter' (text)
- 2. 'Build the lead bot' (text)
- 3. 'About 3 minutes' (text)

Beats: 10 (first `wipe` at 0.00s, last `pop` at 2.35s).

```json
{"type": "chapterTitle", "from": 12.0, "to": 15.3, "title": "Part 2", "texts": ["Part 2", "Chapter", "Build the lead bot"]}
```

### `checklist` — Checklist

Items show up, then get checked one by one. About 4.3s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Before you launch' (title)
- 1. 'Connect your email' (text)
- 2. 'Add your CRM' (text)
- 3. 'Test with 5 leads' (text)
- 4. 'Turn it on' (text)
- 5. 'Ready to go' (text)

Beats: 18 (first `up` at 0.00s, last `pop` at 3.40s).

```json
{"type": "checklist", "from": 12.0, "to": 16.35, "title": "Before you launch", "texts": ["Before you launch", "Connect your email", "Add your CRM"]}
```

### `prosCons` — Pros vs cons

Two columns. Good on the left, bad on the right. About 3.5s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Should you use AI agents?' (title)
- 1. 'Pros' (text)
- 2. 'Cons' (text)
- 3. 'Works 24/7' (text)
- 4. 'Takes setup' (text)
- 5. 'Never forgets' (text)
- 6. 'Needs checking' (text)
- 7. 'Costs less' (text)
- 8. 'Can make mistakes' (text)

Beats: 9 (first `up` at 0.00s, last `up` at 2.25s).

```json
{"type": "prosCons", "from": 12.0, "to": 15.45, "title": "Should you use AI agents?", "texts": ["Should you use AI agents?", "Pros", "Cons"]}
```

### `mythFact` — Myth vs fact

The myth gets crossed out. The fact pops in below. About 3.6s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'MYTH' (text)
- 1. 'AI will replace you' (title)
- 2. 'FACT' (text)
- 3. 'AI does the boring parts' (text)

Beats: 5 (first `pop` at 0.20s, last `pop` at 2.70s).

```json
{"type": "mythFact", "from": 12.0, "to": 15.65, "title": "AI will replace you", "texts": ["MYTH", "AI will replace you", "FACT"]}
```

### `quote` — Quote card

Big quote marks, a short quote, and who said it. About 2.8s. Face: corner, already clear.

Text slots:

- 0. '“' (text)
- 1. 'Automate the boring stuff.' (title)
- 2. 'Keep the human stuff.' (text)
- 3. 'Sarah Kim' (text)
- 4. 'Agency owner' (text)

Beats: 7 (first `pop` at 0.00s, last `fade` at 1.75s).

```json
{"type": "quote", "from": 12.0, "to": 14.8, "title": "Automate the boring stuff.", "texts": ["“", "Automate the boring stuff.", "Keep the human stuff."]}
```

### `proTip` — Pro tip

A label and one line, over your camera. About 2.8s. Face: full-screen overlay.

Text slots:

- 0. 'Your camera here' (text)
- 1. 'Pro tip' (text)
- 2. 'Test on ' (text)
- 3. '5 leads' (title)
- 4. ' first' (text)

Beats: 4 (first `pop` at 0.20s, last `up` at 1.00s).

```json
{"type": "proTip", "from": 12.0, "to": 14.8, "title": "5 leads", "texts": ["Your camera here", "Pro tip", "Test on ", "5 leads"]}
```

### `mistake` — Mistake warning

A shaking X, the mistake, then what to do instead. About 3.2s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. "Don't do this" (title)
- 1. 'Let AI send emails unchecked' (text)
- 2. 'Check the first 20 by hand' (text)

Beats: 5 (first `k` at 0.20s, last `fade` at 2.20s).

```json
{"type": "mistake", "from": 12.0, "to": 15.2, "title": "Don't do this", "texts": ["Don't do this", "Let AI send emails unchecked", "Check the first 20 by hand"]}
```

### `joinCta` — Join call to action

A cursor clicks the button. A check pops in. About 3.6s. Face: corner, already clear.

Text slots:

- 0. 'Want help building this?' (title)
- 1. 'Join Coding Classmates' (text)
- 2. 'Free community. Weekly calls.' (text)

Beats: 7 (first `up` at 0.00s, last `pop` at 2.70s).

```json
{"type": "joinCta", "from": 12.0, "to": 15.65, "title": "Want help building this?", "texts": ["Want help building this?", "Join Coding Classmates", "Free community. Weekly calls."]}
```

### `endScreen` — End screen

**Do not use unless Zach asks.** He has no YouTube end screens set up, so this card should not be placed at the end of a video on its own. The component stays in the library so it can come back later. It is not part of any default end-of-video template.

Two next videos and a subscribe circle. About 2.8s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Watch next' (title)
- 1. 'Next video' (text)
- 2. 'Build an AI sales agent' (text)
- 3. 'Next video' (text)
- 4. 'Automate your inbox' (text)
- 5. 'Subscribe' (text)

Beats: 8 (first `up` at 0.00s, last `up` at 1.50s).

```json
{"type": "endScreen", "from": 12.0, "to": 14.8, "title": "Watch next", "texts": ["Watch next", "Next video", "Build an AI sales agent"]}
```

## Screens and AI tools

### `aiChat` — AI chat

You ask. The AI types, then answers in pops. About 3.9s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'AI helper' (title)
- 1. 'Can you sort my leads?' (text)
- 2. 'Done! 48 new leads.' (text)
- 3. '12 are hot. I tagged them.' (text)
- 4. 'Want me to email them?' (text)
- 5. 'Message AI' (text)

Beats: 5 (first `pop` at 0.30s, last `pop` at 2.90s).

```json
{"type": "aiChat", "from": 12.0, "to": 15.85, "title": "AI helper", "texts": ["AI helper", "Can you sort my leads?", "Done! 48 new leads."]}
```

### `promptBox` — Prompt box

The prompt shows up a few words at a time. Then Send. About 3.9s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Write a clear prompt' (title)
- 1. 'Prompt' (text)
- 2. 'Read each new email,' (text)
- 3. 'find the hot leads,' (text)
- 4. 'and write a short reply.' (text)
- 5. 'Send' (text)
- 6. 'Sent to AI' (text)

Beats: 10 (first `up` at 0.00s, last `pop` at 2.95s).

```json
{"type": "promptBox", "from": 12.0, "to": 15.9, "title": "Write a clear prompt", "texts": ["Write a clear prompt", "Prompt", "Read each new email,"]}
```

### `codeEditor` — Code editor

A dark editor. Code lines show up one by one. About 3.5s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'leads.js' (title)
- 1. '1' (text)
- 2. '// reply to new leads' (text)
- 3. '2' (text)
- 4. 'const' (text)
- 5. ' lead = ' (text)
- 6. 'await' (text)
- 7. ' getLead()' (text)
- 8. '3' (text)
- 9. 'const' (text)
- 10. ' reply = ' (text)
- 11. 'await' (text)
- 12. ' ai.write(lead)' (text)
- 13. '4' (text)
- 14. 'await' (text)
- 15. ' send(lead.email, reply)' (text)
- 16. '5' (text)
- 17. 'log(' (text)
- 18. '"Done in 2 sec"' (text)
- 19. ')' (text)
- 20. 'It works' (text)

Beats: 11 (first `fade` at 0.30s, last `pop` at 2.50s).

```json
{"type": "codeEditor", "from": 12.0, "to": 15.45, "title": "leads.js", "texts": ["leads.js", "1", "// reply to new leads"]}
```

### `inbox` — Inbox sorter

Each email flies into the right folder. About 4.5s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'AI sorts your inbox' (title)
- 1. 'Inbox' (text)
- 2. 'Leads' (text)
- 3. 'Support' (text)
- 4. 'Bills' (text)
- 5. 'Need a price quote' (text)
- 6. 'Login not working' (text)
- 7. 'Invoice #2041' (text)
- 8. 'Book a demo call' (text)
- 9. 'All sorted' (text)

Counts: c0 0 → 2 at 1.50s; c1 0 → 1 at 2.70s; c2 0 → 1 at 3.30s.

Beats: 9 (first `up` at 0.00s, last `pop` at 3.60s).

```json
{"type": "inbox", "from": 12.0, "to": 16.55, "title": "AI sorts your inbox", "texts": ["AI sorts your inbox", "Inbox", "Leads"], "counts": [2.0, 1.0, 1.0]}
```

### `phoneAlerts` — Phone alerts

Wins stack up on the phone, one by one. About 3.0s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'While you' (title)
- 1. 'sleep' (text)
- 2. '9:41' (text)
- 3. 'New lead' (text)
- 4. 'From your site' (text)
- 5. 'Email sent' (text)
- 6. 'AI wrote reply' (text)
- 7. 'Call booked' (text)
- 8. 'Tue at 2 pm' (text)
- 9. 'Paid $500' (text)
- 10. 'Invoice #2041' (text)
- 11. 'tasks done' (text)

Counts: c0 0 → 4 at 0.50s.

Beats: 8 (first `up` at 0.00s, last `fade` at 0.60s).

```json
{"type": "phoneAlerts", "from": 12.0, "to": 14.95, "title": "While you", "texts": ["While you", "sleep", "9:41"], "counts": [4.0]}
```

### `sheet` — Self-filling sheet

Rows fill in by themselves, one at a time. About 4.3s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Leads sheet' (title)
- 1. 'Name' (text)
- 2. 'Email' (text)
- 3. 'Status' (text)
- 4. 'Score' (text)
- 5. 'Sara Lee' (text)
- 6. 'sara@shop.co' (text)
- 7. 'Hot' (text)
- 8. 'Tom Diaz' (text)
- 9. 'tom@fixit.com' (text)
- 10. 'Warm' (text)
- 11. 'Ana Patel' (text)
- 12. 'ana@grow.io' (text)
- 13. 'Hot' (text)
- 14. 'Ben Ford' (text)
- 15. 'ben@ford.biz' (text)
- 16. 'New' (text)
- 17. 'Mia Chen' (text)
- 18. 'mia@chen.co' (text)
- 19. 'Warm' (text)
- 20. 'Filled by AI' (text)

Counts: c0 0 → 92 at 0.64s; c1 0 → 74 at 1.19s; c2 0 → 88 at 1.74s; c3 0 → 51 at 2.29s; c4 0 → 67 at 2.84s.

Beats: 22 (first `up` at 0.00s, last `pop` at 3.40s).

```json
{"type": "sheet", "from": 12.0, "to": 16.35, "title": "Leads sheet", "texts": ["Leads sheet", "Name", "Email"], "counts": [92.0, 74.0, 88.0, 51.0]}
```

### `dragDrop` — Drag and drop

Grab a block, drop it in the flow. Done. About 4.0s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Build a workflow' (title)
- 1. 'Blocks' (text)
- 2. 'AI write' (text)
- 3. 'Send email' (text)
- 4. 'Wait 1 day' (text)
- 5. 'New lead' (text)
- 6. 'Drop here' (text)
- 7. 'Add to CRM' (text)
- 8. 'AI write' (text)
- 9. 'AI write' (text)
- 10. 'Workflow ready' (text)

Beats: 16 (first `up` at 0.00s, last `pop` at 3.10s).

```json
{"type": "dragDrop", "from": 12.0, "to": 16.05, "title": "Build a workflow", "texts": ["Build a workflow", "Blocks", "AI write"]}
```

### `tidyDesk` — Before and after

Messy desk on the left. Clean dashboard on the right. About 3.8s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'Before' (title)
- 1. '47 tabs open' (text)
- 2. 'After' (text)
- 3. 'Leads' (text)
- 4. 'Booked' (text)
- 5. 'Hours' (text)
- 6. 'This week' (text)

Counts: c0 0 → 48 at 1.80s; c1 0 → 12 at 1.95s; c2 0 → 20 at 2.10s.

Beats: 19 (first `up` at 0.00s, last `k` at 2.78s).

```json
{"type": "tidyDesk", "from": 12.0, "to": 15.78, "title": "Before", "texts": ["Before", "47 tabs open", "After"], "counts": [48.0, 12.0, 20.0]}
```

### `formToCrm` — Form to CRM

Someone fills a form. A new lead card shows up in the CRM. About 4.0s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'New lead, no typing' (title)
- 1. 'Contact us' (text)
- 2. 'Name' (text)
- 3. 'Sara Lee' (text)
- 4. 'Email' (text)
- 5. 'sara@shop.co' (text)
- 6. 'Submit' (text)
- 7. 'CRM' (text)
- 8. 'Sara Lee' (text)
- 9. 'sara@shop.co' (text)
- 10. 'New lead' (text)

Beats: 11 (first `up` at 0.00s, last `draw` at 2.80s).

```json
{"type": "formToCrm", "from": 12.0, "to": 16.0, "title": "New lead, no typing", "texts": ["New lead, no typing", "Contact us", "Name"]}
```

### `callouts` — Page callouts

Number the parts of a page. Box the one that matters. About 3.6s. Face: corner, auto-scaled to clear the face.

Text slots:

- 0. 'mysite.com' (text)
- 1. 'Grow with AI' (title)
- 2. 'Start free' (text)
- 3. '1' (text)
- 4. 'Headline' (text)
- 5. '2' (text)
- 6. 'Sign up' (text)
- 7. '3' (text)
- 8. 'Features' (text)

Beats: 7 (first `pop` at 0.60s, last `fade` at 2.65s).

```json
{"type": "callouts", "from": 12.0, "to": 15.65, "title": "Grow with AI", "texts": ["mysite.com", "Grow with AI", "Start free"]}
```
