#!/usr/bin/env node
// Render a bang-motion index.html (window.OPENER contract) frame-by-frame → silent MP4.
//
//   npm run scene:render -- <slug> --ratio 9x16 [--fps 30] [--from 0 --to 12] [--workers 3] [--png]
//   npm run scene:render -- --html path/to/index.html --out out.mp4
//
// Default input : projects/<slug>/scenes/<ratio>/index.html
// Default output: projects/<slug>/out/visual-<ratio>.mp4
// The time range is split across N parallel browser pages (the timeline is deterministic,
// so segments can be rendered independently) and the segments are concatenated losslessly.
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from './lib/env.mjs';
import { projectDir, readJSON } from './lib/project.mjs';
import { launch, openScene, seek } from './lib/browser.mjs';

const args = parseArgs();
let html = args.html, out = args.out, fps = Number(args.fps || 30);
if (!html) {
  const dir = projectDir(args._[0]);
  const ratio = args.ratio || '16x9';
  const project = readJSON(path.join(dir, 'project.json'));
  fps = Number(args.fps || project.fps || 30);
  html = path.join(dir, 'scenes', ratio, 'index.html');
  out = out || path.join(dir, 'out', `visual-${ratio}.mp4`);
}
out = path.resolve(out);
mkdirSync(path.dirname(out), { recursive: true });
const usePng = !!args.png;

const browser = await launch();
const probe = await openScene(browser, html);
const meta = probe.meta;
await probe.ctx.close();

const from = Number(args.from || 0);
const to = Math.min(Number(args.to || meta.DURATION), meta.DURATION);
const total = Math.round((to - from) * fps);
const workers = Math.max(1, Math.min(Number(args.workers || Math.max(1, os.cpus().length - 1)), Math.ceil(total / fps)));
console.log(`${path.relative(process.cwd(), html)}  ${meta.W}x${meta.H}  ${from}–${to}s  ${total} frames @${fps}fps  workers=${workers} → ${out}`);

const segDir = out.replace(/\.mp4$/, '.segments');
rmSync(segDir, { recursive: true, force: true });
mkdirSync(segDir, { recursive: true });

const per = Math.ceil(total / workers);
let done = 0;
const t0 = Date.now();
const errors = new Set();

async function renderSegment(w) {
  const a = w * per, b = Math.min(total, a + per);
  if (a >= b) return null;
  const segFile = path.join(segDir, `seg-${String(w).padStart(2, '0')}.mp4`);
  const { page, ctx, errors: errs } = await openScene(browser, html);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p', '-r', String(fps), segFile], { stdio: ['pipe', 'inherit', 'inherit'] });
  const ffDone = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));
  for (let i = a; i < b; i++) {
    await seek(page, from + i / fps);
    const buf = await page.screenshot(usePng ? { type: 'png', clip: { x: 0, y: 0, width: meta.W, height: meta.H } } : { type: 'jpeg', quality: 95, clip: { x: 0, y: 0, width: meta.W, height: meta.H } });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    done++;
    if (w === 0 && i % fps === 0) process.stdout.write(`\r  ${done}/${total} frames  ${((Date.now() - t0) / 1000).toFixed(0)}s elapsed`);
  }
  ff.stdin.end();
  await ffDone;
  errs.forEach((e) => errors.add(e));
  await ctx.close();
  return segFile;
}

const segs = (await Promise.all(Array.from({ length: workers }, (_, w) => renderSegment(w)))).filter(Boolean);
await browser.close();

const list = path.join(segDir, 'list.txt');
writeFileSync(list, segs.map((s) => `file '${s}'`).join('\n'));
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', out]);
rmSync(segDir, { recursive: true, force: true });
console.log(`\n✔ ${out}  (${((Date.now() - t0) / 1000).toFixed(0)}s, ${(total / ((Date.now() - t0) / 1000)).toFixed(1)} fps)`);
if (errors.size) console.log('⚠ page errors:\n  ' + [...errors].slice(0, 10).join('\n  '));
