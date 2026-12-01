#!/usr/bin/env node
// List ElevenLabs voices available to the account (to pick voiceId per language/topic).
//   npm run voices [-- --search "narrator"]
import { elevenKey, parseArgs } from './lib/env.mjs';

const args = parseArgs();
const key = elevenKey();
if (!key) { console.error('✖ Missing ELEVENLABS_API_KEY'); process.exit(2); }
const url = new URL('https://api.elevenlabs.io/v2/voices');
url.searchParams.set('page_size', '100');
if (args.search) url.searchParams.set('search', args.search);
const res = await fetch(url, { headers: { 'xi-api-key': key } });
if (!res.ok) { console.error(`✖ ${res.status} ${await res.text()}`); process.exit(1); }
const { voices } = await res.json();
for (const v of voices) {
  const l = v.labels || {};
  console.log(`${v.voice_id}  ${v.name.padEnd(28)} ${[l.gender, l.age, l.accent, l.language, l.use_case || l['use case'], l.descriptive].filter(Boolean).join(' · ')}`);
}
