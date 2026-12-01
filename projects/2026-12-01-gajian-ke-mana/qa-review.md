# QA review: Gajian ke Mana (9:16)

File reviewed: `out/2026-12-01-gajian-ke-mana-9x16.mp4`. Reviewed 2026-12-01 by QA.
Frames were taken from the final mp4 every 0.5 s, plus full-res frames at the suspect times. They are in `snaps/final/` (`sheetA.png`, `sheetB.png`, `grid1-3.png`, `pushthrough.png`, `final-9x16-<t>.png`).

## Verdict: **FIX**, then SHIP
There are 2 small blocking fixes: one caption/UI collision and one on-screen date error. Both are one-line or layout tweaks, and neither needs a re-voice or new assets. Everything else passes or is polish.

## engine/qa.mjs
All rows pass. Gates research/hook/script/style/storyboard are approved, and there are 104 license entries. The scene is deterministic, visual is 30.00 s vs VO 26.91 s, the final is 1080x1920 with an audio stream, and loudness is -14.3 LUFS. assembly/qa gates are still `pending` in project.json.

## Technical
| Check | Result |
|---|---|
| Video | H.264 High, 1080x1920, 30 fps, 900 frames, 30.000 s, yuv420p, ~5.5 Mb/s ✅ |
| Audio | AAC-LC 48 kHz stereo, 30.10 s (0.1 s longer than video) ⚠ polish |
| Loudness | -14.3 LUFS integrated, LRA 4.4 LU, true peak -1.5 dBTP, astats peak -1.6 dBFS, no clipping ✅ |
| Colour | Tagged `bt470bg` matrix with primaries/trc `unknown`; the brief §8 asks for Rec.709 ⚠ polish |
| First frame | Phone lock screen on a light sky, not black ✅ |
| Platform | 30 s fits TikTok / Reels / Shorts (≤ 90 s recommended) ✅ |

## Licenses / brand
- Flux images use flux-2-klein-4b (Apache-2.0, commercial use OK) and are all recorded. VO, music and 28 SFX are all ElevenLabs under the paid Creator plan, commercial use OK. Fonts are OFL. ✅
- Temi, the hands and the logo are official client assets marked approved (`brandAssets.approvedByUser: true`). On screen Temi matches the official asset (colour, face, proportions). The only change is transforms, including a squash of up to ~14 % on entrances (build-notes). The brief says "jangan ubah proporsi", so it is worth a one-line confirmation from the client (non-blocking).

## BLOCKING (must fix)
1. **23.68–24.47: the caption "lagi." covers the PDF bubble subtitle "PDF · 2 halaman"** (`final-9x16-23.9.png`). The PDF bubble spans y ≈1150–1355, which is inside the caption band (y ≈1210–1400). That breaks build-notes' own rule that the thread viewport ends at 1196. The PDF bubble, which is the "Terima Laporan" proof, is on screen for only ~0.8 s, and half of that time it is under the caption.
   *Fix:* do one of these:
   - At 23.6, scroll the thread up ~180 px or shorten the chart bars by ~130 px, so the PDF bubble ends at y ≤1190.
   - Hold the PDF ≥1.0 s, either by bringing it in at ~23.40 or by starting the collapse at ~24.70 instead of 24.47.
2. **0.00–0.5 s: the lock screen reads "Senin, 1 Desember".** 1 December 2026 is a **Tuesday** (it was a Monday in 2025).
   *Fix:* in `scenes/9x16/index.html` line 314, change it to "Selasa, 1 Desember", or drop the weekday.

## Non-blocking polish (with timestamps)
- **~12.4–13.0, caption vs chips:** "lewat." sits on the white "Pengeluaran ✓" chip (`final-9x16-12.5.png`). White text on a white chip relies only on the navy stroke. It is readable, but it looks busy. *Fix:* move that chip ~150 px down or right, or fade it to 0 while the caption is up.
- **9.5–10.3, right safe zone:** the orbiting Modal chip reaches the right frame edge (margin ≈0–40 px, needs ≥80 px; see `grid3.png` at 9.7). At 10.2 the "Omzet ≠ untung" shout also overlaps the Modal chip. These are chaos numbers, so no information is lost. *Fix:* clamp the orbit radius so chip x ≤1000 and keep it below y 260 while the shout is up.
- **20.40–20.50, duplicate card glitch:** while the thread compacts, a second "Pengeluaran Rp35.000 / Makan siang" card overlaps the original and the voice-note bubble (`grid3.png` at 20.45). *Fix:* hide the old bubble before the stacked entry appears.
- **17.7–20.3, "foto nota" photo bubble:** the receipt photo is washed out and low contrast, close to a blank card (`final-9x16-18.0.png`). *Fix:* render the receipt at full opacity with visible line items and a total of Rp218.000, so the "nota terbaca → Rp218.000" link reads.
- **18.4–19.9, top zone:** during the camera lean, the chat header and "Voice Note diterima" sit in the top 12 % (y <230), under platform UI. This is non-critical. *Optional:* lean ~80 px lower.
- **18.5–20.2, audio lull:** in the VO pause, momentary loudness drops to about -28 LUFS against about -13 LUFS around it, a 15 LU dip mid-demo. *Fix:* raise the music ~+5 dB in 18.4–20.2, or put a soft processing/✓ tick there.
- **27.0–27.6, text levels:** the caption "Temi, teman kelola keuanganmu!" lingers while the headline and lockup are up, which makes 3 text levels for about 0.6 s. *Fix:* end the caption at ~27.0, which is the last word end of 26.96.
- **Music fade-in of 0.8 s** (Remotion `Final.tsx`) softens the designed "first hit on frame 1". VO dominates there, so this is minor. *Optional:* set the fade-in to 0.05 s for this project.
- **Colour tagging:** encode with a BT.709 matrix and tags, e.g. `-vf scale=out_color_matrix=bt709 -colorspace bt709 -color_primaries bt709 -color_trc bt709`. Also trim the audio to 30.0 s with `-shortest`.
- **Flagged frames from motion-builder:**
  - 15.10–15.27: full brand blue for about 5–6 frames, with the caption "Catat dulu dong!" readable on it. Acceptable.
  - 3.17–3.27: near-white lens bubble. The caption stays readable thanks to the navy stroke. Acceptable.
  - 22.25–22.35: the phone shows its back during the spin, with the caption mid-fade. Acceptable.

## Visual checklist
- Captions are Nunito 900 white with a navy stroke and a yellow highlight, at y ≈1260–1400. They stay inside top 12 % / bottom 20 % and are readable on every background, including near-white 3.2, blue 15.1, wallet 6.5 and counter 9.7. The only collisions are the ones listed above.
- Display text stays within y ≈230–1030. The end card headlines and the CTA pill (y ≈1420–1524) are inside the safe zone, with right margins of ≥130 px.
- Characters are consistent across the video: Bayu in s01/s02/s04/s06 and Bu Sari in s03/s04/s06.
- Caps appear only on "GAJIANNN!". The other on-screen text is sentence case, per the user decision: "5 hari kemudian…", "Omzet ≠ untung", "Kenalan sama Temi!", "Uang lebih terpantau." / "Hidup lebih tenang.", "Temi / Teman Kelola Keuangan / by sigap.ai", and "Mulai sekarang di sigap.ai". ✅ All of the brief's on-screen texts are present.
- UI dwell times: chat reply 16.10 → ~20.4, voice note 16.95 → ~22, nota 18.05 → ~22, recap 22.56 → 24.47 (Untung final ~23.6 → 24.5). All are ≥1 s **except the PDF** (blocking #1).
- No empty frames apart from the deliberate transition frames above.

## Facts / product (vs research-prev.md "UPDATE 2026-12-01 — sigap.ai TERVERIFIKASI")
- Chat, voice note and foto nota match "Ketik, kirim pesan suara, atau lampirkan file" and "Foto nota/resi otomatis terbaca". ✅
- The recap uses Pemasukan / Modal / Pengeluaran / Untung, matching "hitung modal, pengeluaran, pemasukan, dan untung". ✅ The report back in chat matches "Laporan lengkap dikirim kembali ke WhatsApp/Telegram". ✅ No app dashboard was invented. ✅
- The amounts add up. Demo: 35.000 Pengeluaran, 1.500.000 Pemasukan, 218.000 Modal. Recap Untung = 1.500.000 − 218.000 − 35.000 = **1.247.000** ✅. The s01 story is consistent too: salary +Rp4.750.000 → saldo Rp83.500, and the calendar flips 1 → 6 Des, which is 5 days. ✅
- The CTA is "Mulai sekarang di sigap.ai", as in the brief. ✅ For the producer: the site states waitlist/staged access ("membuka akses secara bertahap"), and its main CTA is "Coba Gratis". The brief's CTA is the client's call, but it is worth a quick confirmation.
- Unverified details, which the user approved at the storyboard gate but which are not in research:
  - The Temi reply wording "Siap, sudah tercatat ✓" is called a "verified phrase" in decisions, but no quote exists in research-prev.md.
  - The report being a **PDF** ("Laporan-Desember.pdf · 2 halaman"): the site only says "Laporan lengkap".

  Ask the client to confirm both, or keep them as approved.
- Script VO matches the brief verbatim, with emotion tags only. The VO is all Temi V2, per the decision. ✅

## Audio
- **VO vs music:** music duck is 0.22 → 0.08 (-8.8 dB). The music-only level is ~-28 LUFS against VO segments at ~-12 to -15 LUFS, so the VO is clearly on top. This was measured, not listened to; a human listen-through is still recommended.
- **Drop on "Eits!" at 11.20:** momentary loudness goes from -19.1 at 11.0 to -10.8 at 11.5, with the sparkle hit and the entrance thump. ✅
- **SFX:** the loudest moments, -10.8 LUFS momentary at 3.0 (whoosh) and 11.5 (drop), stay within ~3 LU of the VO. There is no clipping. ✅
- **Ending:** the final hit is at 27.00 and the tail decays to -43.7 dB mean at 28.5, -68 dB at 29.5 and -87 dB at 29.95, with no click. ✅

## Cover frame
- ★ **28.50 s**: the full end card, with Temi in the centre, Bayu and Bu Sari, both headlines, the Temi / sigap.ai lockup and the CTA, and no caption on screen.
- Alternative, hook-style: **1.50 s**, Bayu mid-jump with "GAJIANNN!" and the money burst. The caption "Akhirnya bisa hidup tenang!" is burned in.

---
## Re-check after fixes (producer, 2026-12-01)
- Blocking 1 (PDF bubble in caption band): fixed — chat ends y≤1190, PDF from 23.40 (≥1.07 s); verified at 23.9 s.
- Blocking 2 (weekday): "Selasa, 1 Desember" verified at 0.3 s.
- Non-blocking fixed: chip at 12.6 out of band; s03 chips inside margin; duplicate card removed; nota legible (verified 17.8/19.0); header below y 230.
- Assembly: music fade-in 0 (first hit on frame 1); music +5 dB in VO pause (18.4–20.2 now −22.4 LUFS, was ≈−28); caption hold 0.25 s (no caption over end headline at 27.3); Rec.709 tagged (bt709/bt709/bt709, tv range); video & audio both 30.000 s; −14.4 LUFS integrated.
- Open for the client (non-blocking): Temi squash ≤14 % on entrances; reply wording/PDF format; CTA "Mulai sekarang" vs site's "Coba Gratis" + waitlist.

**Verdict: SHIP.** Cover: 28.5 s (out/cover-28.5s.png).
