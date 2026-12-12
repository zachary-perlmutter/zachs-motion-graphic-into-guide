import type {CardDef} from '../types';

const card = {
  "type": "introTitle",
  "name": "Intro title",
  "look": "Episode tag, big title, then a small subtitle.",
  "section": "Video parts",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 2.8,
  "stillMs": 2000,
  "titleIndex": 1,
  "texts": [
    {
      "id": "t0",
      "def": "EPISODE 12",
      "role": "text"
    },
    {
      "id": "t1",
      "def": "Automate Your Inbox With AI",
      "role": "title"
    },
    {
      "id": "t2",
      "def": "A simple guide for busy owners",
      "role": "text"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 0.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b1",
      "ms": 400.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 1000.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 1500.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Intro title card: Automate your inbox with AI, a simple guide for busy owners\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<g data-a=\"pop@{{b0}}\" data-s=\"pop\"><rect x=\"664\" y=\"240\" width=\"272\" height=\"72\" rx=\"36\" class=\"ab ink\" /><text x=\"800\" y=\"288\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" class=\"to\">{{t0}}</text></g>\n<text x=\"800\" y=\"450\" text-anchor=\"middle\" font-size=\"64\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b1}}\">{{t1}}</text>\n<path d=\"M520 500 Q800 530 1080 495\" class=\"la ink\" style=\"stroke-width:12px\" data-a=\"draw@{{b2}}\" data-s=\"whoosh\" />\n<text x=\"800\" y=\"600\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b3}}\">{{t2}}</text>\n</svg>"
} satisfies CardDef;

export default card;
