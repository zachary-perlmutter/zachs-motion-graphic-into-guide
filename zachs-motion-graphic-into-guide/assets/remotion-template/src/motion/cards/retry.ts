import type {CardDef} from '../types';

const card = {
  "type": "retry",
  "name": "Retry",
  "look": "A step fails, tries again, then works.",
  "section": "How automations work",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.8,
  "stillMs": 4320,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "If it fails, try again",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Send to CRM",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Failed",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Try again",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "Sent!",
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
      "ms": 700.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 1700.0,
      "fx": "k",
      "durMs": 1400.0
    },
    {
      "id": "b4",
      "ms": 1800.0,
      "fx": "k",
      "durMs": 1300.0
    },
    {
      "id": "b5",
      "ms": 2200.0,
      "fx": "draw",
      "durMs": 700.0
    },
    {
      "id": "b6",
      "ms": 2800.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 2400.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b8",
      "ms": 3700.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 3800.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Retry: send to CRM fails with an X, tries again, then passes with a check\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"110\" text-anchor=\"middle\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path id=\"p1-go\" d=\"M690 510 H1100\" fill=\"none\" />\n<path d=\"M710 510 H1050 M1025 488 L1052 510 L1025 532\" class=\"ln ink\" data-a=\"draw@{{b1}}\" data-s=\"whoosh\" />\n<circle r=\"18\" cx=\"690\" cy=\"510\" class=\"ab\" data-along=\"p1-go@1000@700\" />\n<circle r=\"18\" cx=\"690\" cy=\"510\" class=\"ab\" data-along=\"p1-go@3000@700\" />\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><rect x=\"310\" y=\"430\" width=\"380\" height=\"160\" rx=\"28\" class=\"bx ink\" /><text x=\"500\" y=\"524\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" class=\"t\">{{t1}}</text></g>\n<g data-a=\"k@{{b3}}\" data-d=\"1400\" data-s=\"click\" data-k=\"[{&quot;opacity&quot;:0,&quot;transform&quot;:&quot;scale(.5)&quot;},{&quot;opacity&quot;:1,&quot;transform&quot;:&quot;scale(1.08)&quot;,&quot;offset&quot;:0.2},{&quot;opacity&quot;:1,&quot;transform&quot;:&quot;scale(1)&quot;,&quot;offset&quot;:0.3},{&quot;opacity&quot;:1,&quot;transform&quot;:&quot;scale(1)&quot;,&quot;offset&quot;:0.85},{&quot;opacity&quot;:0,&quot;transform&quot;:&quot;scale(1)&quot;}]\">\n  <circle cx=\"1180\" cy=\"510\" r=\"80\" class=\"bx ink\" /><path d=\"M1145 475 L1215 545 M1215 475 L1145 545\" class=\"ln ink\" style=\"stroke-width:8px\" />\n</g>\n<text x=\"1180\" y=\"660\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"tm\" data-a=\"k@{{b4}}\" data-d=\"1300\" data-k=\"[{&quot;opacity&quot;:0},{&quot;opacity&quot;:1,&quot;offset&quot;:0.2},{&quot;opacity&quot;:1,&quot;offset&quot;:0.85},{&quot;opacity&quot;:0}]\">{{t2}}</text>\n<path d=\"M1180 420 Q850 220 530 430\" class=\"la ink\" data-a=\"draw@{{b5}}\" data-s=\"whoosh\" />\n<g transform=\"translate(530 430) rotate(147)\"><path d=\"M-22 -20 L2 0 L-22 20\" class=\"la ink\" data-a=\"pop@{{b6}}\" /></g>\n<g data-a=\"pop@{{b7}}\" data-s=\"pop\"><rect x=\"725\" y=\"220\" width=\"260\" height=\"70\" rx=\"35\" class=\"ab ink\" /><text x=\"855\" y=\"268\" text-anchor=\"middle\" font-size=\"34\" font-weight=\"800\" class=\"to\">{{t3}}</text></g>\n<g data-a=\"pop@{{b8}}\" data-s=\"ding\"><circle cx=\"1180\" cy=\"510\" r=\"80\" class=\"ab ink\" /><path d=\"M1142 512 L1168 538 L1220 484\" class=\"lo\" style=\"stroke-width:8px\" /></g>\n<text x=\"1180\" y=\"660\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"700\" class=\"t\" data-a=\"fade@{{b9}}\">{{t4}}</text>\n</svg>"
} satisfies CardDef;

export default card;
