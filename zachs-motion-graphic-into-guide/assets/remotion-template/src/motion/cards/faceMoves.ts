import type {CardDef} from '../types';

const card = {
  "type": "faceMoves",
  "name": "Face that moves",
  "look": "Your box moves from corner, to right side, to left as graphics change.",
  "section": "Your first picks",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "none",
  "seconds": 9.5,
  "stillMs": 9000,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "How AI answers leads",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "New lead",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "AI replies",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Email sent",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "3 steps",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "1",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Find the task",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "2",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "Map the steps",
      "role": "text"
    },
    {
      "id": "t9",
      "def": "3",
      "role": "text"
    },
    {
      "id": "t10",
      "def": "Let AI run it",
      "role": "text"
    },
    {
      "id": "t11",
      "def": "The result",
      "role": "text"
    },
    {
      "id": "t12",
      "def": "hours saved every week",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 20.0,
      "from": 0.0,
      "atMs": 7200.0,
      "durMs": 1200.0
    }
  ],
  "beats": [
    {
      "id": "b0",
      "ms": 0.0,
      "fx": "k",
      "durMs": 2900.0
    },
    {
      "id": "b1",
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 800.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 1000.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 1600.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 3400.0,
      "fx": "k",
      "durMs": 3200.0
    },
    {
      "id": "b6",
      "ms": 3700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 3800.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b8",
      "ms": 4300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 4400.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b10",
      "ms": 4900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b11",
      "ms": 5000.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b12",
      "ms": 7100.0,
      "fx": "k",
      "durMs": 400.0
    },
    {
      "id": "b13",
      "ms": 8300.0,
      "fx": "up",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Your face box moves from bottom right, to the right half, to bottom left as the graphics change\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<g data-a=\"k@{{b0}}\" data-d=\"2900\" data-k=\"[{&quot;opacity&quot;:1},{&quot;opacity&quot;:1,&quot;offset&quot;:0.9},{&quot;opacity&quot;:0}]\">\n  <text x=\"120\" y=\"160\" font-size=\"62\" font-weight=\"800\" class=\"t\">{{t0}}</text>\n  <g data-a=\"pop@{{b1}}\" data-s=\"pop\"><rect x=\"120\" y=\"280\" width=\"280\" height=\"220\" rx=\"28\" class=\"bx ink\" /><text x=\"260\" y=\"405\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" class=\"t\">{{t1}}</text></g>\n  <path d=\"M410 390 H470 M448 368 L472 390 L448 412 M770 390 H830 M808 368 L832 390 L808 412\" class=\"ln ink\" data-a=\"draw@{{b2}}\" />\n  <g data-a=\"pop@{{b3}}\" data-s=\"pop\"><rect x=\"480\" y=\"280\" width=\"280\" height=\"220\" rx=\"28\" class=\"ab ink\" /><text x=\"620\" y=\"405\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" class=\"to\">{{t2}}</text></g>\n  <g data-a=\"pop@{{b4}}\" data-s=\"pop\"><rect x=\"840\" y=\"280\" width=\"280\" height=\"220\" rx=\"28\" class=\"bx ink\" /><text x=\"980\" y=\"405\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"700\" class=\"t\">{{t3}}</text></g>\n</g>\n<g data-a=\"k@{{b5}}\" data-d=\"3200\" data-k=\"[{&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.05},{&quot;opacity&quot;:1,&quot;offset&quot;:0.92},{&quot;opacity&quot;:0}]\">\n  <text x=\"100\" y=\"170\" font-size=\"62\" font-weight=\"800\" class=\"t\">{{t4}}</text>\n  <g data-a=\"pop@{{b6}}\" data-s=\"pop\"><circle cx=\"160\" cy=\"320\" r=\"50\" class=\"ab ink\" /><text x=\"160\" y=\"338\" text-anchor=\"middle\" font-size=\"50\" font-weight=\"800\" class=\"to\">{{t5}}</text></g>\n  <text x=\"240\" y=\"336\" font-size=\"46\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b7}}\">{{t6}}</text>\n  <g data-a=\"pop@{{b8}}\" data-s=\"pop\"><circle cx=\"160\" cy=\"480\" r=\"50\" class=\"ab ink\" /><text x=\"160\" y=\"498\" text-anchor=\"middle\" font-size=\"50\" font-weight=\"800\" class=\"to\">{{t7}}</text></g>\n  <text x=\"240\" y=\"496\" font-size=\"46\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b9}}\">{{t8}}</text>\n  <g data-a=\"pop@{{b10}}\" data-s=\"pop\"><circle cx=\"160\" cy=\"640\" r=\"50\" class=\"ab ink\" /><text x=\"160\" y=\"658\" text-anchor=\"middle\" font-size=\"50\" font-weight=\"800\" class=\"to\">{{t9}}</text></g>\n  <text x=\"240\" y=\"656\" font-size=\"46\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b11}}\">{{t10}}</text>\n</g>\n<g data-a=\"k@{{b12}}\" data-d=\"400\" data-k=\"[{&quot;opacity&quot;:0},{&quot;opacity&quot;:1}]\">\n  <text x=\"1000\" y=\"170\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\">{{t11}}</text>\n  <text x=\"1000\" y=\"500\" text-anchor=\"middle\" font-size=\"260\" font-weight=\"800\" class=\"t\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n  <text x=\"1000\" y=\"610\" text-anchor=\"middle\" font-size=\"50\" font-weight=\"600\" class=\"t\" data-a=\"up@{{b13}}\">{{t12}}</text>\n</g>\n<g data-cam=\"[[0,1150,540,400,310],[2800,1150,540,400,310],[3400,860,60,680,780],[6500,860,60,680,780],[7100,50,540,400,310]]\" data-livehide=\"1\">\n  <defs><clipPath id=\"cam2\"><rect class=\"cr\" rx=\"30\" /></clipPath></defs>\n  <g clip-path=\"url(#cam2)\"><rect class=\"cr\" fill=\"#2b2f35\" /><g class=\"cp\"><circle cx=\"0\" cy=\"-175\" r=\"72\" fill=\"#4a5059\" /><path d=\"M-150 0 Q-140 -90 0 -98 Q140 -90 150 0 Z\" fill=\"#4a5059\" /></g></g>\n  <rect class=\"cr\" rx=\"30\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" />\n</g>\n</svg>"
} satisfies CardDef;

export default card;
