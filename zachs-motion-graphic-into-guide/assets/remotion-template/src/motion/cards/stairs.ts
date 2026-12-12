import type {CardDef} from '../types';

const card = {
  "type": "stairs",
  "name": "Stairs",
  "look": "Each step is a level of automation. Climb one at a time.",
  "section": "Ideas as drawings",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 5.15,
  "stillMs": 4640,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Levels of automation",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "By hand",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Templates",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Tools",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "AI agents",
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
      "ms": 200.0,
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
      "ms": 550.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 1050.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1350.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 1700.0,
      "fx": "k",
      "durMs": 2400.0
    },
    {
      "id": "b8",
      "ms": 4200.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Stairs of automation: by hand, templates, tools, AI agents, with a person climbing to the top\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"120\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path d=\"M140 780 H1460\" class=\"ln ink\" style=\"stroke-width:4px\" data-a=\"draw@{{b1}}\" />\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><path d=\"M215 780 V680 Q215 660 235 660 H465 Q485 660 485 680 V780 Z\" class=\"bx ink\" /><text x=\"350\" y=\"738\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"t\">{{t1}}</text></g>\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><path d=\"M515 780 V560 Q515 540 535 540 H765 Q785 540 785 560 V780 Z\" class=\"bx ink\" /><text x=\"650\" y=\"738\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"t\">{{t2}}</text></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><path d=\"M815 780 V440 Q815 420 835 420 H1065 Q1085 420 1085 440 V780 Z\" class=\"bx ink\" /><text x=\"950\" y=\"738\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"t\">{{t3}}</text></g>\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\"><path d=\"M1115 780 V320 Q1115 300 1135 300 H1365 Q1385 300 1385 320 V780 Z\" class=\"tn ink\" /><text x=\"1250\" y=\"738\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"800\" class=\"t\">{{t4}}</text></g>\n<g data-a=\"pop@{{b6}}\" data-s=\"pop\">\n  <g data-a=\"k@{{b7}}\" data-d=\"2400\" data-s=\"whoosh\" data-k=\"[{&quot;transform&quot;:&quot;translate(0px,0px)&quot;},{&quot;transform&quot;:&quot;translate(0px,0px)&quot;,&quot;offset&quot;:0.1},{&quot;transform&quot;:&quot;translate(150px,-160px)&quot;,&quot;offset&quot;:0.2},{&quot;transform&quot;:&quot;translate(300px,-120px)&quot;,&quot;offset&quot;:0.3},{&quot;transform&quot;:&quot;translate(300px,-120px)&quot;,&quot;offset&quot;:0.4},{&quot;transform&quot;:&quot;translate(450px,-280px)&quot;,&quot;offset&quot;:0.5},{&quot;transform&quot;:&quot;translate(600px,-240px)&quot;,&quot;offset&quot;:0.6},{&quot;transform&quot;:&quot;translate(600px,-240px)&quot;,&quot;offset&quot;:0.7},{&quot;transform&quot;:&quot;translate(750px,-400px)&quot;,&quot;offset&quot;:0.8},{&quot;transform&quot;:&quot;translate(900px,-360px)&quot;,&quot;offset&quot;:0.9},{&quot;transform&quot;:&quot;translate(900px,-360px)&quot;}]\">\n    <circle cx=\"350\" cy=\"572\" r=\"28\" class=\"ab ink\" /><path d=\"M312 660 Q314 604 350 600 Q386 604 388 660 Z\" class=\"ab ink\" />\n  </g>\n</g>\n<g data-a=\"pop@{{b8}}\" data-s=\"ding\"><circle cx=\"1370\" cy=\"230\" r=\"36\" class=\"ab ink\" /><path d=\"M1352 230 L1365 244 L1390 216\" class=\"lo\" /></g>\n</svg>"
} satisfies CardDef;

export default card;
