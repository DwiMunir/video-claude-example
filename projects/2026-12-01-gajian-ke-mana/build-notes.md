# Build notes: Gajian ke Mana, 9:16 (1080×1920, 30 fps, 30.0 s)

- Scene: `scenes/9x16/index.html`. It is a single file with inline CSS and JS. It loads GSAP from cdnjs (served from `node_modules` during renders) and Google Fonts (Bagel Fat One, Nunito, Inter). It exposes `window.OPENER = {tl, DURATION:30, W:1080, H:1920, seek}`.
- Starter: `starter-opener.html` architecture, as specified in style-brief option C, concept #5. The WebGL layer was dropped because the style direction has no use for it. The rig is `#sky` → `#grade` → `#tealglow` → `#bgb` (drifting glossy bubbles) → `#world` (camera rig: `CAM {s,fx,fy,rot,sh}`) → `#hud` (shout bubbles, saldo card, CTA, transition occluders).
- Timing: `const VO` is embedded inline from `assets/vo/vo.timing.json` (all words, including the +2.0 s pause at 18.20). Beats use `wd('<word>')` or the sfx.json cue times. Audio is not embedded.
- Verification: `snaps/9x16/contact.png` (26 key seconds). Output: `out/visual-9x16.mp4`, 900 frames, 30.000 s, H.264, silent. The full render took about 136 s with 3 workers and produced no page errors.

## Cue map (visual hit ← VO word / sfx cue)
| t (s) | visual | anchor |
|---|---|---|
| 0.00 | frame 1 is already mid zoom-in on the phone lock screen (09.41, Senin 1 Desember) | music first hit |
| 0.08 | m-Banking notif pops; +Rp4.750.000 rolls up | "Gajian!" / notif-ding |
| 0.38–0.55 | notif balloons toward the lens and POPS (film ring + droplets) | bubble-pop 0.55 |
| 0.56–1.15 | money burst + orbiters, camera snaps back to wide, the phone shrinks into Bayu's hand, Bayu squash→stretch, GAJIANNN! inflates (0.62) | |
| 1.88 / 2.16 | coin bubbles pop beside Bayu | coin-pops |
| 2.92–3.22 | whip-tilt (set drops away) + thick glossy bubble crosses the lens bottom→top carrying banknotes; cut behind it at 3.22 | whoosh-fast 3.05 |
| 3.44–4.29 | calendar flips 1→6 Des (5 flips) | "Baru" / calendar-flip |
| 4.08 | "5 hari kemudian…" | "hari..." |
| 4.55 | crane down to Bayu (wallet happy), yaw/parallax orbit illusion | |
| 5.09/5.20/5.52/5.68/5.80 | coffee / food box / parcel / bag / delivery receipt each arrive in a bubble and pop; banknotes yanked into a vortex | 5× bubble-pop |
| 5.20–6.30 | saldo bubble Rp4.750.000 → Rp83.500 | "saldo" |
| 5.88–6.30 | vortex sucks everything in → poof | suction-vortex / cash-poof |
| 6.30–6.84 | pose swap to shock (squash), punch-in + shake, empty wallet thrust at the lens, dust + moth, push into the wallet mouth | record-scratch 6.32 (music stop) |
| 6.84–7.27 | bubble-shaped iris opens on the cash drawer at the same screen spot | |
| 7.01 | drawer slides open toward the lens, camera lifts to Bu Sari | "Yang" / cash-register |
| 8.44 | "Omzet" shout + Pemasukan chip pops | "Omzet" / bubble-pop |
| 8.80 | calculator taps (3 key flashes) + notebook flips open | "ada," / calculator-keys |
| 9.52 | Modal + Pengeluaran chips pop, chips orbit her head with slot digits, receipts flood in | "tapi" |
| 9.84 | "Omzet ≠ untung" (≠ slams), Untung "Rp ???" chip | "untungnya" |
| 10.22 | Untung chip error shake | error-beep (peak ≈10.23) |
| 10.32 | pose swap to confused + boing | "mana?" / comedic-confused |
| 10.96–11.19 | FREEZE (orbit/receipts stop, desaturate), teal sweep, white bubble inflates to full frame | freeze-magic swell |
| 11.20 | white bubble pops, Temi bounces out, sparkle burst, flash | "Eits!" / sparkle-hit / music DROP |
| 11.50–11.55 | Temi lands with squash | entrance-thump |
| 11.75 | "Kenalan sama Temi!" | |
| 11.92–12.69 | Temi waves (hand-r ±25°, 3 cycles) | "Duitnya" (chirp ≈11.97) |
| 12.48–12.96 | banknote zips in, Temi's hand-l flicks and stops it, then it flips into a tidy ✓ receipt (13.10–13.42) | "jangan … lewat." |
| 13.90–14.45 | frozen receipts fly onto a neat ✓ stack, chips snap into a column | "Catat" / paper-tidy |
| 14.48 / 14.82 | happy hop, flick of a blue chat bubble → push-through to 15.14 | "dong!" / whoosh-into 14.90 |
| 15.16–15.60 | blue fill resolves into the chat header; world bubbles blur 14 px / 45 % | |
| 15.31 / 15.60 | composer typing / user bubble "Makan siang 35 ribu" (glossy→flat morph) | "Tinggal" / "chat," |
| 15.85 / 16.10 | Temi typing / "Siap, sudah tercatat ✓" + Pengeluaran Rp35.000 | typing / chat-send |
| 16.16 / 16.30 | mic pulse / voice-note bubble, waveform plays | "kirim" / voice-blip |
| 16.95 / 17.20 | "Voice Note diterima ✓" / Pemasukan rolls to Rp1.500.000 | chat-send |
| 17.36–17.70 | nota slides in (right), viewfinder snaps, shutter flash 17.55, shrinks into the photo bubble 17.70 | "foto" / camera-shutter |
| 17.80 | scan shimmer | "nota." / processing |
| 18.05 | "Nota terbaca, aku catat ya ✓" + Modal Rp218.000 | chat-send |
| 18.25–20.35 | VO pause: camera leans onto the new entry (s 1.18, teal pulse), then eases out while the thread scrolls back for an overview | lightUnderPause |
| 20.31 | Temi pops in bottom-left, points up-right | "Temi" / bubble-pop |
| 20.42 | thread compacts → the 3 entries stack | |
| 20.72 / 21.12 / 21.44 | teal ✓ + glow per entry | "bantu" / "catat" / "semuanya!" |
| 21.50 | stack pulse | success-chime |
| 21.98–22.58 | entries fold into the screen, phone 3D turn 0→360° (glossy blue back at 22.30), fresh screen | swoosh-spin 22.05 |
| 22.56 | recap card "Rekap hari ini"; rows at 22.62 / 22.80 / 23.00 | "uangmu" / chat-send |
| 23.20 | Untung ??? → Rp1.247.000 (coral) + bars draw | "misterius" / success-chime |
| 23.68 | "Laporan-Desember.pdf" | "lagi." / chat-send |
| 24.47–25.07 | world bubbles collapse into the phone; the phone shrinks into one glossy bubble; pull-back | "Temi," / whoosh-collapse |
| 25.12 | bubble pops → Temi bounces up centre, sparkle; bubbles burst back out | "teman" |
| 25.20 / 25.35 | Bayu (calm) from the left, Bu Sari (calm) from the right | |
| 25.82 / 25.92 | lockup plate inflates / Temi points at it with hand-l | "keuanganmu!" / brand-pop |
| 25.95 / 26.20 / 26.45 | "Temi" wordmark / "Teman Kelola Keuangan" / "by sigap.ai" logo | music logo motif |
| 27.00 / 27.42 | "Uang lebih terpantau." / "Hidup lebih tenang." | final music hit 27.00 |
| 27.68–27.90 | CTA pill "Mulai sekarang di sigap.ai" drops and lands with squash | soft-impact 27.90 |
| 28.60–29.45 | Temi waves once; slow push 1.00→1.025, idle bobs to 30.0 | tail |

## Layout and safe zones
- During captions (0.08–26.96) no on-screen text sits in y 1210–1400. The phone composer (icons only) sits at y ≈1430–1540, and the chat thread viewport ends at y 1196.
- Display text stays within y 236–1030. The CTA is at y 1420–1524, and it only appears after 26.96. Characters and props do cross the caption band.
- UI text in the chat is 44 px body, 34–36 px labels and 44 px amounts at camera scale ≥1.0. s03 chips are 33/40 px in the world at camera scale 1.0–1.2.

## Deviations from the storyboard
- Shout sizes: "5 hari kemudian…" is 84 px and "Omzet ≠ untung" is 96 px. The end-card headlines are 70 px, split across two bubbles (coral + blue). Bagel Fat One is too wide for the storyboard's ≥96 px at 1080 width.
- s01: the camera zoom is 1.6→2.05 rather than 2.6, so the whole notification card stays in frame.
- s02: the empty-wallet push uses a foreground wallet prop thrust from Bayu's hands. A moth flies out of the wallet as an extra sight gag. The vortex sits around his head (y≈600), not y 480–1180.
- s03: the Untung chip sits left of her face rather than inside the orbit, so the face stays clear at the MCU. Push-in ends at s 1.2, not 1.3.
- s04: the receipt stack uses code-drawn tidy ✓ receipts. The sprites crossfade into them on landing.
- s05: the nota slides in on the right (user side), with the thread pre-scrolled so it never covers the newest reply. The 2 s VO pause is filled with a camera lean onto the Modal entry and a thread overview.
- s06: the pull-back is 1.06→1.0 plus the phone shrinking into a bubble, not a world scale of 0.62. The headline lands on the 27.00 final hit and the CTA lands at 27.90, both after the captions end.
- Every storyboard time after 18.2 s is shifted +2.0 s (applied everywhere). The logo lockup is aligned to the music motif at 25.95, 26.20 and 26.45.

## Larangan struktural and checklist
1. No `<section>` or `class="scene"`. There are six world sets, and each change happens behind an object or camera move: lens bubble, iris, white bubble, push-through, phone turn, and collapse into a bubble. **PASS**
2. A continuous sky/bubble world runs the whole video. A hero (Bayu, Bu Sari or Temi) is on screen almost the entire runtime, and the phone carries s01, s05 and s06. **PASS**
3. At most 2 text levels per shot (shout + UI/objects; end card headline + CTA, with the lockup as the logo). **PASS**
4. Background motion is drifting glossy bubbles, blob drift and a moving haze, never a Ken Burns-only move. **PASS**
5. Six different transitions, with exactly one push-through. **PASS**
6. The correct starter (opener architecture) was used, per the style brief. **PASS**
7. No miniature framing: camera scale is ≥1.0 everywhere. **PASS**
8. No template skeleton: no three feature tiles and no typed input box (the composer only shows dots). **PASS**
- Determinism: `grep -E "Math.random|Date.now|performance.now"` returns 0 hits. All ambient motion is a function of `t`, and calendar, slot digits, orbits and waveform are computed in `render(t)`. I fixed overlapping tweens on shared properties (CAM push 14.84, thread scroll chain, BGO) because they made the sequential render differ from a direct seek. A direct-seek vs sequential-seek check now matches visually (sub-pixel AA noise only).
- Temi: only the official `temi-body`, `temi-hand-l`, `temi-hand-r` and `temi-cutout` (avatar) assets are used, with transforms only (bounce, squash ≤ ~14 % on entrances, hand rotations). The sigap.ai logo is the official PNG.
- Sprite sheets: `prop-coin` is cropped into single coins and `prop-receipt-pile` into 5 receipts. The `set-warung-counter` bulb is cropped and hung from a code cord with sway.

## Check in QA
- 15.16–15.30: the frame is full brand blue for about 5 frames, which is the push-through surface before it resolves into the header.
- 3.17–3.27: the lens bubble covers the frame almost white for about 3 frames.
- 22.25–22.35: the phone is edge-on during the 3D turn.
- The slot digits in s03 change every 1/24 s on purpose (chaos), and they freeze at 10.96.
- Rendered captions (Nunito 900 around y 1262) will overlay the s05 chat wallpaper and the composer gap. That area is calm.

## QA fix pass (qa-review.md, 2026-12-01)
1. **PDF / caption band:** I moved the phone down and shortened the thread viewport. The phone (`#phoneMove`) now starts at y 190 instead of 110 and is 1406 tall. The viewport is 808 px and ends at world y 1190, and the composer moved up to local y 1216 (screen ≈1422–1538). s05 and s06 run at camera scale 1.0 (screen = world), so no chat content can reach the caption band. The recap chart bars went from 120 to 76 px. If `thread2` is too tall, it scrolls up at 23.30. The PDF bubble now arrives at **23.40** instead of 23.68 and stays readable until the 24.47 collapse (1.07 s). Its bottom edge is at y ≈1160.
2. The lock screen now reads **"Selasa, 1 Desember"**.
3. The frozen s04 "Pengeluaran ✓" chip moved from (640,1300) to (700,1040), so it sits above y 1190 during "lewat.".
4. s03 chip orbit: rx went from 215 to 180, ry from 70 to 60, and the centre from y 300 to 345. The pre-orbit Modal and Pengeluaran positions moved left. Chip right edges are now ≤ ~880 px on screen, and the chips stay below the shout.
5. The thread now fades fully out (20.28–20.40) before the stacked entries appear at 20.42, so the duplicate card is gone.
6. The receipt is now a code-drawn **nota** with full contrast: "NOTA" title, five line items and **TOTAL 218.000**. The same artwork is used for the foreground nota and the photo-bubble thumbnail, on a darker table backdrop.
7. The 18.25 lean is now s 1.12 with fy ≤ 880, so the header text stays below y 230. The header bar's top edge sits at ≈213.
- The scroll math now uses the new viewport height (808). Timings were not changed apart from the PDF entrance.
- Not done here (audio/assembly): music lift during the 18.4–20.2 lull, ending the caption at 27.0, the music fade-in, BT.709 tags, and trimming the audio to 30.0 s.
