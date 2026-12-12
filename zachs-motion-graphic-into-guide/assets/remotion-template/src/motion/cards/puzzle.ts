import type {CardDef} from '../types';

const card = {
  "type": "puzzle",
  "name": "Puzzle pieces",
  "look": "Each tool is a piece. They snap into one system.",
  "section": "Ideas as drawings",
  "overlay": false,
  "clearsCorner": true,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.5,
  "stillMs": 4000,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Tools that fit together",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Email",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "CRM",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Calendar",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "AI",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "One system",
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
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 900.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 1400.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b4",
      "ms": 1900.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b5",
      "ms": 2800.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b6",
      "ms": 3300.0,
      "fx": "up",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Puzzle pieces for email, CRM, calendar and AI snap together into one system\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"130\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"k@{{b1}}\" data-d=\"700\" data-s=\"click\" data-k=\"[{&quot;transform&quot;:&quot;translate(-300px,-40px)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.3},{&quot;transform&quot;:&quot;translate(0px,0px)&quot;,&quot;opacity&quot;:1}]\">\n  <path d=\"M540 230 H800 V328 A36 36 0 1 1 800 392 V490 H702 A36 36 0 1 1 638 490 H540 Z\" class=\"bx ink\" />\n  <text x=\"670\" y=\"373\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" class=\"t\">{{t1}}</text>\n</g>\n<g data-a=\"k@{{b2}}\" data-d=\"700\" data-s=\"click\" data-k=\"[{&quot;transform&quot;:&quot;translate(300px,-40px)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.3},{&quot;transform&quot;:&quot;translate(0px,0px)&quot;,&quot;opacity&quot;:1}]\">\n  <path d=\"M800 230 H1060 V490 H962 A36 36 0 1 1 898 490 H800 V392 A36 36 0 1 0 800 328 Z\" class=\"bx ink\" />\n  <text x=\"935\" y=\"373\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" class=\"t\">{{t2}}</text>\n</g>\n<g data-a=\"k@{{b3}}\" data-d=\"700\" data-s=\"click\" data-k=\"[{&quot;transform&quot;:&quot;translate(-300px,40px)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.3},{&quot;transform&quot;:&quot;translate(0px,0px)&quot;,&quot;opacity&quot;:1}]\">\n  <path d=\"M540 490 H638 A36 36 0 1 0 702 490 H800 V588 A36 36 0 1 1 800 652 V750 H540 Z\" class=\"bx ink\" />\n  <text x=\"670\" y=\"645\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" class=\"t\">{{t3}}</text>\n</g>\n<g data-a=\"k@{{b4}}\" data-d=\"700\" data-s=\"click\" data-k=\"[{&quot;transform&quot;:&quot;translate(300px,40px)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.3},{&quot;transform&quot;:&quot;translate(0px,0px)&quot;,&quot;opacity&quot;:1}]\">\n  <path d=\"M800 490 H898 A36 36 0 1 0 962 490 H1060 V750 H800 V652 A36 36 0 1 0 800 588 Z\" class=\"ab ink\" />\n  <text x=\"935\" y=\"645\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"800\" class=\"to\">{{t4}}</text>\n</g>\n<rect x=\"520\" y=\"210\" width=\"560\" height=\"560\" rx=\"28\" class=\"la ink\" style=\"stroke-width:6px\" data-a=\"draw@{{b5}}\" data-s=\"whoosh\" />\n<text x=\"800\" y=\"840\" text-anchor=\"middle\" font-size=\"48\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b6}}\" data-s=\"ding\">{{t5}}</text>\n</svg>"
} satisfies CardDef;

export default card;
