import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import type {CardDef, SceneComp, SceneProps} from './types';
import VERTICAL from './vertical.json';
import {readFormat} from '../format';
import {containLabels} from './contain-labels';

const {fontFamily, waitUntilDone} = loadFont('normal', {weights: ['400', '600', '700', '800'], subsets: ['latin']});

// Same tables as the player in assets/motion-samples.html. Seeking currentTime
// (instead of re-implementing easing) keeps fades, pops, draws, and custom
// keyframes on the browser's Web Animations engine.
const FX: Record<string, Keyframe[]> = {
  fade: [{opacity: 0}, {opacity: 1}],
  up: [{opacity: 0, transform: 'translateY(40px)'}, {opacity: 1, transform: 'translateY(0)'}],
  pop: [{opacity: 0, transform: 'scale(.5)'}, {opacity: 1, transform: 'scale(1.08)', offset: 0.7}, {opacity: 1, transform: 'scale(1)'}],
  draw: [{strokeDashoffset: 1}, {strokeDashoffset: 0}],
  wipe: [{transform: 'scaleX(0)'}, {transform: 'scaleX(1)'}],
  ripple: [{opacity: 0, transform: 'scale(.2)'}, {opacity: 0.9, offset: 0.1}, {opacity: 0, transform: 'scale(1.6)'}],
};
const DUR: Record<string, number> = {fade: 500, up: 700, pop: 450, draw: 700, wipe: 450, ripple: 600};
const EASE: Record<string, string> = {
  up: 'cubic-bezier(.22,1,.36,1)',
  pop: 'ease-out',
  fade: 'ease-out',
  ripple: 'ease-out',
  wipe: 'cubic-bezier(.7,0,.2,1)',
};
const DEFAULT_EASE = 'cubic-bezier(.65,0,.35,1)';

function xmlEscape(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function innerSvg(svg: string) {
  return svg.replace(/^<svg\b[^>]*>/, '').replace(/<\/svg>\s*$/, '');
}

export function fillCard(card: CardDef, p: Record<string, unknown>, start: number) {
  const vertical = readFormat(p.format) === 'vertical';
  const table = VERTICAL as Record<string, string>;
  let svg = vertical && table[card.type] ? table[card.type] : card.svg;
  const texts = Array.isArray(p.texts) ? (p.texts as unknown[]) : [];
  card.texts.forEach((slot, i) => {
    let val = texts[i] != null ? String(texts[i]) : slot.def;
    if (slot.role === 'title' && p.title != null) val = String(p.title);
    svg = svg.split(`{{${slot.id}}}`).join(xmlEscape(val));
  });
  const counts = Array.isArray(p.counts) ? (p.counts as unknown[]) : [];
  const countFrom = Array.isArray(p.countFrom) ? (p.countFrom as unknown[]) : [];
  const beats = Array.isArray(p.beats) ? (p.beats as unknown[]) : [];
  // A bar or ring and its number share one clock: moving either moves both.
  const linked = card.counts.map((_, i) => beats[card.beats.findIndex((b) => b.count === i)]);
  const countAt = card.counts.map((_, i) => (Array.isArray(p.countAt) ? (p.countAt as unknown[])[i] : null) ?? linked[i]);
  const countDur = Array.isArray(p.countDur) ? (p.countDur as unknown[]) : [];
  card.counts.forEach((slot, i) => {
    const to = counts[i] != null ? counts[i] : slot.to;
    const from = countFrom[i] != null ? countFrom[i] : slot.from;
    const atMs = countAt[i] != null ? Math.round((Number(countAt[i]) - start) * 1000) : slot.atMs;
    const durMs = countDur[i] != null ? Math.round(Number(countDur[i]) * 1000) : slot.durMs;
    svg = svg.split(`{{${slot.id}f}}`).join(String(from));
    svg = svg.split(`{{${slot.id}a}}`).join(String(atMs));
    svg = svg.split(`{{${slot.id}d}}`).join(String(durMs));
    svg = svg.split(`{{${slot.id}}}`).join(String(to));
  });
  card.beats.forEach((slot, i) => {
    const abs = beats[i];
    const ms = abs == null ? slot.ms : Math.round((Number(abs) - start) * 1000);
    svg = svg.split(`{{${slot.id}}}`).join(String(ms));
  });
  return svg;
}

function fitTransform(card: CardDef, face: string | undefined, fit: unknown, vertical: boolean) {
  if (vertical) return undefined; // vertical cards are already laid out above the face card
  if (card.overlay || card.fit === 'none') return undefined;
  if (fit === false || fit === 'none') return undefined;
  if (face !== 'corner' && face !== 'right') return undefined;
  if (face === 'corner' && card.clearsCorner) return undefined;
  if (face === 'right' && card.clearsRight) return undefined;
  const box = face === 'right' ? {x: 32, y: 28, w: 800, h: 844} : {x: 32, y: 28, w: 1088, h: 844};
  const s = Math.min(box.w / 1600, box.h / 900);
  const y = box.y + (box.h - 900 * s) / 2;
  return `translate(${box.x} ${y.toFixed(2)}) scale(${s.toFixed(4)})`;
}

function fitText(root: Element) {
  root.querySelectorAll<SVGGraphicsElement>('[data-fit]').forEach((r) => {
    const id = r.getAttribute('data-fit');
    if (!id) return;
    const target = root.querySelector('#' + CSS.escape(id));
    if (!target || !('getBBox' in target)) return;
    const b = (target as SVGGraphicsElement).getBBox();
    r.setAttribute('x', String(b.x - 70));
    r.setAttribute('y', String(b.y - 34));
    r.setAttribute('width', String(b.width + 140));
    r.setAttribute('height', String(b.height + 68));
  });
}

// "Line, then arrowhead" in one path would draw both pieces at once.
// Split it so the head waits for its line. Safe to run twice.
function splitDraw(root: Element) {
  root.querySelectorAll<SVGPathElement>('path[data-a^="draw@"]').forEach((el) => {
    const subs = (el.getAttribute('d') || '').trim().split(/\s*(?=M)/);
    if (subs.length < 2) return;
    const at = Number((el.dataset.a || '').split('@')[1]);
    const dur = Number(el.dataset.d || DUR.draw);
    let shaft: SVGPathElement | null = null;
    let end = {x: 0, y: 0};
    let last: SVGPathElement = el;
    subs.forEach((d, i) => {
      const n = i ? (el.cloneNode(false) as SVGPathElement) : el;
      if (i) {
        n.removeAttribute('id');
        last.after(n);
        last = n;
      }
      n.setAttribute('d', d);
      const v = (d.match(/-?\d*\.?\d+/g) || []).map(Number);
      const head = shaft && /^M[^A-Z]*L[^A-Z]*L[^A-Z]*$/.test(d) && v.length === 6 && Math.hypot(v[2] - end.x, v[3] - end.y) < 8;
      if (head && shaft) {
        shaft.dataset.d = String(dur * 0.75);
        n.dataset.a = `draw@${at + dur * 0.7}`;
        n.dataset.d = String(dur * 0.3);
      } else {
        n.dataset.a = `draw@${at}`;
        n.dataset.d = String(dur);
        shaft = n;
        end = n.getPointAtLength(n.getTotalLength());
      }
    });
  });
}

function strikeText(root: Element) {
  root.querySelectorAll<SVGPathElement>('[data-strike]').forEach((el) => {
    const target = root.querySelector<SVGGraphicsElement>('#' + CSS.escape(el.dataset.strike || ''));
    if (!target) return;
    const b = target.getBBox();
    const y = b.y + b.height * 0.55;
    el.setAttribute('d', `M${b.x - 15} ${y} H${b.x + b.width + 15}`);
  });
}

function setup(root: Element) {
  splitDraw(root);
  strikeText(root);
  root.querySelectorAll<SVGElement>('[data-a]').forEach((el) => {
    el.getAnimations().forEach((a) => a.cancel());
    const spec = el.dataset.a || '';
    const at = spec.indexOf('@');
    const fx = spec.slice(0, at);
    const delay = Number(spec.slice(at + 1));
    if (fx === 'grow' || fx === 'ring') return; // sized by applyLinked()
    if (fx === 'draw') {
      if (!el.hasAttribute('pathLength')) el.setAttribute('pathLength', '1');
      el.style.strokeDasharray = '1';
    }
    const frames = fx === 'k' ? (JSON.parse(el.dataset.k || '[]') as Keyframe[]) : FX[fx];
    if (!frames) throw new Error(`Unknown motion "${fx}"`);
    const anim = el.animate(frames, {
      duration: Number(el.dataset.d || DUR[fx] || 700),
      delay,
      easing: EASE[fx] || DEFAULT_EASE,
      fill: 'both',
    });
    anim.pause();
  });
}

function countValue(from: number, to: number, start: number, dur: number, now: number) {
  if (now <= start) return from;
  const p = dur > 0 ? Math.min(1, (now - start) / dur) : 1;
  return from + (to - from) * (1 - (1 - p) ** 3);
}

// Bars, rings, and the labels riding on them are sized from the card's own numbers.
// data-bar="count,maxLength,x,base,thickness,radius"
function applyLinked(root: Element, ms: number) {
  const counts = [...root.querySelectorAll<SVGElement>('[data-count]')].map((e) => {
    const [to, at, dur, from = 0] = (e.dataset.count || '').split('@').map(Number);
    return {to, at, dur, from};
  });
  const value = (i: number) => Math.max(0, countValue(counts[i].from, counts[i].to, counts[i].at, counts[i].dur, ms));
  const bars = [...root.querySelectorAll<SVGElement>('[data-bar]')].map((el) => ({el, v: (el.dataset.bar || '').split(',').map(Number)}));
  const top = Math.max(1, ...bars.map(({v}) => Math.max(counts[v[0]].to, counts[v[0]].from)));
  bars.forEach(({el, v: [i, max, x, y, w, r0]}) => {
    const len = ms < counts[i].at ? 0 : (value(i) / top) * max;
    const label = root.querySelector(`[data-ride="${i}"]`);
    if (el.tagName === 'rect') {
      el.setAttribute('width', String(len));
      label?.setAttribute('x', String(x + len + 24));
    } else {
      const r = Math.min(r0, len);
      const t = y - len;
      el.setAttribute('d', `M${x} ${y} V${t + r} Q${x} ${t} ${x + r0} ${t} H${x + w - r0} Q${x + w} ${t} ${x + w} ${t + r} V${y} Z`);
      label?.setAttribute('y', String(t - 28));
    }
  });
  root.querySelectorAll<SVGElement>('[data-ring]').forEach((el) => {
    el.style.strokeDashoffset = String(1 - Math.min(100, value(Number(el.dataset.ring))) / 100);
  });
}

function apply(root: Element, ms: number) {
  const held = Math.max(0, ms);
  root.querySelectorAll('[data-a]').forEach((el) => {
    el.getAnimations().forEach((a) => {
      a.currentTime = held;
    });
  });
  root.querySelectorAll<SVGTextElement>('[data-count]').forEach((el) => {
    const [to, t, d, from = 0] = (el.dataset.count || '').split('@').map(Number);
    el.textContent = Math.round(countValue(from, to, t, d, ms)).toLocaleString('en-US');
  });
  applyLinked(root, ms);
  root.querySelectorAll<SVGCircleElement>('[data-along]').forEach((el) => {
    const [id, t, d] = (el.dataset.along || '').split('@');
    const path = root.querySelector('#' + CSS.escape(id)) as SVGGeometryElement | null;
    if (!path) return;
    const start = Number(t);
    const dur = Number(d);
    if (ms < start) {
      el.style.opacity = '0';
      return;
    }
    const k = Math.min(1, (ms - start) / dur);
    const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
    const len = path.getTotalLength();
    const pt = path.getPointAtLength(len * e);
    el.setAttribute('cx', String(pt.x));
    el.setAttribute('cy', String(pt.y));
    el.style.opacity = k < 1 ? '1' : '0';
  });
  root.querySelectorAll<SVGGElement>('[data-cam]').forEach((g) => {
    const K = JSON.parse(g.dataset.cam || '[]') as number[][];
    if (!K.length) return;
    let i = 0;
    while (i < K.length - 1 && ms >= K[i + 1][0]) i++;
    let x: number, y: number, w: number, h: number;
    if (i >= K.length - 1) {
      [, x, y, w, h] = K[i];
    } else {
      const a = K[i];
      const b = K[i + 1];
      const k = Math.max(0, (ms - a[0]) / (b[0] - a[0] || 1));
      const e = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
      x = a[1] + (b[1] - a[1]) * e;
      y = a[2] + (b[2] - a[2]) * e;
      w = a[3] + (b[3] - a[3]) * e;
      h = a[4] + (b[4] - a[4]) * e;
    }
    g.querySelectorAll('.cr').forEach((r) => {
      r.setAttribute('x', String(x));
      r.setAttribute('y', String(y));
      r.setAttribute('width', String(w));
      r.setAttribute('height', String(h));
    });
    const cp = g.querySelector('.cp');
    if (cp) cp.setAttribute('transform', `translate(${x + w / 2} ${y + h}) scale(${h / 310})`);
  });
}

function hidePlaceholders(root: Element) {
  root.querySelectorAll('[data-livehide]').forEach((el) => el.setAttribute('display', 'none'));
}

export const CardView: React.FC<SceneProps & {card: CardDef}> = ({card, t, p, face, embed}) => {
  const start = p.start != null ? Number(p.start) : p.from != null ? Number(p.from) : 0;
  // Pause cuts can leave a scene less time than the sample needs. Play it a bit faster so it still
  // finishes. Scenes with their own beats keep them exactly.
  const need = card.seconds - 0.4;
  const room = p.to != null ? Number(p.to) - start : need;
  const speed = p.beats || p.countAt || room <= 0 ? 1 : Math.min(2, Math.max(1, need / room));
  const localMs = (t - start) * 1000 * speed;
  const vertical = readFormat(p.format) === 'vertical';
  const html = useMemo(() => innerSvg(fillCard(card, p, start)), [card, p, start]);
  const transform = fitTransform(card, face, p.fit, vertical);
  const live = face != null;
  const ref = useRef<SVGGElement>(null);
  const ready = useRef(false);
  const msRef = useRef(localMs);
  msRef.current = localMs;
  const liveRef = useRef(live);
  liveRef.current = live;
  const [handle] = useState(() => delayRender(`card-${card.type}`));

  useEffect(() => {
    let cancelled = false;
    const done = {called: false};
    const finish = () => {
      if (!done.called) {
        done.called = true;
        continueRender(handle);
      }
    };
    (async () => {
      try {
        await waitUntilDone();
        await document.fonts.ready;
      } catch {
        /* still draw with a fallback font */
      }
      if (cancelled || !ref.current) {
        finish();
        return;
      }
      containLabels(ref.current);
      fitText(ref.current);
      setup(ref.current);
      if (liveRef.current) hidePlaceholders(ref.current);
      apply(ref.current, msRef.current);
      ready.current = true;
      finish();
    })();
    return () => {
      cancelled = true;
      ready.current = false;
      finish();
    };
  }, [handle, html]);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || !ready.current) return;
    const first = node.querySelector('[data-a]');
    if (first && first.getAnimations().length === 0) {
      containLabels(node);
      fitText(node);
      setup(node);
      if (live) hidePlaceholders(node);
    }
    apply(node, localMs);
  }, [localMs, html, live]);

  const g = <g ref={ref} transform={transform} style={{fontFamily}} dangerouslySetInnerHTML={{__html: html}} />;
  if (embed) return g;
  return (
    <svg viewBox={vertical ? '0 0 1080 1920' : '0 0 1600 900'} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', background: card.overlay ? 'transparent' : '#fff'}}>
      {g}
    </svg>
  );
};

export function makeCardScene(card: CardDef): SceneComp {
  const Scene: SceneComp = (props) => <CardView card={card} {...props} />;
  Scene.overlay = card.overlay;
  Scene.standalone = true;
  Scene.displayName = card.type;
  return Scene;
}
