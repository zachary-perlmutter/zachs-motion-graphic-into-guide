import type {CardDef} from '../types';

const card = {
  "type": "humanLoop",
  "name": "Human in the loop",
  "look": "AI writes it. You say yes. Then it goes out.",
  "section": "How automations work",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.85,
  "stillMs": 4360,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "AI drafts. You approve.",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "AI",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "AI drafts",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Approve",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Approved",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "You approve",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "It sends",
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
      "ms": 700.0,
      "fx": "draw",
      "durMs": 300.0
    },
    {
      "id": "b3",
      "ms": 950.0,
      "fx": "draw",
      "durMs": 300.0
    },
    {
      "id": "b4",
      "ms": 1200.0,
      "fx": "draw",
      "durMs": 300.0
    },
    {
      "id": "b5",
      "ms": 1450.0,
      "fx": "draw",
      "durMs": 300.0
    },
    {
      "id": "b6",
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 1600.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b8",
      "ms": 1800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 1950.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 2900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b11",
      "ms": 2000.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b12",
      "ms": 2800.0,
      "fx": "ripple",
      "durMs": 600.0
    },
    {
      "id": "b13",
      "ms": 2000.0,
      "fx": "k",
      "durMs": 800.0
    },
    {
      "id": "b14",
      "ms": 3200.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b15",
      "ms": 3500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b16",
      "ms": 3600.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b17",
      "ms": 3900.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Human in the loop: AI drafts an email, you approve it, then it sends\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"150\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><rect x=\"170\" y=\"260\" width=\"320\" height=\"380\" rx=\"28\" class=\"bx ink\" /><rect x=\"210\" y=\"300\" width=\"120\" height=\"56\" rx=\"28\" class=\"ab ink\" /><text x=\"270\" y=\"339\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" class=\"to\">{{t1}}</text></g>\n<path d=\"M210 410 H450\" class=\"ln ink\" data-a=\"draw@{{b2}}\" data-d=\"300\" />\n<path d=\"M210 460 H430\" class=\"ln ink\" data-a=\"draw@{{b3}}\" data-d=\"300\" />\n<path d=\"M210 510 H450\" class=\"ln ink\" data-a=\"draw@{{b4}}\" data-d=\"300\" />\n<path d=\"M210 560 H360\" class=\"ln ink\" data-a=\"draw@{{b5}}\" data-d=\"300\" />\n<text x=\"330\" y=\"710\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b6}}\">{{t2}}</text>\n<path d=\"M520 450 H640 M615 428 L642 450 L615 472\" class=\"ln ink\" data-a=\"draw@{{b7}}\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b8}}\" data-s=\"pop\"><circle cx=\"800\" cy=\"340\" r=\"62\" class=\"ab ink\" /><path d=\"M700 500 Q705 410 800 402 Q895 410 900 500 Z\" class=\"ab ink\" /></g>\n<g data-a=\"pop@{{b9}}\" data-s=\"pop\"><rect x=\"670\" y=\"540\" width=\"260\" height=\"80\" rx=\"40\" class=\"bx ink\" /><text x=\"800\" y=\"592\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" class=\"t\">{{t3}}</text></g>\n<g data-a=\"pop@{{b10}}\"><rect x=\"670\" y=\"540\" width=\"260\" height=\"80\" rx=\"40\" class=\"ab ink\" /><text x=\"800\" y=\"592\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"800\" class=\"to\">{{t4}}</text></g>\n<text x=\"800\" y=\"710\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b11}}\">{{t5}}</text>\n<circle cx=\"800\" cy=\"580\" r=\"60\" fill=\"none\" stroke=\"#0b0b0b\" stroke-width=\"6\" data-a=\"ripple@{{b12}}\" data-s=\"click\" />\n<path d=\"M0 0 L0 44 L12 33 L20 52 L28 48 L20 30 L36 30 Z\" fill=\"#0b0b0b\" stroke=\"#fff\" stroke-width=\"3\" stroke-linejoin=\"round\" data-a=\"k@{{b13}}\" data-d=\"800\" data-k=\"[{&quot;transform&quot;:&quot;translate(1000px,780px)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.15},{&quot;transform&quot;:&quot;translate(900px,590px)&quot;,&quot;opacity&quot;:1}]\" />\n<path d=\"M960 450 H1080 M1055 428 L1082 450 L1055 472\" class=\"ln ink\" data-a=\"draw@{{b14}}\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b15}}\" data-s=\"pop\"><rect x=\"1110\" y=\"260\" width=\"320\" height=\"380\" rx=\"28\" class=\"bx ink\" /><g class=\"ink\"><rect x=\"1170\" y=\"380\" width=\"200\" height=\"140\" rx=\"14\" class=\"ln\" /><path d=\"M1174 388 L1270 455 L1366 388\" class=\"ln\" /></g></g>\n<text x=\"1270\" y=\"710\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b16}}\">{{t6}}</text>\n<g data-a=\"pop@{{b17}}\" data-s=\"ding\"><circle cx=\"1420\" cy=\"270\" r=\"40\" class=\"ab ink\" /><path d=\"M1400 270 L1415 286 L1442 256\" class=\"lo\" /></g>\n</svg>"
} satisfies CardDef;

export default card;
