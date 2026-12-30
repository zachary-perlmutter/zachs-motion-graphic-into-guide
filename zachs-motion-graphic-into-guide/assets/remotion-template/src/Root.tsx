import React from 'react';
import {Composition} from 'remotion';
import {Intro, FPS, DURATION} from './Intro';
import {Gallery, GALLERY_DURATION} from './Gallery';
import {CardStill} from './CardStill';
import PLAN from './plan.json';
import {frameOf, readFormat} from './format';

const planFormat = readFormat((PLAN as {format?: string}).format);
const planFrame = frameOf(planFormat);

export const Root: React.FC = () => (
  <>
    <Composition
      id="Intro"
      component={Intro}
      durationInFrames={Math.round(DURATION * FPS)}
      fps={FPS}
      width={planFrame.w}
      height={planFrame.h}
      defaultProps={{layer: 'all', format: planFormat}}
      calculateMetadata={({props}) => {
        const frame = frameOf(readFormat((props as {format?: string}).format ?? (PLAN as {format?: string}).format));
        return {width: frame.w, height: frame.h};
      }}
    />
    <Composition id="Gallery" component={Gallery} durationInFrames={Math.max(1, Math.ceil(GALLERY_DURATION * FPS))} fps={FPS} width={1920} height={1080} defaultProps={{format: 'wide'}} />
    <Composition id="GalleryVertical" component={Gallery} durationInFrames={Math.max(1, Math.ceil(GALLERY_DURATION * FPS))} fps={FPS} width={1080} height={1920} defaultProps={{format: 'vertical'}} />
    <Composition id="CardStill" component={CardStill} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={{type: 'flow'}} />
  </>
);
