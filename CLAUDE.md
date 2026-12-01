# Video engine — motion-graphic production studio

This repo turns a topic or raw article into finished motion-graphic videos (9:16, 16:9, 1:1)
with a team of agents. Start a production with **`/produce <topic or article>`**; apply
feedback with **`/revise <slug> <feedback>`**.

## Stack
| Layer | Tool |
|---|---|
| Visual scenes | **bang-motion** skill (`.claude/skills/bang-motion/`, MIT, vendored from bangtutorial/bang-motion) — HTML + CSS + GSAP, deterministic `window.OPENER.seek(t)` |
| Scene → video | `engine/render-scene.mjs` (Playwright frame-by-frame → ffmpeg) |
| Assembly | **Remotion** (`remotion/`) — visual + VO + music with auto-ducking + word captions + SFX, loudness -14 LUFS |
| Voice-over | ElevenLabs TTS *with timestamps* (`engine/tts.mjs`) — word timings drive scene timing and captions |
| Music | Eleven Music (`engine/music.mjs --prompt`) or royalty-free library track (`--file` + license) |
| Characters / illustrations | Cloudflare Workers AI Flux (`engine/flux.mjs`, `--cutout` → transparent PNG) or SVG drawn in code |

## Production pipeline (gates = the user decides)
```
brief ─▶ research ─▶ HOOK* ─▶ script ─▶ STYLE* ─▶ VOICE* ─▶ storyboard ─▶ assets ─▶ scenes ─▶ assembly ─▶ QA ─▶ delivery
          researcher  hook-strategist  scriptwriter  art-director   (producer)  storyboard-artist  asset-producer  motion-builder  remotion  qa-reviewer
```
`*` = the user picks from options I prepare (with a ★ recommendation). Every gate is recorded in
`projects/<slug>/project.json.gates` and decisions in `decisions[]`.

### Rules for the producer (main session)
- **Ask, don't assume** for anything crucial: language, formats/duration, facts in doubt, angle,
  hook, style, voice, music source, real people/brands, length changes > 20 %. Use
  AskUserQuestion with the recommended option first and labelled "(Recommended)".
- Style: always present **3 options** chosen to fit the topic, with preview frames.
- Hook: always present the top hooks **ranked by viral potential**, with scores and reasoning.
- Subagents cannot talk to the user — they write files and report back; the producer asks.
- Keep the user's language: they write Indonesian → answer in Indonesian.
- Never put secrets in files that get committed. Keys live in `.env` (see `.env.example`).
- Each new video must look different from the previous ones (bang-motion Hukum #3.4) —
  `projects/_history/styles.md` is the memory of past styles.

## Project folder (`projects/<slug>/`)
```
project.json          settings, gates, decisions, voice, music, captions
input/raw.md          the user's raw topic/article
research.md  hooks.md  script.md  script.json
style-options.md  style-previews/  style-brief.md
storyboard.md  asset-list.json
assets/vo/vo.mp3 + vo.timing.json   assets/img/  assets/music/  assets/sfx/  sfx.json
licenses.json  images.json
scenes/<ratio>/index.html           (bang-motion scene per format)
snaps/<ratio>/contact.png           (verification contact sheets)
out/visual-<ratio>.mp4  out/<slug>-<ratio>.mp4
qa-report.md  qa-review.md  build-notes.md
```

## Commands
```
node engine/new-project.mjs "<title>" --lang id --formats 9x16,16x9 --duration 60
node engine/doctor.mjs                          # check tools + API keys
node engine/voices.mjs [--search narrator]      # list ElevenLabs voices
node engine/tts.mjs <slug> [--voice <id>]       # VO + word timings
node engine/music.mjs <slug> --prompt "..."     # Eleven Music
node engine/music.mjs <slug> --file music-library/x.mp3 --source-url ... --license "..."
node engine/flux.mjs <slug> --name hero --prompt "..." --seed 7 --cutout
node engine/snap.mjs <slug> --ratio 9x16        # contact sheet of key seconds
node engine/render-scene.mjs <slug> --ratio 9x16 [--to 8]
node engine/assemble.mjs <slug> --all [--draft]
node engine/qa.mjs <slug>
```

## Environment notes
- Scene rendering needs Chromium: Playwright's browser, or `CHROMIUM_PATH`.
  In Claude cloud sessions use `/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.
- GSAP requests to cdnjs are served from `node_modules/gsap` during renders.
- Network hosts needed: api.elevenlabs.io, api.cloudflare.com, cdnjs.cloudflare.com,
  fonts.googleapis.com, fonts.gstatic.com.
