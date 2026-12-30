import React from 'react';
import {interpolate, Easing} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import {fittedFont, chipWidth, listRowsVert, listWidthVert, stepRowsVert, roadStopsVert, ROAD_PATH_VERT} from './layout';

const {fontFamily} = loadFont('normal', {weights: ['400', '600', '700', '800'], subsets: ['latin']});

const A = '#0a5cd8', INK = '#0b0b0b', MUT = '#6b6b6b', TR = '#e2e2e2';
const C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const io = Easing.bezier(0.65, 0, 0.35, 1);
const k = (t: number, a: number, d: number, e = io) => interpolate(t, [a, a + d], [0, 1], {...C, easing: e});

type P = {t: number; at: number; children?: React.ReactNode};
const box = {transformBox: 'fill-box', transformOrigin: 'center'} as React.CSSProperties;
const Pop: React.FC<P> = ({t, at, children}) => {
  const s = t < at ? 0.5 : interpolate(t, [at, at + 0.3, at + 0.45], [0.5, 1.08, 1], C);
  return <g style={{...box, opacity: k(t, at, 0.15), transform: `scale(${s})`}}>{children}</g>;
};
const Up: React.FC<P> = ({t, at, children}) => {
  const p = k(t, at, 0.7, Easing.out(Easing.exp));
  return <g style={{opacity: k(t, at, 0.3), transform: `translateY(${40 * (1 - p)}px)`}}>{children}</g>;
};
const Show: React.FC<P> = ({t, at, children}) => <g style={{opacity: k(t, at, 0.12)}}>{children}</g>;
const Draw: React.FC<{t: number; at: number; dur?: number; d: string; color?: string; w?: number}> = ({t, at, dur = 0.7, d, color = INK, w = 5}) => (
  <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
    strokeDasharray={1} strokeDashoffset={1 - k(t, at, dur)} />
);
const Grow: React.FC<P> = ({t, at, children}) => (
  <g style={{transformBox: 'fill-box', transformOrigin: 'center bottom', transform: `scaleY(${k(t, at, 0.35, Easing.out(Easing.cubic))})`}}>{children}</g>
);
const topRounded = (x: number, y: number, w: number, base: number, r = 20) =>
  `M${x} ${base} V${y + r} Q${x} ${y} ${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${base} Z`;
const T: React.FC<{x: number; y: number; s: number; w?: number; c?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode}> =
  ({x, y, s, w = 700, c = INK, a = 'start', children}) => (
    <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontFamily={fontFamily}>{children}</text>
  );

/* eslint-disable @typescript-eslint/no-explicit-any */
type S = React.FC<{t: number; p: any}>;

export const bigNumberVert: S = ({t, p}) => {
  const v = Math.round(p.value * k(t, p.at, 1.0, Easing.out(Easing.cubic)));
  const chips = (p.chips || []) as [string, number, boolean?][];
  return (
    <>
      {p.label && <Show t={t} at={p.label[1]}><T x={540} y={340} s={44} w={600} c={MUT} a="middle">{p.label[0]}</T></Show>}
      <Show t={t} at={p.at}><T x={540} y={560} s={140} w={800} a="middle">{(p.prefix || '') + v.toLocaleString('en-US') + (p.suffix || '')}</T></Show>
      {p.underline && <Draw t={t} at={p.underline} d="M180 610 Q540 650 900 604" color={A} w={14} />}
      {chips.map(([label, at, blue], i) => {
        const w = Math.min(960, Math.max(280, chipWidth(label, 44)));
        const x = 540 - w / 2;
        const y = 680 + i * 130;
        return (
          <Pop key={label} t={t} at={at}>
            <rect x={x} y={y} width={w} height={110} rx={24} fill={blue ? A : '#fff'} stroke={blue ? A : MUT} strokeWidth={blue ? 0 : 3} />
            <T x={540} y={y + 72} s={fittedFont(label, 44, w - 60)} a="middle" c={blue ? '#fff' : INK}>{label}</T>
          </Pop>
        );
      })}
    </>
  );
};

export const bigStatVert: S = ({t, p}) => (
  <>
    <Pop t={t} at={p.at}><T x={540} y={480} s={220} w={800} c={A} a="middle">{p.value}</T></Pop>
    {(p.lines || []).map(([line, at]: [string, number], i: number) => (
      <Up key={line} t={t} at={at}><T x={540} y={600 + i * 90} s={fittedFont(line, 72, 960)} w={800} a="middle">{line}</T></Up>
    ))}
    {p.stairs && <Draw t={t} at={p.stairs} dur={p.to ? Math.min(1.4, Math.max(0.3, p.to - p.stairs - 0.3)) : 1.4} color={A} w={10}
      d="M120 980 H220 V940 H320 V900 H420 V860 H520 V820 H620 V780 H720 V740 H820" />}
  </>
);

export const roadmapVert: S = ({t, p}) => {
  const stops = roadStopsVert((p.stops || []).length);
  return (
    <>
      {p.title && <Up t={t} at={p.title[1]}><T x={72} y={300} s={52} w={800}>{p.title[0]}</T></Up>}
      <Draw t={t} at={p.road} dur={1.2} d={ROAD_PATH_VERT} color={TR} w={28} />
      {p.progress && <Draw t={t} at={p.progress[0]} dur={p.progress[1]} d={ROAD_PATH_VERT} color={A} w={12} />}
      {(p.stops || []).map(([label, at]: [string, number], i: number) => (
        <Pop key={label + i} t={t} at={at}>
          <circle cx={stops[i].x} cy={stops[i].y} r={28} fill="#fff" stroke={MUT} strokeWidth={4} />
          <T x={stops[i].labelX} y={stops[i].labelY} s={fittedFont(label, 40, stops[i].anchor === 'middle' ? 2 * Math.min(stops[i].labelX - 40, 1040 - stops[i].labelX) : stops[i].anchor === 'end' ? stops[i].labelX - 40 : 1040 - stops[i].labelX)} a={stops[i].anchor}>{label}</T>
        </Pop>
      ))}
      {p.goal && (
        <Pop t={t} at={p.goal[1]}>
          <path d="M860 340 V250" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M860 250 H960 L935 278 L960 306 H860 Z" fill={A} />
          <circle cx={860} cy={340} r={28} fill={A} />
          <T x={820} y={292} s={36} a="end">{p.goal[0]}</T>
        </Pop>
      )}
    </>
  );
};

export const barsVert: S = ({t, p}) => {
  const list = p.bars as [string, number, number, boolean?][];
  const n = list.length;
  const gap = 36;
  const barW = Math.min(180, (860 - gap * (n - 1)) / n);
  const total = n * barW + (n - 1) * gap;
  const x0 = 540 - total / 2;
  const base = 980;
  const maxH = Math.max(...list.map((b) => b[1]));
  const scale = Math.min(1.4, 520 / Math.max(1, maxH));
  return (
    <>
      {p.title && <Up t={t} at={p.title[1]}><T x={540} y={320} s={52} w={800} a="middle">{p.title[0]}</T></Up>}
      <Draw t={t} at={p.axis ?? p.title?.[1] ?? 0} d={`M80 ${base} H1000`} w={4} />
      {list.map(([label, h, at, blue], i) => {
        const x = x0 + i * (barW + gap);
        const hh = h * scale;
        return (
          <g key={label}>
            <Grow t={t} at={at}><path d={topRounded(x, base - hh, barW, base)} fill={blue ? A : TR} /></Grow>
            <Show t={t} at={at + 0.2}><T x={x + barW / 2} y={base - hh - 24} s={fittedFont(label, 44, barW + gap - 8)} w={800} a="middle">{label}</T></Show>
          </g>
        );
      })}
      {p.note && <Show t={t} at={p.note[1]}><T x={540} y={1040} s={40} w={700} c={MUT} a="middle">{p.note[0]}</T></Show>}
    </>
  );
};

export const listVert: S = ({t, p}) => {
  const items = (p.items || []) as [string, number, boolean?][];
  const rows = listRowsVert(items.length);
  return (
    <>
      {p.title && <Up t={t} at={p.title[1]}><T x={80} y={320} s={56} w={800}>{p.title[0]}</T></Up>}
      {items.map(([name, at, blue], i) => {
        const row = rows[i];
        const w = listWidthVert(name);
        return (
          <Pop key={name + i} t={t} at={at}>
            <rect x={72} y={row.y} width={w} height={row.h} rx={28} fill={blue ? A : '#fff'} stroke={blue ? A : MUT} strokeWidth={3} />
            <circle cx={128} cy={row.cy} r={row.r} fill={blue ? '#fff' : A} />
            <T x={168} y={row.textY} s={fittedFont(name, row.font, w - 130)} c={blue ? '#fff' : INK}>{name}</T>
          </Pop>
        );
      })}
    </>
  );
};

export const stepsVert: S = ({t, p}) => {
  const items = (p.items || []) as [string, number][];
  const rows = stepRowsVert(items.length);
  return (
    <>
      {p.title && <Up t={t} at={p.title[1]}><T x={80} y={320} s={56} w={800}>{p.title[0]}</T></Up>}
      {items.slice(1).map(([, at], i) => {
        const a = rows[i];
        const b = rows[i + 1];
        return <Draw key={i} t={t} at={at - 0.3} dur={0.3} w={4} d={`M120 ${a.cy + a.r + 8} V${b.cy - b.r - 8}`} />;
      })}
      {items.map(([label, at], i) => {
        const row = rows[i];
        return (
          <g key={label + i}>
            <Pop t={t} at={at}>
              <circle cx={120} cy={row.cy} r={row.r} fill={A} />
              <T x={120} y={row.numY} s={row.font} w={800} c="#fff" a="middle">{i + 1}</T>
            </Pop>
            <Up t={t} at={at + 0.1}><T x={196} y={row.labelY} s={fittedFont(label, row.labelFont, 844)} w={600}>{label}</T></Up>
          </g>
        );
      })}
    </>
  );
};

export const VERT_INTRO: Record<string, S> = {
  bigNumber: bigNumberVert,
  bigStat: bigStatVert,
  roadmap: roadmapVert,
  bars: barsVert,
  list: listVert,
  steps: stepsVert,
};
