#!/usr/bin/env node
// ElevenLabs text-to-speech WITH word timestamps, for a whole project script.
//
//   npm run tts -- <slug> [--voice <voice_id>] [--model eleven_multilingual_v2] [--dry]
//
// Reads  projects/<slug>/script.json  { language, scenes:[{ id, vo, voice? }] }
//   Multi-voice: a scene's `voice` names a role in project.voices, e.g.
//   project.voices = { narrator: { voiceId }, temi: { voiceId, settings? } }.
//   Scenes without `voice` use the default voice. Chunks break on voice change.
// Writes projects/<slug>/assets/vo/vo.mp3
//        projects/<slug>/assets/vo/vo.timing.json
//          { duration, words:[{text,start,end}], scenes:[{id,start,end,text}] }
//
// Scenes are grouped into chunks (<= ~2400 chars) and each chunk is sent with
// previous_text / next_text so prosody stays continuous; chunks are concatenated.
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { env, elevenKey, parseArgs } from './lib/env.mjs';
import { loadProject, readJSON, writeJSON, recordLicense } from './lib/project.mjs';

const args = parseArgs();
const { dir, project } = loadProject(args._[0]);
const script = readJSON(path.join(dir, 'script.json'));
const lang = script.language || project.language || 'id';
const voiceId = args.voice || project.voice?.voiceId || env(`ELEVENLABS_VOICE_ID_${lang.toUpperCase()}`);
const model = args.model || project.voice?.model || env('ELEVENLABS_TTS_MODEL', 'eleven_multilingual_v2');
// v3/v4 understand inline audio tags like [excited] / [whispers]; they are spoken direction, not words.
const expressive = /v3|v4/.test(model);
if (!voiceId) { console.error('✖ No voice id. Set project.voice.voiceId, --voice, or ELEVENLABS_VOICE_ID_<LANG>.'); process.exit(2); }

const scenes = script.scenes.filter((s) => s.vo && s.vo.trim());
const voiceOf = (s) => {
  const role = s.voice && project.voices?.[s.voice];
  if (s.voice && !role?.voiceId) { console.error(`✖ scene ${s.id}: voice role "${s.voice}" has no project.voices.${s.voice}.voiceId`); process.exit(2); }
  return { voiceId: role?.voiceId || voiceId, settings: role?.settings || project.voice?.settings, role: s.voice || 'default' };
};
const MAX = 2400;
const chunks = [];
let cur = [];
for (const s of scenes) {
  const len = cur.reduce((n, x) => n + x.vo.length + 2, 0);
  if (cur.length && (len + s.vo.length > MAX || voiceOf(cur[0]).voiceId !== voiceOf(s).voiceId)) { chunks.push(cur); cur = []; }
  cur.push(s);
}
if (cur.length) chunks.push(cur);

const totalChars = scenes.reduce((n, s) => n + s.vo.length, 0);
console.log(`voice=${voiceId} model=${model} lang=${lang} scenes=${scenes.length} chunks=${chunks.length} chars=${totalChars}`);
if (args.dry) process.exit(0);

const key = elevenKey();
if (!key) { console.error('✖ Missing ELEVENLABS_API_KEY in .env'); process.exit(2); }

const voDir = path.join(dir, 'assets', 'vo');
mkdirSync(voDir, { recursive: true });

const probe = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());

const SEP = '\n\n';
let offset = 0;
const words = [];
const sceneTimes = [];
const parts = [];

for (let ci = 0; ci < chunks.length; ci++) {
  const chunk = chunks[ci];
  const text = chunk.map((s) => s.vo.trim()).join(SEP);
  const cv = voiceOf(chunk[0]);
  const body = {
    text,
    model_id: model,
    voice_settings: cv.settings,
    previous_text: !expressive && ci > 0 ? chunks[ci - 1].map((s) => s.vo).join(' ').slice(-600) : undefined,
    next_text: !expressive && ci < chunks.length - 1 ? chunks[ci + 1].map((s) => s.vo).join(' ').slice(0, 600) : undefined,
  };
  if (project.voice?.speed && project.voice.speed !== 1) body.voice_settings = { ...body.voice_settings, speed: project.voice.speed };
  if (lang && /turbo|flash|v3|v4/.test(model)) body.language_code = lang;

  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${cv.voiceId}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) { console.error(`✖ ElevenLabs ${res.status}: ${await res.text()}`); process.exit(1); }
  const data = await res.json();
  const part = path.join(voDir, `part-${String(ci).padStart(2, '0')}.mp3`);
  writeFileSync(part, Buffer.from(data.audio_base64, 'base64'));
  // decode to wav so offsets are sample-exact (mp3 encoder padding would drift multi-part timings)
  const partWav = part.replace(/\.mp3$/, '.wav');
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', part, '-ar', '44100', '-ac', '1', partWav]);
  parts.push(partWav);

  const al = data.alignment || data.normalized_alignment;
  const chars = al.characters;
  const st = al.character_start_times_seconds;
  const en = al.character_end_times_seconds;

  // character index → scene mapping (scene texts are joined with SEP)
  let pos = 0;
  const bounds = chunk.map((s) => { const a = pos; pos += s.vo.trim().length + SEP.length; return { id: s.id, a, b: a + s.vo.trim().length }; });
  for (const b of bounds) {
    let i0 = b.a;
    for (;;) { // skip leading whitespace and [audio tags]
      while (i0 < b.b && /\s/.test(chars[i0] || '')) i0++;
      if (chars[i0] === '[') { while (i0 < b.b && chars[i0] !== ']') i0++; i0++; } else break;
    }
    let i1 = Math.min(b.b, chars.length) - 1; while (i1 > i0 && /\s/.test(chars[i1] || '')) i1--;
    sceneTimes.push({ id: b.id, voice: cv.role, start: +(offset + st[i0]).toFixed(3), end: +(offset + en[i1]).toFixed(3) });
  }

  // characters → words
  let w = null;
  let inTag = false;
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (c === '[') { inTag = true; if (w) { words.push(w); w = null; } continue; }
    if (inTag) { if (c === ']') inTag = false; continue; }
    if (/\s/.test(c)) { if (w) { words.push(w); w = null; } continue; }
    if (!w) w = { text: '', start: +(offset + st[i]).toFixed(3), end: 0 };
    w.text += c; w.end = +(offset + en[i]).toFixed(3);
  }
  if (w) words.push(w);

  offset += probe(partWav);
  // a short breath between chunks of different speakers
  if (ci < chunks.length - 1 && voiceOf(chunks[ci + 1][0]).voiceId !== cv.voiceId && project.voiceGapSec) {
    const gap = path.join(voDir, `gap-${String(ci).padStart(2, '0')}.wav`);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', String(project.voiceGapSec), gap]);
    parts.push(gap); offset += probe(gap);
  }
  console.log(`  chunk ${ci + 1}/${chunks.length} [${cv.role}] ✔ (${offset.toFixed(2)}s)`);
}

// concat parts → vo.mp3
const out = path.join(voDir, 'vo.mp3');
if (parts.length === 1) execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', parts[0], '-c:a', 'libmp3lame', '-b:a', '192k', out]);
else {
  const list = path.join(voDir, 'parts.txt');
  writeFileSync(list, parts.map((p) => `file '${p}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c:a', 'libmp3lame', '-b:a', '192k', out]);
}

const sceneText = Object.fromEntries(scenes.map((s) => [s.id, s.vo]));
const timing = {
  source: 'elevenlabs-tts-with-timestamps',
  voiceId, model, language: lang,
  duration: +probe(out).toFixed(3),
  scenes: sceneTimes.map((s) => ({ ...s, text: sceneText[s.id] })),
  words,
};
writeJSON(path.join(voDir, 'vo.timing.json'), timing);
recordLicense(dir, {
  file: 'assets/vo/vo.mp3', kind: 'voice-over', source: 'ElevenLabs TTS', voiceId, model,
  license: 'ElevenLabs paid plan — commercial use permitted per ElevenLabs Terms (verify voice-library voice terms if a shared voice is used)',
  createdAt: new Date().toISOString(),
});
console.log(`✔ ${out}  ${timing.duration}s  words=${words.length}`);
