import type {CardDef} from '../types';

const card = {
  "type": "onCamera",
  "name": "You on camera",
  "look": "Name tag and key word just appear.",
  "section": "Your first picks",
  "overlay": true,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 2.8,
  "stillMs": 1760,
  "titleIndex": 3,
  "texts": [
    {
      "id": "t0",
      "def": "Your camera here",
      "role": "text"
    },
    {
      "id": "t1",
      "def": "Zach",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "AI automation",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Save 20 hours",
      "role": "title"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 400.0,
      "fx": "fade",
      "durMs": 250.0
    },
    {
      "id": "b1",
      "ms": 1600.0,
      "fx": "fade",
      "durMs": 150.0
    },
    {
      "id": "b2",
      "ms": 1600.0,
      "fx": "fade",
      "durMs": 150.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Talking head with a name tag and a key word\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" fill=\"#2b2f35\" data-livehide=\"1\" />\n<text x=\"60\" y=\"84\" font-size=\"30\" fill=\"#8a9099\" data-livehide=\"1\">{{t0}}</text>\n<circle cx=\"800\" cy=\"350\" r=\"150\" fill=\"#4a5059\" data-livehide=\"1\" /><path d=\"M470 900 Q490 590 800 570 Q1110 590 1130 900 Z\" fill=\"#4a5059\" data-livehide=\"1\" />\n<g data-a=\"fade@{{b0}}\" data-d=\"250\">\n  <rect x=\"70\" y=\"700\" width=\"500\" height=\"120\" rx=\"24\" fill=\"#fff\" class=\"ink\" stroke=\"#0b0b0b\" stroke-width=\"3\" />\n  <circle cx=\"135\" cy=\"760\" r=\"26\" class=\"ab\" />\n  <text x=\"185\" y=\"752\" font-size=\"42\" font-weight=\"800\" fill=\"#0b0b0b\">{{t1}}</text>\n  <text x=\"185\" y=\"795\" font-size=\"28\" fill=\"#6b6b6b\">{{t2}}</text>\n</g>\n<rect x=\"400\" y=\"460\" width=\"800\" height=\"170\" rx=\"26\" class=\"ab\" data-a=\"fade@{{b1}}\" data-d=\"150\" data-fit=\"kw\" />\n<text id=\"kw\" x=\"800\" y=\"578\" text-anchor=\"middle\" font-size=\"90\" font-weight=\"800\" class=\"to\" data-a=\"fade@{{b2}}\" data-d=\"150\" data-s=\"pop\">{{t3}}</text>\n</svg>"
} satisfies CardDef;

export default card;
