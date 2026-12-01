# Style options: Temi Launch (30 s · 9:16 · ID · Reels/TikTok/Shorts)

Art Director · 2026-12-01 · follows bang-motion v1.19 (Hukum #1–#4, opener-konsep, techniques §4c/§7c/§7d/§7e, anti-ppt).

**History check (Hukum #3.4):** `projects/_history/styles.md` has no rows yet, so this is the first entry. Whichever option wins becomes the baseline that later videos must differ from.

**Job type:** promo / launch ad with VO, so `opener-konsep.md` applies, plus an app "UI hidup" act (s04–s06 chat demo). Starter: `assets/starter-opener.html` (architecture only), restyled to 1080×1920. The chat demo uses the opener-konsep UI animation menu. All three options use the same approved 8-beat script. They differ in skin, concept, the hero object, and how the opening and ending are built.

**Shared, non-negotiable (all options)**
- Official assets only. The mascot is `input/brand/temi.webp`. I cut it out to `assets/img/temi-cutout.png` (flood-fill, clean edge, checked on mint and navy). The logo is `input/brand/logo.png`, used as the real raster and never redrawn. The two hands are separate blobs in the cutout, so the asset step can split them into 3 layers (body, left hand, right hand) to rig the wave, point and idle. No Flux re-generation of Temi, so the brand stays consistent.
- Chat mockups: font **Inter** (the product UI font) on brand bubbles `#D9FDD3` and white. They must **not** copy WhatsApp UI: no WA header, ticks, wallpaper or green top bar. Channel chip text only: `WhatsApp · Telegram · tanpa download`, with no third-party logos unless the user approves them.
- Compliance: the Rp940 ribu card is never shown shrinking in value, being crossed out, stamped "lunas", crumpled or torn up. When it moves, it moves as a whole object and its value stays the same. Only one market number appears on screen, always with its source label.
- 9:16 safe zones: no text at y < 230 px (top 12 %) or y > 1536 px (bottom 20 %). The Remotion caption band is centred at 68 % (y ≈ 1306, ±90 px), so the **content zone is y 230–1200** and the band from y 1210 to 1400 stays free of on-screen text.
- Captions ON, as the brief asked: `maxWords` 3, position `lower`. s08 needs the captionOverride "sigap.ai". The previews include a caption mock at the real Remotion size and position.
- No text below 30 px. Counters use `tabular-nums` and a fixed min-width. Everything is deterministic from `tl.time()`.

---

## Option A: "Detak ke Napas" (heartbeat to breath)

**Feel:** tense → relieved → assured. **Why it fits:** the hook is literally a heartbeat ("deg-degan"), so the whole background beats. It runs fast in navy during the hook, then slows to a calm 60 bpm breath once Temi arrives. The emotional turn becomes a change of *tempo*, not only a change of colour. The glossy glass render matches the official mascot's glossy 3D material, so Temi looks native to the world. It amplifies hook #1 ("Hampir sejuta") by keeping the number as the visual anchor (concept #8).

- **Arah gaya:** Grainy gradient (hook) → soft mint mesh (solution), with the switch triggered by the mascot.
- **Concept:** #8 *Angka hidup* (the number stays in frame and the world behind it changes) blended with #10 *Tanya → jawab diegetik* (s05/s06 questions are bubbles in the world, and Temi answers by acting). Other candidates considered: #3 Masalah → lenyap (rejected because "lenyap" implies the debt disappears) and #18 Menembus bentuk bergradien.
- **Structure fingerprint:** `angka hidup · 8 babak · kartu kasir kaca / kartu mengecil + avatar / Temi + bubble / chat + voice note / bar kategori / gauge gajian / kartu kembali + Temi melambai / logo + URL · angka odometer berdenyut di navy (in media res) · CTA diegetik: tombol "Coba gratis" di bubble ditekan Temi → logo`
- **Palette:** primary **#1B64D0** (brand blue) · background tense **#102A56** (brand navy), deepened to #071530 (derived: needed for a text pocket ≤ 25 % luminance) · background calm **#E3F6EF** (brand mint) · accent **#079C78** (brand green, used for "Temi" and the calm). Support: **#8E3CE8** (brand purple, the heartbeat glow, tense part only) and **#5DE9DE** (sampled from the logo's teal top: caption highlight, halo).
- **Fonts:** display **Unbounded** 500–600 (wide, rounded and digital; feels Gen Z-tech, and its round counters echo the mascot's soft shapes) · companion **Inter** (brand UI font, chat mockups and labels) · captions **Inter 800**.
- **Text emphasis:** colour only. One keyword per line turns brand green, with no pill or underline.
- **Background surface (§7d):** g. grainy gradient. Tense: navy linear base + purple/blue radial glow + monochrome grain overlay at .2. Calm: mint linear + 3 blobs (teal, green, faint purple) + grain multiply at .1.
- **Background motion (§7c):** #2/#5 hybrid, the **"pulse field"**. A big radial glow and thin concentric rings beat lub-dub, at about 100 bpm in s01–s02. After s03 it becomes a slow 60 bpm breathing of the mint blobs. It returns once in s07 and decelerates.
- **Render family (§7e):** **Glossy 3D / glass.** Frosted glass cards with a rim light, glossy bubbles with soft inner shadow, and coins/boba as glossy 3D icons. This is the same family as Temi.
- **Motion signature:** **"lub-dub"**. Every hero object lands with a double thump (scale 1 → 1.045 → 1 → 1.02 → 1, 0.6 s). In the calm part the thump softens to a single breath.
- **Transitions (§4c):** s02→s03 is a *mascot-triggered surface change*: a mint circle blooms out of Temi's halo as she rises (§4c #9, the trigger is the object). s03→s04 uses *panel mekar*: the big bubble becomes the chat panel. s04→s05 is *koreografi beririsan*. s06→s07 is *rack focus*: the chat blurs back and the card returns sharp. s07→s08 is a *push-through into Temi's dark screen face*, which turns into the navy end card (3D, used once). No flat bars sweeping across.
- **Special moment:** at "Tenang…" the heartbeat glow *exhales*. Everything freezes for 0.3 s, then the mint breath expands from Temi.
- **Image needs:**
  - Temi: user-supplied official cutout (done). Hand layers split in code.
  - sigap.ai logo: official PNG.
  - Generic avatars s02 (4–5): `svg-code`. Abstract round heads in palette colours with no real faces.
  - Coins, boba/es kopi, category icons (Makan/Jajan/Transport): `flux`, glossy 3D. Prompt: *"single {object}, glossy 3D render, soft plastic material, rounded, blue #1B64D0 and mint #E3F6EF palette with purple rim light, centered, isolated on plain solid white background, no text, no shadow"*. Fixed style sentence: *"same glossy toy-like 3D style as a friendly blue lightning mascot"*. Seed strategy: one base seed (e.g. 4107) for all icons, increment only per object, then `--cutout`.
  - Gauge and bars: `svg-code`.
- **Captions:** Inter 800, colour `#FFFFFF`, stroke `#071530`, highlight `#5DE9DE`, position lower, maxWords 3, sizeScale 1.
- **Music:** future-garage / soft electronic. Intro about 100 bpm with a kick pattern that mimics a heartbeat. It drops at 6.6 s to a warm 90 bpm lo-fi groove, then a gentle lift for the CTA. Energy: tense-low → release → steady → small lift. Instruments: sub heartbeat kick, filtered pads, plucky marimba-synth, soft claps. **Eleven Music prompt:** "30-second instrumental for a fintech app ad. 0–6s: tense minimal electronic, deep heartbeat-like double kick at 100 bpm, dark filtered pad, rising tension. At 6.5s a breath-like pause then a warm release into relaxed lo-fi future-garage at 90 bpm with marimba plucks, soft claps and airy pads, optimistic and calm. Last 4s: gentle uplifting resolve with a clean ending. No vocals."
- **Format notes:** 9:16 only. The number card is centred in y 560–1080 in the hook. From the turn on it is a corner chip at top-left (y 226–486). Bubbles sit in y 500–850 and Temi in y 770–1200, so nothing sits in the caption band.
- **Risk:** the most "expected" fintech look (dark glow → light). It is executed well but the least surprising in feed. A glass card over a busy glow needs the pocket darkening already added in the preview.

## Option B: "Struk Deg-degan" (the receipt) — ★ recommended

**Feel:** relatable → wry → reassured. **Why it fits:** "checkout counter" is an object every Gen Z viewer knows: the thermal **struk** from a minimarket or a paylater checkout. The hook becomes a real receipt printing out of a slot in navy darkness, its total ticking up to Rp940.000 with each printer stutter beat. At "Tenang" the printer stops, the mint riso paper is pulled up, and Temi's answer prints as a *new slip shaped like a chat bubble*. That is a visual pun: chat replaces the receipt anxiety. The look is print and risograph: halftone dots, two spot inks, wonky serif. That is rare for fintech, so it stands out in a feed full of glossy apps. It amplifies hook #1 because the number is printed like a real bill, so it reads as personal, not as a statistic.

- **Arah gaya:** Kertas & cetak (riso / thermal print) on brand spot colours, with a navy → mint paper swap.
- **Concept:** #13 *Estafet benda* (one paper object travels through the acts: struk → chat slip → category tape → "aman sampai gajian" tag → slip with URL) blended with #10. Other candidates: #4 Sebelum/sesudah (a split line was too literal) and #7 Metafora benda.
- **Structure fingerprint:** `estafet kertas · 8 babak · struk mencetak / struk dijepit + stiker avatar / Temi + slip-bubble / slip chat + voice-note sobekan pita / pita kategori tercetak jadi bar / tag "aman sampai gajian" + gauge cap / struk kembali utuh di belakang Temi / slip terakhir mencetak sigap.ai · struk sudah keluar dari slot di frame 1 · slip terakhir tercetak URL lalu logo dicap`
- **Palette:** primary **#102A56** (brand navy, the "ink") · background tense **#0B1E3F** (derived: darker navy counter so the paper pops) · background calm **#E3F6EF** (brand mint, as riso paper) · accent **#079C78** (brand green, second spot ink: hand-drawn circle, halftone). Support: **#F6F2E9** (derived: thermal-paper off-white, the receipt colour) and **#5DE9DE** (logo teal, a misregistration offset under the display text).
- **Fonts:** display **Fraunces** 500–600 + italic (warm, slightly wonky soft serif, human and reassuring: "Tenang," in italic) · numbers and receipt **Martian Mono** 400–700 (wide mono, true receipt feel, tabular figures) · chat mockups **Inter** (product) · captions **Martian Mono 700**.
- **Text emphasis:** one form, a **hand-drawn green ink circle** that draws itself around one keyword (Temi, "makan", "gajian"). It is used in at most 3 scenes.
- **Background surface (§7d):** f. texture + tint. A paper fractal-noise grain (multiply .16) over a vertical gradient, plus **halftone dot fields** in two spot inks offset 4–5 px (riso misregistration), masked to corners. The tense part adds a hard spotlight radial on the counter.
- **Background motion (§7c):** #4, **living paper grain** (the noise offset jumps 12×/s from t), plus the halftone field slowly *breathing* in dot size (scale 1.0 ↔ 1.04, 6 s, #8). Camera breathing ±4 %.
- **Render family (§7e):** **Flat print / risograph.** Flat shapes with halftone shading, 2-ink overprint and paper texture. Temi stays glossy 3D, and that contrast is the deliberate moment: "the digital helper in a paper world". Grain sits on top of Temi too, so she belongs in the frame.
- **Motion signature:** **"thermal print"**. Objects enter by *printing*: a stepped top→down reveal (`steps(8)`) with a tiny feed jolt, like a receipt feeding. Exits slide out of frame like a tear-off.
- **Transitions (§4c / carried by objects):** s02→s03: *halaman naik*, the mint paper sheet pulls up from the bottom over the navy counter (the trigger is the printer stopping). s03→s04: the slip *mekar* into the chat panel. s04→s05: *keluar dari layar*, the transaction line lifts out of the chat as a paper strip and becomes a category bar. s05→s06: *match cut bentuk*, the tallest bar becomes the gauge needle. s06→s07: *rack focus* to the receipt behind. s07→s08: *mask through the sigap S symbol* (§4c #5, 3D-feeling scale-through).
- **Special moment:** s01's receipt ticks Rp0 → Rp940.000 with the counter jolting on every heartbeat thump, plus the printer SFX. At "Tenang" the printer *stops mid-feed*, and a silence beat follows.
- **Image needs:**
  - Temi and logo: official.
  - Receipt, slips, tape, halftone, gauge: `svg-code` / CSS.
  - Avatars s02: `svg-code` flat riso heads (no faces of real people).
  - Boba, coins, icons: `svg-code` flat riso (2 inks), or `flux` with the prompt *"risograph print illustration of {object}, two spot inks navy #102A56 and green #079C78, halftone shading, slight misregistration, on plain white background, no text"*, fixed seed 2209 per family.
  - SFX: thermal printer chatter, paper tear, stamp-less *click*.
- **Captions:** Martian Mono 700, colour `#FFFFFF`, stroke `#102A56`, highlight `#9BF2C9` (derived: brand green lightened for legibility on the navy stroke), lower, maxWords 3, sizeScale .95. Lowercase as spoken.
- **Music:** playful lo-fi funk / boom-bap. Intro is tense: a ticking hi-hat and receipt-printer rhythm with a muted bass pulse. At 6.6 s it relaxes into a warm Rhodes groove at 88 bpm and stays steady to a soft button ending. Instruments: rimshot, Rhodes, upright-ish bass, vinyl crackle (fits the print texture). **Eleven Music prompt:** "30-second instrumental for an Indonesian money app ad. 0–6s: nervous minimal groove, ticking hi-hats like a receipt printer, muted bass pulse, slight tension. At 6.5s a short stop, then a warm, friendly lo-fi boom-bap groove at 88 bpm with Rhodes chords, soft rimshots, mellow bass and light vinyl crackle, relaxed and reassuring. End with a gentle resolved chord. No vocals."
- **Format notes:** the hook receipt sits at y 236–1050, centred. After the turn the receipt is clipped at top-left (scale .46, tilted −6°, y 200–560). The slip-bubble sits at y 560–900 and Temi at y 900–1240. The halftone corner sits under the caption band, which is fine because the caption has a stroke.
- **Risk:** this is the furthest from the brand's own site look (serif and mono instead of a sans). Mitigation: palette and logo are 100 % brand, Inter stays in all chat UI, and the end card uses the real logo. Mixing glossy Temi with the flat print world needs the grain overlay. The receipt must never look torn, discarded or paid off.

## Option C: "Sinyal Pop" (color-block poster)

**Feel:** loud → cheeky → upbeat. **Why it fits:** the most TikTok-native option. Giant cropped type, hard-edged colour fields that snap on the beat, and chat bubbles slapped on like stickers. It speaks in the visual language of Gen Z meme and poster edits. The heartbeat is drawn as hard flat discs that thump. The turn reveals mint **through the sigap S symbol**, so the brand's logo shape *is* the moment of relief. It amplifies hook #1 by making "940" physically huge: the number fills the screen and you feel it.

- **Arah gaya:** Poster color-block combined with flat pop (no photos).
- **Concept:** #14-flavoured *Pamer sistem brand* (logo symbol, palette fields and mascot as one family) with #11 *Kolase ritmis* energy in s04–s06. Candidates: #12 Logo sebagai panggung (kept as the mask moment only) and #17 Pop flat berfoto (rejected because it needs photos of people).
- **Structure fingerprint:** `poster ritmis · 8 babak · angka raksasa terpotong / stiker avatar menempel / Temi + kata hantu "tenang" / stiker chat ditempel + waveform / tiga bar warna menabrak tepi / gauge stiker / angka raksasa kembali sebagai latar + Temi melambai / medan warna logo bergantian → wordmark · angka raksasa berdenyut di frame 1 · medan warna teal→biru→ungu snap per ketukan, logo tetap di tengah berbalik warna`
- **Palette:** primary **#8E3CE8** (brand purple, beat disc, highlights) · background tense **#102A56** (brand navy) · background calm **#D9FDD3** (brand bubble mint) · accent **#079C78** (brand green, the giant ghost word). Support: **#5DE9DE** (logo teal) and **#1B64D0** (brand blue). The end-card fields cycle teal → blue → purple, following the logo gradient.
- **Fonts:** display **Big Shoulders Display** 800–900 (condensed poster grotesk; giant cropped numerals fit the tall 9:16 frame) · companion **Inter** (UI, source labels) · captions **Big Shoulders Display 800, uppercase**.
- **Text emphasis:** colour only (purple keyword). Giant ghost words are background, not emphasis. Uppercase is limited to captions and the single "Panik jangan" beat.
- **Background surface (§7d):** flat colour fields, allowed for colour-block because they change on the beat and are always filled with moving shapes. Light grain .12 sits on top. Tense: navy + 3 hard concentric discs. Calm: mint radial + the giant S symbol at 16 % behind.
- **Background motion (§7c):** #6, **big brand shape rotating** (the sigap S symbol at 1500 px rotating ~5°/s, 2 parallax layers) plus #12 **colour fields snapping** on beats (0.2 s) at chapter points only (s03, s05, s08).
- **Render family (§7e):** **Flat solid + hard offset shadow** (sticker look: 7 px navy outline, 14 px solid drop). Temi is the one glossy object, which is allowed in flat pop ("ilustrasi 3D lembut").
- **Motion signature:** **"sticker slap"**. Objects pop in from scale .4 with ±14° spin to their resting tilt, `back.out(2)`, and settle with a tiny wobble.
- **Transitions:** s02→s03: **mask reveal through the sigap S symbol** (the real logo PNG alpha used as a mask, §4c #5). s04→s05: *sticker ke lensa* (a bubble flies to the camera with motion blur, opening the next field). s05→s06: *parade mendorong* (bars push the text out). s06→s07: *kartu warna putar tipis → membuka* (3D rotateY). s07→s08: *medan warna bergantian*, with the logo fixed and inverting colours.
- **Special moment:** the S-mask turn. Mint pours out of the logo shape behind Temi as "Tenang" lands (mid-transition frame at 0.95 s: `style-previews/option-c-mask.png`).
- **Image needs:**
  - Temi and logo: official. The logo PNG doubles as the mask and the rotating background shape.
  - Avatars, stickers, coins, boba, bars, gauge: `svg-code` flat with offset shadow.
  - No Flux needed.
- **Captions:** Big Shoulders Display 800, uppercase, colour `#102A56`, stroke `#FFFFFF`, highlight `#8E3CE8`, lower, maxWords 3, sizeScale 1.2 (condensed face).
- **Music:** bouncy hyperpop-lite / jersey-club-tinged pop at 140 bpm (half-time feel 70). Intro: distorted heartbeat 808 with a stutter. At 6.6 s it drops into a bright, bubbly groove with chopped synth stabs, and finishes with a hit on the logo. **Eleven Music prompt:** "30-second instrumental for a Gen Z fintech ad on TikTok. 0–6s: punchy heartbeat 808 double-kick, stuttering tension, short risers. At 6.5s a cartoonish 'pop' then a bright bouncy jersey-club-inspired pop beat at 140 bpm, glossy synth stabs, playful vocal-chop textures without words, energetic but friendly. Final 3s: big hit and short tail. No lyrics."
- **Format notes:** the giant number spans the full width (y 380–950), source at y 1140. After the turn the chip sits at top-right (y 236–330), the sticker-bubble at y 380–700, and the ghost word and Temi at y 770–1200.
- **Risk:** the loudest option. Giant type plus uppercase captions can fight for attention, and the caption must stay small relative to the poster type. Strong flat graphics may make the glossy Temi look pasted-on. It is the most "trend" look, so it may date fastest.

---

## Comparison

| Option | Feel | Style / concept | Palette (primary · bg tense → calm · accent) | Display font | Render family | BG motion | Risk |
|---|---|---|---|---|---|---|---|
| A · Detak ke Napas | tense → relieved → assured | grainy gradient → mint mesh · angka hidup + tanya-jawab | #1B64D0 · #102A56 → #E3F6EF · #079C78 (+#8E3CE8, #5DE9DE) | Unbounded (+Inter) | glossy 3D / glass | pulse field 100 → 60 bpm | safest, least surprising |
| **★ B · Struk Deg-degan** | relatable → wry → reassured | kertas & cetak (riso/thermal) · estafet kertas | #102A56 · #0B1E3F → #E3F6EF · #079C78 (+#F6F2E9, #5DE9DE) | Fraunces + Martian Mono (+Inter) | flat print / risograph (+ glossy Temi as contrast) | living paper grain + breathing halftone | furthest from site's sans look; mixed render needs care |
| C · Sinyal Pop | loud → cheeky → upbeat | poster color-block / brand system · kolase ritmis | #8E3CE8 · #102A56 → #D9FDD3 · #079C78 (+#5DE9DE, #1B64D0) | Big Shoulders Display (+Inter) | flat solid + offset-shadow stickers | rotating sigap S + beat-snapped colour fields | loud; giant type vs captions; trendy |

## Preview frames (1080×1920, captured with `engine/snap.mjs`)
| Option | Hook (t = 0.3 s) | Turn "Tenang, cukup chat Temi" (t = 1.2 s) | Source HTML |
|---|---|---|---|
| A | `style-previews/option-a-hook.png` | `style-previews/option-a.png` | `style-previews/option-a.html` |
| B | `style-previews/option-b-hook.png` | `style-previews/option-b.png` | `style-previews/option-b.html` |
| C | `style-previews/option-c-hook.png` | `style-previews/option-c.png` | `style-previews/option-c.html` |

Side-by-side strip (A hook, A turn, B hook, B turn, C hook, C turn): `style-previews/overview.png`. Contact sheets: `style-previews/{a,b,c}/contact.png`.

## ★ Recommendation: Option B "Struk Deg-degan"
1. **The hook gets an object, not just a number.** A printing receipt makes "Rp940 ribu" feel like *my* bill in the first second, which is exactly the "angka yang bikin deg-degan" angle. The printer stutter gives the heartbeat a sound and a motion for free.
2. **The turn is a visual pun the audience will get.** The receipt stops and a chat slip prints instead: "struk bikin panik → chat bikin tenang". It explains the product (money management by chat) without extra words.
3. **It stands out in feed.** A glossy-gradient fintech look (A) is the category default. Risograph print on brand colours is distinctive while staying 100 % on brand palette and logo, with Inter kept in all UI.
4. **It sets a strong first history row.** Paper, print and estafet is a clear identity that future videos can easily differ from.

Fallback: if the user wants maximum brand fidelity to the website's look, choose **A** (lowest risk). If they want maximum TikTok energy, choose **C**.

## Open questions for the producer to ask the user
- Pick a style (A / B / C).
- Captions are ON per the brief; confirm the caption style of the chosen option.
- Music source: Eleven Music (prompt above) or a library track?
- OK to show the words "WhatsApp · Telegram" as plain text in a chip, with no logos?
