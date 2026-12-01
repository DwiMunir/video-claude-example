# Video Engine — produksi motion graphic dengan tim agent

Masukkan topik atau artikel mentah → tim agent melakukan riset, memilih hook paling berpotensi
viral, menulis naskah, art director menawarkan 3 opsi style, storyboard, lalu engine membuat
VO (ElevenLabs), karakter (Cloudflare Flux / SVG), musik (Eleven Music / royalty-free),
adegan animasi (**bang-motion**), dan merakit video final (**Remotion**) dalam 9:16, 16:9, 1:1.

## Cara pakai (di Claude Code, buka folder repo ini)
```
/produce <topik atau tempel artikel mentah>
/revise <slug> <feedback>
```
Setiap keputusan penting berhenti untuk kamu pilih:

| Tahap | Agent | Kamu memutuskan |
|---|---|---|
| Brief | producer | bahasa (ID/EN), format, durasi, caption |
| Riset | `researcher` | sudut pandang + pertanyaan terbuka |
| Hook | `hook-strategist` | pilih dari hook teratas (skor viral + ★ rekomendasi) |
| Naskah | `scriptwriter` | setujui / revisi |
| Style | `art-director` | pilih 1 dari 3 opsi (palet, font, latar, render family, kebutuhan gambar) + preview |
| Voice | producer | pilih 1 dari 3 voice ElevenLabs |
| Storyboard | `storyboard-artist` | setujui shot list + daftar aset |
| Aset | `asset-producer` | hanya bila ada yang ambigu |
| Adegan | `motion-builder` | lihat contact sheet |
| Final + QA | Remotion + `qa-reviewer` | terima / revisi |

## Setup lokal
```bash
git clone https://github.com/DwiMunir/video-claude-example && cd video-claude-example
npm install                 # juga meng-install remotion/
npx playwright install chromium
cp .env.example .env        # isi ELEVENLABS_API_KEY, CF_ACCOUNT_ID, CF_API_TOKEN
node engine/doctor.mjs      # cek semua siap
```
Butuh: Node ≥ 20, ffmpeg, Python 3 + Pillow + numpy.

Token Cloudflare: buat di dashboard → *My Profile → API Tokens → Create Token* dengan izin
**Workers AI: Read/Edit**. Account ID ada di dashboard Workers & Pages.

## Struktur
```
.claude/skills/bang-motion/   skill bang-motion (MIT, © Bang Tutorial) — hukum anti-PPT, starter, referensi
.claude/agents/               8 agent produksi
.claude/commands/             /produce, /revise
engine/                       skrip: tts, voices, music, flux, cutout, snap, render-scene, assemble, qa, doctor
remotion/                     komposisi Final: video + VO + musik (auto-duck) + caption per kata + SFX
projects/<slug>/              satu folder per video (lihat CLAUDE.md)
music-library/                taruh lagu royalty-free unduhan di sini (daftarkan lisensinya lewat music.mjs --file)
```

## Lisensi aset
Setiap file di `assets/` wajib tercatat di `licenses.json` (QA gagal bila tidak). Musik hanya
dari Eleven Music (paket berbayar) atau sumber bebas-royalti yang mengizinkan penggunaan komersial
(Pixabay Content License, YouTube Audio Library tanpa atribusi, CC0, CC-BY dengan atribusi).
FLUX.1 [schnell] berlisensi Apache-2.0. Jangan generate wajah orang nyata atau logo brand.

Kredit: [bang-motion](https://github.com/bangtutorial/bang-motion) oleh Bang Tutorial (MIT),
[Remotion](https://www.remotion.dev) (cek lisensi Remotion untuk penggunaan perusahaan).
