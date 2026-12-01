#!/usr/bin/env python3
"""Second despill pass for prop cutouts lit by green bounce light.
Pulls yellow-green casts back to warm (gold/kraft/leather) without touching whites, greys, blues, teals.
usage: warm_despill.py in.png out.png [k=0.86]"""
import sys
import numpy as np
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
k = float(sys.argv[3]) if len(sys.argv) > 3 else 0.86
im = Image.open(src).convert('RGBA'); a = np.asarray(im).astype(np.float32)
R, G, B, A = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
lim = k * R
m = (G > lim) & (R >= B) & (B < 0.85 * G)   # warm/yellow-green pixels only
G2 = np.where(m, lim + (G - lim) * 0.25, G)
out = np.dstack([R, G2, B, A]).clip(0, 255).astype(np.uint8)
Image.fromarray(out, 'RGBA').save(dst)
print('warm despill ->', dst, f'{100*m[A>8].mean():.1f}% px adjusted')
