import type {CardDef} from '../types';

const card = {
  "type": "codeEditor",
  "name": "Code editor",
  "look": "A dark editor. Code lines show up one by one.",
  "section": "Screens and AI tools",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 3.45,
  "stillMs": 2960,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "leads.js",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "1",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "// reply to new leads",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "2",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "const",
      "role": "text"
    },
    {
      "id": "t5",
      "def": " lead = ",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "await",
      "role": "text"
    },
    {
      "id": "t7",
      "def": " getLead()",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "3",
      "role": "text"
    },
    {
      "id": "t9",
      "def": "const",
      "role": "text"
    },
    {
      "id": "t10",
      "def": " reply = ",
      "role": "text"
    },
    {
      "id": "t11",
      "def": "await",
      "role": "text"
    },
    {
      "id": "t12",
      "def": " ai.write(lead)",
      "role": "text"
    },
    {
      "id": "t13",
      "def": "4",
      "role": "text"
    },
    {
      "id": "t14",
      "def": "await",
      "role": "text"
    },
    {
      "id": "t15",
      "def": " send(lead.email, reply)",
      "role": "text"
    },
    {
      "id": "t16",
      "def": "5",
      "role": "text"
    },
    {
      "id": "t17",
      "def": "log(",
      "role": "text"
    },
    {
      "id": "t18",
      "def": "\"Done in 2 sec\"",
      "role": "text"
    },
    {
      "id": "t19",
      "def": ")",
      "role": "text"
    },
    {
      "id": "t20",
      "def": "It works",
      "role": "text"
    }
  ],
  "counts": [],
  "beats": [
    {
      "id": "b0",
      "ms": 300.0,
      "fx": "fade",
      "durMs": 250.0
    },
    {
      "id": "b1",
      "ms": 300.0,
      "fx": "fade",
      "durMs": 250.0
    },
    {
      "id": "b2",
      "ms": 700.0,
      "fx": "fade",
      "durMs": 250.0
    },
    {
      "id": "b3",
      "ms": 700.0,
      "fx": "fade",
      "durMs": 250.0
    },
    {
      "id": "b4",
      "ms": 1100.0,
      "fx": "fade",
      "durMs": 250.0
    },
    {
      "id": "b5",
      "ms": 1100.0,
      "fx": "fade",
      "durMs": 250.0
    },
    {
      "id": "b6",
      "ms": 1500.0,
      "fx": "fade",
      "durMs": 250.0
    },
    {
      "id": "b7",
      "ms": 1500.0,
      "fx": "fade",
      "durMs": 250.0
    },
    {
      "id": "b8",
      "ms": 1900.0,
      "fx": "fade",
      "durMs": 250.0
    },
    {
      "id": "b9",
      "ms": 1900.0,
      "fx": "fade",
      "durMs": 250.0
    },
    {
      "id": "b10",
      "ms": 2500.0,
      "fx": "pop",
      "durMs": 450.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Code in a dark editor: five lines appear one by one, then It works\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<rect x=\"180\" y=\"110\" width=\"1240\" height=\"680\" rx=\"28\" fill=\"#0b0b0b\" />\n<circle cx=\"230\" cy=\"155\" r=\"10\" fill=\"#4a5059\" /><circle cx=\"265\" cy=\"155\" r=\"10\" fill=\"#4a5059\" /><circle cx=\"300\" cy=\"155\" r=\"10\" fill=\"#4a5059\" />\n<text x=\"800\" y=\"165\" text-anchor=\"middle\" font-size=\"26\" fill=\"#8a9099\">{{t0}}</text>\n<rect x=\"180\" y=\"200\" width=\"1240\" height=\"2\" fill=\"#2b2f35\" />\n<g font-family=\"Inter,sans-serif\" font-size=\"36\">\n<text x=\"240\" y=\"280\" fill=\"#4a5059\" data-a=\"fade@{{b0}}\" data-d=\"250\">{{t1}}</text>\n<text x=\"310\" y=\"280\" fill=\"#8a9099\" data-a=\"fade@{{b1}}\" data-d=\"250\" data-s=\"tick\">{{t2}}</text>\n<text x=\"240\" y=\"350\" fill=\"#4a5059\" data-a=\"fade@{{b2}}\" data-d=\"250\">{{t3}}</text>\n<text x=\"310\" y=\"350\" fill=\"#dcdcdf\" data-a=\"fade@{{b3}}\" data-d=\"250\" data-s=\"tick\"><tspan class=\"tn\">{{t4}}</tspan>{{t5}}<tspan class=\"tn\">{{t6}}</tspan>{{t7}}</text>\n<text x=\"240\" y=\"420\" fill=\"#4a5059\" data-a=\"fade@{{b4}}\" data-d=\"250\">{{t8}}</text>\n<text x=\"310\" y=\"420\" fill=\"#dcdcdf\" data-a=\"fade@{{b5}}\" data-d=\"250\" data-s=\"tick\"><tspan class=\"tn\">{{t9}}</tspan>{{t10}}<tspan class=\"tn\">{{t11}}</tspan>{{t12}}</text>\n<text x=\"240\" y=\"490\" fill=\"#4a5059\" data-a=\"fade@{{b6}}\" data-d=\"250\">{{t13}}</text>\n<text x=\"310\" y=\"490\" fill=\"#dcdcdf\" data-a=\"fade@{{b7}}\" data-d=\"250\" data-s=\"tick\"><tspan class=\"tn\">{{t14}}</tspan>{{t15}}</text>\n<text x=\"240\" y=\"560\" fill=\"#4a5059\" data-a=\"fade@{{b8}}\" data-d=\"250\">{{t16}}</text>\n<text x=\"310\" y=\"560\" fill=\"#dcdcdf\" data-a=\"fade@{{b9}}\" data-d=\"250\" data-s=\"tick\">{{t17}}<tspan fill=\"#fff\">{{t18}}</tspan>{{t19}}</text>\n</g>\n<g data-a=\"pop@{{b10}}\" data-s=\"ding\"><rect x=\"1030\" y=\"650\" width=\"340\" height=\"90\" rx=\"45\" class=\"ab\" /><path d=\"M1075 695 L1092 712 L1122 680\" class=\"lo\" /><text x=\"1145\" y=\"708\" font-size=\"36\" font-weight=\"800\" class=\"to\">{{t20}}</text></g>\n</svg>"
} satisfies CardDef;

export default card;
