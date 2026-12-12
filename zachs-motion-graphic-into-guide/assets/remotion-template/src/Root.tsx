import React from 'react';
import {Composition} from 'remotion';
import {Intro, FPS, DURATION} from './Intro';

export const Root: React.FC = () => (
  <Composition id="Intro" component={Intro} durationInFrames={Math.round(DURATION * FPS)} fps={FPS} width={1920} height={1080} />
);
