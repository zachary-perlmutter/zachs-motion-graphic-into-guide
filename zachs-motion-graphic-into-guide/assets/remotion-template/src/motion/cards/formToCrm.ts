import type {CardDef} from '../types';

const card = {
  "type": "formToCrm",
  "name": "Form to CRM",
  "look": "Someone fills a form. A new lead card shows up in the CRM.",
  "section": "Screens and AI tools",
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
      "def": "New lead, no typing",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Contact us",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Name",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Sara Lee",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Email",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "sara@shop.co",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Submit",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "CRM",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "Sara Lee",
      "role": "text"
    },
    {
      "id": "t9",
      "def": "sara@shop.co",
      "role": "text"
    },
    {
      "id": "t10",
      "def": "New lead",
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
      "fx": "fade",
      "durMs": 300.0
    },
    {
      "id": "b2",
      "ms": 800.0,
      "fx": "fade",
      "durMs": 300.0
    },
    {
      "id": "b3",
      "ms": 1400.0,
      "fx": "k",
      "durMs": 300.0
    },
    {
      "id": "b4",
      "ms": 1400.0,
      "fx": "ripple",
      "durMs": 600.0
    },
    {
      "id": "b5",
      "ms": 700.0,
      "fx": "k",
      "durMs": 700.0
    },
    {
      "id": "b6",
      "ms": 1500.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b7",
      "ms": 300.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b8",
      "ms": 400.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b9",
      "ms": 2450.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b10",
      "ms": 2800.0,
      "fx": "draw",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"A web form is submitted, a dot travels to the CRM window, and a new lead card appears\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><path id=\"p5-f2c\" d=\"M700 500 H900\" fill=\"none\" />\n<rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"130\" text-anchor=\"middle\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<rect x=\"120\" y=\"200\" width=\"560\" height=\"600\" rx=\"28\" class=\"bx ink\" />\n<text x=\"160\" y=\"265\" font-size=\"36\" font-weight=\"800\" class=\"t\">{{t1}}</text>\n<rect x=\"120\" y=\"295\" width=\"560\" height=\"3\" class=\"tr\" />\n<text x=\"160\" y=\"350\" font-size=\"26\" font-weight=\"600\" class=\"tm\">{{t2}}</text>\n<rect x=\"160\" y=\"365\" width=\"480\" height=\"72\" rx=\"16\" fill=\"#f4f4f6\" stroke=\"#dcdcdf\" stroke-width=\"2\" />\n<text x=\"185\" y=\"412\" font-size=\"32\" font-weight=\"600\" fill=\"#0b0b0b\" data-a=\"fade@{{b1}}\" data-d=\"300\" data-s=\"tick\">{{t3}}</text>\n<text x=\"160\" y=\"480\" font-size=\"26\" font-weight=\"600\" class=\"tm\">{{t4}}</text>\n<rect x=\"160\" y=\"495\" width=\"480\" height=\"72\" rx=\"16\" fill=\"#f4f4f6\" stroke=\"#dcdcdf\" stroke-width=\"2\" />\n<text x=\"185\" y=\"542\" font-size=\"32\" font-weight=\"600\" fill=\"#0b0b0b\" data-a=\"fade@{{b2}}\" data-d=\"300\" data-s=\"tick\">{{t5}}</text>\n<g data-a=\"k@{{b3}}\" data-d=\"300\" data-k=\"[{&quot;transform&quot;:&quot;scale(1)&quot;},{&quot;transform&quot;:&quot;scale(.94)&quot;},{&quot;transform&quot;:&quot;scale(1)&quot;}]\"><rect x=\"160\" y=\"600\" width=\"480\" height=\"90\" rx=\"22\" class=\"ab ink\" /><text x=\"400\" y=\"658\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"800\" class=\"to\">{{t6}}</text></g>\n<circle cx=\"400\" cy=\"645\" r=\"50\" fill=\"none\" stroke=\"#0b0b0b\" stroke-width=\"6\" data-a=\"ripple@{{b4}}\" data-s=\"click\" />\n<path d=\"M0 0 L0 44 L12 33 L20 52 L28 48 L20 30 L36 30 Z\" fill=\"#0b0b0b\" stroke=\"#fff\" stroke-width=\"3\" stroke-linejoin=\"round\" data-a=\"k@{{b5}}\" data-d=\"700\" data-k=\"[{&quot;transform&quot;:&quot;translate(600px,770px)&quot;},{&quot;transform&quot;:&quot;translate(560px,650px)&quot;}]\" />\n<path d=\"M700 500 H895 M870 476 L898 500 L870 524\" class=\"ln ink\" data-a=\"draw@{{b6}}\" data-s=\"whoosh\" />\n<circle r=\"18\" cx=\"700\" cy=\"500\" class=\"ab\" data-along=\"p5-f2c@1700@700\" />\n<rect x=\"920\" y=\"200\" width=\"560\" height=\"600\" rx=\"28\" class=\"bx ink\" />\n<text x=\"960\" y=\"265\" font-size=\"36\" font-weight=\"800\" class=\"t\">{{t7}}</text>\n<rect x=\"920\" y=\"295\" width=\"560\" height=\"3\" class=\"tr\" />\n<g data-a=\"fade@{{b7}}\"><rect x=\"960\" y=\"560\" width=\"480\" height=\"90\" rx=\"18\" class=\"tr\" /><circle cx=\"1005\" cy=\"605\" r=\"20\" class=\"sb\" /><rect x=\"1045\" y=\"596\" width=\"220\" height=\"18\" rx=\"9\" class=\"sb\" /></g>\n<g data-a=\"fade@{{b8}}\"><rect x=\"960\" y=\"670\" width=\"480\" height=\"90\" rx=\"18\" class=\"tr\" /><circle cx=\"1005\" cy=\"715\" r=\"20\" class=\"sb\" /><rect x=\"1045\" y=\"706\" width=\"180\" height=\"18\" rx=\"9\" class=\"sb\" /></g>\n<g data-a=\"pop@{{b9}}\" data-s=\"ding\">\n  <rect x=\"960\" y=\"320\" width=\"480\" height=\"210\" rx=\"24\" class=\"bx ink\" />\n  <path d=\"M985 440 Q988 412 1020 408 Q1052 412 1055 440 Z\" class=\"ab ink\" /><circle cx=\"1020\" cy=\"386\" r=\"22\" class=\"ab ink\" />\n  <text x=\"1085\" y=\"395\" font-size=\"38\" font-weight=\"800\" class=\"t\">{{t8}}</text>\n  <text x=\"1085\" y=\"438\" font-size=\"28\" class=\"tm\">{{t9}}</text>\n  <rect x=\"1085\" y=\"460\" width=\"190\" height=\"50\" rx=\"25\" class=\"ab\" /><text x=\"1180\" y=\"494\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"800\" class=\"to\">{{t10}}</text>\n</g>\n<rect x=\"960\" y=\"320\" width=\"480\" height=\"210\" rx=\"24\" class=\"la ink\" style=\"stroke-width:6px\" data-a=\"draw@{{b10}}\" />\n</svg>"
} satisfies CardDef;

export default card;
