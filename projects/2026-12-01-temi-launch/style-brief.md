# Style brief — Temi Launch (CHOSEN: Option C "Sinyal Pop")

Chosen by the user 2026-12-01. Source: style-options.md (Option C + shared rules). Preview: style-previews/option-c.png, option-c-hook.png, option-c-mask.png.

## User overrides vs. style-options
- **WhatsApp & Telegram official logos ARE approved** by the user for the channel chip in s04 (sigap.ai is a Meta Tech Provider / Official Business Partner). Use the official glyph marks (simple, unmodified, correct colours), small, beside the text `WhatsApp · Telegram · tanpa download`. Still do NOT copy WhatsApp's app UI (no WA header, ticks, wallpaper). Record in licenses.json as third-party trademarks used with user approval.
- Music: Eleven Music (prompt below).

**Shared, non-negotiable (all options)**
- Official assets only. The mascot is `input/brand/temi.webp`. I cut it out to `assets/img/temi-cutout.png` (flood-fill, clean edge, checked on mint and navy). The logo is `input/brand/logo.png`, used as the real raster and never redrawn. The two hands are separate blobs in the cutout, so the asset step can split them into 3 layers (body, left hand, right hand) to rig the wave, point and idle. No Flux re-generation of Temi, so the brand stays consistent.
- Chat mockups: font **Inter** (the product UI font) on brand bubbles `#D9FDD3` and white. They must **not** copy WhatsApp UI: no WA header, ticks, wallpaper or green top bar. Channel chip text only: `WhatsApp · Telegram · tanpa download`, with no third-party logos unless the user approves them.
- Compliance: the Rp940 ribu card is never shown shrinking in value, being crossed out, stamped "lunas", crumpled or torn up. When it moves, it moves as a whole object and its value stays the same. Only one market number appears on screen, always with its source label.
- 9:16 safe zones: no text at y < 230 px (top 12 %) or y > 1536 px (bottom 20 %). The Remotion caption band is centred at 68 % (y ≈ 1306, ±90 px), so the **content zone is y 230–1200** and the band from y 1210 to 1400 stays free of on-screen text.
- Captions ON, as the brief asked: `maxWords` 3, position `lower`. s08 needs the captionOverride "sigap.ai". The previews include a caption mock at the real Remotion size and position.
- No text below 30 px. Counters use `tabular-nums` and a fixed min-width. Everything is deterministic from `tl.time()`.

---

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
