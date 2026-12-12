import type {CardDef} from '../types';

const card = {
  "type": "donut",
  "name": "Donut chart",
  "look": "The ring fills while the number counts up.",
  "section": "Data and numbers",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.3,
  "stillMs": 2800,
  "titleIndex": 1,
  "texts": [
    {
      "id": "t0",
      "def": "%",
      "role": "text"
    },
    {
      "id": "t1",
      "def": "Emails",
      "role": "title"
    },
    {
      "id": "t2",
      "def": "answered by AI",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "AI",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "You",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 74.0,
      "from": 0.0,
      "atMs": 600.0,
      "durMs": 1600.0
    }
  ],
  "beats": [
    {
      "id": "b0",
      "ms": 200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b1",
      "ms": 600.0,
      "fx": "k",
      "durMs": 1600.0
    },
    {
      "id": "b2",
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b3",
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b4",
      "ms": 300.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b5",
      "ms": 450.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b6",
      "ms": 2300.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Donut chart filling to 74 percent: emails answered by AI\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<g data-a=\"pop@{{b0}}\" data-s=\"pop\"><circle cx=\"520\" cy=\"470\" r=\"250\" class=\"tr\" /><circle cx=\"520\" cy=\"470\" r=\"190\" class=\"sb\" /></g>\n<g transform=\"rotate(-90 520 470)\"><circle cx=\"520\" cy=\"470\" r=\"220\" class=\"la ink\" pathLength=\"1\" style=\"stroke-width:60px;stroke-linecap:butt;stroke-dasharray:1\" data-a=\"k@{{b1}}\" data-d=\"1600\" data-s=\"whoosh\" data-k=\"[{&quot;strokeDashoffset&quot;:1},{&quot;strokeDashoffset&quot;:0.26}]\" /></g>\n<text x=\"565\" y=\"510\" text-anchor=\"end\" font-size=\"120\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b2}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<text x=\"570\" y=\"510\" font-size=\"64\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b3}}\">{{t0}}</text>\n<text x=\"900\" y=\"390\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b4}}\">{{t1}}</text>\n<text x=\"900\" y=\"470\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b5}}\">{{t2}}</text>\n<g data-a=\"fade@{{b6}}\"><rect x=\"900\" y=\"580\" width=\"40\" height=\"40\" rx=\"10\" class=\"ab\" /><text x=\"960\" y=\"614\" font-size=\"36\" font-weight=\"600\" class=\"t\">{{t3}}</text><rect x=\"1080\" y=\"580\" width=\"40\" height=\"40\" rx=\"10\" class=\"tr\" /><text x=\"1140\" y=\"614\" font-size=\"36\" font-weight=\"600\" class=\"t\">{{t4}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
