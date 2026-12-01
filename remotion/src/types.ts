export type Word = { text: string; start: number; end: number; keepCase?: boolean };

export type CaptionStyle = {
  enabled: boolean;
  maxWords: number;
  position: 'lower' | 'center' | 'upper';
  fontFamily: string | null; // Google Font family name, e.g. "Bricolage Grotesque"
  fontWeight?: number;
  color: string;
  highlight: string | null; // active-word colour; null = no per-word highlight
  stroke: string | null;
  sizeScale?: number; // 1 = default size
  uppercase?: boolean;
  holdSec?: number; // how long a caption page stays after its last word (default 0.6)
  colorOverrides?: { from: number; to: number; color?: string; stroke?: string | null; highlight?: string | null }[]; // VO-time ranges (s)
};

export type Sfx = { src: string; at: number; volume?: number };

export type FinalProps = {
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
  visual: string | null; // path inside public/
  vo: string | null;
  voOffset: number; // seconds the VO starts after the visual starts
  music: string | null;
  musicVolume: number;
  duckTo: number;
  musicFadeIn?: number; // seconds, 0 = none (default 0.8)
  musicGain?: { from: number; to: number; gain: number }[];
  words: Word[];
  captions: CaptionStyle;
  sfx: Sfx[];
  background: string;
};
