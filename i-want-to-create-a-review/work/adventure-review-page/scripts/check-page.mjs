#!/usr/bin/env node
/* Checks the design principles that code can see in a review page's own files, and lists other units' designs.

   node check-page.mjs <unit-dir>     viewport, kit load order, local fonts, full-screen landing, reduced motion,
                                      skip link, back link, PeaPage contract, repetition against other units,
                                      and the presentation mode (present.html on the shared slideshow: load order, ids, theme variables, link,
                                      big pictures: immersive, covers, files large enough)
   node check-page.mjs --list [dir]   every kit unit's design record (dir defaults to public/reviews)

   Errors break a principle; warnings are worth a look. Looks and layout still need a person (verification.md). */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const argv = process.argv.slice(2);
const readUnit = (unitDir) => {
  const f = path.join(unitDir, "assets/js/unit.js");
  if (!fs.existsSync(f)) return null;
  try { const b = { window: {} }; b.window = b; vm.createContext(b); vm.runInContext(fs.readFileSync(f, "utf8"), b); return b.PEA_UNIT || b.PEA_ADVENTURE || null; } catch { return null; }
};
/* [width, height] of a webp, png or jpeg from its own header; null when it cannot be read */
function imageSize(file) {
  let b; try { b = fs.readFileSync(file); } catch { return null; }
  if (b.length < 30) return null;
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") {
    const kind = b.toString("latin1", 12, 16);
    if (kind === "VP8X") return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
    if (kind === "VP8L") { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >>> 14) & 0x3fff) + 1]; }
    return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  }
  if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.readUInt16BE(0) === 0xffd8) for (let i = 2; i + 9 < b.length;) {
    if (b[i] !== 0xff) return null;
    const m = b[i + 1]; if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}
/* Zoo Rescue was built before unit.js; its design is recorded here */
const ZOO = { concept: "dive into a sunny zoo, then missions to rescue animals", navigation: "one-row adventure map with picture stops", signature: "colour-block sentence builder, piece-by-piece grammar slides, cages that open in the final mission", fonts: ["Grandstander", "Andika"], palette: ["#174a32", "#ffc83d", "#23874a", "#ff8a96", "#1a86ae"], motifs: ["stickers", "mission map", "cages"] };
function designs(reviews, skip) {
  const out = { "eu1-unit6-zoo-rescue": ZOO };
  for (const d of fs.readdirSync(reviews).sort()) {
    const u = path.join(reviews, d);
    if (u === skip || d === "eu1-unit6-zoo-rescue") continue;
    const html = path.join(u, "index.html");
    if (!fs.existsSync(html) || !/_kit\/review-kit\.js/.test(fs.readFileSync(html, "utf8"))) continue;
    out[d] = readUnit(u)?.design || { concept: "(no design record)" };
  }
  return out;
}

if (argv[0] === "--list") {
  const reviews = path.resolve(argv[1] || "public/reviews");
  for (const [d, x] of Object.entries(designs(reviews))) {
    console.log(`${d}\n  concept:    ${x.concept || "-"}\n  navigation: ${x.navigation || "-"}\n  signature:  ${x.signature || "-"}\n  fonts:      ${(x.fonts || []).join(", ") || "-"}\n  palette:    ${(x.palette || []).join(" ") || "-"}\n  motifs:     ${(x.motifs || []).join(", ") || "-"}\n`);
  }
  process.exit(0);
}

const dir = path.resolve(argv[0] || ".");
const errors = [], warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);
const htmlFile = path.join(dir, "index.html");
if (!fs.existsSync(htmlFile)) { console.log("✗ index.html is missing"); process.exit(1); }
const html = fs.readFileSync(htmlFile, "utf8");
const scripts = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
const styles = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"|<link[^>]*href="([^"]+)"[^>]*rel="stylesheet"/g)].map((m) => m[1] || m[2]);
const own = (p) => !/^(?:https?:)?\/\//.test(p) && !p.startsWith("../");
const read = (p) => { const f = path.join(dir, p.split(/[?#]/)[0]); return fs.existsSync(f) ? fs.readFileSync(f, "utf8") : null; };

/* head */
if (!/<meta[^>]+name="viewport"[^>]+width=device-width/.test(html)) err("index.html", "needs <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">");
if (!/<html[^>]+lang="en"/.test(html)) warn("index.html", "set <html lang=\"en\"> (Vietnamese text gets lang=\"vi\")");
if (!/<title>[^<]{3,}<\/title>/.test(html)) err("index.html", "needs a <title>");
if (html.includes("{{")) err("index.html", "a {{placeholder}} was left in the page");

/* load order */
const order = ["assets/js/unit.js", "review-games-data.js", "../_final-review/games.js", "../_kit/review-kit.js"];
const at = order.map((s) => scripts.indexOf(s));
order.forEach((s, i) => { if (at[i] < 0) err("index.html", `does not load ${s}`); });
for (let i = 1; i < order.length; i++) if (at[i] >= 0 && at[i - 1] >= 0 && at[i] < at[i - 1]) err("index.html", `${order[i - 1]} must load before ${order[i]}`);
const design = scripts.filter((s) => own(s) && !order.includes(s) && /^assets\/js\//.test(s));
if (!design.length) err("index.html", "no design script of the unit's own (assets/js/<design>.js) after the kit");
else if (scripts.indexOf(design[design.length - 1]) < at[3]) err("index.html", "the design script must load after ../_kit/review-kit.js");
for (const css of ["../_final-review/games.css", "../_kit/games-theme.css"]) if (!styles.includes(css)) err("index.html", `does not load ${css}`);
if (styles.includes("../_kit/games-theme.css") && styles.indexOf("../_kit/games-theme.css") < styles.indexOf("../_final-review/games.css")) err("index.html", "games-theme.css must load after games.css");
if (/auto\.js/.test(html)) err("index.html", "loads the old auto.js; kit pages place the games themselves");

/* offline: no web fonts, CDN or other sites */
const outside = [...scripts, ...styles].filter((p) => /^(?:https?:)?\/\//.test(p));
outside.forEach((p) => err("index.html", `loads ${p} from another site; pages must work offline`));
const ownCss = styles.filter(own), ownJs = scripts.filter(own);
const cssText = ownCss.map((p) => read(p) || "").join("\n"), jsText = ownJs.map((p) => read(p) || "").join("\n");
ownCss.forEach((p) => { if (read(p) == null) err("index.html", `${p} does not exist`); });
ownJs.forEach((p) => { if (read(p) == null) err("index.html", `${p} does not exist`); });
for (const m of (cssText + html).matchAll(/@import\s+url\(["']?(https?:[^"')]+)|url\(["']?(https?:\/\/[^"')]+)/g)) err("css", `refers to ${m[1] || m[2]}; keep fonts and pictures local`);
if (/fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr|unpkg\.com|cdnjs/.test(html + cssText + jsText)) err("files", "mentions a font or code CDN; serve everything from the unit folder");

/* fonts */
const fontsCss = styles.find((p) => /fonts\.css$/.test(p));
if (!fontsCss) warn("fonts", "no assets/fonts/fonts.css; system fonts look the same on every unit");
else {
  const fc = read(fontsCss) || "";
  const files = [...fc.matchAll(/url\(["']?([^"')]+)/g)].map((m) => m[1]);
  files.forEach((f) => { if (!fs.existsSync(path.join(dir, path.dirname(fontsCss), f))) err("fonts", `${f} named in ${fontsCss} does not exist`); });
  if (!/vietnamese/i.test(fc)) warn("fonts", "fonts.css has no Vietnamese subset; Vietnamese text falls back to another font");
}

/* landing, motion, access */
if (!/data-pea=["']landing["']/.test(html + jsText)) err("landing", 'no element with data-pea="landing"');
if (!/100(?:s|d|l)?vh/.test(cssText)) err("landing", "no 100svh / 100dvh / 100vh in the unit's CSS; the landing must fill the first screen");
else if (!/100(?:s|d)vh/.test(cssText)) warn("landing", "uses 100vh only; add 100svh so phone toolbars do not cut the landing");
if (!/prefers-reduced-motion/.test(cssText + jsText)) err("motion", "no prefers-reduced-motion rule; motion must stop for children who need it");
{ /* calm motion: nothing on the page loops forever (no blinking, pulsing, bouncing or glowing) */
  const loops = [...cssText.matchAll(/animation[^;{}]*\binfinite\b/g)].length;
  if (loops) warn("motion", `${loops} animation${loops > 1 ? "s" : ""} in the unit's CSS loop forever; keep motion calm: fades, one gentle slide, an outline on the item being called`); }
if (!/class="[^"]*skip|href="#[a-z][^"]*"[^>]*>\s*Skip/i.test(html)) warn("access", "no skip link to the main content");
if (!/:focus-visible|:focus\b/.test(cssText)) warn("access", "no :focus-visible style; keyboard users cannot see where they are");
if (!/review-library|Review Library/i.test(html + jsText)) warn("navigation", "no link back to the Review Library");
if (!/lang=\\?["']vi\\?["']/.test(html + jsText)) warn("bilingual", 'no lang="vi" text; Vietnamese support should be on the page');
if (!/window\.PeaPage\s*=/.test(jsText)) err("contract", "the design script does not set window.PeaPage (smoke-page.cjs needs it)");
if (/window\.PEA_ADVENTURE|_adventure\//.test(html + jsText)) warn("files", "still mentions the old _adventure engine");

/* presentation mode: present.html on the shared slideshow (../_kit/present-kit.js + present-base.css), linked from the page, local */
{
  const pf = path.join(dir, "present.html");
  if (!fs.existsSync(pf)) err("present", "no present.html; every page needs its presentation mode (new-page.mjs --present-only, references/present.md)");
  else {
    const ph = fs.readFileSync(pf, "utf8");
    const ps = [...ph.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
    const pst = [...ph.matchAll(/<link[^>]*href="([^"]+)"/g)].map((m) => m[1]);
    const pimg = [...ph.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
    [...ps, ...pst].filter((x) => /^(?:https?:)?\/\//.test(x)).forEach((x) => err("present", `present.html loads ${x} from another site`));
    [...ps, ...pst, ...pimg].filter((x) => !/^(?:https?:)?\/\//.test(x) && !/^(?:data|#)/.test(x))
      .forEach((x) => { if (!fs.existsSync(path.join(dir, x.split(/[?#]/)[0]))) err("present", `present.html uses ${x}, which is missing`); });
    if (!/href="present\.html/.test(html + jsText)) err("present", "the review page has no link to present.html (a Present button in the top bar)");
    if (!/<meta[^>]+name="viewport"/.test(ph)) err("present", "present.html needs a viewport meta");
    if (!ps.includes("../_kit/present-kit.js")) {
      /* Zoo Rescue was built before the shared slideshow and still runs its own */
      warn("present", "present.html runs its own slideshow, not ../_kit/present-kit.js; move it onto the shared one when the page is next rebuilt");
    } else {
      const porder = ["assets/js/unit.js", "../_kit/review-kit.js", "../_kit/present-kit.js", "assets/js/present.js"];
      const pat = porder.map((s) => ps.indexOf(s));
      porder.forEach((s, i) => { if (pat[i] < 0) err("present", `present.html does not load ${s}`); });
      for (let i = 1; i < porder.length; i++) if (pat[i] >= 0 && pat[i - 1] >= 0 && pat[i] < pat[i - 1]) err("present", `${porder[i - 1]} must load before ${porder[i]} in present.html`);
      const cb = pst.indexOf("../_kit/present-base.css"), cu = pst.indexOf("assets/css/present.css");
      if (cb < 0) err("present", "present.html does not load ../_kit/present-base.css (the slideshow's layout)");
      if (cu < 0) err("present", "present.html does not load assets/css/present.css (the unit's look)");
      if (cb >= 0 && cu >= 0 && cu < cb) err("present", "../_kit/present-base.css must load before assets/css/present.css");
      const ids = ["pvStart", "pvShow", "pvStage", "pvWhere", "pvTrail", "pvCount", "pvPrev", "pvNext", "pvVi", "pvAuto", "pvMapBtn", "pvFull", "pvExit", "pvMap", "pvMapBody", "pvMissions", "pvResume"];
      const lost = ids.filter((id) => !new RegExp(`id="${id}"`).test(ph));
      if (lost.length) err("present", `present.html is missing the slideshow's ids: ${lost.join(", ")} (copy the markup from the starter)`);
      if (!/class="pv-start-card"/.test(ph)) warn("present", "present.html has the older start screen: put the title, line and start buttons in .pv-start-card and the keys in details.pv-keys-box (see the starter)");
      const barIds = ["pvBarBtn", "pvBarShow", "pvMini"].filter((id) => !new RegExp(`id="${id}"`).test(ph));
      if (barIds.length) warn("present", `present.html has no ${barIds.join(", ")}: the kit adds them, but the starter's markup places the slide-bar button in the tools`);
      if (!/data-start="0"/.test(ph)) err("present", 'present.html has no start button (data-start="0")');
      const pjs = read("assets/js/present.js") || "";
      if (!/PeaPresent\.start\(/.test(pjs)) err("present", "assets/js/present.js does not call window.PeaPresent.start({ ... })");
      const pcss = read("assets/css/present.css") || "";
      /* calm motion: the user found springy, pulsing and flashing slides tiring (principles.md, Motion) */
      if (!/calm\s*:\s*true/.test(pjs)) warn("motion", "the presentation does not set calm: true in PeaPresent.start; new units use calm motion (fades only)");
      /* big pictures (present.md, Big pictures): full height beside the words, a full-screen opening, files large enough */
      if (!/immersive\s*:\s*true/.test(pjs)) warn("pictures", "the presentation does not set immersive: true, so its pictures stay small on the class screen");
      if (!/covers\s*:\s*\{/.test(pjs)) warn("pictures", "the presentation has no covers: open each lesson on a full-screen picture with an exciting title");
      const coverPics = [...((/covers\s*:\s*\{([\s\S]*?)\n\s*\},/.exec(pjs) || [, ""])[1]).matchAll(/image\s*:\s*["']([^"']+)["']/g)].map((x) => x[1]);
      const shown = new Set(), small = (rel, w, h) => { const s = imageSize(path.join(dir, rel)); return s && (s[0] < w || s[1] < h) ? `${rel.replace("assets/img/", "")} ${s[0]}x${s[1]}` : ""; };
      const smallCovers = [...new Set(coverPics)].map((x) => small(x, 1200, 675)).filter(Boolean);
      if (smallCovers.length) warn("pictures", `cover pictures too small for the whole screen (1600x900 or more is best): ${smallCovers.join(", ")}`);
      const walk = (x) => { if (typeof x === "string") { if (/^assets\/img\/.+\.(webp|png|jpe?g)$/.test(x)) shown.add(x); } else if (x && typeof x === "object") Object.values(x).forEach(walk); };
      ((readUnit(dir) || {}).lessons || []).forEach((L) => walk([(L.words || []).map((w) => w.image), L.story, ((L.grammar || {}).slides || []).map((g) => g.image)]));
      const smallPics = [...shown].map((x) => small(x, 700, 700)).filter(Boolean);
      if (smallPics.length) warn("pictures", `${smallPics.length} word, story or grammar picture(s) under 700 px, blurry at full height (1200x900 is best): ${smallPics.slice(0, 6).join(", ")}${smallPics.length > 6 ? ", …" : ""}`);
      if (!/["']?structure["']?\s*[,\]]/.test(pjs) && !/structure\s*\(/.test(pjs)) warn("grammar", "no structure piece in the presentation flow; show each grammar step's general structure and arrows (present.md)");
      ["--display", "--read", "--bg", "--ink", "--main", "--good", "--bad", "--c-ask", "--c-be", "--c-who", "--c-key"].forEach((v) => {
        if (!new RegExp(`${v}\\s*:`).test(pcss)) err("present", `assets/css/present.css does not set ${v}`);
      });
      const tints = (/tints\s*:\s*\[([^\]]*)\]/.exec(pjs) || [, '"t1","t2","t3","t4","t5","t6"'])[1].match(/["'][^"']+["']/g) || [];
      const big = (/bigTint\s*:\s*["']([^"']+)["']/.exec(pjs) || [, "big"])[1];
      [...tints.map((x) => x.slice(1, -1)), big].forEach((n) => { if (!pcss.includes(`[data-tint="${n}"]`)) err("present", `assets/css/present.css has no [data-tint="${n}"] palette (named in present.js)`); });
      if (/\{\{|HERO\.webp/.test(ph + pjs + pcss)) err("present", "the presentation still has starter placeholders ({{...}} or HERO.webp)");
      if (/replace these with the unit's world/.test(pcss)) warn("present", "assets/css/present.css still has the starter's plain look; give the slides the unit's own")
      /* variety: each lesson its own running order, and not another unit's (references/present.md 3) */
      const flowLines = (src) => { const m = /flow\s*:\s*\{([\s\S]*?)\n\s*\},/.exec(src || ""); if (!m) return null;
        return [...m[1].matchAll(/["']?(\w+)["']?\s*:\s*\[([^\]]*)\]/g)].map((x) => ({ id: x[1], items: (x[2].match(/["'][^"']+["']/g) || []).map((t) => t.slice(1, -1)) })); };
      const mine = flowLines(pjs);
      if (!mine || !mine.length) warn("present", "present.js sets no flow, so every lesson runs the same plain order; give each lesson its own (references/present.md 3)");
      else {
        const lessons = mine.filter((l) => l.id !== "big" && l.id !== "default"), key = (l) => l.items.join(" ");
        lessons.forEach((l, k) => lessons.slice(k + 1).forEach((m) => { if (key(l) === key(m)) warn("present", `lessons ${l.id} and ${m.id} run in the same order`); }));
        const wordWays = new Set(lessons.map((l) => (l.items.find((t) => /^(words|words-a|words-b|board)\b/.test(t)) || "").replace(/^words-[ab]/, "words")));
        if (lessons.length > 2 && wordWays.size < 3) warn("present", "the lessons show their words in fewer than 3 ways (words:reveal, :listen, :act, :spell, :zoom, board, peek...)");
        const GAMES = /^(flash|mystery|guess|spin|teams|missing|peek)$/;
        const kindsNames = [...((/kinds\s*:\s*\{([\s\S]*)\n\s*\},/.exec(pjs) || [, ""])[1].matchAll(/\n\s+(\w+)\s*\(\s*P\b/g))].map((x) => x[1]);
        const gamesUsed = new Set(mine.flatMap((l) => l.items.map((t) => t.split(":")[0])).filter((t) => GAMES.test(t)));
        if (gamesUsed.size < 2) warn("present", "fewer than 2 different games in the presentation (flash, mystery, guess, spin, teams, missing, peek)");
        if (!kindsNames.length) warn("present", "no slide kind of the unit's own (kinds); one tied to the theme makes this presentation unlike the others");
        for (const d of fs.readdirSync(path.dirname(dir)).sort()) {
          const other = path.join(path.dirname(dir), d);
          if (other === dir) continue;
          const theirs = flowLines(fs.existsSync(path.join(other, "assets/js/present.js")) ? fs.readFileSync(path.join(other, "assets/js/present.js"), "utf8") : "");
          if (!theirs) continue;
          const same = lessons.filter((l) => theirs.some((t) => t.id !== "big" && key(t) === key(l)));
          if (same.length) warn("present", `lesson ${same.map((l) => l.id).join(", ")} runs in the same order as a lesson of ${d}`);
        }
      }
    }
    if (!/fonts\.css/.test(ph)) warn("present", "present.html does not load the unit's fonts.css; slides should look like the page");
  }
}

/* the teacher turned down coloured stripes along one edge of a card or tab as an AI look */
{
  const stripe = /border-(?:left|right|top)\s*:\s*(?:[4-9]|\d{2,})px\s+solid\s+(?!transparent)[^;]+/g;
  const hits = (cssText.match(stripe) || []);
  if (hits.length) warn("look", `${hits.length} coloured edge stripe(s), e.g. "${hits[0].trim()}"; the teacher reads these as an AI look`);
}

/* repetition against other units */
const me = readUnit(dir)?.design;
if (!me) warn("design", "unit.js has no design record; others cannot avoid repeating this page");
else {
  const words = (s) => new Set(String(s || "").toLowerCase().match(/[a-z]{4,}/g) || []);
  const STOP = new Set(["with", "then", "that", "this", "from", "into", "each", "page", "screen", "plus", "lesson", "lessons", "unit", "review", "games", "word", "words", "over", "fills", "full"]);
  const share = (a, b) => [...words(a)].filter((w) => !STOP.has(w) && words(b).has(w));
  for (const [d, o] of Object.entries(designs(path.dirname(dir), dir))) {
    if ((me.fonts || [])[0] && (o.fonts || []).map((f) => f.toLowerCase()).includes(me.fonts[0].toLowerCase())) warn("design", `display font ${me.fonts[0]} is also used by ${d}`);
    const nav = share(me.navigation, o.navigation), con = share(me.concept, o.concept);
    if (nav.length >= 2) warn("design", `navigation sounds like ${d}'s (${nav.join(", ")})`);
    if (con.length >= 3) warn("design", `concept sounds like ${d}'s (${con.join(", ")})`);
  }
}

if (warnings.length) console.log(`! ${warnings.length} warning(s)\n- ${warnings.join("\n- ")}`);
if (errors.length) { console.log(`✗ ${errors.length} error(s)\n- ${errors.join("\n- ")}`); process.exit(1); }
console.log(`✓ page checks passed (${ownJs.length} scripts, ${ownCss.length} stylesheets of its own)`);
