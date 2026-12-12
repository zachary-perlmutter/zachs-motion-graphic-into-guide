import type {CardDef} from '../types';

const card = {
  "type": "moneySaved",
  "name": "Money saved",
  "look": "Big costs pop away. A small AI cost is left.",
  "section": "Data and numbers",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.45,
  "stillMs": 2960,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "What you pay each month",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Assistant ",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "$4,000",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Agency ",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "$2,500",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Software ",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "$1,500",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "AI ",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "$500",
      "role": "text"
    },
    {
      "id": "t9",
      "def": "Cost per month",
      "role": "text"
    },
    {
      "id": "t10",
      "def": "$",
      "role": "text"
    },
    {
      "id": "t11",
      "def": "Save $7,500 a month",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 500.0,
      "from": 8000.0,
      "atMs": 900.0,
      "durMs": 1300.0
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
      "ms": 200.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 1500.0,
      "fx": "k",
      "durMs": 350.0
    },
    {
      "id": "b4",
      "ms": 500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 1200.0,
      "fx": "k",
      "durMs": 350.0
    },
    {
      "id": "b6",
      "ms": 700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 900.0,
      "fx": "k",
      "durMs": 350.0
    },
    {
      "id": "b8",
      "ms": 1900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b10",
      "ms": 300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b11",
      "ms": 300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b12",
      "ms": 2500.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Cost stack shrinking from 8000 dollars to 500 dollars a month\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"150\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path d=\"M170 760 H730\" class=\"ln ink\" data-a=\"draw@{{b1}}\" />\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><g data-a=\"k@{{b3}}\" data-d=\"350\" data-s=\"pop\" data-k=\"[{&quot;opacity&quot;:1,&quot;transform&quot;:&quot;scale(1)&quot;},{&quot;opacity&quot;:0,&quot;transform&quot;:&quot;scale(.6)&quot;}]\"><path d=\"M200 760 V604 Q200 580 224 580 H676 Q700 580 700 604 V760 Z\" class=\"bx ink\" /><text x=\"450\" y=\"684\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t1}}<tspan font-weight=\"800\">{{t2}}</tspan></text></g></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><g data-a=\"k@{{b5}}\" data-d=\"350\" data-s=\"pop\" data-k=\"[{&quot;opacity&quot;:1,&quot;transform&quot;:&quot;scale(1)&quot;},{&quot;opacity&quot;:0,&quot;transform&quot;:&quot;scale(.6)&quot;}]\"><rect x=\"200\" y=\"420\" width=\"500\" height=\"140\" rx=\"24\" class=\"tn ink\" /><text x=\"450\" y=\"504\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t3}}<tspan font-weight=\"800\">{{t4}}</tspan></text></g></g>\n<g data-a=\"pop@{{b6}}\" data-s=\"pop\"><g data-a=\"k@{{b7}}\" data-d=\"350\" data-s=\"pop\" data-k=\"[{&quot;opacity&quot;:1,&quot;transform&quot;:&quot;scale(1)&quot;},{&quot;opacity&quot;:0,&quot;transform&quot;:&quot;scale(.6)&quot;}]\"><rect x=\"200\" y=\"300\" width=\"500\" height=\"100\" rx=\"24\" class=\"bx ink\" /><text x=\"450\" y=\"364\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t5}}<tspan font-weight=\"800\">{{t6}}</tspan></text></g></g>\n<g data-a=\"pop@{{b8}}\" data-s=\"ding\"><path d=\"M200 760 V664 Q200 640 224 640 H676 Q700 640 700 664 V760 Z\" class=\"ab ink\" /><text x=\"450\" y=\"715\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"to\">{{t7}}<tspan font-weight=\"800\">{{t8}}</tspan></text></g>\n<text x=\"1150\" y=\"310\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b9}}\">{{t9}}</text>\n<text x=\"950\" y=\"480\" text-anchor=\"end\" font-size=\"150\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b10}}\">{{t10}}</text>\n<text x=\"955\" y=\"480\" font-size=\"150\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b11}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<g data-a=\"pop@{{b12}}\" data-s=\"pop\"><rect x=\"850\" y=\"570\" width=\"600\" height=\"110\" rx=\"55\" class=\"ab ink\" /><text x=\"1150\" y=\"642\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"800\" class=\"to\">{{t11}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
