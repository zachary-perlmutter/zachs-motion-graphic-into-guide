import type {CardDef} from '../types';

const card = {
  "type": "phoneAlerts",
  "name": "Phone alerts",
  "look": "Wins stack up on the phone, one by one.",
  "section": "Screens and AI tools",
  "overlay": false,
  "clearsCorner": false,
  "clearsRight": false,
  "fit": "auto",
  "seconds": 2.95,
  "stillMs": 2440,
  "titleIndex": 0,
  "texts": [
    {
      "id": "t0",
      "def": "While you",
      "role": "title"
    },
    {
      "id": "t1",
      "def": "sleep",
      "role": "text"
    },
    {
      "id": "t2",
      "def": "9:41",
      "role": "text"
    },
    {
      "id": "t3",
      "def": "New lead",
      "role": "text"
    },
    {
      "id": "t4",
      "def": "From your site",
      "role": "text"
    },
    {
      "id": "t5",
      "def": "Email sent",
      "role": "text"
    },
    {
      "id": "t6",
      "def": "AI wrote reply",
      "role": "text"
    },
    {
      "id": "t7",
      "def": "Call booked",
      "role": "text"
    },
    {
      "id": "t8",
      "def": "Tue at 2 pm",
      "role": "text"
    },
    {
      "id": "t9",
      "def": "Paid $500",
      "role": "text"
    },
    {
      "id": "t10",
      "def": "Invoice #2041",
      "role": "text"
    },
    {
      "id": "t11",
      "def": "tasks done",
      "role": "text"
    }
  ],
  "counts": [
    {
      "id": "c0",
      "to": 4.0,
      "from": 0.0,
      "atMs": 500.0,
      "durMs": 1600.0
    }
  ],
  "beats": [
    {
      "id": "b0",
      "ms": 0.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b1",
      "ms": 150.0,
      "fx": "up",
      "durMs": 700.0
    },
    {
      "id": "b2",
      "ms": 500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b3",
      "ms": 1000.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b4",
      "ms": 1500.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b5",
      "ms": 2000.0,
      "fx": "pop",
      "durMs": 450.0
    },
    {
      "id": "b6",
      "ms": 400.0,
      "fx": "fade",
      "durMs": 500.0
    },
    {
      "id": "b7",
      "ms": 600.0,
      "fx": "fade",
      "durMs": 500.0
    }
  ],
  "svg": "<svg viewBox=\"0 0 1600 900\" role=\"img\" aria-label=\"Phone with four notifications stacking in while you sleep: new lead, email sent, call booked, paid\">\n<style>.sb{fill:#fff}.fr{fill:#0a5cd8}.tr{fill:#dddddd}.tn{fill:#9dbeef}.bx{fill:#fff;stroke:#6b6b6b;stroke-width:3px;stroke-linejoin:round}.ab{fill:#0a5cd8;stroke:none;stroke-linejoin:round}.ln,.la,.lo{fill:none;stroke-width:4px;stroke-linecap:round;stroke-linejoin:round}.ln{stroke:#0b0b0b}.la{stroke:#0a5cd8}.lo{stroke:#fff}.t{fill:#0b0b0b}.tm{fill:#6b6b6b}.to,.fo{fill:#fff}text{font-family:Inter,sans-serif}[data-a]{transform-box:fill-box;transform-origin:center}.wl{transform-origin:left center}</style><rect width=\"1600\" height=\"900\" class=\"sb\" />\n<text x=\"120\" y=\"420\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b0}}\">{{t0}}</text>\n<text x=\"120\" y=\"500\" font-size=\"60\" font-weight=\"800\" class=\"t\" data-a=\"up@{{b1}}\">{{t1}}</text>\n<rect x=\"580\" y=\"60\" width=\"440\" height=\"780\" rx=\"60\" fill=\"#0b0b0b\" />\n<rect x=\"598\" y=\"78\" width=\"404\" height=\"744\" rx=\"44\" fill=\"#f4f4f6\" />\n<rect x=\"740\" y=\"96\" width=\"120\" height=\"30\" rx=\"15\" fill=\"#0b0b0b\" />\n<text x=\"800\" y=\"215\" text-anchor=\"middle\" font-size=\"76\" font-weight=\"800\" fill=\"#0b0b0b\">{{t2}}</text>\n<g data-a=\"pop@{{b2}}\" data-s=\"pop\"><rect x=\"616\" y=\"280\" width=\"368\" height=\"116\" rx=\"24\" fill=\"#fff\" stroke=\"#dcdcdf\" stroke-width=\"2\" /><rect x=\"636\" y=\"310\" width=\"56\" height=\"56\" rx=\"14\" class=\"ab\" /><text x=\"712\" y=\"332\" font-size=\"30\" font-weight=\"800\" fill=\"#0b0b0b\">{{t3}}</text><text x=\"712\" y=\"368\" font-size=\"24\" fill=\"#4a5059\">{{t4}}</text></g>\n<g data-a=\"pop@{{b3}}\" data-s=\"pop\"><rect x=\"616\" y=\"412\" width=\"368\" height=\"116\" rx=\"24\" fill=\"#fff\" stroke=\"#dcdcdf\" stroke-width=\"2\" /><rect x=\"636\" y=\"442\" width=\"56\" height=\"56\" rx=\"14\" class=\"ab\" /><text x=\"712\" y=\"464\" font-size=\"30\" font-weight=\"800\" fill=\"#0b0b0b\">{{t5}}</text><text x=\"712\" y=\"500\" font-size=\"24\" fill=\"#4a5059\">{{t6}}</text></g>\n<g data-a=\"pop@{{b4}}\" data-s=\"pop\"><rect x=\"616\" y=\"544\" width=\"368\" height=\"116\" rx=\"24\" fill=\"#fff\" stroke=\"#dcdcdf\" stroke-width=\"2\" /><rect x=\"636\" y=\"574\" width=\"56\" height=\"56\" rx=\"14\" class=\"ab\" /><text x=\"712\" y=\"596\" font-size=\"30\" font-weight=\"800\" fill=\"#0b0b0b\">{{t7}}</text><text x=\"712\" y=\"632\" font-size=\"24\" fill=\"#4a5059\">{{t8}}</text></g>\n<g data-a=\"pop@{{b5}}\" data-s=\"ding\"><rect x=\"616\" y=\"676\" width=\"368\" height=\"116\" rx=\"24\" fill=\"#fff\" stroke=\"#dcdcdf\" stroke-width=\"2\" /><rect x=\"636\" y=\"706\" width=\"56\" height=\"56\" rx=\"14\" class=\"ab\" /><text x=\"712\" y=\"728\" font-size=\"30\" font-weight=\"800\" fill=\"#0b0b0b\">{{t9}}</text><text x=\"712\" y=\"764\" font-size=\"24\" fill=\"#4a5059\">{{t10}}</text></g>\n<text x=\"1120\" y=\"480\" font-size=\"200\" font-weight=\"800\" class=\"t\" data-a=\"fade@{{b6}}\" data-count=\"{{c0}}@{{c0a}}@{{c0d}}@{{c0f}}\">{{c0f}}</text>\n<text x=\"1120\" y=\"560\" font-size=\"44\" font-weight=\"600\" class=\"tm\" data-a=\"fade@{{b7}}\">{{t11}}</text>\n</svg>"
} satisfies CardDef;

export default card;
