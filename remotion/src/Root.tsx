import React from 'react';
import { Composition } from 'remotion';
import { Final } from './Final';
import type { FinalProps } from './types';

const defaults: FinalProps = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 150,
  visual: null,
  vo: null,
  voOffset: 0,
  music: null,
  musicVolume: 0.22,
  duckTo: 0.08,
  words: [
    { text: 'Preview', start: 0.2, end: 0.7 },
    { text: 'caption', start: 0.7, end: 1.2 },
    { text: 'engine', start: 1.2, end: 1.9 },
  ],
  captions: { enabled: true, maxWords: 4, position: 'lower', fontFamily: null, color: '#FFFFFF', highlight: '#FFD400', stroke: '#000000' },
  sfx: [],
  background: '#000000',
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Final"
    component={Final}
    defaultProps={defaults}
    width={defaults.width}
    height={defaults.height}
    fps={defaults.fps}
    durationInFrames={defaults.durationInFrames}
    calculateMetadata={({ props }) => ({
      width: props.width,
      height: props.height,
      fps: props.fps,
      durationInFrames: props.durationInFrames,
    })}
  />
);
