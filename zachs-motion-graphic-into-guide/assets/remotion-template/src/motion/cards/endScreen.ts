import type {CardDef} from '../types';

const card = {
  "type": "endScreen",
  "hold": true,
  "name": "End screen",
  "look": "Two next videos and a subscribe circle.",
  "section": "Video parts",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 2.8,
  "stillMs": 2200,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Watch next",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Next video",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Build an AI sales agent",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Next video",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Automate your inbox",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Subscribe",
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
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b2",
      "ms": 600.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b3",
      "ms": 500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 800.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b5",
      "ms": 1100.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 1300.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b7",
      "ms": 1500.0,
      "fx": "up",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"End screen: two next videos and a subscribe circle\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><defs>\n  <clipPath id=\"p4-th1\"><rect x=\"160\" y=\"200\" width=\"560\" height=\"315\" rx=\"24\" /></clipPath>\n  <clipPath id=\"p4-th2\"><rect x=\"880\" y=\"200\" width=\"560\" height=\"315\" rx=\"24\" /></clipPath>\n  <clipPath id=\"p4-av\"><circle cx=\"680\" cy=\"745\" r=\"75\" /></clipPath>\n</defs>\n<rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"160\" y=\"150\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<g data-a=\"pop@{{b1}}\" data-s=\"pop\"><g clip-path=\"url(#p4-th1)\">\n  <rect x=\"160\" y=\"200\" width=\"560\" height=\"315\" fill=\"#2b2f35\" />\n  <circle cx=\"440\" cy=\"350\" r=\"60\" fill=\"#4a5059\" /><path d=\"M330 520 Q340 418 440 410 Q540 418 550 520 Z\" fill=\"#4a5059\" />\n  <text x=\"190\" y=\"245\" font-size=\"24\" fill=\"#8a9099\">{{t1}}</text>\n</g></g>\n<text x=\"160\" y=\"580\" font-size=\"38\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b2}}\">{{t2}}</text>\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><g clip-path=\"url(#p4-th2)\">\n  <rect x=\"880\" y=\"200\" width=\"560\" height=\"315\" fill=\"#2b2f35\" />\n  <circle cx=\"1160\" cy=\"350\" r=\"60\" fill=\"#4a5059\" /><path d=\"M1050 520 Q1060 418 1160 410 Q1260 418 1270 520 Z\" fill=\"#4a5059\" />\n  <text x=\"910\" y=\"245\" font-size=\"24\" fill=\"#8a9099\">{{t3}}</text>\n</g></g>\n<text x=\"880\" y=\"580\" font-size=\"38\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b4}}\">{{t4}}</text>\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\"><g clip-path=\"url(#p4-av)\">\n  <rect x=\"600\" y=\"665\" width=\"160\" height=\"160\" fill=\"#2b2f35\" />\n  <circle cx=\"680\" cy=\"725\" r=\"28\" fill=\"#4a5059\" /><path d=\"M625 830 Q632 758 680 753 Q728 758 735 830 Z\" fill=\"#4a5059\" />\n</g></g>\n<circle cx=\"680\" cy=\"745\" r=\"75\" class=\"la ink\" style=\"stroke-width:8px\" data-a=\"draw@{{b6}}\" data-s=\"whoosh\" />\n<text x=\"790\" y=\"761\" font-size=\"44\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b7}}\">{{t5}}</text>\n</svg>"
} satisfies CardDef;

export default card;
