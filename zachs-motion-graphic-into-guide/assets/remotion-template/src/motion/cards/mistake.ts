import type {CardDef} from '../types';

const card = {
  "type": "mistake",
  "name": "Mistake warning",
  "look": "A shaking X, the mistake, then what to do instead.",
  "section": "Video parts",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.2,
  "stillMs": 2720,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Don't do this",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Let AI send emails unchecked",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Check the first 20 by hand",
      "role": "text"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 200.0,
      "fx": "k",
      "durMs": 800.0
    },
    {
      "id": "b1",
      "ms": 700.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 1200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 2000.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 2200.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Warning: don't do this, let AI send emails unchecked. Instead, check the first 20 by hand\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<g data-a=\"k@{{b0}}\" data-d=\"800\" data-s=\"pop\" data-k=\"[{&quot;transform&quot;:&quot;scale(0)&quot;,&quot;opacity&quot;:0},{&quot;transform&quot;:&quot;scale(1.1)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.35},{&quot;transform&quot;:&quot;rotate(-8deg)&quot;,&quot;offset&quot;:0.55},{&quot;transform&quot;:&quot;rotate(8deg)&quot;,&quot;offset&quot;:0.75},{&quot;transform&quot;:&quot;rotate(0deg)&quot;,&quot;opacity&quot;:1}]\">\n  <circle cx=\"340\" cy=\"450\" r=\"100\" class=\"ab ink\" /><path d=\"M300 410 L380 490 M380 410 L300 490\" class=\"lo\" style=\"stroke-width:14px\" />\n</g>\n<text x=\"520\" y=\"360\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b1}}\">{{t0}}</text>\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><rect x=\"520\" y=\"400\" width=\"820\" height=\"120\" rx=\"24\" class=\"bx ink\" /><text x=\"560\" y=\"475\" font-size=\"42\" font-weight=\"600\" class=\"t\">{{t1}}</text></g>\n<g data-a=\"pop@{{b3}}\" data-s=\"ding\"><circle cx=\"550\" cy=\"628\" r=\"30\" class=\"ab ink\" /><path d=\"M536 628 L547 640 L566 618\" class=\"lo\" /></g>\n<text x=\"600\" y=\"643\" font-size=\"40\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b4}}\">{{t2}}</text>\n</svg>"
} satisfies CardDef;

export default card;
