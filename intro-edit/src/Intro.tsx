import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import KEEP from './keep.json';

const {fontFamily} = loadFont('normal', {weights: ['400', '600', '700', '800'], subsets: ['latin']});

export const FPS = 30;
// Pause cuts: raw.mp4 keeps only these [start, end] spans of the original video.
// All times below are in the ORIGINAL video's seconds; toSrc maps output time to them.
const toSrc = (t: number) => {
  for (const [s, e] of KEEP as number[][]) {
    if (t < e - s) return s + t;
    t -= e - s;
  }
  const last = (KEEP as number[][])[KEEP.length - 1];
  return last[1];
};
export const DURATION = (KEEP as number[][]).reduce((n, [s, e]) => n + e - s, 0);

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
const Draw: React.FC<{t: number; at: number; dur?: number; d: string; color?: string; w?: number; dash?: string}> = ({t, at, dur = 0.7, d, color = INK, w = 5}) => (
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

// ---------- camera (your face) ----------
type Box = {x: number; y: number; w: number; h: number; r: number; b: number};
const FULL: Box = {x: 0, y: 0, w: 1920, h: 1080, r: 0, b: 0};
const CORNER: Box = {x: 1380, y: 648, w: 480, h: 372, r: 36, b: 6};
const RIGHT: Box = {x: 1032, y: 72, w: 816, h: 936, r: 36, b: 6};
const CAM: [number, Box][] = [
  [0, FULL], [2.6, CORNER], [7.5, FULL], [12.8, CORNER], [31.0, FULL], [35.0, RIGHT], [48.0, FULL],
];
const camAt = (t: number) => {
  let i = 0;
  while (i < CAM.length - 1 && t >= CAM[i + 1][0]) i++;
  const [start, cur] = CAM[i];
  const prev = i > 0 ? CAM[i - 1][1] : cur;
  const p = k(t, start, 0.45);
  const m = (key: keyof Box) => prev[key] + (cur[key] - prev[key]) * p;
  return {box: {x: m('x'), y: m('y'), w: m('w'), h: m('h'), r: m('r'), b: m('b')}, graphic: cur !== FULL || p < 1};
};

// ---------- graphic scenes ----------
const S750: React.FC<{t: number}> = ({t}) => {
  const v = Math.round(750000 * k(t, 2.84, 1.0, Easing.out(Easing.cubic)));
  return (
    <>
      <Show t={t} at={3.05}><T x={140} y={210} s={48} w={600} c={MUT}>Made in my career</T></Show>
      <Show t={t} at={2.84}><T x={140} y={430} s={210} w={800}>${v.toLocaleString('en-US')}</T></Show>
      <Draw t={t} at={4.0} d="M150 485 Q600 520 1100 478" color={A} w={14} />
      <Pop t={t} at={5.48}><rect x={140} y={590} width={330} height={110} rx={24} fill="#fff" stroke={MUT} strokeWidth={3} /><T x={305} y={662} s={46} a="middle">Software</T></Pop>
      <Pop t={t} at={6.08}><rect x={500} y={590} width={410} height={110} rx={24} fill={A} /><T x={705} y={662} s={46} a="middle" c="#fff">Automations</T></Pop>
    </>
  );
};

const SOne: React.FC<{t: number}> = ({t}) => (
  <>
    <Pop t={t} at={13.58}><T x={140} y={470} s={300} w={800} c={A}>1%</T></Pop>
    <Up t={t} at={14.28}><T x={620} y={380} s={96} w={800}>better</T></Up>
    <Up t={t} at={14.64}><T x={620} y={490} s={96} w={800}>every day</T></Up>
    <Draw t={t} at={14.7} dur={1.4} color={A} w={10}
      d="M140 820 H260 V790 H380 V760 H500 V730 H620 V700 H740 V670 H860 V640 H980 V610 H1080" />
  </>
);

const ROAD = 'M180 700 C380 700 360 420 560 420 C760 420 760 640 940 640 C1120 640 1120 300 1300 300';
const SRoad: React.FC<{t: number}> = ({t}) => {
  const stop = (x: number, y: number, at: number, label: string, ly: number, blue = false) => (
    <Pop t={t} at={at}>
      <circle cx={x} cy={y} r={30} fill={blue ? A : '#fff'} stroke={blue ? A : MUT} strokeWidth={4} />
      <T x={x} y={ly} s={44} a="middle">{label}</T>
    </Pop>
  );
  return (
    <>
      <Up t={t} at={18.9}><T x={120} y={150} s={66} w={800}>Your roadmap</T></Up>
      <Draw t={t} at={19.24} dur={1.2} d={ROAD} color={TR} w={34} />
      <Draw t={t} at={22.4} dur={3.7} d={ROAD} color={A} w={12} />
      {stop(180, 700, 19.3, 'Start', 790)}
      {stop(560, 420, 20.7, 'Tools', 350)}
      {stop(940, 640, 21.9, 'Automations', 730)}
      <Pop t={t} at={26.14}>
        <path d="M1300 300 V170" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M1300 170 H1400 L1375 200 L1400 230 H1300 Z" fill={A} />
        <circle cx={1300} cy={300} r={30} fill={A} />
        <T x={1272} y={215} s={44} a="end">First client</T>
      </Pop>
    </>
  );
};

const SBars: React.FC<{t: number}> = ({t}) => {
  const bars: [number, number, string, number, boolean][] = [
    [200, 120, '$5K', 27.86, false], [480, 240, '$10K', 28.36, false], [760, 360, '$15K', 29.08, true],
  ];
  return (
    <>
      <Up t={t} at={27.1}><T x={120} y={150} s={66} w={800}>Your first client pays</T></Up>
      <Draw t={t} at={27.2} d="M160 760 H1020" w={4} />
      {bars.map(([x, h, label, at, blue]) => (
        <g key={label}>
          <Grow t={t} at={at}><path d={topRounded(x, 760 - h, 200, 760)} fill={blue ? A : TR} /></Grow>
          <Show t={t} at={at + 0.2}><T x={x + 100} y={760 - h - 30} s={58} w={800} a="middle">{label}</T></Show>
        </g>
      ))}
      <Show t={t} at={29.7}><T x={990} y={420} s={52} w={700} c={MUT}>per job</T></Show>
    </>
  );
};

const STools: React.FC<{t: number}> = ({t}) => {
  const tools: [string, number][] = [['Grok', 37.2], ['Claude', 37.9], ['ChatGPT', 38.8]];
  return (
    <>
      <Up t={t} at={35.4}><T x={100} y={160} s={66} w={800}>The tools</T></Up>
      {tools.map(([name, at], i) => (
        <Pop key={name} t={t} at={at}>
          <rect x={100} y={260 + i * 150} width={520} height={120} rx={28} fill={i === 1 ? A : '#fff'} stroke={i === 1 ? A : MUT} strokeWidth={3} />
          <circle cx={165} cy={320 + i * 150} r={16} fill={i === 1 ? '#fff' : A} />
          <T x={205} y={338 + i * 150} s={52} c={i === 1 ? '#fff' : INK}>{name}</T>
        </Pop>
      ))}
    </>
  );
};

const SSteps: React.FC<{t: number}> = ({t}) => {
  const steps: [string, number][] = [['Know the tools', 40.52], ['Use the tools', 41.66], ['Make it a superpower', 44.84], ['Learn the connectors', 46.96]];
  return (
    <>
      <Up t={t} at={40.4}><T x={100} y={160} s={66} w={800}>Level up</T></Up>
      {steps.slice(1).map(([, at], i) => (
        <Draw key={i} t={t} at={at - 0.3} dur={0.3} w={4} d={`M150 ${290 + i * 150 + 58} V${290 + (i + 1) * 150 - 58}`} />
      ))}
      {steps.map(([label, at], i) => (
        <g key={label}>
          <Pop t={t} at={at}>
            <circle cx={150} cy={290 + i * 150} r={50} fill={A} />
            <T x={150} y={308 + i * 150} s={52} w={800} c="#fff" a="middle">{i + 1}</T>
          </Pop>
          <Up t={t} at={at + 0.1}><T x={235} y={306 + i * 150} s={46} w={600}>{label}</T></Up>
        </g>
      ))}
    </>
  );
};

const SCENES: [number, number, React.FC<{t: number}>][] = [
  [2.6, 7.95, S750], [12.8, 16.2, SOne], [16.2, 27.0, SRoad], [27.0, 31.45, SBars], [35.0, 40.3, STools], [40.3, 48.45, SSteps],
];

// ---------- overlays on top of your face ----------
const NameTag: React.FC<{t: number}> = ({t}) => (
  <div style={{position: 'absolute', left: 84, bottom: 96, opacity: k(t, 1.1, 0.12), background: '#fff', border: '3px solid #111',
    borderRadius: 28, padding: '22px 44px 22px 30px', display: 'flex', alignItems: 'center', gap: 24, fontFamily}}>
    <div style={{width: 56, height: 56, borderRadius: 28, background: A}} />
    <div><div style={{fontSize: 50, fontWeight: 800, color: INK, lineHeight: 1.1}}>Zach</div>
      <div style={{fontSize: 34, color: '#555', lineHeight: 1.2}}>AI automation</div></div>
  </div>
);
const KeyWord: React.FC<{t: number; at: number; text: string}> = ({t, at, text}) => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 130, display: 'flex', justifyContent: 'center', opacity: k(t, at, 0.12)}}>
    <div style={{background: A, color: '#fff', fontFamily, fontSize: 84, fontWeight: 800, padding: '24px 60px', borderRadius: 28, lineHeight: 1.1}}>{text}</div>
  </div>
);
const OVERLAYS: [number, number, (t: number) => React.ReactNode][] = [
  [1.1, 2.75, (t) => <NameTag t={t} />],
  [8.74, 11.4, (t) => <KeyWord t={t} at={8.74} text="Worked with big companies" />],
  [11.4, 12.95, (t) => <KeyWord t={t} at={11.4} text="Like Disney" />],
  [32.6, 35.1, (t) => <KeyWord t={t} at={32.6} text="Easier than you think" />],
];

export const Intro: React.FC = () => {
  const t = toSrc(useCurrentFrame() / FPS);
  const {box: b, graphic} = camAt(t);
  return (
    <AbsoluteFill style={{background: '#fff', fontFamily}}>
      {graphic && (
        <svg viewBox="0 0 1600 900" style={{position: 'absolute', inset: 0, width: 1920, height: 1080}}>
          {SCENES.filter(([s, e]) => t >= s && t < e).map(([s, , S]) => <S key={s} t={t} />)}
        </svg>
      )}
      <div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: b.r, overflow: 'hidden',
        boxSizing: 'border-box', outline: b.b ? `${b.b}px solid #fff` : 'none', outlineOffset: -b.b}}>
        <OffthreadVideo src={staticFile('raw.mp4')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      {OVERLAYS.filter(([s, e]) => t >= s && t < e).map(([s, , render]) => <React.Fragment key={s}>{render(t)}</React.Fragment>)}
    </AbsoluteFill>
  );
};
