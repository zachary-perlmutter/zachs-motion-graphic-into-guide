import type {CardDef} from '../types';

const card = {
  "type": "tidyDesk",
  "name": "Before and after",
  "look": "Messy desk on the left. Clean dashboard on the right.",
  "section": "Screens and AI tools",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.78,
  "stillMs": 3280,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Before",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "47 tabs open",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "After",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Leads",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Booked",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Hours",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "This week",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 48.0,
      "from": 0.0,
      "atMs": 1800.0,
      "durMs": 800.0
    },
    {
      "id": "c1",
      "to": 12.0,
      "from": 0.0,
      "atMs": 1950.0,
      "durMs": 800.0
    },
    {
      "id": "c2",
      "to": 20.0,
      "from": 0.0,
      "atMs": 2100.0,
      "durMs": 800.0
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
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 350.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 650.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1000.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 1100.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b8",
      "ms": 1300.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b9",
      "ms": 1500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 1700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b11",
      "ms": 1850.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b12",
      "ms": 2000.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b13",
      "ms": 2200.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b14",
      "ms": 2300.0,
      "fx": "k",
      "durMs": 500.0
    },
    {
      "id": "b15",
      "ms": 2420.0,
      "fx": "k",
      "durMs": 500.0
    },
    {
      "id": "b16",
      "ms": 2540.0,
      "fx": "k",
      "durMs": 500.0
    },
    {
      "id": "b17",
      "ms": 2660.0,
      "fx": "k",
      "durMs": 500.0
    },
    {
      "id": "b18",
      "ms": 2780.0,
      "fx": "k",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Split screen: a messy desktop before, a clean dashboard after\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"400\" y=\"140\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><g transform=\"rotate(-6 280 335)\"><rect x=\"90\" y=\"215\" width=\"380\" height=\"240\" rx=\"20\" class=\"bx ink\" /><rect x=\"90\" y=\"215\" width=\"380\" height=\"44\" rx=\"20\" class=\"tr\" /><rect x=\"125\" y=\"290\" width=\"240\" height=\"18\" rx=\"9\" class=\"tr\" /><rect x=\"125\" y=\"330\" width=\"300\" height=\"18\" rx=\"9\" class=\"tr\" /><rect x=\"125\" y=\"370\" width=\"180\" height=\"18\" rx=\"9\" class=\"tr\" /></g></g>\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><g transform=\"rotate(5 540 430)\"><rect x=\"340\" y=\"300\" width=\"400\" height=\"260\" rx=\"20\" class=\"bx ink\" /><rect x=\"340\" y=\"300\" width=\"400\" height=\"44\" rx=\"20\" class=\"tr\" /><rect x=\"375\" y=\"380\" width=\"150\" height=\"130\" rx=\"14\" class=\"tr\" /><rect x=\"550\" y=\"385\" width=\"150\" height=\"18\" rx=\"9\" class=\"tr\" /><rect x=\"550\" y=\"425\" width=\"120\" height=\"18\" rx=\"9\" class=\"tr\" /><rect x=\"550\" y=\"465\" width=\"140\" height=\"18\" rx=\"9\" class=\"tr\" /></g></g>\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><g transform=\"rotate(-10 195 605)\"><rect x=\"110\" y=\"520\" width=\"170\" height=\"170\" rx=\"18\" class=\"tn ink\" /><path d=\"M140 570 H250 M140 605 H240 M140 640 H200\" class=\"ln\" style=\"stroke-width:4px\" /></g></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><g transform=\"rotate(9 615 675)\"><rect x=\"540\" y=\"600\" width=\"150\" height=\"150\" rx=\"18\" class=\"tr\" /><path d=\"M570 645 H660 M570 680 H640\" class=\"ln\" style=\"stroke-width:4px\" /></g></g>\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\"><g transform=\"rotate(-5 380 680)\"><path d=\"M320 615 H410 L445 650 V750 H320 Z\" class=\"bx ink\" /><path d=\"M410 615 V650 H445 M345 680 H420 M345 712 H405\" class=\"ln ink\" style=\"stroke-width:4px\" /></g></g>\n<text x=\"400\" y=\"830\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b6}}\">{{t1}}</text>\n<path d=\"M800 80 V820\" class=\"ln ink\" data-a=\"draw@{{b7}}\" data-s=\"whoosh\" />\n<text x=\"1200\" y=\"140\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b8}}\">{{t2}}</text>\n<rect x=\"860\" y=\"200\" width=\"680\" height=\"610\" rx=\"28\" class=\"bx ink\" data-a=\"pop@{{b9}}\" data-s=\"pop\" />\n<g data-a=\"pop@{{b10}}\"><rect x=\"900\" y=\"240\" width=\"180\" height=\"150\" rx=\"20\" class=\"tr\" /><text x=\"990\" y=\"322\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"800\" class=\"t\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text><text x=\"990\" y=\"365\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"600\" class=\"tm\">{{t3}}</text></g>\n<g data-a=\"pop@{{b11}}\"><rect x=\"1110\" y=\"240\" width=\"180\" height=\"150\" rx=\"20\" class=\"tr\" /><text x=\"1200\" y=\"322\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"800\" class=\"t\" data-count=\"{{c1}}@{{c1a}}@{{c1d}}@{{c1f}}\">{{c1f}}</text><text x=\"1200\" y=\"365\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"600\" class=\"tm\">{{t4}}</text></g>\n<g data-a=\"pop@{{b12}}\"><rect x=\"1320\" y=\"240\" width=\"180\" height=\"150\" rx=\"20\" class=\"tr\" /><text x=\"1410\" y=\"322\" text-anchor=\"middle\" font-size=\"56\" font-weight=\"800\" class=\"t\" data-count=\"{{c2}}@{{c2a}}@{{c2d}}@{{c2f}}\">{{c2f}}</text><text x=\"1410\" y=\"365\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"600\" class=\"tm\">{{t5}}</text></g>\n<text x=\"900\" y=\"455\" font-size=\"28\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b13}}\">{{t6}}</text>\n<rect x=\"900\" y=\"670\" width=\"80\" height=\"100\" rx=\"12\" class=\"tn\" style=\"transform-origin:center bottom\" data-a=\"k@{{b14}}\" data-d=\"500\" data-k=\"[{&quot;transform&quot;:&quot;scaleY(0)&quot;},{&quot;transform&quot;:&quot;scaleY(1)&quot;}]\" />\n<rect x=\"1025\" y=\"620\" width=\"80\" height=\"150\" rx=\"12\" class=\"tn\" style=\"transform-origin:center bottom\" data-a=\"k@{{b15}}\" data-d=\"500\" data-k=\"[{&quot;transform&quot;:&quot;scaleY(0)&quot;},{&quot;transform&quot;:&quot;scaleY(1)&quot;}]\" />\n<rect x=\"1150\" y=\"640\" width=\"80\" height=\"130\" rx=\"12\" class=\"tn\" style=\"transform-origin:center bottom\" data-a=\"k@{{b16}}\" data-d=\"500\" data-k=\"[{&quot;transform&quot;:&quot;scaleY(0)&quot;},{&quot;transform&quot;:&quot;scaleY(1)&quot;}]\" />\n<rect x=\"1275\" y=\"560\" width=\"80\" height=\"210\" rx=\"12\" class=\"tn\" style=\"transform-origin:center bottom\" data-a=\"k@{{b17}}\" data-d=\"500\" data-k=\"[{&quot;transform&quot;:&quot;scaleY(0)&quot;},{&quot;transform&quot;:&quot;scaleY(1)&quot;}]\" />\n<rect x=\"1400\" y=\"510\" width=\"80\" height=\"260\" rx=\"12\" class=\"ab\" style=\"transform-origin:center bottom;stroke:none\" data-a=\"k@{{b18}}\" data-d=\"500\" data-s=\"ding\" data-k=\"[{&quot;transform&quot;:&quot;scaleY(0)&quot;},{&quot;transform&quot;:&quot;scaleY(1)&quot;}]\" />\n</svg>"
} satisfies CardDef;

export default card;
