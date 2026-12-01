#!/usr/bin/env node
// Create a new project folder from templates.
//   npm run new -- "Judul atau topik" --lang id --formats 9x16,16x9,1x1 --duration 60
import { mkdirSync, writeFileSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, parseArgs } from './lib/env.mjs';
import { slugify, writeJSON } from './lib/project.mjs';

const args = parseArgs();
const title = args._.join(' ').trim();
if (!title) { console.log('usage: npm run new -- "<topic>" [--lang id|en] [--formats 9x16,16x9,1x1] [--duration 60] [--slug my-slug]'); process.exit(1); }

const date = new Date().toISOString().slice(0, 10);
const slug = args.slug || `${date}-${slugify(title)}`;
const dir = path.join(ROOT, 'projects', slug);
if (existsSync(dir)) { console.error(`✖ ${dir} already exists`); process.exit(2); }

for (const d of ['input', 'assets/vo', 'assets/music', 'assets/img/raw', 'assets/img', 'assets/sfx', 'scenes', 'snaps', 'out']) {
  mkdirSync(path.join(dir, d), { recursive: true });
}

const formats = String(args.formats || '9x16').split(',').map((s) => s.trim());
const project = {
  slug,
  title,
  createdAt: date,
  language: args.lang || null, // "id" | "en" — asked at the start of every production
  formats,
  targetDurationSec: args.duration ? Number(args.duration) : null,
  fps: 30,
  gates: {
    brief: 'pending',
    research: 'pending',
    hook: 'pending',
    script: 'pending',
    style: 'pending',
    storyboard: 'pending',
    assets: 'pending',
    scenes: 'pending',
    assembly: 'pending',
    qa: 'pending',
  },
  voice: { voiceId: null, voiceName: null, model: null, // null → .env ELEVENLABS_TTS_MODEL (fallback eleven_multilingual_v2) settings: { stability: 0.45, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true }, speed: 1.0 },
  music: { source: null, file: null, volume: 0.22, duckTo: 0.08 },
  captions: { enabled: true, maxWords: 4, position: 'lower', fontFamily: null, color: '#FFFFFF', highlight: null, stroke: '#000000' },
  decisions: [],
};
writeJSON(path.join(dir, 'project.json'), project);

// copy templates
const tdir = path.join(ROOT, 'templates', 'project');
for (const f of readdirSync(tdir)) {
  const src = readFileSync(path.join(tdir, f), 'utf8').replaceAll('{{TITLE}}', title).replaceAll('{{SLUG}}', slug).replaceAll('{{DATE}}', date);
  writeFileSync(path.join(dir, f), src);
}
writeFileSync(path.join(dir, 'input', 'raw.md'), `# Raw input\n\n${title}\n`);
writeJSON(path.join(dir, 'licenses.json'), []);

console.log(`✔ created projects/${slug}`);
console.log(slug);
