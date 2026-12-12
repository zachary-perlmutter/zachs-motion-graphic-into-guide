import type {CardDef} from '../types';

const card = {
  "type": "trigger",
  "name": "Trigger and action",
  "look": "One event starts a chain of steps.",
  "section": "How automations work",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.25,
  "stillMs": 3760,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "One event starts the chain",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Trigger",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Actions",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "New form",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Add to CRM",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Send email",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Tell team",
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
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b2",
      "ms": 1300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b3",
      "ms": 800.0,
      "fx": "ripple",
      "durMs": 600.0
    },
    {
      "id": "b4",
      "ms": 1000.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b5",
      "ms": 1700.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b6",
      "ms": 2400.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b7",
      "ms": 400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 600.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b9",
      "ms": 1300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 1500.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b11",
      "ms": 2000.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b12",
      "ms": 2200.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b13",
      "ms": 2700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b14",
      "ms": 2900.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b15",
      "ms": 3300.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Trigger and action: a new form starts a chain that adds to CRM, sends an email and tells the team\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"170\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<text x=\"260\" y=\"300\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b1}}\">{{t1}}</text>\n<text x=\"980\" y=\"300\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b2}}\">{{t2}}</text>\n<path id=\"p1-flow\" d=\"M380 440 H1220\" fill=\"none\" />\n<circle r=\"18\" cx=\"380\" cy=\"440\" class=\"ab\" data-along=\"p1-flow@1000@2000\" />\n<circle cx=\"260\" cy=\"440\" r=\"150\" class=\"la\" data-a=\"ripple@{{b3}}\" />\n<path d=\"M395 440 H485 M460 418 L487 440 L460 462\" class=\"ln ink\" data-a=\"draw@{{b4}}\" data-s=\"whoosh\" />\n<path d=\"M755 440 H845 M820 418 L847 440 L820 462\" class=\"ln ink\" data-a=\"draw@{{b5}}\" data-s=\"whoosh\" />\n<path d=\"M1115 440 H1205 M1180 418 L1207 440 L1180 462\" class=\"ln ink\" data-a=\"draw@{{b6}}\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b7}}\" data-s=\"pop\">\n  <rect x=\"140\" y=\"340\" width=\"240\" height=\"200\" rx=\"28\" class=\"ab ink\" />\n  <path d=\"M265 380 L222 445 H258 L242 500 L302 425 H266 L288 380 Z\" class=\"fo\" />\n</g>\n<text x=\"260\" y=\"610\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b8}}\">{{t3}}</text>\n<g data-a=\"pop@{{b9}}\" data-s=\"pop\">\n  <rect x=\"500\" y=\"340\" width=\"240\" height=\"200\" rx=\"28\" class=\"bx ink\" />\n  <g class=\"ink\"><ellipse cx=\"620\" cy=\"405\" rx=\"60\" ry=\"20\" class=\"ln\" /><path d=\"M560 405 V475 A60 20 0 0 0 680 475 V405\" class=\"ln\" /><path d=\"M560 440 A60 20 0 0 0 680 440\" class=\"ln\" /></g>\n</g>\n<text x=\"620\" y=\"610\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b10}}\">{{t4}}</text>\n<g data-a=\"pop@{{b11}}\" data-s=\"pop\">\n  <rect x=\"860\" y=\"340\" width=\"240\" height=\"200\" rx=\"28\" class=\"bx ink\" />\n  <g class=\"ink\"><rect x=\"905\" y=\"390\" width=\"150\" height=\"100\" rx=\"10\" class=\"ln\" /><path d=\"M908 398 L980 450 L1052 398\" class=\"ln\" /></g>\n</g>\n<text x=\"980\" y=\"610\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b12}}\">{{t5}}</text>\n<g data-a=\"pop@{{b13}}\" data-s=\"pop\">\n  <rect x=\"1220\" y=\"340\" width=\"240\" height=\"200\" rx=\"28\" class=\"bx ink\" />\n  <g class=\"ink\"><path d=\"M1300 480 L1290 510 L1325 480\" class=\"ln\" /><rect x=\"1270\" y=\"385\" width=\"140\" height=\"95\" rx=\"24\" class=\"ln\" /><circle cx=\"1310\" cy=\"432\" r=\"9\" class=\"t\" /><circle cx=\"1340\" cy=\"432\" r=\"9\" class=\"t\" /><circle cx=\"1370\" cy=\"432\" r=\"9\" class=\"t\" /></g>\n</g>\n<text x=\"1340\" y=\"610\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b14}}\">{{t6}}</text>\n<g data-a=\"pop@{{b15}}\" data-s=\"ding\"><circle cx=\"1450\" cy=\"345\" r=\"40\" class=\"ab ink\" /><path d=\"M1430 345 L1445 361 L1472 331\" class=\"lo\" /></g>\n</svg>"
} satisfies CardDef;

export default card;
