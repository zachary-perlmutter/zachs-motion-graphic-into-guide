import type {CardDef} from '../types';

const card = {
  "type": "kpi",
  "name": "KPI tiles",
  "look": "Three numbers count up at once: leads, replies, sales.",
  "section": "Data and numbers",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.6,
  "stillMs": 3120,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "This month",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Leads",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "+32%",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Replies",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "+18%",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Sales",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "+41%",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 1240.0,
      "from": 0.0,
      "atMs": 600.0,
      "durMs": 1400.0
    },
    {
      "id": "c1",
      "to": 486.0,
      "from": 0.0,
      "atMs": 900.0,
      "durMs": 1400.0
    },
    {
      "id": "c2",
      "to": 72.0,
      "from": 0.0,
      "atMs": 1200.0,
      "durMs": 1400.0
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
      "ms": 400.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b3",
      "ms": 2000.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b4",
      "ms": 700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 700.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b6",
      "ms": 2300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 1000.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 1000.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b9",
      "ms": 2600.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Three KPI tiles counting up: 1240 leads, 486 replies, 72 sales\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"160\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><rect x=\"130\" y=\"270\" width=\"400\" height=\"400\" rx=\"32\" class=\"bx ink\" /><text x=\"330\" y=\"370\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"600\" class=\"tm\">{{t1}}</text></g>\n<text x=\"330\" y=\"530\" text-anchor=\"middle\" font-size=\"120\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b2}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<text x=\"330\" y=\"615\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b3}}\">{{t2}}</text>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><rect x=\"600\" y=\"270\" width=\"400\" height=\"400\" rx=\"32\" class=\"bx ink\" /><text x=\"800\" y=\"370\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"600\" class=\"tm\">{{t3}}</text></g>\n<text x=\"800\" y=\"530\" text-anchor=\"middle\" font-size=\"120\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b5}}\" data-count=\"{{c1}}@{{c1a}}@{{c1d}}@{{c1f}}\">{{c1f}}</text>\n<text x=\"800\" y=\"615\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b6}}\">{{t4}}</text>\n<g data-a=\"pop@{{b7}}\" data-s=\"pop\"><rect x=\"1070\" y=\"270\" width=\"400\" height=\"400\" rx=\"32\" class=\"ab ink\" /><text x=\"1270\" y=\"370\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"600\" class=\"to\">{{t5}}</text></g>\n<text x=\"1270\" y=\"530\" text-anchor=\"middle\" font-size=\"120\" font-weight=\"800\" class=\"to\" data-a=\"fade@{{b8}}\" data-count=\"{{c2}}@{{c2a}}@{{c2d}}@{{c2f}}\">{{c2f}}</text>\n<text x=\"1270\" y=\"615\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"to\" data-a=\"fade@{{b9}}\" data-s=\"ding\">{{t6}}</text>\n</svg>"
} satisfies CardDef;

export default card;
