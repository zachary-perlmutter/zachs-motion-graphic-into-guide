import type {CardDef} from '../types';

const card = {
  "type": "dragDrop",
  "name": "Drag and drop",
  "look": "Grab a block, drop it in the flow. Done.",
  "section": "Screens and AI tools",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.05,
  "stillMs": 3560,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Build a workflow",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Blocks",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "AI write",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Send email",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Wait 1 day",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "New lead",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Drop here",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "Add to CRM",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "AI write",
      "role": "text"
    },
    {
      "id": "t9",
      "def": "AI write",
      "role": "text"
    },
    {
      "id": "t10",
      "def": "Workflow ready",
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
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 320.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 440.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 600.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b6",
      "ms": 450.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 2400.0,
      "fx": "k",
      "durMs": 200.0
    },
    {
      "id": "b8",
      "ms": 550.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 2450.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 2700.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b11",
      "ms": 1250.0,
      "fx": "ripple",
      "durMs": 600.0
    },
    {
      "id": "b12",
      "ms": 1300.0,
      "fx": "k",
      "durMs": 1400.0
    },
    {
      "id": "b13",
      "ms": 1300.0,
      "fx": "k",
      "durMs": 1400.0
    },
    {
      "id": "b14",
      "ms": 400.0,
      "fx": "k",
      "durMs": 850.0
    },
    {
      "id": "b15",
      "ms": 3100.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Workflow builder: the cursor drags an AI write block into the empty slot between New lead and Add to CRM\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"120\" y=\"130\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<rect x=\"120\" y=\"190\" width=\"1360\" height=\"640\" rx=\"28\" class=\"bx ink\" />\n<rect x=\"150\" y=\"220\" width=\"330\" height=\"580\" rx=\"22\" class=\"tr\" />\n<text x=\"180\" y=\"280\" font-size=\"32\" font-weight=\"800\" class=\"t\">{{t1}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><rect x=\"180\" y=\"310\" width=\"270\" height=\"80\" rx=\"18\" class=\"ab ink\" /><text x=\"315\" y=\"361\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" class=\"to\">{{t2}}</text></g>\n<g data-a=\"pop@{{b2}}\"><rect x=\"180\" y=\"420\" width=\"270\" height=\"80\" rx=\"18\" class=\"bx ink\" /><text x=\"315\" y=\"471\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" class=\"t\">{{t3}}</text></g>\n<g data-a=\"pop@{{b3}}\"><rect x=\"180\" y=\"530\" width=\"270\" height=\"80\" rx=\"18\" class=\"bx ink\" /><text x=\"315\" y=\"581\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" class=\"t\">{{t4}}</text></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><rect x=\"540\" y=\"405\" width=\"250\" height=\"110\" rx=\"22\" class=\"bx ink\" /><text x=\"665\" y=\"471\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" class=\"t\">{{t5}}</text></g>\n<path d=\"M800 460 H850 M830 442 L852 460 L830 478\" class=\"ln ink\" data-a=\"draw@{{b5}}\" />\n<g data-a=\"fade@{{b6}}\"><rect x=\"860\" y=\"405\" width=\"250\" height=\"110\" rx=\"22\" fill=\"none\" stroke=\"#cfcfd3\" stroke-width=\"4\" stroke-dasharray=\"14 12\" /></g>\n<text x=\"985\" y=\"470\" text-anchor=\"middle\" font-size=\"28\" fill=\"#8a9099\" data-a=\"k@{{b7}}\" data-d=\"200\" data-k=\"[{&quot;opacity&quot;:1},{&quot;opacity&quot;:0}]\">{{t6}}</text>\n<g data-a=\"pop@{{b8}}\" data-s=\"pop\"><rect x=\"1180\" y=\"405\" width=\"270\" height=\"110\" rx=\"22\" class=\"bx ink\" /><text x=\"1315\" y=\"470\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" class=\"t\">{{t7}}</text></g>\n<g data-a=\"pop@{{b9}}\" data-s=\"pop\"><rect x=\"860\" y=\"405\" width=\"250\" height=\"110\" rx=\"22\" class=\"ab ink\" /><text x=\"985\" y=\"471\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" class=\"to\">{{t8}}</text></g>\n<path d=\"M1120 460 H1170 M1150 442 L1172 460 L1150 478\" class=\"ln ink\" data-a=\"draw@{{b10}}\" data-s=\"whoosh\" />\n<circle cx=\"330\" cy=\"350\" r=\"40\" fill=\"none\" stroke=\"#0b0b0b\" stroke-width=\"6\" data-a=\"ripple@{{b11}}\" data-s=\"click\" />\n<g data-a=\"k@{{b12}}\" data-d=\"1400\" data-k=\"[{&quot;transform&quot;:&quot;translate(0px,0px)&quot;},{&quot;transform&quot;:&quot;translate(670px,110px)&quot;,&quot;offset&quot;:0.85},{&quot;transform&quot;:&quot;translate(670px,110px)&quot;}]\">\n  <g data-a=\"k@{{b13}}\" data-d=\"1400\" data-k=\"[{&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.01},{&quot;opacity&quot;:1,&quot;offset&quot;:0.85},{&quot;opacity&quot;:0}]\"><rect x=\"180\" y=\"310\" width=\"270\" height=\"80\" rx=\"18\" class=\"ab ink\" /><text x=\"315\" y=\"361\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" class=\"to\">{{t9}}</text></g>\n  <path d=\"M0 0 L0 44 L12 33 L20 52 L28 48 L20 30 L36 30 Z\" fill=\"#0b0b0b\" stroke=\"#fff\" stroke-width=\"3\" stroke-linejoin=\"round\" data-a=\"k@{{b14}}\" data-d=\"850\" data-k=\"[{&quot;transform&quot;:&quot;translate(760px,760px)&quot;},{&quot;transform&quot;:&quot;translate(330px,350px)&quot;}]\" />\n</g>\n<g data-a=\"pop@{{b15}}\" data-s=\"ding\"><rect x=\"795\" y=\"640\" width=\"400\" height=\"90\" rx=\"45\" class=\"ab ink\" /><text x=\"995\" y=\"698\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"800\" class=\"to\">{{t10}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
