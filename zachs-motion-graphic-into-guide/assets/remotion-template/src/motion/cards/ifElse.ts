import type {CardDef} from '../types';

const card = {
  "type": "ifElse",
  "name": "If / else branch",
  "look": "One question splits the flow two ways.",
  "section": "How automations work",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 5.05,
  "stillMs": 4560,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "If / else: pick a path",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "New lead",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Hot lead?",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Yes",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "No",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Book a call",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Send guide",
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
      "ms": 1600.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 1600.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b4",
      "ms": 400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 1100.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1900.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 1900.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b8",
      "ms": 2100.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 2300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 4100.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"If else branch: a new lead hits a hot lead question, yes books a call, no sends a guide\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"150\" text-anchor=\"middle\" font-size=\"62\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path id=\"p1-yes\" d=\"M410 470 H990 V300 H1100\" fill=\"none\" />\n<circle r=\"18\" cx=\"410\" cy=\"470\" class=\"ab\" data-along=\"p1-yes@2700@1400\" />\n<path d=\"M420 470 H535 M510 448 L537 470 L510 492\" class=\"ln ink\" data-a=\"draw@{{b1}}\" data-s=\"whoosh\" />\n<path d=\"M890 470 H990 V300 H1085 M1060 278 L1087 300 L1060 322\" class=\"ln ink\" data-a=\"draw@{{b2}}\" />\n<path d=\"M990 470 V640 H1085 M1060 618 L1087 640 L1060 662\" class=\"ln ink\" data-a=\"draw@{{b3}}\" />\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><rect x=\"110\" y=\"400\" width=\"300\" height=\"140\" rx=\"28\" class=\"bx ink\" /><text x=\"260\" y=\"484\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" class=\"t\">{{t1}}</text></g>\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\"><path d=\"M720 320 L890 470 L720 620 L550 470 Z\" class=\"ab ink\" /><text x=\"720\" y=\"484\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"800\" class=\"to\">{{t2}}</text></g>\n<text x=\"1012\" y=\"400\" font-size=\"36\" font-weight=\"700\" class=\"t\" data-a=\"fade@{{b6}}\">{{t3}}</text>\n<text x=\"1012\" y=\"580\" font-size=\"36\" font-weight=\"700\" class=\"t\" data-a=\"fade@{{b7}}\">{{t4}}</text>\n<g data-a=\"pop@{{b8}}\" data-s=\"pop\"><rect x=\"1100\" y=\"230\" width=\"360\" height=\"140\" rx=\"28\" class=\"bx ink\" /><text x=\"1280\" y=\"314\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" class=\"t\">{{t5}}</text></g>\n<g data-a=\"pop@{{b9}}\" data-s=\"pop\"><rect x=\"1100\" y=\"570\" width=\"360\" height=\"140\" rx=\"28\" class=\"bx ink\" /><text x=\"1280\" y=\"654\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" class=\"t\">{{t6}}</text></g>\n<g data-a=\"pop@{{b10}}\" data-s=\"ding\"><circle cx=\"1450\" cy=\"235\" r=\"40\" class=\"ab ink\" /><path d=\"M1430 235 L1445 251 L1472 221\" class=\"lo\" /></g>\n</svg>"
} satisfies CardDef;

export default card;
