#!/usr/bin/env python3
"""Turn assets/motion-samples.html into one Remotion card module per figure.

Run from anywhere. Rewrites src/motion/cards, src/motion/gallery.json, and
references/scene-catalog.md. The playback engine (src/motion/engine.tsx) seeks
the same Web Animations the HTML page uses.
"""
from __future__ import annotations

import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]  # repo root
HTML = ROOT / "zachs-motion-graphic-into-guide" / "assets" / "motion-samples.html"
TEMPLATE = ROOT / "zachs-motion-graphic-into-guide" / "assets" / "remotion-template"
CARDS = TEMPLATE / "src" / "motion" / "cards"
CATALOG = ROOT / "zachs-motion-graphic-into-guide" / "references" / "scene-catalog.md"

DUR = {"fade": 500, "up": 700, "pop": 450, "draw": 700, "wipe": 450, "ripple": 600, "grow": 700, "ring": 1600}

TYPE_BY_NAME = {
    "Flow diagram": "flow",
    "Numbered steps": "numberedSteps",
    "Big number": "countUp",
    "Screen recording": "screenRec",
    "You on camera": "onCamera",
    "Slider": "slider",
    "Funnel": "funnel",
    "Shape kit": "shapes",
    "Org chart": "orgChart",
    "Graphics with your face": "faceCorner",
    "Face that moves": "faceMoves",
    "Trigger and action": "trigger",
    "If / else branch": "ifElse",
    "Loop": "loop",
    "Webhook": "webhook",
    "Schedule": "schedule",
    "Queue": "queue",
    "Parallel tasks": "parallel",
    "Retry": "retry",
    "Human in the loop": "humanLoop",
    "Hub and spoke": "hub",
    "Bar chart": "barChart",
    "Line chart": "lineChart",
    "Donut chart": "donut",
    "KPI tiles": "kpi",
    "Progress steps": "progress",
    "Timeline": "timeline",
    "Calendar week": "week",
    "Leaderboard": "leaderboard",
    "Money saved": "moneySaved",
    "Balance scale": "balance",
    "Lever": "lever",
    "Iceberg": "iceberg",
    "Leaky bucket": "leakyBucket",
    "Stairs": "stairs",
    "Road map": "routeMap",
    "Puzzle pieces": "puzzle",
    "Magnet": "magnet",
    "Rocket": "rocket",
    "Lightbulb": "lightbulb",
    "Intro title": "introTitle",
    "Chapter title": "chapterTitle",
    "Checklist": "checklist",
    "Pros vs cons": "prosCons",
    "Myth vs fact": "mythFact",
    "Quote card": "quote",
    "Pro tip": "proTip",
    "Mistake warning": "mistake",
    "Join call to action": "joinCta",
    "End screen": "endScreen",
    "AI chat": "aiChat",
    "Prompt box": "promptBox",
    "Code editor": "codeEditor",
    "Inbox sorter": "inbox",
    "Phone alerts": "phoneAlerts",
    "Self-filling sheet": "sheet",
    "Drag and drop": "dragDrop",
    "Form to CRM": "formToCrm",
    "Page callouts": "callouts",
}

OVERLAY = {"onCamera", "proTip"}
FIT_NONE = {"faceMoves"}  # self-contained cam demo; do not scale

CSS = """
.sb{fill:#fff}
.fr{fill:#0a5cd8}
.tr{fill:#dddddd}
.tn{fill:#9dbeef}
.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}
.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}
.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}
.ln{stroke:#0b0b0b}
.la{stroke:#0a5cd8}
.lo{stroke:#fff}
.t{fill:#0b0b0b}
.tm{fill:#6b6b6b}
.to,.fo{fill:#fff}
text{font-family:Inter,sans-serif}
[data-a]{transform-box:fill-box;transform-origin:center}
.wl{transform-origin:left center}
""".replace("\n", "")

LEGACY = [
    {
        "type": "bigNumber",
        "dur": 4.6,
        "still": 3.5,
        "params": {
            "label": ["Made in my career", 0.4],
            "prefix": "$",
            "value": 750000,
            "at": 0.25,
            "underline": 1.3,
            "chips": [["Software", 2.2], ["Automations", 2.8, True]],
        },
    },
    {
        "type": "bigStat",
        "dur": 4.2,
        "still": 3.2,
        "params": {
            "value": "1%",
            "at": 0.3,
            "lines": [["better", 1.0], ["every day", 1.4]],
            "stairs": 1.5,
        },
    },
    {
        "type": "roadmap",
        "dur": 5.4,
        "still": 4.6,
        "params": {
            "title": ["Your roadmap", 0.2],
            "road": 0.4,
            "progress": [1.6, 2.2],
            "stops": [["Start", 0.5], ["Tools", 1.1], ["Automations", 1.6]],
            "goal": ["First client", 4.2],
        },
    },
    {
        "type": "bars",
        "dur": 4.2,
        "still": 3.4,
        "params": {
            "title": ["Your first client pays", 0.15],
            "axis": 0.25,
            "bars": [["$5K", 120, 0.7], ["$10K", 240, 1.2], ["$15K", 360, 1.8, True]],
            "note": ["per job", 2.4],
        },
    },
    {
        "type": "list",
        "dur": 4.0,
        "still": 3.2,
        "params": {
            "title": ["The tools", 0.2],
            "items": [["Grok", 0.8], ["Claude", 1.5, True], ["ChatGPT", 2.3]],
        },
    },
    {
        "type": "steps",
        "dur": 4.8,
        "still": 4.0,
        "params": {
            "title": ["Level up", 0.15],
            "items": [
                ["Know the tools", 0.4],
                ["Use the tools", 1.2],
                ["Make it a superpower", 2.2],
                ["Learn the connectors", 3.2],
            ],
        },
    },
]


def local(tag: str) -> str:
    return tag.split("}")[-1]


def preprocess(svg: str) -> str:
    svg = svg.replace(
        '<rect x="214" y="128" width="1200" height="680" rx="28" fill="#000" opacity=".16"/>',
        "",
    )
    svg = re.sub(r"#111(?![0-9A-Fa-f])", "#0b0b0b", svg)
    svg = re.sub(r"#555(?![0-9A-Fa-f])", "#6b6b6b", svg)
    svg = (
        svg.replace("#ff5f57", "#c4c4c4")
        .replace("#febc2e", "#a3a3a3")
        .replace("#28c840", "#6b6b6b")
        .replace("ui-monospace,Menlo,Consolas,monospace", "Inter,sans-serif")
        # page-only CSS variables do not exist in Remotion
        .replace("var(--acc)", "#0a5cd8")
        .replace("var(--sm)", "#6b6b6b")
    )
    return svg


def parent_map(root: ET.Element) -> dict:
    m = {root: None}
    for p in root.iter():
        for c in list(p):
            m[c] = p
    return m


def inherited(el, attr, parents) -> str | None:
    while el is not None:
        if el.get(attr):
            return el.get(attr)
        el = parents.get(el)
    return None


def mark_livehide(root: ET.Element, type_name: str) -> None:
    if type_name in ("onCamera", "proTip"):
        for el in root.iter():
            tag = local(el.tag)
            fill = (el.get("fill") or "").lower()
            if tag == "rect" and el.get("width") == "1600" and fill == "#2b2f35":
                el.set("data-livehide", "1")
            if tag == "text" and (el.text or "").strip() == "Your camera here":
                el.set("data-livehide", "1")
            if fill == "#4a5059" and tag in ("circle", "path"):
                el.set("data-livehide", "1")
    if type_name == "faceCorner":
        for el in root.iter():
            clip = el.get("clip-path") or ""
            if clip.startswith("url(#cam"):
                el.set("data-livehide", "1")
            if (
                local(el.tag) == "rect"
                and el.get("x") == "1150"
                and (el.get("fill") or "") == "none"
            ):
                el.set("data-livehide", "1")
    if type_name == "faceMoves":
        for el in root.iter():
            if el.get("data-cam"):
                el.set("data-livehide", "1")


def hidden(el, parents) -> bool:
    while el is not None:
        if el.get("data-livehide") == "1":
            return True
        el = parents.get(el)
    return False


def path_bbox(d: str):
    nums = [float(n) for n in re.findall(r"-?\d*\.?\d+(?:e[-+]?\d+)?", d)]
    if len(nums) < 4:
        return None
    xs, ys = nums[0::2], nums[1::2]
    if not xs or not ys:
        return None
    return (min(xs), min(ys), max(xs), max(ys))


def bbox_of(el, parents):
    tag = local(el.tag)
    if tag in ("style", "defs", "clipPath", "g"):
        return None

    def num(key, default=None):
        v = el.get(key)
        if v is None:
            return default
        try:
            return float(v)
        except ValueError:
            return default

    if tag == "rect":
        w, h = num("width", 0), num("height", 0)
        if w >= 1500 and h >= 800:
            return None  # full-bleed background
        x, y = num("x", 0), num("y", 0)
        return (x, y, x + w, y + h)
    if tag == "circle":
        cx, cy, r = num("cx", 0), num("cy", 0), num("r", 0)
        return (cx - r, cy - r, cx + r, cy + r)
    if tag == "ellipse":
        cx, cy, rx, ry = num("cx", 0), num("cy", 0), num("rx", 0), num("ry", 0)
        return (cx - rx, cy - ry, cx + rx, cy + ry)
    if tag == "text":
        x, y = num("x", 0), num("y", 0)
        size = float(inherited(el, "font-size", parents) or 32)
        content = "".join(el.itertext()).strip()
        if not content:
            return None
        w = size * 0.56 * len(content)
        anchor = el.get("text-anchor") or "start"
        top, bot = y - size * 0.85, y + size * 0.25
        if anchor == "middle":
            return (x - w / 2, top, x + w / 2, bot)
        if anchor == "end":
            return (x - w, top, x, bot)
        return (x, top, x + w, bot)
    if tag == "path":
        cls = el.get("class") or ""
        fill = el.get("fill") or ""
        if fill == "none" and not cls and not el.get("stroke"):
            return None
        return path_bbox(el.get("d") or "")
    if tag in ("line", "polyline", "polygon"):
        pts = el.get("points") or ""
        box = path_bbox(pts) if pts else None
        if box:
            return box
        if tag == "line":
            x1, y1, x2, y2 = num("x1", 0), num("y1", 0), num("x2", 0), num("y2", 0)
            return (min(x1, x2), min(y1, y2), max(x1, x2), max(y1, y2))
    return None


def overlaps(box, zone, min_area=0):
    if box is None:
        return False
    x1, y1 = max(box[0], zone[0]), max(box[1], zone[1])
    x2, y2 = min(box[2], zone[2]), min(box[3], zone[3])
    if x2 <= x1 or y2 <= y1:
        return False
    return (x2 - x1) * (y2 - y1) > min_area


def clears(root, parents, zone, text_area=40, shape_area=900) -> bool:
    for el in root.iter():
        if hidden(el, parents):
            continue
        box = bbox_of(el, parents)
        if box is None:
            continue
        tag = local(el.tag)
        limit = text_area if tag == "text" else shape_area
        if overlaps(box, zone, limit):
            return False
    return True


def key_offsets(keys):
    n = len(keys)
    offs = [None] * n
    for i, k in enumerate(keys):
        if "offset" in k:
            offs[i] = float(k["offset"])
    if not n:
        return offs
    if offs[0] is None:
        offs[0] = 0.0
    if offs[-1] is None:
        offs[-1] = 1.0
    i = 0
    while i < n:
        if offs[i] is None:
            j = i
            while j < n and offs[j] is None:
                j += 1
            left, right = offs[i - 1], offs[j]
            span = j - (i - 1)
            for t in range(i, j):
                offs[t] = left + (right - left) * (t - (i - 1)) / span
            i = j
        else:
            i += 1
    return offs


def shown_range(beat):
    dly, dur, fx = beat["ms"], beat["durMs"], beat["fx"]
    if fx in ("fade", "up", "pop", "draw", "wipe", "grow", "ring"):
        return (dly + dur * 0.4, None)
    if fx == "ripple":
        return (dly + dur * 0.05, dly + dur * 0.65)
    keys = beat.get("keys")
    if fx == "k" and keys:
        has_op = any("opacity" in k for k in keys)
        if not has_op:
            return (dly, None)
        offs = key_offsets(keys)

        def op_at(p):
            if not offs:
                return 1.0
            if p <= offs[0]:
                return float(keys[0].get("opacity", 1))
            for i in range(len(offs) - 1):
                if offs[i] <= p <= offs[i + 1] + 1e-9:
                    span = (offs[i + 1] - offs[i]) or 1
                    u = min(1, max(0, (p - offs[i]) / span))
                    o0 = keys[i].get("opacity")
                    o1 = keys[i + 1].get("opacity")
                    if o0 is None and o1 is None:
                        return 1.0
                    if o0 is None:
                        o0 = o1
                    if o1 is None:
                        o1 = o0
                    return float(o0) + (float(o1) - float(o0)) * u
            return float(keys[-1].get("opacity", 1))

        ps = [i / 40 for i in range(41)]
        vis = [p for p in ps if op_at(p) > 0.45]
        if not vis:
            return (dly + dur, dly + dur)
        t0 = dly + vis[0] * dur
        t1 = dly + vis[-1] * dur
        if vis[-1] >= 0.98:
            return (t0, None)
        return (t0, t1)
    return (dly, None)


def still_and_end(beats, counts):
    ranges = [shown_range(b) for b in beats] or [(0, None)]
    max_end = 0
    for b in beats:
        max_end = max(max_end, b["ms"] + b["durMs"])
    for c in counts:
        max_end = max(max_end, c["atMs"] + c["durMs"])
    max_end = max(max_end, 800)

    def visible(t):
        n = 0
        for a, b in ranges:
            if t + 1e-6 >= a and (b is None or t <= b + 1e-6):
                n += 1
        return n

    best_t, best_n = 0, -1
    t = 0
    while t <= max_end + 20:
        n = visible(t)
        if n >= best_n:
            best_n = n
            best_t = t
        t += 40
    # Land after a count finishes when the picture is still mostly there,
    # so the still shows the final number.
    count_end = max((c["atMs"] + c["durMs"] for c in counts), default=0)
    if count_end > best_t and visible(count_end) >= max(1, best_n - 2):
        best_t = count_end
    return best_t, max_end


def tokenize(root: ET.Element):
    texts, counts, beats = [], [], []
    parents = parent_map(root)
    for el in root.iter():
        da = el.get("data-a")
        if da:
            fx, ms = da.split("@", 1)
            dur = float(el.get("data-d") or DUR.get(fx, 700))
            keys = None
            if fx == "k":
                keys = json.loads(el.get("data-k"))
            bi = len(beats)
            beats.append({"id": f"b{bi}", "ms": float(ms), "fx": fx, "durMs": dur, "keys": keys})
            link = el.get("data-ring") or (el.get("data-bar") or "").split(",")[0]
            if link:
                beats[-1]["count"] = int(link)
            el.set("data-a", f"{fx}@{{{{b{bi}}}}}")
        dc = el.get("data-count")
        if dc:
            parts = dc.split("@")
            to, at, dur = float(parts[0]), float(parts[1]), float(parts[2])
            frm = float(parts[3]) if len(parts) > 3 else 0.0
            ci = len(counts)
            counts.append({"id": f"c{ci}", "to": to, "from": frm, "atMs": at, "durMs": dur})
            el.set("data-count", f"{{{{c{ci}}}}}@{{{{c{ci}a}}}}@{{{{c{ci}d}}}}@{{{{c{ci}f}}}}")
            if el.text and el.text.strip():
                el.text = f"{{{{c{ci}f}}}}"
        # text slots: element text and tail (tails belong to this node, shown after it)
        if el.get("data-count"):
            pass
        elif el.text and el.text.strip():
            size = float(inherited(el, "font-size", parents) or 0)
            weight = float(inherited(el, "font-weight", parents) or 400)
            ti = len(texts)
            texts.append({
                "id": f"t{ti}",
                "def": el.text,
                "role": "text",
                "size": size,
                "weight": weight,
            })
            el.text = f"{{{{t{ti}}}}}"
        if el.tail and el.tail.strip():
            # tail is rendered as part of the parent text run; keep it editable
            host = parents.get(el)
            if host is None:
                host = el
            size = float(inherited(host, "font-size", parents) or 0)
            weight = float(el.get("font-weight") or inherited(host, "font-weight", parents) or 400)
            ti = len(texts)
            texts.append({
                "id": f"t{ti}",
                "def": el.tail,
                "role": "text",
                "size": size,
                "weight": weight,
            })
            el.tail = f"{{{{t{ti}}}}}"
    title_index = 0
    for i, slot in enumerate(texts):
        label = slot["def"].strip()
        if slot["size"] >= 54 and slot["size"] <= 120 and slot["weight"] >= 700 and len(label) >= 3:
            title_index = i
            break
    if texts:
        texts[title_index]["role"] = "title"
    return texts, counts, beats, title_index


def load_figures():
    html = HTML.read_text()
    main = html.split("<main>", 1)[1].split("</main>", 1)[0]
    section = ""
    pos = 0
    out = []
    before_after = 0
    for m in re.finditer(r"<h2>(.*?)</h2>|<figure>(.*?)</figure>", main, re.S):
        if m.group(1):
            section = re.sub(r"\s+", " ", m.group(1)).strip()
            continue
        fig = m.group(2)
        name = re.search(r"<b>(.*?)</b>", fig).group(1).strip()
        look = re.sub(r"\s+", " ", re.search(r"<small>(.*?)</small>", fig).group(1)).strip()
        svg = re.search(r"<svg\b.*?</svg>", fig, re.S).group(0)
        if 'viewBox="0 0 1080 1920"' in svg:
            continue  # 9:16 samples come from build_vertical.py
        if name == "Before and after":
            before_after += 1
            type_name = "compare" if before_after == 1 else "tidyDesk"
        else:
            type_name = TYPE_BY_NAME[name]
        out.append((type_name, name, look, section, svg))
    return out


def build_card(type_name, name, look, section, svg):
    svg = preprocess(svg)
    root = ET.fromstring(svg)
    mark_livehide(root, type_name)
    parents = parent_map(root)
    corner = clears(root, parents, (1150, 540, 1600, 900))
    right = clears(root, parents, (860, 0, 1600, 900))
    # This card is drawn around the corner hole. A false overlap would scale it
    # off the hole the footage sits in.
    if type_name == "faceCorner":
        corner = True
    # Bars change size with the numbers, so custom data could reach the face box.
    if type_name == "leaderboard":
        corner = False
    texts, counts, beats, title_index = tokenize(root)
    style = ET.Element("style")
    style.text = CSS
    root.insert(0, style)
    still, end = still_and_end(beats, counts)
    if counts:
        count_end = max(c["atMs"] + c["durMs"] for c in counts)
        if still < count_end and count_end - still <= 1000:
            still = count_end
    seconds = max(2.8, round((end + 500) / 1000, 2))
    # drop parsed keyframes from the shipped beats
    beat_out = [{k: v for k, v in b.items() if k != "keys"} for b in beats]
    text_out = [{"id": t["id"], "def": t["def"], "role": t["role"]} for t in texts]
    serialized = ET.tostring(root, encoding="unicode")
    if "var(--" in serialized:
        raise ValueError(f"{type_name}: CSS variable has no value in Remotion")
    # prove data-k still parses after serialization
    for el in root.iter():
        if el.get("data-k"):
            json.loads(el.get("data-k"))
    card = {
        "type": type_name,
        "name": name,
        "look": look,
        "section": section,
        "overlay": type_name in OVERLAY,
        "clearsCorner": corner,
        "clearsRight": right,
        "fit": "none" if type_name in FIT_NONE else "auto",
        "seconds": seconds,
        "stillMs": still,
        "titleIndex": title_index if texts else -1,
        "texts": text_out,
        "counts": counts,
        "beats": beat_out,
        "svg": serialized,
    }
    if type_name in HOLD:
        card = {"type": type_name, "hold": True, **card}
    return card


HOLD = {"endScreen"}  # stays in the library, used only when Zach asks
NOTES = {
    "hub": "Each node box grows so its label fits.",
    "lever": "The blue weight grows to fit its word.",
    "iceberg": "The white tip sits above the waterline, with a dark outline, and the hidden part is below.",
    "stairs": "The word inside a step shrinks so it stays inside the bar.",
}


def example(card):
    """A short plan.json scene. Times are original-video seconds, clock starts at `from`."""
    start = 12.0
    ex = {"type": card["type"], "from": start, "to": round(start + card["seconds"], 2)}
    if card["texts"]:
        title = card["texts"][card["titleIndex"]]["def"].strip()
        ex["title"] = title
        labels = []
        for i, t in enumerate(card["texts"]):
            if i == card["titleIndex"]:
                continue
            s = t["def"].strip()
            if s:
                labels.append(s)
        # keep the example short: title plus up to 4 other strings
        if labels:
            ex["texts"] = [None] * len(card["texts"])
            ex["texts"][card["titleIndex"]] = title
            shown = 0
            for i, t in enumerate(card["texts"]):
                if i == card["titleIndex"]:
                    continue
                if t["def"].strip() and shown < 4:
                    ex["texts"][i] = t["def"]
                    shown += 1
            # drop the sparse demo if it's mostly nulls; catalog lists full defaults
            if shown == 0:
                del ex["texts"]
            else:
                # compact: only leading defined entries are confusing. Use a note via full defaults instead.
                # Ship a dense list of the first few non-title strings under `texts` matching index order,
                # with defaults for the ones we don't override — the player treats a short array as overrides
                # by index, so we only include a prefix of replacements.
                prefix = []
                for i, t in enumerate(card["texts"]):
                    if i > card["titleIndex"] and len(prefix) >= 3:
                        break
                    if i == card["titleIndex"]:
                        prefix.append(t["def"].strip() or t["def"])
                    else:
                        prefix.append(t["def"])
                    if i >= card["titleIndex"] and len([x for x in prefix if str(x).strip()]) >= 4:
                        break
                ex["texts"] = prefix
    if card["counts"]:
        ex["counts"] = [c["to"] for c in card["counts"][:4]]
    return ex


def write_card(card: dict) -> None:
    body = json.dumps(card, ensure_ascii=False, indent=2)
    text = (
        "import type {CardDef} from '../types';\n\n"
        f"const card = {body} satisfies CardDef;\n\n"
        "export default card;\n"
    )
    (CARDS / f"{card['type']}.ts").write_text(text)


def write_index(cards):
    lines = ["import type {CardDef} from '../types';"]
    for c in cards:
        lines.append(f"import {c['type']} from './{c['type']}';")
    lines.append("")
    lines.append("export const CARDS: CardDef[] = [")
    for c in cards:
        lines.append(f"  {c['type']},")
    lines.append("];")
    lines.append("")
    (CARDS / "index.ts").write_text("\n".join(lines))


def write_gallery(cards):
    segments = []
    t = 0.0
    for spec in LEGACY:
        dur = spec["dur"]
        segments.append({
            "type": spec["type"],
            "from": round(t, 3),
            "to": round(t + dur, 3),
            "still": round(t + spec["still"], 3),
            "params": spec["params"],
        })
        t += dur
    for c in cards:
        dur = c["seconds"]
        segments.append({
            "type": c["type"],
            "from": round(t, 3),
            "to": round(t + dur, 3),
            "still": round(t + c["stillMs"] / 1000, 3),
            "params": {},
        })
        t += dur
    doc = {"fps": 30, "duration": round(t, 3), "segments": segments}
    (TEMPLATE / "src" / "motion" / "gallery.json").write_text(json.dumps(doc, indent=2) + "\n")
    return doc


def fmt_texts(card):
    parts = []
    for i, t in enumerate(card["texts"]):
        flag = "title" if i == card["titleIndex"] else "text"
        shown = t["def"].replace("\n", " ")
        parts.append(f"{i}. {shown!r} ({flag})")
    return parts


def write_catalog(cards):
    lines = []
    lines.append("# Remotion scene catalog")
    lines.append("")
    lines.append("Every card in `assets/motion-samples.html` has a scene type you can drop into `src/plan.json`. The six original intro scenes (`bigNumber`, `bigStat`, `roadmap`, `bars`, `list`, `steps`) are unchanged and listed first. Times are **original-video seconds**, the same clock as the worked example in `src/plan.json`.")
    lines.append("")
    lines.append("## How a library scene plays")
    lines.append("")
    lines.append("- `from` / `to`: when the scene is on screen (original-video seconds).")
    lines.append("- The sample motion starts at `start`. If you omit `start`, it starts at `from`. Built-in delays (a box that pops 0.5s into the sample) are measured from `start` in finished-video time, so a pause cut never skips part of a graphic.")
    lines.append("- `title`: replaces the headline.")
    lines.append("- `texts`: array of strings, index-aligned with the defaults below. A shorter array overrides only the leading slots. Each entry replaces that text exactly, including a leading space on slots that are a tail after a bold number.")
    lines.append("- `counts`: the numbers that count up (or down), in order. `countFrom`, `countAt` (original-video seconds), and `countDur` (seconds) override the start value, the moment the count begins, and how long it takes. In `barChart`, `leaderboard`, and `donut`, the bars and the ring are sized from these numbers (the donut is a percent, 0-100).")
    lines.append("- `beats`: optional array of original-video seconds, one per animated element in the order they appear in the sample. Omit it to keep the sample's stagger. `null` in a slot keeps that element's sample delay.")
    lines.append("- `fit`: `\"auto\"` (default) scales the card so it stays out of the face box. `corner` keeps clear of x>1150, y>540. `right` keeps clear of x>860. `\"none\"` leaves the full 1600×900 sample (the face box may cover a corner). Cards that already sit outside the corner box are not scaled on `corner`.")
    lines.append("- `faceCorner` and `onCamera` / `proTip` draw a gray stand-in for the camera in the gallery. In a real edit the stand-in is hidden and the footage shows through. `onCamera` and `proTip` are overlays: they render on top of a full-screen face (`cam` layout `full`). Other scenes render only while the face is in `corner` or `right`, same as the original intro scenes.")
    lines.append("- `faceMoves` is the sample of a moving face box. It does not drive the real camera. Move the real box with `cam` in the plan, and use the other scenes for the graphics.")
    lines.append("- Sound effects from the HTML sample are not rendered. They stay off.")
    lines.append("- A label stays inside its box. Chips and hub nodes grow to the words, up to the box next door. Words in bars, panels, and badges shrink until they fit. `node check-labels.mjs` in `assets/remotion-template` loads every scene, wide and tall, with a long label and fails if any word is clipped.")
    lines.append("- Gallery stills (full 1600×900, no face crop) live in `assets/remotion-template/gallery-stills/`. The `Gallery` composition plays every scene in order, including the six original ones.")
    lines.append('- Vertical stills (1080×1920, graphic on top, face card below) live in `assets/remotion-template/gallery-stills-vertical/`. Render them with `node render-gallery.mjs --vertical`.')
    lines.append("")
    lines += ['## Vertical mode', '', 'Put `"format": "vertical"` at the top of `plan.json`, or pass `--vertical` to `render.mjs`. The frame becomes 1080×1920. Every scene type has its own tall layout: bigger type, stacked rows, and content kept in the top band so the face card does not cover it.', '', '- `cam`: `full` is full-screen face. `corner`, `right`, and `split` put the face in the rounded card under the graphic. A change from the card to `full` is the end-of-video move.', '- Overlays: `name`, `word`, and `caption`. On a vertical frame, `caption` and `word` sit between the graphic and the face card.', '- 16:9 plans with no `format` field render exactly as before.']
    lines.append("")
    lines.append("Style notes vs the HTML sample: window traffic lights are neutral grays (no extra colors), the screen-recording drop shadow is gone, the code editor is Inter (not a monospace font) on `#0b0b0b`, and track gray `.tr` is the sample's 14% ink mix `#dddddd`.")
    lines.append("")
    lines.append("## Original intro scenes")
    lines.append("")
    lines.append("These are the scenes already used by `src/plan.json`. Their params are absolute original-video seconds. Do not rename them.")
    lines.append("")
    legacy_docs = [
        ("bigNumber", "Big count with a label, an underline, and chips.",
         '{"type":"bigNumber","from":2.6,"to":7.9,"label":["Made in my career",3.05],"prefix":"$","value":750000,"at":2.84,"underline":4.0,"chips":[["Software",5.48],["Automations",6.08,true]]}'),
        ("bigStat", "One huge stat, two lines, and a rising stair line.",
         '{"type":"bigStat","from":12.8,"to":16.2,"value":"1%","at":13.58,"lines":[["better",14.28],["every day",14.64]],"stairs":14.7}'),
        ("roadmap", "A road, stops, and a goal flag. Three stops use the original spots. More stops spread along the same road, leaving the end for the flag.",
         '{"type":"roadmap","from":16.2,"to":27,"title":["Your roadmap",18.9],"road":19.24,"progress":[22.4,3.7],"stops":[["Start",19.3],["Tools",20.7],["Automations",21.9]],"goal":["First client",26.14]}'),
        ("bars", "Bars that grow from a shared baseline. Height is pixels, max about 360.",
         '{"type":"bars","from":27,"to":31.4,"title":["Your first client pays",27.1],"axis":27.2,"bars":[["$5K",120,27.86],["$10K",240,28.36],["$15K",360,29.08,true]],"note":["per job",29.7]}'),
        ("list", "Rows on the left. Use with the face box on the right. Four rows use the original spacing. More rows shrink to fit the frame and stay left of x=860.",
         '{"type":"list","from":35,"to":40.3,"title":["The tools",35.4],"items":[["Grok",37.2],["Claude",37.9,true],["ChatGPT",38.8]]}'),
        ("steps", "Numbered steps. Four steps use the original spacing. More steps shrink to fit the frame.",
         '{"type":"steps","from":40.3,"to":48.4,"title":["Level up",40.4],"items":[["Know the tools",40.52],["Use the tools",41.66],["Make it a superpower",44.84],["Learn the connectors",46.96]]}'),
    ]
    for typ, look, ex in legacy_docs:
        lines.append(f"### `{typ}`")
        lines.append("")
        lines.append(look)
        lines.append("")
        lines.append("```json")
        lines.append(ex)
        lines.append("```")
        lines.append("")
    lines.append("## Library scenes")
    lines.append("")
    lines.append(f"{len(cards)} scenes, one per sample card. `routeMap` is the sample road map; the intro's `roadmap` scene is separate. `countUp` is the sample big number; the intro's `bigNumber` scene is separate. `barChart` and `numberedSteps` match the sample cards the same way.")
    lines.append("")
    section = None
    for c in cards:
        if c["section"] != section:
            section = c["section"]
            lines.append(f"## {section}")
            lines.append("")
        face = "full-screen overlay" if c["overlay"] else ("full sample (not auto-scaled)" if c["fit"] == "none" else ("corner, already clear" if c["clearsCorner"] else "corner, auto-scaled to clear the face"))
        lines.append(f"### `{c['type']}` — {c['name']}")
        lines.append("")
        if c.get("hold"):
            lines.append("**Do not use unless Zach asks.** He has no YouTube end screens set up, so this card should not be placed at the end of a video on its own. The component stays in the library so it can come back later. It is not part of any default end-of-video template.")
            lines.append("")
        look = " ".join(x for x in (c["look"], NOTES.get(c["type"])) if x)
        lines.append(f"{look} About {c['seconds']:.1f}s. Face: {face}.")
        lines.append("")
        if c["texts"]:
            lines.append("Text slots:")
            lines.append("")
            for row in fmt_texts(c):
                lines.append(f"- {row}")
            lines.append("")
        if c["counts"]:
            bits = [f"{c_['id']} {c_['from']:g} → {c_['to']:g} at {c_['atMs']/1000:.2f}s" for c_ in c["counts"]]
            lines.append("Counts: " + "; ".join(bits) + ".")
            lines.append("")
        if c["beats"]:
            first = c["beats"][0]
            last = c["beats"][-1]
            lines.append(f"Beats: {len(c['beats'])} (first `{first['fx']}` at {first['ms']/1000:.2f}s, last `{last['fx']}` at {last['ms']/1000:.2f}s).")
            lines.append("")
        lines.append("```json")
        lines.append(json.dumps(example(c), ensure_ascii=False))
        lines.append("```")
        lines.append("")
    CATALOG.write_text("\n".join(lines))


def main():
    figures = load_figures()
    assert len(figures) == 61, len(figures)
    if CARDS.exists():
        for p in CARDS.glob("*.ts"):
            p.unlink()
    CARDS.mkdir(parents=True, exist_ok=True)
    cards = []
    for type_name, name, look, section, svg in figures:
        card = build_card(type_name, name, look, section, svg)
        cards.append(card)
        write_card(card)
        print(f"{card['type']:16} texts={len(card['texts']):2} counts={len(card['counts']):2} beats={len(card['beats']):2} {card['seconds']:5.2f}s still={card['stillMs']:5.0f} corner={card['clearsCorner']} right={card['clearsRight']} overlay={card['overlay']}")
    types = [c["type"] for c in cards]
    assert len(types) == len(set(types))
    write_index(cards)
    write_gallery(cards)
    write_catalog(cards)
    print(f"wrote {len(cards)} cards")


if __name__ == "__main__":
    main()
