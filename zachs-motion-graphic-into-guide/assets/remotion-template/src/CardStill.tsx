import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CARDS} from './motion/library';
import {CardView} from './motion/engine';

// One card at a chosen moment, for stills and the label check.
export const CardStill: React.FC<{type?: string; title?: string; texts?: string[]; ms?: number; face?: string}> = ({type = 'flow', title, texts, ms, face}) => {
  const card = CARDS.find((c) => c.type === type) ?? CARDS[0];
  const t = (ms ?? card.stillMs) / 1000;
  return (
    <AbsoluteFill style={{background: card.overlay ? 'transparent' : '#fff'}}>
      <CardView card={card} t={t} face={face} p={{from: 0, start: 0, fit: false, title, texts}} />
    </AbsoluteFill>
  );
};
