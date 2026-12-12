import type {CardDef} from '../types';

const card = {
  "type": "barChart",
  "name": "Bar chart",
  "look": "Four bars grow. The last one is blue.",
  "section": "Data and numbers",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 2.8,
  "stillMs": 2160,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "New leads each month",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Jan",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Feb",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Mar",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Apr",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 120.0,
      "from": 0.0,
      "atMs": 400.0,
      "durMs": 700.0
    },
    {
      "id": "c1",
      "to": 190.0,
      "from": 0.0,
      "atMs": 750.0,
      "durMs": 700.0
    },
    {
      "id": "c2",
      "to": 250.0,
      "from": 0.0,
      "atMs": 1100.0,
      "durMs": 700.0
    },
    {
      "id": "c3",
      "to": 410.0,
      "from": 0.0,
      "atMs": 1450.0,
      "durMs": 700.0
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
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 400.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 400.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b4",
      "ms": 200.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b5",
      "ms": 750.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b6",
      "ms": 750.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b8",
      "ms": 1100.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b9",
      "ms": 1100.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b10",
      "ms": 400.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b11",
      "ms": 1450.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b12",
      "ms": 1450.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b13",
      "ms": 500.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Bar chart: new leads grow each month, April is highest\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"150\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path d=\"M240 740 H1360\" class=\"ln ink\" data-a=\"draw@{{b1}}\" />\n<path d=\"M360 740 V608 Q360 590 378 590 H502 Q520 590 520 608 V740 Z\" class=\"tr\" data-a=\"k@{{b2}}\" data-d=\"700\" data-s=\"pop\" data-k=\"[{&quot;transform&quot;:&quot;scaleY(0)&quot;},{&quot;transform&quot;:&quot;scaleY(1)&quot;}]\" style=\"transform-origin:center bottom\" />\n<text x=\"440\" y=\"562\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b3}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<text x=\"440\" y=\"805\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b4}}\">{{t1}}</text>\n<path d=\"M610 740 V528 Q610 510 628 510 H752 Q770 510 770 528 V740 Z\" class=\"tr\" data-a=\"k@{{b5}}\" data-d=\"700\" data-s=\"pop\" data-k=\"[{&quot;transform&quot;:&quot;scaleY(0)&quot;},{&quot;transform&quot;:&quot;scaleY(1)&quot;}]\" style=\"transform-origin:center bottom\" />\n<text x=\"690\" y=\"482\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b6}}\" data-count=\"{{c1}}@{{c1a}}@{{c1d}}@{{c1f}}\">{{c1f}}</text>\n<text x=\"690\" y=\"805\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b7}}\">{{t2}}</text>\n<path d=\"M860 740 V458 Q860 440 878 440 H1002 Q1020 440 1020 458 V740 Z\" class=\"tr\" data-a=\"k@{{b8}}\" data-d=\"700\" data-s=\"pop\" data-k=\"[{&quot;transform&quot;:&quot;scaleY(0)&quot;},{&quot;transform&quot;:&quot;scaleY(1)&quot;}]\" style=\"transform-origin:center bottom\" />\n<text x=\"940\" y=\"412\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b9}}\" data-count=\"{{c2}}@{{c2a}}@{{c2d}}@{{c2f}}\">{{c2f}}</text>\n<text x=\"940\" y=\"805\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b10}}\">{{t3}}</text>\n<path d=\"M1110 740 V288 Q1110 270 1128 270 H1252 Q1270 270 1270 288 V740 Z\" class=\"ab ink\" data-a=\"k@{{b11}}\" data-d=\"700\" data-s=\"ding\" data-k=\"[{&quot;transform&quot;:&quot;scaleY(0)&quot;},{&quot;transform&quot;:&quot;scaleY(1)&quot;}]\" style=\"transform-origin:center bottom\" />\n<text x=\"1190\" y=\"242\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b12}}\" data-count=\"{{c3}}@{{c3a}}@{{c3d}}@{{c3f}}\">{{c3f}}</text>\n<text x=\"1190\" y=\"805\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b13}}\">{{t4}}</text>\n</svg>"
} satisfies CardDef;

export default card;
