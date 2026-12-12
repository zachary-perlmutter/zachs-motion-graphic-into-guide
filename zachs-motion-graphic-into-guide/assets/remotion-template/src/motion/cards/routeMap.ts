import type {CardDef} from '../types';

const card = {
  "type": "routeMap",
  "name": "Road map",
  "look": "A trip from start to goal, one stop at a time.",
  "section": "Ideas as drawings",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 4.2,
  "stillMs": 3720,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "Your road to 10 clients",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "Start",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "Get leads",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "Book calls",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "10 clients",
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
      "fx": "draw",
      "durMs": 2400.0
    },
    {
      "id": "b2",
      "ms": 300.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 450.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b4",
      "ms": 1200.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 1350.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b6",
      "ms": 2000.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b7",
      "ms": 2150.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b8",
      "ms": 2850.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b9",
      "ms": 3000.0,
      "fx": "up",
      "durMs": 700.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Road map: start, get leads, book calls, then the goal of 10 clients\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"800\" y=\"130\" text-anchor=\"middle\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<path id=\"p3-road\" d=\"M180 700 C380 700 420 420 620 420 C820 420 860 680 1060 680 C1260 680 1240 320 1400 320\" fill=\"none\" />\n<path d=\"M180 700 C380 700 420 420 620 420 C820 420 860 680 1060 680 C1260 680 1240 320 1400 320\" class=\"la ink\" style=\"stroke-width:10px\" data-a=\"draw@{{b1}}\" data-d=\"2400\" data-s=\"whoosh\" />\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><circle cx=\"180\" cy=\"700\" r=\"30\" class=\"bx ink\" /></g>\n<text x=\"180\" y=\"780\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b3}}\">{{t1}}</text>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><circle cx=\"620\" cy=\"420\" r=\"30\" class=\"bx ink\" /></g>\n<text x=\"620\" y=\"365\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b5}}\">{{t2}}</text>\n<g data-a=\"pop@{{b6}}\" data-s=\"pop\"><circle cx=\"1060\" cy=\"680\" r=\"30\" class=\"bx ink\" /></g>\n<text x=\"1060\" y=\"765\" text-anchor=\"middle\" font-size=\"40\" font-weight=\"600\" class=\"t\" data-a=\"fade@{{b7}}\">{{t3}}</text>\n<circle r=\"20\" cx=\"180\" cy=\"700\" class=\"ab\" data-along=\"p3-road@400@2400\" />\n<g data-a=\"pop@{{b8}}\" data-s=\"ding\"><circle cx=\"1400\" cy=\"320\" r=\"40\" class=\"ab ink\" /><path d=\"M1380 320 L1395 336 L1422 306\" class=\"lo\" /></g>\n<text x=\"1400\" y=\"255\" text-anchor=\"middle\" font-size=\"44\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b9}}\">{{t4}}</text>\n</svg>"
} satisfies CardDef;

export default card;
