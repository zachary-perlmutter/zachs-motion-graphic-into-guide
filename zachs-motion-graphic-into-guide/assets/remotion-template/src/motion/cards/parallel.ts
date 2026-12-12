import type {CardDef} from '../types';

const card = {
  "type": "parallel",
  "name": "Parallel tasks",
  "look": "One job splits into three, then they join.",
  "section": "How automations work",
  "overlay": false,
  "clearsCorner": true,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.85,
  "stillMs": 4360,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Do three things at once",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "New client",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Make invoice",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Send welcome",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Add to CRM",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "All done",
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
      "ms": 700.0,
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
      "ms": 1000.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 1150.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 1300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 2100.0,
      "fx": "k",
      "durMs": 900.0
    },
    {
      "id": "b7",
      "ms": 2100.0,
      "fx": "k",
      "durMs": 1400.0
    },
    {
      "id": "b8",
      "ms": 2100.0,
      "fx": "k",
      "durMs": 1100.0
    },
    {
      "id": "b9",
      "ms": 3500.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b10",
      "ms": 3900.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Parallel tasks: a new client splits into make invoice, send welcome and add to CRM at the same time, then all join as done\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"120\" text-anchor=\"middle\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path id=\"p1-pa\" d=\"M400 470 H480 V260 H600\" fill=\"none\" />\n<path id=\"p1-pb\" d=\"M400 470 H600\" fill=\"none\" />\n<path id=\"p1-pc\" d=\"M400 470 H480 V680 H600\" fill=\"none\" />\n<path d=\"M400 470 H480 M480 260 V680 M480 260 H590 M480 470 H590 M480 680 H590\" class=\"ln ink\" data-a=\"draw@{{b1}}\" data-s=\"whoosh\" />\n<circle r=\"16\" cx=\"400\" cy=\"470\" class=\"ab\" data-along=\"p1-pa@1500@600\" />\n<circle r=\"16\" cx=\"400\" cy=\"470\" class=\"ab\" data-along=\"p1-pb@1500@600\" />\n<circle r=\"16\" cx=\"400\" cy=\"470\" class=\"ab\" data-along=\"p1-pc@1500@600\" />\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><rect x=\"100\" y=\"400\" width=\"300\" height=\"140\" rx=\"28\" class=\"bx ink\" /><text x=\"250\" y=\"483\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" class=\"t\">{{t1}}</text></g>\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><rect x=\"600\" y=\"190\" width=\"360\" height=\"140\" rx=\"28\" class=\"bx ink\" /><text x=\"780\" y=\"252\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" class=\"t\">{{t2}}</text><rect x=\"640\" y=\"282\" width=\"280\" height=\"16\" rx=\"8\" class=\"tr\" /></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><rect x=\"600\" y=\"400\" width=\"360\" height=\"140\" rx=\"28\" class=\"bx ink\" /><text x=\"780\" y=\"462\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" class=\"t\">{{t3}}</text><rect x=\"640\" y=\"492\" width=\"280\" height=\"16\" rx=\"8\" class=\"tr\" /></g>\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\"><rect x=\"600\" y=\"610\" width=\"360\" height=\"140\" rx=\"28\" class=\"bx ink\" /><text x=\"780\" y=\"672\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" class=\"t\">{{t4}}</text><rect x=\"640\" y=\"702\" width=\"280\" height=\"16\" rx=\"8\" class=\"tr\" /></g>\n<rect x=\"640\" y=\"282\" width=\"280\" height=\"16\" rx=\"8\" class=\"ab wl\" style=\"stroke:none\" data-a=\"k@{{b6}}\" data-d=\"900\" data-k=\"[{&quot;transform&quot;:&quot;scaleX(0)&quot;},{&quot;transform&quot;:&quot;scaleX(1)&quot;}]\" />\n<rect x=\"640\" y=\"492\" width=\"280\" height=\"16\" rx=\"8\" class=\"ab wl\" style=\"stroke:none\" data-a=\"k@{{b7}}\" data-d=\"1400\" data-k=\"[{&quot;transform&quot;:&quot;scaleX(0)&quot;},{&quot;transform&quot;:&quot;scaleX(1)&quot;}]\" />\n<rect x=\"640\" y=\"702\" width=\"280\" height=\"16\" rx=\"8\" class=\"ab wl\" style=\"stroke:none\" data-a=\"k@{{b8}}\" data-d=\"1100\" data-k=\"[{&quot;transform&quot;:&quot;scaleX(0)&quot;},{&quot;transform&quot;:&quot;scaleX(1)&quot;}]\" />\n<path d=\"M960 260 H1040 M960 470 H1040 M960 680 H1040 M1040 260 V680 M1040 470 H1145 M1120 448 L1147 470 L1120 492\" class=\"ln ink\" data-a=\"draw@{{b9}}\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b10}}\" data-s=\"ding\"><rect x=\"1160\" y=\"400\" width=\"300\" height=\"140\" rx=\"28\" class=\"ab ink\" /><text x=\"1310\" y=\"485\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"to\">{{t5}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
