#!/usr/bin/env node
// Environment check: tools, keys, network.
import { execFileSync } from 'node:child_process';
import { env, elevenKey } from './lib/env.mjs';

const line = (ok, m) => console.log(`${ok ? '✅' : '❌'} ${m}`);
const has = (cmd, a = ['-version']) => { try { execFileSync(cmd, a, { stdio: 'ignore' }); return true; } catch { return false; } };

line(has('ffmpeg'), 'ffmpeg');
line(has('ffprobe'), 'ffprobe');
line(has('python3', ['-c', 'import PIL, numpy']), 'python3 + Pillow + numpy (cutout.py)');
let pw = false; try { const { createRequire } = await import('node:module'); const r = createRequire(import.meta.url); for (const p of ['playwright', '/opt/node-tools/node_modules/playwright']) { try { r(p); pw = true; break; } catch {} } } catch {}
line(pw, 'playwright (scene render/snap)');

const ek = elevenKey();
line(!!ek, 'ELEVENLABS_API_KEY set');
if (ek) {
  try {
    const r = await fetch('https://api.elevenlabs.io/v1/user/subscription', { headers: { 'xi-api-key': ek } });
    if (r.ok) { const j = await r.json(); line(true, `ElevenLabs plan: ${j.tier}  chars ${j.character_count}/${j.character_limit}`); }
    else line(false, `ElevenLabs auth ${r.status}`);
  } catch (e) { line(false, `ElevenLabs unreachable: ${e.message}`); }
}
const acct = env('CF_ACCOUNT_ID'), tok = env('CF_API_TOKEN');
line(!!(acct && tok), 'CF_ACCOUNT_ID + CF_API_TOKEN set');
if (tok) {
  try {
    const r = await fetch('https://api.cloudflare.com/client/v4/user/tokens/verify', { headers: { authorization: `Bearer ${tok}` } });
    line(r.ok, `Cloudflare token verify ${r.status}`);
  } catch (e) { line(false, `Cloudflare unreachable: ${e.message}`); }
}
