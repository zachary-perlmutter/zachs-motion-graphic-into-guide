import type {CardDef} from '../types';

const card = {
  "type": "promptBox",
  "name": "Prompt box",
  "look": "The prompt shows up a few words at a time. Then Send.",
  "section": "Screens and AI tools",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.9,
  "stillMs": 3400,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Write a clear prompt",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Prompt",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Read each new email,",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "find the hot leads,",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "and write a short reply.",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Send",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Sent to AI",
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
      "ms": 200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b3",
      "ms": 600.0,
      "fx": "fade",
      "durMs": 300.0
    },
    {
      "id": "b4",
      "ms": 1000.0,
      "fx": "fade",
      "durMs": 300.0
    },
    {
      "id": "b5",
      "ms": 1400.0,
      "fx": "fade",
      "durMs": 300.0
    },
    {
      "id": "b6",
      "ms": 2550.0,
      "fx": "k",
      "durMs": 300.0
    },
    {
      "id": "b7",
      "ms": 2550.0,
      "fx": "ripple",
      "durMs": 600.0
    },
    {
      "id": "b8",
      "ms": 1700.0,
      "fx": "k",
      "durMs": 800.0
    },
    {
      "id": "b9",
      "ms": 2950.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Prompt box: a prompt appears a few words at a time, then the Send button is clicked\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"170\" text-anchor=\"middle\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<rect x=\"200\" y=\"260\" width=\"1200\" height=\"420\" rx=\"32\" class=\"bx ink\" data-a=\"pop@{{b1}}\" data-s=\"pop\" />\n<text x=\"260\" y=\"330\" font-size=\"30\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b2}}\">{{t1}}</text>\n<text x=\"260\" y=\"410\" font-size=\"48\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b3}}\" data-d=\"300\" data-s=\"tick\">{{t2}}</text>\n<text x=\"260\" y=\"480\" font-size=\"48\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b4}}\" data-d=\"300\" data-s=\"tick\">{{t3}}</text>\n<text x=\"260\" y=\"550\" font-size=\"48\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b5}}\" data-d=\"300\" data-s=\"tick\">{{t4}}</text>\n<g data-a=\"k@{{b6}}\" data-d=\"300\" data-k=\"[{&quot;transform&quot;:&quot;scale(1)&quot;},{&quot;transform&quot;:&quot;scale(.92)&quot;},{&quot;transform&quot;:&quot;scale(1)&quot;}]\"><rect x=\"1100\" y=\"580\" width=\"240\" height=\"74\" rx=\"37\" class=\"ab ink\" /><text x=\"1220\" y=\"630\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"800\" class=\"to\">{{t5}}</text></g>\n<circle cx=\"1220\" cy=\"617\" r=\"50\" fill=\"none\" stroke=\"#0b0b0b\" stroke-width=\"6\" data-a=\"ripple@{{b7}}\" data-s=\"click\" />\n<path d=\"M0 0 L0 44 L12 33 L20 52 L28 48 L20 30 L36 30 Z\" fill=\"#0b0b0b\" stroke=\"#fff\" stroke-width=\"3\" stroke-linejoin=\"round\" data-a=\"k@{{b8}}\" data-d=\"800\" data-k=\"[{&quot;transform&quot;:&quot;translate(900px,820px)&quot;},{&quot;transform&quot;:&quot;translate(1285px,614px)&quot;}]\" />\n<g data-a=\"pop@{{b9}}\" data-s=\"ding\"><rect x=\"610\" y=\"720\" width=\"380\" height=\"90\" rx=\"45\" class=\"ab ink\" /><path d=\"M650 765 L667 782 L695 750\" class=\"lo\" /><text x=\"710\" y=\"778\" font-size=\"40\" font-weight=\"800\" class=\"to\">{{t6}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
