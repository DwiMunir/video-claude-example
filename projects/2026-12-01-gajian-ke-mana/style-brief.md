# Style brief — Gajian ke Mana (CHOSEN: Option C "Dunia Chat")

Chosen by the user 2026-12-01 (over ★B). Source: style-options.md Option C + Shared specs + Character look test. Previews: style-previews/option-c.png, option-c-temi.png.

## User decisions on top of Option C
- Characters approved: Bayu (youth, seed 12) and Bu Sari (warung owner, seed 22) — generate production poses with the reference-image recipe in images.json `_characters` (flux-2-klein-4b, chroma-green bg + tools/chroma_cutout.py, ≥1024×1536, blank phone screens).
- On-screen headlines: ALL CAPS only for "GAJIANNN!"; everything else sentence case ("5 hari kemudian…", "Omzet ≠ untung", "Kenalan sama Temi!", "Uang lebih terpantau. Hidup lebih tenang.", "Mulai sekarang di sigap.ai").
- 💸 emoji replaced by the 3D money-burst prop.
- Mitigate the noted risk: in S05 demo the glossy bubbles must recede/blur behind the chat UI — UI legibility first. Keep the palette shift vs. previous video (coral accent leads, mint used sparingly).
- S06: chat recap card (Pemasukan / Pengeluaran / Untung) + 'Laporan' PDF in chat, NOT an app dashboard.
- VO is all Temi V2 (single voice), 24.9 s; see assets/vo/vo.timing.json.

## 0. Character look test (done)

| | file (cutout) | raw / reference | model · seed |
|---|---|---|---|
| **Bayu**, young adult (24, freelancer/karyawan) | `assets/img/youth-neutral.png` | `assets/img/raw/youth-neutral.jpg` | flux-2-klein-4b · 12 |
| **Bu Sari**, warung owner (42, hijab + teal apron) | `assets/img/owner-neutral.png` | `assets/img/raw/owner-neutral.jpg` | flux-2-klein-4b · 22 |
| Pose test, Bayu jumps with joy (S01) | `assets/img/youth-jump.png` | ref = youth-neutral.jpg | klein-4b · 12 |
| Pose test, Bu Sari confused, scratching head (S03) | `assets/img/owner-confused.png` | ref = owner-neutral.jpg | klein-4b · 22 |

What worked:
- **Model**: `@cf/black-forest-labs/flux-2-klein-4b` (Apache-2.0). The configured default `flux-1-schnell`
  on Workers AI **rejects `seed`** (400 error), so it cannot give reproducible characters.
- **Fixed prompt blocks** (stored verbatim in `images.json` → `_characters`): one style sentence
  ("Premium 3D animated character render, Pixar-style stylized proportions … soft studio key light with
  gentle cyan rim light …") + one character-sheet sentence per person + one background sentence.
- **Poses = reference-image edit**: send the neutral raw JPG as `input_image_0` with the same seed, then
  "The exact same character from the reference image (…outfit…), same render and lighting. New pose: …".
  The face, outfit and render stay locked (see the two pose tests). Text-only prompts with the same seed drift.
- **Background = chroma green + custom key**: on white, engine `cutout.py` keeps the cyan floor shadow and
  the gap between the legs, and it eats Bu Sari's white sleeve. A grey background came out as a gradient
  with a floor. Green screen plus `projects/<slug>/tools/chroma_cutout.py` (border flood on greenness,
  soft alpha, despill) gives clean edges on both dark and light grounds. Pose tool:
  `projects/<slug>/tools/flux_ref.mjs`.
- They sit well next to Temi: same soft studio light, cyan rim and smooth materials. Bayu's mustard
  hoodie is a natural carrier for the warm-yellow accent. Bu Sari's teal apron echoes the brand teal.
- Rejected tests (kept and labelled in images.json): s11 read as a teen, s13 had garbled phone text, the
  first owner read too young, and the white-bg cutouts were unusable.
- To do for production: generate final poses at **≥1024×1536** (the tests are 768×1024, which is
  just enough for a 760 px tall figure). Keep phones' screens blank, because UI is composited in code.

---


## Option C — "Dunia Chat"

**Feel:** bubbly · glossy · playful. The whole world is made of inflatable 3D chat bubbles, so the
product's medium (chat on WhatsApp/Telegram) is the stage.
**Why it fits:** Temi lives in chat. A world made of glossy bubbles with the same material as Temi
makes the "just chat" promise visual before the demo starts. It amplifies the hook: the salary
notification *is* a bubble that pops and releases Bayu and the money.

- **Style / concept:** opener concept *Perjalanan di dalam UI* (#5): the camera flies between giant
  chat bubbles that later become the real demo thread. Built from `starter-opener.html`.
- **Structure fingerprint:** `perjalanan di dalam UI · 6 · salary bubble popping + Bayu / bubbles
  leaking money / Bu Sari standing on a stack of receipt bubbles / Temi stepping out of a white giant
  bubble / the bubbles line up into the real chat thread / recap bubble + logo · a bubble pops in frame 1 ·
  all bubbles collapse into the phone's chat and the logo`
- **Palette:** sky **#9ED2FF → #F2F9FF** (derived: brief light-blue bg); primary brand blue **#1B64D0**
  (sigap.ai) for Temi-side bubbles; user-side bubbles mint **#D9FDD3** (sigap.ai chat bubble); accent
  coral-orange **#E2521C / #FF8A57** (brief accent orange, as the shout bubble); text navy **#102A56**;
  teal **#6CEFE7** glow.
- **Fonts:** display **Bagel Fat One** (an inflated, balloon-like face); companion **Nunito 800/900**;
  UI in **Inter**; captions Nunito 900.
- **Text emphasis:** *shout bubble*. The scene's one key phrase sits inside a glossy coral speech
  bubble that inflates elastically.
- **Background surface (§7d):** mesh-light (sky gradient + 3 blurred blobs) + glossy specular haze (≥3 layers).
- **Background motion (§7c):** #3 floating blobs, in the form of half-transparent glossy bubbles
  drifting ±60–120 px.
- **Render family (§7e):** glossy 3D / inflatable (matches Temi's material exactly).
- **Motion signature:** *bubble pop delivery*. Every new object arrives inside a bubble that floats in
  and bursts (film ring + droplets), releasing the object.
- **Transitions:** S01→S02 a bubble passes the lens with thickness (#3). S02→S03 a mask reveal through
  a bubble shape (#5). S03→S04 a giant white bubble inflates and fills the frame (object wipe). S04→S05
  the camera flies into the bubble = the chat screen (#1). S05→S06 the chat thread shrinks into the phone,
  and the phone rotates (#2).
- **Special moment:** S05→S06. The giant floating bubbles from earlier line up and *become* the real
  chat thread (chat → voice note → receipt photo), then the recap card arrives as the final bubble.
- **Risk:** the most UI-like option. Glossy bubbles everywhere may compete with the demo bubbles
  (legibility rule). Mint + blue bubble colours partly overlap with the previous video's palette.

---

## Shared specs (all options)

**Image needs**

| asset | source | note |
|---|---|---|
| Temi (all scenes) | official `temi-cutout.png` + body/hand layers | never generated or redrawn. Pose and expression come only from layer transforms (wave = hand layer) |
| sigap.ai logo | official `sigap-logo.png` | |
| Bayu: phone-check happy, jump joy (S01), opening wallet → shock (S02), calm smile (S06) | `flux` ref-edit from youth-neutral.jpg, seed 12 | 4 poses |
| Bu Sari: counting cash, confused scratching head (S03), calm smile (S06) | `flux` ref-edit from owner-neutral.jpg, seed 22 | 3 poses |
| props: phone (blank screen), wallet open/empty, money burst, coins, iced coffee, food box, parcel, shopping bag, receipt strip, calculator, cash drawer | `flux` on green, style sentence + seed 31+ | UI on screens is composited in code |
| A: set pieces (sofa corner, warung counter) on green | `flux` | |
| B: kamar kos diorama, warung diorama, (morning variants via CSS grade) | `flux` (tests exist: `raw/env-room-diorama.jpg` seed 41, `raw/env-warung-diorama.jpg` seed 42) | regenerate on green or as full 9:16 plates. Warung packet labels show pseudo-text → prompt "blank labels" |
| C: bubbles, droplets, portal bubble | `svg-code`/CSS | |
| chat UI, notification, voice-note waveform, receipt card, recap card (Pemasukan/Pengeluaran/Untung), PDF "Laporan" | `svg-code` (Inter, sigap bubble colours) | only verified features (research-prev.md) |

No real people or real brands are generated. The bank notification is generic ("m-Banking"), with no bank logo.

**Caption style (Remotion, burned in, `maxWords: 4`, centred at ≈68 % height)**

| | font | colour | highlight (current word) | stroke |
|---|---|---|---|---|
| A | Plus Jakarta Sans 800, 64 px | #FFFFFF | #FFC23D | 10 px #102A56 |
| B | Manrope 800, 62 px | #FFF7EA | #FFB35C (pre-Temi) / #6CEFE7 (post-Temi) | 10 px #2A1F4E |
| C | Nunito 900, 64 px | #FFFFFF | #FFD15C | 10 px #102A56 |

**Music (all): funky electronic, upbeat commercial, playful tech; build-up to Temi at 12 s.**
Energy curve: 0–4 s punchy groove (hook hit on frame 1) → 4–8 s filter dip + comedic stop at "menghilang"
(record-scratch window) → 8–12 s riser/snare build → **12.0 s drop with a sparkle hit** (Temi) → 16–24 s
steady bright groove under the VO (ducked) → 24–30 s resolve to tonic, a short 3-note sonic-logo motif on the logo, clean ending.

- A: funky house, 118 bpm, slap bass, clavinet, claps, bright synth stabs.
- B: nu-disco / future-funk, 112 bpm, warm Rhodes, talkbox-ish lead, filtered disco strings → the drop opens the filter.
- C: bubbly electro-pop funk, 120 bpm, plucky synths, marimba/mallet bubbles, slap bass.

Draft Eleven Music prompt (★ B; for A or C swap the bpm and instruments above):
> 30-second instrumental for a playful fintech TV/social commercial. Funky electronic nu-disco at 112 BPM,
> major key, upbeat and witty. 0–4 s: immediate punchy groove with slap bass, warm Rhodes chords and
> crisp claps. 4–8 s: low-pass filter dips the groove, playful pause. 8–12 s: rising synth riser and snare
> roll building tension. At exactly 12 s: big bright drop with a sparkly chime hit, filter fully open,
> talkbox-style lead and disco strings. 16–24 s: steady bright groove, slightly lighter so a voice-over
> sits on top. 24–30 s: resolve to the tonic with a short catchy three-note logo motif, clean final hit, no fade-out. No vocals.

**Format notes:** 9:16 is the only deliverable. Display text stays in y 230–1180 (top 12 % clear).
Characters may cross the caption band, but text may not. Nothing important goes below y 1536 (bottom 20 %).
If 16:9 or 1:1 is added later: A puts the character left and the text right on the cyc; B shows two
dioramas side by side (room | warung); C spreads the bubbles horizontally.

---

