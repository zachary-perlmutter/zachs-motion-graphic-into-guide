import type {CardDef} from '../types';

const card = {
  "type": "timeline",
  "name": "Timeline",
  "look": "Dots pop along a line, one date at a time.",
  "section": "Data and numbers",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.6,
  "stillMs": 2680,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "From idea to launch",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Jan 5",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Idea",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Feb 2",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "First test",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Mar 10",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Live",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "Apr 1",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "100 leads",
      "role": "text"
    },
    {
      "id": "t9",
      "def": "May 20",
      "role": "text"
    },
    {
      "id": "t10",
      "def": "Hands-free",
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
      "fx": "draw",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 900.0,
      "fx": "draw",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 1400.0,
      "fx": "draw",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 1900.0,
      "fx": "draw",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 400.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b7",
      "ms": 450.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b8",
      "ms": 800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 900.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b10",
      "ms": 950.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b11",
      "ms": 1300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b12",
      "ms": 1400.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b13",
      "ms": 1450.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b14",
      "ms": 1800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b15",
      "ms": 1900.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b16",
      "ms": 1950.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b17",
      "ms": 2300.0,
      "fx": "ripple",
      "durMs": 600.0
    },
    {
      "id": "b18",
      "ms": 2300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b19",
      "ms": 2400.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b20",
      "ms": 2450.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Timeline of five dates from idea in January to hands-free in May\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"170\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path d=\"M200 470 H500\" class=\"ln ink\" data-a=\"draw@{{b1}}\" data-d=\"450\" />\n<path d=\"M500 470 H800\" class=\"ln ink\" data-a=\"draw@{{b2}}\" data-d=\"450\" />\n<path d=\"M800 470 H1100\" class=\"ln ink\" data-a=\"draw@{{b3}}\" data-d=\"450\" />\n<path d=\"M1100 470 H1400\" class=\"ln ink\" data-a=\"draw@{{b4}}\" data-d=\"450\" />\n<circle cx=\"200\" cy=\"470\" r=\"26\" class=\"ab ink\" data-a=\"pop@{{b5}}\" data-s=\"pop\" />\n<text x=\"200\" y=\"395\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b6}}\">{{t1}}</text>\n<text x=\"200\" y=\"570\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b7}}\">{{t2}}</text>\n<circle cx=\"500\" cy=\"470\" r=\"26\" class=\"ab ink\" data-a=\"pop@{{b8}}\" data-s=\"pop\" />\n<text x=\"500\" y=\"395\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b9}}\">{{t3}}</text>\n<text x=\"500\" y=\"570\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b10}}\">{{t4}}</text>\n<circle cx=\"800\" cy=\"470\" r=\"26\" class=\"ab ink\" data-a=\"pop@{{b11}}\" data-s=\"pop\" />\n<text x=\"800\" y=\"395\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b12}}\">{{t5}}</text>\n<text x=\"800\" y=\"570\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b13}}\">{{t6}}</text>\n<circle cx=\"1100\" cy=\"470\" r=\"26\" class=\"ab ink\" data-a=\"pop@{{b14}}\" data-s=\"pop\" />\n<text x=\"1100\" y=\"395\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b15}}\">{{t7}}</text>\n<text x=\"1100\" y=\"570\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b16}}\">{{t8}}</text>\n<circle cx=\"1400\" cy=\"470\" r=\"50\" fill=\"none\" class=\"la\" style=\"stroke-width:6px\" data-a=\"ripple@{{b17}}\" />\n<circle cx=\"1400\" cy=\"470\" r=\"34\" class=\"ab ink\" data-a=\"pop@{{b18}}\" data-s=\"ding\" />\n<text x=\"1400\" y=\"395\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b19}}\">{{t9}}</text>\n<text x=\"1400\" y=\"570\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b20}}\">{{t10}}</text>\n</svg>"
} satisfies CardDef;

export default card;
