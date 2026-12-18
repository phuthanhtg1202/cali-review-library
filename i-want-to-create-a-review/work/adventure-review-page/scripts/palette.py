#!/usr/bin/env python3
"""Suggest a theme palette for a review unit from its hero picture, and show how close it is to the
palettes other units already use, so every review page gets its own colours.

    python3 -I palette.py public/reviews/<unit> [--image assets/img/<hero>.webp]

Without --image it uses hero.image from the unit's unit.js (or the widest picture in assets/img).
The output is a starting point: adjust it to the unit's theme (see references/conversion.md, "Colours"),
then let check-unit.mjs confirm it is not too close to another unit.
"""
import colorsys, re, sys
from pathlib import Path
from PIL import Image

args = sys.argv[1:]
if not args:
    sys.exit(__doc__)
unit = Path(args[0]).resolve()
reviews = unit.parent
image = None
if "--image" in args:
    image = unit / args[args.index("--image") + 1]
unit_js = unit / "assets/js/unit.js"
if image is None and unit_js.exists():
    m = re.search(r'hero\s*:\s*\{[^}]*?image\s*:\s*(?:img\()?["\']([^"\']+)', unit_js.read_text())
    if m:
        name = m.group(1)
        image = unit / ("assets/img/" + name if "/" not in name else name)
if image is None or not image.exists():
    pics = [p for p in (unit / "assets/img").glob("*") if p.suffix.lower() in (".webp", ".png", ".jpg", ".jpeg")]
    if not pics:
        sys.exit("no picture found; pass --image")
    image = max(pics, key=lambda p: (lambda s: s[0] / s[1])(Image.open(p).size))

def hexs(rgb): return "#%02x%02x%02x" % tuple(max(0, min(255, round(c))) for c in rgb)
def hls_hex(h, l, s): return hexs([c * 255 for c in colorsys.hls_to_rgb((h % 360) / 360, l, s)])
def to_hls(hx):
    hx = hx.lstrip("#"); hx = "".join(c * 2 for c in hx) if len(hx) == 3 else hx
    r, g, b = (int(hx[i:i + 2], 16) / 255 for i in (0, 2, 4))
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    return h * 360, l, s
def hue_gap(a, b): d = abs(a - b) % 360; return min(d, 360 - d)

im = Image.open(image).convert("RGB"); im.thumbnail((240, 240))
q = im.quantize(14, method=Image.Quantize.MEDIANCUT)
pal = q.getpalette(); total = im.size[0] * im.size[1]
colours = []
for n, i in sorted(q.getcolors(), reverse=True):
    rgb = pal[i * 3:i * 3 + 3]
    h, l, s = colorsys.rgb_to_hls(*(c / 255 for c in rgb))
    colours.append(dict(share=n / total, hex=hexs(rgb), h=h * 360, l=l, s=s))

print(f"hero picture: {image.relative_to(unit)}")
print("main colours: " + ", ".join(f"{c['hex']} {c['share']:.0%}" for c in colours[:8]))

# deep: the scene's own dark, coloured tone
dark = [c for c in colours if 0.06 <= c["l"] <= 0.5 and c["s"] >= 0.18] or colours
deep_c = max(dark, key=lambda c: c["share"] * (0.5 + c["s"]))
deep_h = deep_c["h"]; deep = hls_hex(deep_h, 0.2, min(0.62, max(0.4, deep_c["s"] * 1.1)))
# accents: each role takes the closest lively hue from the picture, else a tone of that role nudged toward the scene
vivid = sorted((c for c in colours if c["s"] >= 0.22 and 0.15 <= c["l"] <= 0.9), key=lambda c: -c["share"] * c["s"])
picked = []
for c in vivid:
    if all(hue_gap(c["h"], h) >= 30 for h in picked):
        picked.append(c["h"])
roles = {}
for role, target in (("warm", 45), ("green", 115), ("cool", 205), ("hot", 12)):
    near = [h for h in picked if hue_gap(h, target) <= 45 and h not in roles.values()]
    if near:
        roles[role] = min(near, key=lambda h: hue_gap(h, target))
    else:   # nudge the default 10 degrees toward the scene's deep hue so the set still feels like this picture
        d = ((deep_h - target + 180) % 360) - 180
        roles[role] = (target + max(-10, min(10, d))) % 360
warm, green, cool, hot = roles["warm"], roles["green"], roles["cool"], roles["hot"]
sky_src = [c for c in colours if 170 <= c["h"] <= 250 and c["s"] >= 0.15]
sky_h = sky_src[0]["h"] if sky_src else cool
theme = dict(
    deep=deep,
    accent1=hls_hex(warm, 0.62, 0.88), accent2=hls_hex(green, 0.42, 0.55),
    accent3=hls_hex(hot, 0.6, 0.72), accent4=hls_hex(cool, 0.4, 0.62),
    sky=hls_hex(sky_h, 0.93, 0.5), paper=hls_hex(42, 0.95, 0.75),
    ground=hls_hex(green, 0.72, 0.42), groundEdge=hls_hex(green, 0.56, 0.38), path=hls_hex(warm, 0.84, 0.62),
)
print("\nsuggested theme.colors (accent1 is the bright step colour with dark text, accent2 a leafy tone, accent3 a hot tone, accent4 a cool tone):")
print("  colors: {\n    " + ", ".join(f'{k}: "{v}"' for k, v in list(theme.items())[:5]) + ",\n    "
      + ", ".join(f'{k}: "{v}"' for k, v in list(theme.items())[5:]) + ",\n  },")

# other palettes already in use
others = {"eu1-unit6-zoo-rescue": dict(deep="#174a32", accent1="#ffc83d", accent2="#23874a", accent3="#ff8a96", accent4="#1a86ae")}
for js in reviews.glob("*/assets/js/unit.js"):
    if js.parent.parent.parent == unit: continue
    t = js.read_text()
    if "PEA_UNIT" not in t and "PEA_ADVENTURE" not in t: continue
    found = {k: m.group(1) for k in ("deep", "accent1", "accent2", "accent3", "accent4")
             for m in [re.search(rf'\b{k}\s*:\s*["\'](#[0-9a-fA-F]{{3,6}})', t)] if m}
    if found: others[js.parent.parent.parent.name] = found
print("\npalettes other units use (keep this unit's deep colour clearly apart):")
def close(a, b):
    ah, al, as_ = to_hls(a); bh, bl, bs = to_hls(b)
    return abs(al - bl) < 0.12 and (hue_gap(ah, bh) < 25 or (as_ < 0.15 and bs < 0.15))
current = None
if unit_js.exists():
    m = re.search(r'\bdeep\s*:\s*["\'](#[0-9a-fA-F]{3,6})', unit_js.read_text())
    current = m.group(1) if m else None
for name, p in others.items():
    if "deep" not in p: continue
    notes = []
    if close(theme["deep"], p["deep"]): notes.append("suggestion too close")
    if current and close(current, p["deep"]): notes.append(f"current deep {current} too close")
    print(f"  {('!! ' + ', '.join(notes) + ': ') if notes else '   '}{name}: " + " ".join(p.get(k, "-") for k in ("deep", "accent1", "accent2", "accent3", "accent4")))
