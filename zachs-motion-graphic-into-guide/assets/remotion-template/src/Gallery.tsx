import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import GALLERY from './motion/gallery.json';
import {FPS, SCENE_TYPES} from './Intro';

export const GALLERY_DURATION = GALLERY.duration;

export const Gallery: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const seg = GALLERY.segments.find((s) => t >= s.from && t < s.to) ?? GALLERY.segments[GALLERY.segments.length - 1];
  const Scene = SCENE_TYPES[seg.type];
  const local = t - seg.from;
  if (!Scene) return <AbsoluteFill style={{background: '#fff'}} />;
  if (Scene.standalone) {
    return (
      <AbsoluteFill style={{background: '#fff'}}>
        <Scene t={local} p={{...seg.params, from: 0, start: 0, fit: false}} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: '#fff'}}>
      <svg viewBox="0 0 1600 900" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
        <Scene t={local} p={seg.params as Record<string, unknown>} />
      </svg>
    </AbsoluteFill>
  );
};
