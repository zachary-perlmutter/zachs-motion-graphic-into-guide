// Shared by the video (Intro.tsx) and the face compositor (render.mjs), so both agree on every frame.
import {interpolate, Easing} from 'remotion';
import {boxesOf, isFullLayout, readFormat, type Box, type Format} from './format.ts';

export type {Box};
export {BOXES_WIDE as BOXES} from './format.ts';
export const CAM_MOVE = 0.45; // seconds for the face box to move

const io = Easing.bezier(0.65, 0, 0.35, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Output time -> original-video time, through the kept spans of the pause cut.
export const makeToSrc = (keep: number[][]) => (t: number) => {
  for (const [s, e] of keep) {
    if (t < e - s) return s + t;
    t -= e - s;
  }
  return keep[keep.length - 1][1];
};
// Original-video time -> output time. A moment inside a cut lands on the cut.
export const makeToOut = (keep: number[][]) => (src: number) => {
  let out = 0;
  for (const [s, e] of keep) {
    if (src <= s) return out;
    if (src < e) return out + src - s;
    out += e - s;
  }
  return out;
};

// plan.json is written in original-video seconds. Move every time in it to output time once,
// so motion plays at full length even when a pause cut falls in the middle of it.
// A new scene type with its own time fields needs them listed here.
/* eslint-disable @typescript-eslint/no-explicit-any */
export const planToOut = <T extends {cam: any; overlays?: any; scenes?: any}>(plan: T, toOut: (s: number) => number): T => {
  const at = (v: any) => (typeof v === 'number' ? toOut(v) : v);
  const inRow = (i: number) => (row: any) => (Array.isArray(row) ? row.map((v, j) => (j === i ? at(v) : v)) : row);
  const rows = (i: number) => (list: any) => (Array.isArray(list) ? list.map(inRow(i)) : list);
  const span = (v: any) => (Array.isArray(v) ? [toOut(v[0]), toOut(v[0] + v[1]) - toOut(v[0])] : v);
  const times = (list: any) => (Array.isArray(list) ? list.map(at) : list);
  const FIELDS: Record<string, (v: any) => any> = {
    from: at, to: at, start: at, at, underline: at, stairs: at, road: at, axis: at,
    title: inRow(1), label: inRow(1), goal: inRow(1), note: inRow(1),
    chips: rows(1), lines: rows(1), stops: rows(1), items: rows(1), bars: rows(2),
    progress: span, countAt: times, beats: times,
  };
  const convert = (o: any) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, FIELDS[k] ? FIELDS[k](v) : v]));
  return {...plan, cam: rows(0)(plan.cam), overlays: (plan.overlays || []).map(convert), scenes: (plan.scenes || []).map(convert)};
};

export const durationOf = (keep: number[][]) => keep.reduce((n, [s, e]) => n + e - s, 0);

function boxFor(boxes: Record<string, Box>, name: string): Box {
  return boxes[name] || boxes.corner || boxes.full;
}

// Where the face box is at time t (same clock as the cam list). graphic = a graphic fills the rest of the screen.
export const makeCamAt = (cam: [number, string][], format: Format | unknown = 'wide') => {
  const boxes = boxesOf(readFormat(format));
  const list = cam.map(([at, name]) => [at, name, boxFor(boxes, name)] as [number, string, Box]);
  return (t: number) => {
    let i = 0;
    while (i < list.length - 1 && t >= list[i + 1][0]) i++;
    const [start, layout, cur] = list[i];
    const prev = i > 0 ? list[i - 1][2] : cur;
    const p = interpolate(t, [start, start + CAM_MOVE], [0, 1], {...clamp, easing: io});
    const m = (key: keyof Box) => prev[key] + (cur[key] - prev[key]) * p;
    const movingToFull = isFullLayout(layout) && p < 1;
    return {
      box: {x: m('x'), y: m('y'), w: m('w'), h: m('h'), r: m('r'), b: m('b')} as Box,
      graphic: !isFullLayout(layout) || movingToFull,
      layout,
    };
  };
};
