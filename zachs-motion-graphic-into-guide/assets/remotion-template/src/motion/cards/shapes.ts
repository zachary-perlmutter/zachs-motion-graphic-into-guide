import type {CardDef} from '../types';

const card = {
  "type": "shapes",
  "name": "Shape kit",
  "look": "Simple building blocks for any idea.",
  "section": "Your first picks",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 2.8,
  "stillMs": 1920,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Circle",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Square",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Triangle",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Arrow",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Person",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Cloud",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Document",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "Message",
      "role": "text"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b1",
      "ms": 380.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 560.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 740.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 920.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 1100.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1280.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 1460.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Shape kit: circle, square, triangle, arrow, person, cloud, document, message\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<g data-a=\"pop@{{b0}}\" data-s=\"pop\"><circle cx=\"275\" cy=\"290\" r=\"85\" class=\"ab ink\" /><text x=\"275\" y=\"440\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t0}}</text></g>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><rect x=\"540\" y=\"205\" width=\"170\" height=\"170\" rx=\"24\" class=\"bx ink\" /><text x=\"625\" y=\"440\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t1}}</text></g>\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><path d=\"M975 200 L1072 378 H878 Z\" class=\"bx ink\" /><text x=\"975\" y=\"440\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t2}}</text></g>\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><path d=\"M1235 255 H1320 V210 L1415 290 L1320 370 V325 H1235 Z\" class=\"ab ink\" /><text x=\"1325\" y=\"440\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t3}}</text></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><path d=\"M190 745 Q195 668 275 662 Q355 668 360 745 Z\" class=\"ab ink\" /><circle cx=\"275\" cy=\"618\" r=\"50\" class=\"ab ink\" /><text x=\"275\" y=\"810\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t4}}</text></g>\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\"><path d=\"M540 735 A52 52 0 0 1 555 635 A72 72 0 0 1 692 620 A58 58 0 0 1 712 735 Z\" class=\"bx ink\" /><text x=\"625\" y=\"810\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t5}}</text></g>\n<g data-a=\"pop@{{b6}}\" data-s=\"pop\"><path d=\"M915 575 H1010 L1045 610 V750 H915 Z\" class=\"bx ink\" /><path d=\"M1010 575 V610 H1045 M940 650 H1020 M940 685 H1020 M940 720 H990\" class=\"ln ink\" /><text x=\"975\" y=\"810\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t6}}</text></g>\n<g data-a=\"pop@{{b7}}\" data-s=\"pop\"><path d=\"M1270 700 L1255 750 L1310 700 Z\" class=\"ab\" /><rect x=\"1235\" y=\"590\" width=\"180\" height=\"120\" rx=\"28\" class=\"ab ink\" /><circle cx=\"1288\" cy=\"650\" r=\"11\" class=\"fo\" /><circle cx=\"1325\" cy=\"650\" r=\"11\" class=\"fo\" /><circle cx=\"1362\" cy=\"650\" r=\"11\" class=\"fo\" /><text x=\"1325\" y=\"810\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t7}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
