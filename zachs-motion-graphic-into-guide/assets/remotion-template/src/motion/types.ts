import type {FC} from 'react';

export type TextSlot = {id: string; def: string; role: 'title' | 'text'};
export type CountSlot = {id: string; to: number; from: number; atMs: number; durMs: number};
export type BeatSlot = {id: string; ms: number; fx: string; durMs: number; count?: number};

export type CardDef = {
  type: string;
  name: string;
  look: string;
  section: string;
  overlay: boolean;
  clearsCorner: boolean;
  clearsRight: boolean;
  fit: 'auto' | 'none';
  seconds: number;
  stillMs: number;
  titleIndex: number;
  texts: TextSlot[];
  counts: CountSlot[];
  beats: BeatSlot[];
  svg: string;
  /** Set on scenes Zach does not want in a video unless he asks. */
  hold?: boolean;
};

export type SceneProps = {t: number; p: Record<string, unknown>; face?: string; embed?: boolean};
export type SceneComp = FC<SceneProps> & {overlay?: boolean; standalone?: boolean};
