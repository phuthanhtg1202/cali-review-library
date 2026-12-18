#!/usr/bin/env node
/* Starts a review page with its own design in an existing unit folder.
   - writes index.html with the kit's load order (the old index.html stays in git history; --keep saves it as index-old.html)
   - writes assets/js/unit.js from assets/unit.starter.js unless one already exists
   - writes an empty design pair, assets/js/<design>.js and assets/css/<design>.css, unless they exist:
     a bare page that already keeps the principles and the PeaPage contract, to be redesigned completely
   - writes the presentation mode, present.html + assets/js/present.js + assets/css/present.css, unless they exist:
     every slide kind drawn plainly, to be redrawn in the unit's theme (references/present.md)
   - checks that public/reviews/_kit/ and _final-review/ exist (the kit is shared; never copy it into a unit)

   node new-page.mjs <unit-dir> --title "Dino Discovery, Everybody Up 1 Unit 5" --design journal [--theme-color "#3a4415"] [--keep]
   node new-page.mjs <unit-dir> --title "Dino Discovery, Everybody Up 1 Unit 5" --present-only [--theme-color "#hex"]
     adds only the presentation mode to a page that is already on the kit (index.html and the design stay) */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const opt = (name) => { const i = argv.indexOf(name); return i >= 0 ? argv.splice(i, 2)[1] : null; };
const flag = (name) => { const i = argv.indexOf(name); if (i >= 0) { argv.splice(i, 1); return true; } return false; };
const title = opt("--title");
const design = opt("--design") || "page";
const color = opt("--theme-color") || "#2b2f5c";
const keep = flag("--keep");
const presentOnly = flag("--present-only");
const dir = path.resolve(argv[0] || "");
if (!argv[0] || !title) { console.error('usage: new-page.mjs <unit-dir> --title "Name, Course Unit N" --design <name> [--theme-color "#hex"] [--keep]'); process.exit(2); }
if (!/^[a-z][a-z0-9-]*$/.test(design)) { console.error("--design must be a short lowercase name, such as journal, cookbook, mission-control"); process.exit(2); }
if (!fs.existsSync(dir)) { console.error(`no such folder: ${dir}`); process.exit(1); }
for (const shared of ["_kit/review-kit.js", "_kit/present-kit.js", "_kit/present-base.css", "_final-review/games.js"]) if (!fs.existsSync(path.resolve(dir, "..", shared))) console.log(`warning: ../${shared} is missing; the page needs it`);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const fill = (t) => t.replaceAll("{{TITLE}}", esc(title)).replaceAll("{{DESIGN}}", design).replaceAll("{{THEME}}", color);
const starter = path.join(here, "../assets/starter");
const write = (rel, text, { overwrite = false } = {}) => {
  const f = path.join(dir, rel);
  if (fs.existsSync(f) && !overwrite) { console.log(`${rel} already exists; left as it is`); return; }
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, text);
  console.log(`wrote ${rel}`);
};

const index = path.join(dir, "index.html");
const present = () => {
  write("present.html", fill(fs.readFileSync(path.join(starter, "present.html"), "utf8")));
  write("assets/js/present.js", fill(fs.readFileSync(path.join(starter, "present.js"), "utf8")));
  write("assets/css/present.css", fill(fs.readFileSync(path.join(starter, "present.css"), "utf8")));
};
if (presentOnly) {
  if (!fs.existsSync(index) || !/_kit\/review-kit\.js/.test(fs.readFileSync(index, "utf8"))) console.log("warning: index.html is not on the kit yet; the presentation reads assets/js/unit.js");
  present();
  if (fs.existsSync(index) && !/href="present\.html"/.test(fs.readFileSync(index, "utf8"))) console.log('next: link present.html from the page (a "Present" button in the top bar)');
  process.exit(0);
}
if (fs.existsSync(index) && keep) { fs.copyFileSync(index, path.join(dir, "index-old.html")); console.log("saved the old page as index-old.html"); }
write("index.html", fill(fs.readFileSync(path.join(starter, "index.html"), "utf8")), { overwrite: true });
write("assets/js/unit.js", fs.readFileSync(path.join(here, "../assets/unit.starter.js"), "utf8"));
write(`assets/js/${design}.js`, fill(fs.readFileSync(path.join(starter, "design.js"), "utf8")));
write(`assets/css/${design}.css`, fill(fs.readFileSync(path.join(starter, "design.css"), "utf8")));
present();
if (!fs.existsSync(path.join(dir, "assets/fonts/fonts.css"))) console.log(`next: python3 -I scripts/get-fonts.py ${path.relative(process.cwd(), path.join(dir, "assets/fonts"))} "Display Family:wght@700" "Reading Family:wght@400;700"`);
