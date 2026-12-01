# Style options — GAJIAN KE MANA? (Temi · sigap.ai) · 9:16 · 30 s

Fixed direction (decided with the user): **premium 3D commercial look made as 2.5D**. The human characters
and props are Flux renders in a consistent Pixar-like 3D style and are cut out. UI and typography are 2D
motion graphics. Camera, parallax, squash & stretch are done in GSAP. **Temi = official asset only**
(`assets/img/temi-cutout.png` + body/hand layers), never regenerated. Captions are burned in by Remotion,
in a band centred at ≈68 % height, so no on-screen text goes in y≈1210–1400.

The script is locked: 6 scenes (S01 hook, S02 money disappears, S03 UMKM, S04 Temi, S05 demo, S06 payoff).
All three options keep it and change the *world*, *light*, *type* and *motion language* around it.

Previous video (`_history/styles.md`): **C "Sinyal Pop"**: flat colour-block poster, #8E3CE8/#102A56→#D9FDD3,
Big Shoulders Display + Inter, rotating sigap S + colour fields snapping, sticker-slap signature.

---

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

## Option A — "Studio Toska"

**Feel:** clean · bouncy · bright. A big-brand commercial shot on an infinite light-blue studio cyc.
**Why it fits:** it is the brief's literal "blue studio + soft studio lighting + vibrant teal & blue". The
cleanest stage keeps the product demo (S05) and the captions most legible. It amplifies the hook through
pure character acting: Bayu's jump and the money burst read in 0.2 s against an empty cyc.

- **Style / concept:** opener concept *Masalah → lenyap* (#3) on *Satu fitur didemo* (#9). Built from
  `starter-opener.html` (rig `#world`, 1080×1920). Set pieces (sofa corner, warung counter) roll onto the cyc.
- **Structure fingerprint:** `masalah → lenyap · 6 · Bayu+phone / spending vortex of props / Bu Sari at
  counter / Temi ring portal / giant phone chat / recap card + logo · notification drops onto the cyc
  in frame 1 · the cyc floor turns into the recap card that the logo sits on`
- **Palette:** primary teal **#42C5D9** (sigap logo, sampled) + lit teal **#6CEFE7** (logo top);
  background cyc **#9FD3F5 → #F4FBFF → #9ACFEA** (derived: brief "light blue gradient", tinted from
  brand blue); accent warm yellow **#FFC23D** (brief accent + Bayu's hoodie); support blue **#1B64D0**
  (sigap.ai), text navy **#102A56** (sigap.ai).
- **Fonts:** display **Fredoka 600/700** (round, soft, matches the 3D rounded shapes); companion
  **Plus Jakarta Sans 600/800** (an Indonesian-designed typeface); UI mockups in **Inter** (the product
  font); captions Plus Jakarta Sans 800.
- **Text emphasis:** *inflated extruded word*: the key word is yellow with a 5-step navy extrusion. One
  per scene at most. Other on-screen text is white with the same extrusion.
- **Background surface (§7d):** cyc wall gradient + curved floor horizon + radial key light + contact
  shadows (4 layers).
- **Background motion (§7c):** #2 light-temperature drift (warm key in S01–S03 → teal studio after Temi)
  + #5 one soft light sweep per segment.
- **Render family (§7e):** soft glossy 3D (characters/props Flux, Temi official), with 2D glass UI.
- **Motion signature:** *squash & land*. Everything lands on the cyc floor with squash (scaleY .8 /
  scaleX 1.15), stretch on take-off, and a contact shadow that shrinks and grows.
- **Transitions:** S01→S02 whip with directional blur following the jump (#6). S02→S03 match cut
  (empty wallet → cash drawer). S03→S04 freeze frame + teal light floods the cyc (#4, the trigger is
  the light change). S04→S05 push-through into the phone screen (#1). S05→S06 the phone rotates out
  (rotateY, #2).
- **Special moment:** S04. The studio's colour temperature flips to teal, a glowing ring portal opens
  on the floor, and Temi bounces out with squash (elastic). Bayu and Bu Sari freeze desaturated.

## Option B — "Diorama Senja" ★

**Feel:** cosy · cinematic · witty. Each life is a floating miniature 3D diorama room lit by golden
hour. Temi turns the light teal.
**Why it fits:** the brief's asset list asks for a *personal room*, a *small business environment*, a
*glowing portal* and an *end-card environment*. Dioramas deliver all of them as believable 3D sets,
built cheaply as plates with parallax. The humour lives in the set (parcels, iced-coffee cups, a
cluttered warung). The story is told through **light**: warm dusk (money slipping away) → Temi's teal
light → clear light-blue morning (calm, the brief's light-blue gradient arrives as the payoff). It
amplifies the hook: Bayu bursts *out of* his kamar kos diorama toward the lens.

- **Style / concept:** opener concept *Satu shot kontinu* (#1, a camera orbiting between floating
  dioramas) mixed with *Masalah → lenyap* (#3). Built from `starter-explainer.html` (continuous-action
  rig) with plate layers.
- **Structure fingerprint:** `satu shot kontinu · 6 · kamar kos diorama + Bayu / room drains into a
  spending vortex (props swirl around the cube) / warung diorama + Bu Sari / teal light beam + Temi /
  phone floating over the warung counter / both dioramas side by side, morning, logo · Bayu bursts out
  of the diorama in frame 1 · camera pulls back: the dioramas sit on the sigap.ai end-card sky`
- **Palette:** sky dusk **#352B63 → #9B82AC → #E1AD85** (derived: golden-hour → lavender, lavender
  is a tint of the logo purple #A231D9); warm accent amber **#FF9A3C** (brief accent orange = the
  "spending" light); brand teal light **#6CEFE7** / **#42C5D9** (logo, Temi's light); support purple
  **#8E3CE8** (sigap.ai) and navy **#102A56** (text). The final act moves to a light-blue morning
  **#CFE9FF → #F4FBFF** (brief bg).
- **Fonts:** display **Unbounded 800** (wide, rounded-tech, reads like lit signage); companion
  **Manrope 700/800**; UI mockups in **Inter**; captions Manrope 800.
- **Text emphasis:** *diegetic lit signage*. Display words glow like a lamp sign in the world's light
  (amber before Temi, teal after). No other highlight form. "5 HARI KEMUDIAN..." becomes a flip wall
  calendar in the room, "OMZET ≠ UNTUNG" a glowing sign over the warung.
- **Background surface (§7d):** layered sky gradient + sun/lamp glow + live grain (multiply .13) (3 layers)
  + the diorama plate.
- **Background motion (§7c):** #7 dust motes *rising* in the sunbeam (they become teal sparkles after
  Temi) + #10 plate parallax (diorama, props and character on 3 depths).
- **Render family (§7e):** clay-soft 3D miniature (isometric dioramas) + Pixar characters. Temi's
  gloss reads as "the magic thing" in a matte world.
- **Motion signature:** *orbit-and-reveal*. The camera arcs around a floating cube (plate
  rotateY ±8° + parallax), and things pop out of the room toward the lens with stretch.
- **Transitions:** S01→S02 the room cube spins a quarter turn (rotateY, #2) and the calendar flips.
  S02→S03 objects get sucked into the vortex, which spits them out as receipts on the warung counter
  (object-carried transition). S03→S04 the lights cut to dark, then a teal beam slams down (#9, the
  background changes under the dark frame). S04→S05 the camera pushes up the beam to the phone Temi
  holds out (#1). S05→S06 sunrise sweep (#4), and the sky goes light blue behind both dioramas.
- **Special moment:** S04. The warm warung goes dark, Temi drops into a teal light beam (bounce), and
  every lamp in the diorama re-lights teal.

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

## Comparison

| option | feel | style / concept | palette | display font | render family | bg motion | motion signature | risk |
|---|---|---|---|---|---|---|---|---|
| A Studio Toska | clean, bouncy, bright | cyc studio, problem → gone | #42C5D9 · #9FD3F5→#F4FBFF · #FFC23D · #1B64D0 · #102A56 | Fredoka | soft glossy 3D | light-temperature drift + 1 sweep per segment | squash & land | safest, but the most "generic 3D ad". Rooms and warung become set pieces, so less storytelling |
| **B Diorama Senja ★** | cosy, cinematic, witty | floating dioramas, one continuous orbit | #352B63→#E1AD85 · #FF9A3C · #6CEFE7 · #8E3CE8 · #102A56 → #CFE9FF | Unbounded | clay-soft miniature 3D + Pixar characters | rising motes + plate parallax | orbit-and-reveal | most Flux plates to make (2–3 dioramas + variants). Warm first act is off-brand until Temi arrives (intended) |
| C Dunia Chat | bubbly, glossy, playful | world made of chat bubbles (UI journey) | #9ED2FF→#F2F9FF · #1B64D0 · #D9FDD3 · #E2521C · #102A56 | Bagel Fat One | glossy inflatable 3D | drifting glossy bubbles | bubble-pop delivery | bubbles may compete with demo UI. Palette overlaps the last video (blue/mint) |

**Difference from the previous video (C Sinyal Pop) — Hukum #3.4 (≥3 of 4):**
A: palette ✔ font ✔ bg motion ✔ signature ✔ (4/4) · B: palette ✔ font ✔ bg motion ✔ signature ✔ (4/4) ·
C: palette ~ (shares blue/mint) font ✔ bg motion ✔ signature ✔ (3/4). None of them uses flat colour fields,
sticker slap, Big Shoulders or the rotating S.

## Previews (1080×1920, `window.OPENER` contract, snapped with `engine/snap.mjs`)

- Overview: `style-previews/overview.png`
- A: `style-previews/option-a.png` (S01 hook) · `style-previews/option-a-temi.png` (S04) · source `option-a.html`
- B: `style-previews/option-b.png` · `style-previews/option-b-temi.png` · source `option-b.html`
- C: `style-previews/option-c.png` · `style-previews/option-c-temi.png` · source `option-c.html`

(Each preview's caption line is a mock-up of the Remotion caption band, shown only to check layout.)

## ★ Recommendation: B "Diorama Senja"

1. It is the only option that delivers the brief's environments (personal room, small business,
   portal, end card) as real-looking 3D sets without real 3D. Dioramas are a single Flux plate plus
   parallax, so they are cheap to make and premium to look at.
2. The story is carried by **light**, which is what premium 3D commercials do: warm dusk = money leaking
   away → Temi's teal = the brand colour as the solution → light-blue morning = "hidup lebih tenang". The
   brand colours land exactly when the brand does.
3. The humour is visible without VO: clutter in the kamar kos, the warung drowning in receipts.
4. It is the most distinct from the previous flat-poster video (4/4) and from generic "3D studio" ads.

Pick A if the user wants maximum brand-blue from second one and the lowest production risk.

## Open questions for the user
1. Which style: A, B ★ or C?
2. The characters are **Bayu** (young male freelancer, mustard hoodie) and **Bu Sari** (warung owner,
   hijab + teal apron). Is the look, gender mix and hijab OK, or should the owner be a man / without hijab?
3. Display headlines from the brief are in CAPS with "!" (GAJIANNN!, OMZET ≠ UNTUNG, KENALAN SAMA TEMI!).
   bang-motion allows caps-bold in one scene only. Keep caps only for "GAJIANNN!" and set the rest
   in sentence case ("Kenalan sama Temi")? The previews still show caps for comparison.
4. The 💸 emoji in "GAJIANNN! 💸": replace it with the 3D money-burst prop (as in the previews) rather
   than a system emoji glyph?
