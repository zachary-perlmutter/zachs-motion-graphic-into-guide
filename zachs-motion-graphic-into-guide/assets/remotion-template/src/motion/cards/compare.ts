import type {CardDef} from '../types';

const card = {
  "type": "compare",
  "name": "Before and after",
  "look": "Two numbers side by side. The after one drops.",
  "section": "Data and numbers",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.75,
  "stillMs": 3240,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Admin time each week",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Before",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "40",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "hrs",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "By hand",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "After",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "With AI",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "hrs",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 5.0,
      "from": 40.0,
      "atMs": 1500.0,
      "durMs": 1200.0
    }
  ],
  "beats": [
    {
      "id": "b0",
      "ms": 0.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b1",
      "ms": 400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 1000.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 1300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 1300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b5",
      "ms": 1300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b6",
      "ms": 2800.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Before and after: 40 hours by hand, 5 hours with AI\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"150\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\">\n  <rect x=\"170\" y=\"250\" width=\"560\" height=\"460\" rx=\"32\" class=\"bx ink\" />\n  <text x=\"450\" y=\"340\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"600\" class=\"tm\">{{t1}}</text>\n  <text x=\"525\" y=\"540\" text-anchor=\"end\" font-size=\"200\" font-weight=\"800\" class=\"t\">{{t2}}</text>\n  <text x=\"540\" y=\"540\" font-size=\"64\" font-weight=\"800\" class=\"t\">{{t3}}</text>\n  <text x=\"450\" y=\"640\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" class=\"tm\">{{t4}}</text>\n</g>\n<path d=\"M760 480 H840 M816 456 L842 480 L816 504\" class=\"ln ink\" data-a=\"draw@{{b2}}\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\">\n  <rect x=\"870\" y=\"250\" width=\"560\" height=\"460\" rx=\"32\" class=\"ab ink\" />\n  <text x=\"1150\" y=\"340\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"600\" class=\"to\">{{t5}}</text>\n  <text x=\"1150\" y=\"640\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" class=\"to\">{{t6}}</text>\n</g>\n<text x=\"1185\" y=\"540\" text-anchor=\"end\" font-size=\"200\" font-weight=\"800\" class=\"to\" data-a=\"fade@{{b4}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<text x=\"1200\" y=\"540\" font-size=\"64\" font-weight=\"800\" class=\"to\" data-a=\"fade@{{b5}}\">{{t7}}</text>\n<g data-a=\"pop@{{b6}}\" data-s=\"ding\"><circle cx=\"1420\" cy=\"260\" r=\"46\" class=\"bx ink\" /><path d=\"M1398 260 L1414 277 L1444 244\" class=\"la ink\" /></g>\n</svg>"
} satisfies CardDef;

export default card;
