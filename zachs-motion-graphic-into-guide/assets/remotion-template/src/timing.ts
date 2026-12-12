// Shared by the video (Intro.tsx) and the face compositor (render.mjs), so both agree on every frame.
import {interpolate, Easing} from 'remotion';

export type Box = {x: number; y: number; w: number; h: number; r: number; b: number};
export const BOXES: Record<string, Box> = {
  full: {x: 0, y: 0, w: 1920, h: 1080, r: 0, b: 0},
  corner: {x: 1380, y: 648, w: 480, h: 372, r: 36, b: 6},
  right: {x: 1032, y: 72, w: 816, h: 936, r: 36, b: 6},
};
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
export const durationOf = (keep: number[][]) => keep.reduce((n, [s, e]) => n + e - s, 0);

// Where the face box is at original time t. graphic = a graphic fills the rest of the screen.
export const makeCamAt = (cam: [number, string][]) => {
  const list = cam.map(([at, name]) => [at, name, BOXES[name]] as [number, string, Box]);
  return (t: number) => {
    let i = 0;
    while (i < list.length - 1 && t >= list[i + 1][0]) i++;
    const [start, layout, cur] = list[i];
    const prev = i > 0 ? list[i - 1][2] : cur;
    const p = interpolate(t, [start, start + CAM_MOVE], [0, 1], {...clamp, easing: io});
    const m = (key: keyof Box) => prev[key] + (cur[key] - prev[key]) * p;
    return {box: {x: m('x'), y: m('y'), w: m('w'), h: m('h'), r: m('r'), b: m('b')} as Box, graphic: cur !== BOXES.full || p < 1, layout};
  };
};
