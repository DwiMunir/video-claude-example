# QA review: Temi Launch (9:16), FINAL candidate

File: `out/2026-12-01-temi-launch-9x16.mp4` · reviewed 2026-12-01 · reviewer: QA agent

## Verdict: **FIX** (3 blocking issues, all in the scene/caption layer; audio, facts, and licences pass)

---

## 1. Automated QA (`node engine/qa.mjs`)
All green: gates research/hook/script/style/storyboard approved; 40 licence entries recorded (VO, music, 17 SFX, Temi layers, logo, S mask, WA/Telegram glyphs, voice samples); deterministic scene; visual 35.00 s vs VO 33.07 s; 1080x1920; audio present; **-13.5 LUFS**.

## 2. Gates, decisions, licences
- project.json gates: brief/research/hook/script/style/voice/storyboard/assets/scenes = approved; assembly + qa = pending (expected at this stage).
- The latest voice decision supersedes the brief's 30 s target: eleven_v4 + tags, ~35 s accepted (+17 %). OK.
- Licences: official Temi mascot (cutout + split body/hands, no redraw), sigap.ai logo (unmodified), S symbol crop, and S mask trace are all marked "client-owned, use approved by the user". WhatsApp/Telegram glyphs are official shapes and colours (Simple Icons CC0 path data), recorded as nominative use with user approval. The chat UI is a generic brand-styled mockup, not a WA UI copy. OK.
- Stale metadata (non-blocking): `script.json` still says estimatedDurationSec 30 / VO 28.3. The "assets" decision still cites VO 28.34 s and music v1 (the later voice decision supersedes both).

## 3. Technical
| Check | Result |
|---|---|
| Duration | 35.00 s video / 35.10 s audio. Fits TikTok, Reels, and Shorts (all ≤ 90 s) |
| Resolution / fps | 1080x1920, 30 fps, H.264 High |
| Integrated loudness | -13.5 LUFS (target -14 ±1) ✅ · LRA 2.8 LU |
| True peak | -1.1 dBTP ✅ (no clipping; astats peak count 1–2) |
| First frame | Not black (navy + spinning odometer digits) ✅ |
| End | Music fades to -56 dB by 34.7–34.9 s and is digital silence at 35.0 s. Clean ending ✅ |
| File | 117 MB, video bitrate 26.7 Mb/s (large but under platform upload limits) |

## 4. Audio
- **Ducking works.** VO stem is -19.8 LUFS, music stem -12.4 LUFS × duckTo 0.08 (-21.9 dB), so music sits about 14 LU under the VO while she speaks. Unducked music returns only in gaps (1 s or longer).
- Momentary loudness stays between -10 and -16 LUFS for the whole runtime, with no holes or spikes.
- **SFX are not too loud.** Volumes are 0.2–0.5 of -1 dBFS stems. The loudest moment is the final hit at 33.27 s (M -9.6 LUFS, about 1–2 LU above the VO passages). It is acceptable as the closing sting.
- VO intelligibility was judged from levels and stems, not by ear. A human listen is still recommended on phone speakers for the 140 bpm groove section (9–25 s).

## 5. Visual review (frames from the FINAL mp4, every ~1 s + cues; `snaps/final/`)
Passes:
- Navy sections (0–8.9 s, 25.7–29 s) use white captions, navy stroke, and teal highlight. They are legible (e.g. 2 s "ITU RATA-RATA UTANG", 26.6 s "DEG-DEGAN BOLEH…", 28 s "PANIK JANGAN.").
- The end caption reads **"sigap.ai"**: lowercase, no trailing dot (31.84–33.4 s) ✅.
- No empty frames. 5.0 s is a sparse beat (pulsing disc + corner card, VO pause) but not empty.
- Stat card and source label sit above y 230 (top safe zone respected).
- Mandatory line on screen at 10.1–11.0 s (bubble "Tenang, cukup chat Temi") and 30.2–30.7 s ✅.

### BLOCKING
1. **17.1–20.65 s: captions unreadable on the blue (#1B64D0) s05 section.** `captions.colorOverrides` only cover 0–8.9 and 25.7–29. s05 therefore gets the default navy fill and **purple #8E3CE8 highlight on blue** ("PENASARAN **UANGMU**", "**MANA?**", "TEMI **TUNJUKIN.**"). Purple on blue is about 1.3:1 contrast, and navy on blue is also weak.
   Fix: add an override `{from: 17.0, to: 20.7, color: "#FFFFFF", stroke: "#102A56", highlight: "#5DE9DE"}`. Check the end time against the parade cut at 20.62.
2. **20.0–25.2 s: Temi collides with the caption band (y ≈ 1210–1400).** At 20.0 s Temi touches "TEMI TUNJUKIN." from the left. At 21.0 s Temi's head covers "JAJAN?". At 24.0 s Temi covers "GAJIAN." and is half off the right edge, inside the TikTok/Reels right-rail button zone. This breaks the style brief rule "band y 1210–1400 stays free".
   Fix: move s06 Temi above y 1150 (next to the boba/gauge) or to the left, clear of x > 960.
3. **19.6–20.6 s: s05 category bars are cropped at the left frame edge.** Labels read "akan / ajan / ransport" (19.6–20.3 s) and "Tran" (19.8 s). They are fully legible only for about 0.1 s (20.55 s) before the parade push at 20.62. This is the "where your money goes" feature proof, and it currently doesn't read.
   Fix: have the bars finish entering by ~19.9 s (or start them from inside the frame), so "Makan / Jajan / Transport" holds for ≥ 0.6 s.

### Non-blocking polish
- **5–11 s and 26–30.7 s:** the corner stat card "Rp940 ribu / akun" runs off the right edge. The "n" of "akun" touches x = 1080, and it is clipped to "ak" during the 11 s move. Pull it ~50 px inward.
- **10.6–11.0 s:** the corner stat card overlaps the top-right corner of the "Tenang, cukup chat Temi" bubble (no letters covered).
- **12.3–14 s:** the s04 chat card's bottom border sits on or just under the caption line ("NOTE, PAKAI BAHASA"). At 13.0 s the message "tadi makan siang 25rb" is cropped at the right edge during the camera track. This is transient.
- **Captions duplicate on-screen text** at 8.0 s ("Kamu nggak sendirian"), 10–11 s and 30 s ("Tenang, cukup chat Temi"), 26–28 s ("Deg-degan boleh / Panik jangan"), and 31–33 s ("Coba gratis di"). This is not a collision, but it is visually redundant. Optionally suppress captions where the line is already on screen.
- **31.0 s:** the caption "COBA GRATIS DI" is low-contrast on the teal field during the snap. Navy on teal is fine once settled; consider a teal-section override or a slightly later start.
- **9.0 s:** the caption "TENANG…" is faint over the S-mask pop (transient, 1–2 frames).
- **Encode:** pix_fmt is `yuvj420p` (full range). Platforms may shift the navy/teal. Re-encode as `yuv420p` (tv range) with BT.709 tags. Audio is 96 kHz AAC; 48 kHz is standard. Both are harmless, but these are cheap fixes in assemble.
- **Source label:** the corner card shortens it to "Sumber: OJK · Juni 2026". The full label shows at 4 s, so this is acceptable.

## 6. Fact-check vs research.md
| Claim | Where | Source | Status |
|---|---|---|---|
| "Hampir sejuta… rata-rata utang paylater per akun" / "Rp940 ribu / akun" | VO 0.08–4.4 s; screen 2–30.7 s | research.md [6] CNBC Indonesia 4 Aug 2026 (OJK): ±Rp940 ribu per rekening paylater bank, Juni 2026; [5] 32,80 juta rekening | ✅ "akun" (not "orang") as decided. Note: the source says "rekening"; "akun" is the user-approved wording |
| Source label "Sumber: OJK · paylater perbankan · Juni 2026" | 4 s | [4][5][6] | ✅ |
| Only one market number | whole video | n/a | ✅ ("25rb" is a chat example; s05 bars and s06 gauge carry no figures; the s07 card value is unchanged, so nothing implies debt reduction) |
| Chat or voice note, everyday language | 11–14 s | sigap.ai: "Ketik, kirim pesan suara…", "bahasa sehari-hari" | ✅ |
| WhatsApp / Telegram, tanpa download | 14–16.5 s | sigap.ai: "Tanpa Download — Langsung via WhatsApp/Telegram" | ✅ |
| Where your money goes most | 17–20.6 s | sigap.ai: "ke mana saja uang paling banyak terpakai" | ✅ |
| "aman dipakai sampai gajian" | 21–25 s | sigap.ai: estimasi dana "aman dipakai sampai gajian" | ✅ framed as Temi calculating ("Aku hitungin…"), not a promise |
| Mandatory "Tenang, cukup chat Temi" | VO 8.92 s + 29.08 s; screen 10–11 s + 30.2 s | brief | ✅ |
| CTA "Coba gratis di sigap.ai" | VO 30.95 s; screen 31–35 s | sigap.ai CTA "Coba Gratis" | ✅ (site FAQ mentions staged access/waitlist; "coba gratis" matches the site's own CTA) |
| OJK compliance | n/a | SEOJK 12/2014, POJK 6/2026 notes | ✅ no "pasti hemat", "bebas utang", "AI pertama", "100% aman", or investment/loan advice |

## 7. Platform readiness
- TikTok ✅ · Instagram Reels ✅ · YouTube Shorts ✅ (35 s; vertical 1080x1920).
- First frame: navy + motion, not black ✅.
- **Cover frame suggestion: 4.0 s** ("Rp940 ribu / akun" + full OJK source label; strongest scroll-stopper). Alternative: **30.4 s** (Temi + "Tenang, cukup chat Temi" bubble, brand-friendly).
- After the fixes, re-check 17–25 s against the right-rail UI (x > 960, y 900–1500).

---
## Re-check after fixes (producer, 2026-12-01)
- Blocking 1 (captions on blue s05): fixed — colorOverride 17.0–20.7 white/navy-stroke/teal highlight; verified at 17.6, 19.0, 20.3 s.
- Blocking 2 (Temi in caption band s06): fixed — Temi absent 20.7–23.45, re-enters at x≈805–1000, y≤1151; verified at 21.2, 22.5, 24.2, 24.8 s.
- Blocking 3 (bars cropped s05): fixed — labels fully readable 19.9–20.62; verified at 20.3 s. Crash SFX moved to 19.42.
- Non-blocking fixed: stat card fully on-frame (right edge ≤1016), bubble/card overlap at rest removed, chat panel above caption band, s08 teal caption override, encode now yuv420p tv-range + 48 kHz (-13.4 LUFS integrated).
- Remaining non-blocking: captions duplicate on-screen text in a few beats (by design, word captions); transient overlaps only during entrances/camera moves.

**Verdict: SHIP.** Cover frame: 4.0 s (out/cover-4.0s.png); alt 30.4 s.
