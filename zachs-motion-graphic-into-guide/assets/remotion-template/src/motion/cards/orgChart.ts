import type {CardDef} from '../types';

const card = {
  "type": "orgChart",
  "name": "Org chart",
  "look": "Who does what. AI agents and people side by side.",
  "section": "Your first picks",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.0,
  "stillMs": 3520,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Who does what",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "You",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Sales",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Operations",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Marketing",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "AI agent",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Closer",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "AI agent",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "Assistant",
      "role": "text"
    },
    {
      "id": "t9",
      "def": "AI agent",
      "role": "text"
    },
    {
      "id": "t10",
      "def": "Editor",
      "role": "text"
    },
    {
      "id": "t11",
      "def": "AI",
      "role": "text"
    },
    {
      "id": "t12",
      "def": "Person",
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
      "ms": 700.0,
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
      "ms": 1150.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 1300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1600.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b7",
      "ms": 1950.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 2050.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 2200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 2300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b11",
      "ms": 2450.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b12",
      "ms": 2550.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b13",
      "ms": 3000.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Org chart: you at top, then sales, operations and marketing, each with an AI agent and a person\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"110\" text-anchor=\"middle\" font-size=\"58\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><rect x=\"650\" y=\"160\" width=\"300\" height=\"110\" rx=\"22\" class=\"ab ink\" /><text x=\"800\" y=\"232\" text-anchor=\"middle\" font-size=\"48\" font-weight=\"800\" class=\"to\">{{t1}}</text></g>\n<path d=\"M800 270 V325 M300 380 V325 H1300 V380 M800 325 V380\" class=\"ln ink\" style=\"stroke-width:4px\" data-a=\"draw@{{b2}}\" />\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><rect x=\"150\" y=\"380\" width=\"300\" height=\"100\" rx=\"20\" class=\"bx ink\" /><text x=\"300\" y=\"444\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" class=\"t\">{{t2}}</text></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><rect x=\"650\" y=\"380\" width=\"300\" height=\"100\" rx=\"20\" class=\"bx ink\" /><text x=\"800\" y=\"444\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" class=\"t\">{{t3}}</text></g>\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\"><rect x=\"1150\" y=\"380\" width=\"300\" height=\"100\" rx=\"20\" class=\"bx ink\" /><text x=\"1300\" y=\"444\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" class=\"t\">{{t4}}</text></g>\n<path d=\"M300 480 V520 M180 560 V520 H420 V560 M800 480 V520 M680 560 V520 H920 V560 M1300 480 V520 M1180 560 V520 H1420 V560\" class=\"ln ink\" style=\"stroke-width:4px\" data-a=\"draw@{{b6}}\" />\n<g data-a=\"pop@{{b7}}\" data-s=\"pop\"><rect x=\"80\" y=\"560\" width=\"200\" height=\"90\" rx=\"18\" class=\"ab ink\" /><text x=\"180\" y=\"617\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" class=\"to\">{{t5}}</text></g>\n<g data-a=\"pop@{{b8}}\"><rect x=\"320\" y=\"560\" width=\"200\" height=\"90\" rx=\"18\" class=\"bx ink\" /><text x=\"420\" y=\"617\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"600\" class=\"t\">{{t6}}</text></g>\n<g data-a=\"pop@{{b9}}\" data-s=\"pop\"><rect x=\"580\" y=\"560\" width=\"200\" height=\"90\" rx=\"18\" class=\"ab ink\" /><text x=\"680\" y=\"617\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" class=\"to\">{{t7}}</text></g>\n<g data-a=\"pop@{{b10}}\"><rect x=\"820\" y=\"560\" width=\"200\" height=\"90\" rx=\"18\" class=\"bx ink\" /><text x=\"920\" y=\"617\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"600\" class=\"t\">{{t8}}</text></g>\n<g data-a=\"pop@{{b11}}\" data-s=\"pop\"><rect x=\"1080\" y=\"560\" width=\"200\" height=\"90\" rx=\"18\" class=\"ab ink\" /><text x=\"1180\" y=\"617\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" class=\"to\">{{t9}}</text></g>\n<g data-a=\"pop@{{b12}}\"><rect x=\"1320\" y=\"560\" width=\"200\" height=\"90\" rx=\"18\" class=\"bx ink\" /><text x=\"1420\" y=\"617\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"600\" class=\"t\">{{t10}}</text></g>\n<g data-a=\"fade@{{b13}}\"><rect x=\"590\" y=\"755\" width=\"36\" height=\"36\" rx=\"8\" class=\"ab\" /><text x=\"640\" y=\"785\" font-size=\"32\" class=\"tm\">{{t11}}</text><rect x=\"760\" y=\"755\" width=\"36\" height=\"36\" rx=\"8\" class=\"bx\" style=\"stroke-width:3px\" /><text x=\"810\" y=\"785\" font-size=\"32\" class=\"tm\">{{t12}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
