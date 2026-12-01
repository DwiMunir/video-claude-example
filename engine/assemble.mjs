#!/usr/bin/env node
// Final assembly with Remotion: scene visual + VO + music (auto-ducked) + captions + SFX.
//
//   npm run assemble -- <slug> --ratio 9x16 [--no-captions] [--draft]
//   npm run assemble -- <slug> --all            (every ratio in project.formats)
//
// Inputs : out/visual-<ratio>.mp4, assets/vo/vo.mp3 + vo.timing.json, project.music, sfx.json (optional)
// Output : out/<slug>-<ratio>.mp4
import { mkdirSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { ROOT, RATIOS, env, parseArgs } from './lib/env.mjs';
import { loadProject, readJSON, writeJSON } from './lib/project.mjs';

const args = parseArgs();
const { dir, project } = loadProject(args._[0]);
const ratios = args.all ? project.formats : [args.ratio || project.formats[0]];
const remotionDir = path.join(ROOT, 'remotion');
const probe = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());

const browser = env('CHROMIUM_PATH') || ['/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'].find(existsSync);

for (const ratio of ratios) {
  const dims = RATIOS[ratio];
  if (!dims) { console.error(`✖ unknown ratio ${ratio}`); process.exit(2); }
  const job = `${project.slug}-${ratio}`;
  const pub = path.join(remotionDir, 'public', '_jobs', job);
  rmSync(pub, { recursive: true, force: true });
  mkdirSync(pub, { recursive: true });
  const put = (src, name) => { if (!src || !existsSync(src)) return null; copyFileSync(src, path.join(pub, name)); return `_jobs/${job}/${name}`; };

  const visualSrc = path.join(dir, 'out', `visual-${ratio}.mp4`);
  const visual = put(visualSrc, 'visual.mp4');
  const voSrc = path.join(dir, 'assets', 'vo', 'vo.mp3');
  const vo = put(voSrc, 'vo.mp3');
  const timing = readJSON(path.join(dir, 'assets', 'vo', 'vo.timing.json'), { words: [], duration: 0 });
  const music = project.music?.file ? put(path.join(dir, project.music.file), 'music' + path.extname(project.music.file)) : null;

  const sfxList = readJSON(path.join(dir, 'sfx.json'), []).map((s, i) => ({ ...s, src: put(path.join(dir, s.file), `sfx-${i}${path.extname(s.file)}`) })).filter((s) => s.src);

  const voOffset = Number(project.voOffsetSec ?? 0);
  const length = Math.max(visual ? probe(visualSrc) : 0, vo ? timing.duration + voOffset + 0.8 : 0);
  if (!length) { console.error('✖ nothing to assemble (no visual, no VO)'); process.exit(2); }

  const fps = project.fps || 30;
  const cap = project.captions || {};
  // captions.replace: [{ from: "sigap dot a i", to: "sigap.ai" }] — merges the matching
  // consecutive VO words into one caption word (spoken form ≠ written form).
  const norm = (x) => x.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  let words = timing.words || [];
  for (const r of cap.replace || []) {
    const pat = r.from.split(/\s+/).map(norm);
    const outW = [];
    for (let i = 0; i < words.length; i++) {
      if (pat.every((p, k) => words[i + k] && norm(words[i + k].text) === p)) {
        const last = words[i + pat.length - 1];
        const tail = r.keepPunctuation ? (last.text.match(/[.,!?…;:]+$/) || [''])[0] : '';
        outW.push({ text: r.to + tail, start: words[i].start, end: last.end, ...(r.keepCase !== false ? { keepCase: true } : {}) });
        i += pat.length - 1;
      } else outW.push(words[i]);
    }
    words = outW;
  }
  const props = {
    width: dims.width, height: dims.height, fps,
    durationInFrames: Math.ceil(length * fps),
    visual, vo, voOffset, music,
    musicVolume: project.music?.volume ?? 0.22,
    duckTo: project.music?.duckTo ?? 0.08,
    musicFadeIn: project.music?.fadeIn ?? 0.8,
    musicGain: project.music?.gainRanges || [],
    words,
    captions: { enabled: !args['no-captions'] && cap.enabled !== false, maxWords: cap.maxWords ?? 4, position: cap.position ?? 'lower', fontFamily: cap.fontFamily ?? null, fontWeight: cap.fontWeight ?? 800, color: cap.color ?? '#FFFFFF', highlight: cap.highlight ?? null, stroke: cap.stroke ?? '#000000', sizeScale: cap.sizeScale ?? 1, uppercase: !!cap.uppercase, colorOverrides: cap.colorOverrides || [], holdSec: cap.holdSec ?? 0.6 },
    sfx: sfxList.map(({ src, at, volume }) => ({ src, at, volume })),
    background: project.background || '#000000',
  };
  const propsFile = path.join(pub, 'props.json');
  writeJSON(propsFile, props);

  const out = path.join(dir, 'out', `${project.slug}-${ratio}${args.draft ? '-draft' : ''}.mp4`);
  mkdirSync(path.dirname(out), { recursive: true });
  const cli = ['remotion', 'render', 'src/index.ts', 'Final', out, `--props=${propsFile}`, '--codec=h264', '--audio-codec=aac', '--log=warn'];
  if (args.draft) cli.push('--scale=0.5', '--crf=28');
  else cli.push('--crf=18');
  if (browser) cli.push(`--browser-executable=${browser}`);
  console.log(`▶ ${ratio}  ${length.toFixed(2)}s  → ${path.relative(ROOT, out)}`);
  execFileSync('npx', cli, { cwd: remotionDir, stdio: 'inherit' });

  // loudness normalise to -14 LUFS (YouTube/TikTok/IG target); video re-encoded to limited-range yuv420p (platform-safe)
  const tmp = out.replace(/\.mp4$/, '.tmp.mp4');
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', out, '-vf', 'scale=out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-crf', args.draft ? '28' : '18', '-preset', 'medium', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-t', String(length), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', tmp]);
  execFileSync('mv', [tmp, out]);
  console.log(`✔ ${out}`);
}
