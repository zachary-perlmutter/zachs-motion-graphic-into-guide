import type {CardDef} from '../types';

const card = {
  "type": "mythFact",
  "name": "Myth vs fact",
  "look": "The myth gets crossed out. The fact pops in below.",
  "section": "Video parts",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.65,
  "stillMs": 3160,
  "titleIndex": 1,
  "texts": [
    {
      "id": "t0",
      "def": "MYTH",
      "role": "text"
    },
    {
      "id": "t1",
      "def": "AI will replace you",
      "role": "title"
    },
    {
      "id": "t2",
      "def": "FACT",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "AI does the boring parts",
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
      "ms": 1200.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 1600.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 2200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 2700.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Myth: AI will replace you, crossed out. Fact: AI does the boring parts\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<g data-a=\"pop@{{b0}}\" data-s=\"pop\">\n  <rect x=\"200\" y=\"170\" width=\"1200\" height=\"230\" rx=\"32\" class=\"bx ink\" />\n  <text x=\"260\" y=\"240\" font-size=\"34\" font-weight=\"800\" class=\"tm\">{{t0}}</text>\n  <text id=\"p5-myth\" x=\"260\" y=\"340\" font-size=\"60\" font-weight=\"800\" class=\"t\">{{t1}}</text>\n</g>\n<path d=\"M245 320 H845\" data-strike=\"p5-myth\" class=\"ln ink\" style=\"stroke-width:8px\" data-a=\"draw@{{b1}}\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><circle cx=\"1290\" cy=\"285\" r=\"50\" class=\"bx ink\" /><path d=\"M1270 265 L1310 305 M1310 265 L1270 305\" class=\"ln\" /></g>\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\">\n  <rect x=\"200\" y=\"470\" width=\"1200\" height=\"260\" rx=\"32\" class=\"ab ink\" />\n  <text x=\"260\" y=\"545\" font-size=\"34\" font-weight=\"800\" class=\"to\">{{t2}}</text>\n  <text x=\"260\" y=\"645\" font-size=\"60\" font-weight=\"800\" class=\"to\">{{t3}}</text>\n</g>\n<g data-a=\"pop@{{b4}}\" data-s=\"ding\"><circle cx=\"1290\" cy=\"600\" r=\"50\" class=\"fo\" /><path d=\"M1268 600 L1284 617 L1314 584\" class=\"la\" /></g>\n</svg>"
} satisfies CardDef;

export default card;
