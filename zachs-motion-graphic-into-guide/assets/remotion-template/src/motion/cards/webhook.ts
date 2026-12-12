import type {CardDef} from '../types';

const card = {
  "type": "webhook",
  "name": "Webhook",
  "look": "App A pings App B the moment something happens.",
  "section": "How automations work",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.85,
  "stillMs": 3360,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "A webhook pings the next app",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Store",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "CRM",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "New sale",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "App A",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "App B",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Ping!",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "Sale added",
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
      "ms": 600.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 1100.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 700.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b5",
      "ms": 900.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b6",
      "ms": 1500.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b7",
      "ms": 2100.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 1800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 2900.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Webhook: a new sale in app A pings app B, and the sale shows up in the CRM\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"160\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\">\n  <rect x=\"160\" y=\"290\" width=\"420\" height=\"380\" rx=\"28\" class=\"bx ink\" />\n  <path d=\"M160 360 H580\" class=\"ln\" style=\"stroke-width:3px\" />\n  <circle cx=\"205\" cy=\"325\" r=\"10\" class=\"tr\" /><circle cx=\"240\" cy=\"325\" r=\"10\" class=\"tr\" /><circle cx=\"275\" cy=\"325\" r=\"10\" class=\"tr\" />\n  <text x=\"200\" y=\"430\" font-size=\"40\" font-weight=\"800\" class=\"t\">{{t1}}</text>\n  <rect x=\"200\" y=\"580\" width=\"260\" height=\"22\" rx=\"11\" class=\"tr\" /><rect x=\"200\" y=\"620\" width=\"190\" height=\"22\" rx=\"11\" class=\"tr\" />\n</g>\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\">\n  <rect x=\"1020\" y=\"290\" width=\"420\" height=\"380\" rx=\"28\" class=\"bx ink\" />\n  <path d=\"M1020 360 H1440\" class=\"ln\" style=\"stroke-width:3px\" />\n  <circle cx=\"1065\" cy=\"325\" r=\"10\" class=\"tr\" /><circle cx=\"1100\" cy=\"325\" r=\"10\" class=\"tr\" /><circle cx=\"1135\" cy=\"325\" r=\"10\" class=\"tr\" />\n  <text x=\"1060\" y=\"430\" font-size=\"40\" font-weight=\"800\" class=\"t\">{{t2}}</text>\n  <rect x=\"1060\" y=\"580\" width=\"260\" height=\"22\" rx=\"11\" class=\"tr\" /><rect x=\"1060\" y=\"620\" width=\"190\" height=\"22\" rx=\"11\" class=\"tr\" />\n</g>\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><rect x=\"200\" y=\"460\" width=\"340\" height=\"80\" rx=\"18\" class=\"tn ink\" /><text x=\"230\" y=\"513\" font-size=\"36\" font-weight=\"700\" class=\"t\">{{t3}}</text></g>\n<text x=\"370\" y=\"730\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b4}}\">{{t4}}</text>\n<text x=\"1230\" y=\"730\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b5}}\">{{t5}}</text>\n<path d=\"M590 470 Q800 300 1010 470\" class=\"ln ink\" data-a=\"draw@{{b6}}\" data-s=\"whoosh\" />\n<g transform=\"translate(1010 470) rotate(39)\"><path d=\"M-22 -20 L2 0 L-22 20\" class=\"ln ink\" data-a=\"pop@{{b7}}\" /></g>\n<path id=\"p1-arc\" d=\"M590 470 Q800 300 1010 470\" fill=\"none\" />\n<circle r=\"20\" cx=\"590\" cy=\"470\" class=\"ab\" data-along=\"p1-arc@1800@1100\" />\n<g data-a=\"pop@{{b8}}\" data-s=\"click\"><rect x=\"720\" y=\"290\" width=\"160\" height=\"70\" rx=\"35\" class=\"ab ink\" /><text x=\"800\" y=\"338\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"800\" class=\"to\">{{t6}}</text></g>\n<g data-a=\"pop@{{b9}}\" data-s=\"ding\"><rect x=\"1060\" y=\"460\" width=\"340\" height=\"80\" rx=\"18\" class=\"ab ink\" /><text x=\"1090\" y=\"513\" font-size=\"36\" font-weight=\"700\" class=\"to\">{{t7}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
