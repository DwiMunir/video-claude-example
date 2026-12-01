// Reference-image pose generation with FLUX.2 klein 4B (Apache-2.0) on Workers AI.
// usage: node flux_ref.mjs <projectDir> <name> <seed> <refJpg> "<prompt>"
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
const [dir, name, seed, ref, prompt] = process.argv.slice(2);
const model = '@cf/black-forest-labs/flux-2-klein-4b';
const fd = new FormData();
fd.append('prompt', prompt); fd.append('seed', String(seed)); fd.append('width', '768'); fd.append('height', '1024');
fd.append('input_image_0', new Blob([readFileSync(ref)], { type: 'image/jpeg' }), 'ref.jpg');
const url = `https://api.cloudflare.com/client/v4/accounts/${process.env.CF_ACCOUNT_ID}/ai/run/${model}`;
const res = await fetch(url, { method: 'POST', headers: { authorization: `Bearer ${process.env.CF_API_TOKEN}` }, body: fd });
if (!res.ok) { console.error('ERR', res.status, (await res.text()).slice(0, 400)); process.exit(1); }
const j = await res.json(); const b64 = j.result?.image || j.image;
const out = path.join(dir, 'assets/img/raw', name + '.jpg');
writeFileSync(out, Buffer.from(b64, 'base64'));
const logF = path.join(dir, 'images.json'); const log = JSON.parse(readFileSync(logF, 'utf8'));
log.push({ name, model, seed: Number(seed), prompt, reference: path.relative(dir, ref), file: `assets/img/${name}.png`, createdAt: new Date().toISOString() });
writeFileSync(logF, JSON.stringify(log, null, 2));
console.log('ok', out);
