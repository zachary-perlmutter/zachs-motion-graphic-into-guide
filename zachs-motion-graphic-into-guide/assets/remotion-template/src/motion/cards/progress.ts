import type {CardDef} from '../types';

const card = {
  "type": "progress",
  "name": "Progress steps",
  "look": "The bar fills. Each step gets a check.",
  "section": "Data and numbers",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.35,
  "stillMs": 2840,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Setting up your automation",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "1",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Connect",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "2",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Add steps",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "3",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Test",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "4",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "Go live",
      "role": "text"
    },
    {
      "id": "t9",
      "def": "5",
      "role": "text"
    },
    {
      "id": "t10",
      "def": "Review",
      "role": "text"
    },
    {
      "id": "t11",
      "def": "of 5 done",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 4.0,
      "from": 1.0,
      "atMs": 500.0,
      "durMs": 2000.0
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
      "ms": 200.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b2",
      "ms": 700.0,
      "fx": "wipe",
      "durMs": 500.0
    },
    {
      "id": "b3",
      "ms": 1300.0,
      "fx": "wipe",
      "durMs": 500.0
    },
    {
      "id": "b4",
      "ms": 1900.0,
      "fx": "wipe",
      "durMs": 500.0
    },
    {
      "id": "b5",
      "ms": 200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 400.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b9",
      "ms": 400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b11",
      "ms": 500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b12",
      "ms": 600.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b13",
      "ms": 600.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b14",
      "ms": 700.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b15",
      "ms": 500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b16",
      "ms": 1200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b17",
      "ms": 1800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b18",
      "ms": 2400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b19",
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b20",
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Progress bar with five steps, four of five done\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"170\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<rect x=\"250\" y=\"458\" width=\"1100\" height=\"24\" rx=\"12\" class=\"tr\" data-a=\"fade@{{b1}}\" />\n<rect x=\"250\" y=\"458\" width=\"275\" height=\"24\" class=\"ab wl\" style=\"stroke:none\" data-a=\"wipe@{{b2}}\" data-d=\"500\" data-s=\"whoosh\" />\n<rect x=\"525\" y=\"458\" width=\"275\" height=\"24\" class=\"ab wl\" style=\"stroke:none\" data-a=\"wipe@{{b3}}\" data-d=\"500\" data-s=\"whoosh\" />\n<rect x=\"800\" y=\"458\" width=\"275\" height=\"24\" class=\"ab wl\" style=\"stroke:none\" data-a=\"wipe@{{b4}}\" data-d=\"500\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b5}}\"><circle cx=\"250\" cy=\"470\" r=\"46\" class=\"bx ink\" /><text x=\"250\" y=\"487\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"800\" class=\"tm\">{{t1}}</text></g>\n<text x=\"250\" y=\"590\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b6}}\">{{t2}}</text>\n<g data-a=\"pop@{{b7}}\"><circle cx=\"525\" cy=\"470\" r=\"46\" class=\"bx ink\" /><text x=\"525\" y=\"487\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"800\" class=\"tm\">{{t3}}</text></g>\n<text x=\"525\" y=\"590\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b8}}\">{{t4}}</text>\n<g data-a=\"pop@{{b9}}\"><circle cx=\"800\" cy=\"470\" r=\"46\" class=\"bx ink\" /><text x=\"800\" y=\"487\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"800\" class=\"tm\">{{t5}}</text></g>\n<text x=\"800\" y=\"590\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b10}}\">{{t6}}</text>\n<g data-a=\"pop@{{b11}}\"><circle cx=\"1075\" cy=\"470\" r=\"46\" class=\"bx ink\" /><text x=\"1075\" y=\"487\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"800\" class=\"tm\">{{t7}}</text></g>\n<text x=\"1075\" y=\"590\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b12}}\">{{t8}}</text>\n<g data-a=\"pop@{{b13}}\"><circle cx=\"1350\" cy=\"470\" r=\"46\" class=\"bx ink\" /><text x=\"1350\" y=\"487\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"800\" class=\"tm\">{{t9}}</text></g>\n<text x=\"1350\" y=\"590\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b14}}\">{{t10}}</text>\n<g data-a=\"pop@{{b15}}\" data-s=\"pop\"><circle cx=\"250\" cy=\"470\" r=\"46\" class=\"ab ink\" /><path d=\"M230 470 L245 486 L272 455\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b16}}\" data-s=\"pop\"><circle cx=\"525\" cy=\"470\" r=\"46\" class=\"ab ink\" /><path d=\"M505 470 L520 486 L547 455\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b17}}\" data-s=\"pop\"><circle cx=\"800\" cy=\"470\" r=\"46\" class=\"ab ink\" /><path d=\"M780 470 L795 486 L822 455\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b18}}\" data-s=\"ding\"><circle cx=\"1075\" cy=\"470\" r=\"46\" class=\"ab ink\" /><path d=\"M1055 470 L1070 486 L1097 455\" class=\"lo\" /></g>\n<text x=\"620\" y=\"740\" text-anchor=\"end\" font-size=\"72\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b19}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<text x=\"635\" y=\"740\" font-size=\"72\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b20}}\">{{t11}}</text>\n</svg>"
} satisfies CardDef;

export default card;
