import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import KEEP from './keep.json';
import RAW_PLAN from './plan.json';
import {makeToOut, planToOut, durationOf, makeCamAt, Box} from './timing';
import {LIBRARY_TYPES} from './motion/library';
import {listRows, listWidth, stepRows, roadStops, fittedFont, chipWidth} from './layout';
import {frameOf, readFormat, SAFE} from './format';
import {VERT_INTRO} from './introVertical';

// Everything this video shows comes from plan.json (times in ORIGINAL-video seconds).
// This file is the template set; only edit it to add a new scene type.

const {fontFamily} = loadFont('normal', {weights: ['400', '600', '700', '800'], subsets: ['latin']});

export const FPS = 30;
const PLAN = planToOut(RAW_PLAN, makeToOut(KEEP as number[][])); // times are output seconds from here on
export const DURATION = durationOf(KEEP as number[][]);
export const FORMAT = readFormat((PLAN as {format?: string}).format);
const FormatCtx = React.createContext(FORMAT);

// Brand: white, black, one blue. Clean shapes. Text always contrasts.
const A = '#0a5cd8', INK = '#0b0b0b', MUT = '#6b6b6b', TR = '#e2e2e2';
const C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const io = Easing.bezier(0.65, 0, 0.35, 1);
const k = (t: number, a: number, d: number, e = io) => interpolate(t, [a, a + d], [0, 1], {...C, easing: e});

// ---------- animation helpers (SVG, 1600x900 space) ----------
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
const Title: React.FC<{t: number; v?: [string, number]}> = ({t, v}) =>
  v ? <Up t={t} at={v[1]}><T x={110} y={155} s={fittedFont(v[0], 66, 1470)} w={800}>{v[0]}</T></Up> : null;

// ---------- face box (see timing.ts) ----------
const roundRect = ({x, y, w, h, r}: Box) =>
  `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} ` +
  `H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;

// ---------- scene templates (plan.json "type") ----------
/* eslint-disable @typescript-eslint/no-explicit-any */
type S = React.FC<{t: number; p: any; face?: string; embed?: boolean}> & {overlay?: boolean; standalone?: boolean};

const bigNumber: S = ({t, p}) => {
  const v = Math.round(p.value * k(t, p.at, 1.0, Easing.out(Easing.cubic)));
  let x = 140;
  return (
    <>
      {p.label && <Show t={t} at={p.label[1]}><T x={140} y={210} s={48} w={600} c={MUT}>{p.label[0]}</T></Show>}
      <Show t={t} at={p.at}><T x={140} y={430} s={210} w={800}>{(p.prefix || '') + v.toLocaleString('en-US') + (p.suffix || '')}</T></Show>
      {p.underline && <Draw t={t} at={p.underline} d="M150 485 Q600 520 1100 478" color={A} w={14} />}
      {(p.chips || []).map(([label, at, blue]: [string, number, boolean?]) => {
        const w = chipWidth(label), cx = x;
        x += w + 30;
        return (
          <Pop key={label} t={t} at={at}>
            <rect x={cx} y={590} width={w} height={110} rx={24} fill={blue ? A : '#fff'} stroke={blue ? A : MUT} strokeWidth={blue ? 0 : 3} />
            <T x={cx + w / 2} y={662} s={46} a="middle" c={blue ? '#fff' : INK}>{label}</T>
          </Pop>
        );
      })}
    </>
  );
};

const bigStat: S = ({t, p}) => (
  <>
    <Pop t={t} at={p.at}><T x={140} y={470} s={300} w={800} c={A}>{p.value}</T></Pop>
    {(p.lines || []).map(([line, at]: [string, number], i: number) => (
      <Up key={line} t={t} at={at}><T x={620} y={380 + i * 110} s={fittedFont(line, 96, 940)} w={800}>{line}</T></Up>
    ))}
    {p.stairs && <Draw t={t} at={p.stairs} dur={p.to ? Math.min(1.4, Math.max(0.3, p.to - p.stairs - 0.3)) : 1.4} color={A} w={10}
      d="M140 820 H260 V790 H380 V760 H500 V730 H620 V700 H740 V670 H860 V640 H980 V610 H1080" />}
  </>
);

const ROAD = 'M180 700 C380 700 360 420 560 420 C760 420 760 640 940 640 C1120 640 1120 300 1300 300';
const roadmap: S = ({t, p}) => {
  const stops = roadStops((p.stops || []).length);
  return (
  <>
    <Title t={t} v={p.title} />
    <Draw t={t} at={p.road} dur={1.2} d={ROAD} color={TR} w={34} />
    {p.progress && <Draw t={t} at={p.progress[0]} dur={p.progress[1]} d={ROAD} color={A} w={12} />}
    {(p.stops || []).map(([label, at]: [string, number], i: number) => (
      <Pop key={label + i} t={t} at={at}>
        <circle cx={stops[i].x} cy={stops[i].y} r={30} fill="#fff" stroke={MUT} strokeWidth={4} />
        <T x={stops[i].labelX} y={stops[i].labelY} s={fittedFont(label, 44, stops[i].anchor === 'middle' ? Math.min(stops[i].labelX - 20, 1560 - stops[i].labelX) * 2 : stops[i].anchor === 'end' ? stops[i].labelX - 20 : 1560 - stops[i].labelX)} a={stops[i].anchor}>{label}</T>
      </Pop>
    ))}
    {p.goal && (
      <Pop t={t} at={p.goal[1]}>
        <path d="M1300 300 V170" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M1300 170 H1400 L1375 200 L1400 230 H1300 Z" fill={A} />
        <circle cx={1300} cy={300} r={30} fill={A} />
        <T x={1272} y={215} s={fittedFont(p.goal[0], 44, 1240)} a="end">{p.goal[0]}</T>
      </Pop>
    )}
  </>
  );
};

const bars: S = ({t, p}) => {
  const list = p.bars as [string, number, number, boolean?][];
  const maxH = Math.max(...list.map((b) => b[1]));
  const lastX = 200 + (list.length - 1) * 280;
  return (
    <>
      <Title t={t} v={p.title} />
      <Draw t={t} at={p.axis ?? p.title?.[1] ?? 0} d={`M160 760 H${lastX + 260}`} w={4} />
      {list.map(([label, h, at, blue], i) => {
        const x = 200 + i * 280;
        return (
          <g key={label}>
            <Grow t={t} at={at}><path d={topRounded(x, 760 - h, 200, 760)} fill={blue ? A : TR} /></Grow>
            <Show t={t} at={at + 0.2}><T x={x + 100} y={760 - h - 30} s={fittedFont(label, 58, Math.min(x + 100 - 16, 1584 - (x + 100)) * 2)} w={800} a="middle">{label}</T></Show>
          </g>
        );
      })}
      {p.note && <Show t={t} at={p.note[1]}><T x={lastX + 230} y={760 - maxH + 20} s={52} w={700} c={MUT}>{p.note[0]}</T></Show>}
    </>
  );
};

const list: S = ({t, p}) => {
  const items = (p.items || []) as [string, number, boolean?][];
  const rows = listRows(items.length);
  return (
    <>
      <Title t={t} v={p.title} />
      {items.map(([name, at, blue], i) => {
        const row = rows[i];
        const w = listWidth(name);
        const font = fittedFont(name, row.font, w - 150);
        return (
          <Pop key={name + i} t={t} at={at}>
            <rect x={100} y={row.y} width={w} height={row.h} rx={28} fill={blue ? A : '#fff'} stroke={blue ? A : MUT} strokeWidth={3} />
            <circle cx={165} cy={row.cy} r={row.r} fill={blue ? '#fff' : A} />
            <T x={205} y={row.textY} s={font} c={blue ? '#fff' : INK}>{name}</T>
          </Pop>
        );
      })}
    </>
  );
};

const steps: S = ({t, p}) => {
  const items = (p.items || []) as [string, number][];
  const rows = stepRows(items.length);
  return (
    <>
      <Title t={t} v={p.title} />
      {items.slice(1).map(([, at], i) => {
        const a = rows[i];
        const b = rows[i + 1];
        return <Draw key={i} t={t} at={at - 0.3} dur={0.3} w={4} d={`M150 ${a.cy + a.r + 8} V${b.cy - b.r - 8}`} />;
      })}
      {items.map(([label, at], i) => {
        const row = rows[i];
        return (
          <g key={label + i}>
            <Pop t={t} at={at}>
              <circle cx={150} cy={row.cy} r={row.r} fill={A} />
              <T x={150} y={row.numY} s={row.font} w={800} c="#fff" a="middle">{i + 1}</T>
            </Pop>
            <Up t={t} at={at + 0.1}><T x={235} y={row.labelY} s={fittedFont(label, row.labelFont, 1320)} w={600}>{label}</T></Up>
          </g>
        );
      })}
    </>
  );
};

const WIDE_INTRO: Record<string, S> = {bigNumber, bigStat, roadmap, bars, list, steps};
export const SCENE_TYPES_WIDE: Record<string, S> = {...WIDE_INTRO, ...(LIBRARY_TYPES as Record<string, S>)};
export const SCENE_TYPES_VERT: Record<string, S> = {...(VERT_INTRO as Record<string, S>), ...(LIBRARY_TYPES as Record<string, S>)};
export const SCENE_TYPES: Record<string, S> = FORMAT === 'vertical' ? SCENE_TYPES_VERT : SCENE_TYPES_WIDE;
export function scenesFor(format: unknown) {
  return readFormat(format) === 'vertical' ? SCENE_TYPES_VERT : SCENE_TYPES_WIDE;
}

// ---------- overlays on top of your face ----------
const NameTag: React.FC<{t: number; p: any}> = ({t, p}) => {
  const vert = React.useContext(FormatCtx) === 'vertical';
  return (
    <div style={{position: 'absolute', left: vert ? 56 : 84, bottom: vert ? 420 : 96, opacity: k(t, p.at, 0.12), background: '#fff', border: '3px solid #111',
      borderRadius: 28, padding: vert ? '18px 36px 18px 24px' : '22px 44px 22px 30px', display: 'flex', alignItems: 'center', gap: 24, fontFamily}}>
      <div style={{width: vert ? 48 : 56, height: vert ? 48 : 56, borderRadius: 28, background: A}} />
      <div><div style={{fontSize: vert ? 44 : 50, fontWeight: 800, color: INK, lineHeight: 1.1}}>{p.title}</div>
        <div style={{fontSize: vert ? 30 : 34, color: '#555', lineHeight: 1.2}}>{p.sub}</div></div>
    </div>
  );
};
const KeyWord: React.FC<{t: number; p: any}> = ({t, p}) => {
  const vert = React.useContext(FormatCtx) === 'vertical';
  return (
    <div style={{position: 'absolute', left: vert ? SAFE.left : 0, right: vert ? SAFE.right : 0, bottom: vert ? 780 : 130, display: 'flex', justifyContent: 'center', opacity: k(t, p.at, 0.12)}}>
      <div style={{background: A, color: '#fff', fontFamily, fontSize: vert ? 64 : 84, fontWeight: 800, padding: vert ? '20px 40px' : '24px 60px', borderRadius: 28, lineHeight: 1.1, textAlign: 'center'}}>{p.text}</div>
    </div>
  );
};
const Caption: React.FC<{t: number; p: any}> = ({t, p}) => (
  <div style={{position: 'absolute', left: SAFE.left, right: SAFE.right, top: 1068, display: 'flex', justifyContent: 'center', opacity: k(t, p.at, 0.12)}}>
    <div style={{color: INK, fontFamily, fontSize: 64, fontWeight: 800, lineHeight: 1.1, textAlign: 'center'}}>{p.text}</div>
  </div>
);
const OVERLAY_TYPES: Record<string, React.FC<{t: number; p: any}>> = {name: NameTag, word: KeyWord, caption: Caption};

// layer="all": everything (used for preview stills).
// layer="graphics": no face video; the face box is a see-through hole. compose.py fills it with ffmpeg.
export const Intro: React.FC<{layer?: 'all' | 'graphics'; format?: string}> = ({layer = 'all', format}) => {
  const fmt = readFormat(format ?? (PLAN as {format?: string}).format);
  const FRAME = frameOf(fmt);
  const camAt = makeCamAt(PLAN.cam as [number, string][], fmt);
  const scenes = scenesFor(fmt);
  const t = useCurrentFrame() / FPS;
  const {box: b, graphic, layout} = camAt(t);
  const hole = `path(evenodd, "M0 0 H${FRAME.w} V${FRAME.h} H0 Z ${roundRect(b)}")`;
  const active = (PLAN.scenes as any[]).filter((s) => t >= s.from && t < s.to);
  const graphicScenes = active.filter((s) => !scenes[s.type]?.overlay);
  const overlayScenes = active.filter((s) => scenes[s.type]?.overlay);
  const vb = fmt === 'vertical' ? '0 0 1080 1920' : '0 0 1600 900';
  return (
    <FormatCtx.Provider value={fmt}>
    <AbsoluteFill style={{background: layer === 'all' ? (graphic ? '#fff' : '#000') : 'transparent', fontFamily}}>
      <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: b.r, overflow: 'hidden',
        boxShadow: graphic ? '0 0 0 4000px #fff' : 'none'}}>
        {layer === 'all' && <OffthreadVideo src={staticFile('raw.mp4')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
      </div>
      {graphic && (
        <svg viewBox={vb} style={{position: 'absolute', inset: 0, width: FRAME.w, height: FRAME.h, clipPath: hole}}>
          {graphicScenes.map((s) => {
            const Scene = scenes[s.type];
            return <Scene key={s.type + s.from} t={t} p={{...s, format: fmt}} face={layout} embed={!!Scene.standalone} />;
          })}
        </svg>
      )}
      {overlayScenes.map((s) => {
        const Scene = scenes[s.type];
            return <Scene key={s.type + s.from} t={t} p={{...s, format: fmt}} face={layout} />;
      })}
      {b.b > 0 && <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: b.r,
        boxSizing: 'border-box', border: `${b.b}px solid #fff`}} />}
      {(PLAN.overlays as any[]).filter((o) => t >= o.at && t < o.to).map((o) => {
        const O = OVERLAY_TYPES[o.type];
        return <O key={o.at} t={t} p={o} />;
      })}
    </AbsoluteFill>
    </FormatCtx.Provider>
  );
};
