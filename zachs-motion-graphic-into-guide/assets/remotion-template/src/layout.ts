// Row and stop positions for the original intro scenes.
// Four list rows, four steps, and three road stops keep the original coordinates.
// More items than that shrink (or, for the road, spread along the same path)
// so they stay inside the 1600×900 frame and out of the right-hand face box.

export type ListRow = {y: number; h: number; font: number; cy: number; textY: number; r: number};
export type StepRow = {cy: number; r: number; numY: number; labelY: number; font: number; labelFont: number};

const LIST_SAFE_RIGHT = 840; // face box on the right starts at x=860

export function listRows(count: number): ListRow[] {
  if (count <= 4) {
    return Array.from({length: count}, (_, i) => ({
      y: 260 + i * 150,
      h: 120,
      font: 52,
      cy: 320 + i * 150,
      textY: 338 + i * 150,
      r: 16,
    }));
  }
  const top = 230;
  const bottom = 860;
  const gap = count > 8 ? 8 : 14;
  const h = Math.min(120, (bottom - top - gap * (count - 1)) / count);
  const font = Math.round(Math.min(52, Math.max(28, h * 0.44)));
  const r = Math.min(16, h * 0.18);
  return Array.from({length: count}, (_, i) => {
    const y = top + i * (h + gap);
    const cy = y + h / 2;
    return {y, h, font, cy, textY: cy + font * 0.35, r};
  });
}

export function listWidth(label: string) {
  return Math.min(LIST_SAFE_RIGHT - 100, Math.max(520, label.length * 30 + 160));
}

// Inter at 800 weight is wider than the font size. 0.64em per character
// stays inside the box for the labels these scenes actually draw.
export function fittedFont(label: string, font: number, maxWidth: number, min = 18) {
  let size = font;
  const text = label || '';
  while (size > min && text.length * size * 0.64 > maxWidth) size -= 1;
  return size;
}

export function chipWidth(label: string, font = 46) {
  return Math.ceil(label.length * font * 0.7) + 96;
}

export function stepRows(count: number): StepRow[] {
  if (count <= 4) {
    return Array.from({length: count}, (_, i) => ({
      cy: 290 + i * 150,
      r: 50,
      numY: 308 + i * 150,
      labelY: 306 + i * 150,
      font: 52,
      labelFont: 46,
    }));
  }
  const first = 290;
  const last = 820;
  const pitch = count <= 1 ? 0 : (last - first) / (count - 1);
  const r = Math.max(22, Math.min(50, pitch * 0.32));
  const font = Math.round(Math.min(52, Math.max(28, r)));
  const labelFont = Math.round(Math.min(46, Math.max(26, r * 0.9)));
  return Array.from({length: count}, (_, i) => {
    const cy = first + i * pitch;
    return {cy, r, numY: cy + font * 0.35, labelY: cy + labelFont * 0.32, font, labelFont};
  });
}

// The three curve knots of the intro road, then the flag. Labels sit above a high
// point and below a low one, which is how the original three stops were placed.
const ROAD_CUBICS: [number, number][][] = [
  [[180, 700], [380, 700], [360, 420], [560, 420]],
  [[560, 420], [760, 420], [760, 640], [940, 640]],
  [[940, 640], [1120, 640], [1120, 300], [1300, 300]],
];
export type RoadStop = {x: number; y: number; labelX: number; labelY: number; anchor: 'start' | 'middle' | 'end'};
const ORIGINAL_STOPS: RoadStop[] = [
  {x: 180, y: 700, labelY: 790, labelX: 180, anchor: 'middle'},
  {x: 560, y: 420, labelY: 350, labelX: 560, anchor: 'middle'},
  {x: 940, y: 640, labelY: 730, labelX: 940, anchor: 'middle'},
];

function cubicAt(seg: [number, number][], t: number): [number, number] {
  const [p0, p1, p2, p3] = seg;
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  return [x, y];
}

function roadPoint(fraction: number): [number, number] {
  const steps = 240;
  const pts: [number, number][] = [];
  for (const seg of ROAD_CUBICS) {
    for (let i = 0; i < steps; i++) pts.push(cubicAt(seg, i / steps));
  }
  pts.push([1300, 300]);
  let len = 0;
  const acc = [0];
  for (let i = 1; i < pts.length; i++) {
    len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    acc.push(len);
  }
  const target = Math.min(1, Math.max(0, fraction)) * len;
  let i = 1;
  while (i < acc.length - 1 && acc[i] < target) i++;
  const span = acc[i] - acc[i - 1] || 1;
  const u = (target - acc[i - 1]) / span;
  return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u];
}

// Vertical intro scenes live in the top graphics band (about y=270–1080 on 1080×1920).
export function listRowsVert(count: number): ListRow[] {
  const top = 360;
  const bottom = 1040;
  const gap = count > 6 ? 10 : 18;
  const h = Math.min(128, (bottom - top - gap * (count - 1)) / Math.max(1, count));
  const font = Math.round(Math.min(48, Math.max(32, h * 0.4)));
  const r = Math.min(18, h * 0.18);
  return Array.from({length: count}, (_, i) => {
    const y = top + i * (h + gap);
    const cy = y + h / 2;
    return {y, h, font, cy, textY: cy + font * 0.35, r};
  });
}

export function listWidthVert(label: string) {
  return Math.min(900, Math.max(640, label.length * 28 + 180));
}

export function stepRowsVert(count: number): StepRow[] {
  const first = 400;
  const last = 1000;
  const pitch = count <= 1 ? 0 : (last - first) / Math.max(1, count - 1);
  const r = Math.max(28, Math.min(48, pitch * 0.32 || 48));
  const font = Math.round(Math.min(48, Math.max(32, r)));
  const labelFont = Math.round(Math.min(44, Math.max(30, r * 0.9)));
  return Array.from({length: count}, (_, i) => {
    const cy = count <= 4 ? 400 + i * 160 : first + i * pitch;
    return {cy, r, numY: cy + font * 0.35, labelY: cy + labelFont * 0.32, font, labelFont};
  });
}

const ROAD_VERT: [number, number][][] = [
  [[160, 980], [160, 860], [420, 860], [420, 740]],
  [[420, 740], [420, 620], [700, 620], [700, 500]],
  [[700, 500], [700, 400], [860, 400], [860, 340]],
];
const ORIGINAL_STOPS_VERT: RoadStop[] = [
  {x: 160, y: 980, labelY: 1040, labelX: 160, anchor: 'middle'},
  {x: 420, y: 740, labelY: 700, labelX: 500, anchor: 'start'},
  {x: 700, y: 500, labelY: 460, labelX: 780, anchor: 'start'},
];

function roadPointVert(fraction: number): [number, number] {
  const steps = 240;
  const pts: [number, number][] = [];
  for (const seg of ROAD_VERT) {
    for (let i = 0; i < steps; i++) pts.push(cubicAt(seg, i / steps));
  }
  pts.push([860, 340]);
  let len = 0;
  const acc = [0];
  for (let i = 1; i < pts.length; i++) {
    len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    acc.push(len);
  }
  const target = Math.min(1, Math.max(0, fraction)) * len;
  let i = 1;
  while (i < acc.length - 1 && acc[i] < target) i++;
  const span = acc[i] - acc[i - 1] || 1;
  const u = (target - acc[i - 1]) / span;
  return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u];
}

export function roadStopsVert(count: number): RoadStop[] {
  if (count <= 3) return ORIGINAL_STOPS_VERT.slice(0, count);
  const stops: RoadStop[] = [];
  for (let i = 0; i < count; i++) {
    const fraction = i / count;
    const [x, y] = roadPointVert(fraction);
    stops.push({
      x, y,
      labelX: Math.min(900, Math.max(80, x + 56)),
      labelY: Math.min(1060, Math.max(300, y - 8)),
      anchor: 'start',
    });
  }
  return stops;
}

export const ROAD_PATH_VERT = 'M160 980 C160 860 420 860 420 740 C420 620 700 620 700 500 C700 400 860 400 860 340';

export function roadStops(count: number): RoadStop[] {
  if (count <= 3) return ORIGINAL_STOPS.slice(0, count);
  const stops: RoadStop[] = [];
  for (let i = 0; i < count; i++) {
    // Leave the end of the road for the goal flag. Grow the label away from the stroke.
    const fraction = i / count;
    const [x, y] = roadPoint(fraction);
    const [x2, y2] = roadPoint(Math.min(0.98, fraction + 0.02));
    let dx = x2 - x;
    let dy = y2 - y;
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    let nx = -dy;
    let ny = dx;
    if ((y < 520 && ny > 0) || (y >= 520 && ny < 0)) {
      nx = -nx;
      ny = -ny;
    }
    const side = nx >= 0 ? 1 : -1;
    stops.push({
      x, y,
      labelX: Math.min(1500, Math.max(70, x + side * 46)),
      labelY: Math.min(860, Math.max(200, y + Math.sign(ny || 1) * 56)),
      anchor: side > 0 ? 'start' : 'end',
    });
  }
  return stops;
}
