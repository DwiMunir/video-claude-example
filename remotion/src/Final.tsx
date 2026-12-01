import React, { useMemo } from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useVideoConfig } from 'remotion';
import { Captions } from './Captions';
import type { FinalProps, Word } from './types';

// Merge word timings into "speaking" spans (gaps < 0.6s are bridged).
const speakingSpans = (words: Word[], offset: number) => {
  const spans: [number, number][] = [];
  for (const w of words) {
    const s = w.start + offset, e = w.end + offset;
    const last = spans[spans.length - 1];
    if (last && s - last[1] < 0.6) last[1] = Math.max(last[1], e);
    else spans.push([s, e]);
  }
  return spans;
};

export const Final: React.FC<FinalProps> = (p) => {
  const { fps, durationInFrames } = useVideoConfig();
  const total = durationInFrames / fps;
  const spans = useMemo(() => speakingSpans(p.words, p.voOffset), [p.words, p.voOffset]);

  // Music gain: duck under VO (attack .25s, release .6s), fade in 0.8s, fade out 1.5s.
  const musicVolume = (f: number) => {
    const t = f / fps;
    let duck = 0;
    for (const [s, e] of spans) {
      if (t >= s && t <= e) { duck = 1; break; }
      if (t < s && s - t < 0.25) duck = Math.max(duck, 1 - (s - t) / 0.25);
      if (t > e && t - e < 0.6) duck = Math.max(duck, 1 - (t - e) / 0.6);
    }
    const level = p.musicVolume + (p.duckTo - p.musicVolume) * duck;
    const fadeIn = Math.min(1, t / 0.8);
    const fadeOut = Math.min(1, Math.max(0, (total - t) / 1.5));
    return level * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: p.background }}>
      {p.visual ? <OffthreadVideo src={staticFile(p.visual)} muted style={{ width: '100%', height: '100%' }} /> : null}
      {p.music ? <Audio src={staticFile(p.music)} volume={musicVolume} loop /> : null}
      {p.vo ? (
        <Sequence from={Math.round(p.voOffset * fps)} name="VO">
          <Audio src={staticFile(p.vo)} />
        </Sequence>
      ) : null}
      {p.sfx.map((s, i) => (
        <Sequence key={i} from={Math.round(s.at * fps)} name={`sfx-${i}`}>
          <Audio src={staticFile(s.src)} volume={s.volume ?? 0.6} />
        </Sequence>
      ))}
      {p.captions.enabled && p.words.length ? <Captions words={p.words} offset={p.voOffset} style={p.captions} /> : null}
    </AbsoluteFill>
  );
};
