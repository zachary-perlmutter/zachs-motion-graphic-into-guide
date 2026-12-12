import type {CardDef} from '../types';

const card = {
  "type": "numberedSteps",
  "name": "Numbered steps",
  "look": "A workflow is just steps. Each one pops in.",
  "section": "Your first picks",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.55,
  "stillMs": 3040,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "3 steps to automate anything",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "1",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Find the boring task",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "2",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Write down each step",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "3",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Let AI do it",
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
      "ms": 1300.0,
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
      "ms": 650.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b5",
      "ms": 800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 1550.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b8",
      "ms": 1700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 2200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 2350.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b11",
      "ms": 2500.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Numbered steps: find the boring task, write down each step, let AI do it\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"160\" y=\"180\" font-size=\"64\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path d=\"M220 388 V442\" class=\"ln ink\" data-a=\"draw@{{b1}}\" />\n<path d=\"M220 558 V612\" class=\"ln ink\" data-a=\"draw@{{b2}}\" />\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><circle cx=\"220\" cy=\"330\" r=\"56\" class=\"ab ink\" /><text x=\"220\" y=\"350\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"800\" class=\"to\">{{t1}}</text></g>\n<text x=\"320\" y=\"348\" font-size=\"50\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b4}}\">{{t2}}</text>\n<g class=\"ink\" data-a=\"pop@{{b5}}\"><circle cx=\"1290\" cy=\"318\" r=\"40\" class=\"ln\" /><path d=\"M1319 347 L1352 380\" class=\"ln\" /></g>\n<g data-a=\"pop@{{b6}}\" data-s=\"pop\"><circle cx=\"220\" cy=\"500\" r=\"56\" class=\"ab ink\" /><text x=\"220\" y=\"520\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"800\" class=\"to\">{{t3}}</text></g>\n<text x=\"320\" y=\"518\" font-size=\"50\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b7}}\">{{t4}}</text>\n<path d=\"M1250 475 H1345 M1250 502 H1345 M1250 529 H1310\" class=\"ln ink\" data-a=\"pop@{{b8}}\" />\n<g data-a=\"pop@{{b9}}\" data-s=\"pop\"><circle cx=\"220\" cy=\"670\" r=\"56\" class=\"ab ink\" /><text x=\"220\" y=\"690\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"800\" class=\"to\">{{t5}}</text></g>\n<text x=\"320\" y=\"688\" font-size=\"50\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b10}}\">{{t6}}</text>\n<path d=\"M1305 615 L1262 680 H1298 L1282 735 L1342 660 H1306 L1328 615 Z\" class=\"ab ink\" data-a=\"pop@{{b11}}\" data-s=\"ding\" />\n</svg>"
} satisfies CardDef;

export default card;
