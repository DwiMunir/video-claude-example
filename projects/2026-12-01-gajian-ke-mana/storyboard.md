# Storyboard: Gajian ke Mana (9:16 · 1080×1920 · 30 fps · 30.0 s)

Style C **"Dunia Chat"**: one continuous sky world full of glossy, inflatable chat bubbles. Its motion signature is the bubble-pop delivery, where each new object arrives inside a bubble that bursts (film ring + droplets). The basis is the approved brief storyboard (input/raw.md S01–S06). Timing is anchored to the real VO words in `assets/vo/vo.timing.json` (Temi V2, 24.96 s). The brief's 4-second grid does not apply.

## Global rules for the builder

**World and visual thread.** A single `#world` sky (#9ED2FF → #F2F9FF mesh gradient, 3 blurred blobs, specular haze, ≥3 layers). Half-transparent glossy bubbles drift ±60–120 px for the whole 30 s; they are the background motion (§7c #3). The bubbles never leave. They tint per scene and, at 15.2 s, line up into the real chat thread. The scene does not change by fading sections. It changes because the camera moves, an object crosses the lens, or a match cut happens. Hero presence: Bayu, Bu Sari or Temi is on screen for about 100 % of the runtime, and the phone carries through s01, s05 and s06.

**Palette.** Coral #E2521C / #FF8A57 leads (shout bubbles, Untung highlight). Brand blue #1B64D0 is for the Temi-side chat bubbles. Mint #D9FDD3 is used sparingly for user bubbles. Navy #102A56 is the text colour. Teal #6CEFE7 glow appears only from Temi's entrance (s04) onward. That before/after grade shift is the story.

**Type.** Display is Bagel Fat One inside coral shout bubbles. Companion text is Nunito 900. UI is Inter. Sentence case everywhere except **GAJIANNN!** No automatic full stops.
Minimum sizes on the 1080 frame: shout headline ≥ 96 px, UI body ≥ 44 px, UI chip/label ≥ 36 px, nothing < 34 px. These sizes apply after camera scale.

**Safe zones (every shot).**
- Display text sits in y 230–1180.
- No text in the caption band y 1210–1400 while captions run (0.08–25.0 s).
- Nothing important below y 1536.
- Keep ≥ 80 px clear on the right (x ≤ 1000) for text and UI.
- Characters and props may cross the caption band.

**Temi.** Use only the official layers: `temi-body` + `temi-hand-l` + `temi-hand-r`, with `temi-cutout` as a fallback. Never redraw or recolour Temi, and never alter the face. Expression comes only from transforms: bounce, squash/stretch on the whole rig ≤ 6 %, hand wave or point.

**Rhythm.** Enter slowly and firmly (0.7–1.0 s, `power4.out`, overshoot/bounce on characters). Exit fast (0.35–0.5 s, `power2.in`). The camera always breathes. Bubble pops are synced to SFX.

## Scene timing map (anchored to words)

| shot | span | VO words (start s) | beat |
|---|---|---|---|
| s01 | 0.00–3.32 | Gajian! 0.08 · Akhirnya 1.20 · bisa 1.88 · hidup 2.16 · tenang! 2.56–3.20 | hook |
| s02 | 3.32–6.84 | Baru 3.44 · lima 3.68 · hari… 4.08 · kok 5.09 · saldo 5.20 · udah 5.52 · ikut 5.68 · menghilang? 5.88–6.68 | problem |
| s03 | 6.84–11.08 | Yang 7.01 · punya 7.12 · usaha? 7.36 · Omzet 8.44 · ada, 8.80 · tapi 9.52 · untungnya 9.84 · ke 10.20 · mana? 10.32–10.96 | relatable (UMKM) |
| s04 | 11.08–15.20 | Eits! 11.20 · Duitnya 11.92 · jangan 12.48 · cuma 12.72 · lewat. 12.96 · Catat 13.90 · dulu 14.08 · dong! 14.48–15.08 | solution / Temi |
| s05 | 15.20–20.14 | Tinggal 15.31 · chat, 15.60 · kirim 16.16 · suara, 16.40 · atau 17.04 · foto 17.36 · nota. 17.80 · Temi 18.31 · bantu 18.72 · catat 19.12 · semuanya! 19.44–20.04 | product demo |
| s06 | 20.14–30.00 | Biar 20.24 · uangmu 20.56 · nggak 21.00 · misterius 21.20 · lagi. 21.68 · Temi, 22.47 · teman 23.12 · kelola 23.44 · keuanganmu! 23.92–24.96 · then end-card hold to 30.0 | payoff & brand |

Viewpoint per shot: s01 frontal ECU → wide (slightly low) · s02 high-angle orbit · s03 eye-level 3/4 medium push-in · s04 low-angle hero dolly-in · s05 screen-plane UI close-up with yaw parallax · s06 frontal pull-back wide, centred.

---

### s01 · 0:00.00–0:03.32 · beat: hook "GAJIAN!"
VO: "Gajian! Akhirnya bisa hidup tenang!"

**World/stage:** This shot opens the world: a bright sky with glossy bubbles drifting. The phone is the first subject.

**Shot size and camera:**
1. Frame 1 is already mid-move. A fast zoom-in (scale 1.6 → 2.6, 0.00–0.45, `expo.out`) onto the phone screen, with slight motion blur on the bubbles.
2. At 0.60 the camera snaps back to a wide (2.6 → 1.0, 0.60–1.15, `power4.out`) to reveal Bayu mid-jump.
3. 1.15–2.90: Bayu is held at the apex with the camera breathing (1.00 → 1.04) and a slight low angle (horizon at y≈1500).
4. 2.90–3.32: a whip-tilt up following Bayu's jump. The sky is continuous, so no edge is ever shown.

**Elements (entering per phrase):**
1. Phone (prop-phone, screen blank and composited in code), large in the centre. The **m-Banking notification bubble** pops onto the screen at "Gajian!" 0.08: "Gaji sudah masuk" / "m-Banking · baru saja" / **+Rp4.750.000** (living number rolls 0 → 4.750.000 over 0.08–0.50).
2. At 0.55 the notification bubble balloons out of the screen toward the lens and **POPS** (film ring + droplets). This is the bubble pop in frame 1 of the fingerprint.
3. The pop releases the **money-burst** (prop-money-burst + single coins and banknotes), which flies outward with spin, and the coral shout bubble **"GAJIANNN!"** inflates elastically (0.62–1.00, y 480–700).
4. **Bayu, jump-joy** (youth-jump, phone raised, fist up) is revealed by the pull-back at "Akhirnya" 1.20. He has squash on the take-off frame and stretch going up.
5. Coin pops on "bisa" 1.88 and "hidup" 2.16: two gold coins burst from small bubbles beside Bayu. On "tenang!" 2.56, Bayu floats at the apex while the money orbits him slowly. It is a moment of false calm, which sets up the joke.

**On-screen text:** "GAJIANNN!" (Bagel Fat One 150 px, white on coral, y 480–700). The notification text is UI and counts as an object.

**Living number:** the notification amount +Rp4.750.000. The same number reappears as the saldo in s02.

**Transition out (3.20–3.32): bubble across the lens with thickness.** As the camera whip-tilts up after Bayu, a large glossy bubble (refraction rim, thickness) sweeps across the lens bottom→top. s02 is revealed behind it. Why: the money "floats away" in a bubble, which leads into the vanishing money.

**Assets:** prop-phone, prop-money-burst (exists, cutout), prop-coin, prop-banknote, youth-jump (regenerate at 1024×1536), code: notif-bubble, shout-bubble, bubble-pop FX, sky world.

**9:16 layout:**
- Notification on the phone screen: y 260–420 in the close-up.
- GAJIANNN!: y 480–700, x 140–940.
- Bayu: centre, y 640–1560. His legs may cross the caption band.

**SFX:** notif-ding 0.08 · cash-register 0.35 · bubble-pop (big) 0.55 · coin-pops 1.88 and 2.16 · whoosh-fast 3.05. Music: punchy groove hit on frame 1.

---

### s02 · 0:03.32–0:06.84 · beat: problem "Uang menghilang"
VO: "Baru lima hari… kok saldo udah ikut menghilang?"

**World/stage:** Same sky. The bubble from s01 carries over, and as s02 is revealed the grade dips slightly cooler and greyer (the music filter dips too). The money that orbited Bayu is now visibly fewer notes.

**Shot size and camera:**
1. 3.32–4.55: MCU on a calendar (frontal).
2. 4.55–5.10: crane down into a **high-angle 3/4 orbit** around Bayu and his wallet. The orbit is simulated by parallax: bg bubbles move opposite the foreground and Bayu rotates −4° → +4° (rotationY illusion).
3. 6.30: a quick snap to MCU on Bayu's shocked face (scale 1.0 → 1.45, 0.25 s) for the comic stop.

**Elements:**
1. **Calendar** (prop-calendar, flip pages blank, with numbers in code) spins in 3D. Pages flip "1 → 2 → 3 → 4 → 5 → 6 Des" between "Baru" 3.44 and "hari" 4.30 (5 flips with ticks). The month label "Des" is coded.
2. **"5 hari kemudian…"** coral shout bubble inflates at "hari" 4.08 (y 760–920 under the calendar).
3. At 4.55 the camera cranes down to **Bayu, wallet-happy** (opening the wallet, expectant grin). The calendar and text exit up fast.
4. The **spending vortex**: each item arrives in a bubble that pops and then yanks a banknote out of the wallet into a swirling spiral above him.
   - Iced coffee at "kok" 5.09
   - Food box at "saldo" 5.20
   - Online parcel at "udah" 5.52
   - Shopping bag at "ikut" 5.68
   - Delivery receipt at 5.80
5. The **saldo bubble** (m-Banking, y 260–440) pops at "saldo" 5.20: "Saldo **Rp4.750.000**" rolls down to **Rp83.500** over 5.20–6.30. At "menghilang?" 5.88 the vortex sucks every note in, collapses to a point and pops (poof). The pose swaps to **Bayu, wallet-shock** (squash on the swap). The empty wallet hangs open with a dust puff.

**On-screen text:** "5 hari kemudian…" (Bagel 96 px). The saldo bubble is UI and counts as an object.

**Living number:** saldo counter 4.750.000 → 83.500.

**Transition out (6.68–6.84): match cut through a bubble-shaped mask.**
1. The camera pushes into the empty wallet's open mouth, centred at y≈1050.
2. A bubble-shaped iris opens from that exact spot onto the **cash drawer sliding open**, at the same screen position and scale.
3. Wallet → drawer: different owner, same emptiness question.

**Assets:** prop-calendar, prop-wallet-open-empty (for the push-in), youth-wallet-happy, youth-wallet-shock, prop-iced-coffee, prop-food-box, prop-parcel, prop-shopping-bag, prop-delivery-receipt, prop-banknote ×n, code: saldo bubble, shout bubble, vortex spiral, dust puff.

**9:16 layout:**
- Calendar: y 260–720.
- Text: y 760–920.
- Saldo bubble: y 260–440, x 110–970.
- Bayu: y 520–1650.
- Vortex ring: y 480–1180 (keep it out of the band).

**SFX:** calendar-flip 3.44–4.30 · bubble-pop ×5 (5.09–5.80) · suction-vortex 5.88 · cash-poof 6.30 · record-scratch 6.32. Music: filter dip, then a stop at 6.32.

---

### s03 · 0:06.84–0:11.08 · beat: relatable "UMKM juga kena"
VO: "Yang punya usaha? Omzet ada, tapi untungnya ke mana?"

**World/stage:** The drawer from the match cut. The warung counter now floats in the same sky world, and Bu Sari stands behind it on a low stack of receipt bubbles. The grade warms (warung bulb light) but stays slightly hazy.

**Shot size and camera:**
- Eye-level 3/4 medium shot from front-left, a new angle after s02's high orbit.
- Slow push-in 1.00 → 1.30 (7.0–10.6), ending on an MCU on Bu Sari's face at "mana?".

**Elements:**
1. **Cash drawer** (prop-cash-drawer) slides open toward the lens at "Yang" 7.01 (ka-ching). The camera lifts slightly to reveal **Bu Sari counting money** (owner-counting) behind the **warung counter** (set piece) by "usaha?" 7.36.
2. At "Omzet" 8.44 the coral shout bubble "Omzet" inflates (y 250–400). A number chip **Pemasukan** bubble pops (left, y 520) with digits spinning up.
3. At "ada," 8.80 the **calculator** taps (keys flash, 3 beeps). A **notebook** flips open on the counter.
4. At "tapi" 9.52 **receipts flood the counter** (prop-receipt-pile; strips flutter in from bubbles). Chips **Modal** and **Pengeluaran** pop and all three chips start to **orbit her head** with slot-machine digits.
5. At "untungnya" 9.84 the shout bubble extends to **"Omzet ≠ untung"**, with the "≠" slamming in. An **Untung** chip appears showing "Rp ???" flickering, with an error beep at 10.20. At "mana?" 10.32 the pose swaps to **Bu Sari, confused head-scratch** (owner-confused, regenerated hi-res), with a comedic "boing" and her head tilt overshooting.

**On-screen text:** "Omzet ≠ untung" (Bagel 104 px). The chips are labels inside objects (Inter 600 38 px).

**Living number:** the orbiting chips Pemasukan / Modal / Pengeluaran (slot digits) and Untung "???". These are the product's own four categories from sigap.ai ("hitung modal, pengeluaran, pemasukan, dan untung").

**Transition out (10.96–11.08): freeze → giant white bubble inflates and fills the frame (object wipe).**
1. At 10.96 everything **freezes**: chips stop mid-orbit and receipts stop mid-air.
2. Saturation drops 40 % and a **teal light sweep** crosses the frame.
3. A white glossy bubble inflates from the open drawer toward the lens until it fills the frame.

**Assets:** prop-cash-drawer, set-warung-counter, prop-calculator, prop-notebook, prop-receipt-pile, owner-counting, owner-confused, code: number chips + orbit, shout bubble with ≠ slam, freeze grade, teal sweep, portal bubble.

**9:16 layout:**
- Text: y 250–400.
- Chips orbit: y 460–1000, x 100–980.
- Bu Sari: y 420–1350.
- Counter top: y≈1120, with the front face running down to 1920 (image only).
- Drawer: y 1100–1450 (object only).

**SFX:** cash-register 7.01 · bubble-pop 8.44 · calculator-keys 8.80 · bubble-pop ×3 9.52 · error-beep 10.20 · comedic-confused 10.32 · freeze-magic 10.96. Music: riser and snare build from 8.4.

---

### s04 · 0:11.08–0:15.20 · beat: solution "Temi datang"
VO (Temi): "Eits! Duitnya jangan cuma lewat. Catat dulu dong!"

**World/stage:** We are inside the white bubble. It **pops** at "Eits!" 11.20, revealing the same frozen warung world, now seen **from below**, washed in teal light.
- Bu Sari (owner-confused, frozen) and Bayu (youth-wallet-shock, frozen) stand far left and far right in the background, desaturated and blurred. Both worlds meet here.
- Floating receipts and the three chips hang frozen in the air.

**Shot size and camera:**
- **Low-angle hero.** The horizon sits low (y≈1500), the counter edge is a dark foreground band at the bottom, and the camera looks up at Temi.
- Slow **dolly-in** 1.00 → 1.18 (11.3–14.9).

**Elements:**
1. **Temi bounces out** of the popping bubble (11.20–11.70). Stretch on the way up, squash on landing at 11.55, overshoot bounce. A **sparkle burst** goes off. **Music drop** lands here.
2. At "Duitnya" 11.92 Temi **waves** (hand-r rotate ±25°, 3 cycles to 12.60). **"Kenalan sama Temi!"** inflates as a coral shout bubble (11.75, y 260–420).
3. At "jangan cuma lewat" 12.48–13.64 a lone **banknote** (callback to the s02 vortex) unfreezes and tries to zip past left → right. Temi's hand-l flicks out at "lewat" 12.96 and stops it mid-air. The note flips over and turns into a tidy receipt card with a blue ✓.
4. At "Catat dulu" 13.90–14.40 the frozen **receipts from s03** unfreeze and fly in one by one. Each lands on a neat **stack** to Temi's right, with a ✓ tick per receipt (5 receipts in 0.5 s). The orbit chips snap into a tidy column.
5. At "dong!" 14.48 Temi does a happy hop and **flicks a blue chat bubble toward the lens** (14.80). That bubble carries the transition.

**On-screen text:** "Kenalan sama Temi!" (Bagel 96 px, y 260–420).

**Transition out (14.90–15.20): push-through into the bubble = the chat screen.** The camera flies into the blue bubble Temi threw (scale 1 → 6, `power3.in`). Its glossy surface fills the frame and resolves into the chat UI. This is the video's single push-through and it is motivated.

**Assets:** temi-body, temi-hand-l, temi-hand-r (official), owner-confused and youth-wallet-shock (reused, desaturated), prop-banknote, prop-receipt-pile / prop-nota singles, code: portal bubble pop, sparkle burst, teal grade, ✓ ticks, shout bubble.

**9:16 layout:**
- Text: y 260–420.
- Temi: centre, x 300–780, y 520–1180 (about 660 px tall; the body stays above the band).
- Receipt stack: x 760–980, y 880–1160.
- Background characters: y 700–1400, small and blurred.

**SFX:** sparkle-hit 11.20 · entrance-thump 11.55 · temi-chirp 11.95 (optional, very soft) · paper-tidy 13.90–14.40 · whoosh-into 14.90. Music: **drop at 11.20** with the sparkle hit.

---

### s05 · 0:15.20–0:20.14 · beat: product demo
VO: "Tinggal chat, kirim suara, atau foto nota. Temi bantu catat semuanya!"

**World/stage:** We are inside the chat. The phone (code device frame, silver to match prop-phone) fills the frame. **The glossy world bubbles line up behind the phone and recede**: blur 14 px, opacity 0.45, parallax at 0.3× camera speed. This is the special moment, and it puts UI legibility first. The first user bubble literally *is* one of the glossy world bubbles flattening into a flat UI bubble as it lands (material morph, 0.3 s).

The chat UI is brand-styled. It is not a WhatsApp copy.
- Header: Temi avatar (from temi-cutout) + "Temi" + "teman kelola keuangan".
- User bubbles: mint #D9FDD3.
- Temi bubbles: blue #1B64D0 with white text.
- Inter font.
- The composer bar is icon-only, so no text falls in the caption band.

**Shot size and camera:**
1. **Screen-plane close-up**, phone scale 1.30, yaw −6° → −2° drift (parallax).
2. **UI tracking**: the camera follows each new bubble down the thread (0.6–0.8 s ease-in-out per move). The thread auto-scrolls so the newest exchange sits in y 640–1180.
3. At "Temi" 18.31 it **pulls back** to phone scale 0.93, frontal and centred, and Temi enters.

**Elements (each demo stays on screen ≥ 1.2 s before the next starts):**
1. **Chat**:
   - "Tinggal" 15.31: the composer shows typing dots.
   - "chat," 15.60: user bubble **"Makan siang 35 ribu"** (send swoosh).
   - 15.85: Temi typing dots.
   - 16.10: Temi bubble **"Siap, sudah tercatat ✓"** with a data chip **Pengeluaran · Makan siang · Rp35.000**.
2. **Voice note**:
   - "kirim suara" 16.16: user voice-note bubble (play icon + live **waveform** animating + "0:04") pops at 16.30.
   - 16.95: Temi **"Voice Note diterima"**.
   - 17.20: chip **Pemasukan · Penjualan hari ini · Rp1.500.000** (rolls up).
3. **Receipt photo**:
   - "foto" 17.36: a real **nota** (prop-nota, the warung's shopping receipt and a callback to s03) slides in large in the lower-left foreground. Viewfinder brackets snap around it.
   - 17.55: **shutter flash**. The nota shrinks into a **photo bubble** in the thread (17.70).
   - "nota." 17.80: Temi **processing** shimmer runs across the thumbnail (scan line).
   - 18.05: **"Nota terbaca, aku catat ya"** + chip **Modal · Belanja bahan · Rp218.000**.
4. **Temi** (official layers) pops up from the bottom-left corner at "Temi" 18.31 (bounce). It stays below the thread (x 40–360, y 1180–1560) and **points** up-right with hand-r at the chips.
5. **"bantu catat semuanya"**: the thread compacts so the **three data chips** stack visibly (y 520–1120). Each chip lights with a teal ✓ glow, one per word: "bantu" 18.72, "catat" 19.12, "semuanya" 19.44. Success chime at 19.50.

**On-screen text:** none outside the UI. The UI is read as a picture, and the captions carry the VO. UI sizes after camera scale: bubble body ≥ 44 px, chips ≥ 38 px, header ≥ 36 px.

**Accuracy:** every UI behaviour shown is in the verified list:
- Chat in plain language → "Siap, sudah tercatat"
- Voice note → "Voice Note diterima"
- Receipt photo read automatically → "terbaca, aku catat ya"

No invented menus, budgets or dashboards.

**Transition out (20.00–20.30): the thread compresses into the phone and the phone turns in 3D.** The bubbles fold down into the screen (stagger 0.04). The phone yaws 0 → 180 → 360° over 0.55 s, eased, with no blur flash. The glossy blue phone back passes the camera mid-turn. The phone lands frontal with a fresh screen for the recap. Motivation: "flipping the page" from logging to results.

**Assets:** code: device frame, chat UI, typing dots, voice-note bubble + waveform, viewfinder + shutter flash, photo bubble, data chips + ✓; prop-nota (Flux, cutout); temi-body / hand layers; temi-cutout (avatar crop).

**9:16 layout:**
- Phone screen: x 120–960 at scale 0.93; header y 230–330; thread y 340–1180.
- The composer sits under the caption band (icon only).
- Temi: x 40–360, y 1180–1560 (character only).
- The nota foreground slides in at x 60–520, y 700–1180 and must not cover the newest bubble.

**SFX:** chat-send 15.60 · typing 15.85 · chat-send 16.10 · voice-blip 16.30 · chat-send 16.95 · camera-shutter 17.55 · processing 17.80 · chat-send 18.05 · bubble-pop 18.31 · success-chime 19.50 · swoosh-spin 20.05. Music: steady bright groove, ducked.

---

### s06 · 0:20.14–0:30.00 · beat: payoff and brand reveal
VO: "Biar uangmu nggak misterius lagi. Temi, teman kelola keuanganmu!" (ends 24.96), then the end-card hold to 30.0.

**World/stage:** The same phone, now frontal and centred. The sky grade is at its brightest and cleanest, with teal glow, matching the "tenang" promised in s01. The glossy bubbles drift back in (unblurred) for the finale.

**Shot size and camera:**
1. 20.14–22.40: medium close-up on the phone (scale 1.10, frontal), gently breathing.
2. At "Temi," 22.47: **pull-back to a wide, centred** composition (1.10 → 0.62 over 0.9 s, `power4.out`).
3. 25.0–30.0: a locked, centred end card with a slow breathe (1.00 → 1.02) and idle bobbing.

**Elements:**
1. **Recap card** arrives as the next Temi bubble at "uangmu" 20.56: **"Rekap hari ini"**. Rows type in on the words:
   - Pemasukan **Rp1.500.000** at 20.60
   - Modal **Rp218.000** at 20.80
   - Pengeluaran **Rp35.000** at 21.00
   - At "misterius" 21.20: **Untung Rp1.247.000** rolls up from "???" to the number, with a coral highlight. This pays off "Omzet ≠ untung".
   - A mini 3-bar chart draws on between 21.20 and 21.70.
2. At "lagi." 21.68: PDF bubble **"Laporan-Desember.pdf"** pops (PDF icon + "PDF").
3. At "Temi," 22.47:
   - All the world bubbles **collapse inward into the phone** (stagger 0.05, 0.6 s).
   - The phone shrinks into a single glossy bubble that **pops into the logo lockup** at "teman" 23.12.
   - **Temi** bounces up into the centre above it (y 470–900).
   - **Bayu, calm smile** slides in from the left and **Bu Sari, calm smile** from the right (22.6–23.2, staggered, soft overshoot).
4. **Logo lockup**: "Temi" wordmark (Bagel 120 px) + "Teman Kelola Keuangan" (Nunito 800 44 px) + "by" + official **sigap-logo**. It builds between "kelola" 23.44 and "keuanganmu" 23.92, and Temi **points to the logo** with hand-l at 23.92. Brand sonic pop.
5. End card, 25.00–30.00, after the captions end:
   - **"Uang lebih terpantau."** pops at 25.00 and **"Hidup lebih tenang."** at 25.50 (y 250–470, 2 lines). These are two deliberate short sentences, so they keep their full stops.
   - At 25.90 the CTA pill **"Mulai sekarang di sigap.ai"** lands with a soft impact (y 1420–1520).
   - Temi waves once at 27.5. Everything holds to 30.0, with the music's final hit at about 29.5.

**On-screen text:** during 20.1–22.4 the recap and PDF are UI, so no headline appears. During 22.5–25.0 only the logo lockup shows (a brand object) and the captions run. During 25.0–30.0 there are 2 text levels: the headline and the CTA. The lockup is the logo.

**Accuracy:** the recap categories come from sigap.ai ("Otomatis Dicatat — modal, pengeluaran, pemasukan, untung"), and the report arrives in chat ("Laporan lengkap dikirim kembali ke WhatsApp/Telegram"). There is no app dashboard. The amounts are the sum of the s05 thread: 1.500.000 − 218.000 − 35.000 = 1.247.000.

**Transition out:** none. The video ends on the held end card, which has no fade to black (clean cut at 30.0).

**Assets:** code: recap card + bar chart, PDF bubble, Temi wordmark lockup, CTA pill, headline; sigap-logo (official); temi layers; youth-calm-smile; owner-calm-smile.

**9:16 layout (end card):**
- Headline: y 250–470.
- Temi: x 340–740, y 480–900.
- Lockup: y 920–1180.
- Bayu: x 0–360, y 760–1700 (cropped at the bottom).
- Bu Sari: x 700–1000, y 780–1700.
- CTA pill: x 190–890, y 1420–1520. This is allowed because the captions have ended. It stays above 1536.

**SFX:** chat-send 20.56 · success-chime (soft, UI) 21.20 · chat-send 21.68 · whoosh-collapse 22.47 · brand-pop 23.92 · soft-impact 25.90. Music: resolve to the tonic with a 3-note logo motif at about 23.9 and a clean final hit at about 29.5.

---

## Transition inventory (no two alike)
| cut | type | carrier |
|---|---|---|
| s01→s02 | whip-tilt + glossy bubble across the lens (with thickness) | bubble carrying the money away |
| s02→s03 | match cut through a bubble-shaped iris | wallet mouth → cash drawer |
| s03→s04 | freeze + teal sweep + white bubble inflating to full frame, then popping | portal bubble |
| s04→s05 | push-through (the only one) | blue chat bubble thrown by Temi |
| s05→s06 | thread folds into the phone + eased 3D yaw | the phone |
| s06 internal | world bubbles collapse into the phone → pop into the logo | the phone/bubble |

## Music cue map (Eleven Music, 120 bpm bubbly electro-pop funk)
0.0 hook hit · 0–3.3 punchy groove · 3.4–6.3 filter dip · 6.32 stop/scratch window · 6.8–11.0 riser + snare build · **11.2 drop + sparkle** · 11.2–20.1 bright groove (ducked under VO) · 20.1–24.9 lift · 23.9 three-note logo motif · 25–30 resolved tag, final hit about 29.5, no fade-out.

## Checks
- **Viewpoint:** frontal ECU/wide (s01) → high-angle orbit (s02) → eye-level 3/4 (s03) → low-angle hero (s04) → screen-plane UI (s05) → frontal wide (s06). No 3 consecutive shots share a viewpoint. s05 and s06 are both frontal but differ in shot size and plane. **PASS.**
- **No section-fade slideshow:** one continuous sky/bubble world, and every change is carried by the camera or an object (table above). Six different transitions; one push-through. **PASS.**
- **3–5 elements per scene, entering per phrase:** s01 5 · s02 5 · s03 5 · s04 5 · s05 5 · s06 5, all tied to VO words. **PASS.**
- **≤ 2 text levels per shot:** each shot has one shout headline plus UI/labels treated as objects. The s06 end card has headline + CTA, with the lockup as the logo. **PASS.**
- **Every named entity is shown:**
  - gajian (salary notification)
  - saldo (saldo counter)
  - lima hari (calendar)
  - usaha (warung, Bu Sari)
  - omzet / untung (chips)
  - duit (banknote)
  - chat / suara / foto nota (three demos)
  - Temi (official)
  - uang (recap)
  - "teman kelola keuangan" (lockup)
  - sigap.ai (logo + CTA)

  **PASS.**
- **Every product fact on screen is from research-prev.md** (the verified sigap.ai section): chat in plain language, voice note, automatic receipt-photo reading, categories modal/pengeluaran/pemasukan/untung, report sent back in chat. No dashboard, budgets or claims. The money amounts are illustrative demo data, not facts. See the open question below. **PASS** (with flag).
- **Text sizes:**
  - Headlines ≥ 96 px; UI body ≥ 44 px and chips ≥ 36 px after scale. At the s05 pull-back (scale 0.93) the builder must verify chips are still ≥ 36 px.
  - Text pockets: shout bubbles carry their own coral background, and UI sits on solid bubbles.
  - Nothing sits in y 1210–1400 while captions run, and nothing important sits below 1536.

  **PASS** (verify on the contact sheet).
- **Hook:** frame 1 is a zoom already in motion plus the notification bubble popping. There is no title card; "GAJIANNN!" arrives at 0.62 inside the burst. **PASS.**
- **Temi integrity:** official layers only, transforms only, no regeneration. **PASS.**
