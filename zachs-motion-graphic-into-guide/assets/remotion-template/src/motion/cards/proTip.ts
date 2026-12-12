import type {CardDef} from '../types';

const card = {
  "type": "proTip",
  "name": "Pro tip",
  "look": "A label and one line, over your camera.",
  "section": "Video parts",
  "overlay": true,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 2.8,
  "stillMs": 1720,
  "titleIndex": 3,
  "texts": [
    {
      "id": "t0",
      "def": "Your camera here",
      "role": "text"
    },
    {
      "id": "t1",
      "def": "Pro tip",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Test on ",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "5 leads",
      "role": "title"
    },
    {
      "id": "t4",
      "def": " first",
      "role": "text"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b1",
      "ms": 500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 1000.0,
      "fx": "up",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Pro tip callout over your camera: test on 5 leads first\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" fill=\"#2b2f35\" data-livehide=\"1\" />\n<text x=\"60\" y=\"84\" font-size=\"30\" fill=\"#8a9099\" data-livehide=\"1\">{{t0}}</text>\n<circle cx=\"800\" cy=\"300\" r=\"130\" fill=\"#4a5059\" data-livehide=\"1\" /><path d=\"M500 900 Q520 470 800 452 Q1080 470 1100 900 Z\" fill=\"#4a5059\" data-livehide=\"1\" />\n<rect x=\"200\" y=\"560\" width=\"1200\" height=\"240\" rx=\"32\" class=\"bx ink\" data-a=\"pop@{{b0}}\" data-s=\"pop\" />\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><rect x=\"260\" y=\"520\" width=\"260\" height=\"80\" rx=\"40\" class=\"ab ink\" /><text x=\"390\" y=\"574\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"to\">{{t1}}</text></g>\n<g class=\"ink\" data-a=\"pop@{{b2}}\" data-s=\"ding\"><circle cx=\"330\" cy=\"675\" r=\"40\" class=\"ln\" /><path d=\"M312 728 H348 M318 748 H342\" class=\"ln\" /></g>\n<text x=\"420\" y=\"712\" font-size=\"56\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b3}}\">{{t2}}<tspan font-weight=\"800\">{{t3}}</tspan>{{t4}}</text>\n</svg>"
} satisfies CardDef;

export default card;
