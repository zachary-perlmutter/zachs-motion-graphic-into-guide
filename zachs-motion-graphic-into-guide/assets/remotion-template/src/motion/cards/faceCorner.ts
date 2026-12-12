import type {CardDef} from '../types';

const card = {
  "type": "faceCorner",
  "name": "Graphics with your face",
  "look": "You stay in a rounded box. Graphics fill the rest.",
  "section": "Your first picks",
  "overlay": false,
  "clearsCorner": true,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.8,
  "stillMs": 3320,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "How AI answers leads",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "New lead",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "AI replies",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Email sent",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Reply time: ",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "under 1 minute",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Your face",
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
      "ms": 1100.0,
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
      "ms": 1300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 2100.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 2600.0,
      "fx": "up",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Graphics with your face in a rounded box in the bottom right corner\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><defs><clipPath id=\"cam\"><rect x=\"1150\" y=\"540\" width=\"400\" height=\"310\" rx=\"30\" /></clipPath></defs>\n<rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"120\" y=\"160\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path d=\"M410 390 H470 M448 368 L472 390 L448 412 M770 390 H830 M808 368 L832 390 L808 412\" class=\"ln ink\" data-a=\"draw@{{b1}}\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><rect x=\"120\" y=\"280\" width=\"280\" height=\"220\" rx=\"28\" class=\"bx ink\" /><text x=\"260\" y=\"405\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" class=\"t\">{{t1}}</text></g>\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><rect x=\"480\" y=\"280\" width=\"280\" height=\"220\" rx=\"28\" class=\"ab ink\" /><text x=\"620\" y=\"405\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" class=\"to\">{{t2}}</text></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"ding\"><rect x=\"840\" y=\"280\" width=\"280\" height=\"220\" rx=\"28\" class=\"bx ink\" /><text x=\"980\" y=\"405\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" class=\"t\">{{t3}}</text></g>\n<text x=\"120\" y=\"620\" font-size=\"44\" font-weight=\"600\" class=\"tm\" data-a=\"up@{{b5}}\">{{t4}}<tspan class=\"t\" font-weight=\"800\">{{t5}}</tspan></text>\n<g clip-path=\"url(#cam)\" data-livehide=\"1\">\n  <rect x=\"1150\" y=\"540\" width=\"400\" height=\"310\" fill=\"#2b2f35\" />\n  <circle cx=\"1350\" cy=\"675\" r=\"72\" fill=\"#4a5059\" />\n  <path d=\"M1200 850 Q1210 760 1350 752 Q1490 760 1500 850 Z\" fill=\"#4a5059\" />\n  <text x=\"1175\" y=\"580\" font-size=\"24\" fill=\"#8a9099\">{{t6}}</text>\n</g>\n<rect x=\"1150\" y=\"540\" width=\"400\" height=\"310\" rx=\"30\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" data-livehide=\"1\" />\n</svg>"
} satisfies CardDef;

export default card;
