#!/usr/bin/env node
// Visual verification (bang-motion step 5): capture key seconds → contact sheet.
//
//   npm run scene:snap -- <slug> --ratio 9x16 [--times 0.5,3,7.2] [--auto]
//
// --auto (default when --times is missing): one frame 0.4s after every VO scene start
// + mid-scene + the last frame. Output: projects/<slug>/snaps/<ratio>/t*.png and contact.png
import { mkdirSync, existsSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { parseArgs } from './lib/env.mjs';
import { projectDir, readJSON } from './lib/project.mjs';
import { launch, openScene, seek } from './lib/browser.mjs';

const args = parseArgs();
let html = args.html, outDir = args.out;
let dir;
const ratio = args.ratio || '16x9';
if (!html) {
  dir = projectDir(args._[0]);
  html = path.join(dir, 'scenes', ratio, 'index.html');
  outDir = outDir || path.join(dir, 'snaps', ratio);
}
if (existsSync(outDir)) rmSync(outDir, { recursive: true });
mkdirSync(outDir, { recursive: true });

const browser = await launch();
const { page, meta, errors } = await openScene(browser, html);

let times = args.times ? String(args.times).split(',').map(Number) : [];
if (!times.length) {
  const tf = dir && path.join(dir, 'assets', 'vo', 'vo.timing.json');
  if (tf && existsSync(tf)) {
    for (const s of readJSON(tf).scenes) times.push(s.start + 0.4, (s.start + s.end) / 2);
  } else for (let t = 0.5; t < meta.DURATION; t += Math.max(2, meta.DURATION / 12)) times.push(t);
  times.push(meta.DURATION - 0.05);
}
times = [...new Set(times.map((t) => +Math.min(Math.max(t, 0), meta.DURATION - 0.01).toFixed(2)))].sort((a, b) => a - b);

const files = [];
for (const t of times) {
  await seek(page, t);
  const f = path.join(outDir, `t${String(t.toFixed(2)).replace('.', '_').padStart(6, '0')}.png`);
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: meta.W, height: meta.H } });
  files.push(f);
}
await browser.close();

// contact sheet with timestamps
const cols = meta.W > meta.H ? 3 : 5;
const rows = Math.ceil(files.length / cols);
const tw = meta.W > meta.H ? 640 : 324;
const th = Math.round(tw * meta.H / meta.W);
const inputs = files.flatMap((f) => ['-i', f]);
const parts = files.map((f, i) => `[${i}:v]scale=${tw}:${th},drawtext=text='${times[i].toFixed(2)}s':x=8:y=8:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6[v${i}]`);
const pad = [];
for (let i = files.length; i < rows * cols; i++) { parts.push(`color=c=gray:s=${tw}x${th}:d=1[v${i}]`); pad.push(i); }
const all = Array.from({ length: rows * cols }, (_, i) => `[v${i}]`).join('');
const layout = Array.from({ length: rows * cols }, (_, i) => `${(i % cols) * tw}_${Math.floor(i / cols) * th}`).join('|');
const contact = path.join(outDir, 'contact.png');
execFileSync('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex', `${parts.join(';')};${all}xstack=inputs=${rows * cols}:layout=${layout}[out]`, '-map', '[out]', '-frames:v', '1', contact]);
console.log(`✔ ${files.length} frames → ${contact}`);
if (errors.length) console.log('⚠ page errors:\n  ' + [...new Set(errors)].slice(0, 10).join('\n  '));
