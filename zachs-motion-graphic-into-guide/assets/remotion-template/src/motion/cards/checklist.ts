import type {CardDef} from '../types';

const card = {
  "type": "checklist",
  "name": "Checklist",
  "look": "Items show up, then get checked one by one.",
  "section": "Video parts",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.35,
  "stillMs": 3840,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Before you launch",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Connect your email",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Add your CRM",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Test with 5 leads",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Turn it on",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Ready to go",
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
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 350.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 450.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 500.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b5",
      "ms": 600.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 650.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b7",
      "ms": 750.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 800.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b9",
      "ms": 1300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 1400.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b11",
      "ms": 1800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b12",
      "ms": 1900.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b13",
      "ms": 2300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b14",
      "ms": 2400.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b15",
      "ms": 2800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b16",
      "ms": 2900.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b17",
      "ms": 3400.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Checklist: connect your email, add your CRM, test with 5 leads, turn it on, each gets checked\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"160\" y=\"170\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<rect x=\"200\" y=\"270\" width=\"80\" height=\"80\" rx=\"18\" class=\"bx ink\" data-a=\"pop@{{b1}}\" />\n<text x=\"330\" y=\"327\" font-size=\"48\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b2}}\">{{t1}}</text>\n<rect x=\"200\" y=\"400\" width=\"80\" height=\"80\" rx=\"18\" class=\"bx ink\" data-a=\"pop@{{b3}}\" />\n<text x=\"330\" y=\"457\" font-size=\"48\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b4}}\">{{t2}}</text>\n<rect x=\"200\" y=\"530\" width=\"80\" height=\"80\" rx=\"18\" class=\"bx ink\" data-a=\"pop@{{b5}}\" />\n<text x=\"330\" y=\"587\" font-size=\"48\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b6}}\">{{t3}}</text>\n<rect x=\"200\" y=\"660\" width=\"80\" height=\"80\" rx=\"18\" class=\"bx ink\" data-a=\"pop@{{b7}}\" />\n<text x=\"330\" y=\"717\" font-size=\"48\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b8}}\">{{t4}}</text>\n<rect x=\"200\" y=\"270\" width=\"80\" height=\"80\" rx=\"18\" class=\"ab ink\" data-a=\"pop@{{b9}}\" data-s=\"tick\" />\n<path d=\"M218 312 L234 328 L262 296\" class=\"lo\" style=\"stroke-width:8px\" data-a=\"draw@{{b10}}\" />\n<rect x=\"200\" y=\"400\" width=\"80\" height=\"80\" rx=\"18\" class=\"ab ink\" data-a=\"pop@{{b11}}\" data-s=\"tick\" />\n<path d=\"M218 442 L234 458 L262 426\" class=\"lo\" style=\"stroke-width:8px\" data-a=\"draw@{{b12}}\" />\n<rect x=\"200\" y=\"530\" width=\"80\" height=\"80\" rx=\"18\" class=\"ab ink\" data-a=\"pop@{{b13}}\" data-s=\"tick\" />\n<path d=\"M218 572 L234 588 L262 556\" class=\"lo\" style=\"stroke-width:8px\" data-a=\"draw@{{b14}}\" />\n<rect x=\"200\" y=\"660\" width=\"80\" height=\"80\" rx=\"18\" class=\"ab ink\" data-a=\"pop@{{b15}}\" data-s=\"tick\" />\n<path d=\"M218 702 L234 718 L262 686\" class=\"lo\" style=\"stroke-width:8px\" data-a=\"draw@{{b16}}\" />\n<g data-a=\"pop@{{b17}}\" data-s=\"ding\"><rect x=\"1040\" y=\"440\" width=\"380\" height=\"110\" rx=\"55\" class=\"ab ink\" /><text x=\"1230\" y=\"510\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"to\">{{t5}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
