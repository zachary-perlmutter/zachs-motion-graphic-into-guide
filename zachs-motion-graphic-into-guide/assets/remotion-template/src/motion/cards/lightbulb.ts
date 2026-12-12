import type {CardDef} from '../types';

const card = {
  "type": "lightbulb",
  "name": "Lightbulb",
  "look": "The idea turns on right above your head.",
  "section": "Ideas as drawings",
  "overlay": false,
  "clearsCorner": true,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.95,
  "stillMs": 3440,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "The idea clicks",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Same task",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "every day?",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Automate it",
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
      "ms": 800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 1200.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b4",
      "ms": 1350.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b5",
      "ms": 2000.0,
      "fx": "k",
      "durMs": 500.0
    },
    {
      "id": "b6",
      "ms": 2400.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b7",
      "ms": 3000.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Lightbulb turns on above a person: same task every day? Automate it\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"120\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><circle cx=\"800\" cy=\"600\" r=\"56\" class=\"ab ink\" /><path d=\"M690 800 Q695 668 800 652 Q905 668 910 800 Z\" class=\"ab ink\" /></g>\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\">\n  <path d=\"M746 396 A85 85 0 1 1 854 396 L844 438 H756 Z\" class=\"bx ink\" />\n  <path d=\"M780 410 V370 L792 350 L800 368 L808 350 L820 370 V410\" class=\"ln ink\" style=\"stroke-width:4px\" />\n  <rect x=\"758\" y=\"446\" width=\"84\" height=\"20\" rx=\"8\" class=\"tr\" /><rect x=\"768\" y=\"474\" width=\"64\" height=\"20\" rx=\"8\" class=\"tr\" />\n</g>\n<text x=\"140\" y=\"420\" font-size=\"44\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b3}}\">{{t1}}</text>\n<text x=\"140\" y=\"480\" font-size=\"44\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b4}}\">{{t2}}</text>\n<g data-a=\"k@{{b5}}\" data-d=\"500\" data-s=\"ding\" data-k=\"[{&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.3},{&quot;opacity&quot;:0.2,&quot;offset&quot;:0.5},{&quot;opacity&quot;:1}]\">\n  <path d=\"M746 396 A85 85 0 1 1 854 396 L844 438 H756 Z\" class=\"ab ink\" />\n  <path d=\"M780 410 V370 L792 350 L800 368 L808 350 L820 370 V410\" class=\"lo\" style=\"stroke-width:4px\" />\n</g>\n<path d=\"M685 330 H645 M705.8 264 L673 241.1 M760.7 221.9 L747 184.3 M800 215 V175 M839.3 221.9 L853 184.3 M894.2 264 L927 241.1 M915 330 H955\" class=\"la ink\" style=\"stroke-width:8px\" data-a=\"draw@{{b6}}\" />\n<g data-a=\"pop@{{b7}}\" data-s=\"pop\"><rect x=\"1060\" y=\"380\" width=\"400\" height=\"100\" rx=\"50\" class=\"ab ink\" /><text x=\"1260\" y=\"446\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"to\">{{t3}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
