# Storyboard: Temi Launch (9:16 · 1080×1920 · 30.0 s · style C "Sinyal Pop")

Sources: script.json (approved; s08 VO "Coba gratis di sigap dot a i.", caption override "sigap.ai"), style-brief.md (Option C + user override: official WhatsApp & Telegram glyphs in the s04 chip), research.md, bang-motion SKILL.md / anti-ppt.md / explainer.md.

## Global rules for the motion-builder
- **Timing:** the times below come from the script estimates. After `tts.mjs`, re-anchor every cue to the word named in quotes ("on *sejuta*") using `assets/vo/vo.timing.json`. Word anchors win over the numbers below.
- **One world, one camera rig.** Build a single `#world` with camera state `{x,y,z}`. There are no `<section>` scenes toggled with opacity. Scene changes happen through mask, object-carry, lens-sticker, parade push, card flip and field snaps. The background planes are oversized (`inset:-1400px`) so the camera can pull to z 0.92 without showing edges.
- **Screen layer (outside the rig):** the source labels, the s04 channel chip and the s08 URL logo. Camera zoom must never crop them.
- **Safe zones:** on-screen text only in the content zone **y 230–1200**. The caption band at y 1210–1400 stays free of on-screen text. No text below y 1536. Graphics (fields, discs, bars, Temi's tail) may cross those lines; text may not.
- **Text minimums (1080 stage):** giant/poster ≥ 100 px · bubble/body ≥ 44 px · labels ≥ 34 px · source/credit ≥ 30 px at opacity ≥ .8. Counters use `tabular-nums` plus a fixed min-width.
- **Sticker render family:** 7 px navy (#102A56) outline, 14 px solid offset drop. Temi is the single glossy object.
- **Motion signature, "sticker slap":** scale .4 → 1 with ±14° spin to the resting tilt, `back.out(2)`, then a 2-cycle wobble (±2°, .35 s). Exits are fast (.35–.45 s, `power2.in`) and use directional blur.
- **Background motion:** the sigap **S symbol** (cropped from logo.png) at ~1500 px rotates ~5°/s in 2 parallax layers. Colour fields snap (0.2 s) only at s03, s05 and s08, plus the triggered field changes noted at s06→s07 and in s07. Grain .12 sits over everything.
- **Temi rig:** 3 layers (body, left hand, right hand) from `assets/img/temi-cutout.png`. Idle bob ±24 px / 1.6 s `sine.inOut`, ±1.5° rotation. The hands float independently with a phase offset. The wave is a hand rotation of ±20° around the wrist pivot, and the point is the right hand translating toward the target and tilting −25°.
- **Compliance:** the stat card `Rp940 ribu / akun` only ever moves as a whole object. Its digits and text never change after s01, and it is never crossed out, stamped, crumpled, torn or shown "going down". It always carries its source line. No second market number appears anywhere. `25rb` in s04 is illustrative UI, and the bars and gauge have no figures. Chat UI is brand-styled and not a WhatsApp copy (no WA header, ticks, wallpaper or green top bar).
- **Determinism:** everything is a function of `tl.time()`, including waveform bars, coin legs, the disc thump and reel spin. No `Math.random()` or `Date.now()`.

---

### s01 · 0:00.0–0:03.2 · beat: hook
VO: "Hampir sejuta. Itu rata-rata utang paylater per akun."
World/stage: navy #102A56 world with 3 hard concentric discs (#13306A / #1B3B78 / #1E4285) and a purple #8E3CE8 beat disc behind the numerals. The rotating S symbol sits at 8 % on the far layer. This navy disc world returns in s07.
Shot size & camera: **frame 0 is already moving.** It opens at MCU z 1.10 on the centre reel while the reels spin with vertical motion blur. Slow push z 1.10 → 1.22 over 0.0–1.0 s (`power1.inOut`). On the lock it does a hard settle to z 1.0 (0.35 s, `power3.out`) so the whole "940" reads, cropped at the frame edges. Then it creeps z 1.0 → 1.06 to 3.2 s.
Elements (entering per phrase):
1) **Odometer reels** "9 4 0" (Big Shoulders Display 900, ~560 px, white, offset shadow navy, y 380–950). The reels spin from frame 0 and lock one by one **on *sejuta***: 9 at 0.55, 4 at 0.75, 0 at 0.95, each lock with an odometer tick.
2) **Purple beat disc** thumps on the final lock at 1.0 s (scale 1 → 1.12 → 1, 0.3 s), with the numerals pulsing 1 → 1.05 → 1. This is the heartbeat.
3) **"Rp" sticker** (white sticker, navy text, tilt −8°) slaps onto the top-left of the 9 at 1.05 s.
4) **"ribu / akun"** (Big Shoulders 800, 150 px, teal #5DE9DE, y 1000–1110) slaps up from below **on *rata-rata*** (~1.4 s).
5) **Source label** "Sumber: OJK · paylater perbankan · Juni 2026" (Inter 600, 34 px, #A9C4E0 at opacity .9, y 1140–1180, screen layer) slides in with a short blur **on *paylater*** (~2.2 s). A second double-thump (disc plus numerals) lands **on *akun*** (~2.9 s).
On-screen text (≤ 2 levels): giant `Rp940 ribu / akun` (one statement, with the Rp sticker and suffix as parts of it) plus the source label.
Living number / instrument: the odometer counting up to 940. It is the only market number in the video.
Transition out: **object-carried**. At 3.15–3.55 s the whole number poster (numerals, Rp, suffix and source) collapses into a navy sticker card, `Rp940 ribu / akun` over `Sumber: OJK · Juni 2026`. The card flies to the top-right with a small whoosh. Only its size changes; the value and text stay identical. Why: the number becomes the persistent thread that comes back in s07.
Assets: bg-discs-tense (svg-code) · odometer-reels (svg-code/HTML) · rp-sticker (svg-code) · stat-card (svg-code/HTML) · grain (svg-code) · sigap-s-symbol (official crop)
Layout notes (9:16): the numerals span the full width with a deliberate 20–30 px edge crop at z ≥ 1.06. The source label stays inside x 140–940. The caption band (y 1210–1400) sits on the darker outer disc. See open question on caption contrast.
SFX: odometer tick ×3 (0.55 / 0.75 / 0.95) · heartbeat thump (1.00, 2.90 double) · small whoosh 3.20. The music intro carries the 808 heartbeat, so the SFX thump only reinforces it.

### s02 · 0:03.2–0:06.5 · beat: context
VO: "Kalau kamu salah satunya… kamu nggak sendirian, kok."
World/stage: the same navy disc world with the stat card pinned top-right. The discs drift warmer: the inner disc tint moves toward brand blue #1B64D0 over the scene and the thump disc fades to a soft purple ring. This is a colour drift, not a snap.
Shot size & camera: a **pull-back reveal**, z 1.06 → 0.92 (1.2 s, `power2.out`) starting at 3.3 s. The wide shot shows the "sticker wall" growing. Look +60 px right on the avatar cluster at 4.9 s, then settle to home z 0.96 at 5.6 s.
Elements:
1) **Stat card** lands top-right (x 560–1020, y 240–400, tilt −4°): `Rp940 ribu / akun` Big Shoulders 72 px, `Sumber: OJK · Juni 2026` Inter 30 px. It stays exactly as it is.
2) **Avatar sticker "you"**: one generic young-adult avatar (flat, no real person, clearly 18+) holding a phone, slapped at centre y 560–860 **on *salah satunya*** (~3.9 s). Worried brow and a small sweat drop.
3) During the "…" pause (≈4.4–4.8) everything slows: the wobble damps and the thump ring breathes once.
4) **Four more avatar stickers** slap in around the first, staggered .12 s, **on *nggak sendirian*** (~5.0 s). They are diverse and generic. Two nod, one waves, and one holds up a heart-icon bubble. Positions: left y 470, right y 520, low-left y 900, low-right y 930. All stay within y 400–1180.
5) **"Kamu nggak sendirian"** (Big Shoulders 800, sentence case, 120 px, white, "sendirian" in purple #8E3CE8 with a white 4 px stroke for contrast, y 960–1100) slaps in at 5.2 s. **On *kok*** (~6.0) all avatars do a synced nod-wobble.
On-screen text: the sentence plus the stat card. The card is an object of 2 short lines. The trailing period is dropped per Hukum #4; the caption still carries the VO text.
Living number / instrument: none new. The card stays unchanged.
Transition out: a **freeze → S-logo mask reveal (special moment)**. At 6.30 s everything freezes for 0.2 s (one breath: music cut, wobble stops). At 6.50 s the sigap **S symbol** (alpha of the cropped logo symbol) opens from centre (540, 900), scaling 0.05 → 7.5 over 0.95 s (`expo.inOut`). Mint pours through it with Temi rising inside, matching `style-previews/option-c-mask.png` at ~7.0 s. The avatars are carried away on the outgoing navy layer. The stat card is on a top layer and stays put.
Assets: stat-card · avatar-set (5 variants, svg-code) · reaction-icons (svg-code) · bg-discs-tense · sigap-s-symbol (mask)
Layout notes: the avatars are spread wide so the wide framing reads as "many". No avatar text, so text levels stay at 2.
SFX: sticker slap ×5 (3.9, 5.00–5.48 staggered, soft) · tape-stop/silence at 6.30 (the music handles this).

### s03 · 0:06.5–0:08.9 · beat: insight (mandatory line, first time)
VO: "Tenang… cukup chat Temi."
World/stage: the **mint world** (#D9FDD3 base, #E3F6EF radial, S symbol at 16 % rotating behind), revealed through the S mask. The stat card persists top-right, which matches the approved preview `option-c.png`.
Shot size & camera: **low-angle rise**. The camera is born low (focus y 1150, z 1.25) as the mask opens and tilts up with Temi (focus y 1150 → 860, 0.9 s, `power3.out`). It settles to home z 1.0 at 7.6 s and holds for the line.
Elements:
1) **Mask + mint field** (6.5–7.45).
2) **Ghost word "tenang"** (Big Shoulders 900, ~400 px, green #079C78 at full fill, lower-case, cropped both edges, y 790–1150) slides in behind Temi **on *Tenang*** (~6.6 s). It is background, not emphasis.
3) **Temi** (body + 2 hands) floats up from below the frame (y 1700 → centre y 980, the body spanning ~y 780–1200) with `back.out(1.6)`. The hands arrive .1 s later and do a small "hello" flutter.
4) A **typing bubble "• • •"** (white sticker bubble, tail pointing down to Temi, y 380–700) slaps in during the "…" pause (~7.1 s). The dots bounce deterministically.
5) **The bubble resolves** **on *cukup chat Temi*** (~7.7 s). The dots collapse and the line `Tenang, cukup chat Temi` appears (Big Shoulders 800, 120 px, navy, "Temi" in purple, 2 lines left-aligned) with a word-by-word rise.
On-screen text: the bubble line (level 1) plus the stat card (object). The ghost word counts as background texture.
Transition out: **object-carried / Temi carries the cut**. At 8.75–9.0 the bubble flicks up out of frame (0.35 s, blur up), the stat card slides off the top-right edge as a whole object, and Temi glides to the bottom-left (x 40–340, y 900–1190, scale .62). Temi is the anchor the eye follows into the chat.
Assets: sigap-s-symbol (mask + bg) · temi-body / temi-hand-l / temi-hand-r (official) · speech-bubble-sticker (svg-code) · stat-card
Layout notes: matches the preview: bubble y 380–700, ghost word and Temi y 770–1200. Temi's lowest pixel is ≤ y 1200, so the caption "CUKUP CHAT TEMI" stays clear.
SFX: **turn pop** at 6.50 (cartoon pop, layered under the music's pop) · soft typing ticks 7.1–7.6 · slap 7.7.

### s04 · 0:08.9–0:14.6 · beat: proof (chat + channel)
VO: "Ketik atau voice note, pakai bahasa sehari-hari. Langsung di WhatsApp atau Telegram, tanpa download."
World/stage: the mint world continues, with the S shape now on 2 parallax layers. A big **tilted white chat panel** (sticker card, tilt −3°, x 60–1020, y 360–1190) slaps in at 8.95 s. Temi persists bottom-left, overlapping the panel edge.
Shot size & camera: **inside-the-chat close-up**. It opens at MCU z 1.18 on the upper-right of the panel and `look`s down the conversation as each bubble arrives (≈0.6 s per look, `power2.inOut`): user bubble → voice note → Temi reply. **On *Langsung*** (~12.0 s) it pulls out to home z 1.0 (0.8 s) so the chip and the whole chat read together.
Elements:
1) **User text bubble** `tadi makan siang 25rb` (brand bubble #D9FDD3 with navy outline, Inter 600 46 px, right-aligned, y 420–530) **on *Ketik*** (~9.0 s). The whole bubble slaps in; no character typing and no input box.
2) **Voice-note bubble** (#D9FDD3, play glyph plus 24 waveform bars driven by a deterministic sine, y 570–680, right) **on *voice note*** (~9.7 s). The waveform animates through 10.9 s.
3) **Temi reply** `Siap, udah aku catat ya!` (white bubble, Inter 600 46 px, left, y 740–870). The tail points to Temi, who bounces and moves his left hand as if speaking, **on *bahasa sehari-hari*** (~10.6 s).
4) A **log entry sticker** (small card: fork-and-spoon icon, `Makan siang`, green #079C78 check, Inter 600 40 px, x 560–1000, y 930–1060) pops out of the reply bubble and lands with a check-pop at ~11.3 s. This is "otomatis dicatat".
5) The **channel chip** (screen layer, white pill with navy outline, x 120–960, y 240–330) slaps down from the top **on *Langsung*** (~12.0 s): [WhatsApp glyph 56 px] `WhatsApp` · [Telegram glyph 56 px] `Telegram` · `tanpa download` (Inter 600 34 px, "tanpa download" in purple). Each glyph does a mini pop on its spoken word (*WhatsApp* ~12.5, *Telegram* ~13.1), and "tanpa download" gets a purple wobble **on *tanpa download*** (~13.7).
On-screen text: the chat UI (exempt as product mockup, Inter = product font) plus the chip (UI). There are no headline or kicker levels.
Transition out: **sticker to the lens**. At 14.30–14.60 the log-entry sticker leaps toward the camera (scale 1 → 9, directional blur, ~5° spin), covers the frame and opens onto the brand-blue field of s05. This is the s05 chapter snap. Why: the "dicatat" entry literally becomes the data we look at next.
Assets: chat-panel (svg-code/HTML) · chat-bubbles (svg-code/HTML) · voice-note-waveform (svg-code) · log-entry-sticker (svg-code) · channel-chip (svg-code/HTML) · **whatsapp-glyph, telegram-glyph (logo-thirdparty, user-approved)** · temi-cutout layers
Layout notes: the chip is the only element above y 360 and sits inside the content zone (y ≥ 230). Glyphs are the official marks, unmodified, in their correct colours (WA green glyph, TG blue circle), each with ≥ 12 px clear space. There is no WA UI chrome anywhere.
SFX: typing ticks ×3 at 8.95–9.15 · voice-note blip 9.7 · slap 10.6 · check-pop 11.3 · slap 12.0 (chip) · glyph pops 12.5 / 13.1 · **whoosh (lens)** 14.35.

### s05 · 0:14.6–0:18.0 · beat: rehook
VO: "Penasaran uangmu paling banyak lari ke mana? Temi tunjukin."
World/stage: **colour-field snap to brand blue #1B64D0** (revealed by the lens sticker). The S symbol at 12 % rotates in a darker blue, under the grain. Temi stays bottom-left (carried from s04).
Shot size & camera: a **side-on bar race**. It opens wide at z 1.0. As the bars launch from the left edge, the camera dollies with them (focus x 540 → 700, z 1.08, 0.7 s) and takes the bump when the longest bar crashes into the right edge (a 6 px shake decaying over .25 s, deterministic sine). It settles back to home **on *Temi tunjukin*** so Temi and his point are both in frame.
Elements:
1) **Question sticker bubble** `Uangku ke mana aja?` (white bubble, Inter 700 56 px, y 260–400, tilt 3°) **on *Penasaran*** (~14.7 s).
2) **Coin and note stickers** (8 flat coins and 3 notes with tiny legs, yellow #FFD45A with navy outline; derived support colour) pop at centre **on *uangmu*** (~15.1) and **run off-frame** left and right **on *lari ke mana*** (~15.6), with leg cycles from `tl.time()`.
3) **Three category bars** grow from the left edge **on *Temi*** (~16.6), each with an icon and a label (Inter 700 44 px, white on bar): `Makan` (purple #8E3CE8, longest, crashes into the right edge x 1080 and bounces back to x 1010), `Jajan` (teal #5DE9DE with navy text, ~62 %), `Transport` (mint #D9FDD3 with navy text, ~40 %). Bars sit at y 520–640 / 680–800 / 840–960. The coins zip back in from the edges and are "eaten" by the bars as they grow. **No rupiah figures.** The proportions are illustrative.
4) **Temi points**: the right hand translates to the Makan bar and tilts **on *tunjukin*** (~17.1). The Makan bar lights up (white inner glow, a 1.04 scale pulse and a small burst of 6 star-ticks).
5) **Temi reply bubble** `Paling banyak ke makan, nih.` replaces the question bubble at y 260–400 (the question flicks out right) at ~17.4.
On-screen text: one bubble at a time plus the bar labels (instrument labels). Max 2 levels.
Living number / instrument: the category bar chart, without numbers.
Transition out: **parade push**. At 17.75–18.05 the three bars keep extending as one train and push everything to the right (bubble, coins, the blue field edge). Mint #D9FDD3 is revealed behind the train's tail, with the boba already popping. Why: the "spending" bars shove us into the "jajan" question.
Assets: coin-sticker, note-sticker (svg-code) · category-bars + 3 icons (svg-code) · speech-bubble-sticker · temi layers · sigap-s-symbol
Layout notes: the bars and labels stay within y 520–960. Temi (y 900–1190) is under the bars, not overlapping the labels. The reply bubble is inside the content zone.
SFX: slap 14.7 · coin scurry (pitter-patter) 15.6 · rising zip ×3 (bar growth) 16.6–16.9 · crash-bump 16.95 · sparkle 17.1 · **whoosh (parade)** 17.85.

### s06 · 0:18.0–0:22.1 · beat: proof (safe-to-spend estimate)
VO: "Pengin jajan? Tinggal tanya, berapa yang aman dipakai sampai gajian."
World/stage: mint field (#D9FDD3 with #E3F6EF radial). The S symbol at 16 % rotates the other way, a small identity change from s03 and s04. Temi stays bottom-left, a recurring presence.
Shot size & camera: a **dial / instrument front view**. It opens on a close-up of the boba (z 1.35, focus y 600), pulls to z 1.1 for the chat exchange, then `look`s down to the gauge (focus y 840, z 1.15) as the needle sweeps, and settles to home z 1.0 at 21.6.
Elements:
1) A **boba / iced-coffee sticker** (svg-code, ~420 px, y 380–800) slaps in **on *Pengin jajan*** (18.0) with a wiggling straw and a bounce. At 19.6 it shrinks to an accessory sticker at the right of the gauge (x 820–1010, y 640–860).
2) **User bubble** `masih aman jajan nggak?` (#D9FDD3, Inter 600 46 px, right, y 260–370) **on *Tinggal tanya*** (~18.9).
3) **Temi reply** `Aku hitungin yang aman dipakai sampai gajian, ya.` (white, Inter 600 44 px, 2 lines, left, y 400–570, tail to Temi) **on *berapa yang aman*** (~19.6). As it lands, the user bubble slides up and out (chat scroll), so 2 bubbles are never stacked with the gauge text.
4) The **gauge sticker** (semicircle, x 120–800, y 640–1000, segments: navy track → green #079C78 zone on the right, no numbers or ticks with values) appears at 20.3 s. The needle sweeps from the left and **eases into the green zone on *sampai gajian*** (~21.1), overshoots and wobbles, and settles inside the green zone. It is shown as an estimate: the needle never pins at max.
5) The **gauge label** `aman sampai gajian` (Big Shoulders 800, 72 px, green #079C78, y 1010–1090) slaps under the gauge at 21.2. Temi does a small thumbs-up hand bob.
On-screen text: the chat bubble (UI) plus the gauge label (instrument label). Max 2 levels at any moment.
Living number / instrument: the gauge, without numbers (it replaces any rupiah figure).
Transition out: a **thin colour-card spin that opens up**. At 21.85–22.15 the whole mint world is a card that rotates on Y (0° → 90°, `power2.in`, perspective 1400). At edge-on it flips to its back face, which is the navy disc world of s07 (90° → 0°, `power3.out`). Why: the turn back to the hook's mood is literally the other side of the same card.
Assets: boba-sticker (svg-code) · gauge-sticker (svg-code) · chat-bubbles · temi layers · sigap-s-symbol
Layout notes: the gauge label at y 1010–1090 stays above the caption band (y ≥ 1210). Temi (bottom-left) and the gauge do not overlap. The gauge right edge stops at x 800 and the boba sits right of it.
SFX: slap + slurp-pop 18.0 · slap 18.9 · slap 19.6 · needle tick-sweep 20.6–21.1 · ding-pop 21.2 · **card flip whoosh** 21.95.

### s07 · 0:22.1–0:25.85 · beat: payoff (mandatory line, second time)
VO: "Deg-degan boleh… panik jangan. Tenang, cukup chat Temi."
World/stage: **navy disc world returns** (the s01 callback) on the back face of the flipped card. The **stat card returns** top-centre on the far parallax layer, identical to s02 (`Rp940 ribu / akun` / `Sumber: OJK · Juni 2026`, x 300–780, y 240–400, tilt 3°). Its size is constant through the scene and its value never changes.
Shot size & camera: a **layered depth wide**. It opens at z 0.96 with strong parallax (far layer: discs and card; mid: lines; near: Temi). Slow push to Temi z 0.96 → 1.08 from 24.2 to 25.6 (`power2.inOut`), with the card drifting less than the foreground.
Elements:
1) **Heartbeat discs**: on *Deg-degan* (~22.2) the purple disc thumps twice (the s01 pulse). Afterwards the thump interval stretches 0.45 → 0.8 s → stops. The heartbeat slows to calm.
2) **"Deg-degan boleh."** (Big Shoulders 800, 110 px, white sentence case, y 470–590) slaps in from the left at ~22.3.
3) **"PANIK JANGAN."** (Big Shoulders 900, 130 px, uppercase, the single uppercase beat; white on a purple sticker slab, y 620–770) slams in **on *panik jangan*** (~23.3) with a **record-stutter** (3-frame position jitter ×3, synced to the SFX).
4) **Disc ripple field change**: at ~23.95 the discs expand outward as rings. Each new ring is mint, so mint floods out from the centre and pushes the navy out of frame (0.5 s). The visible trigger is the heartbeat becoming a ripple. The stat card stays on its layer and now sits on mint, still readable (navy card).
5) **Temi** pops up from below at front centre (body y 800–1200) **on *Tenang*** (~24.3), **waving** with the left hand (±20°, 3 cycles). The two lines exit fast (up, .35 s). The **same speech-bubble sticker as s03** slaps above Temi with `Tenang, cukup chat Temi` (120 px, "Temi" purple, y 420–700) at ~24.5.
On-screen text: the two short lines (level 1, deliberate two-sentence punctuation) plus the stat card (object). These are then replaced by the bubble plus the card.
Living number / instrument: the same stat card. It is unchanged and never shrinks or ticks down. The visual pairing is "card + calm", never "card going away".
Transition out: **alternating colour fields with a locked logo** (the s08 chapter snap). At 25.85 the first teal field snaps over everything, and the sigap.ai logo appears locked at centre.
Assets: bg-discs-tense · stat-card · speech-bubble-sticker · temi layers · sigap-s-symbol
Layout notes: the stat card at y 240–400 and the lines at y 470–770 don't touch. The bubble at y 420–700 overlaps the card's lower edge by 0 px: keep ≥ 20 px of gap and nudge the card up to y 236 if needed. Temi stays ≤ y 1200.
SFX: heartbeat thump ×2 22.2 / 22.65, then a soft single at 23.1 · slap 22.3 · **record stutter** 23.35 · whoosh-ripple 23.95 · slap 24.5.

### s08 · 0:25.85–0:30.0 · beat: CTA (VO ends ~28.3, music-only tail to 30.0)
VO: "Coba gratis di sigap dot a i." (caption override: **"Coba gratis di sigap.ai"**)
World/stage: **colour fields snap per beat**: teal #5DE9DE (25.85) → blue #1B64D0 (26.05) → purple #8E3CE8 (26.25) → a final **white field with mint radial** (26.45), with the S symbol at 12 % rotating behind. The fields follow the logo gradient.
Shot size & camera: **locked frontal brand centre**. The camera stays still and the world moves (fields, S rotation). After 27.0 there is a very slow push z 1.0 → 1.04 to 30.0.
Elements:
1) **sigap.ai logo** (official `input/brand/logo.png`, full lockup S + wordmark, 920 px wide ≈ 260 px tall, centre y 560–820). During the field snaps it shows as a **white silhouette** (CSS `brightness(0) invert(1)` of the real PNG), which is the "inverting" logo. On the final white field it shows in its **real gradient colours** (26.45). **The logo lockup is the URL**, because the wordmark literally reads "sigap.ai".
2) **"Coba gratis di"** (Big Shoulders 800, 110 px, navy, "gratis" purple, y 380–500) slaps in **on *Coba gratis*** (~26.0). It is white during the coloured fields and navy from 26.45.
3) **Logo emphasis**: on *sigap* (~26.8) the wordmark does a sticker-slap scale pop (1 → 1.08 → 1). **On *a i*** (~27.6) the ".ai" part gets a purple underline swipe drawn under it (a 10 px navy-outlined bar, y 830–846). The **final hit** lands at ~28.3 with a 1.06 pulse of the whole lockup.
4) **Temi idle** (body + hands, scale .7, x 640–1000, y 880–1200), with the right hand doing a slow wave every 1.6 s and an idle bob. Temi peeks from the bottom-right, overlapping the end of the underline area but not the logo.
5) The **rotating S symbol** in the background (12 %, 1500 px), with 3 sticker confetti shards (S-shape fragments from the logo symbol) settling at 28.3. The end card holds fully built from 28.4 to 30.0 (music tail).
On-screen text: "Coba gratis di" (level 1) plus the logo lockup (an official brand object that reads as the URL). There is no separate URL text, to avoid printing "sigap.ai" twice.
Transition out: none (end). The hold ends on a built frame, so the loop restarts cleanly to s01 frame 0.
Assets: sigap-logo (official) · sigap-s-symbol · temi layers · grain
Layout notes: all text and logo sit within y 380–846. The caption "COBA GRATIS DI SIGAP.AI" lands at y ~1306 under Temi's tail. Temi ≤ y 1200.
SFX: snap ticks 25.85 / 26.05 / 26.25 (soft) · slap 26.0 · pop 26.8 · **final hit** 28.3 (layered with the music's hit).

---

## SFX cue sheet (draft `sfx.json`; re-time to vo.timing.json)
| at (s) | sfx id | volume | note |
|---|---|---|---|
| 0.55, 0.75, 0.95 | sfx-odometer-tick | .45 | one per digit lock |
| 1.00, 2.90, 2.98 | sfx-heartbeat-thump | .55 | 2.90/2.98 = double "deg-deg" |
| 1.05 | sfx-sticker-slap | .35 | Rp sticker |
| 3.20 | sfx-whoosh-small | .35 | card flies to corner |
| 3.90, 5.00, 5.12, 5.24, 5.36, 5.48 | sfx-sticker-slap | .25 | avatars (pitch-varied by asset step) |
| 6.50 | sfx-turn-pop | .50 | under the music's pop |
| 7.10 | sfx-typing-ticks | .30 | typing dots |
| 7.70 | sfx-sticker-slap | .35 | mandatory line bubble |
| 8.95 | sfx-typing-ticks | .30 | user bubble |
| 9.70 | sfx-voicenote-blip | .35 | |
| 10.60, 12.00 | sfx-sticker-slap | .35 | reply, chip |
| 11.30, 21.20 | sfx-check-pop | .40 | log entry, gauge label |
| 12.50, 13.10 | sfx-sticker-slap | .25 | glyph pops |
| 14.35 | sfx-whoosh-lens | .50 | sticker to lens |
| 14.70, 18.00, 18.90, 19.60 | sfx-sticker-slap | .35 | bubbles/boba |
| 15.60 | sfx-coin-scurry | .40 | |
| 16.95 | sfx-crash-bump | .45 | bar hits edge |
| 17.85 | sfx-whoosh-parade | .45 | |
| 20.60 | sfx-needle-sweep | .35 | |
| 21.95 | sfx-card-flip | .45 | |
| 22.20, 22.65, 23.10 | sfx-heartbeat-thump | .55 / .45 / .30 | slowing |
| 23.35 | sfx-record-stutter | .55 | "panik jangan" |
| 23.95 | sfx-whoosh-small | .35 | ripple |
| 24.50, 26.00 | sfx-sticker-slap | .35 | |
| 25.85, 26.05, 26.25 | sfx-field-snap | .30 | |
| 28.30 | sfx-final-hit | .60 | layered with the music's hit |

## Viewpoint sequence
s01 ECU poster numerals (push) → s02 wide pull-back sticker wall → s03 low-angle rise / tilt-up → s04 inside-the-chat close-up tracking → s05 side-on bar race (dolly) → s06 dial/gauge front (look down) → s07 layered depth wide (parallax push) → s08 locked frontal brand field.

## Checks
- **No 3 consecutive scenes with the same viewpoint: PASS.** All 8 viewpoints differ (list above).
- **No section-fade slideshow: PASS.** The transitions are object-carry (card), S-logo mask, Temi-carried cut, sticker-to-lens, parade push, card flip and field snaps. There are no opacity-toggled sections, and fades are used only for exits of individual elements with blur.
- **Larangan struktural 1–8:** (1) one world plus rig, no section toggling. (2) Visual threads: the stat card (s01→s03, s07), Temi (s03→s08, ≈78 % of runtime), the S symbol throughout, and the disc world (s01/s02/s07). (3) ≤ 2 text levels per scene; chat UI is the mockup exception, and the card/chip are objects. (4) Background motion comes from the rotating S symbol plus field snaps plus disc thumps, not Ken Burns. (5) The transitions vary and 3 have depth (lens, flip, mask). (6) The builder starts from `starter-opener.html` architecture (promo, Pamer sistem brand), re-skinned. (7) There is no miniature; the min zoom is 0.92 with oversized planes. (8) Template skeleton: no zoom-text-exit-left, no three feature tiles and no typed input box (bubbles slap whole). The canonical components are logo + CTA centre only (1 ≤ 2). The features play as one continuous chat demo, not tiles.
- **Every named entity is shown: PASS.** paylater/OJK: the source label (text only, no OJK logo, per research). "kamu": the avatar sticker. Temi: the mascot from s03 (named in s03, s05, s07). voice note: the VN bubble. WhatsApp and Telegram: official glyphs in the chip, user-approved. download: the chip text. gajian: the gauge label. sigap.ai: the official logo lockup in s08.
- **Every fact on screen is in research.md: PASS.** Rp940 ribu / akun, OJK, paylater perbankan, Juni 2026 [5][6]. WhatsApp/Telegram, tanpa download, chat/voice note in everyday language, "ke mana uang paling banyak terpakai", "aman dipakai sampai gajian" (estimate) and "Coba gratis" all come from the verified sigap.ai landing page. `25rb` and the bar proportions are illustrative UI with no figures. No other market number appears.
- **Compliance: PASS.** The stat card value never changes, shrinks, gets crossed out, stamped, crumpled or torn; it only moves or rescales as a whole object, always with its source line. Max one market number. The source label is visible every time the number is visible (s01 full label 34 px; card label 30 px). No WA UI copy. No "pasti hemat / bebas utang / lunas".
- **Text sizes: PASS (by spec).** Poster ≥ 100 px, bubbles 44–56 px, labels 34–72 px, source 30–34 px. Everything sits in the content zone y 230–1200. The caption band y 1210–1400 has no on-screen text. Text pockets: white on navy/blue/purple (luminance ≤ 25 %), navy on mint/white (≥ 80 %). The S and disc layers sit at ≤ 16 % opacity under the text.
- **The hook's first 1.5 s is motion: PASS.** Frame 0 shows the spinning odometer reels plus the camera push. The digits lock at 0.55–0.95 s and the heartbeat thump lands at 1.0 s. No title card.

## Open items for the producer
1. **Caption contrast on navy:** the project captions are navy #102A56 with a white stroke. In s01, s02 and the start of s07 the caption band sits on navy, so it will read as an outline only. Options: (a) accept it; (b) per-scene caption colour (white text with navy stroke for 0–6.5 s and 22.1–24.0 s), if the Remotion comp supports it; (c) keep a lighter disc ring behind the band in navy scenes. Recommendation: (b).
2. `project.json.captions` lacks `sizeScale: 1.2` from the style brief. Add it at assembly.
3. **The s08 logo lockup is the URL** (the wordmark reads "sigap.ai"), so there is no duplicate URL text. If the user wants an additional typed "sigap.ai" URL, it needs its own line and the logo would shrink.
4. **SFX source:** ElevenLabs Sound Effects (same account as VO/music) vs. a royalty-free library. Licences go into licenses.json either way.
5. The source line on the small stat card is shortened to `Sumber: OJK · Juni 2026` (as in the approved preview). The full `· paylater perbankan` label appears in s01.
