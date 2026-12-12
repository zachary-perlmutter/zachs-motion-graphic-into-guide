import type {CardDef} from '../types';

const card = {
  "type": "hub",
  "name": "Hub and spoke",
  "look": "One AI in the middle talks to all your apps.",
  "section": "How automations work",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.65,
  "stillMs": 4160,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "One AI, many apps",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "AI",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Email",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "CRM",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Calendar",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Chat",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Sheets",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "Invoices",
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
      "ms": 800.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 2200.0,
      "fx": "ripple",
      "durMs": 600.0
    },
    {
      "id": "b3",
      "ms": 400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 1100.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 1250.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 1550.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 1700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 1850.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 3700.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Hub and spoke: one AI in the middle connects to email, CRM, calendar, chat, sheets and invoices\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"130\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path d=\"M800 500 L1280 500 M800 500 L1040 725 M800 500 L560 725 M800 500 L320 500 M800 500 L560 275 M800 500 L1040 275\" class=\"ln ink\" style=\"stroke-width:4px\" data-a=\"draw@{{b1}}\" />\n<path id=\"p1-sa\" d=\"M800 500 L1280 500\" fill=\"none\" />\n<path id=\"p1-sb\" d=\"M800 500 L1040 725\" fill=\"none\" />\n<path id=\"p1-sc\" d=\"M800 500 L560 725\" fill=\"none\" />\n<path id=\"p1-sd\" d=\"M800 500 L320 500\" fill=\"none\" />\n<path id=\"p1-se\" d=\"M800 500 L560 275\" fill=\"none\" />\n<path id=\"p1-sf\" d=\"M800 500 L1040 275\" fill=\"none\" />\n<circle r=\"14\" cx=\"800\" cy=\"500\" class=\"ab\" data-along=\"p1-sa@2300@800\" />\n<circle r=\"14\" cx=\"800\" cy=\"500\" class=\"ab\" data-along=\"p1-sb@2400@800\" />\n<circle r=\"14\" cx=\"800\" cy=\"500\" class=\"ab\" data-along=\"p1-sc@2500@800\" />\n<circle r=\"14\" cx=\"800\" cy=\"500\" class=\"ab\" data-along=\"p1-sd@2600@800\" />\n<circle r=\"14\" cx=\"800\" cy=\"500\" class=\"ab\" data-along=\"p1-se@2700@800\" />\n<circle r=\"14\" cx=\"800\" cy=\"500\" class=\"ab\" data-along=\"p1-sf@2800@800\" />\n<circle cx=\"800\" cy=\"500\" r=\"130\" class=\"la\" data-a=\"ripple@{{b2}}\" />\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><circle cx=\"800\" cy=\"500\" r=\"110\" class=\"ab ink\" /><text x=\"800\" y=\"532\" text-anchor=\"middle\" font-size=\"90\" font-weight=\"800\" class=\"to\">{{t1}}</text></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><rect x=\"1150\" y=\"450\" width=\"260\" height=\"100\" rx=\"24\" class=\"bx ink\" /><text x=\"1280\" y=\"512\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" class=\"t\">{{t2}}</text></g>\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\"><rect x=\"910\" y=\"675\" width=\"260\" height=\"100\" rx=\"24\" class=\"bx ink\" /><text x=\"1040\" y=\"737\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" class=\"t\">{{t3}}</text></g>\n<g data-a=\"pop@{{b6}}\" data-s=\"pop\"><rect x=\"430\" y=\"675\" width=\"260\" height=\"100\" rx=\"24\" class=\"bx ink\" /><text x=\"560\" y=\"737\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" class=\"t\">{{t4}}</text></g>\n<g data-a=\"pop@{{b7}}\" data-s=\"pop\"><rect x=\"190\" y=\"450\" width=\"260\" height=\"100\" rx=\"24\" class=\"bx ink\" /><text x=\"320\" y=\"512\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" class=\"t\">{{t5}}</text></g>\n<g data-a=\"pop@{{b8}}\" data-s=\"pop\"><rect x=\"430\" y=\"225\" width=\"260\" height=\"100\" rx=\"24\" class=\"bx ink\" /><text x=\"560\" y=\"287\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" class=\"t\">{{t6}}</text></g>\n<g data-a=\"pop@{{b9}}\" data-s=\"pop\"><rect x=\"910\" y=\"225\" width=\"260\" height=\"100\" rx=\"24\" class=\"bx ink\" /><text x=\"1040\" y=\"287\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"700\" class=\"t\">{{t7}}</text></g>\n<g data-a=\"pop@{{b10}}\" data-s=\"ding\"><circle cx=\"890\" cy=\"415\" r=\"36\" class=\"bx ink\" /><path d=\"M872 415 L885 429 L909 402\" class=\"ln\" /></g>\n</svg>"
} satisfies CardDef;

export default card;
