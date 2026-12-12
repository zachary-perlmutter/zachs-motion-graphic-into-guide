import type {CardDef} from '../types';

const card = {
  "type": "countUp",
  "name": "Big number",
  "look": "Counts up fast, then a smooth underline.",
  "section": "Your first picks",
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
      "def": "hours saved every week",
      "role": "title"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 20.0,
      "from": 0.0,
      "atMs": 400.0,
      "durMs": 1400.0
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
      "ms": 300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b2",
      "ms": 1800.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 2000.0,
      "fx": "up",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Big number: 20 hours saved every week\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<g data-a=\"pop@{{b0}}\" data-s=\"pop\"><circle cx=\"330\" cy=\"450\" r=\"120\" class=\"bx ink\" /><path d=\"M330 450 V372 M330 450 L388 482\" class=\"ln ink\" /></g>\n<text x=\"950\" y=\"520\" text-anchor=\"middle\" font-size=\"320\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b1}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<path d=\"M770 565 Q950 605 1130 558\" class=\"la ink\" style=\"stroke-width:16px\" data-a=\"draw@{{b2}}\" data-s=\"whoosh\" />\n<text x=\"950\" y=\"680\" text-anchor=\"middle\" font-size=\"54\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b3}}\">{{t0}}</text>\n</svg>"
} satisfies CardDef;

export default card;
