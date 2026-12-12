import type {CardDef} from '../types';

const card = {
  "type": "lever",
  "name": "Lever",
  "look": "A small push on the long end lifts a lot of work.",
  "section": "Ideas as drawings",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.15,
  "stillMs": 3640,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Small push, big result",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Work",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Small push",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "10x output",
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
      "ms": 400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 600.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b4",
      "ms": 2000.0,
      "fx": "k",
      "durMs": 1000.0
    },
    {
      "id": "b5",
      "ms": 900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 2000.0,
      "fx": "k",
      "durMs": 1000.0
    },
    {
      "id": "b8",
      "ms": 1400.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b9",
      "ms": 3200.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Lever: a small push on the long end lifts a big block of work\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"130\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path d=\"M120 760 H1480\" class=\"ln ink\" style=\"stroke-width:4px\" data-a=\"draw@{{b1}}\" />\n<path d=\"M1050 612 L1120 760 H980 Z\" class=\"ab ink\" data-a=\"pop@{{b2}}\" data-s=\"pop\" />\n<g data-a=\"fade@{{b3}}\">\n  <g data-a=\"k@{{b4}}\" data-d=\"1000\" data-k=\"[{&quot;transform&quot;:&quot;rotate(6deg)&quot;},{&quot;transform&quot;:&quot;rotate(-10deg)&quot;}]\" style=\"transform-box:view-box;transform-origin:1050px 600px\">\n    <rect x=\"200\" y=\"588\" width=\"1250\" height=\"24\" rx=\"12\" class=\"bx ink\" />\n    <g data-a=\"pop@{{b5}}\" data-s=\"pop\"><rect x=\"1220\" y=\"428\" width=\"220\" height=\"160\" rx=\"22\" class=\"ab ink\" /><text x=\"1330\" y=\"523\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"to\">{{t1}}</text></g>\n  </g>\n</g>\n<text x=\"120\" y=\"290\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b6}}\">{{t2}}</text>\n<g data-a=\"k@{{b7}}\" data-d=\"1000\" data-k=\"[{&quot;transform&quot;:&quot;translateY(0px)&quot;},{&quot;transform&quot;:&quot;translateY(230px)&quot;}]\">\n  <path d=\"M260 330 V470 M232 444 L260 472 L288 444\" class=\"la ink\" style=\"stroke-width:10px\" data-a=\"draw@{{b8}}\" data-s=\"whoosh\" />\n</g>\n<g data-a=\"pop@{{b9}}\" data-s=\"ding\"><rect x=\"1100\" y=\"200\" width=\"360\" height=\"90\" rx=\"45\" class=\"ab ink\" /><text x=\"1280\" y=\"261\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"to\">{{t3}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
