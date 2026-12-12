import type {CardDef} from '../types';

const card = {
  "type": "quote",
  "name": "Quote card",
  "look": "Big quote marks, a short quote, and who said it.",
  "section": "Video parts",
  "overlay": false,
  "clearsCorner": true,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 2.8,
  "stillMs": 2240,
  "titleIndex": 1,
  "texts": [
    {
      "id": "t0",
      "def": "“",
      "role": "text"
    },
    {
      "id": "t1",
      "def": "Automate the boring stuff.",
      "role": "title"
    },
    {
      "id": "t2",
      "def": "Keep the human stuff.",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Sarah Kim",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Agency owner",
      "role": "text"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 0.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b1",
      "ms": 400.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 700.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 1200.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b4",
      "ms": 1400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 1600.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b6",
      "ms": 1750.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Quote card: Automate the boring stuff. Keep the human stuff. Sarah Kim, agency owner\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"230\" y=\"350\" font-size=\"360\" font-weight=\"800\" class=\"ab\" style=\"stroke:none\" data-a=\"pop@{{b0}}\" data-s=\"pop\">{{t0}}</text>\n<text x=\"260\" y=\"430\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b1}}\">{{t1}}</text>\n<text x=\"260\" y=\"520\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b2}}\">{{t2}}</text>\n<path d=\"M260 600 H380\" class=\"la ink\" style=\"stroke-width:8px\" data-a=\"draw@{{b3}}\" />\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><circle cx=\"300\" cy=\"668\" r=\"26\" class=\"ab ink\" /><path d=\"M258 736 Q262 698 300 694 Q338 698 342 736 Z\" class=\"ab ink\" /></g>\n<text x=\"370\" y=\"696\" font-size=\"40\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b5}}\">{{t3}}</text>\n<text x=\"370\" y=\"740\" font-size=\"32\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b6}}\">{{t4}}</text>\n</svg>"
} satisfies CardDef;

export default card;
