import type {CardDef} from '../types';

const card = {
  "type": "slider",
  "name": "Slider",
  "look": "Slide from \"by hand\" to \"with AI\". The number drops.",
  "section": "Your first picks",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.55,
  "stillMs": 3040,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Time spent each week",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "hours",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "By hand",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "With AI",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 5.0,
      "from": 40.0,
      "atMs": 900.0,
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
      "ms": 300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b2",
      "ms": 400.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b3",
      "ms": 900.0,
      "fx": "k",
      "durMs": 1600.0
    },
    {
      "id": "b4",
      "ms": 900.0,
      "fx": "k",
      "durMs": 1600.0
    },
    {
      "id": "b5",
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b6",
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 2600.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Slider moving from by hand to with AI while hours drop from 40 to 5\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"170\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<text x=\"800\" y=\"410\" text-anchor=\"middle\" font-size=\"190\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b1}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<text x=\"800\" y=\"480\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b2}}\">{{t1}}</text>\n<rect x=\"300\" y=\"600\" width=\"1000\" height=\"22\" rx=\"11\" class=\"tr\" />\n<rect x=\"300\" y=\"600\" width=\"1000\" height=\"22\" rx=\"11\" class=\"ab wl\" style=\"stroke:none\" data-a=\"k@{{b3}}\" data-d=\"1600\" data-k=\"[{&quot;transform&quot;:&quot;scaleX(0)&quot;},{&quot;transform&quot;:&quot;scaleX(1)&quot;}]\" />\n<circle r=\"40\" class=\"bx ink\" data-a=\"k@{{b4}}\" data-d=\"1600\" data-s=\"whoosh\" data-k=\"[{&quot;transform&quot;:&quot;translate(300px,611px)&quot;},{&quot;transform&quot;:&quot;translate(1300px,611px)&quot;}]\" />\n<text x=\"300\" y=\"720\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b5}}\">{{t2}}</text>\n<text x=\"1300\" y=\"720\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b6}}\">{{t3}}</text>\n<g data-a=\"pop@{{b7}}\" data-s=\"ding\"><circle cx=\"1300\" cy=\"500\" r=\"40\" class=\"ab ink\" /><path d=\"M1280 500 L1295 516 L1322 486\" class=\"lo\" /></g>\n</svg>"
} satisfies CardDef;

export default card;
