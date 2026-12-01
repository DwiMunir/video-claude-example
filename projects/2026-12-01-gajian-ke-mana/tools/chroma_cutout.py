#!/usr/bin/env python3
"""Green-screen cutout: border-connected flood on 'greenness' + soft alpha + despill.
usage: chroma_cutout.py in.jpg out.png [lo=40] [hi=90]"""
import sys
from collections import deque
import numpy as np
from PIL import Image, ImageFilter
src, dst = sys.argv[1], sys.argv[2]
lo = float(sys.argv[3]) if len(sys.argv) > 3 else 40
hi = float(sys.argv[4]) if len(sys.argv) > 4 else 90
img = Image.open(src).convert('RGB')
a = np.asarray(img).astype(np.float32)
R, G, B = a[..., 0], a[..., 1], a[..., 2]
gr = G - np.maximum(R, B)               # greenness
h, w = gr.shape
cand = gr > lo
seen = np.zeros((h, w), bool); q = deque()
for x in range(w):
    for y in (0, h - 1):
        if cand[y, x]: seen[y, x] = True; q.append((y, x))
for y in range(h):
    for x in (0, w - 1):
        if cand[y, x] and not seen[y, x]: seen[y, x] = True; q.append((y, x))
while q:
    y, x = q.popleft()
    for ny, nx in ((y-1, x), (y+1, x), (y, x-1), (y, x+1)):
        if 0 <= ny < h and 0 <= nx < w and cand[ny, nx] and not seen[ny, nx]:
            seen[ny, nx] = True; q.append((ny, nx))
# soft alpha only inside the connected background region
t = np.clip((gr - lo) / (hi - lo), 0, 1)
alpha = np.where(seen, 1 - t, 1.0)
# grow background by 1px to kill fringe, then soften
am = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
# despill everywhere: clamp G toward max(R,B) where green dominates
lim = np.maximum(R, B)
spill = G > lim + 8
G2 = np.where(spill, lim + 8 + (G - lim - 8) * 0.15, G)
out = np.dstack([R, G2, B]).clip(0, 255).astype(np.uint8)
o = Image.fromarray(out).convert('RGBA'); o.putalpha(am)
bb = am.point(lambda v: 255 if v > 8 else 0).getbbox()
if bb:
    l, tt, r, b = bb; p = 12
    o = o.crop((max(0, l-p), max(0, tt-p), min(w, r+p), min(h, b+p)))
o.save(dst)
print(f'chroma cutout -> {dst}  subject {100*(1-seen.mean()):.1f}%')
