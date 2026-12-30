import type {CardDef} from '../types';

const card = {
  "type": "screenRec",
  "name": "Screen recording",
  "look": "Rounded frame, zoom on the click, box and arrow.",
  "section": "Your first picks",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.85,
  "stillMs": 4360,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Automations",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Run automation",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Click Run",
      "role": "text"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 2200.0,
      "fx": "k",
      "durMs": 900.0
    },
    {
      "id": "b1",
      "ms": 1700.0,
      "fx": "ripple",
      "durMs": 600.0
    },
    {
      "id": "b2",
      "ms": 500.0,
      "fx": "k",
      "durMs": 1100.0
    },
    {
      "id": "b3",
      "ms": 3200.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b4",
      "ms": 3600.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b5",
      "ms": 3900.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Screen recording in a rounded frame, zooming in on a click with a highlight box\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><defs><clipPath id=\"win\"><rect x=\"200\" y=\"110\" width=\"1200\" height=\"680\" rx=\"28\" /></clipPath></defs>\n<rect width=\"1600\" height=\"900\" class=\"fr\" />\n<g data-a=\"k@{{b0}}\" data-d=\"900\" data-k=\"[{&quot;transform&quot;:&quot;scale(1)&quot;},{&quot;transform&quot;:&quot;scale(1.8)&quot;}]\" style=\"transform-box:view-box;transform-origin:1140px 300px\">\n  \n  <g clip-path=\"url(#win)\">\n    <rect x=\"200\" y=\"110\" width=\"1200\" height=\"680\" fill=\"#fff\" />\n    <rect x=\"200\" y=\"176\" width=\"230\" height=\"614\" fill=\"#f4f4f6\" />\n    <path d=\"M200 176 H1400\" stroke=\"#e4e4e4\" stroke-width=\"2\" />\n    <circle cx=\"245\" cy=\"143\" r=\"10\" fill=\"#c4c4c4\" /><circle cx=\"278\" cy=\"143\" r=\"10\" fill=\"#a3a3a3\" /><circle cx=\"311\" cy=\"143\" r=\"10\" fill=\"#6b6b6b\" />\n    <rect x=\"230\" y=\"215\" width=\"170\" height=\"22\" rx=\"11\" fill=\"#dcdcdf\" /><rect x=\"230\" y=\"265\" width=\"140\" height=\"22\" rx=\"11\" fill=\"#e6e6e9\" /><rect x=\"230\" y=\"315\" width=\"155\" height=\"22\" rx=\"11\" fill=\"#e6e6e9\" /><rect x=\"230\" y=\"365\" width=\"120\" height=\"22\" rx=\"11\" fill=\"#e6e6e9\" />\n    <text x=\"470\" y=\"262\" font-size=\"40\" font-weight=\"800\" fill=\"#0b0b0b\">{{t0}}</text>\n    <rect x=\"1080\" y=\"215\" width=\"270\" height=\"70\" rx=\"16\" fill=\"#0b0b0b\" />\n    <text x=\"1215\" y=\"261\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"600\" fill=\"#fff\">{{t1}}</text>\n    <rect x=\"470\" y=\"330\" width=\"880\" height=\"84\" rx=\"14\" fill=\"#f4f4f6\" /><rect x=\"470\" y=\"440\" width=\"880\" height=\"84\" rx=\"14\" fill=\"#f4f4f6\" /><rect x=\"470\" y=\"550\" width=\"880\" height=\"84\" rx=\"14\" fill=\"#f4f4f6\" /><rect x=\"470\" y=\"660\" width=\"880\" height=\"84\" rx=\"14\" fill=\"#f4f4f6\" />\n    <circle cx=\"515\" cy=\"372\" r=\"18\" fill=\"#dcdcdf\" /><circle cx=\"515\" cy=\"482\" r=\"18\" fill=\"#dcdcdf\" /><circle cx=\"515\" cy=\"592\" r=\"18\" fill=\"#dcdcdf\" /><circle cx=\"515\" cy=\"702\" r=\"18\" fill=\"#dcdcdf\" />\n    <rect x=\"555\" y=\"356\" width=\"300\" height=\"16\" rx=\"8\" fill=\"#cfcfd3\" /><rect x=\"555\" y=\"466\" width=\"260\" height=\"16\" rx=\"8\" fill=\"#cfcfd3\" /><rect x=\"555\" y=\"576\" width=\"320\" height=\"16\" rx=\"8\" fill=\"#cfcfd3\" /><rect x=\"555\" y=\"686\" width=\"240\" height=\"16\" rx=\"8\" fill=\"#cfcfd3\" />\n  </g>\n  <circle cx=\"1325\" cy=\"262\" r=\"50\" fill=\"none\" stroke=\"#0b0b0b\" stroke-width=\"6\" data-a=\"ripple@{{b1}}\" data-s=\"click\" />\n  <path d=\"M0 0 L0 44 L12 33 L20 52 L28 48 L20 30 L36 30 Z\" fill=\"#0b0b0b\" stroke=\"#fff\" stroke-width=\"3\" stroke-linejoin=\"round\" data-a=\"k@{{b2}}\" data-d=\"1100\" data-k=\"[{&quot;transform&quot;:&quot;translate(700px,640px)&quot;},{&quot;transform&quot;:&quot;translate(1322px,258px)&quot;}]\" />\n</g>\n<rect x=\"1001\" y=\"118\" width=\"550\" height=\"186\" rx=\"30\" class=\"la\" style=\"stroke-width:10px\" data-a=\"draw@{{b3}}\" data-s=\"whoosh\" />\n<path d=\"M660 600 Q780 420 981 318 M946 312 L984 316 L968 350\" class=\"la ink\" style=\"stroke-width:9px\" data-a=\"draw@{{b4}}\" />\n<g data-a=\"pop@{{b5}}\" data-s=\"pop\"><rect x=\"330\" y=\"600\" width=\"420\" height=\"104\" rx=\"52\" class=\"ab\" style=\"stroke:#0b0b0b;stroke-width:3px\" /><text x=\"540\" y=\"668\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"800\" class=\"to\">{{t2}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
