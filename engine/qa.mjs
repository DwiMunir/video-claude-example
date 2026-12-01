#!/usr/bin/env node
// Automated QA for a project. Prints a report and writes qa-report.md.
//   npm run qa -- <slug>
// Checks: approval gates, licenses for every asset, VO/visual duration match, final files
// (resolution, audio present, loudness), forbidden render calls in scenes, min text size hints.
import { readFileSync, existsSync, readdirSync, writeFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { RATIOS, parseArgs } from './lib/env.mjs';
import { loadProject, readJSON } from './lib/project.mjs';

const args = parseArgs();
const { dir, project } = loadProject(args._[0]);
const rows = [];
const ok = (m) => rows.push(['✅', m]);
const warn = (m) => rows.push(['⚠️', m]);
const fail = (m) => rows.push(['❌', m]);

// 1. gates
for (const g of ['research', 'hook', 'script', 'style', 'storyboard']) {
  project.gates[g] === 'approved' ? ok(`gate ${g} approved`) : fail(`gate ${g} = ${project.gates[g]} (needs user approval)`);
}

// 2. licenses
const lic = readJSON(path.join(dir, 'licenses.json'), []);
const listed = new Set(lic.map((l) => l.file));
const walk = (d) => existsSync(d) ? readdirSync(d).flatMap((f) => { const p = path.join(d, f); return statSync(p).isDirectory() ? (f === 'raw' ? [] : walk(p)) : [p]; }) : [];
for (const f of walk(path.join(dir, 'assets'))) {
  const rel = path.relative(dir, f);
  if (/part-\d+\.mp3$|parts\.txt$|\.timing\.json$|\.gitkeep$/.test(rel)) continue;
  listed.has(rel) ? ok(`license recorded: ${rel}`) : fail(`no license entry: ${rel}`);
}
for (const l of lic) if (!l.license) fail(`license text missing: ${l.file}`);

// 3. timing
const probe = (f, e = 'format=duration') => execFileSync('ffprobe', ['-v', 'error', '-show_entries', e, '-of', 'csv=p=0', f]).toString().trim();
const timingFile = path.join(dir, 'assets', 'vo', 'vo.timing.json');
const voDur = existsSync(timingFile) ? readJSON(timingFile).duration : null;
for (const ratio of project.formats) {
  const html = path.join(dir, 'scenes', ratio, 'index.html');
  if (!existsSync(html)) { fail(`scene missing: scenes/${ratio}/index.html`); continue; }
  const src = readFileSync(html, 'utf8');
  if (/Date\.now\(\)|Math\.random\(\)/.test(src)) fail(`${ratio}: Date.now()/Math.random() in scene (non-deterministic render)`);
  else ok(`${ratio}: deterministic (no Date.now/Math.random)`);
  if (/<script[^>]+type="module"[^>]+src=/.test(src)) fail(`${ratio}: local module script (breaks file://)`);
  const small = [...src.matchAll(/font-size:\s*(\d+)px/g)].map((m) => +m[1]).filter((n) => n < 30);
  if (small.length) warn(`${ratio}: ${small.length} font-size < 30px found (bang-motion min: label 34, body 44)`);
  const visual = path.join(dir, 'out', `visual-${ratio}.mp4`);
  if (existsSync(visual) && voDur) {
    const vd = +probe(visual);
    const diff = vd - (voDur + Number(project.voOffsetSec || 0));
    diff < -0.05 ? fail(`${ratio}: visual (${vd.toFixed(2)}s) shorter than VO (${voDur.toFixed(2)}s)`) : diff > 4 ? warn(`${ratio}: visual is ${diff.toFixed(1)}s longer than VO`) : ok(`${ratio}: visual ${vd.toFixed(2)}s vs VO ${voDur.toFixed(2)}s`);
  }
  const fin = path.join(dir, 'out', `${project.slug}-${ratio}.mp4`);
  if (!existsSync(fin)) { warn(`${ratio}: final not rendered yet`); continue; }
  const [w, h] = probe(fin, 'stream=width,height').split('\n')[0].split(',').map(Number);
  const want = RATIOS[ratio];
  w === want.width && h === want.height ? ok(`${ratio}: final ${w}x${h}`) : fail(`${ratio}: final ${w}x${h}, expected ${want.width}x${want.height}`);
  const hasAudio = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', fin]).toString().trim();
  hasAudio ? ok(`${ratio}: audio stream present`) : fail(`${ratio}: no audio`);
  const log = execFileSync('bash', ['-c', `ffmpeg -hide_banner -nostats -i "${fin}" -af ebur128 -f null - 2>&1 | grep -A1 "Integrated loudness" | tail -1`]).toString();
  const lufs = Number((log.match(/I:\s*(-?[\d.]+)/) || [])[1]);
  if (!Number.isNaN(lufs)) Math.abs(lufs + 14) <= 1.5 ? ok(`${ratio}: loudness ${lufs} LUFS`) : warn(`${ratio}: loudness ${lufs} LUFS (target -14)`);
}

const md = `# QA — ${project.title}\n\n| | Check |\n|---|---|\n${rows.map(([s, m]) => `| ${s} | ${m} |`).join('\n')}\n\nManual checks still required: contact sheets in snaps/<ratio>/contact.png (text cut off, overlap, PPT feel), caption safe zone, facts vs research.md sources.\n`;
writeFileSync(path.join(dir, 'qa-report.md'), md);
console.log(md);
process.exit(rows.some(([s]) => s === '❌') ? 1 : 0);
