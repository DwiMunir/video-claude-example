#!/usr/bin/env node
// Background music for a project. Two modes:
//
// 1) Generate with Eleven Music (paid ElevenLabs plans):
//    npm run music -- <slug> --prompt "warm lo-fi, 92 bpm, curious, no vocals" [--seconds 65]
//    (length defaults to VO duration + 3s)
//
// 2) Use a royalty-free track you downloaded (Pixabay Music, YouTube Audio Library, FreePD, ...):
//    npm run music -- <slug> --file music-library/track.mp3 \
//        --source-url "https://..." --license "Pixabay Content License" --author "Artist"
//    License fields are REQUIRED — QA fails without them.
import { writeFileSync, copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { elevenKey, parseArgs, ROOT } from './lib/env.mjs';
import { loadProject, readJSON, writeJSON, recordLicense } from './lib/project.mjs';

const args = parseArgs();
const { dir, project } = loadProject(args._[0]);
const outDir = path.join(dir, 'assets', 'music');
mkdirSync(outDir, { recursive: true });

const timingFile = path.join(dir, 'assets', 'vo', 'vo.timing.json');
const voDur = existsSync(timingFile) ? readJSON(timingFile).duration : null;

if (args.file) {
  for (const f of ['source-url', 'license']) if (!args[f]) { console.error(`✖ --${f} is required for library tracks`); process.exit(2); }
  const src = path.isAbsolute(args.file) ? args.file : path.join(ROOT, args.file);
  const out = path.join(outDir, 'music' + path.extname(src));
  copyFileSync(src, out);
  project.music = { ...project.music, source: 'library', file: path.relative(dir, out) };
  writeJSON(path.join(dir, 'project.json'), project);
  recordLicense(dir, { file: path.relative(dir, out), kind: 'music', source: args['source-url'], license: args.license, author: args.author || null, commercialUse: true, createdAt: new Date().toISOString() });
  console.log(`✔ ${out}`);
  process.exit(0);
}

if (!args.prompt) { console.error('✖ Pass --prompt "<music description>" or --file <track>'); process.exit(2); }
const key = elevenKey();
if (!key) { console.error('✖ Missing ELEVENLABS_API_KEY'); process.exit(2); }

const seconds = Number(args.seconds || (voDur ? Math.ceil(voDur + 3) : 60));
const ms = Math.min(Math.max(seconds * 1000, 10000), 300000);
const res = await fetch('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192', {
  method: 'POST',
  headers: { 'xi-api-key': key, 'content-type': 'application/json' },
  body: JSON.stringify({ prompt: args.prompt, music_length_ms: ms, model_id: 'music_v1', force_instrumental: true }),
});
if (!res.ok) {
  const t = await res.text();
  console.error(`✖ Eleven Music ${res.status}: ${t}`);
  console.error('  → If your plan does not include music, use mode 2 (--file) with a royalty-free track.');
  process.exit(1);
}
const out = path.join(outDir, 'music.mp3');
writeFileSync(out, Buffer.from(await res.arrayBuffer()));
const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString().trim());
project.music = { ...project.music, source: 'eleven-music', file: path.relative(dir, out), prompt: args.prompt };
writeJSON(path.join(dir, 'project.json'), project);
recordLicense(dir, {
  file: path.relative(dir, out), kind: 'music', source: 'ElevenLabs Eleven Music', prompt: args.prompt,
  license: 'Eleven Music on a paid plan — commercial use permitted per ElevenLabs Music Terms (verify current terms for your plan/platform)',
  commercialUse: true, createdAt: new Date().toISOString(),
});
console.log(`✔ ${out}  ${dur.toFixed(1)}s`);
