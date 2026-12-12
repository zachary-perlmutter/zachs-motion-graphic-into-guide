import type {CardDef} from '../types';

const card = {
  "type": "iceberg",
  "name": "Iceberg",
  "look": "People see a little. Most of the work is under the water.",
  "section": "Ideas as drawings",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.1,
  "stillMs": 3600,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Most work is hidden",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "What they see",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Lead follow-up",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "CRM updates",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Email replies",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Booking calls",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Hidden work",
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
      "ms": 300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b2",
      "ms": 1300.0,
      "fx": "fade",
      "durMs": 600.0
    },
    {
      "id": "b3",
      "ms": 600.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 900.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b5",
      "ms": 1700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1950.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 2200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 2450.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 2900.0,
      "fx": "up",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Iceberg: a small tip people see, and a big hidden part with lead follow-up, CRM updates, email replies and booking calls\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"130\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path d=\"M0 380 Q75 362 150 380 T300 380 T450 380 T600 380 T750 380 T900 380 T1050 380 T1200 380 T1350 380 T1500 380 T1650 380 V900 H0 Z\" class=\"ab\" style=\"opacity:.14\" data-a=\"fade@{{b1}}\" />\n<path d=\"M690 380 L630 430 L560 465 L505 545 L470 640 L520 730 L620 790 L760 830 L900 805 L1020 750 L1095 660 L1115 560 L1060 475 L990 425 L950 380 Z\" class=\"sb\" style=\"opacity:.75;stroke:var(--acc);stroke-width:3px\" data-a=\"fade@{{b2}}\" data-d=\"600\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><path d=\"M690 380 L725 328 L765 305 L795 240 L830 275 L862 205 L900 282 L930 318 L950 380 Z\" class=\"sb\" /><path d=\"M690 380 L725 328 L765 305 L795 240 L830 275 L862 205 L900 282 L930 318 L950 380\" class=\"ln ink\" style=\"stroke-width:3px;stroke:var(--sm)\" /><path d=\"M688 380 H952\" class=\"la\" style=\"stroke-width:5px\" /></g>\n<text x=\"1060\" y=\"300\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b4}}\">{{t1}}</text>\n<text x=\"800\" y=\"500\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" class=\"t\" data-a=\"pop@{{b5}}\" data-s=\"pop\">{{t2}}</text>\n<text x=\"800\" y=\"580\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" class=\"t\" data-a=\"pop@{{b6}}\" data-s=\"pop\">{{t3}}</text>\n<text x=\"800\" y=\"660\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" class=\"t\" data-a=\"pop@{{b7}}\" data-s=\"pop\">{{t4}}</text>\n<text x=\"800\" y=\"740\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"600\" class=\"t\" data-a=\"pop@{{b8}}\" data-s=\"pop\">{{t5}}</text>\n<text x=\"1190\" y=\"660\" font-size=\"44\" font-weight=\"800\" class=\"to\" data-a=\"up@{{b9}}\" data-s=\"ding\">{{t6}}</text>\n</svg>"
} satisfies CardDef;

export default card;
