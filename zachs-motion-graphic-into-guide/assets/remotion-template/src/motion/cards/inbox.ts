import type {CardDef} from '../types';

const card = {
  "type": "inbox",
  "name": "Inbox sorter",
  "look": "Each email flies into the right folder.",
  "section": "Screens and AI tools",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.55,
  "stillMs": 4040,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "AI sorts your inbox",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Inbox",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Leads",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Support",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Bills",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Need a price quote",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Login not working",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "Invoice #2041",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "Book a demo call",
      "role": "text"
    },
    {
      "id": "t9",
      "def": "All sorted",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 2.0,
      "from": 0.0,
      "atMs": 1500.0,
      "durMs": 900.0
    },
    {
      "id": "c1",
      "to": 1.0,
      "from": 0.0,
      "atMs": 2700.0,
      "durMs": 200.0
    },
    {
      "id": "c2",
      "to": 1.0,
      "from": 0.0,
      "atMs": 3300.0,
      "durMs": 200.0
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
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 450.0,
      "fx": "pop",
      "durMs": 450.0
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
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b5",
      "ms": 2100.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b6",
      "ms": 2700.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b7",
      "ms": 1500.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b8",
      "ms": 3600.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Email inbox: four emails fly into Leads, Support and Bills folders\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"130\" text-anchor=\"middle\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<rect x=\"120\" y=\"200\" width=\"560\" height=\"620\" rx=\"28\" class=\"tr\" />\n<text x=\"160\" y=\"262\" font-size=\"40\" font-weight=\"800\" class=\"t\">{{t1}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><rect x=\"1000\" y=\"215\" width=\"150\" height=\"50\" rx=\"14\" class=\"ab ink\" /><rect x=\"1000\" y=\"240\" width=\"420\" height=\"130\" rx=\"24\" class=\"bx ink\" /><text x=\"1045\" y=\"322\" font-size=\"44\" font-weight=\"800\" class=\"t\">{{t2}}</text><text x=\"1375\" y=\"322\" text-anchor=\"end\" font-size=\"48\" font-weight=\"800\" class=\"tm\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text></g>\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><rect x=\"1000\" y=\"415\" width=\"150\" height=\"50\" rx=\"14\" class=\"ab ink\" /><rect x=\"1000\" y=\"440\" width=\"420\" height=\"130\" rx=\"24\" class=\"bx ink\" /><text x=\"1045\" y=\"522\" font-size=\"44\" font-weight=\"800\" class=\"t\">{{t3}}</text><text x=\"1375\" y=\"522\" text-anchor=\"end\" font-size=\"48\" font-weight=\"800\" class=\"tm\" data-count=\"{{c1}}@{{c1a}}@{{c1d}}@{{c1f}}\">{{c1f}}</text></g>\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><rect x=\"1000\" y=\"615\" width=\"150\" height=\"50\" rx=\"14\" class=\"ab ink\" /><rect x=\"1000\" y=\"640\" width=\"420\" height=\"130\" rx=\"24\" class=\"bx ink\" /><text x=\"1045\" y=\"722\" font-size=\"44\" font-weight=\"800\" class=\"t\">{{t4}}</text><text x=\"1375\" y=\"722\" text-anchor=\"end\" font-size=\"48\" font-weight=\"800\" class=\"tm\" data-count=\"{{c2}}@{{c2a}}@{{c2d}}@{{c2f}}\">{{c2f}}</text></g>\n<g data-a=\"k@{{b4}}\" data-d=\"700\" data-s=\"whoosh\" data-k=\"[{&quot;transform&quot;:&quot;translate(0px,0px) scale(1)&quot;,&quot;opacity&quot;:1},{&quot;transform&quot;:&quot;translate(0px,0px) scale(1)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.2},{&quot;transform&quot;:&quot;translate(810px,-40px) scale(.4)&quot;,&quot;opacity&quot;:0}]\"><rect x=\"160\" y=\"300\" width=\"480\" height=\"90\" rx=\"18\" class=\"bx ink\" /><circle cx=\"210\" cy=\"345\" r=\"20\" class=\"ab\" /><text x=\"250\" y=\"357\" font-size=\"32\" font-weight=\"600\" class=\"t\">{{t5}}</text></g>\n<g data-a=\"k@{{b5}}\" data-d=\"700\" data-s=\"whoosh\" data-k=\"[{&quot;transform&quot;:&quot;translate(0px,0px) scale(1)&quot;,&quot;opacity&quot;:1},{&quot;transform&quot;:&quot;translate(0px,0px) scale(1)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.2},{&quot;transform&quot;:&quot;translate(810px,50px) scale(.4)&quot;,&quot;opacity&quot;:0}]\"><rect x=\"160\" y=\"410\" width=\"480\" height=\"90\" rx=\"18\" class=\"bx ink\" /><circle cx=\"210\" cy=\"455\" r=\"20\" class=\"ab\" /><text x=\"250\" y=\"467\" font-size=\"32\" font-weight=\"600\" class=\"t\">{{t6}}</text></g>\n<g data-a=\"k@{{b6}}\" data-d=\"700\" data-s=\"whoosh\" data-k=\"[{&quot;transform&quot;:&quot;translate(0px,0px) scale(1)&quot;,&quot;opacity&quot;:1},{&quot;transform&quot;:&quot;translate(0px,0px) scale(1)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.2},{&quot;transform&quot;:&quot;translate(810px,140px) scale(.4)&quot;,&quot;opacity&quot;:0}]\"><rect x=\"160\" y=\"520\" width=\"480\" height=\"90\" rx=\"18\" class=\"bx ink\" /><circle cx=\"210\" cy=\"565\" r=\"20\" class=\"ab\" /><text x=\"250\" y=\"577\" font-size=\"32\" font-weight=\"600\" class=\"t\">{{t7}}</text></g>\n<g data-a=\"k@{{b7}}\" data-d=\"700\" data-s=\"whoosh\" data-k=\"[{&quot;transform&quot;:&quot;translate(0px,0px) scale(1)&quot;,&quot;opacity&quot;:1},{&quot;transform&quot;:&quot;translate(0px,0px) scale(1)&quot;,&quot;opacity&quot;:1,&quot;offset&quot;:0.2},{&quot;transform&quot;:&quot;translate(810px,-370px) scale(.4)&quot;,&quot;opacity&quot;:0}]\"><rect x=\"160\" y=\"630\" width=\"480\" height=\"90\" rx=\"18\" class=\"bx ink\" /><circle cx=\"210\" cy=\"675\" r=\"20\" class=\"ab\" /><text x=\"250\" y=\"687\" font-size=\"32\" font-weight=\"600\" class=\"t\">{{t8}}</text></g>\n<g data-a=\"pop@{{b8}}\" data-s=\"ding\"><rect x=\"230\" y=\"470\" width=\"340\" height=\"90\" rx=\"45\" class=\"ab ink\" /><text x=\"400\" y=\"528\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"to\">{{t9}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
