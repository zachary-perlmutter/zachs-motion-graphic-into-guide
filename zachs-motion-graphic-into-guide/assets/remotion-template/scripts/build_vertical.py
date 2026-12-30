#!/usr/bin/env python3
"""Write src/motion/vertical.json: one 1080×1920 SVG per library card.

Graphics sit in the top safe band (about y=270–1080). The face card lives below
that, so live edits can drop the speaker in without covering the graphic.
Placeholders ({{t0}}, {{b0}}, {{c0}}, …) match the landscape cards.
"""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "src" / "motion" / "vertical.json"

STYLE = (
    '<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}'
    '.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}'
    '.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}'
    '.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}'
    '.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}'
    '.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}'
    '[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style>'
)

FACE = """
<g data-livehide="1">
  <rect x="48" y="1148" width="984" height="560" rx="40" fill="#2b2f35"/>
  <circle cx="540" cy="1360" r="78" fill="#4a5059"/>
  <path d="M228 1708 Q248 1510 540 1498 Q832 1510 852 1708 Z" fill="#4a5059"/>
  <rect x="48" y="1148" width="984" height="560" rx="40" fill="none" stroke="#fff" stroke-width="6"/>
</g>
"""


def wrap(body: str, label: str, defs: str = "") -> str:
    return (
        f'<svg viewBox="0 0 1080 1920" role="img" aria-label="{label}">\n'
        f"{STYLE}{defs}<rect width=\"1080\" height=\"1920\" class=\"sb\" />\n{body}\n</svg>"
    )


def title(text="{{t0}}", y=320):
    return f'<text x="540" y="{y}" text-anchor="middle" font-size="56" font-weight="800" class="t" data-a="up@{{{{b0}}}}">{text}</text>'


CARDS: dict[str, str] = {}

CARDS["flow"] = wrap(f"""
{title()}
<path id="f1" d="M540 400 V980" fill="none"/>
<circle r="16" cx="540" cy="400" class="ab" data-along="f1@3100@1500"/>
<path d="M540 500 V560 M516 536 L540 562 L564 536" class="ln ink" data-a="draw@{{{{b1}}}}" data-s="whoosh"/>
<path d="M540 740 V800 M516 776 L540 802 L564 776" class="ln ink" data-a="draw@{{{{b2}}}}" data-s="whoosh"/>
<g data-a="pop@{{{{b3}}}}" data-s="pop"><rect x="340" y="370" width="400" height="130" rx="28" class="bx ink"/>
  <g class="ink"><rect x="470" y="400" width="140" height="70" rx="10" class="ln"/><path d="M473 408 L540 448 L607 408" class="ln"/></g></g>
<text x="760" y="445" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b4}}}}">{{{{t1}}}}</text>
<g data-a="pop@{{{{b5}}}}" data-s="pop"><rect x="340" y="610" width="400" height="130" rx="28" class="ab ink"/>
  <g class="ink"><rect x="470" y="632" width="140" height="86" rx="22" class="lo"/><circle cx="512" cy="670" r="11" class="fo"/><circle cx="568" cy="670" r="11" class="fo"/><path d="M516 698 Q540 712 564 698" class="lo"/></g></g>
<text x="760" y="685" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b6}}}}">{{{{t2}}}}</text>
<g data-a="pop@{{{{b7}}}}" data-s="pop"><rect x="340" y="850" width="400" height="130" rx="28" class="bx ink"/>
  <g class="ink"><ellipse cx="540" cy="888" rx="70" ry="20" class="ln"/><path d="M470 888 V948 A70 20 0 0 0 610 948 V888" class="ln"/></g></g>
<text x="760" y="925" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b8}}}}">{{{{t3}}}}</text>
<g data-a="pop@{{{{b9}}}}" data-s="ding"><circle cx="740" cy="850" r="34" class="ab ink"/><path d="M722 850 L736 865 L762 836" class="lo"/></g>
""", "Flow diagram stacked for a phone")

CARDS["numberedSteps"] = wrap(f"""
<text x="72" y="320" font-size="52" font-weight="800" class="t" data-a="up@{{{{b0}}}}">{{{{t0}}}}</text>
<path d="M120 430 V500" class="ln ink" data-a="draw@{{{{b1}}}}"/>
<path d="M120 640 V710" class="ln ink" data-a="draw@{{{{b2}}}}"/>
<g data-a="pop@{{{{b3}}}}" data-s="pop"><circle cx="120" cy="380" r="48" class="ab ink"/><text x="120" y="396" text-anchor="middle" font-size="44" font-weight="800" class="to">{{{{t1}}}}</text></g>
<text x="196" y="396" font-size="42" font-weight="600" class="t" data-a="up@{{{{b4}}}}">{{{{t2}}}}</text>
<g data-a="pop@{{{{b6}}}}" data-s="pop"><circle cx="120" cy="590" r="48" class="ab ink"/><text x="120" y="606" text-anchor="middle" font-size="44" font-weight="800" class="to">{{{{t3}}}}</text></g>
<text x="196" y="606" font-size="42" font-weight="600" class="t" data-a="up@{{{{b7}}}}">{{{{t4}}}}</text>
<g data-a="pop@{{{{b9}}}}" data-s="pop"><circle cx="120" cy="800" r="48" class="ab ink"/><text x="120" y="816" text-anchor="middle" font-size="44" font-weight="800" class="to">{{{{t5}}}}</text></g>
<text x="196" y="816" font-size="42" font-weight="600" class="t" data-a="up@{{{{b10}}}}">{{{{t6}}}}</text>
""", "Numbered steps")

CARDS["countUp"] = wrap("""
<g data-a="pop@{{b0}}" data-s="pop"><circle cx="540" cy="420" r="90" class="bx ink"/><path d="M540 420 V360 M540 420 L590 448" class="ln ink"/></g>
<text x="540" y="680" text-anchor="middle" font-size="200" font-weight="800" class="t" data-a="fade@{{b1}}" data-count="{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}">{{c0f}}</text>
<path d="M280 730 Q540 770 800 724" class="la ink" style="stroke-width:16px" data-a="draw@{{b2}}" data-s="whoosh"/>
<text x="540" y="840" text-anchor="middle" font-size="48" font-weight="600" class="t" data-a="up@{{b3}}">{{t0}}</text>
""", "Big number")

CARDS["screenRec"] = wrap("""
<rect x="70" y="270" width="940" height="800" rx="28" fill="#fff" stroke="#dcdcdf" stroke-width="3"/>
<rect x="70" y="270" width="940" height="70" fill="#f4f4f6"/>
<circle cx="110" cy="305" r="10" fill="#c4c4c4"/><circle cx="140" cy="305" r="10" fill="#a3a3a3"/><circle cx="170" cy="305" r="10" fill="#6b6b6b"/>
<text x="220" y="316" font-size="36" font-weight="800" fill="#0b0b0b">{{t0}}</text>
<rect x="620" y="286" width="350" height="40" rx="12" fill="#0b0b0b"/>
<text x="795" y="314" text-anchor="middle" font-size="24" font-weight="600" fill="#fff">{{t1}}</text>
<rect x="110" y="380" width="860" height="70" rx="14" fill="#f4f4f6"/>
<rect x="110" y="470" width="860" height="70" rx="14" fill="#f4f4f6"/>
<rect x="110" y="560" width="860" height="70" rx="14" fill="#f4f4f6"/>
<rect x="110" y="650" width="860" height="70" rx="14" fill="#f4f4f6"/>
<circle cx="795" cy="306" r="36" fill="none" stroke="#0b0b0b" stroke-width="6" data-a="ripple@{{b1}}" data-s="click"/>
<rect x="600" y="276" width="390" height="60" rx="16" class="la" style="stroke-width:8px" data-a="draw@{{b3}}" data-s="whoosh"/>
<g data-a="pop@{{b5}}" data-s="pop"><rect x="250" y="900" width="580" height="100" rx="50" class="ab"/><text x="540" y="964" text-anchor="middle" font-size="42" font-weight="800" class="to">{{t2}}</text></g>
""", "Screen recording", defs='<defs><clipPath id="win"><rect x="70" y="270" width="940" height="800" rx="28"/></clipPath></defs>')

CARDS["onCamera"] = wrap("""
<rect width="1080" height="1920" fill="#2b2f35" data-livehide="1"/>
<text x="56" y="280" font-size="28" fill="#8a9099" data-livehide="1">{{t0}}</text>
<circle cx="540" cy="780" r="160" fill="#4a5059" data-livehide="1"/>
<path d="M220 1920 Q250 1180 540 1140 Q830 1180 860 1920 Z" fill="#4a5059" data-livehide="1"/>
<g data-a="fade@{{b0}}" data-d="250">
  <rect x="56" y="1360" width="520" height="130" rx="24" fill="#fff" stroke="#0b0b0b" stroke-width="3"/>
  <circle cx="120" cy="1425" r="26" class="ab"/>
  <text x="168" y="1416" font-size="42" font-weight="800" fill="#0b0b0b">{{t1}}</text>
  <text x="168" y="1462" font-size="28" fill="#6b6b6b">{{t2}}</text>
</g>
<rect x="140" y="980" width="800" height="150" rx="26" class="ab" data-a="fade@{{b1}}" data-d="150" data-fit="kw"/>
<text id="kw" x="540" y="1076" text-anchor="middle" font-size="72" font-weight="800" class="to" data-a="fade@{{b2}}" data-d="150" data-s="pop">{{t3}}</text>
""", "You on camera")

CARDS["slider"] = wrap(f"""
{title()}
<text x="540" y="560" text-anchor="middle" font-size="180" font-weight="800" class="t" data-a="fade@{{{{b1}}}}" data-count="{{{{c0}}}}@{{{{c0a}}}}@{{{{c0d}}}}@{{{{c0f}}}}">{{{{c0f}}}}</text>
<text x="540" y="640" text-anchor="middle" font-size="44" font-weight="600" class="tm" data-a="fade@{{{{b2}}}}">{{{{t1}}}}</text>
<rect x="120" y="760" width="840" height="22" rx="11" class="tr"/>
<rect x="120" y="760" width="840" height="22" rx="11" class="ab wl" style="stroke:none" data-a="k@{{{{b3}}}}" data-d="1600" data-k='[{{"transform":"scaleX(0)"}},{{"transform":"scaleX(1)"}}]'/>
<circle r="36" class="bx ink" data-a="k@{{{{b4}}}}" data-d="1600" data-s="whoosh" data-k='[{{"transform":"translate(120px,771px)"}},{{"transform":"translate(960px,771px)"}}]'/>
<text x="120" y="860" text-anchor="middle" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b5}}}}">{{{{t2}}}}</text>
<text x="960" y="860" text-anchor="middle" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b6}}}}">{{{{t3}}}}</text>
<g data-a="pop@{{{{b7}}}}" data-s="ding"><circle cx="960" cy="680" r="36" class="ab ink"/><path d="M942 680 L956 695 L982 666" class="lo"/></g>
""", "Slider")

CARDS["funnel"] = wrap(f"""
{title()}
<path d="M180 400 H900 L820 540 H260 Z" class="bx ink" data-a="pop@{{{{b4}}}}" data-s="pop"/>
<text x="540" y="490" text-anchor="middle" font-size="44" font-weight="600" class="t" data-a="up@{{{{b5}}}}"><tspan font-weight="800">{{{{t1}}}}</tspan>{{{{t2}}}}</text>
<path d="M270 560 H810 L730 700 H350 Z" class="tn ink" data-a="pop@{{{{b6}}}}" data-s="pop"/>
<text x="540" y="650" text-anchor="middle" font-size="44" font-weight="600" class="t" data-a="up@{{{{b7}}}}"><tspan font-weight="800">{{{{t3}}}}</tspan>{{{{t4}}}}</text>
<path d="M360 720 H720 L650 860 H430 Z" class="ab ink" data-a="pop@{{{{b8}}}}" data-s="ding"/>
<text x="540" y="810" text-anchor="middle" font-size="44" font-weight="800" class="to" data-a="up@{{{{b9}}}}"><tspan font-weight="800">{{{{t5}}}}</tspan>{{{{t6}}}}</text>
<path d="M540 880 V980 M512 952 L540 982 L568 952" class="ln ink" data-a="draw@{{{{b10}}}}"/>
""", "Funnel")

CARDS["shapes"] = wrap("""
<g data-a="pop@{{b0}}" data-s="pop"><circle cx="220" cy="420" r="70" class="ab ink"/><text x="220" y="530" text-anchor="middle" font-size="32" font-weight="600" class="tm">{{t0}}</text></g>
<g data-a="pop@{{b1}}" data-s="pop"><rect x="430" y="350" width="140" height="140" rx="20" class="bx ink"/><text x="500" y="530" text-anchor="middle" font-size="32" font-weight="600" class="tm">{{t1}}</text></g>
<g data-a="pop@{{b2}}" data-s="pop"><path d="M780 350 L860 500 H700 Z" class="bx ink"/><text x="780" y="540" text-anchor="middle" font-size="32" font-weight="600" class="tm">{{t2}}</text></g>
<g data-a="pop@{{b3}}" data-s="pop"><path d="M180 700 H280 V660 L360 730 L280 800 V760 H180 Z" class="ab ink"/><text x="270" y="860" text-anchor="middle" font-size="32" font-weight="600" class="tm">{{t3}}</text></g>
<g data-a="pop@{{b4}}" data-s="pop"><path d="M430 820 Q436 760 500 756 Q564 760 570 820 Z" class="ab ink"/><circle cx="500" cy="720" r="40" class="ab ink"/><text x="500" y="880" text-anchor="middle" font-size="32" font-weight="600" class="tm">{{t4}}</text></g>
<g data-a="pop@{{b5}}" data-s="pop"><path d="M680 800 A40 40 0 0 1 700 720 A56 56 0 0 1 820 710 A46 46 0 0 1 840 800 Z" class="bx ink"/><text x="760" y="860" text-anchor="middle" font-size="32" font-weight="600" class="tm">{{t5}}</text></g>
<g data-a="pop@{{b6}}" data-s="pop"><path d="M200 900 H290 L320 930 V1020 H200 Z" class="bx ink"/><text x="260" y="1070" text-anchor="middle" font-size="32" font-weight="600" class="tm">{{t6}}</text></g>
<g data-a="pop@{{b7}}" data-s="pop"><rect x="620" y="910" width="200" height="100" rx="24" class="ab ink"/><text x="720" y="1060" text-anchor="middle" font-size="32" font-weight="600" class="tm">{{t7}}</text></g>
""", "Shape kit")

CARDS["orgChart"] = wrap(f"""
{title(y=300)}
<g data-a="pop@{{{{b1}}}}" data-s="pop"><rect x="340" y="340" width="400" height="90" rx="22" class="ab ink"/><text x="540" y="398" text-anchor="middle" font-size="40" font-weight="800" class="to">{{{{t1}}}}</text></g>
<path d="M540 430 V470 M180 510 V470 H900 V510 M540 470 V510" class="ln ink" data-a="draw@{{{{b2}}}}"/>
<g data-a="pop@{{{{b3}}}}" data-s="pop"><rect x="70" y="510" width="280" height="80" rx="18" class="bx ink"/><text x="210" y="560" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t2}}}}</text></g>
<g data-a="pop@{{{{b4}}}}" data-s="pop"><rect x="400" y="510" width="280" height="80" rx="18" class="bx ink"/><text x="540" y="560" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t3}}}}</text></g>
<g data-a="pop@{{{{b5}}}}" data-s="pop"><rect x="730" y="510" width="280" height="80" rx="18" class="bx ink"/><text x="870" y="560" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t4}}}}</text></g>
<path d="M210 590 V640 M540 590 V640 M870 590 V640" class="ln ink" data-a="draw@{{{{b6}}}}"/>
<g data-a="pop@{{{{b7}}}}" data-s="pop"><rect x="70" y="640" width="200" height="72" rx="16" class="ab ink"/><text x="170" y="686" text-anchor="middle" font-size="26" font-weight="700" class="to">{{{{t5}}}}</text></g>
<g data-a="pop@{{{{b8}}}}"><rect x="70" y="728" width="200" height="72" rx="16" class="bx ink"/><text x="170" y="774" text-anchor="middle" font-size="26" font-weight="600" class="t">{{{{t6}}}}</text></g>
<g data-a="pop@{{{{b9}}}}" data-s="pop"><rect x="400" y="640" width="200" height="72" rx="16" class="ab ink"/><text x="500" y="686" text-anchor="middle" font-size="26" font-weight="700" class="to">{{{{t7}}}}</text></g>
<g data-a="pop@{{{{b10}}}}"><rect x="400" y="728" width="200" height="72" rx="16" class="bx ink"/><text x="500" y="774" text-anchor="middle" font-size="26" font-weight="600" class="t">{{{{t8}}}}</text></g>
<g data-a="pop@{{{{b11}}}}" data-s="pop"><rect x="730" y="640" width="200" height="72" rx="16" class="ab ink"/><text x="830" y="686" text-anchor="middle" font-size="26" font-weight="700" class="to">{{{{t9}}}}</text></g>
<g data-a="pop@{{{{b12}}}}"><rect x="730" y="728" width="200" height="72" rx="16" class="bx ink"/><text x="830" y="774" text-anchor="middle" font-size="26" font-weight="600" class="t">{{{{t10}}}}</text></g>
<g data-a="fade@{{{{b13}}}}"><rect x="280" y="860" width="32" height="32" rx="8" class="ab"/><text x="324" y="886" font-size="28" class="tm">{{{{t11}}}}</text><rect x="560" y="860" width="32" height="32" rx="8" class="bx"/><text x="604" y="886" font-size="28" class="tm">{{{{t12}}}}</text></g>
""", "Org chart")

CARDS["faceCorner"] = wrap(f"""
<text x="72" y="320" font-size="52" font-weight="800" class="t" data-a="up@{{{{b0}}}}">{{{{t0}}}}</text>
<g data-a="pop@{{{{b2}}}}" data-s="pop"><rect x="80" y="380" width="920" height="140" rx="28" class="bx ink"/><text x="540" y="464" text-anchor="middle" font-size="40" font-weight="700" class="t">{{{{t1}}}}</text></g>
<path d="M540 530 V580 M516 556 L540 582 L564 556" class="ln ink" data-a="draw@{{{{b1}}}}" data-s="whoosh"/>
<g data-a="pop@{{{{b3}}}}" data-s="pop"><rect x="80" y="600" width="920" height="140" rx="28" class="ab ink"/><text x="540" y="684" text-anchor="middle" font-size="40" font-weight="700" class="to">{{{{t2}}}}</text></g>
<path d="M540 750 V800 M516 776 L540 802 L564 776" class="ln ink" data-a="draw@{{{{b1}}}}"/>
<g data-a="pop@{{{{b4}}}}" data-s="ding"><rect x="80" y="820" width="920" height="140" rx="28" class="bx ink"/><text x="540" y="904" text-anchor="middle" font-size="40" font-weight="700" class="t">{{{{t3}}}}</text></g>
<text x="72" y="1040" font-size="40" font-weight="600" class="tm" data-a="up@{{{{b5}}}}">{{{{t4}}}}<tspan class="t" font-weight="800">{{{{t5}}}}</tspan></text>
{FACE}
""", "Graphics with your face")

CARDS["faceMoves"] = wrap(f"""
<g data-a="k@{{{{b0}}}}" data-d="2900" data-k='[{{"opacity":1}},{{"opacity":1,"offset":0.9}},{{"opacity":0}}]'>
  <text x="72" y="320" font-size="52" font-weight="800" class="t">{{{{t0}}}}</text>
  <g data-a="pop@{{{{b1}}}}" data-s="pop"><rect x="80" y="380" width="920" height="140" rx="28" class="bx ink"/><text x="540" y="464" text-anchor="middle" font-size="40" font-weight="700" class="t">{{{{t1}}}}</text></g>
  <g data-a="pop@{{{{b3}}}}" data-s="pop"><rect x="80" y="560" width="920" height="140" rx="28" class="ab ink"/><text x="540" y="644" text-anchor="middle" font-size="40" font-weight="700" class="to">{{{{t2}}}}</text></g>
  <g data-a="pop@{{{{b4}}}}" data-s="pop"><rect x="80" y="740" width="920" height="140" rx="28" class="bx ink"/><text x="540" y="824" text-anchor="middle" font-size="40" font-weight="700" class="t">{{{{t3}}}}</text></g>
</g>
<g data-a="k@{{{{b5}}}}" data-d="3200" data-k='[{{"opacity":0}},{{"opacity":1,"offset":0.05}},{{"opacity":1,"offset":0.92}},{{"opacity":0}}]'>
  <text x="72" y="320" font-size="52" font-weight="800" class="t">{{{{t4}}}}</text>
  <g data-a="pop@{{{{b6}}}}" data-s="pop"><circle cx="140" cy="430" r="44" class="ab ink"/><text x="140" y="446" text-anchor="middle" font-size="40" font-weight="800" class="to">{{{{t5}}}}</text></g>
  <text x="210" y="446" font-size="40" font-weight="600" class="t" data-a="up@{{{{b7}}}}">{{{{t6}}}}</text>
  <g data-a="pop@{{{{b8}}}}" data-s="pop"><circle cx="140" cy="580" r="44" class="ab ink"/><text x="140" y="596" text-anchor="middle" font-size="40" font-weight="800" class="to">{{{{t7}}}}</text></g>
  <text x="210" y="596" font-size="40" font-weight="600" class="t" data-a="up@{{{{b9}}}}">{{{{t8}}}}</text>
  <g data-a="pop@{{{{b10}}}}" data-s="pop"><circle cx="140" cy="730" r="44" class="ab ink"/><text x="140" y="746" text-anchor="middle" font-size="40" font-weight="800" class="to">{{{{t9}}}}</text></g>
  <text x="210" y="746" font-size="40" font-weight="600" class="t" data-a="up@{{{{b11}}}}">{{{{t10}}}}</text>
</g>
<g data-a="k@{{{{b12}}}}" data-d="400" data-k='[{{"opacity":0}},{{"opacity":1}}]'>
  <text x="540" y="340" text-anchor="middle" font-size="52" font-weight="800" class="t">{{{{t11}}}}</text>
  <text x="540" y="620" text-anchor="middle" font-size="200" font-weight="800" class="t" data-count="{{{{c0}}}}@{{{{c0a}}}}@{{{{c0d}}}}@{{{{c0f}}}}">{{{{c0f}}}}</text>
  <text x="540" y="720" text-anchor="middle" font-size="44" font-weight="600" class="t" data-a="up@{{{{b13}}}}">{{{{t12}}}}</text>
</g>
<g data-cam='[[0,48,1148,984,560],[2800,48,1148,984,560],[3400,0,0,1080,1920],[6500,0,0,1080,1920],[7100,48,1148,984,560]]' data-livehide="1">
  <defs><clipPath id="cam2"><rect class="cr" rx="40"/></clipPath></defs>
  <g clip-path="url(#cam2)"><rect class="cr" fill="#2b2f35"/><g class="cp"><circle cx="0" cy="-175" r="72" fill="#4a5059"/><path d="M-150 0 Q-140 -90 0 -98 Q140 -90 150 0 Z" fill="#4a5059"/></g></g>
  <rect class="cr" rx="40" fill="none" stroke="#fff" stroke-width="6"/>
</g>
""", "Face that moves")

CARDS["trigger"] = wrap("""
<text x="540" y="320" text-anchor="middle" font-size="56" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<text x="240" y="370" font-size="30" font-weight="600" class="tm" data-a="fade@{{b1}}">{{t1}}</text>
<text x="240" y="548" font-size="30" font-weight="600" class="tm" data-a="fade@{{b2}}">{{t2}}</text>
<g data-a="pop@{{b7}}" data-s="pop"><rect x="240" y="385" width="600" height="110" rx="28" class="ab ink"/><text x="540" y="454" text-anchor="middle" font-size="40" font-weight="700" class="to">{{t3}}</text></g>
<path d="M540 507 V551 M516 527 L540 553 L564 527" class="ln ink" data-a="draw@{{b4}}" data-s="whoosh"/>
<g data-a="pop@{{b9}}" data-s="pop"><rect x="240" y="565" width="600" height="110" rx="28" class="bx ink"/><text x="540" y="634" text-anchor="middle" font-size="40" font-weight="700" class="t">{{t4}}</text></g>
<path d="M540 687 V731 M516 707 L540 733 L564 707" class="ln ink" data-a="draw@{{b5}}" data-s="whoosh"/>
<g data-a="pop@{{b11}}" data-s="pop"><rect x="240" y="745" width="600" height="110" rx="28" class="bx ink"/><text x="540" y="814" text-anchor="middle" font-size="40" font-weight="700" class="t">{{t5}}</text></g>
<path d="M540 867 V911 M516 887 L540 913 L564 887" class="ln ink" data-a="draw@{{b6}}" data-s="whoosh"/>
<g data-a="pop@{{b13}}" data-s="pop"><rect x="240" y="925" width="600" height="110" rx="28" class="bx ink"/><text x="540" y="994" text-anchor="middle" font-size="40" font-weight="700" class="t">{{t6}}</text></g>
<g data-a="pop@{{b15}}" data-s="ding"><circle cx="840" cy="925" r="36" class="ab ink"/><path d="M822 925 L836 940 L862 911" class="lo"/></g>
""", "Trigger and action")

CARDS["ifElse"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b4}}}}" data-s="pop"><rect x="240" y="370" width="600" height="110" rx="28" class="bx ink"/><text x="540" y="440" text-anchor="middle" font-size="40" font-weight="700" class="t">{{{{t1}}}}</text></g>
<path d="M540 490 V540 M516 516 L540 542 L564 516" class="ln ink" data-a="draw@{{{{b1}}}}" data-s="whoosh"/>
<g data-a="pop@{{{{b5}}}}" data-s="pop"><path d="M540 550 L760 680 L540 810 L320 680 Z" class="ab ink"/><text x="540" y="694" text-anchor="middle" font-size="40" font-weight="800" class="to">{{{{t2}}}}</text></g>
<text x="200" y="860" font-size="32" font-weight="700" class="t" data-a="fade@{{{{b6}}}}">{{{{t3}}}}</text>
<text x="760" y="860" font-size="32" font-weight="700" class="t" data-a="fade@{{{{b7}}}}">{{{{t4}}}}</text>
<g data-a="pop@{{{{b8}}}}" data-s="pop"><rect x="70" y="890" width="440" height="120" rx="28" class="bx ink"/><text x="290" y="964" text-anchor="middle" font-size="36" font-weight="700" class="t">{{{{t5}}}}</text></g>
<g data-a="pop@{{{{b9}}}}" data-s="pop"><rect x="570" y="890" width="440" height="120" rx="28" class="bx ink"/><text x="790" y="964" text-anchor="middle" font-size="36" font-weight="700" class="t">{{{{t6}}}}</text></g>
<g data-a="pop@{{{{b10}}}}" data-s="ding"><circle cx="470" cy="890" r="32" class="ab ink"/><path d="M454 890 L468 905 L492 876" class="lo"/></g>
""", "If / else branch")

CARDS["loop"] = wrap(f"""
{title()}
<path id="p1-ring" d="M540 420 A300 220 0 0 1 540 860 A300 220 0 0 1 540 420" fill="none"/>
<circle r="16" cx="540" cy="420" class="ab" data-along="p1-ring@2700@7000"/>
<g data-a="pop@{{{{b5}}}}" data-s="pop"><rect x="390" y="380" width="300" height="80" rx="22" class="bx ink"/><text x="540" y="432" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t1}}}}</text></g>
<g data-a="pop@{{{{b6}}}}" data-s="pop"><rect x="700" y="600" width="280" height="80" rx="22" class="ab ink"/><text x="840" y="652" text-anchor="middle" font-size="32" font-weight="700" class="to">{{{{t2}}}}</text></g>
<g data-a="pop@{{{{b7}}}}" data-s="pop"><rect x="390" y="820" width="300" height="80" rx="22" class="bx ink"/><text x="540" y="872" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t3}}}}</text></g>
<g data-a="pop@{{{{b8}}}}" data-s="pop"><rect x="100" y="600" width="280" height="80" rx="22" class="bx ink"/><text x="240" y="652" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t4}}}}</text></g>
<text x="540" y="640" text-anchor="middle" font-size="96" font-weight="800" class="t" data-a="fade@{{{{b9}}}}" data-count="{{{{c0}}}}@{{{{c0a}}}}@{{{{c0d}}}}@{{{{c0f}}}}">{{{{c0f}}}}</text>
<text x="540" y="700" text-anchor="middle" font-size="32" font-weight="600" class="tm" data-a="fade@{{{{b10}}}}">{{{{t5}}}}</text>
<path d="M705 425 Q835 445 840 585 M820 564 L840 588 L860 564" class="la ink" style="stroke-width:5px" data-a="draw@{{{{b1}}}}" data-d="500"/>
<path d="M840 692 Q835 835 705 858 M728 836 L702 858 L730 878" class="la ink" style="stroke-width:5px" data-a="draw@{{{{b2}}}}" data-d="500"/>
<path d="M375 858 Q245 835 240 695 M220 716 L240 692 L260 716" class="la ink" style="stroke-width:5px" data-a="draw@{{{{b3}}}}" data-d="500"/>
<path d="M240 588 Q245 445 375 425 M352 404 L378 425 L350 444" class="la ink" style="stroke-width:5px" data-a="draw@{{{{b4}}}}" data-d="500"/>
""", "Loop")

CARDS["webhook"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b1}}}}" data-s="pop"><rect x="80" y="370" width="920" height="220" rx="28" class="bx ink"/><text x="120" y="440" font-size="40" font-weight="800" class="t">{{{{t1}}}}</text>
  <rect x="120" y="470" width="400" height="70" rx="18" class="tn ink"/><text x="150" y="516" font-size="32" font-weight="700" class="t">{{{{t3}}}}</text></g>
<text x="540" y="630" text-anchor="middle" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b4}}}}">{{{{t4}}}}</text>
<path d="M540 650 V720" class="ln ink" data-a="draw@{{{{b6}}}}" data-s="whoosh"/>
<g data-a="pop@{{{{b8}}}}" data-s="click"><rect x="400" y="680" width="280" height="70" rx="35" class="ab ink"/><text x="540" y="726" text-anchor="middle" font-size="32" font-weight="800" class="to">{{{{t6}}}}</text></g>
<g data-a="pop@{{{{b2}}}}" data-s="pop"><rect x="80" y="780" width="920" height="220" rx="28" class="bx ink"/><text x="120" y="850" font-size="40" font-weight="800" class="t">{{{{t2}}}}</text>
  <rect x="120" y="880" width="400" height="70" rx="18" class="ab ink"/><text x="150" y="926" font-size="32" font-weight="700" class="to">{{{{t7}}}}</text></g>
<text x="540" y="1060" text-anchor="middle" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b5}}}}">{{{{t5}}}}</text>
""", "Webhook")

CARDS["schedule"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b1}}}}" data-s="pop">
  <rect x="90" y="370" width="900" height="420" rx="28" class="bx ink"/>
  <path d="M90 450 V398 Q90 370 118 370 H962 Q990 370 990 398 V450 Z" class="ab ink"/>
  <text x="540" y="424" text-anchor="middle" font-size="36" font-weight="800" class="to">{{{{t1}}}}</text>
  <rect x="140" y="500" width="70" height="70" rx="12" class="tr"/>
  <rect x="240" y="500" width="70" height="70" rx="12" class="tr"/>
  <rect x="340" y="500" width="70" height="70" rx="12" class="ab"/>
  <rect x="440" y="500" width="70" height="70" rx="12" class="tr"/>
  <rect x="540" y="500" width="70" height="70" rx="12" class="tr"/>
  <rect x="640" y="500" width="70" height="70" rx="12" class="tr"/>
  <rect x="740" y="500" width="70" height="70" rx="12" class="tr"/>
  <rect x="140" y="600" width="70" height="70" rx="12" class="tr"/>
  <rect x="240" y="600" width="70" height="70" rx="12" class="tr"/>
  <rect x="340" y="600" width="70" height="70" rx="12" class="tr"/>
  <rect x="440" y="600" width="70" height="70" rx="12" class="tr"/>
</g>
<g data-a="pop@{{{{b6}}}}" data-s="pop"><circle cx="540" cy="900" r="90" class="bx ink"/><path d="M540 900 V840" class="la ink" style="stroke-width:8px;transform-box:view-box;transform-origin:540px 900px" data-a="k@{{{{b7}}}}" data-d="2400" data-k='[{{"transform":"rotate(0deg)"}},{{"transform":"rotate(1440deg)"}}]'/></g>
<text x="540" y="1040" text-anchor="middle" font-size="40" font-weight="800" class="t" data-a="up@{{{{b9}}}}">{{{{t9}}}}</text>
""", "Schedule")

CARDS["queue"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b2}}}}" data-s="pop"><rect x="90" y="380" width="900" height="100" rx="22" class="bx ink"/></g>
<g data-a="pop@{{{{b4}}}}" data-s="pop"><rect x="90" y="500" width="900" height="100" rx="22" class="bx ink"/></g>
<g data-a="pop@{{{{b6}}}}" data-s="pop"><rect x="90" y="620" width="900" height="100" rx="22" class="bx ink"/></g>
<text x="540" y="770" text-anchor="middle" font-size="32" font-weight="600" class="tm" data-a="fade@{{{{b12}}}}">{{{{t1}}}}</text>
<g data-a="pop@{{{{b13}}}}" data-s="pop"><rect x="240" y="810" width="600" height="160" rx="28" class="ab ink"/></g>
<text x="540" y="1040" text-anchor="middle" font-size="64" font-weight="800" class="t" data-a="fade@{{{{b14}}}}" data-count="{{{{c0}}}}@{{{{c0a}}}}@{{{{c0d}}}}@{{{{c0f}}}}">{{{{c0f}}}}</text>
<text x="540" y="1090" text-anchor="middle" font-size="32" font-weight="600" class="tm" data-a="fade@{{{{b15}}}}">{{{{t2}}}}</text>
""", "Queue")

CARDS["parallel"] = wrap("""
<text x="540" y="320" text-anchor="middle" font-size="56" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<g data-a="pop@{{b2}}" data-s="pop"><rect x="300" y="370" width="480" height="100" rx="24" class="bx ink"/><text x="540" y="432" text-anchor="middle" font-size="36" font-weight="700" class="t">{{t1}}</text></g>
<path d="M540 482 V598 M225 598 V540 H855 V598" class="ln ink" data-a="draw@{{b1}}"/>
<g data-a="pop@{{b3}}" data-s="pop"><rect x="80" y="610" width="290" height="150" rx="24" class="bx ink"/><text x="225" y="680" text-anchor="middle" font-size="32" font-weight="700" class="t">{{t2}}</text><rect x="115" y="712" width="220" height="14" rx="7" class="tr"/></g>
<rect x="115" y="712" width="220" height="14" rx="7" class="ab wl" data-a="k@{{b6}}" data-d="1200" data-k='[{"transform":"scaleX(0)"},{"transform":"scaleX(1)"}]'/>
<g data-a="pop@{{b4}}" data-s="pop"><rect x="395" y="610" width="290" height="150" rx="24" class="bx ink"/><text x="540" y="680" text-anchor="middle" font-size="32" font-weight="700" class="t">{{t3}}</text><rect x="430" y="712" width="220" height="14" rx="7" class="tr"/></g>
<rect x="430" y="712" width="220" height="14" rx="7" class="ab wl" data-a="k@{{b7}}" data-d="1200" data-k='[{"transform":"scaleX(0)"},{"transform":"scaleX(1)"}]'/>
<g data-a="pop@{{b5}}" data-s="pop"><rect x="710" y="610" width="290" height="150" rx="24" class="bx ink"/><text x="855" y="680" text-anchor="middle" font-size="32" font-weight="700" class="t">{{t4}}</text><rect x="745" y="712" width="220" height="14" rx="7" class="tr"/></g>
<rect x="745" y="712" width="220" height="14" rx="7" class="ab wl" data-a="k@{{b8}}" data-d="1200" data-k='[{"transform":"scaleX(0)"},{"transform":"scaleX(1)"}]'/>
<path d="M225 772 V835 H855 V772 M540 772 V896 M516 874 L540 898 L564 874" class="ln ink" data-a="draw@{{b9}}"/>
<g data-a="pop@{{b10}}" data-s="ding"><rect x="300" y="912" width="480" height="110" rx="24" class="ab ink"/><text x="540" y="981" text-anchor="middle" font-size="40" font-weight="800" class="to">{{t5}}</text></g>
""", "Parallel tasks")

CARDS["retry"] = wrap("""
<text x="540" y="320" text-anchor="middle" font-size="56" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<g data-a="pop@{{b2}}" data-s="pop"><rect x="140" y="400" width="800" height="140" rx="28" class="bx ink"/><text x="540" y="484" text-anchor="middle" font-size="40" font-weight="700" class="t">{{t1}}</text></g>
<path d="M400 556 V756 M376 732 L400 758 L424 732" class="ln ink" data-a="draw@{{b1}}"/>
<g data-a="k@{{b3}}" data-d="1500" data-k='[{"opacity":0},{"opacity":1,"offset":0.1},{"opacity":1,"offset":0.85},{"opacity":0}]'><circle cx="400" cy="850" r="70" class="bx ink"/><path d="M374 824 L426 876 M426 824 L374 876" class="ln" style="stroke-width:8px"/></g>
<text x="400" y="985" text-anchor="middle" font-size="40" font-weight="700" class="t" data-a="k@{{b4}}" data-d="1400" data-k='[{"opacity":0},{"opacity":1,"offset":0.1},{"opacity":1,"offset":0.85},{"opacity":0}]'>{{t2}}</text>
<path d="M490 850 Q720 850 720 562 M696 586 L720 558 L744 586" class="la ink" style="stroke-width:5px" data-a="draw@{{b5}}" data-d="900"/>
<g data-a="pop@{{b7}}" data-s="pop"><rect x="560" y="670" width="300" height="84" rx="42" class="ab ink"/><text x="710" y="724" text-anchor="middle" font-size="34" font-weight="800" class="to">{{t3}}</text></g>
<g data-a="pop@{{b8}}" data-s="ding"><circle cx="400" cy="850" r="70" class="ab ink"/><path d="M368 852 L390 876 L438 822" class="lo" style="stroke-width:8px"/></g>
<text x="400" y="985" text-anchor="middle" font-size="40" font-weight="700" class="t" data-a="fade@{{b9}}">{{t4}}</text>
""", "Retry")

CARDS["humanLoop"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b1}}}}" data-s="pop"><rect x="80" y="370" width="920" height="160" rx="28" class="bx ink"/><text x="540" y="462" text-anchor="middle" font-size="40" font-weight="600" class="t">{{{{t2}}}}</text></g>
<g data-a="pop@{{{{b8}}}}" data-s="pop"><circle cx="540" cy="640" r="56" class="ab ink"/><path d="M450 760 Q456 690 540 684 Q624 690 630 760 Z" class="ab ink"/></g>
<g data-a="pop@{{{{b10}}}}"><rect x="300" y="790" width="480" height="80" rx="40" class="ab ink"/><text x="540" y="842" text-anchor="middle" font-size="34" font-weight="800" class="to">{{{{t4}}}}</text></g>
<g data-a="pop@{{{{b15}}}}" data-s="pop"><rect x="80" y="910" width="920" height="140" rx="28" class="bx ink"/><text x="540" y="994" text-anchor="middle" font-size="40" font-weight="600" class="t">{{{{t6}}}}</text></g>
""", "Human in the loop")

CARDS["hub"] = wrap(f"""
{title()}
<path d="M540 680 L840 445 M540 680 L840 905 M540 680 L240 905 M540 680 L240 445 M540 680 L240 675 M540 680 L840 675" class="ln ink" data-a="draw@{{{{b1}}}}"/>
<g data-a="pop@{{{{b3}}}}" data-s="pop"><circle cx="540" cy="680" r="90" class="ab ink"/><text x="540" y="700" text-anchor="middle" font-size="64" font-weight="800" class="to">{{{{t1}}}}</text></g>
<g data-a="pop@{{{{b4}}}}" data-s="pop"><rect x="700" y="400" width="280" height="90" rx="22" class="bx ink"/><text x="840" y="456" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t2}}}}</text></g>
<g data-a="pop@{{{{b5}}}}" data-s="pop"><rect x="700" y="860" width="280" height="90" rx="22" class="bx ink"/><text x="840" y="916" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t3}}}}</text></g>
<g data-a="pop@{{{{b6}}}}" data-s="pop"><rect x="100" y="860" width="280" height="90" rx="22" class="bx ink"/><text x="240" y="916" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t4}}}}</text></g>
<g data-a="pop@{{{{b7}}}}" data-s="pop"><rect x="100" y="400" width="280" height="90" rx="22" class="bx ink"/><text x="240" y="456" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t5}}}}</text></g>
<g data-a="pop@{{{{b8}}}}" data-s="pop"><rect x="100" y="630" width="280" height="90" rx="22" class="bx ink"/><text x="240" y="686" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t6}}}}</text></g>
<g data-a="pop@{{{{b9}}}}" data-s="pop"><rect x="700" y="630" width="280" height="90" rx="22" class="bx ink"/><text x="840" y="686" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t7}}}}</text></g>
""", "Hub and spoke")

CARDS["barChart"] = wrap("""
<text x="540" y="320" text-anchor="middle" font-size="56" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<path d="M100 980 H980" class="ln ink" data-a="draw@{{b1}}"/>
<path d="M160 980 Z" class="tr" data-a="grow@{{b2}}" data-d="700" data-bar="0,480,160,980,140,20"/>
<text x="230" y="952" text-anchor="middle" font-size="40" font-weight="800" class="t" data-a="fade@{{b3}}" data-count="{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}" data-ride="0">{{c0f}}</text>
<text x="230" y="1040" text-anchor="middle" font-size="32" font-weight="600" class="tm" data-a="fade@{{b4}}">{{t1}}</text>
<path d="M360 980 Z" class="tr" data-a="grow@{{b5}}" data-d="700" data-bar="1,480,360,980,140,20"/>
<text x="430" y="952" text-anchor="middle" font-size="40" font-weight="800" class="t" data-a="fade@{{b6}}" data-count="{{c1}}@{{c1a}}@{{c1d}}@{{c1f}}" data-ride="1">{{c1f}}</text>
<text x="430" y="1040" text-anchor="middle" font-size="32" font-weight="600" class="tm" data-a="fade@{{b7}}">{{t2}}</text>
<path d="M560 980 Z" class="tr" data-a="grow@{{b8}}" data-d="700" data-bar="2,480,560,980,140,20"/>
<text x="630" y="952" text-anchor="middle" font-size="40" font-weight="800" class="t" data-a="fade@{{b9}}" data-count="{{c2}}@{{c2a}}@{{c2d}}@{{c2f}}" data-ride="2">{{c2f}}</text>
<text x="630" y="1040" text-anchor="middle" font-size="32" font-weight="600" class="tm" data-a="fade@{{b10}}">{{t3}}</text>
<path d="M760 980 Z" class="ab ink" data-a="grow@{{b11}}" data-d="700" data-bar="3,480,760,980,140,20"/>
<text x="830" y="952" text-anchor="middle" font-size="40" font-weight="800" class="t" data-a="fade@{{b12}}" data-count="{{c3}}@{{c3a}}@{{c3d}}@{{c3f}}" data-ride="3">{{c3f}}</text>
<text x="830" y="1040" text-anchor="middle" font-size="32" font-weight="600" class="tm" data-a="fade@{{b13}}">{{t4}}</text>
""", "Bar chart")

CARDS["lineChart"] = wrap("""
<text x="72" y="320" font-size="52" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<path d="M120 400 V980 H960" class="ln ink" data-a="draw@{{b1}}"/>
<polyline points="180,900 320,820 460,840 600,700 740,620 900,480" class="la ink" style="stroke-width:12px" data-a="draw@{{b2}}" data-d="1600" data-s="whoosh"/>
<circle cx="900" cy="480" r="22" class="ab ink" data-a="pop@{{b4}}" data-s="ding"/>
<g data-a="pop@{{b5}}" data-s="pop"><rect x="620" y="360" width="280" height="90" rx="24" class="ab ink"/><text x="760" y="418" text-anchor="middle" font-size="40" font-weight="800" class="to">{{t1}}</text></g>
<text x="180" y="1040" text-anchor="middle" font-size="32" font-weight="600" class="tm" data-a="fade@{{b6}}">{{t2}}</text>
<text x="900" y="1040" text-anchor="middle" font-size="32" font-weight="600" class="tm" data-a="fade@{{b7}}">{{t3}}</text>
""", "Line chart")

CARDS["donut"] = wrap("""
<g data-a="pop@{{b0}}" data-s="pop"><circle cx="540" cy="560" r="200" class="tr"/><circle cx="540" cy="560" r="150" class="sb"/></g>
<g transform="rotate(-90 540 560)"><circle cx="540" cy="560" r="175" class="la ink" pathLength="1" style="stroke-width:50px;stroke-linecap:butt;stroke-dasharray:1" data-a="ring@{{b1}}" data-d="1600" data-ring="0"/></g>
<text x="580" y="594" text-anchor="end" font-size="96" font-weight="800" class="t" data-a="fade@{{b2}}" data-count="{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}">{{c0f}}</text>
<text x="585" y="594" font-size="48" font-weight="800" class="t" data-a="fade@{{b3}}">{{t0}}</text>
<text x="540" y="840" text-anchor="middle" font-size="48" font-weight="800" class="t" data-a="up@{{b4}}">{{t1}}</text>
<text x="540" y="910" text-anchor="middle" font-size="48" font-weight="800" class="t" data-a="up@{{b5}}">{{t2}}</text>
<g data-a="fade@{{b6}}"><rect x="280" y="980" width="36" height="36" rx="8" class="ab"/><text x="330" y="1010" font-size="32" font-weight="600" class="t">{{t3}}</text><rect x="560" y="980" width="36" height="36" rx="8" class="tr"/><text x="610" y="1010" font-size="32" font-weight="600" class="t">{{t4}}</text></g>
""", "Donut chart")

CARDS["compare"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b1}}}}" data-s="pop"><rect x="80" y="370" width="920" height="260" rx="28" class="bx ink"/>
  <text x="540" y="440" text-anchor="middle" font-size="36" font-weight="600" class="tm">{{{{t1}}}}</text>
  <text x="540" y="560" text-anchor="middle" font-size="96" font-weight="800" class="t">{{{{t2}}}}<tspan dx="14" font-size="48">{{{{t3}}}}</tspan></text>
  <text x="540" y="610" text-anchor="middle" font-size="30" font-weight="600" class="tm">{{{{t4}}}}</text></g>
<g data-a="pop@{{{{b3}}}}" data-s="pop"><rect x="80" y="700" width="920" height="280" rx="28" class="ab ink"/>
  <text x="540" y="770" text-anchor="middle" font-size="36" font-weight="600" class="to">{{{{t5}}}}</text><text x="540" y="952" text-anchor="middle" font-size="30" font-weight="600" class="to">{{{{t6}}}}</text></g>
<text x="530" y="890" text-anchor="end" font-size="96" font-weight="800" class="to" data-a="fade@{{{{b4}}}}" data-count="{{{{c0}}}}@{{{{c0a}}}}@{{{{c0d}}}}@{{{{c0f}}}}">{{{{c0f}}}}</text>
<text x="544" y="890" font-size="48" font-weight="800" class="to" data-a="fade@{{{{b5}}}}">{{{{t7}}}}</text>
<path d="M540 640 V686 M522 668 L540 688 L558 668" class="ln ink" data-a="draw@{{{{b2}}}}"/>
<g data-a="pop@{{{{b6}}}}" data-s="ding"><circle cx="1000" cy="700" r="36" class="bx ink"/><path d="M982 700 L996 715 L1022 686" class="la"/></g>
""", "Before and after")

CARDS["kpi"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b1}}}}" data-s="pop"><rect x="80" y="370" width="920" height="200" rx="28" class="bx ink"/><text x="540" y="430" text-anchor="middle" font-size="36" font-weight="600" class="tm">{{{{t1}}}}</text></g>
<text x="540" y="530" text-anchor="middle" font-size="80" font-weight="800" class="t" data-a="fade@{{{{b2}}}}" data-count="{{{{c0}}}}@{{{{c0a}}}}@{{{{c0d}}}}@{{{{c0f}}}}">{{{{c0f}}}}</text>
<g data-a="pop@{{{{b4}}}}" data-s="pop"><rect x="80" y="600" width="920" height="200" rx="28" class="bx ink"/><text x="540" y="660" text-anchor="middle" font-size="36" font-weight="600" class="tm">{{{{t3}}}}</text></g>
<text x="540" y="760" text-anchor="middle" font-size="80" font-weight="800" class="t" data-a="fade@{{{{b5}}}}" data-count="{{{{c1}}}}@{{{{c1a}}}}@{{{{c1d}}}}@{{{{c1f}}}}">{{{{c1f}}}}</text>
<g data-a="pop@{{{{b7}}}}" data-s="pop"><rect x="80" y="830" width="920" height="200" rx="28" class="ab ink"/><text x="540" y="890" text-anchor="middle" font-size="36" font-weight="600" class="to">{{{{t5}}}}</text></g>
<text x="540" y="990" text-anchor="middle" font-size="80" font-weight="800" class="to" data-a="fade@{{{{b8}}}}" data-count="{{{{c2}}}}@{{{{c2a}}}}@{{{{c2d}}}}@{{{{c2f}}}}">{{{{c2f}}}}</text>
<text x="950" y="525" text-anchor="end" font-size="40" font-weight="800" class="t" data-a="fade@{{{{b3}}}}">{{{{t2}}}}</text>
<text x="950" y="755" text-anchor="end" font-size="40" font-weight="800" class="t" data-a="fade@{{{{b6}}}}">{{{{t4}}}}</text>
<text x="950" y="985" text-anchor="end" font-size="40" font-weight="800" class="to" data-a="fade@{{{{b9}}}}">{{{{t6}}}}</text>
""", "KPI tiles")

CARDS["progress"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b5}}}}"><circle cx="140" cy="420" r="40" class="bx ink"/><text x="140" y="434" text-anchor="middle" font-size="36" font-weight="800" class="tm">{{{{t1}}}}</text></g>
<text x="210" y="434" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b6}}}}">{{{{t2}}}}</text>
<g data-a="pop@{{{{b7}}}}"><circle cx="140" cy="540" r="40" class="bx ink"/><text x="140" y="554" text-anchor="middle" font-size="36" font-weight="800" class="tm">{{{{t3}}}}</text></g>
<text x="210" y="554" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b8}}}}">{{{{t4}}}}</text>
<g data-a="pop@{{{{b9}}}}"><circle cx="140" cy="660" r="40" class="bx ink"/><text x="140" y="674" text-anchor="middle" font-size="36" font-weight="800" class="tm">{{{{t5}}}}</text></g>
<text x="210" y="674" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b10}}}}">{{{{t6}}}}</text>
<g data-a="pop@{{{{b11}}}}"><circle cx="140" cy="780" r="40" class="bx ink"/><text x="140" y="794" text-anchor="middle" font-size="36" font-weight="800" class="tm">{{{{t7}}}}</text></g>
<text x="210" y="794" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b12}}}}">{{{{t8}}}}</text>
<g data-a="pop@{{{{b13}}}}"><circle cx="140" cy="900" r="40" class="bx ink"/><text x="140" y="914" text-anchor="middle" font-size="36" font-weight="800" class="tm">{{{{t9}}}}</text></g>
<text x="210" y="914" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b14}}}}">{{{{t10}}}}</text>
<text x="405" y="1040" text-anchor="end" font-size="56" font-weight="800" class="t" data-a="fade@{{{{b19}}}}" data-count="{{{{c0}}}}@{{{{c0a}}}}@{{{{c0d}}}}@{{{{c0f}}}}">{{{{c0f}}}}</text>
<path d="M140 468 V492" class="la ink" style="stroke-width:8px" data-a="draw@{{{{b2}}}}" data-d="500"/>
<path d="M140 588 V612" class="la ink" style="stroke-width:8px" data-a="draw@{{{{b3}}}}" data-d="500"/>
<path d="M140 708 V732" class="la ink" style="stroke-width:8px" data-a="draw@{{{{b4}}}}" data-d="500"/>
<g data-a="pop@{{{{b15}}}}" data-s="pop"><circle cx="140" cy="420" r="40" class="ab ink"/><path d="M122 420 L136 435 L162 406" class="lo"/></g>
<g data-a="pop@{{{{b16}}}}" data-s="pop"><circle cx="140" cy="540" r="40" class="ab ink"/><path d="M122 540 L136 555 L162 526" class="lo"/></g>
<g data-a="pop@{{{{b17}}}}" data-s="pop"><circle cx="140" cy="660" r="40" class="ab ink"/><path d="M122 660 L136 675 L162 646" class="lo"/></g>
<g data-a="pop@{{{{b18}}}}" data-s="pop"><circle cx="140" cy="780" r="40" class="ab ink"/><path d="M122 780 L136 795 L162 766" class="lo"/></g>
<text x="420" y="1040" font-size="56" font-weight="800" class="t" data-a="fade@{{{{b20}}}}">{{{{t11}}}}</text>
""", "Progress steps")

CARDS["timeline"] = wrap(f"""
{title()}
<path d="M160 400 V980" class="ln ink" data-a="draw@{{{{b1}}}}"/>
<circle cx="160" cy="430" r="22" class="ab ink" data-a="pop@{{{{b5}}}}" data-s="pop"/>
<text x="210" y="420" font-size="36" font-weight="800" class="t" data-a="up@{{{{b6}}}}">{{{{t1}}}}</text>
<text x="210" y="464" font-size="28" font-weight="600" class="tm" data-a="fade@{{{{b7}}}}">{{{{t2}}}}</text>
<circle cx="160" cy="560" r="22" class="ab ink" data-a="pop@{{{{b8}}}}" data-s="pop"/>
<text x="210" y="550" font-size="36" font-weight="800" class="t" data-a="up@{{{{b9}}}}">{{{{t3}}}}</text>
<text x="210" y="594" font-size="28" font-weight="600" class="tm" data-a="fade@{{{{b10}}}}">{{{{t4}}}}</text>
<circle cx="160" cy="690" r="22" class="ab ink" data-a="pop@{{{{b11}}}}" data-s="pop"/>
<text x="210" y="680" font-size="36" font-weight="800" class="t" data-a="up@{{{{b12}}}}">{{{{t5}}}}</text>
<text x="210" y="724" font-size="28" font-weight="600" class="tm" data-a="fade@{{{{b13}}}}">{{{{t6}}}}</text>
<circle cx="160" cy="820" r="22" class="ab ink" data-a="pop@{{{{b14}}}}" data-s="pop"/>
<text x="210" y="810" font-size="36" font-weight="800" class="t" data-a="up@{{{{b15}}}}">{{{{t7}}}}</text>
<text x="210" y="854" font-size="28" font-weight="600" class="tm" data-a="fade@{{{{b16}}}}">{{{{t8}}}}</text>
<circle cx="160" cy="950" r="28" class="ab ink" data-a="pop@{{{{b18}}}}" data-s="ding"/>
<text x="210" y="940" font-size="36" font-weight="800" class="t" data-a="up@{{{{b19}}}}">{{{{t9}}}}</text>
<text x="210" y="984" font-size="28" font-weight="600" class="tm" data-a="fade@{{{{b20}}}}">{{{{t10}}}}</text>
""", "Timeline")

CARDS["week"] = wrap(f"""
{title()}
<text x="150" y="400" text-anchor="middle" font-size="28" font-weight="600" class="tm">{{{{t1}}}}</text>
<text x="330" y="400" text-anchor="middle" font-size="28" font-weight="600" class="tm">{{{{t2}}}}</text>
<text x="510" y="400" text-anchor="middle" font-size="28" font-weight="600" class="tm">{{{{t3}}}}</text>
<text x="690" y="400" text-anchor="middle" font-size="28" font-weight="600" class="tm">{{{{t4}}}}</text>
<text x="870" y="400" text-anchor="middle" font-size="28" font-weight="600" class="tm">{{{{t5}}}}</text>
<rect x="80" y="430" width="140" height="480" rx="20" class="bx ink"/>
<rect x="260" y="430" width="140" height="480" rx="20" class="bx ink"/>
<rect x="440" y="430" width="140" height="480" rx="20" class="bx ink"/>
<rect x="620" y="430" width="140" height="480" rx="20" class="bx ink"/>
<rect x="800" y="430" width="140" height="480" rx="20" class="bx ink"/>
<g data-a="pop@{{{{b6}}}}" data-s="pop"><rect x="100" y="460" width="100" height="120" rx="16" class="ab"/><path d="M128 520 L146 538 L176 500" class="lo"/></g>
<g data-a="pop@{{{{b7}}}}"><rect x="100" y="600" width="100" height="120" rx="16" class="ab"/><path d="M128 660 L146 678 L176 640" class="lo"/></g>
<g data-a="pop@{{{{b8}}}}"><rect x="100" y="740" width="100" height="120" rx="16" class="ab"/><path d="M128 800 L146 818 L176 780" class="lo"/></g>
<g data-a="pop@{{{{b9}}}}" data-s="pop"><rect x="280" y="460" width="100" height="120" rx="16" class="ab"/><path d="M308 520 L326 538 L356 500" class="lo"/></g>
<g data-a="pop@{{{{b12}}}}" data-s="pop"><rect x="460" y="460" width="100" height="120" rx="16" class="ab"/><path d="M488 520 L506 538 L536 500" class="lo"/></g>
<g data-a="pop@{{{{b15}}}}" data-s="pop"><rect x="640" y="460" width="100" height="120" rx="16" class="ab"/><path d="M668 520 L686 538 L716 500" class="lo"/></g>
<g data-a="pop@{{{{b18}}}}" data-s="pop"><rect x="820" y="460" width="100" height="120" rx="16" class="ab"/><path d="M848 520 L866 538 L896 500" class="lo"/></g>
<text x="500" y="1000" text-anchor="end" font-size="48" font-weight="800" class="t" data-a="fade@{{{{b21}}}}" data-count="{{{{c0}}}}@{{{{c0a}}}}@{{{{c0d}}}}@{{{{c0f}}}}">{{{{c0f}}}}</text>
<text x="516" y="1000" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b22}}}}">{{{{t6}}}}</text>
<g data-a="pop@{{{{b10}}}}"><rect x="280" y="600" width="100" height="120" rx="16" class="ab"/><path d="M308 660 L326 678 L356 640" class="lo"/></g>
<g data-a="pop@{{{{b11}}}}"><rect x="280" y="740" width="100" height="120" rx="16" class="ab"/><path d="M308 800 L326 818 L356 780" class="lo"/></g>
<g data-a="pop@{{{{b13}}}}"><rect x="460" y="600" width="100" height="120" rx="16" class="ab"/><path d="M488 660 L506 678 L536 640" class="lo"/></g>
<g data-a="pop@{{{{b14}}}}"><rect x="460" y="740" width="100" height="120" rx="16" class="ab"/><path d="M488 800 L506 818 L536 780" class="lo"/></g>
<g data-a="pop@{{{{b16}}}}"><rect x="640" y="600" width="100" height="120" rx="16" class="ab"/><path d="M668 660 L686 678 L716 640" class="lo"/></g>
<g data-a="pop@{{{{b17}}}}"><rect x="640" y="740" width="100" height="120" rx="16" class="ab"/><path d="M668 800 L686 818 L716 780" class="lo"/></g>
<g data-a="pop@{{{{b19}}}}"><rect x="820" y="600" width="100" height="120" rx="16" class="ab"/><path d="M848 660 L866 678 L896 640" class="lo"/></g>
<g data-a="pop@{{{{b20}}}}"><rect x="820" y="740" width="100" height="120" rx="16" class="ab"/><path d="M848 800 L866 818 L896 780" class="lo"/></g>
""", "Calendar week")

CARDS["leaderboard"] = wrap("""
<text x="540" y="320" text-anchor="middle" font-size="56" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<g data-a="pop@{{b1}}" data-s="pop"><circle cx="110" cy="440" r="36" class="ab ink"/><text x="110" y="452" text-anchor="middle" font-size="34" font-weight="800" class="to">{{t1}}</text></g>
<text x="170" y="432" font-size="36" font-weight="600" class="t" data-a="fade@{{b2}}">{{t2}}</text>
<rect x="170" y="452" width="0" height="32" rx="16" class="ab ink" data-a="grow@{{b3}}" data-d="600" data-bar="0,680,170,452,32,16"/>
<text x="194" y="481" font-size="36" font-weight="800" class="t" data-a="fade@{{b4}}" data-count="{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}" data-ride="0">{{c0f}}</text>
<g data-a="pop@{{b5}}" data-s="pop"><circle cx="110" cy="580" r="36" class="bx ink"/><text x="110" y="592" text-anchor="middle" font-size="34" font-weight="800" class="t">{{t3}}</text></g>
<text x="170" y="572" font-size="36" font-weight="600" class="t" data-a="fade@{{b6}}">{{t4}}</text>
<rect x="170" y="592" width="0" height="32" rx="16" class="tr" data-a="grow@{{b7}}" data-d="600" data-bar="1,680,170,592,32,16"/>
<text x="194" y="621" font-size="36" font-weight="800" class="t" data-a="fade@{{b8}}" data-count="{{c1}}@{{c1a}}@{{c1d}}@{{c1f}}" data-ride="1">{{c1f}}</text>
<g data-a="pop@{{b9}}" data-s="pop"><circle cx="110" cy="720" r="36" class="bx ink"/><text x="110" y="732" text-anchor="middle" font-size="34" font-weight="800" class="t">{{t5}}</text></g>
<text x="170" y="712" font-size="36" font-weight="600" class="t" data-a="fade@{{b10}}">{{t6}}</text>
<rect x="170" y="732" width="0" height="32" rx="16" class="tr" data-a="grow@{{b11}}" data-d="600" data-bar="2,680,170,732,32,16"/>
<text x="194" y="761" font-size="36" font-weight="800" class="t" data-a="fade@{{b12}}" data-count="{{c2}}@{{c2a}}@{{c2d}}@{{c2f}}" data-ride="2">{{c2f}}</text>
<g data-a="pop@{{b13}}" data-s="pop"><circle cx="110" cy="860" r="36" class="bx ink"/><text x="110" y="872" text-anchor="middle" font-size="34" font-weight="800" class="t">{{t7}}</text></g>
<text x="170" y="852" font-size="36" font-weight="600" class="t" data-a="fade@{{b14}}">{{t8}}</text>
<rect x="170" y="872" width="0" height="32" rx="16" class="tr" data-a="grow@{{b15}}" data-d="600" data-bar="3,680,170,872,32,16"/>
<text x="194" y="901" font-size="36" font-weight="800" class="t" data-a="fade@{{b16}}" data-count="{{c3}}@{{c3a}}@{{c3d}}@{{c3f}}" data-ride="3">{{c3f}}</text>
<g data-a="pop@{{b17}}" data-s="pop"><circle cx="110" cy="1000" r="36" class="bx ink"/><text x="110" y="1012" text-anchor="middle" font-size="34" font-weight="800" class="t">{{t9}}</text></g>
<text x="170" y="992" font-size="36" font-weight="600" class="t" data-a="fade@{{b18}}">{{t10}}</text>
<rect x="170" y="1012" width="0" height="32" rx="16" class="tr" data-a="grow@{{b19}}" data-d="600" data-bar="4,680,170,1012,32,16"/>
<text x="194" y="1041" font-size="36" font-weight="800" class="t" data-a="fade@{{b20}}" data-count="{{c4}}@{{c4a}}@{{c4d}}@{{c4f}}" data-ride="4">{{c4f}}</text>
""", "Leaderboard")

CARDS["moneySaved"] = wrap(f"""
{title()}
<text x="410" y="520" text-anchor="end" font-size="120" font-weight="800" class="t" data-a="fade@{{{{b10}}}}">{{{{t10}}}}</text>
<text x="415" y="520" font-size="120" font-weight="800" class="t" data-a="fade@{{{{b11}}}}" data-count="{{{{c0}}}}@{{{{c0a}}}}@{{{{c0d}}}}@{{{{c0f}}}}">{{{{c0f}}}}</text>
<text x="540" y="600" text-anchor="middle" font-size="36" font-weight="600" class="tm" data-a="fade@{{{{b9}}}}">{{{{t9}}}}</text>
<g data-a="pop@{{{{b12}}}}" data-s="pop"><rect x="140" y="700" width="800" height="110" rx="55" class="ab ink"/><text x="540" y="770" text-anchor="middle" font-size="40" font-weight="800" class="to">{{{{t11}}}}</text></g>
""", "Money saved")

CARDS["balance"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b1}}}}" data-s="pop"><path d="M540 420 V900" class="ln ink" style="stroke-width:8px"/><path d="M540 860 L620 940 H460 Z" class="ab ink"/></g>
<rect x="180" y="430" width="720" height="18" rx="9" class="ab ink" data-a="k@{{{{b3}}}}" data-d="900" data-k='[{{"transform":"rotate(0deg)"}},{{"transform":"rotate(8deg)"}}]'/>
<text x="260" y="700" text-anchor="middle" font-size="36" font-weight="600" class="t">{{{{t1}}}}</text>
<text x="820" y="700" text-anchor="middle" font-size="36" font-weight="600" class="t">{{{{t3}}}}</text>
<g data-a="pop@{{{{b8}}}}" data-s="ding"><rect x="360" y="980" width="360" height="80" rx="40" class="ab ink"/><text x="540" y="1032" text-anchor="middle" font-size="36" font-weight="800" class="to">{{{{t4}}}}</text></g>
""", "Balance scale")

CARDS["lever"] = wrap(f"""
{title()}
<path d="M80 980 H1000" class="ln ink" data-a="draw@{{{{b1}}}}"/>
<path d="M700 860 L760 980 H640 Z" class="ab ink" data-a="pop@{{{{b2}}}}" data-s="pop"/>
<rect x="140" y="840" width="800" height="22" rx="11" class="bx ink"/>
<g data-a="pop@{{{{b5}}}}" data-s="pop"><rect x="760" y="700" width="200" height="120" rx="20" class="ab ink"/><text x="860" y="772" text-anchor="middle" font-size="36" font-weight="800" class="to">{{{{t1}}}}</text></g>
<text x="80" y="420" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b6}}}}">{{{{t2}}}}</text>
<g data-a="pop@{{{{b9}}}}" data-s="ding"><rect x="560" y="500" width="400" height="80" rx="40" class="ab ink"/><text x="760" y="552" text-anchor="middle" font-size="36" font-weight="800" class="to">{{{{t3}}}}</text></g>
""", "Lever")

CARDS["iceberg"] = wrap(f"""
{title()}
<path d="M0 520 Q90 500 180 520 T360 520 T540 520 T720 520 T900 520 T1080 520 V1100 H0 Z" class="ab" data-a="fade@{{{{b1}}}}"/>
<rect x="0" y="1100" width="1080" height="820" class="sb"/>
<path d="M340 520 L250 590 L220 700 L280 860 L420 960 L660 960 L800 860 L860 700 L830 590 L740 520 Z" class="sb" style="stroke:#0a5cd8;stroke-width:3px" data-a="fade@{{{{b2}}}}"/>
<g data-a="pop@{{{{b3}}}}" data-s="pop"><path d="M340 520 L400 450 L455 428 L505 372 L555 412 L600 390 L650 442 L700 468 L740 520 Z" class="sb"/><path d="M340 520 L400 450 L455 428 L505 372 L555 412 L600 390 L650 442 L700 468 L740 520" class="ln ink" style="stroke:#6b6b6b;stroke-width:3px"/><path d="M338 520 H742" class="la" style="stroke-width:5px"/></g>
<text x="780" y="450" font-size="32" font-weight="600" class="t" data-a="fade@{{{{b4}}}}">{{{{t1}}}}</text>
<text x="540" y="640" text-anchor="middle" font-size="36" font-weight="600" class="t" data-a="pop@{{{{b5}}}}">{{{{t2}}}}</text>
<text x="540" y="710" text-anchor="middle" font-size="36" font-weight="600" class="t" data-a="pop@{{{{b6}}}}">{{{{t3}}}}</text>
<text x="540" y="780" text-anchor="middle" font-size="36" font-weight="600" class="t" data-a="pop@{{{{b7}}}}">{{{{t4}}}}</text>
<text x="540" y="850" text-anchor="middle" font-size="36" font-weight="600" class="t" data-a="pop@{{{{b8}}}}">{{{{t5}}}}</text>
<text x="540" y="1040" text-anchor="middle" font-size="40" font-weight="800" class="to" data-a="up@{{{{b9}}}}">{{{{t6}}}}</text>
""", "Iceberg")

CARDS["leakyBucket"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b1}}}}" data-s="pop"><path d="M280 460 H800 L740 900 H340 Z" class="bx ink"/></g>
<text x="540" y="400" text-anchor="middle" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b6}}}}">{{{{t1}}}}</text>
<g data-a="pop@{{{{b17}}}}" data-s="ding"><rect x="300" y="980" width="480" height="90" rx="45" class="ab ink"/><text x="540" y="1038" text-anchor="middle" font-size="40" font-weight="800" class="to">{{{{t3}}}}</text></g>
""", "Leaky bucket")

CARDS["stairs"] = wrap(f"""
{title()}
<path d="M80 1000 H1000" class="ln ink" data-a="draw@{{{{b1}}}}"/>
<g data-a="pop@{{{{b2}}}}" data-s="pop"><path d="M100 1000 V880 H300 V1000 Z" class="bx ink"/><text x="200" y="960" text-anchor="middle" font-size="28" font-weight="600" class="t">{{{{t1}}}}</text></g>
<g data-a="pop@{{{{b3}}}}" data-s="pop"><path d="M320 1000 V760 H520 V1000 Z" class="bx ink"/><text x="420" y="960" text-anchor="middle" font-size="28" font-weight="600" class="t">{{{{t2}}}}</text></g>
<g data-a="pop@{{{{b4}}}}" data-s="pop"><path d="M540 1000 V640 H740 V1000 Z" class="bx ink"/><text x="640" y="960" text-anchor="middle" font-size="28" font-weight="600" class="t">{{{{t3}}}}</text></g>
<g data-a="pop@{{{{b5}}}}" data-s="pop"><path d="M760 1000 V520 H960 V1000 Z" class="tn ink"/><text x="860" y="960" text-anchor="middle" font-size="28" font-weight="800" class="t">{{{{t4}}}}</text></g>
""", "Stairs")

CARDS["routeMap"] = wrap(f"""
{title()}
<path id="p3-road" d="M180 980 C180 860 420 860 420 740 C420 620 700 620 700 500 C700 450 860 500 860 440" fill="none"/>
<path d="M180 980 C180 860 420 860 420 740 C420 620 700 620 700 500 C700 450 860 500 860 440" class="la ink" style="stroke-width:10px" data-a="draw@{{{{b1}}}}" data-d="2400"/>
<g data-a="pop@{{{{b2}}}}" data-s="pop"><circle cx="180" cy="980" r="26" class="bx ink"/></g>
<text x="180" y="1040" text-anchor="middle" font-size="32" font-weight="600" class="t" data-a="fade@{{{{b3}}}}">{{{{t1}}}}</text>
<g data-a="pop@{{{{b4}}}}" data-s="pop"><circle cx="420" cy="740" r="26" class="bx ink"/></g>
<text x="470" y="730" font-size="32" font-weight="600" class="t" data-a="fade@{{{{b5}}}}">{{{{t2}}}}</text>
<g data-a="pop@{{{{b6}}}}" data-s="pop"><circle cx="700" cy="500" r="26" class="bx ink"/></g>
<text x="740" y="540" font-size="32" font-weight="600" class="t" data-a="fade@{{{{b7}}}}">{{{{t3}}}}</text>
<circle r="16" cx="180" cy="980" class="ab" data-along="p3-road@400@2400"/>
<g data-a="pop@{{{{b8}}}}" data-s="ding"><circle cx="860" cy="440" r="32" class="ab ink"/><path d="M844 440 L856 454 L880 426" class="lo"/></g>
<text x="860" y="392" text-anchor="middle" font-size="36" font-weight="800" class="t" data-a="up@{{{{b9}}}}">{{{{t4}}}}</text>
""", "Road map")

CARDS["puzzle"] = wrap(f"""
{title()}
<g data-a="k@{{{{b1}}}}" data-d="700" data-k='[{{"transform":"translate(-80px,-40px)","opacity":0}},{{"opacity":1,"offset":0.3}},{{"transform":"translate(0px,0px)","opacity":1}}]'>
  <rect x="180" y="400" width="340" height="260" rx="20" class="bx ink"/><text x="350" y="540" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t1}}}}</text></g>
<g data-a="k@{{{{b2}}}}" data-d="700" data-k='[{{"transform":"translate(80px,-40px)","opacity":0}},{{"opacity":1,"offset":0.3}},{{"transform":"translate(0px,0px)","opacity":1}}]'>
  <rect x="560" y="400" width="340" height="260" rx="20" class="bx ink"/><text x="730" y="540" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t2}}}}</text></g>
<g data-a="k@{{{{b3}}}}" data-d="700" data-k='[{{"transform":"translate(-80px,40px)","opacity":0}},{{"opacity":1,"offset":0.3}},{{"transform":"translate(0px,0px)","opacity":1}}]'>
  <rect x="180" y="690" width="340" height="260" rx="20" class="bx ink"/><text x="350" y="830" text-anchor="middle" font-size="32" font-weight="700" class="t">{{{{t3}}}}</text></g>
<g data-a="k@{{{{b4}}}}" data-d="700" data-k='[{{"transform":"translate(80px,40px)","opacity":0}},{{"opacity":1,"offset":0.3}},{{"transform":"translate(0px,0px)","opacity":1}}]'>
  <rect x="560" y="690" width="340" height="260" rx="20" class="ab ink"/><text x="730" y="830" text-anchor="middle" font-size="32" font-weight="800" class="to">{{{{t4}}}}</text></g>
<text x="540" y="1040" text-anchor="middle" font-size="40" font-weight="800" class="t" data-a="up@{{{{b6}}}}">{{{{t5}}}}</text>
""", "Puzzle pieces")

CARDS["magnet"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b1}}}}" data-s="pop">
  <path d="M460 500 H340 A120 120 0 0 0 340 740 H460" class="la ink" style="stroke-width:56px;stroke-linecap:butt"/>
  <rect x="460" y="472" width="48" height="56" rx="8" class="bx ink"/>
  <rect x="460" y="712" width="48" height="56" rx="8" class="bx ink"/>
</g>
<text x="400" y="840" text-anchor="middle" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b2}}}}">{{{{t1}}}}</text>
<circle cx="760" cy="520" r="16" class="ab" data-a="pop@{{{{b3}}}}"/>
<circle cx="860" cy="600" r="16" class="ab" data-a="pop@{{{{b5}}}}"/>
<circle cx="780" cy="700" r="16" class="ab" data-a="pop@{{{{b7}}}}"/>
<text x="540" y="980" text-anchor="middle" font-size="72" font-weight="800" class="t" data-a="fade@{{{{b24}}}}" data-count="{{{{c0}}}}@{{{{c0a}}}}@{{{{c0d}}}}@{{{{c0f}}}}">{{{{c0f}}}}</text>
<text x="540" y="1040" text-anchor="middle" font-size="36" font-weight="600" class="t" data-a="fade@{{{{b25}}}}">{{{{t2}}}}</text>
""", "Magnet")

CARDS["rocket"] = wrap(f"""
{title()}
<g data-a="k@{{{{b5}}}}" data-d="1600" data-k='[{{"transform":"translateY(0px)"}},{{"transform":"translateY(-120px)"}}]'>
  <path d="M540 520 Q620 600 620 740 V820 H460 V740 Q460 600 540 520 Z" class="bx ink"/>
  <circle cx="540" cy="680" r="28" class="ab ink"/>
</g>
<text x="540" y="980" text-anchor="middle" font-size="120" font-weight="800" class="t" data-a="fade@{{{{b8}}}}" data-count="{{{{c0}}}}@{{{{c0a}}}}@{{{{c0d}}}}@{{{{c0f}}}}">{{{{c0f}}}}</text>
<text x="540" y="1050" text-anchor="middle" font-size="40" font-weight="600" class="tm" data-a="fade@{{{{b9}}}}">{{{{t1}}}}</text>
""", "Rocket")

CARDS["lightbulb"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b2}}}}" data-s="pop"><path d="M470 520 A70 70 0 1 1 610 520 L600 560 H480 Z" class="bx ink"/></g>
<text x="80" y="700" font-size="40" font-weight="600" class="t" data-a="up@{{{{b3}}}}">{{{{t1}}}}</text>
<text x="80" y="760" font-size="40" font-weight="600" class="t" data-a="up@{{{{b4}}}}">{{{{t2}}}}</text>
<g data-a="pop@{{{{b7}}}}" data-s="pop"><rect x="240" y="860" width="600" height="100" rx="50" class="ab ink"/><text x="540" y="924" text-anchor="middle" font-size="40" font-weight="800" class="to">{{{{t3}}}}</text></g>
""", "Lightbulb")

CARDS["introTitle"] = wrap("""
<g data-a="pop@{{b0}}" data-s="pop"><rect x="340" y="420" width="400" height="80" rx="40" class="ab ink"/><text x="540" y="472" text-anchor="middle" font-size="32" font-weight="800" class="to">{{t0}}</text></g>
<text x="540" y="620" text-anchor="middle" font-size="56" font-weight="800" class="t" data-a="up@{{b1}}">{{t1}}</text>
<path d="M200 680 Q540 720 880 674" class="la ink" style="stroke-width:12px" data-a="draw@{{b2}}" data-s="whoosh"/>
<text x="540" y="780" text-anchor="middle" font-size="40" font-weight="600" class="tm" data-a="fade@{{b3}}">{{t2}}</text>
""", "Intro title")

CARDS["chapterTitle"] = wrap("""
<rect x="0" y="250" width="1080" height="280" class="ab wl" style="stroke:none" data-a="wipe@{{b0}}" data-s="whoosh"/>
<text x="540" y="420" text-anchor="middle" font-size="96" font-weight="800" class="to" data-a="up@{{b1}}">{{t0}}</text>
<text x="72" y="620" font-size="32" font-weight="600" class="tm" data-a="fade@{{b2}}">{{t1}}</text>
<text x="72" y="700" font-size="52" font-weight="800" class="t" data-a="up@{{b3}}">{{t2}}</text>
<path d="M72 740 H420" class="la ink" style="stroke-width:10px" data-a="draw@{{b4}}"/>
<text x="72" y="820" font-size="32" font-weight="600" class="tm" data-a="fade@{{b5}}">{{t3}}</text>
""", "Chapter title")

CARDS["checklist"] = wrap("""
<text x="72" y="320" font-size="52" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<rect x="80" y="380" width="72" height="72" rx="16" class="bx ink" data-a="pop@{{b1}}"/>
<text x="180" y="428" font-size="40" font-weight="600" class="t" data-a="up@{{b2}}">{{t1}}</text>
<rect x="80" y="490" width="72" height="72" rx="16" class="bx ink" data-a="pop@{{b3}}"/>
<text x="180" y="538" font-size="40" font-weight="600" class="t" data-a="up@{{b4}}">{{t2}}</text>
<rect x="80" y="600" width="72" height="72" rx="16" class="bx ink" data-a="pop@{{b5}}"/>
<text x="180" y="648" font-size="40" font-weight="600" class="t" data-a="up@{{b6}}">{{t3}}</text>
<rect x="80" y="710" width="72" height="72" rx="16" class="bx ink" data-a="pop@{{b7}}"/>
<text x="180" y="758" font-size="40" font-weight="600" class="t" data-a="up@{{b8}}">{{t4}}</text>
<rect x="80" y="380" width="72" height="72" rx="16" class="ab ink" data-a="pop@{{b9}}" data-s="tick"/>
<rect x="80" y="490" width="72" height="72" rx="16" class="ab ink" data-a="pop@{{b11}}" data-s="tick"/>
<rect x="80" y="600" width="72" height="72" rx="16" class="ab ink" data-a="pop@{{b13}}" data-s="tick"/>
<rect x="80" y="710" width="72" height="72" rx="16" class="ab ink" data-a="pop@{{b15}}" data-s="tick"/>
<g data-a="pop@{{b17}}" data-s="ding"><rect x="240" y="860" width="600" height="100" rx="50" class="ab ink"/><text x="540" y="924" text-anchor="middle" font-size="40" font-weight="800" class="to">{{t5}}</text></g>
<path d="M98 416 L112 432 L136 402" class="lo" style="stroke-width:7px" data-a="draw@{{b10}}" data-d="250"/>
<path d="M98 526 L112 542 L136 512" class="lo" style="stroke-width:7px" data-a="draw@{{b12}}" data-d="250"/>
<path d="M98 636 L112 652 L136 622" class="lo" style="stroke-width:7px" data-a="draw@{{b14}}" data-d="250"/>
<path d="M98 746 L112 762 L136 732" class="lo" style="stroke-width:7px" data-a="draw@{{b16}}" data-d="250"/>
""", "Checklist")

CARDS["prosCons"] = wrap(f"""
{title()}
<g data-a="pop@{{{{b1}}}}" data-s="pop"><rect x="70" y="370" width="940" height="300" rx="28" class="bx ink"/>
  <text x="120" y="440" font-size="40" font-weight="800" class="t">{{{{t1}}}}</text>
  <text x="120" y="520" font-size="34" font-weight="600" class="t" data-a="up@{{{{b3}}}}">{{{{t3}}}}</text>
  <text x="120" y="580" font-size="34" font-weight="600" class="t" data-a="up@{{{{b5}}}}">{{{{t5}}}}</text>
  <text x="120" y="640" font-size="34" font-weight="600" class="t" data-a="up@{{{{b7}}}}">{{{{t7}}}}</text></g>
<g data-a="pop@{{{{b2}}}}" data-s="pop"><rect x="70" y="700" width="940" height="300" rx="28" class="bx ink"/>
  <text x="120" y="770" font-size="40" font-weight="800" class="t">{{{{t2}}}}</text>
  <text x="120" y="850" font-size="34" font-weight="600" class="t" data-a="up@{{{{b4}}}}">{{{{t4}}}}</text>
  <text x="120" y="910" font-size="34" font-weight="600" class="t" data-a="up@{{{{b6}}}}">{{{{t6}}}}</text>
  <text x="120" y="970" font-size="34" font-weight="600" class="t" data-a="up@{{{{b8}}}}">{{{{t8}}}}</text></g>
""", "Pros vs cons")

CARDS["mythFact"] = wrap("""
<g data-a="pop@{{b0}}" data-s="pop"><rect x="70" y="320" width="940" height="280" rx="28" class="bx ink"/>
  <text x="120" y="400" font-size="32" font-weight="800" class="tm">{{t0}}</text>
  <text id="p5-myth" x="120" y="500" font-size="48" font-weight="800" class="t">{{t1}}</text></g>
<g data-a="pop@{{b3}}" data-s="pop"><rect x="70" y="660" width="940" height="320" rx="28" class="ab ink"/>
  <text x="120" y="740" font-size="32" font-weight="800" class="to">{{t2}}</text>
  <text x="120" y="850" font-size="48" font-weight="800" class="to">{{t3}}</text></g>
<path d="M105 484 H600" data-strike="p5-myth" class="ln ink" style="stroke-width:8px" data-a="draw@{{b1}}"/>
<g data-a="pop@{{b2}}" data-s="pop"><circle cx="920" cy="400" r="42" class="bx ink"/><path d="M904 384 L936 416 M936 384 L904 416" class="ln"/></g>
<g data-a="pop@{{b4}}" data-s="ding"><circle cx="920" cy="740" r="36" class="fo"/><path d="M902 740 L916 755 L942 726" class="la"/></g>
""", "Myth vs fact")

CARDS["quote"] = wrap("""
<text x="80" y="480" font-size="220" font-weight="800" class="ab" style="stroke:none" data-a="pop@{{b0}}" data-s="pop">{{t0}}</text>
<text x="80" y="600" font-size="48" font-weight="800" class="t" data-a="up@{{b1}}">{{t1}}</text>
<text x="80" y="680" font-size="48" font-weight="800" class="t" data-a="up@{{b2}}">{{t2}}</text>
<path d="M80 740 H220" class="la ink" style="stroke-width:8px" data-a="draw@{{b3}}"/>
<text x="80" y="840" font-size="36" font-weight="800" class="t" data-a="fade@{{b5}}">{{t3}}</text>
<text x="80" y="890" font-size="30" font-weight="600" class="tm" data-a="fade@{{b6}}">{{t4}}</text>
""", "Quote card")

CARDS["proTip"] = wrap("""
<rect width="1080" height="1920" fill="#2b2f35" data-livehide="1"/>
<circle cx="540" cy="700" r="140" fill="#4a5059" data-livehide="1"/>
<path d="M240 1920 Q270 1100 540 1060 Q810 1100 840 1920 Z" fill="#4a5059" data-livehide="1"/>
<rect x="70" y="1280" width="940" height="240" rx="32" class="bx ink" data-a="pop@{{b0}}" data-s="pop"/>
<g data-a="pop@{{b1}}" data-s="pop"><rect x="110" y="1240" width="240" height="72" rx="36" class="ab ink"/><text x="230" y="1288" text-anchor="middle" font-size="32" font-weight="800" class="to">{{t1}}</text></g>
<text x="120" y="1420" font-size="40" font-weight="600" class="t" data-a="up@{{b3}}">{{t2}}<tspan font-weight="800">{{t3}}</tspan>{{t4}}</text>
""", "Pro tip")

CARDS["mistake"] = wrap("""
<g data-a="k@{{b0}}" data-d="800" data-k='[{"transform":"scale(0)","opacity":0},{"transform":"scale(1.1)","opacity":1,"offset":0.35},{"transform":"rotate(0deg)","opacity":1}]'>
  <circle cx="540" cy="420" r="80" class="ab ink"/><path d="M500 380 L580 460 M580 380 L500 460" class="lo" style="stroke-width:12px"/>
</g>
<text x="540" y="580" text-anchor="middle" font-size="52" font-weight="800" class="t" data-a="up@{{b1}}">{{t0}}</text>
<g data-a="pop@{{b2}}" data-s="pop"><rect x="80" y="640" width="920" height="140" rx="24" class="bx ink"/><text x="540" y="724" text-anchor="middle" font-size="36" font-weight="600" class="t">{{t1}}</text></g>
<text x="540" y="880" text-anchor="middle" font-size="36" font-weight="600" class="tm" data-a="fade@{{b4}}">{{t2}}</text>
""", "Mistake warning")

CARDS["joinCta"] = wrap("""
<text x="540" y="420" text-anchor="middle" font-size="52" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<g data-a="pop@{{b1}}" data-s="pop"><rect x="90" y="520" width="900" height="140" rx="70" class="ab ink"/><text x="540" y="608" text-anchor="middle" font-size="44" font-weight="800" class="to">{{t1}}</text></g>
<text x="540" y="740" text-anchor="middle" font-size="36" font-weight="600" class="tm" data-a="fade@{{b3}}">{{t2}}</text>
""", "Join call to action")

CARDS["endScreen"] = wrap("""
<text x="72" y="320" font-size="48" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<g data-a="pop@{{b1}}" data-s="pop"><rect x="80" y="370" width="920" height="240" rx="24" fill="#2b2f35"/></g>
<text x="80" y="660" font-size="34" font-weight="600" class="t" data-a="fade@{{b2}}">{{t2}}</text>
<g data-a="pop@{{b3}}" data-s="pop"><rect x="80" y="700" width="920" height="240" rx="24" fill="#2b2f35"/></g>
<text x="80" y="990" font-size="34" font-weight="600" class="t" data-a="fade@{{b4}}">{{t4}}</text>
<text x="540" y="1080" text-anchor="middle" font-size="40" font-weight="800" class="t" data-a="up@{{b7}}">{{t5}}</text>
""", "End screen")

CARDS["aiChat"] = wrap("""
<rect x="70" y="270" width="940" height="800" rx="32" class="bx ink"/>
<text x="120" y="340" font-size="36" font-weight="800" class="t">{{t0}}</text>
<g data-a="pop@{{b0}}" data-s="pop"><rect x="280" y="380" width="680" height="90" rx="24" class="ab ink"/><text x="920" y="436" text-anchor="end" font-size="32" font-weight="600" class="to">{{t1}}</text></g>
<g data-a="pop@{{b2}}" data-s="pop"><rect x="120" y="500" width="680" height="90" rx="24" class="tr"/><text x="160" y="556" font-size="32" font-weight="600" class="t">{{t2}}</text></g>
<g data-a="pop@{{b3}}" data-s="pop"><rect x="120" y="620" width="760" height="90" rx="24" class="tr"/><text x="160" y="676" font-size="32" font-weight="600" class="t">{{t3}}</text></g>
<g data-a="pop@{{b4}}" data-s="ding"><rect x="120" y="740" width="700" height="90" rx="24" class="tr"/><text x="160" y="796" font-size="32" font-weight="600" class="t">{{t4}}</text></g>
<text x="120" y="920" font-size="28" class="tm">{{t5}}</text>
""", "AI chat")

CARDS["promptBox"] = wrap(f"""
{title()}
<rect x="70" y="370" width="940" height="520" rx="28" class="bx ink" data-a="pop@{{{{b1}}}}" data-s="pop"/>
<text x="120" y="450" font-size="28" font-weight="600" class="tm" data-a="fade@{{{{b2}}}}">{{{{t1}}}}</text>
<text x="120" y="530" font-size="40" font-weight="600" class="t" data-a="fade@{{{{b3}}}}">{{{{t2}}}}</text>
<text x="120" y="600" font-size="40" font-weight="600" class="t" data-a="fade@{{{{b4}}}}">{{{{t3}}}}</text>
<text x="120" y="670" font-size="40" font-weight="600" class="t" data-a="fade@{{{{b5}}}}">{{{{t4}}}}</text>
<g data-a="pop@{{{{b9}}}}" data-s="ding"><rect x="240" y="940" width="600" height="90" rx="45" class="ab ink"/><text x="540" y="998" text-anchor="middle" font-size="36" font-weight="800" class="to">{{{{t6}}}}</text></g>
""", "Prompt box")

CARDS["codeEditor"] = wrap("""
<rect x="60" y="270" width="960" height="800" rx="28" fill="#0b0b0b"/>
<text x="540" y="330" text-anchor="middle" font-size="24" fill="#8a9099">{{t0}}</text>
<g font-family="Inter,sans-serif" font-size="28">
<text x="100" y="420" fill="#8a9099" data-a="fade@{{b1}}">{{t2}}</text>
<text x="100" y="500" fill="#dcdcdf" data-a="fade@{{b3}}"><tspan class="tn">{{t4}}</tspan>{{t5}}<tspan class="tn">{{t6}}</tspan>{{t7}}</text>
<text x="100" y="580" fill="#dcdcdf" data-a="fade@{{b5}}"><tspan class="tn">{{t9}}</tspan>{{t10}}<tspan class="tn">{{t11}}</tspan>{{t12}}</text>
<text x="100" y="660" fill="#dcdcdf" data-a="fade@{{b7}}"><tspan class="tn">{{t14}}</tspan>{{t15}}</text>
<text x="100" y="740" fill="#dcdcdf" data-a="fade@{{b9}}">{{t17}}<tspan fill="#fff">{{t18}}</tspan>{{t19}}</text>
</g>
<g data-a="pop@{{b10}}" data-s="ding"><rect x="540" y="920" width="400" height="80" rx="40" class="ab"/><text x="740" y="972" text-anchor="middle" font-size="32" font-weight="800" class="to">{{t20}}</text></g>
""", "Code editor")

CARDS["inbox"] = wrap(f"""
{title()}
<rect x="70" y="370" width="940" height="280" rx="24" class="tr"/>
<text x="110" y="430" font-size="36" font-weight="800" class="t">{{{{t1}}}}</text>
<g data-a="pop@{{{{b1}}}}" data-s="pop"><rect x="70" y="680" width="940" height="110" rx="22" class="bx ink"/><text x="110" y="748" font-size="36" font-weight="800" class="t">{{{{t2}}}}</text></g>
<g data-a="pop@{{{{b2}}}}" data-s="pop"><rect x="70" y="810" width="940" height="110" rx="22" class="bx ink"/><text x="110" y="878" font-size="36" font-weight="800" class="t">{{{{t3}}}}</text></g>
<g data-a="pop@{{{{b3}}}}" data-s="pop"><rect x="70" y="940" width="940" height="110" rx="22" class="bx ink"/><text x="110" y="1008" font-size="36" font-weight="800" class="t">{{{{t4}}}}</text></g>
""", "Inbox sorter")

CARDS["phoneAlerts"] = wrap("""
<text x="540" y="320" text-anchor="middle" font-size="48" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<text x="540" y="380" text-anchor="middle" font-size="48" font-weight="800" class="t" data-a="up@{{b1}}">{{t1}}</text>
<rect x="250" y="420" width="580" height="640" rx="48" fill="#0b0b0b"/>
<rect x="268" y="438" width="544" height="604" rx="36" fill="#f4f4f6"/>
<text x="540" y="540" text-anchor="middle" font-size="56" font-weight="800" fill="#0b0b0b">{{t2}}</text>
<g data-a="pop@{{b2}}" data-s="pop"><rect x="292" y="580" width="496" height="90" rx="20" fill="#fff"/><text x="320" y="636" font-size="28" font-weight="800" fill="#0b0b0b">{{t3}}</text></g>
<g data-a="pop@{{b3}}" data-s="pop"><rect x="292" y="690" width="496" height="90" rx="20" fill="#fff"/><text x="320" y="746" font-size="28" font-weight="800" fill="#0b0b0b">{{t5}}</text></g>
<g data-a="pop@{{b4}}" data-s="pop"><rect x="292" y="800" width="496" height="90" rx="20" fill="#fff"/><text x="320" y="856" font-size="28" font-weight="800" fill="#0b0b0b">{{t7}}</text></g>
<g data-a="pop@{{b5}}" data-s="ding"><rect x="292" y="910" width="496" height="90" rx="20" fill="#fff"/><text x="320" y="966" font-size="28" font-weight="800" fill="#0b0b0b">{{t9}}</text></g>
""", "Phone alerts")

CARDS["sheet"] = wrap("""
<text x="72" y="320" font-size="48" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<rect x="60" y="360" width="960" height="700" rx="24" class="bx ink"/>
<text x="90" y="420" font-size="28" font-weight="800" class="t">{{t1}}</text>
<text x="360" y="420" font-size="28" font-weight="800" class="t">{{t2}}</text>
<text x="640" y="420" font-size="28" font-weight="800" class="t">{{t3}}</text>
<text x="90" y="520" font-size="28" font-weight="600" class="t" data-a="fade@{{b1}}">{{t5}}</text>
<text x="360" y="520" font-size="26" class="t" data-a="fade@{{b2}}">{{t6}}</text>
<text x="700" y="520" font-size="26" font-weight="800" class="t" data-a="fade@{{b3}}">{{t7}}</text>
<text x="90" y="620" font-size="28" font-weight="600" class="t" data-a="fade@{{b5}}">{{t8}}</text>
<text x="360" y="620" font-size="26" class="t" data-a="fade@{{b6}}">{{t9}}</text>
<text x="700" y="620" font-size="26" font-weight="800" class="t" data-a="fade@{{b7}}">{{t10}}</text>
<text x="90" y="720" font-size="28" font-weight="600" class="t" data-a="fade@{{b9}}">{{t11}}</text>
<text x="360" y="720" font-size="26" class="t" data-a="fade@{{b10}}">{{t12}}</text>
<text x="700" y="720" font-size="26" font-weight="800" class="t" data-a="fade@{{b11}}">{{t13}}</text>
<text x="90" y="820" font-size="28" font-weight="600" class="t" data-a="fade@{{b13}}">{{t14}}</text>
<text x="360" y="820" font-size="26" class="t" data-a="fade@{{b14}}">{{t15}}</text>
<text x="90" y="920" font-size="28" font-weight="600" class="t" data-a="fade@{{b17}}">{{t17}}</text>
<text x="360" y="920" font-size="26" class="t" data-a="fade@{{b18}}">{{t18}}</text>
""", "Self-filling sheet")

CARDS["dragDrop"] = wrap("""
<text x="72" y="320" font-size="48" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<rect x="70" y="360" width="940" height="700" rx="28" class="bx ink"/>
<g data-a="pop@{{b1}}" data-s="pop"><rect x="120" y="420" width="840" height="90" rx="18" class="ab ink"/><text x="540" y="476" text-anchor="middle" font-size="32" font-weight="800" class="to">{{t2}}</text></g>
<g data-a="pop@{{b4}}" data-s="pop"><rect x="120" y="560" width="840" height="90" rx="18" class="bx ink"/><text x="540" y="616" text-anchor="middle" font-size="32" font-weight="800" class="t">{{t5}}</text></g>
<g data-a="pop@{{b9}}" data-s="pop"><rect x="120" y="700" width="840" height="90" rx="18" class="ab ink"/><text x="540" y="756" text-anchor="middle" font-size="32" font-weight="800" class="to">{{t8}}</text></g>
<g data-a="pop@{{b8}}" data-s="pop"><rect x="120" y="840" width="840" height="90" rx="18" class="bx ink"/><text x="540" y="896" text-anchor="middle" font-size="32" font-weight="800" class="t">{{t7}}</text></g>
""", "Drag and drop")

CARDS["tidyDesk"] = wrap("""
<text x="540" y="320" text-anchor="middle" font-size="48" font-weight="800" class="t" data-a="up@{{b0}}">{{t0}}</text>
<g data-a="pop@{{b1}}" data-s="pop"><rect x="120" y="370" width="840" height="220" rx="20" class="bx ink"/></g>
<text x="540" y="640" text-anchor="middle" font-size="48" font-weight="800" class="t" data-a="up@{{b8}}">{{t2}}</text>
<rect x="80" y="680" width="920" height="360" rx="28" class="bx ink" data-a="pop@{{b9}}" data-s="pop"/>
<text x="200" y="820" text-anchor="middle" font-size="48" font-weight="800" class="t" data-count="{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}">{{c0f}}</text>
<text x="540" y="820" text-anchor="middle" font-size="48" font-weight="800" class="t" data-count="{{c1}}@{{c1a}}@{{c1d}}@{{c1f}}">{{c1f}}</text>
<text x="860" y="820" text-anchor="middle" font-size="48" font-weight="800" class="t" data-count="{{c2}}@{{c2a}}@{{c2d}}@{{c2f}}">{{c2f}}</text>
""", "Before and after desk")

CARDS["formToCrm"] = wrap(f"""
{title()}
<rect x="70" y="370" width="940" height="300" rx="24" class="bx ink"/>
<text x="110" y="430" font-size="32" font-weight="800" class="t">{{{{t1}}}}</text>
<text x="110" y="500" font-size="32" font-weight="600" class="t" data-a="fade@{{{{b1}}}}">{{{{t3}}}}</text>
<text x="110" y="560" font-size="32" font-weight="600" class="t" data-a="fade@{{{{b2}}}}">{{{{t5}}}}</text>
<rect x="110" y="590" width="400" height="60" rx="16" class="ab ink"/><text x="310" y="630" text-anchor="middle" font-size="28" font-weight="800" class="to">{{{{t6}}}}</text>
<rect x="70" y="720" width="940" height="320" rx="24" class="bx ink"/>
<text x="110" y="780" font-size="32" font-weight="800" class="t">{{{{t7}}}}</text>
<g data-a="pop@{{{{b9}}}}" data-s="ding"><rect x="110" y="820" width="860" height="160" rx="20" class="bx ink"/>
  <text x="150" y="890" font-size="36" font-weight="800" class="t">{{{{t8}}}}</text>
  <text x="150" y="940" font-size="28" class="tm">{{{{t9}}}}</text></g>
""", "Form to CRM")

CARDS["callouts"] = wrap("""
<rect x="60" y="270" width="960" height="800" rx="28" fill="#fff" stroke="#dcdcdf" stroke-width="3"/>
<text x="140" y="380" font-size="48" font-weight="800" fill="#0b0b0b">{{t1}}</text>
<rect x="140" y="460" width="280" height="80" rx="16" fill="#0b0b0b"/>
<text x="280" y="512" text-anchor="middle" font-size="28" font-weight="600" fill="#fff">{{t2}}</text>
<g data-a="pop@{{b0}}" data-s="pop"><circle cx="100" cy="364" r="28" class="ab ink"/><text x="100" y="374" text-anchor="middle" font-size="28" font-weight="800" class="to">{{t3}}</text></g>
<text x="700" y="374" font-size="28" font-weight="800" fill="#0b0b0b" data-a="fade@{{b1}}">{{t4}}</text>
<g data-a="pop@{{b3}}" data-s="pop"><circle cx="100" cy="500" r="28" class="ab ink"/><text x="100" y="510" text-anchor="middle" font-size="28" font-weight="800" class="to">{{t5}}</text></g>
<text x="450" y="510" font-size="28" font-weight="800" fill="#0b0b0b" data-a="fade@{{b4}}">{{t6}}</text>
<g data-a="pop@{{b5}}" data-s="ding"><circle cx="100" cy="700" r="28" class="ab ink"/><text x="100" y="710" text-anchor="middle" font-size="28" font-weight="800" class="to">{{t7}}</text></g>
<text x="150" y="710" font-size="28" font-weight="800" fill="#0b0b0b" data-a="fade@{{b6}}">{{t8}}</text>
""", "Page callouts")

needed = [
  "flow","numberedSteps","countUp","screenRec","onCamera","slider","funnel","shapes","orgChart",
  "faceCorner","faceMoves","trigger","ifElse","loop","webhook","schedule","queue","parallel","retry",
  "humanLoop","hub","barChart","lineChart","donut","compare","kpi","progress","timeline","week",
  "leaderboard","moneySaved","balance","lever","iceberg","leakyBucket","stairs","routeMap","puzzle",
  "magnet","rocket","lightbulb","introTitle","chapterTitle","checklist","prosCons","mythFact","quote",
  "proTip","mistake","joinCta","endScreen","aiChat","promptBox","codeEditor","inbox","phoneAlerts",
  "sheet","dragDrop","tidyDesk","formToCrm","callouts",
]
missing = [n for n in needed if n not in CARDS]
if missing:
    raise SystemExit(f"missing vertical cards: {missing}")
for name, svg in CARDS.items():
    if "var(--" in svg:
        raise SystemExit(f"{name}: CSS variable has no value in Remotion")
OUT.write_text(json.dumps(CARDS, indent=2) + "\n")
print(f"wrote {len(CARDS)} vertical cards to {OUT}")

