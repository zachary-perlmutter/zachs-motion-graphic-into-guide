import type {CardDef} from '../types';

const card = {
  "type": "lineChart",
  "name": "Line chart",
  "look": "The line draws up and to the right. A dot lands at the end.",
  "section": "Data and numbers",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.65,
  "stillMs": 3160,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Sales each month",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "+240%",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Jan",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Jun",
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
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 800.0,
      "fx": "draw",
      "durMs": 1600.0
    },
    {
      "id": "b3",
      "ms": 2400.0,
      "fx": "ripple",
      "durMs": 600.0
    },
    {
      "id": "b4",
      "ms": 2400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 2700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 600.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Line chart: sales go up and to the right, ending at plus 240 percent\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"160\" y=\"150\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path d=\"M240 230 V740 H1380\" class=\"ln ink\" data-a=\"draw@{{b1}}\" />\n<polyline points=\"300,690 500,620 700,640 900,520 1100,440 1300,310\" class=\"la ink\" style=\"stroke-width:12px\" data-a=\"draw@{{b2}}\" data-d=\"1600\" data-s=\"whoosh\" />\n<circle cx=\"1300\" cy=\"310\" r=\"40\" fill=\"none\" class=\"la\" style=\"stroke-width:6px\" data-a=\"ripple@{{b3}}\" />\n<circle cx=\"1300\" cy=\"310\" r=\"24\" class=\"ab ink\" data-a=\"pop@{{b4}}\" data-s=\"ding\" />\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\"><rect x=\"1120\" y=\"150\" width=\"280\" height=\"100\" rx=\"26\" class=\"ab ink\" /><text x=\"1260\" y=\"216\" text-anchor=\"middle\" font-size=\"50\" font-weight=\"800\" class=\"to\">{{t1}}</text></g>\n<text x=\"300\" y=\"805\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b6}}\">{{t2}}</text>\n<text x=\"1300\" y=\"805\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b7}}\">{{t3}}</text>\n</svg>"
} satisfies CardDef;

export default card;
