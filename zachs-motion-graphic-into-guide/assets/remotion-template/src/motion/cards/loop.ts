import type {CardDef} from '../types';

const card = {
  "type": "loop",
  "name": "Loop",
  "look": "Steps go around and repeat for every row.",
  "section": "How automations work",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 10.2,
  "stillMs": 9720,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "A loop repeats the steps",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Get row",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Write email",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Send it",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Next row",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "emails sent",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 50.0,
      "from": 0.0,
      "atMs": 2700.0,
      "durMs": 7000.0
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
      "ms": 1700.0,
      "fx": "draw",
      "durMs": 500.0
    },
    {
      "id": "b2",
      "ms": 1950.0,
      "fx": "draw",
      "durMs": 500.0
    },
    {
      "id": "b3",
      "ms": 2200.0,
      "fx": "draw",
      "durMs": 500.0
    },
    {
      "id": "b4",
      "ms": 2450.0,
      "fx": "draw",
      "durMs": 500.0
    },
    {
      "id": "b5",
      "ms": 900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1100.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 1300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 1500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 1800.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b10",
      "ms": 1900.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Loop: get row, write email, send it, next row, going around until 50 emails are sent\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"130\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path id=\"p1-ring\" d=\"M800 260 A260 260 0 0 1 800 780 A260 260 0 0 1 800 260 A260 260 0 0 1 800 780 A260 260 0 0 1 800 260\" fill=\"none\" />\n<path d=\"M943 303 A260 260 0 0 1 1050 449 M1031 431 L1050 449 L1057 424\" class=\"la ink\" style=\"stroke-width:5px\" data-a=\"draw@{{b1}}\" data-d=\"500\" />\n<path d=\"M1050 591 A260 260 0 0 1 943 737 M954 713 L943 737 L969 736\" class=\"la ink\" style=\"stroke-width:5px\" data-a=\"draw@{{b2}}\" data-d=\"500\" />\n<path d=\"M657 737 A260 260 0 0 1 550 591 M569 609 L550 591 L543 616\" class=\"la ink\" style=\"stroke-width:5px\" data-a=\"draw@{{b3}}\" data-d=\"500\" />\n<path d=\"M550 449 A260 260 0 0 1 657 303 M646 327 L657 303 L631 304\" class=\"la ink\" style=\"stroke-width:5px\" data-a=\"draw@{{b4}}\" data-d=\"500\" />\n<circle r=\"18\" cx=\"800\" cy=\"260\" class=\"ab\" data-along=\"p1-ring@2700@7000\" />\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\"><rect x=\"685\" y=\"217\" width=\"230\" height=\"86\" rx=\"24\" class=\"bx ink\" /><text x=\"800\" y=\"272\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" class=\"t\">{{t1}}</text></g>\n<g data-a=\"pop@{{b6}}\" data-s=\"pop\"><rect x=\"926\" y=\"477\" width=\"268\" height=\"86\" rx=\"24\" class=\"ab ink\" /><text x=\"1060\" y=\"532\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" class=\"to\">{{t2}}</text></g>\n<g data-a=\"pop@{{b7}}\" data-s=\"pop\"><rect x=\"685\" y=\"737\" width=\"230\" height=\"86\" rx=\"24\" class=\"bx ink\" /><text x=\"800\" y=\"792\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" class=\"t\">{{t3}}</text></g>\n<g data-a=\"pop@{{b8}}\" data-s=\"pop\"><rect x=\"415\" y=\"477\" width=\"250\" height=\"86\" rx=\"24\" class=\"bx ink\" /><text x=\"540\" y=\"532\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"700\" class=\"t\">{{t4}}</text></g>\n<text x=\"800\" y=\"540\" text-anchor=\"middle\" font-size=\"120\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b9}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<text x=\"800\" y=\"600\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b10}}\">{{t5}}</text>\n</svg>"
} satisfies CardDef;

export default card;
