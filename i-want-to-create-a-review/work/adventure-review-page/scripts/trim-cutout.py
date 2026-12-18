#!/usr/bin/env python3
"""Crop the empty transparent border off a character picture so it sits right in the hero and the toast.

python3 trim-cutout.py <in.png> <out.webp> [--pad 6]
Needs Pillow. The input must have transparency (RGBA or a palette PNG with a transparent colour);
a picture on a solid background is copied as it is, with a warning."""
import sys
from PIL import Image

args = sys.argv[1:]
pad = 6
if "--pad" in args:
    i = args.index("--pad"); pad = int(args[i + 1]); del args[i:i + 2]
if len(args) != 2:
    sys.exit(__doc__)
src, dst = args
im = Image.open(src).convert("RGBA")
alpha = im.getchannel("A")
if alpha.getextrema()[0] == 255:
    print(f"warning: {src} has no transparent pixels, so it was not trimmed; the guide will show its background")
    im.save(dst, quality=90)
    sys.exit(0)
box = alpha.point(lambda a: 255 if a > 8 else 0).getbbox()
l, t, r, b = box
l, t = max(0, l - pad), max(0, t - pad)
r, b = min(im.width, r + pad), min(im.height, b + pad)
out = im.crop((l, t, r, b))
out.save(dst, quality=90)
print(f"{dst}: {out.width}x{out.height} (was {im.width}x{im.height})")
