#!/usr/bin/env python3
"""Stage a review page as a folder that can be published as a claude.ai artifact preview.

    python3 -I scripts/stage-preview.py public/reviews/UNIT /tmp/preview-UNIT

Artifacts reserve folder names that start with "_" and cannot reach outside the page, so this:
  - copies the unit folder (everything but notes such as *.md); sound, video and data files are copied only
    when a page file names them, so old units' unused movies and QA files stay behind (pictures are always
    copied, because pages often build picture names in code),
  - copies every shared folder the unit's pages (index.html, present.html) use (../_kit/, ../_final-review/, ...) into the page,
    renamed without the "_" (kit/, final-review/), and points the pages at the new names,
  - copies the shared game pictures (knight, rival, castle) that games.js loads from ../assets/img/,
  - stops if index.html or a copied stylesheet still points outside the page.
Fonts stay local. Publish every file in the output folder with index.html as the entry.
"""
import re, shutil, sys
from pathlib import Path

unit, out = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
reviews = unit.parent
if out.exists():
    shutil.rmtree(out)
shutil.copytree(unit, out, ignore=shutil.ignore_patterns("*.md", ".*", "*.bak", "index-old.html"))
CODE = {".html", ".js", ".css", ".mjs"}
MEDIA = {".mp3", ".wav", ".ogg", ".m4a", ".mp4", ".webm", ".mov", ".csv", ".vtt", ".json"}
names = "\n".join(p.read_text(encoding="utf-8", errors="ignore") for p in out.rglob("*") if p.is_file() and p.suffix in CODE)
dropped = [p for p in out.rglob("*") if p.is_file() and p.suffix.lower() in MEDIA and p.name not in names]
for p in dropped:
    p.unlink()
for d in sorted((d for d in out.rglob("*") if d.is_dir()), key=lambda d: -len(d.parts)):
    if not any(d.iterdir()):
        d.rmdir()

pages = {n: (unit / n).read_text(encoding="utf-8") for n in ("index.html", "present.html") if (unit / n).exists()}
shared = sorted({s for h in pages.values() for s in re.findall(r'(?:href|src)="\.\./(_[\w-]+)/', h)})
for name in shared:
    shutil.copytree(reviews / name, out / name[1:], ignore=shutil.ignore_patterns("*.md", ".*"))
    pages = {k: h.replace(f"../{name}/", f"{name[1:]}/") for k, h in pages.items()}
if (out / "final-review").exists():
    (out / "assets/img").mkdir(parents=True, exist_ok=True)
    for name in ("knight-player.png", "knight-rival.png", "castle-goal.png"):
        src = reviews / "assets/img" / name
        if src.exists():
            shutil.copy2(src, out / "assets/img" / name)

left = [f"{k}: {m}" for k, h in pages.items() for m in re.findall(r'(?:href|src)="\.\./[^"]+"', h)]
for css in out.rglob("*.css"):
    left += [f"{css.relative_to(out)}: {m}" for m in re.findall(r'url\(["\']?\.\./\.\./[^)]+\)', css.read_text(encoding="utf-8"))]
if left:
    sys.exit(f"still points outside the page: {left}")
for k, h in pages.items():
    (out / k).write_text(h, encoding="utf-8")
files = [p for p in out.rglob("*") if p.is_file()]
print(f"left out {len(dropped)} sound, video or data files no page file names")
print(f"staged {len(files)} files ({sum(p.stat().st_size for p in files) // 1024} KB) in {out}; shared: {', '.join(shared) or 'none'}")
