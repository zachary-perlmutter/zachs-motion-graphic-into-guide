// Frame size, safe zones, and face boxes for wide (16:9) and vertical (9:16).
// plan.json "format": "vertical" selects the phone layout. Anything else stays 16:9.

export type Format = 'wide' | 'vertical';

export const WIDE = {w: 1920, h: 1080, vbW: 1600, vbH: 900} as const;
export const VERT = {w: 1080, h: 1920, vbW: 1080, vbH: 1920} as const;

// Instagram / TikTok keep-out on a 1080×1920 frame.
export const SAFE = {
  top: 250,
  bottom: 384, // ~20% caption and UI
  right: 140, // like / comment / share column
  left: 48,
} as const;

export type Box = {x: number; y: number; w: number; h: number; r: number; b: number};

export const BOXES_WIDE: Record<string, Box> = {
  full: {x: 0, y: 0, w: 1920, h: 1080, r: 0, b: 0},
  corner: {x: 1380, y: 648, w: 480, h: 372, r: 36, b: 6},
  right: {x: 1032, y: 72, w: 816, h: 936, r: 36, b: 6},
};

// Vertical: graphics sit in the top safe band; the speaker is a rounded card below.
// `corner`, `right`, and `split` all use that card. `full` is the whole frame.
export const FACE_CARD: Box = {x: 48, y: 1148, w: 984, h: 560, r: 40, b: 6};
export const BOXES_VERT: Record<string, Box> = {
  full: {x: 0, y: 0, w: 1080, h: 1920, r: 0, b: 0},
  corner: FACE_CARD,
  right: FACE_CARD,
  split: FACE_CARD,
};

export function readFormat(value: unknown): Format {
  return value === 'vertical' || value === '9:16' || value === 'reel' ? 'vertical' : 'wide';
}

export function frameOf(format: Format) {
  return format === 'vertical' ? VERT : WIDE;
}

export function boxesOf(format: Format) {
  return format === 'vertical' ? BOXES_VERT : BOXES_WIDE;
}

export function isFullLayout(name: string) {
  return name === 'full';
}
