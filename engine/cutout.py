#!/usr/bin/env python3
"""Remove a plain (near-uniform) background from a generated image -> transparent PNG.

    python3 engine/cutout.py in.jpg out.png [--tol 28] [--pad 12]

Flood-fills from every border pixel whose colour is close to the dominant border colour,
so interior whites (eyes, teeth, shirts) are preserved. Works best with Flux prompts that
say "isolated on a plain solid white background". Edges are softened by 1px and the
result is trimmed to the subject + padding.
"""
import sys
from collections import deque

import numpy as np
from PIL import Image, ImageFilter


def main():
    args, opts, it = [], {}, iter(sys.argv[1:])
    for a in it:
        if a.startswith('--'):
            opts[a] = next(it, '')
        else:
            args.append(a)
    tol = float(opts.get('--tol', 28))
    pad = int(opts.get('--pad', 12))
    src, dst = args[0], args[1]

    img = Image.open(src).convert('RGB')
    a = np.asarray(img).astype(np.int16)
    h, w, _ = a.shape
    border = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    bg = np.median(border, axis=0)
    dist = np.sqrt(((a - bg) ** 2).sum(axis=2))
    close = dist <= tol

    bgmask = np.zeros((h, w), dtype=bool)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if close[y, x] and not bgmask[y, x]:
                bgmask[y, x] = True; q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if close[y, x] and not bgmask[y, x]:
                bgmask[y, x] = True; q.append((y, x))
    while q:
        y, x = q.popleft()
        for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= ny < h and 0 <= nx < w and close[ny, nx] and not bgmask[ny, nx]:
                bgmask[ny, nx] = True; q.append((ny, nx))

    alpha = Image.fromarray(np.where(bgmask, 0, 255).astype(np.uint8))
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    out = img.convert('RGBA')
    out.putalpha(alpha)
    bbox = alpha.point(lambda v: 255 if v > 8 else 0).getbbox()
    if bbox:
        l, t, r, b = bbox
        out = out.crop((max(0, l - pad), max(0, t - pad), min(w, r + pad), min(h, b + pad)))
    out.save(dst)
    kept = 100 * (1 - bgmask.mean())
    print(f'cutout -> {dst}  subject {kept:.1f}% of frame')
    if kept > 92 or kept < 3:
        print('WARNING: background removal looks wrong (subject % out of range). Regenerate with a plainer background or adjust --tol.')


if __name__ == '__main__':
    main()
