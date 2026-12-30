"""9:16 drawings that need more than a simple stack.

`wide()` reuses the landscape drawing, scaled and moved into the top band, so a
fix to the 16:9 card reaches the 9:16 one. Cards whose text would get too small
that way are laid out again below. Run build_cards.py first.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

CARDS_DIR = Path(__file__).resolve().parents[1] / "src" / "motion" / "cards"


def wide(name: str, scale: float, x: float, y: float, swaps: list[tuple[str, str]], clip: str = "") -> str:
    source = (CARDS_DIR / f"{name}.ts").read_text()
    card = json.loads(source[source.index("{", source.index("const card")):source.rindex("} satisfies") + 1])
    body = re.sub(r"^.*?</style>", "", card["svg"], flags=re.S).rsplit("</svg>", 1)[0]
    body = re.sub(r'<rect width="1600" height="900" class="sb" ?/>', "", body)
    for old, new in swaps:
        if old not in body:
            raise SystemExit(f"{name}: landscape card no longer has {old!r}; update vertical_art.py")
        body = body.replace(old, new)
    art = f'<g transform="translate({x} {y}) scale({scale})">{body}</g>'
    return f"<g {clip}>{art}</g>" if clip else art


def b(i): return "{{b%d}}" % i
def t(i): return "{{t%d}}" % i


def count(i):
    c = "{{c%d" % i
    return f'data-count="{c}}}}}@{c}a}}}}@{c}d}}}}@{c}f}}}}"', f"{c}f}}}}"


def k(beat, ms, frames, sound=""):
    s = f' data-s="{sound}"' if sound else ""
    return f"data-a=\"k@{b(beat)}\" data-d=\"{ms}\"{s} data-k='{json.dumps(frames)}'"


def title():
    return f'<text x="540" y="320" text-anchor="middle" font-size="56" font-weight="800" class="t" data-a="up@{b(0)}">{t(0)}</text>'


CURSOR = ('<path d="M0 0 L0 44 L12 33 L20 52 L28 48 L20 30 L36 30 Z" fill="#0b0b0b" stroke="#fff" '
          'stroke-width="3" stroke-linejoin="round" ')

ART: dict[str, tuple[str, str]] = {}

ART["balance"] = (wide("balance", .9, -180, 212, []), "Balance scale")
ART["lever"] = (wide("lever", .7, -20, 300, [
    ('y="130" text-anchor="middle" font-size="62"', 'y="30" text-anchor="middle" font-size="80"'),
    ('font-size="40"', 'font-size="52"'), ('font-size="44"', 'font-size="52"')]), "Lever")
ART["leakyBucket"] = (wide("leakyBucket", 1, -260, 250, [
    ('y="120" text-anchor="middle" font-size="62"', 'y="70" text-anchor="middle" font-size="56"'),
    ('<rect x="1080" y="440" width="320"', '<rect x="1000" y="440" width="280"'),
    ('<text x="1240" y="506"', '<text x="1140" y="506"')]), "Leaky bucket")
ART["puzzle"] = (wide("puzzle", 1.1, -340, 139, [
    ('y="130" text-anchor="middle" font-size="62"', 'y="165" text-anchor="middle" font-size="51"')]), "Puzzle")
ART["magnet"] = (wide("magnet", .78, -122, 230, [
    ('x="800" y="130" text-anchor="middle" font-size="62"', 'x="849" y="115" text-anchor="middle" font-size="72"'),
    ('y="700" text-anchor="middle" font-size="44"', 'y="700" text-anchor="middle" font-size="52"'),
    ('x="1120" y="820" text-anchor="end" font-size="72"', 'x="810" y="930" text-anchor="end" font-size="130"'),
    ('x="1140" y="820" font-size="44"', 'x="830" y="930" font-size="56"')]), "Lead magnet")
ART["rocket"] = (wide("rocket", 1, -360, 190, [
    ('x="800" y="120" text-anchor="middle" font-size="62"', 'x="900" y="130" text-anchor="middle" font-size="56"'),
    ("M300 800 H900", "M430 800 H790")]), "Rocket")
ART["lightbulb"] = (wide("lightbulb", 1, -260, 215, [
    ('y="120" text-anchor="middle" font-size="62"', 'y="105" text-anchor="middle" font-size="56"'),
    ('<text x="140"', '<text x="320"'),
    ('<rect x="1060" y="380" width="400"', '<rect x="990" y="380" width="300"'),
    ('<text x="1260" y="446" text-anchor="middle" font-size="44"', '<text x="1140" y="444" text-anchor="middle" font-size="40"')]), "Light bulb")
ART["schedule"] = (wide("schedule", .86, -105, 215, [
    ('x="800" y="150" text-anchor="middle" font-size="62"', 'x="750" y="122" text-anchor="middle" font-size="65"'),
    ('font-size="28"', 'font-size="32"'), ('font-size="40"', 'font-size="44"')]), "Schedule")
ART["queue"] = (wide("queue", .75, -56, 270, [
    ('x="800" y="170" text-anchor="middle" font-size="62"', 'x="795" y="67" text-anchor="middle" font-size="75"'),
    ('font-size="36"', 'font-size="48"'), ('y="752"', 'y="765"'), ('y="630"', 'y="640"')]), "Queue")
ART["humanLoop"] = (wide("humanLoop", .76, -79, 230, [
    ('x="800" y="150" text-anchor="middle" font-size="62"', 'x="815" y="118" text-anchor="middle" font-size="74"'),
    ('font-size="40"', 'font-size="50"'), ('font-size="34"', 'font-size="42"'), ('y="710"', 'y="720"')]), "Human in the loop")
ART["phoneAlerts"] = (wide("phoneAlerts", .95, -491, 273, [
    ('<text x="120" y="420"', '<text x="1070" y="270"'), ('<text x="120" y="500"', '<text x="1070" y="345"'),
    ('<text x="1120" y="480"', '<text x="1060" y="590"'), ('<text x="1120" y="560"', '<text x="1070" y="665"'),
    ('font-size="24"', 'font-size="28"'), ('font-size="30"', 'font-size="34"')]), "Phone alerts")
ART["sheet"] = (wide("sheet", .76, -68, 263, [
    ('y="130" font-size="60"', 'y="108" font-size="74"'), ('font-size="34"', 'font-size="38"'),
    ('font-size="32"', 'font-size="38"'), ('font-size="28"', 'font-size="32"')]), "Leads sheet")
ART["callouts"] = (wide("callouts", .76, -68, 325, [('font-size="34"', 'font-size="44"')]), "Callouts")
ART["screenRec"] = ('<defs><clipPath id="v-rec"><rect x="60" y="400" width="960" height="540" rx="28"/></clipPath></defs>'
                    + wide("screenRec", .6, 60, 400, [('font-size="46"', 'font-size="56"')], 'clip-path="url(#v-rec)"')
                    + '<rect x="60" y="400" width="960" height="540" rx="28" class="bx ink" style="fill:none"/>', "Screen recording")

# Inbox: emails on top, three folders below.
o = [title(), '<rect x="60" y="360" width="960" height="430" rx="28" class="tr"/>',
     f'<text x="95" y="415" font-size="36" font-weight="800" class="t">{t(1)}</text>']
FOLDER = (210, 540, 870)
for i, x in enumerate(FOLDER):
    attr, final = count(i)
    o.append(f'<g data-a="pop@{b(1 + i)}" data-s="pop"><rect x="{x - 150}" y="835" width="110" height="50" rx="14" class="ab ink"/>'
             f'<rect x="{x - 150}" y="860" width="300" height="180" rx="24" class="bx ink"/>'
             f'<text x="{x}" y="925" text-anchor="middle" font-size="38" font-weight="800" class="t">{t(2 + i)}</text>'
             f'<text x="{x}" y="1005" text-anchor="middle" font-size="64" font-weight="800" class="tm" {attr}>{final}</text></g>')
for i, folder in enumerate((0, 1, 2, 0)):
    y = 435 + 86 * i
    still = {"transform": "translate(0px,0px) scale(1)", "opacity": 1}
    go = {"transform": f"translate({FOLDER[folder] - 540}px,{950 - y - 38}px) scale(.3)", "opacity": 0}
    o.append(f'<g {k(4 + i, 700, [still, {**still, "offset": .2}, go], "whoosh")}><rect x="95" y="{y}" width="890" height="76" rx="18" class="bx ink"/>'
             f'<circle cx="145" cy="{y + 38}" r="18" class="ab"/><text x="185" y="{y + 50}" font-size="36" font-weight="600" class="t">{t(5 + i)}</text></g>')
o.append(f'<g data-a="pop@{b(8)}" data-s="ding"><rect x="370" y="550" width="340" height="90" rx="45" class="ab ink"/>'
         f'<text x="540" y="609" text-anchor="middle" font-size="40" font-weight="800" class="to">{t(9)}</text></g>')
ART["inbox"] = ("\n".join(o), "Inbox sorting")

# Drag and drop: block tray on top, workflow runs down.
def block(x, y, w, h, text, blue, size=34):
    c, tc = ("ab", "to") if blue else ("bx", "t")
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="20" class="{c} ink"/><text x="{x + w / 2:g}" y="{y + h / 2 + size * .36:g}" '
            f'text-anchor="middle" font-size="{size}" font-weight="800" class="{tc}">{text}</text>')


o = [title(), '<rect x="60" y="350" width="960" height="720" rx="28" class="bx ink"/><rect x="80" y="370" width="920" height="160" rx="22" class="tr"/>',
     f'<text x="105" y="412" font-size="30" font-weight="800" class="t">{t(1)}</text>']
for i in range(3):
    o.append(f'<g data-a="pop@{b(1 + i)}">{block(105 + 295 * i, 432, 280, 78, t(2 + i), i == 0)}</g>')
o += [f'<g data-a="pop@{b(4)}" data-s="pop">{block(330, 556, 420, 100, t(5), False)}</g>',
      f'<path d="M540 664 V696 M524 682 L540 698 L556 682" class="ln ink" data-a="draw@{b(5)}"/>',
      f'<g data-a="fade@{b(6)}"><rect x="330" y="706" width="420" height="100" rx="20" fill="none" stroke="#6b6b6b" stroke-width="4" stroke-dasharray="14 12"/></g>',
      f'<text x="540" y="767" text-anchor="middle" font-size="32" class="tm" {k(7, 200, [{"opacity": 1}, {"opacity": 0}])}>{t(6)}</text>',
      f'<g data-a="pop@{b(8)}" data-s="pop">{block(330, 856, 420, 100, t(7), False)}</g>',
      f'<g data-a="pop@{b(9)}" data-s="pop">{block(330, 706, 420, 100, t(8), True)}</g>',
      f'<path d="M540 814 V846 M524 832 L540 848 L556 832" class="ln ink" data-a="draw@{b(10)}" data-s="whoosh"/>',
      f'<circle cx="345" cy="471" r="40" fill="none" stroke="#0b0b0b" stroke-width="6" data-a="ripple@{b(11)}" data-s="click"/>']
drop = "translate(295px,285px)"
o.append(f'<g {k(12, 1400, [{"transform": "translate(0px,0px)"}, {"transform": drop, "offset": .85}, {"transform": drop}])}>'
         f'<g {k(13, 1400, [{"opacity": 0}, {"opacity": 1, "offset": .01}, {"opacity": 1, "offset": .85}, {"opacity": 0}])}>{block(105, 432, 280, 78, t(9), True)}</g>'
         f'{CURSOR}{k(14, 850, [{"transform": "translate(800px,900px)"}, {"transform": "translate(345px,476px)"}])}/></g>')
o.append(f'<g data-a="pop@{b(15)}" data-s="ding"><rect x="340" y="976" width="400" height="76" rx="38" class="ab ink"/>'
         f'<text x="540" y="1026" text-anchor="middle" font-size="36" font-weight="800" class="to">{t(10)}</text></g>')
ART["dragDrop"] = ("\n".join(o), "Drag and drop")

# Tidy desk: the pile on top, the clean dashboard below.
def head(y, beat, text): return f'<text x="60" y="{y}" font-size="52" font-weight="800" class="t" data-a="up@{b(beat)}">{text}</text>'


bar = lambda x, y, w: f'<rect x="{x}" y="{y}" width="{w}" height="16" rx="8" class="tr"/>'
window = lambda w, h, inner: f'<rect width="{w}" height="{h}" rx="18" class="bx ink"/><path d="M0 38 V18 Q0 0 18 0 H{w - 18} Q{w} 0 {w} 18 V38 Z" class="tr"/>{inner}'
pile = [(1, 70, 365, -6, window(330, 200, bar(28, 65, 200) + bar(28, 98, 260) + bar(28, 131, 150))),
        (2, 330, 380, 5, window(350, 210, '<rect x="28" y="62" width="130" height="120" rx="12" class="tr"/>' + bar(185, 70, 130) + bar(185, 105, 100) + bar(185, 140, 120))),
        (3, 650, 350, -10, '<rect width="150" height="150" rx="16" class="tn ink"/><path d="M28 48 H122 M28 78 H112 M28 108 H80" class="ln"/>'),
        (4, 850, 440, 9, '<rect width="140" height="140" rx="16" class="tr"/><path d="M28 46 H112 M28 78 H92" class="ln"/>'),
        (5, 720, 460, -5, '<path d="M0 0 H88 L122 34 V132 H0 Z" class="bx ink"/><path d="M88 0 V34 H122 M24 64 H98 M24 94 H84" class="ln ink"/>')]
o = [head(320, 0, t(0))]
o += [f'<g data-a="pop@{b(i)}" data-s="pop"><g transform="translate({x} {y}) rotate({r})">{art}</g></g>' for i, x, y, r, art in pile]
o += [f'<text x="1020" y="320" text-anchor="end" font-size="36" font-weight="600" class="tm" data-a="fade@{b(6)}">{t(1)}</text>',
      f'<path d="M60 635 H1020" class="ln ink" data-a="draw@{b(7)}" data-s="whoosh"/>', head(700, 8, t(2)),
      f'<rect x="60" y="725" width="960" height="350" rx="28" class="bx ink" data-a="pop@{b(9)}" data-s="pop"/>']
for i in range(3):
    attr, final = count(i)
    y = 748 + 104 * i
    o.append(f'<g data-a="pop@{b(10 + i)}"><rect x="84" y="{y}" width="380" height="94" rx="18" class="tr"/>'
             f'<text x="112" y="{y + 65}" font-size="54" font-weight="800" class="t" {attr}>{final}</text>'
             f'<text x="436" y="{y + 60}" text-anchor="end" font-size="34" font-weight="600" class="tm">{t(3 + i)}</text></g>')
o.append(f'<text x="510" y="785" font-size="32" font-weight="600" class="tm" data-a="fade@{b(13)}">{t(6)}</text>')
for i, h in enumerate((90, 135, 115, 185, 230)):
    o.append(f'<rect x="{510 + 97 * i}" y="{1046 - h}" width="76" height="{h}" rx="12" class="{"ab" if i == 4 else "tn"}" style="transform-origin:center bottom" '
             f'{k(14 + i, 500, [{"transform": "scaleY(0)"}, {"transform": "scaleY(1)"}], "ding" if i == 4 else "")}/>')
ART["tidyDesk"] = ("\n".join(o), "Messy to tidy")

# Form to CRM: the form on top drops the lead into the CRM below.
o = [title(), '<rect x="60" y="350" width="960" height="310" rx="28" class="bx ink"/>',
     f'<text x="95" y="402" font-size="36" font-weight="800" class="t">{t(1)}</text>']
for i, x in enumerate((95, 555)):
    o.append(f'<text x="{x}" y="450" font-size="28" font-weight="600" class="tm">{t(2 + 2 * i)}</text>'
             f'<rect x="{x}" y="464" width="430" height="68" rx="16" fill="#f4f4f6" stroke="#dcdcdf" stroke-width="2"/>'
             f'<text x="{x + 24}" y="510" font-size="34" font-weight="600" class="t" data-a="fade@{b(1 + i)}" data-d="300" data-s="tick">{t(3 + 2 * i)}</text>')
o += [f'<g {k(3, 300, [{"transform": "scale(1)"}, {"transform": "scale(.94)"}, {"transform": "scale(1)"}])}>{block(95, 554, 890, 82, t(6), True, 38)}</g>',
      f'<circle cx="540" cy="595" r="50" fill="none" stroke="#0b0b0b" stroke-width="6" data-a="ripple@{b(4)}" data-s="click"/>',
      f'{CURSOR}{k(5, 700, [{"transform": "translate(860px,760px)"}, {"transform": "translate(680px,600px)"}])}/>',
      f'<path d="M540 672 V730 M518 710 L540 732 L562 710" class="ln ink" data-a="draw@{b(6)}" data-s="whoosh"/>',
      '<rect x="60" y="745" width="960" height="330" rx="28" class="bx ink"/>',
      f'<text x="95" y="797" font-size="36" font-weight="800" class="t">{t(7)}</text>']
for i, w in enumerate((300, 240)):
    y = 960 + 54 * i
    o.append(f'<g data-a="fade@{b(7 + i)}"><rect x="95" y="{y}" width="890" height="44" rx="14" class="tr"/><circle cx="125" cy="{y + 22}" r="12" class="sb"/><rect x="155" y="{y + 15}" width="{w}" height="14" rx="7" class="sb"/></g>')
o.append(f'<g data-a="pop@{b(9)}" data-s="ding"><rect x="95" y="818" width="890" height="126" rx="24" class="bx ink"/>'
         f'<circle cx="165" cy="860" r="21" class="ab ink"/><path d="M128 918 Q131 888 165 885 Q199 888 202 918 Z" class="ab ink"/>'
         f'<text x="235" y="873" font-size="40" font-weight="800" class="t">{t(8)}</text><text x="235" y="917" font-size="32" class="tm">{t(9)}</text>'
         f'<rect x="755" y="852" width="200" height="58" rx="29" class="ab"/><text x="855" y="891" text-anchor="middle" font-size="30" font-weight="800" class="to">{t(10)}</text></g>')
o.append(f'<rect x="95" y="818" width="890" height="126" rx="24" class="la ink" style="stroke-width:6px" data-a="draw@{b(10)}"/>')
ART["formToCrm"] = ("\n".join(o), "Form to CRM")

ART["moneySaved"] = (wide("moneySaved", .76, -76, 210, [
    ('x="800" y="150" text-anchor="middle" font-size="62"', 'x="810" y="145" text-anchor="middle" font-size="74"'),
    ('font-size="40"', 'font-size="48"')]), "Money saved")
ART["numberedSteps"] = (wide("numberedSteps", .8, -65, 200, [
    ('y="180" font-size="64"', 'y="150" font-size="70"'), ('font-size="50"', 'font-size="56"')]), "Numbered steps")
ART["endScreen"] = (wide("endScreen", .76, -68, 230, [
    ('y="150" font-size="60"', 'y="118" font-size="74"'), ('font-size="38"', 'font-size="46"'),
    ('font-size="24"', 'font-size="32"')]), "End screen")
