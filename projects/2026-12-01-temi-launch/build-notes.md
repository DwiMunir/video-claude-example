# Build notes — scenes/9x16/index.html (style C "Sinyal Pop")

- Base: architecture from bang-motion `starter-opener.html` (stage, `#world` camera rig, blur/timeline helpers, OPENER contract, ?debug=1, autoplay+loop). WebGL layer removed (colour-block direction). All tokens = style brief (navy/mint/purple/green/teal/blue, Big Shoulders Display + Inter).
- Timing: `const VO` embedded from vo.timing.json; every cue uses `W('<word>', n)` or music landmarks (POP 6.51, STOP 12.10–12.58, REDROP 13.58, HIT 28.45). DURATION = 30.0 (project target; VO 28.34 + end-card hold). No audio in scene.
- Deterministic: GSAP timeline + `render(t)` (reels, S rotation, disc breathing, avatar bob/nod, waveform, coin legs, straw, needle, Temi rig, grain offset). Seeded mulberry32 for grain/coin layout. Idle motion uses `idleT(t)` with freeze windows 6.30–6.50 and 12.10–12.58.

## Larangan struktural
1. `<section>`/`.scene` count: 0. One world, transitions = object-carry card, S-logo mask, Temi-carried cut, sticker-to-lens, parade push, card flip, field snaps. PASS
2. Threads: stat card (s01–s03, s07), Temi (s03–s08), rotating S, disc world. PASS
3. ≤ 2 text levels per moment (chat = UI mockup). PASS
4. Background motion: rotating S (2 parallax layers) + disc thumps/breath + field snaps + grain. No Ken Burns. PASS
5. Transitions vary (mask, lens, parade, 3D flip, snaps). PASS
6. Starter: opener architecture (promo). PASS · 7. Min zoom 0.92 with oversized fields. PASS · 8. No zoom-text-exit, no 3 tiles, no typed input. PASS
- `Math.random` / `Date.now`: 0 uses. Min font 30 px (card source label).

## Verification
Contact sheets `snaps/9x16/contact.png` (auto + beat/transition times). Fixed after pass 1: Temi visible too early in s07, bar stubs at s05 start, s04 camera framing (now MCU z 1.3 tracking bubbles), coin size.

## Deviations from storyboard
- s08 fields: teal (25.96) → blue (26.16) → white + real logo (26.36), matching the 3 placed field-snap SFX; no separate purple field (purple carried by "gratis" + underline).
- "Coba gratis di" colour: navy on teal, white on blue, navy + purple "gratis" on white (white on teal is illegible).
- s06 Temi sits bottom-right (pushed there by the parade) so it never overlaps the gauge/label; the boba accessory sits above him.
- s05 reply bubble "Paling banyak ke makan, nih" lands at ~16.6 (on "Temi") so it reads ≈1 s before the parade push; period dropped.
- Temi "point" is a hand thrust + tilt toward the bars (the hand can't physically reach the Makan bar); Makan glow + star burst carry the read.
- s04 camera z 1.3 (storyboard 1.18) for a real close-up.
