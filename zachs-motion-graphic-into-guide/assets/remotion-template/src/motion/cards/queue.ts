import type {CardDef} from '../types';

const card = {
  "type": "queue",
  "name": "Queue",
  "look": "Jobs line up and get done one at a time.",
  "section": "How automations work",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 5.35,
  "stillMs": 1440,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Jobs wait in line",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Waiting",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "done",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 5.0,
      "from": 0.0,
      "atMs": 1300.0,
      "durMs": 3000.0
    }
  ],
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
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b2",
      "ms": 1000.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 1300.0,
      "fx": "k",
      "durMs": 3000.0
    },
    {
      "id": "b4",
      "ms": 850.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 1300.0,
      "fx": "k",
      "durMs": 3000.0
    },
    {
      "id": "b6",
      "ms": 700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 1300.0,
      "fx": "k",
      "durMs": 3000.0
    },
    {
      "id": "b8",
      "ms": 550.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 1300.0,
      "fx": "k",
      "durMs": 3000.0
    },
    {
      "id": "b10",
      "ms": 400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b11",
      "ms": 1300.0,
      "fx": "k",
      "durMs": 3000.0
    },
    {
      "id": "b12",
      "ms": 1100.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b13",
      "ms": 200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b14",
      "ms": 1200.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b15",
      "ms": 1200.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b16",
      "ms": 4400.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Queue: five emails wait in line and the AI handles them one by one\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"170\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<rect x=\"140\" y=\"540\" width=\"1040\" height=\"14\" rx=\"7\" class=\"tr\" data-a=\"fade@{{b1}}\" />\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><g data-a=\"k@{{b3}}\" data-d=\"3000\" data-k=\"[{&quot;transform&quot;:&quot;translateX(0px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0},{&quot;transform&quot;:&quot;translateX(180px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.12},{&quot;transform&quot;:&quot;translateX(180px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.2},{&quot;transform&quot;:&quot;translateX(360px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.32},{&quot;transform&quot;:&quot;translateX(360px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.4},{&quot;transform&quot;:&quot;translateX(540px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.52},{&quot;transform&quot;:&quot;translateX(540px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.6},{&quot;transform&quot;:&quot;translateX(720px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.72},{&quot;transform&quot;:&quot;translateX(720px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.8},{&quot;transform&quot;:&quot;translateX(1065px)&quot;,&quot;opacity&quot;:0,&quot;offset&quot;:0.92},{&quot;transform&quot;:&quot;translateX(1065px)&quot;,&quot;opacity&quot;:0,&quot;offset&quot;:1}]\">\n  <rect x=\"160\" y=\"400\" width=\"150\" height=\"120\" rx=\"20\" class=\"bx ink\" /><g class=\"ink\"><rect x=\"190\" y=\"430\" width=\"90\" height=\"60\" rx=\"8\" class=\"ln\" /><path d=\"M192 436 L235 466 L278 436\" class=\"ln\" /></g>\n</g></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><g data-a=\"k@{{b5}}\" data-d=\"3000\" data-k=\"[{&quot;transform&quot;:&quot;translateX(0px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0},{&quot;transform&quot;:&quot;translateX(180px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.12},{&quot;transform&quot;:&quot;translateX(180px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.2},{&quot;transform&quot;:&quot;translateX(360px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.32},{&quot;transform&quot;:&quot;translateX(360px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.4},{&quot;transform&quot;:&quot;translateX(540px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.52},{&quot;transform&quot;:&quot;translateX(540px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.6},{&quot;transform&quot;:&quot;translateX(885px)&quot;,&quot;opacity&quot;:0,&quot;offset&quot;:0.72},{&quot;transform&quot;:&quot;translateX(885px)&quot;,&quot;opacity&quot;:0,&quot;offset&quot;:1}]\">\n  <rect x=\"340\" y=\"400\" width=\"150\" height=\"120\" rx=\"20\" class=\"bx ink\" /><g class=\"ink\"><rect x=\"370\" y=\"430\" width=\"90\" height=\"60\" rx=\"8\" class=\"ln\" /><path d=\"M372 436 L415 466 L458 436\" class=\"ln\" /></g>\n</g></g>\n<g data-a=\"pop@{{b6}}\" data-s=\"pop\"><g data-a=\"k@{{b7}}\" data-d=\"3000\" data-k=\"[{&quot;transform&quot;:&quot;translateX(0px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0},{&quot;transform&quot;:&quot;translateX(180px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.12},{&quot;transform&quot;:&quot;translateX(180px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.2},{&quot;transform&quot;:&quot;translateX(360px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.32},{&quot;transform&quot;:&quot;translateX(360px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.4},{&quot;transform&quot;:&quot;translateX(705px)&quot;,&quot;opacity&quot;:0,&quot;offset&quot;:0.52},{&quot;transform&quot;:&quot;translateX(705px)&quot;,&quot;opacity&quot;:0,&quot;offset&quot;:1}]\">\n  <rect x=\"520\" y=\"400\" width=\"150\" height=\"120\" rx=\"20\" class=\"bx ink\" /><g class=\"ink\"><rect x=\"550\" y=\"430\" width=\"90\" height=\"60\" rx=\"8\" class=\"ln\" /><path d=\"M552 436 L595 466 L638 436\" class=\"ln\" /></g>\n</g></g>\n<g data-a=\"pop@{{b8}}\" data-s=\"pop\"><g data-a=\"k@{{b9}}\" data-d=\"3000\" data-k=\"[{&quot;transform&quot;:&quot;translateX(0px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0},{&quot;transform&quot;:&quot;translateX(180px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.12},{&quot;transform&quot;:&quot;translateX(180px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.2},{&quot;transform&quot;:&quot;translateX(525px)&quot;,&quot;opacity&quot;:0,&quot;offset&quot;:0.32},{&quot;transform&quot;:&quot;translateX(525px)&quot;,&quot;opacity&quot;:0,&quot;offset&quot;:1}]\">\n  <rect x=\"700\" y=\"400\" width=\"150\" height=\"120\" rx=\"20\" class=\"bx ink\" /><g class=\"ink\"><rect x=\"730\" y=\"430\" width=\"90\" height=\"60\" rx=\"8\" class=\"ln\" /><path d=\"M732 436 L775 466 L818 436\" class=\"ln\" /></g>\n</g></g>\n<g data-a=\"pop@{{b10}}\" data-s=\"pop\"><g data-a=\"k@{{b11}}\" data-d=\"3000\" data-k=\"[{&quot;transform&quot;:&quot;translateX(0px)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0},{&quot;transform&quot;:&quot;translateX(345px)&quot;,&quot;opacity&quot;:0,&quot;offset&quot;:0.12},{&quot;transform&quot;:&quot;translateX(345px)&quot;,&quot;opacity&quot;:0,&quot;offset&quot;:1}]\">\n  <rect x=\"880\" y=\"400\" width=\"150\" height=\"120\" rx=\"20\" class=\"bx ink\" /><g class=\"ink\"><rect x=\"910\" y=\"430\" width=\"90\" height=\"60\" rx=\"8\" class=\"ln\" /><path d=\"M912 436 L955 466 L998 436\" class=\"ln\" /></g>\n</g></g>\n<text x=\"520\" y=\"630\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b12}}\">{{t1}}</text>\n<g data-a=\"pop@{{b13}}\" data-s=\"pop\">\n  <rect x=\"1150\" y=\"340\" width=\"300\" height=\"240\" rx=\"32\" class=\"ab ink\" />\n  <g class=\"ink\"><rect x=\"1225\" y=\"420\" width=\"150\" height=\"115\" rx=\"26\" class=\"lo\" /><circle cx=\"1272\" cy=\"470\" r=\"13\" class=\"fo\" /><circle cx=\"1328\" cy=\"470\" r=\"13\" class=\"fo\" /><path d=\"M1276 505 Q1300 520 1324 505\" class=\"lo\" /><path d=\"M1300 420 V394\" class=\"lo\" /><circle cx=\"1300\" cy=\"384\" r=\"10\" class=\"fo\" /></g>\n</g>\n<text x=\"1300\" y=\"700\" text-anchor=\"middle\" font-size=\"72\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b14}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<text x=\"1300\" y=\"752\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b15}}\">{{t2}}</text>\n<g data-a=\"pop@{{b16}}\" data-s=\"ding\"><circle cx=\"1440\" cy=\"345\" r=\"40\" class=\"bx ink\" /><path d=\"M1420 345 L1435 361 L1462 331\" class=\"ln\" /></g>\n</svg>"
} satisfies CardDef;

export default card;
