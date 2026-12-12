import type {CardDef} from '../types';

const card = {
  "type": "balance",
  "name": "Balance scale",
  "look": "Put hand work and AI side by side. The scale tips.",
  "section": "Ideas as drawings",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.25,
  "stillMs": 3760,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Manual work vs AI",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "By hand",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "AI",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "With AI",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "AI wins",
      "role": "text"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 0.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b1",
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 550.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 2200.0,
      "fx": "k",
      "durMs": 900.0
    },
    {
      "id": "b4",
      "ms": 900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 2200.0,
      "fx": "k",
      "durMs": 900.0
    },
    {
      "id": "b6",
      "ms": 1400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 2200.0,
      "fx": "k",
      "durMs": 900.0
    },
    {
      "id": "b8",
      "ms": 3300.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Balance scale: work by hand on one side, AI on the other, the scale tips toward AI\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"120\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><path d=\"M800 320 V740\" class=\"ln ink\" style=\"stroke-width:8px\" /><path d=\"M800 690 L880 770 H720 Z\" class=\"ab ink\" /></g>\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\">\n  <rect x=\"380\" y=\"300\" width=\"840\" height=\"18\" rx=\"9\" class=\"ab ink\" data-a=\"k@{{b3}}\" data-d=\"900\" data-s=\"whoosh\" data-k=\"[{&quot;transform&quot;:&quot;rotate(0deg)&quot;},{&quot;transform&quot;:&quot;rotate(8deg)&quot;}]\" />\n  <circle cx=\"800\" cy=\"309\" r=\"18\" class=\"bx ink\" />\n</g>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\">\n  <g data-a=\"k@{{b5}}\" data-d=\"900\" data-k=\"[{&quot;transform&quot;:&quot;translateY(0px)&quot;},{&quot;transform&quot;:&quot;translateY(-56px)&quot;}]\">\n    <path d=\"M400 318 L300 540 M400 318 L500 540\" class=\"ln ink\" style=\"stroke-width:4px\" />\n    <circle cx=\"400\" cy=\"464\" r=\"26\" class=\"ab ink\" /><path d=\"M360 540 Q362 494 400 490 Q438 494 440 540 Z\" class=\"ab ink\" />\n    <path d=\"M280 540 H520 Q510 620 400 620 Q290 620 280 540 Z\" class=\"bx ink\" />\n    <text x=\"400\" y=\"690\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t1}}</text>\n  </g>\n</g>\n<g data-a=\"pop@{{b6}}\" data-s=\"pop\">\n  <g data-a=\"k@{{b7}}\" data-d=\"900\" data-k=\"[{&quot;transform&quot;:&quot;translateY(0px)&quot;},{&quot;transform&quot;:&quot;translateY(56px)&quot;}]\">\n    <path d=\"M1200 318 L1100 540 M1200 318 L1300 540\" class=\"ln ink\" style=\"stroke-width:4px\" />\n    <rect x=\"1140\" y=\"450\" width=\"120\" height=\"90\" rx=\"20\" class=\"ab ink\" /><text x=\"1200\" y=\"510\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"to\">{{t2}}</text>\n    <path d=\"M1080 540 H1320 Q1310 620 1200 620 Q1090 620 1080 540 Z\" class=\"bx ink\" />\n    <text x=\"1200\" y=\"690\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t3}}</text>\n  </g>\n</g>\n<g data-a=\"pop@{{b8}}\" data-s=\"ding\"><rect x=\"1060\" y=\"170\" width=\"280\" height=\"90\" rx=\"45\" class=\"ab ink\" /><text x=\"1200\" y=\"231\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"to\">{{t4}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
