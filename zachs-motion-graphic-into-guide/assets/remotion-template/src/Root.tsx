import React from 'react';
import {Composition} from 'remotion';
import {Intro, FPS, DURATION} from './Intro';
import {Gallery, GALLERY_DURATION} from './Gallery';

export const Root: React.FC = () => (
  <>
    <Composition id="Intro" component={Intro} durationInFrames={Math.round(DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Gallery" component={Gallery} durationInFrames={Math.max(1, Math.ceil(GALLERY_DURATION * FPS))} fps={FPS} width={1920} height={1080} />
  </>
);
