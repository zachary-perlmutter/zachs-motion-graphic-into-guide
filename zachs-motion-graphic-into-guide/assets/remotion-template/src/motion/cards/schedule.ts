import type {CardDef} from '../types';

const card = {
  "type": "schedule",
  "name": "Schedule",
  "look": "A clock fires the task every Monday on its own.",
  "section": "How automations work",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.45,
  "stillMs": 3960,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Runs every Monday at 9",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "December",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "M",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "T",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "W",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "T",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "F",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "S",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "S",
      "role": "text"
    },
    {
      "id": "t9",
      "def": "9:00 AM",
      "role": "text"
    },
    {
      "id": "t10",
      "def": "Send report",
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
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 1300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 1900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 2500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 3100.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 600.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 1000.0,
      "fx": "k",
      "durMs": 2400.0
    },
    {
      "id": "b8",
      "ms": 600.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 800.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b10",
      "ms": 3500.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Schedule: a calendar lights up every Monday while a clock spins, then the report is sent at 9 AM\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"150\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\">\n  <rect x=\"180\" y=\"250\" width=\"560\" height=\"520\" rx=\"28\" class=\"bx ink\" />\n  <path d=\"M180 350 V278 Q180 250 208 250 H712 Q740 250 740 278 V350 Z\" class=\"ab ink\" />\n  <text x=\"460\" y=\"316\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"to\">{{t1}}</text>\n  <g font-size=\"28\" font-weight=\"600\" text-anchor=\"middle\" class=\"tm\"><text x=\"254\" y=\"405\">{{t2}}</text><text x=\"323\" y=\"405\">{{t3}}</text><text x=\"391\" y=\"405\">{{t4}}</text><text x=\"460\" y=\"405\">{{t5}}</text><text x=\"529\" y=\"405\">{{t6}}</text><text x=\"597\" y=\"405\">{{t7}}</text><text x=\"666\" y=\"405\">{{t8}}</text></g>\n  <g class=\"tr\">\n    <rect x=\"230\" y=\"436\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"299\" y=\"436\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"367\" y=\"436\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"436\" y=\"436\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"505\" y=\"436\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"573\" y=\"436\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"642\" y=\"436\" width=\"48\" height=\"48\" rx=\"10\" />\n    <rect x=\"230\" y=\"511\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"299\" y=\"511\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"367\" y=\"511\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"436\" y=\"511\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"505\" y=\"511\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"573\" y=\"511\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"642\" y=\"511\" width=\"48\" height=\"48\" rx=\"10\" />\n    <rect x=\"230\" y=\"586\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"299\" y=\"586\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"367\" y=\"586\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"436\" y=\"586\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"505\" y=\"586\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"573\" y=\"586\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"642\" y=\"586\" width=\"48\" height=\"48\" rx=\"10\" />\n    <rect x=\"230\" y=\"661\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"299\" y=\"661\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"367\" y=\"661\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"436\" y=\"661\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"505\" y=\"661\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"573\" y=\"661\" width=\"48\" height=\"48\" rx=\"10\" /><rect x=\"642\" y=\"661\" width=\"48\" height=\"48\" rx=\"10\" />\n  </g>\n</g>\n<rect x=\"230\" y=\"436\" width=\"48\" height=\"48\" rx=\"10\" class=\"ab\" style=\"stroke:none\" data-a=\"pop@{{b2}}\" data-s=\"tick\" />\n<rect x=\"230\" y=\"511\" width=\"48\" height=\"48\" rx=\"10\" class=\"ab\" style=\"stroke:none\" data-a=\"pop@{{b3}}\" data-s=\"tick\" />\n<rect x=\"230\" y=\"586\" width=\"48\" height=\"48\" rx=\"10\" class=\"ab\" style=\"stroke:none\" data-a=\"pop@{{b4}}\" data-s=\"tick\" />\n<rect x=\"230\" y=\"661\" width=\"48\" height=\"48\" rx=\"10\" class=\"ab\" style=\"stroke:none\" data-a=\"pop@{{b5}}\" data-s=\"tick\" />\n<g data-a=\"pop@{{b6}}\" data-s=\"pop\">\n  <circle cx=\"1120\" cy=\"430\" r=\"130\" class=\"bx ink\" />\n  <path d=\"M1120 315 V335 M1235 430 H1215 M1120 545 V525 M1005 430 H1025\" class=\"ln ink\" />\n  <path d=\"M1120 430 H1055\" class=\"ln ink\" style=\"stroke-width:10px\" />\n</g>\n<path d=\"M1120 430 V335\" class=\"la ink\" style=\"stroke-width:8px;transform-box:view-box;transform-origin:1120px 430px\" data-a=\"k@{{b7}}\" data-d=\"2400\" data-k=\"[{&quot;transform&quot;:&quot;rotate(0deg)&quot;},{&quot;transform&quot;:&quot;rotate(1440deg)&quot;}]\" />\n<circle cx=\"1120\" cy=\"430\" r=\"12\" class=\"ab\" data-a=\"pop@{{b8}}\" />\n<text x=\"1120\" y=\"640\" text-anchor=\"middle\" font-size=\"48\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b9}}\">{{t9}}</text>\n<g data-a=\"pop@{{b10}}\" data-s=\"ding\"><rect x=\"920\" y=\"680\" width=\"400\" height=\"90\" rx=\"45\" class=\"ab ink\" /><text x=\"1120\" y=\"739\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"to\">{{t10}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
