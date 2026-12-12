import type {CardDef} from '../types';

const card = {
  "type": "rocket",
  "name": "Rocket",
  "look": "The rocket lifts off as the number climbs.",
  "section": "Ideas as drawings",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.6,
  "stillMs": 3400.0,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Growth takes off",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "leads a month",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 320.0,
      "from": 40.0,
      "atMs": 1800.0,
      "durMs": 1600.0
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
      "ms": 200.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 1700.0,
      "fx": "k",
      "durMs": 1200.0
    },
    {
      "id": "b3",
      "ms": 1750.0,
      "fx": "k",
      "durMs": 1200.0
    },
    {
      "id": "b4",
      "ms": 1800.0,
      "fx": "k",
      "durMs": 1200.0
    },
    {
      "id": "b5",
      "ms": 1700.0,
      "fx": "k",
      "durMs": 1600.0
    },
    {
      "id": "b6",
      "ms": 1400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b9",
      "ms": 600.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b10",
      "ms": 3400.0,
      "fx": "draw",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Rocket launches while leads a month count up from 40 to 320\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"120\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path d=\"M300 800 H900\" class=\"ln ink\" style=\"stroke-width:4px\" data-a=\"draw@{{b1}}\" />\n<circle cx=\"520\" cy=\"780\" r=\"40\" class=\"tr\" data-a=\"k@{{b2}}\" data-d=\"1200\" data-k=\"[{&quot;transform&quot;:&quot;scale(.3)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.3},{&quot;transform&quot;:&quot;scale(1.4)&quot;,&quot;opacity&quot;:0}]\" />\n<circle cx=\"600\" cy=\"790\" r=\"50\" class=\"tr\" data-a=\"k@{{b3}}\" data-d=\"1200\" data-k=\"[{&quot;transform&quot;:&quot;scale(.3)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.3},{&quot;transform&quot;:&quot;scale(1.4)&quot;,&quot;opacity&quot;:0}]\" />\n<circle cx=\"680\" cy=\"780\" r=\"40\" class=\"tr\" data-a=\"k@{{b4}}\" data-d=\"1200\" data-k=\"[{&quot;transform&quot;:&quot;scale(.3)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.3},{&quot;transform&quot;:&quot;scale(1.4)&quot;,&quot;opacity&quot;:0}]\" />\n<g data-a=\"k@{{b5}}\" data-d=\"1600\" data-s=\"whoosh\" data-k=\"[{&quot;transform&quot;:&quot;translateY(0px)&quot;},{&quot;transform&quot;:&quot;translateY(-180px)&quot;}]\">\n  <path d=\"M560 690 Q600 810 640 690 Z\" class=\"ab ink\" data-a=\"pop@{{b6}}\" data-s=\"pop\" />\n  <g data-a=\"pop@{{b7}}\" data-s=\"pop\">\n    <path d=\"M520 600 L460 700 H520 Z M680 600 L740 700 H680 Z\" class=\"ab ink\" />\n    <path d=\"M600 380 Q680 460 680 600 V690 H520 V600 Q520 460 600 380 Z\" class=\"bx ink\" />\n    <circle cx=\"600\" cy=\"530\" r=\"34\" class=\"ab ink\" />\n  </g>\n</g>\n<text x=\"1150\" y=\"470\" text-anchor=\"middle\" font-size=\"180\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b8}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<text x=\"1150\" y=\"550\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b9}}\">{{t1}}</text>\n<path d=\"M980 700 L1090 650 L1170 670 L1320 600 M1276 596 L1320 600 L1306 642\" class=\"la ink\" style=\"stroke-width:8px\" data-a=\"draw@{{b10}}\" data-s=\"ding\" />\n</svg>"
} satisfies CardDef;

export default card;
