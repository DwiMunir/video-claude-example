#!/usr/bin/env node
// Cloudflare Workers AI image generation (Flux) for characters / illustrations / backgrounds.
//
//   npm run flux -- <slug> --name hero-wave --prompt "..." [--seed 42] [--steps 8] [--cutout]
//                         [--width 1024 --height 1024] [--model @cf/black-forest-labs/flux-1-schnell]
//
// Writes assets/img/raw/<name>.jpg (+ assets/img/<name>.png when --cutout) and logs to images.json.
// Character consistency tip: keep the same --seed and a fixed "character sheet" sentence in every prompt.
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { env, need, parseArgs, ROOT } from './lib/env.mjs';
import { loadProject, readJSON, writeJSON, recordLicense } from './lib/project.mjs';

const args = parseArgs();
const { dir } = loadProject(args._[0]);
if (!args.name || !args.prompt) { console.error('✖ --name and --prompt are required'); process.exit(2); }

const account = need('CF_ACCOUNT_ID');
const token = need('CF_API_TOKEN');
const model = args.model || env('CF_IMAGE_MODEL', '@cf/black-forest-labs/flux-1-schnell');
const seed = args.seed !== undefined ? Number(args.seed) : Math.floor(Math.random() * 1e9);

let prompt = args.prompt;
if (args.cutout && !/plain (white|solid) background/i.test(prompt)) prompt += ', isolated on a plain solid white background, full body, no shadow on background';

const body = { prompt, seed, steps: Number(args.steps || 8) };
if (args.width) body.width = Number(args.width);
if (args.height) body.height = Number(args.height);

const url = `https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${model}`;
let res;
if (/flux-2/.test(model)) {
  // FLUX.2 models on Workers AI take multipart form data
  const fd = new FormData();
  for (const [k, v] of Object.entries(body)) fd.append(k, String(v));
  res = await fetch(url, { method: 'POST', headers: { authorization: `Bearer ${token}` }, body: fd });
} else {
  res = await fetch(url, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(body) });
}
if (!res.ok) { console.error(`✖ Cloudflare ${res.status}: ${await res.text()}`); process.exit(1); }
const ct = res.headers.get('content-type') || '';
let buf;
if (ct.includes('application/json')) {
  const j = await res.json();
  const b64 = j.result?.image || j.image;
  if (!b64) { console.error('✖ Unexpected response', JSON.stringify(j).slice(0, 400)); process.exit(1); }
  buf = Buffer.from(b64, 'base64');
} else buf = Buffer.from(await res.arrayBuffer());

const rawDir = path.join(dir, 'assets', 'img', 'raw');
mkdirSync(rawDir, { recursive: true });
const raw = path.join(rawDir, `${args.name}.jpg`);
writeFileSync(raw, buf);
let final = raw;
if (args.cutout) {
  final = path.join(dir, 'assets', 'img', `${args.name}.png`);
  execFileSync('python3', [path.join(ROOT, 'engine', 'cutout.py'), raw, final], { stdio: 'inherit' });
}

const logFile = path.join(dir, 'images.json');
const log = readJSON(logFile, []);
log.push({ name: args.name, model, seed, prompt, file: path.relative(dir, final), createdAt: new Date().toISOString() });
writeJSON(logFile, log);
recordLicense(dir, {
  file: path.relative(dir, final), kind: 'image', source: `Cloudflare Workers AI ${model}`, seed,
  license: 'FLUX.1 [schnell] is Apache-2.0 (outputs usable commercially). Check model card for other models.',
  commercialUse: true, createdAt: new Date().toISOString(),
});
console.log(`✔ ${final} (seed ${seed})`);
