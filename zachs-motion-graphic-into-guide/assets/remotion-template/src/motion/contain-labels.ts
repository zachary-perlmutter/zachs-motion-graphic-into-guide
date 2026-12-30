// Keep every label inside the shape it sits on.
// Chips and nodes grow. Panels, bars, and badges shrink the type.
// No imports, so the HTML sample and the label check can run this file as plain JS.

const fitted = new WeakMap<SVGTextElement, SVGGraphicsElement>();

type Box = {x: number; y: number; width: number; height: number};
type Frame = {w: number; h: number};
type Pair = {text: SVGTextElement; shape: SVGGraphicsElement};

// The card's own size: 1600x900, or 1080x1920 for the tall layouts.
function frameOf(root: ParentNode): Frame {
  const el = root as SVGSVGElement;
  const vb = (el.viewBox ?? el.ownerSVGElement?.viewBox)?.baseVal;
  return vb && vb.width ? {w: vb.width, h: vb.height} : {w: 1600, h: 900};
}

// Local coordinates to card coordinates. Reads the transform attributes only, so running
// animations do not disturb the measurement.
function toCard(el: SVGGraphicsElement, root: ParentNode): DOMMatrix {
  let m = new DOMMatrix();
  let node: Element | null = el;
  while (node && node !== (root as unknown as Element)) {
    const own = (node as SVGGraphicsElement).transform?.baseVal?.consolidate()?.matrix;
    if (own) m = new DOMMatrix([own.a, own.b, own.c, own.d, own.e, own.f]).multiply(m);
    node = node.parentElement;
  }
  return m;
}

function mapBox(b: Box, m: DOMMatrix): Box {
  const pts = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]]
    .map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  return {x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys)};
}

function boxOf(el: SVGGraphicsElement): DOMRect | null {
  try {
    return el.getBBox();
  } catch {
    return null;
  }
}

function overlapRatio(tb: DOMRect, b: DOMRect): number {
  const w = Math.max(0, Math.min(tb.x + tb.width, b.x + b.width) - Math.max(tb.x, b.x));
  const h = Math.max(0, Math.min(tb.y + tb.height, b.y + b.height) - Math.max(tb.y, b.y));
  return (w * h) / Math.max(1, tb.width * tb.height);
}

function overflows(tb: DOMRect, b: DOMRect, px: number, py: number): boolean {
  return tb.x < b.x + px || tb.y < b.y + py || tb.x + tb.width > b.x + b.width - px || tb.y + tb.height > b.y + b.height - py;
}

function skipShape(shape: Element): boolean {
  if (shape.hasAttribute('data-livehide') || shape.closest('[data-livehide]')) return true;
  if (shape.hasAttribute('data-fit')) return true;
  const motion = shape.getAttribute('data-a') || '';
  if (motion.startsWith('ripple')) return true;
  if (shape.getAttribute('fill') === 'none') return true;
  const cls = shape.getAttribute('class') || '';
  if (/\b(ln|la|lo)\b/.test(cls) && !/\b(ab|bx|tr|tn|sb|fr)\b/.test(cls)) return true;
  return false;
}

// A long label can be far wider than its box, so also accept a box the label is centered on.
function centered(tb: DOMRect, b: DOMRect): boolean {
  const cy = tb.y + tb.height / 2;
  return Math.abs(tb.x + tb.width / 2 - (b.x + b.width / 2)) < 8 && cy > b.y && cy < b.y + b.height;
}

function pickContainer(text: SVGTextElement, tb: DOMRect): SVGGraphicsElement | null {
  const parent = text.parentElement;
  if (!parent) return null;
  let best: SVGGraphicsElement | null = null;
  let bestArea = Infinity;
  for (const shape of Array.from(parent.children)) {
    if (shape === text || skipShape(shape)) continue;
    const tag = shape.tagName.toLowerCase();
    if (tag !== 'rect' && tag !== 'path' && tag !== 'circle') continue;
    const b = boxOf(shape as SVGGraphicsElement);
    if (!b) continue;
    if (b.width > 1500 || b.height > 860) continue;
    if (b.height < 36 && tag !== 'circle') continue;
    if (tag === 'circle' && parseFloat(shape.getAttribute('r') || '0') > 100 && !centered(tb, b)) continue;
    if (overlapRatio(tb, b) < 0.55 && !centered(tb, b)) continue;
    const area = b.width * b.height;
    if (area < bestArea) {
      best = shape as SVGGraphicsElement;
      bestArea = area;
    }
  }
  return best;
}

function setSize(text: SVGTextElement, size: number) {
  text.setAttribute('font-size', String(size));
  text.querySelectorAll('tspan').forEach((span) => {
    if (span.hasAttribute('font-size')) span.setAttribute('font-size', String(size));
  });
}

function shrinkUntil(text: SVGTextElement, getBox: () => DOMRect | null, px: number, py: number, min: number) {
  let size = parseFloat(text.getAttribute('font-size') || '32');
  if (!Number.isFinite(size)) size = 32;
  let guard = 0;
  while (size > min && guard < 240) {
    const tb = boxOf(text);
    const b = getBox();
    if (!tb || !b || tb.width < 1 || !overflows(tb, b, px, py)) return;
    size -= 1;
    setSize(text, size);
    guard += 1;
  }
}

function isChip(rect: SVGGraphicsElement): boolean {
  const w = parseFloat(rect.getAttribute('width') || '0');
  const h = parseFloat(rect.getAttribute('height') || '0');
  return w > 0 && h > 0 && w <= 640 && h <= 220;
}

function growRect(rect: SVGGraphicsElement, tb: DOMRect, root: ParentNode, frame: Frame, others: SVGGraphicsElement[]) {
  const padX = 28;
  const padY = 16;
  const x = parseFloat(rect.getAttribute('x') || '0');
  const y = parseFloat(rect.getAttribute('y') || '0');
  const w = parseFloat(rect.getAttribute('width') || '0');
  const h = parseFloat(rect.getAttribute('height') || '0');
  const inverse = toCard(rect, root).inverse();
  const edge = mapBox({x: 0, y: 0, width: frame.w, height: frame.h}, inverse);
  let left = Math.min(x, tb.x - padX);
  const top = Math.min(y, tb.y - padY);
  let right = Math.max(x + w, tb.x + tb.width + padX);
  // Stop short of the box next door. The words shrink for whatever room is still missing.
  for (const other of others) {
    const raw = other === rect ? null : boxOf(other);
    if (!raw) continue;
    const o = mapBox(raw, inverse.multiply(toCard(other, root)));
    if (o.y >= y + h || o.y + o.height <= y) continue;
    if (o.x >= x + w - 1) right = Math.max(x + w, Math.min(right, o.x - 12));
    else if (o.x + o.width <= x + 1) left = Math.min(x, Math.max(left, o.x + o.width + 12));
  }
  const bottom = Math.max(y + h, tb.y + tb.height + padY);
  const nx = Math.max(edge.x + 12, left);
  const ny = Math.max(edge.y + 12, top);
  const nr = Math.min(edge.x + edge.width - 12, right);
  const nb = Math.min(edge.y + edge.height - 12, bottom);
  rect.setAttribute('x', String(nx));
  rect.setAttribute('y', String(ny));
  rect.setAttribute('width', String(Math.max(w, Math.min(920, nr - nx))));
  rect.setAttribute('height', String(Math.max(h, Math.min(280, nb - ny))));
}

function growCircle(circle: SVGGraphicsElement, text: SVGTextElement) {
  const tb = boxOf(text);
  if (!tb) return;
  const r0 = parseFloat(circle.getAttribute('r') || '40');
  const need = Math.max(tb.width, tb.height) / 2 + 12;
  circle.setAttribute('r', String(Math.max(r0, Math.min(need, 120))));
}

function shrinkToFrame(text: SVGTextElement, root: ParentNode, frame: Frame) {
  const m = toCard(text, root);
  let size = parseFloat(text.getAttribute('font-size') || '32');
  if (!Number.isFinite(size)) size = 32;
  let guard = 0;
  while (size > 13 && guard < 240) {
    const raw = boxOf(text);
    if (!raw || raw.width < 1) return;
    const tb = mapBox(raw, m);
    if (tb.x >= 8 && tb.y >= 4 && tb.x + tb.width <= frame.w - 8 && tb.y + tb.height <= frame.h - 4) return;
    size -= 1;
    setSize(text, size);
    guard += 1;
  }
}

export function containLabels(root: ParentNode) {
  const texts = Array.from(root.querySelectorAll('text')) as SVGTextElement[];
  const pairs: Pair[] = [];
  const frame = frameOf(root);
  for (const text of texts) {
    fitted.delete(text);
    if (typeof text.getBBox !== 'function' || text.closest('[data-livehide]')) continue;
    const tb = boxOf(text);
    if (!tb || tb.width < 1) continue;
    const shape = pickContainer(text, tb);
    if (!shape) continue;
    fitted.set(text, shape);
    pairs.push({text, shape});
  }
  const shapes = pairs.map((pair) => pair.shape);
  for (const pair of pairs) {
    if (pair.shape.tagName.toLowerCase() === 'rect' && isChip(pair.shape)) {
      const tb = boxOf(pair.text);
      if (tb) growRect(pair.shape, tb, root, frame, shapes);
    }
  }
  for (const pair of pairs) {
    const tag = pair.shape.tagName.toLowerCase();
    if (tag === 'circle') {
      shrinkUntil(pair.text, () => boxOf(pair.shape), 8, 6, 16);
      const tb = boxOf(pair.text);
      const b = boxOf(pair.shape);
      if (tb && b && overflows(tb, b, 8, 6)) growCircle(pair.shape, pair.text);
      shrinkUntil(pair.text, () => boxOf(pair.shape), 6, 4, 12);
    } else {
      shrinkUntil(pair.text, () => boxOf(pair.shape), 10, 6, 13);
    }
  }
  for (const text of texts) {
    if (text.closest('[data-livehide]')) continue;
    shrinkToFrame(text, root, frame);
  }
}

function offCard(text: SVGTextElement, tb: DOMRect, root: ParentNode): boolean {
  const box = mapBox(tb, toCard(text, root));
  return box.x < 4 || box.x + box.width > frameOf(root).w - 4;
}

// Same measurement as labelOverflows, without moving anything.
// Used for the six intro scenes, which size their own text.
export function rawOverflows(root: ParentNode): string[] {
  const fails: string[] = [];
  const texts = Array.from(root.querySelectorAll('text')) as SVGTextElement[];
  for (const text of texts) {
    if (text.closest('[data-livehide]')) continue;
    const tb = boxOf(text);
    if (!tb || tb.width < 1) continue;
    const shape = pickContainer(text, tb);
    if (shape) {
      const b = boxOf(shape);
      if (b && overflows(tb, b, 8, 4)) fails.push((text.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 48));
    }
    if (offCard(text, tb, root)) fails.push('off-canvas ' + (text.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40));
  }
  return fails;
}

export function labelOverflows(root: ParentNode): string[] {
  const fails: string[] = [];
  const texts = Array.from(root.querySelectorAll('text')) as SVGTextElement[];
  for (const text of texts) {
    if (text.closest('[data-livehide]')) continue;
    const tb = boxOf(text);
    if (!tb || tb.width < 1) continue;
    const shape = fitted.get(text);
    if (shape) {
      const b = boxOf(shape);
      if (b && overflows(tb, b, 8, 4)) {
        fails.push((text.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 48));
      }
    }
    if (offCard(text, tb, root)) {
      fails.push('off-canvas ' + (text.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40));
    }
  }
  return fails;
}
