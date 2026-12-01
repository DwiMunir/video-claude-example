import React, { useEffect, useMemo, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { CaptionStyle, Word } from './types';

type Page = { words: Word[]; start: number; end: number };

const buildPages = (words: Word[], maxWords: number, hold = 0.6): Page[] => {
  const pages: Page[] = [];
  let cur: Word[] = [];
  const flush = () => { if (cur.length) pages.push({ words: cur, start: cur[0].start, end: cur[cur.length - 1].end }); cur = []; };
  words.forEach((w, i) => {
    const prev = words[i - 1];
    if (cur.length && (cur.length >= maxWords || (prev && w.start - prev.end > 0.45))) flush();
    cur.push(w);
    if (/[.!?…]$/.test(w.text) || /[,;:]$/.test(w.text) && cur.length >= 2) flush();
  });
  flush();
  // keep each page on screen until the next one starts (max +0.6s)
  return pages.map((p, i) => ({ ...p, end: Math.min(pages[i + 1]?.start ?? p.end + hold, p.end + hold) }));
};

const useGoogleFont = (family: string | null, weight: number) => {
  const [handle] = useState(() => (family ? delayRender(`font ${family}`) : null));
  useEffect(() => {
    if (!family || handle === null) return;
    const id = 'cap-font';
    const done = () => document.fonts.load(`${weight} 48px "${family}"`).then(() => document.fonts.ready).finally(() => continueRender(handle));
    let link = document.getElementById(id) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, '+')}:wght@${weight}&display=block`;
      link.onload = done;
      link.onerror = () => continueRender(handle);
      document.head.appendChild(link);
    } else if (link.sheet) done();
    else link.addEventListener('load', done);
  }, [family, weight, handle]);
};

export const Captions: React.FC<{ words: Word[]; offset: number; style: CaptionStyle }> = ({ words, offset, style }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const weight = style.fontWeight ?? 800;
  useGoogleFont(style.fontFamily, weight);
  const pages = useMemo(() => buildPages(words, style.maxWords || 4, style.holdSec ?? 0.6), [words, style.maxWords, style.holdSec]);
  const t = frame / fps - offset;
  const page = pages.find((p) => t >= p.start - 0.05 && t < p.end);
  if (!page) return null;

  const ov = (style.colorOverrides || []).find((o) => page.start >= o.from && page.start < o.to);
  const color = ov?.color ?? style.color;
  const stroke = ov && 'stroke' in ov ? ov.stroke ?? null : style.stroke;
  const highlight = ov && 'highlight' in ov ? ov.highlight ?? null : style.highlight;

  const portrait = height > width;
  const base = (portrait ? width * 0.072 : height * 0.075) * (style.sizeScale ?? 1);
  const top = style.position === 'upper' ? '14%' : style.position === 'center' ? '50%' : portrait ? '68%' : '80%';
  const pageFrame = Math.round((page.start) * fps);
  const enter = spring({ frame: frame - pageFrame - Math.round(offset * fps), fps, config: { damping: 18, stiffness: 220 } });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute', left: '7%', right: '7%', top, transform: `translateY(-50%) scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
          opacity: enter, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `0 ${base * 0.28}px`,
          fontFamily: style.fontFamily ? `"${style.fontFamily}", system-ui, sans-serif` : 'system-ui, sans-serif',
          fontWeight: weight, fontSize: base, lineHeight: 1.12, textAlign: 'center',
          textTransform: style.uppercase ? 'uppercase' : 'none',
        }}
      >
        {page.words.map((w, i) => {
          const active = t >= w.start && t < (page.words[i + 1]?.start ?? page.end);
          const style2 = { color, stroke, highlight };
          return (
            <span
              key={i}
              style={{
                color: active && style2.highlight ? style2.highlight : style2.color,
                WebkitTextStroke: style2.stroke ? `${Math.max(2, base * 0.06)}px ${style2.stroke}` : undefined,
                paintOrder: 'stroke fill',
                textShadow: style2.stroke ? `0 ${base * 0.05}px ${base * 0.12}px rgba(0,0,0,.45)` : undefined,
                transform: active && style2.highlight ? 'scale(1.06)' : 'none',
                display: 'inline-block',
                textTransform: w.keepCase ? 'none' : undefined,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
