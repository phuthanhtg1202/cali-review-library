#!/usr/bin/env python3
"""Download Google Fonts as local files (latin, latin-ext and vietnamese only) and write a fonts.css,
so a review page works offline and shows Vietnamese correctly.

    python3 -I get-fonts.py <out-dir> "Baloo 2:wght@700;800" "Patrick Hand" "Lexend:wght@400;600"

Pick families whose Google Fonts page lists Vietnamese; the script stops if one has no vietnamese subset.
Fonts on Google Fonts are open licensed (OFL or Apache), so shipping the files with the page is fine.
"""
import re, sys, urllib.parse, urllib.request
from pathlib import Path

if len(sys.argv) < 3:
    sys.exit(__doc__)
out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"
KEEP = ("latin", "latin-ext", "vietnamese")

def get(url, binary=False):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = r.read()
    return data if binary else data.decode("utf8")

css_out = ["/* Local copies of Google Fonts (latin, latin-ext, vietnamese), made by get-fonts.py. */"]
for spec in sys.argv[2:]:
    family = spec.split(":")[0]
    css = get("https://fonts.googleapis.com/css2?family=" + urllib.parse.quote(spec, safe=":;@,") + "&display=swap")
    blocks = re.findall(r"/\* ([a-z-]+) \*/\s*(@font-face \{.*?\})", css, re.S)
    subsets = {s for s, _ in blocks}
    if "vietnamese" not in subsets:
        sys.exit(f"{family} has no Vietnamese subset ({', '.join(sorted(subsets))}); choose another family")
    for subset, block in blocks:
        if subset not in KEEP:
            continue
        weight = re.search(r"font-weight: (\d+)", block).group(1)
        style = re.search(r"font-style: (\w+)", block).group(1)
        url = re.search(r"url\((https://[^)]+)\)", block).group(1)
        name = f"{re.sub(r'[^a-z0-9]+', '-', family.lower()).strip('-')}-{weight}{'-italic' if style == 'italic' else ''}-{subset}.woff2"
        (out / name).write_bytes(get(url, binary=True))
        css_out.append(f"/* {subset} */\n" + re.sub(r"url\(https://[^)]+\) format\('woff2'\)", f"url(\"{name}\") format(\"woff2\")", block))
    print(f"{family}: {', '.join(s for s in KEEP if s in subsets)}")
(out / "fonts.css").write_text("\n".join(css_out) + "\n")
print(f"wrote {out / 'fonts.css'} and {len(list(out.glob('*.woff2')))} font files")
