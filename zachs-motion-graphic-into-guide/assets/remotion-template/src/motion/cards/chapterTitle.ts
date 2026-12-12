import type {CardDef} from '../types';

const card = {
  "type": "chapterTitle",
  "name": "Chapter title",
  "look": "A color block with the part number and chapter name.",
  "section": "Video parts",
  "overlay": false,
  "clearsCorner": true,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.3,
  "stillMs": 2800,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Part 2",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Chapter",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Build the lead bot",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "About 3 minutes",
      "role": "text"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 0.0,
      "fx": "wipe",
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
      "ms": 700.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b3",
      "ms": 850.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b4",
      "ms": 1300.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b5",
      "ms": 1600.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b6",
      "ms": 1900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 2050.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 2200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 2350.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Chapter title: Part 2, build the lead bot\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<rect x=\"0\" y=\"0\" width=\"600\" height=\"900\" class=\"ab wl\" style=\"stroke:none\" data-a=\"wipe@{{b0}}\" data-s=\"whoosh\" />\n<text x=\"300\" y=\"490\" text-anchor=\"middle\" font-size=\"120\" font-weight=\"800\" class=\"to\" data-a=\"up@{{b1}}\">{{t0}}</text>\n<text x=\"700\" y=\"380\" font-size=\"36\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b2}}\">{{t1}}</text>\n<text x=\"700\" y=\"470\" font-size=\"64\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b3}}\">{{t2}}</text>\n<path d=\"M700 520 H1000\" class=\"la ink\" style=\"stroke-width:10px\" data-a=\"draw@{{b4}}\" />\n<text x=\"700\" y=\"610\" font-size=\"36\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b5}}\">{{t3}}</text>\n<circle cx=\"714\" cy=\"700\" r=\"14\" class=\"ab\" data-a=\"pop@{{b6}}\" data-s=\"tick\" />\n<circle cx=\"774\" cy=\"700\" r=\"14\" class=\"ab\" data-a=\"pop@{{b7}}\" data-s=\"tick\" />\n<circle cx=\"834\" cy=\"700\" r=\"14\" class=\"tr\" data-a=\"pop@{{b8}}\" />\n<circle cx=\"894\" cy=\"700\" r=\"14\" class=\"tr\" data-a=\"pop@{{b9}}\" />\n</svg>"
} satisfies CardDef;

export default card;
