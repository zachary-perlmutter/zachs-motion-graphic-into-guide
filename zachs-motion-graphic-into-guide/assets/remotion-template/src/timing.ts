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
export const durationOf = (keep: number[][]) => keep.reduce((n, [s, e]) => n + e - s, 0);

function boxFor(boxes: Record<string, Box>, name: string): Box {
  return boxes[name] || boxes.corner || boxes.full;
}

// Where the face box is at original time t. graphic = a graphic fills the rest of the screen.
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
