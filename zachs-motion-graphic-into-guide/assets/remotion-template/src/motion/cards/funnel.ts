import type {CardDef} from '../types';

const card = {
  "type": "funnel",
  "name": "Funnel",
  "look": "Many go in the top. Few come out the bottom.",
  "section": "Your first picks",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.7,
  "stillMs": 3200,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "How a sales funnel works",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "100",
      "role": "text"
    },
    {
      "id": "t2",
      "def": " leads",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "20",
      "role": "text"
    },
    {
      "id": "t4",
      "def": " calls",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "5",
      "role": "text"
    },
    {
      "id": "t6",
      "def": " clients",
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
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 380.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 560.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b4",
      "ms": 900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 1050.0,
      "fx": "up",
      "durMs": 700.0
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
      "ms": 1900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 2050.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b10",
      "ms": 2500.0,
      "fx": "draw",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Sales funnel: 100 leads, 20 calls, 5 clients\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"140\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<circle cx=\"450\" cy=\"245\" r=\"18\" class=\"ab\" data-a=\"k@{{b1}}\" data-d=\"700\" data-k=\"[{&quot;transform&quot;:&quot;translateY(-120px)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.3},{&quot;transform&quot;:&quot;translateY(30px)&quot;,&quot;opacity&quot;:0}]\" />\n<circle cx=\"560\" cy=\"245\" r=\"18\" class=\"ab\" data-a=\"k@{{b2}}\" data-d=\"700\" data-k=\"[{&quot;transform&quot;:&quot;translateY(-120px)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.3},{&quot;transform&quot;:&quot;translateY(30px)&quot;,&quot;opacity&quot;:0}]\" />\n<circle cx=\"670\" cy=\"245\" r=\"18\" class=\"ab\" data-a=\"k@{{b3}}\" data-d=\"700\" data-k=\"[{&quot;transform&quot;:&quot;translateY(-120px)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.3},{&quot;transform&quot;:&quot;translateY(30px)&quot;,&quot;opacity&quot;:0}]\" />\n<path d=\"M210 260 H910 L830 400 H290 Z\" class=\"bx ink\" data-a=\"pop@{{b4}}\" data-s=\"pop\" />\n<text x=\"1000\" y=\"345\" font-size=\"48\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b5}}\"><tspan font-weight=\"800\">{{t1}}</tspan>{{t2}}</text>\n<path d=\"M300 420 H820 L740 560 H380 Z\" class=\"tn ink\" data-a=\"pop@{{b6}}\" data-s=\"pop\" />\n<text x=\"1000\" y=\"505\" font-size=\"48\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b7}}\"><tspan font-weight=\"800\">{{t3}}</tspan>{{t4}}</text>\n<path d=\"M390 580 H730 L650 720 H470 Z\" class=\"ab ink\" data-a=\"pop@{{b8}}\" data-s=\"ding\" />\n<text x=\"1000\" y=\"665\" font-size=\"48\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b9}}\"><tspan font-weight=\"800\">{{t5}}</tspan>{{t6}}</text>\n<path d=\"M560 740 V810 M535 785 L560 812 L585 785\" class=\"ln ink\" data-a=\"draw@{{b10}}\" />\n</svg>"
} satisfies CardDef;

export default card;
