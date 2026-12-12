import type {CardDef} from '../types';

const card = {
  "type": "leakyBucket",
  "name": "Leaky bucket",
  "look": "Leads leak out like water. Plug the holes and the bucket fills.",
  "section": "Ideas as drawings",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 5.2,
  "stillMs": 4480,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Plug the leaks",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Leads in",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Leads lost",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "No leaks",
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
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 500.0,
      "fx": "k",
      "durMs": 900.0
    },
    {
      "id": "b3",
      "ms": 3000.0,
      "fx": "k",
      "durMs": 1000.0
    },
    {
      "id": "b4",
      "ms": 300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b5",
      "ms": 500.0,
      "fx": "k",
      "durMs": 4200.0
    },
    {
      "id": "b6",
      "ms": 600.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 400.0,
      "fx": "fade",
      "durMs": 500.0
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
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b10",
      "ms": 1300.0,
      "fx": "k",
      "durMs": 1500.0
    },
    {
      "id": "b11",
      "ms": 1450.0,
      "fx": "k",
      "durMs": 1450.0
    },
    {
      "id": "b12",
      "ms": 1600.0,
      "fx": "k",
      "durMs": 1300.0
    },
    {
      "id": "b13",
      "ms": 1500.0,
      "fx": "k",
      "durMs": 1500.0
    },
    {
      "id": "b14",
      "ms": 2600.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b15",
      "ms": 2750.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b16",
      "ms": 2900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b17",
      "ms": 3900.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Leaky bucket: leads fall in, drip out of holes, then the holes get plugged\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<defs><clipPath id=\"p3-bk\"><path d=\"M600 300 H1000 L940 700 H660 Z\" /></clipPath></defs>\n<text x=\"800\" y=\"120\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><path d=\"M610 300 Q800 160 990 300\" class=\"ln ink\" /><path d=\"M600 300 H1000 L940 700 H660 Z\" class=\"bx ink\" /></g>\n<g clip-path=\"url(#p3-bk)\"><path d=\"M560 470 Q620 452 680 470 T800 470 T920 470 T1040 470 V720 H560 Z\" class=\"tn\" data-a=\"k@{{b2}}\" data-d=\"900\" data-k=\"[{&quot;transform&quot;:&quot;scaleY(0.6)&quot;},{&quot;transform&quot;:&quot;scaleY(0.6)&quot;,&quot;offset&quot;:0.01},{&quot;transform&quot;:&quot;scaleY(0.6)&quot;}]\" style=\"transform-origin:center bottom\" /></g>\n<g clip-path=\"url(#p3-bk)\"><path d=\"M560 470 Q620 452 680 470 T800 470 T920 470 T1040 470 V720 H560 Z\" class=\"tn\" data-a=\"k@{{b3}}\" data-d=\"1000\" data-k=\"[{&quot;transform&quot;:&quot;scaleY(0.6)&quot;,&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.01},{&quot;transform&quot;:&quot;scaleY(1)&quot;,&quot;opacity&quot;:1}]\" style=\"transform-origin:center bottom\" /></g>\n<path d=\"M600 300 H1000 L940 700 H660 Z\" class=\"ln ink\" style=\"stroke-width:4px\" data-a=\"fade@{{b4}}\" />\n<path d=\"M800 170 C788 230 812 300 800 560\" class=\"la\" style=\"stroke-width:20px;stroke-dasharray:34 16\" data-a=\"k@{{b5}}\" data-d=\"4200\" data-k=\"[{&quot;opacity&quot;:0,&quot;strokeDashoffset&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.08},{&quot;opacity&quot;:1,&quot;offset&quot;:0.92},{&quot;opacity&quot;:0,&quot;strokeDashoffset&quot;:-900}]\" />\n<text x=\"840\" y=\"215\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b6}}\">{{t1}}</text>\n<circle cx=\"636\" cy=\"540\" r=\"12\" class=\"t\" data-a=\"fade@{{b7}}\" /><circle cx=\"964\" cy=\"540\" r=\"12\" class=\"t\" data-a=\"fade@{{b8}}\" /><circle cx=\"800\" cy=\"700\" r=\"12\" class=\"t\" data-a=\"fade@{{b9}}\" />\n<path d=\"M636 540 Q585 575 568 800\" class=\"la\" style=\"stroke-width:12px;stroke-dasharray:22 14\" data-a=\"k@{{b10}}\" data-d=\"1500\" data-k=\"[{&quot;opacity&quot;:0,&quot;strokeDashoffset&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.1},{&quot;opacity&quot;:1,&quot;offset&quot;:0.85},{&quot;opacity&quot;:0,&quot;strokeDashoffset&quot;:-420}]\" />\n<path d=\"M964 540 Q1015 575 1032 800\" class=\"la\" style=\"stroke-width:12px;stroke-dasharray:22 14\" data-a=\"k@{{b11}}\" data-d=\"1450\" data-k=\"[{&quot;opacity&quot;:0,&quot;strokeDashoffset&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.1},{&quot;opacity&quot;:1,&quot;offset&quot;:0.85},{&quot;opacity&quot;:0,&quot;strokeDashoffset&quot;:-420}]\" />\n<path d=\"M800 700 Q796 760 800 830\" class=\"la\" style=\"stroke-width:12px;stroke-dasharray:22 14\" data-a=\"k@{{b12}}\" data-d=\"1300\" data-k=\"[{&quot;opacity&quot;:0,&quot;strokeDashoffset&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.1},{&quot;opacity&quot;:1,&quot;offset&quot;:0.85},{&quot;opacity&quot;:0,&quot;strokeDashoffset&quot;:-420}]\" />\n<text x=\"1080\" y=\"790\" font-size=\"40\" font-weight=\"600\" class=\"tm\" data-a=\"k@{{b13}}\" data-d=\"1500\" data-k=\"[{&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.15},{&quot;opacity&quot;:1,&quot;offset&quot;:0.8},{&quot;opacity&quot;:0}]\">{{t2}}</text>\n<circle cx=\"636\" cy=\"540\" r=\"24\" class=\"ab ink\" data-a=\"pop@{{b14}}\" data-s=\"pop\" />\n<circle cx=\"964\" cy=\"540\" r=\"24\" class=\"ab ink\" data-a=\"pop@{{b15}}\" data-s=\"pop\" />\n<circle cx=\"800\" cy=\"700\" r=\"24\" class=\"ab ink\" data-a=\"pop@{{b16}}\" data-s=\"pop\" />\n<g data-a=\"pop@{{b17}}\" data-s=\"ding\"><rect x=\"1080\" y=\"440\" width=\"320\" height=\"100\" rx=\"50\" class=\"ab ink\" /><text x=\"1240\" y=\"506\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"to\">{{t3}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
