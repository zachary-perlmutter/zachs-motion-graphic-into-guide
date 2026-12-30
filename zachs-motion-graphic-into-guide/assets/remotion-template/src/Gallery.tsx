import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import GALLERY from './motion/gallery.json';
import {FPS, scenesFor} from './Intro';
import {FACE_CARD, readFormat} from './format';

export const GALLERY_DURATION = GALLERY.duration;

const FaceCard: React.FC = () => (
  <g>
    <rect x={FACE_CARD.x} y={FACE_CARD.y} width={FACE_CARD.w} height={FACE_CARD.h} rx={FACE_CARD.r} fill="#2b2f35" />
    <circle cx={FACE_CARD.x + FACE_CARD.w / 2} cy={FACE_CARD.y + 210} r={78} fill="#4a5059" />
    <path
      d={`M${FACE_CARD.x + 180} ${FACE_CARD.y + FACE_CARD.h} Q${FACE_CARD.x + 200} ${FACE_CARD.y + 360} ${FACE_CARD.x + FACE_CARD.w / 2} ${FACE_CARD.y + 350} Q${FACE_CARD.x + FACE_CARD.w - 200} ${FACE_CARD.y + 360} ${FACE_CARD.x + FACE_CARD.w - 180} ${FACE_CARD.y + FACE_CARD.h} Z`}
      fill="#4a5059"
    />
    <rect x={FACE_CARD.x} y={FACE_CARD.y} width={FACE_CARD.w} height={FACE_CARD.h} rx={FACE_CARD.r} fill="none" stroke="#fff" strokeWidth={6} />
  </g>
);

export const Gallery: React.FC<{format?: string}> = ({format}) => {
  const t = useCurrentFrame() / FPS;
  const vertical = readFormat(format) === 'vertical';
  const seg = GALLERY.segments.find((s) => t >= s.from && t < s.to) ?? GALLERY.segments[GALLERY.segments.length - 1];
  const Scene = scenesFor(vertical ? 'vertical' : 'wide')[seg.type];
  const local = t - seg.from;
  if (!Scene) return <AbsoluteFill style={{background: '#fff'}} />;
  const params = {...seg.params, from: 0, start: 0, fit: false, format: vertical ? 'vertical' : 'wide'} as Record<string, unknown>;
  if (Scene.standalone) {
    if (!vertical) {
      return (
        <AbsoluteFill style={{background: '#fff'}}>
          <Scene t={local} p={params} />
        </AbsoluteFill>
      );
    }
    const overlay = !!Scene.overlay;
    return (
      <AbsoluteFill style={{background: overlay ? '#2b2f35' : '#fff'}}>
        <svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
          <Scene t={local} p={params} embed />
          {!overlay && seg.type !== 'faceCorner' && seg.type !== 'faceMoves' && <FaceCard />}
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: '#fff'}}>
      <svg viewBox={vertical ? '0 0 1080 1920' : '0 0 1600 900'} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
        <Scene t={local} p={params} />
        {vertical && <FaceCard />}
      </svg>
    </AbsoluteFill>
  );
};
