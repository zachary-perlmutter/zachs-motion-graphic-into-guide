import type {CardDef} from '../types';

const card = {
  "type": "flow",
  "name": "Flow diagram",
  "look": "Shows how an automation moves, one step at a time.",
  "section": "Your first picks",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 5.65,
  "stillMs": 5160,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "How the automation works",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Email comes in",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "AI reads it",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "CRM updates",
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
      "ms": 1100.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 2100.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 700.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b5",
      "ms": 1500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1700.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 2500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 2700.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b9",
      "ms": 4700.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Flow diagram: email comes in, AI reads it, CRM updates\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"170\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path id=\"f1\" d=\"M300 470 H1300\" fill=\"none\" />\n<circle r=\"18\" cx=\"300\" cy=\"470\" class=\"ab\" data-along=\"f1@3100@1500\" />\n<path d=\"M475 470 H625 M598 444 L628 470 L598 496\" class=\"ln ink\" data-a=\"draw@{{b1}}\" data-s=\"whoosh\" />\n<path d=\"M975 470 H1125 M1098 444 L1128 470 L1098 496\" class=\"ln ink\" data-a=\"draw@{{b2}}\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\">\n  <rect x=\"150\" y=\"350\" width=\"300\" height=\"240\" rx=\"32\" class=\"bx ink\" />\n  <g class=\"ink\"><rect x=\"225\" y=\"420\" width=\"150\" height=\"100\" rx=\"10\" class=\"ln\" /><path d=\"M228 428 L300 480 L372 428\" class=\"ln\" /></g>\n</g>\n<text x=\"300\" y=\"665\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b4}}\">{{t1}}</text>\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\">\n  <rect x=\"650\" y=\"350\" width=\"300\" height=\"240\" rx=\"32\" class=\"ab ink\" />\n  <g class=\"ink\"><rect x=\"725\" y=\"420\" width=\"150\" height=\"115\" rx=\"26\" class=\"lo\" /><circle cx=\"772\" cy=\"470\" r=\"13\" class=\"fo\" /><circle cx=\"828\" cy=\"470\" r=\"13\" class=\"fo\" /><path d=\"M776 505 Q800 520 824 505\" class=\"lo\" /><path d=\"M800 420 V394\" class=\"lo\" /><circle cx=\"800\" cy=\"384\" r=\"10\" class=\"fo\" /></g>\n</g>\n<text x=\"800\" y=\"665\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b6}}\">{{t2}}</text>\n<g data-a=\"pop@{{b7}}\" data-s=\"pop\">\n  <rect x=\"1150\" y=\"350\" width=\"300\" height=\"240\" rx=\"32\" class=\"bx ink\" />\n  <g class=\"ink\"><ellipse cx=\"1300\" cy=\"425\" rx=\"75\" ry=\"24\" class=\"ln\" /><path d=\"M1225 425 V515 A75 24 0 0 0 1375 515 V425\" class=\"ln\" /><path d=\"M1225 470 A75 24 0 0 0 1375 470\" class=\"ln\" /></g>\n</g>\n<text x=\"1300\" y=\"665\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b8}}\">{{t3}}</text>\n<g data-a=\"pop@{{b9}}\" data-s=\"ding\"><circle cx=\"1430\" cy=\"350\" r=\"44\" class=\"ab ink\" /><path d=\"M1408 350 L1424 367 L1454 334\" class=\"lo\" /></g>\n</svg>"
} satisfies CardDef;

export default card;
