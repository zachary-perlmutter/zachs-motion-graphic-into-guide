import type {CardDef} from '../types';

const card = {
  "type": "callouts",
  "name": "Page callouts",
  "look": "Number the parts of a page. Box the one that matters.",
  "section": "Screens and AI tools",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.65,
  "stillMs": 3160,
  "titleIndex": 1,
  "texts": [
    {
      "id": "t0",
      "def": "mysite.com",
      "role": "text"
    },
    {
      "id": "t1",
      "def": "Grow with AI",
      "role": "title"
    },
    {
      "id": "t2",
      "def": "Start free",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "1",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Headline",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "2",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "Sign up",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "3",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "Features",
      "role": "text"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 600.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b1",
      "ms": 750.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b2",
      "ms": 1300.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b3",
      "ms": 1800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 1950.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b5",
      "ms": 2500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 2650.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Browser window with numbered callouts on the headline, the sign up button and the features, plus a highlight box on the button\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><defs><clipPath id=\"p5-br\"><rect x=\"160\" y=\"110\" width=\"1280\" height=\"700\" rx=\"28\" /></clipPath></defs>\n<rect width=\"1600\" height=\"900\" class=\"sb\" />\n<g clip-path=\"url(#p5-br)\">\n  <rect x=\"160\" y=\"110\" width=\"1280\" height=\"700\" fill=\"#fff\" />\n  <rect x=\"160\" y=\"110\" width=\"1280\" height=\"80\" fill=\"#f4f4f6\" />\n  <circle cx=\"205\" cy=\"150\" r=\"10\" fill=\"#dcdcdf\" /><circle cx=\"240\" cy=\"150\" r=\"10\" fill=\"#dcdcdf\" /><circle cx=\"275\" cy=\"150\" r=\"10\" fill=\"#dcdcdf\" />\n  <rect x=\"330\" y=\"127\" width=\"640\" height=\"46\" rx=\"23\" fill=\"#fff\" />\n  <text x=\"360\" y=\"158\" font-size=\"24\" fill=\"#8a9099\">{{t0}}</text>\n  <path d=\"M160 190 H1440\" stroke=\"#e4e4e4\" stroke-width=\"2\" />\n  <rect x=\"220\" y=\"220\" width=\"120\" height=\"30\" rx=\"15\" fill=\"#dcdcdf\" />\n  <rect x=\"1060\" y=\"226\" width=\"80\" height=\"18\" rx=\"9\" fill=\"#e6e6e9\" /><rect x=\"1170\" y=\"226\" width=\"80\" height=\"18\" rx=\"9\" fill=\"#e6e6e9\" /><rect x=\"1280\" y=\"226\" width=\"80\" height=\"18\" rx=\"9\" fill=\"#e6e6e9\" />\n  <text x=\"220\" y=\"330\" font-size=\"56\" font-weight=\"800\" fill=\"#0b0b0b\">{{t1}}</text>\n  <rect x=\"220\" y=\"365\" width=\"420\" height=\"20\" rx=\"10\" fill=\"#e6e6e9\" /><rect x=\"220\" y=\"400\" width=\"340\" height=\"20\" rx=\"10\" fill=\"#e6e6e9\" />\n  <rect x=\"220\" y=\"450\" width=\"280\" height=\"84\" rx=\"18\" fill=\"#0b0b0b\" />\n  <text x=\"360\" y=\"503\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"600\" fill=\"#fff\">{{t2}}</text>\n  <rect x=\"980\" y=\"270\" width=\"400\" height=\"300\" rx=\"20\" fill=\"#f4f4f6\" />\n  <path d=\"M1020 540 L1130 420 L1210 500 L1260 450 L1340 540 Z\" fill=\"#dcdcdf\" /><circle cx=\"1300\" cy=\"340\" r=\"26\" fill=\"#dcdcdf\" />\n  <rect x=\"220\" y=\"640\" width=\"360\" height=\"140\" rx=\"20\" fill=\"#f4f4f6\" /><circle cx=\"270\" cy=\"690\" r=\"22\" fill=\"#dcdcdf\" /><rect x=\"310\" y=\"678\" width=\"180\" height=\"18\" rx=\"9\" fill=\"#e6e6e9\" /><rect x=\"310\" y=\"712\" width=\"130\" height=\"18\" rx=\"9\" fill=\"#e6e6e9\" />\n  <rect x=\"620\" y=\"640\" width=\"360\" height=\"140\" rx=\"20\" fill=\"#f4f4f6\" /><circle cx=\"670\" cy=\"690\" r=\"22\" fill=\"#dcdcdf\" /><rect x=\"710\" y=\"678\" width=\"180\" height=\"18\" rx=\"9\" fill=\"#e6e6e9\" /><rect x=\"710\" y=\"712\" width=\"130\" height=\"18\" rx=\"9\" fill=\"#e6e6e9\" />\n  <rect x=\"1020\" y=\"640\" width=\"360\" height=\"140\" rx=\"20\" fill=\"#f4f4f6\" /><circle cx=\"1070\" cy=\"690\" r=\"22\" fill=\"#dcdcdf\" /><rect x=\"1110\" y=\"678\" width=\"180\" height=\"18\" rx=\"9\" fill=\"#e6e6e9\" /><rect x=\"1110\" y=\"712\" width=\"130\" height=\"18\" rx=\"9\" fill=\"#e6e6e9\" />\n</g>\n<rect x=\"160\" y=\"110\" width=\"1280\" height=\"700\" rx=\"28\" fill=\"none\" stroke=\"#dcdcdf\" stroke-width=\"3\" />\n<g data-a=\"pop@{{b0}}\" data-s=\"pop\"><circle cx=\"680\" cy=\"316\" r=\"32\" class=\"ab ink\" /><text x=\"680\" y=\"330\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"800\" class=\"to\">{{t3}}</text></g>\n<text x=\"728\" y=\"328\" font-size=\"34\" font-weight=\"800\" fill=\"#0b0b0b\" data-a=\"fade@{{b1}}\">{{t4}}</text>\n<rect x=\"200\" y=\"430\" width=\"320\" height=\"124\" rx=\"24\" class=\"la\" style=\"stroke-width:8px\" data-a=\"draw@{{b2}}\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><circle cx=\"572\" cy=\"492\" r=\"32\" class=\"ab ink\" /><text x=\"572\" y=\"506\" text-anchor=\"middle\" font-size=\"38\" font-weight=\"800\" class=\"to\">{{t5}}</text></g>\n<text x=\"620\" y=\"504\" font-size=\"34\" font-weight=\"800\" fill=\"#0b0b0b\" data-a=\"fade@{{b4}}\">{{t6}}</text>\n<g data-a=\"pop@{{b5}}\" data-s=\"ding\"><circle cx=\"252\" cy=\"598\" r=\"30\" class=\"ab ink\" /><text x=\"252\" y=\"611\" text-anchor=\"middle\" font-size=\"36\" font-weight=\"800\" class=\"to\">{{t7}}</text></g>\n<text x=\"298\" y=\"610\" font-size=\"34\" font-weight=\"800\" fill=\"#0b0b0b\" data-a=\"fade@{{b6}}\">{{t8}}</text>\n</svg>"
} satisfies CardDef;

export default card;
