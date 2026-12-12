import type {CardDef} from '../types';

const card = {
  "type": "week",
  "name": "Calendar week",
  "look": "Each day fills as its tasks get automated.",
  "section": "Data and numbers",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.5,
  "stillMs": 3000,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Your week on autopilot",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Mon",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Tue",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Wed",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Thu",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Fri",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "tasks done by AI",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 15.0,
      "from": 0.0,
      "atMs": 700.0,
      "durMs": 2300.0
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
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 600.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 820.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 940.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 1100.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 1220.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b11",
      "ms": 1340.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b12",
      "ms": 1500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b13",
      "ms": 1620.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b14",
      "ms": 1740.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b15",
      "ms": 1900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b16",
      "ms": 2020.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b17",
      "ms": 2140.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b18",
      "ms": 2300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b19",
      "ms": 2420.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b20",
      "ms": 2540.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b21",
      "ms": 700.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b22",
      "ms": 700.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Calendar week: Monday to Friday tasks turn blue as AI takes them over\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"170\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\"><text x=\"270\" y=\"290\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t1}}</text><rect x=\"150\" y=\"320\" width=\"240\" height=\"390\" rx=\"24\" class=\"bx ink\" />\n  <rect x=\"180\" y=\"350\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n  <rect x=\"180\" y=\"465\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n  <rect x=\"180\" y=\"580\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n</g>\n<g data-a=\"pop@{{b2}}\"><text x=\"535\" y=\"290\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t2}}</text><rect x=\"415\" y=\"320\" width=\"240\" height=\"390\" rx=\"24\" class=\"bx ink\" />\n  <rect x=\"445\" y=\"350\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n  <rect x=\"445\" y=\"465\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n  <rect x=\"445\" y=\"580\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n</g>\n<g data-a=\"pop@{{b3}}\"><text x=\"800\" y=\"290\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t3}}</text><rect x=\"680\" y=\"320\" width=\"240\" height=\"390\" rx=\"24\" class=\"bx ink\" />\n  <rect x=\"710\" y=\"350\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n  <rect x=\"710\" y=\"465\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n  <rect x=\"710\" y=\"580\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n</g>\n<g data-a=\"pop@{{b4}}\"><text x=\"1065\" y=\"290\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t4}}</text><rect x=\"945\" y=\"320\" width=\"240\" height=\"390\" rx=\"24\" class=\"bx ink\" />\n  <rect x=\"975\" y=\"350\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n  <rect x=\"975\" y=\"465\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n  <rect x=\"975\" y=\"580\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n</g>\n<g data-a=\"pop@{{b5}}\"><text x=\"1330\" y=\"290\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\">{{t5}}</text><rect x=\"1210\" y=\"320\" width=\"240\" height=\"390\" rx=\"24\" class=\"bx ink\" />\n  <rect x=\"1240\" y=\"350\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n  <rect x=\"1240\" y=\"465\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n  <rect x=\"1240\" y=\"580\" width=\"180\" height=\"90\" rx=\"18\" class=\"tr\" />\n</g>\n<g data-a=\"pop@{{b6}}\" data-s=\"pop\"><rect x=\"180\" y=\"350\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M248 395 L264 411 L294 379\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b7}}\"><rect x=\"180\" y=\"465\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M248 510 L264 526 L294 494\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b8}}\"><rect x=\"180\" y=\"580\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M248 625 L264 641 L294 609\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b9}}\" data-s=\"pop\"><rect x=\"445\" y=\"350\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M513 395 L529 411 L559 379\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b10}}\"><rect x=\"445\" y=\"465\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M513 510 L529 526 L559 494\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b11}}\"><rect x=\"445\" y=\"580\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M513 625 L529 641 L559 609\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b12}}\" data-s=\"pop\"><rect x=\"710\" y=\"350\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M778 395 L794 411 L824 379\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b13}}\"><rect x=\"710\" y=\"465\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M778 510 L794 526 L824 494\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b14}}\"><rect x=\"710\" y=\"580\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M778 625 L794 641 L824 609\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b15}}\" data-s=\"pop\"><rect x=\"975\" y=\"350\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M1043 395 L1059 411 L1089 379\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b16}}\"><rect x=\"975\" y=\"465\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M1043 510 L1059 526 L1089 494\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b17}}\"><rect x=\"975\" y=\"580\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M1043 625 L1059 641 L1089 609\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b18}}\" data-s=\"pop\"><rect x=\"1240\" y=\"350\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M1308 395 L1324 411 L1354 379\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b19}}\"><rect x=\"1240\" y=\"465\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M1308 510 L1324 526 L1354 494\" class=\"lo\" /></g>\n<g data-a=\"pop@{{b20}}\"><rect x=\"1240\" y=\"580\" width=\"180\" height=\"90\" rx=\"18\" class=\"ab\" /><path d=\"M1308 625 L1324 641 L1354 609\" class=\"lo\" /></g>\n<text x=\"560\" y=\"810\" text-anchor=\"end\" font-size=\"56\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b21}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<text x=\"575\" y=\"810\" font-size=\"56\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b22}}\">{{t6}}</text>\n</svg>"
} satisfies CardDef;

export default card;
