import type {CardDef} from '../types';

const card = {
  "type": "aiChat",
  "name": "AI chat",
  "look": "You ask. The AI types, then answers in pops.",
  "section": "Screens and AI tools",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.85,
  "stillMs": 3360,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "AI helper",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Can you sort my leads?",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Done! 48 new leads.",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "12 are hot. I tagged them.",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Want me to email them?",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Message AI",
      "role": "text"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b1",
      "ms": 900.0,
      "fx": "k",
      "durMs": 1000.0
    },
    {
      "id": "b2",
      "ms": 1900.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 2400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 2900.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"AI chat: you ask the AI to sort your leads, it types, then replies in three bubbles\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<rect x=\"300\" y=\"60\" width=\"1000\" height=\"780\" rx=\"32\" class=\"bx ink\" />\n<circle cx=\"365\" cy=\"115\" r=\"28\" class=\"ab ink\" />\n<text x=\"410\" y=\"128\" font-size=\"38\" font-weight=\"800\" class=\"t\">{{t0}}</text>\n<rect x=\"300\" y=\"168\" width=\"1000\" height=\"3\" class=\"tr\" />\n<g data-a=\"pop@{{b0}}\" data-s=\"pop\"><rect x=\"620\" y=\"210\" width=\"620\" height=\"100\" rx=\"28\" class=\"ab ink\" /><text x=\"1200\" y=\"274\" text-anchor=\"end\" font-size=\"40\" font-weight=\"600\" class=\"to\">{{t1}}</text></g>\n<g data-a=\"k@{{b1}}\" data-d=\"1000\" data-k=\"[{&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.1},{&quot;opacity&quot;:1,&quot;offset&quot;:0.85},{&quot;opacity&quot;:0}]\"><rect x=\"360\" y=\"350\" width=\"170\" height=\"90\" rx=\"28\" class=\"tr\" /><circle cx=\"405\" cy=\"395\" r=\"11\" class=\"tm\" /><circle cx=\"445\" cy=\"395\" r=\"11\" class=\"tm\" /><circle cx=\"485\" cy=\"395\" r=\"11\" class=\"tm\" /></g>\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><rect x=\"360\" y=\"350\" width=\"560\" height=\"100\" rx=\"28\" class=\"tr\" /><text x=\"400\" y=\"414\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t2}}</text></g>\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><rect x=\"360\" y=\"475\" width=\"720\" height=\"100\" rx=\"28\" class=\"tr\" /><text x=\"400\" y=\"539\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t3}}</text></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"ding\"><rect x=\"360\" y=\"600\" width=\"620\" height=\"100\" rx=\"28\" class=\"tr\" /><text x=\"400\" y=\"664\" font-size=\"40\" font-weight=\"600\" class=\"t\">{{t4}}</text></g>\n<rect x=\"340\" y=\"745\" width=\"920\" height=\"64\" rx=\"32\" class=\"bx ink\" style=\"stroke-width:3px\" />\n<text x=\"380\" y=\"787\" font-size=\"28\" class=\"tm\">{{t5}}</text>\n<circle cx=\"1222\" cy=\"777\" r=\"22\" class=\"ab ink\" /><path d=\"M1222 789 V766 M1212 775 L1222 765 L1232 775\" class=\"lo\" style=\"stroke-width:3px\" />\n</svg>"
} satisfies CardDef;

export default card;
