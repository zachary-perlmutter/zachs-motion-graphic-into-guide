import type {CardDef} from '../types';

const card = {
  "type": "joinCta",
  "name": "Join call to action",
  "look": "A cursor clicks the button. A check pops in.",
  "section": "Video parts",
  "overlay": false,
  "clearsCorner": true,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.65,
  "stillMs": 3160,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Want help building this?",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Join Coding Classmates",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Free community. Weekly calls.",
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
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 2200.0,
      "fx": "k",
      "durMs": 300.0
    },
    {
      "id": "b3",
      "ms": 800.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b4",
      "ms": 2200.0,
      "fx": "ripple",
      "durMs": 600.0
    },
    {
      "id": "b5",
      "ms": 1100.0,
      "fx": "k",
      "durMs": 1100.0
    },
    {
      "id": "b6",
      "ms": 2700.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Call to action: a cursor clicks the Join Coding Classmates button\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"260\" text-anchor=\"middle\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\">\n  <g data-a=\"k@{{b2}}\" data-d=\"300\" data-k=\"[{&quot;transform&quot;:&quot;scale(1)&quot;},{&quot;transform&quot;:&quot;scale(0.94)&quot;,&quot;offset&quot;:0.4},{&quot;transform&quot;:&quot;scale(1)&quot;}]\">\n    <rect x=\"390\" y=\"400\" width=\"820\" height=\"140\" rx=\"70\" class=\"ab ink\" />\n    <text x=\"800\" y=\"488\" text-anchor=\"middle\" font-size=\"52\" font-weight=\"800\" class=\"to\">{{t1}}</text>\n  </g>\n</g>\n<text x=\"800\" y=\"640\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b3}}\">{{t2}}</text>\n<circle cx=\"1012\" cy=\"485\" r=\"50\" class=\"lo\" style=\"stroke-width:6px\" data-a=\"ripple@{{b4}}\" data-s=\"click\" />\n<path d=\"M0 0 L0 44 L12 33 L20 52 L28 48 L20 30 L36 30 Z\" fill=\"#0b0b0b\" stroke=\"#fff\" stroke-width=\"3\" stroke-linejoin=\"round\" data-a=\"k@{{b5}}\" data-d=\"1100\" data-k=\"[{&quot;transform&quot;:&quot;translate(1300px,800px)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.15},{&quot;transform&quot;:&quot;translate(1190px,492px)&quot;,&quot;opacity&quot;:1}]\" />\n<g data-a=\"pop@{{b6}}\" data-s=\"ding\"><circle cx=\"1200\" cy=\"405\" r=\"44\" class=\"bx ink\" /><path d=\"M1180 405 L1195 421 L1222 390\" class=\"la\" /></g>\n</svg>"
} satisfies CardDef;

export default card;
