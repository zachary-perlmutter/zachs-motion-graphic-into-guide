import type {CardDef} from '../types';

const card = {
  "type": "prosCons",
  "name": "Pros vs cons",
  "look": "Two columns. Good on the left, bad on the right.",
  "section": "Video parts",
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
      "def": "Should you use AI agents?",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Pros",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Cons",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Works 24/7",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Takes setup",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Never forgets",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Needs checking",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "Costs less",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "Can make mistakes",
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
      "ms": 400.0,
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
      "ms": 1000.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b4",
      "ms": 1250.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b5",
      "ms": 1500.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b6",
      "ms": 1750.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b7",
      "ms": 2000.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b8",
      "ms": 2250.0,
      "fx": "up",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Pros and cons of AI agents in two columns\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"140\" text-anchor=\"middle\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\">\n  <rect x=\"140\" y=\"220\" width=\"640\" height=\"570\" rx=\"32\" class=\"bx ink\" />\n  <circle cx=\"220\" cy=\"305\" r=\"36\" class=\"ab ink\" /><path d=\"M220 287 V323 M202 305 H238\" class=\"lo\" />\n  <text x=\"280\" y=\"322\" font-size=\"48\" font-weight=\"800\" class=\"t\">{{t1}}</text>\n  <path d=\"M180 375 H740\" class=\"ln\" style=\"stroke-width:3px\" />\n</g>\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\">\n  <rect x=\"820\" y=\"220\" width=\"640\" height=\"570\" rx=\"32\" class=\"bx ink\" />\n  <circle cx=\"900\" cy=\"305\" r=\"36\" class=\"bx ink\" /><path d=\"M882 305 H918\" class=\"ln\" />\n  <text x=\"960\" y=\"322\" font-size=\"48\" font-weight=\"800\" class=\"t\">{{t2}}</text>\n  <path d=\"M860 375 H1420\" class=\"ln\" style=\"stroke-width:3px\" />\n</g>\n<g data-a=\"up@{{b3}}\"><circle cx=\"210\" cy=\"460\" r=\"9\" class=\"ab\" /><text x=\"240\" y=\"474\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t3}}</text></g>\n<g data-a=\"up@{{b4}}\"><circle cx=\"890\" cy=\"460\" r=\"9\" class=\"tm\" /><text x=\"920\" y=\"474\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t4}}</text></g>\n<g data-a=\"up@{{b5}}\"><circle cx=\"210\" cy=\"560\" r=\"9\" class=\"ab\" /><text x=\"240\" y=\"574\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t5}}</text></g>\n<g data-a=\"up@{{b6}}\"><circle cx=\"890\" cy=\"560\" r=\"9\" class=\"tm\" /><text x=\"920\" y=\"574\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t6}}</text></g>\n<g data-a=\"up@{{b7}}\"><circle cx=\"210\" cy=\"660\" r=\"9\" class=\"ab\" /><text x=\"240\" y=\"674\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t7}}</text></g>\n<g data-a=\"up@{{b8}}\"><circle cx=\"890\" cy=\"660\" r=\"9\" class=\"tm\" /><text x=\"920\" y=\"674\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t8}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
