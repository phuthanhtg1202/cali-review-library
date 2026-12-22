#!/usr/bin/env node
/* Checks a review page's content file (assets/js/unit.js, window.PEA_UNIT) before anyone opens it:
   required fields, every picture file exists, builder rows cover every choice, block markup parses,
   the kit's own judge accepts every answer, the big review has enough questions, the design record is filled in,
   and the palette is readable and this unit's own. Page rules (load order, fonts, landing) are check-page.mjs.
   Errors stop the build; warnings are worth a look.

   node check-unit.mjs <unit-dir> */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const dir = path.resolve(process.argv[2] || ".");
const errors = [], warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const unitFile = path.join(dir, "assets/js/unit.js");
if (!fs.existsSync(unitFile)) { console.log(`✗ ${path.relative(process.cwd(), unitFile)} is missing`); process.exit(1); }
const box = { window: {} };
box.window = box;
vm.createContext(box);
try { vm.runInContext(fs.readFileSync(unitFile, "utf8"), box, { filename: "unit.js" }); }
catch (e) { console.log(`✗ unit.js does not run: ${e.message}`); process.exit(1); }
const C = box.PEA_UNIT || box.PEA_ADVENTURE;
if (!C) { console.log("✗ unit.js does not set window.PEA_UNIT"); process.exit(1); }
if (!box.PEA_UNIT) warnings.push("unit.js: sets the old window.PEA_ADVENTURE; rename it to window.PEA_UNIT");
/* the kit's own judging, so a question passes here only if the page will accept its answer */
let KIT = null;
const kitFile = path.resolve(dir, "../_kit/review-kit.js");
if (fs.existsSync(kitFile)) {
  Object.assign(box, { localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, location: { pathname: dir } });
  try { vm.runInContext(fs.readFileSync(kitFile, "utf8"), box, { filename: "review-kit.js" }); KIT = box.PeaKit; } catch (e) { errors.push(`kit: review-kit.js does not run: ${e.message}`); }
} else errors.push("kit: public/reviews/_kit/review-kit.js is missing");

const seenImages = new Set();
const image = (where, src, { optional = false } = {}) => {
  if (!src) { if (!optional) err(where, "picture missing"); return; }
  if (/^https?:/.test(src)) { warn(where, `picture is on another site (${src}); pages should work offline`); return; }
  seenImages.add(src);
  if (!fs.existsSync(path.join(dir, src.split(/[?#]/)[0]))) err(where, `picture file not found: ${src}`);
};
const text = (where, v, name) => { if (typeof v !== "string" || !v.trim()) err(where, `${name} is missing`); };
const viText = (where, v, name) => { if (typeof v !== "string" || !v.trim()) warn(where, `${name} (Vietnamese) is missing`); };

/* meta, theme, hero, guide */
text("meta", C.meta?.id, "meta.id");
text("meta", C.meta?.title, "meta.title");
text("meta", C.meta?.course, "meta.course");
const titleWords = C.meta?.titleWords || String(C.meta?.title || "").split(/\s+/);
if (titleWords.some((w) => w.length > 11)) warn("meta", "a title word is longer than 11 letters; it may not fit on phones (split it in titleWords)");
if (titleWords.length > 3) warn("meta", "more than three title words make a very tall hero; set titleWords");
const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
for (const [k, v] of Object.entries(C.theme?.colors || {})) {
  const base = typeof v === "string" ? v : v?.base;
  if (!HEX.test(String(base))) err("theme", `colour ${k} must be a hex code like #2d8b57 (got ${JSON.stringify(v)})`);
}
/* the design record: what this unit looks like, so the next unit can choose something else */
const D = C.design;
if (!D) warn("design", "no design record (concept, navigation, signature, fonts, palette, motifs); the next unit cannot tell what to avoid");
else {
  for (const k of ["concept", "navigation", "signature"]) if (typeof D[k] !== "string" || D[k].trim().length < 12) warn("design", `${k} is missing or too short to tell another designer what this page is`);
  if (!Array.isArray(D.fonts) || !D.fonts.length) warn("design", "fonts: list the families the page loads, display first");
  if (!Array.isArray(D.palette) || D.palette.length < 3) warn("design", "palette: list the page's main colours");
  else D.palette.forEach((h) => { if (!HEX.test(String(h))) err("design", `palette colour ${JSON.stringify(h)} must be a hex code`); });
}
/* colours: readable, and this unit's own (not another unit's) */
const rgbOf = (h) => { h = String(h || "").replace("#", ""); if (h.length === 3) h = [...h].map((c) => c + c).join(""); return /^[0-9a-f]{6}$/i.test(h) ? [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) : null; };
const baseOf = (v) => rgbOf(typeof v === "string" ? v : v?.base);
const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const hls = (c) => { const [r, g, b] = c.map((v) => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, l, 0]; const s = d / (1 - Math.abs(2 * l - 1)); const h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, l, s]; };
const hueGap = (a, b) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };
const near = (a, b) => { const [ah, al, as] = hls(a), [bh, bl, bs] = hls(b); return Math.abs(al - bl) < 0.12 && (hueGap(ah, bh) < 25 || (as < 0.15 && bs < 0.15)); };
const TC = C.theme?.colors || {};
const deepRgb = baseOf(TC.deep);
if (deepRgb) {
  const WHITE = [255, 255, 255], mixTo = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const ink = baseOf(TC.ink) || mixTo(deepRgb, [20, 20, 20], 0.35);
  const need = [["deep", WHITE, "white text", 7], ["accent1", ink, "dark text", 4.5], ["accent3", ink, "dark text", 3.5], ["accent2", WHITE, "white text", 3.5], ["accent4", WHITE, "white text", 3.5]];
  for (const [k, on, what, min] of need) {
    const c = baseOf(TC[k]); if (!c) continue;
    const r = contrast(c, on); if (r < min) warn("theme", `${what} on ${k} ${TC[k]?.base || TC[k]} is hard to read (contrast ${r.toFixed(1)}, aim for ${min})`);
  }
  /* other units: Zoo Rescue predates unit.js, so its palette is listed here */
  const others = { "eu1-unit6-zoo-rescue": { deep: "#174a32", accent1: "#ffc83d", accent2: "#23874a", accent3: "#ff8a96", accent4: "#1a86ae" } };
  const reviews = path.dirname(dir);
  for (const d of fs.readdirSync(reviews)) {
    const f = path.join(reviews, d, "assets/js/unit.js");
    if (path.join(reviews, d) === dir || !fs.existsSync(f)) continue;
    try { const b = { window: {} }; b.window = b; vm.createContext(b); vm.runInContext(fs.readFileSync(f, "utf8"), b); const u = b.PEA_UNIT || b.PEA_ADVENTURE; if (u?.theme?.colors) others[d] = u.theme.colors; } catch { /* not ours to check */ }
  }
  for (const [d, oc] of Object.entries(others)) {
    const od = baseOf(oc.deep); if (!od) continue;
    const sameAccents = ["accent1", "accent2", "accent3", "accent4"].filter((k) => baseOf(TC[k]) && baseOf(oc[k]) && near(baseOf(TC[k]), baseOf(oc[k]))).length;
    if (near(deepRgb, od)) warn("theme", `deep ${TC.deep?.base || TC.deep} looks like ${d}'s ${oc.deep?.base || oc.deep}; give this unit its own main colour (scripts/palette.py suggests one)`);
    else if (sameAccents >= 3) warn("theme", `${sameAccents} of 4 accents look like ${d}'s; vary them to fit this unit's theme`);
  }
}
if (!TC.deep) warn("theme", "no deep colour: the checks and the games cannot read this unit's palette");
image("hero", C.hero?.image);
text("hero", C.hero?.alt, "hero.alt");
text("hero", C.hero?.line, "hero.line");
viText("hero", C.hero?.lineVi, "hero.lineVi");
if (C.guide) { image("guide", C.guide.image); image("guide", C.guide.face, { optional: true }); }
else warn("guide", "no guide character (fine if the unit has none)");

/* lessons */
const ROLES = ["ask", "be", "who", "key", "plain"];
function markup(where, src) {
  if (typeof src !== "string" || !src.trim()) { err(where, "sentence missing"); return ""; }
  if ((src.match(/\[/g) || []).length !== (src.match(/\]/g) || []).length) { err(where, `unbalanced [ ] in ${JSON.stringify(src)}`); return ""; }
  const out = [];
  for (const m of src.matchAll(/\[([^\]]+)\]|([^\[\]]+)/g)) {
    if (m[1]) {
      for (const part of m[1].split("|")) {
        const k = part.indexOf(":");
        if (k < 1) { err(where, `block "[${m[1]}]" needs role:text, for example [who:I]`); continue; }
        const role = part.slice(0, k).trim();
        if (!ROLES.includes(role)) err(where, `unknown role "${role}" in ${JSON.stringify(src)}; use ${ROLES.join(", ")}`);
        out.push(part.slice(k + 1));
      }
    } else if (/[A-Za-z]/.test(m[2])) warn(where, `words outside blocks are shown as plain marks: ${JSON.stringify(m[2].trim())} in ${JSON.stringify(src)}`);
  }
  return out.join(" ");
}
const lessons = Array.isArray(C.lessons) ? C.lessons : [];
if (!lessons.length) err("lessons", "no lessons");
if (lessons.length > 6) warn("lessons", "more than six lessons is a lot to reach in one tap on a phone");
const ids = new Set();
lessons.forEach((L, li) => {
  const at = `lesson ${L.id ?? li + 1}`;
  const id = String(L.id ?? li + 1);
  if (ids.has(id)) err(at, "lesson id used twice"); ids.add(id);
  if (!/^[\w-]+$/.test(id)) err(at, "lesson id may only use letters, digits, - and _ (it goes in the page address)");
  text(at, L.title, "title"); viText(at, L.titleVi, "titleVi");
  image(`${at} stop`, L.stop || L.words?.[0]?.image);
  const words = L.words || [];
  if (!words.length && !L.story) warn(at, "no words and no story");
  const seen = new Set();
  words.forEach((w, i) => {
    text(`${at} word ${i + 1}`, w.word, "word"); viText(`${at} word ${i + 1}`, w.vi, "vi"); image(`${at} word "${w.word}"`, w.image);
    if (seen.has(String(w.word).toLowerCase())) warn(at, `word "${w.word}" appears twice`); seen.add(String(w.word).toLowerCase());
  });
  const G = L.grammar, steps = Array.isArray(G) ? G : G?.steps || [];
  if (!steps.length) warn(at, "no grammar steps: the lesson has no explanation");
  if (steps.length > 4) warn(at, `${steps.length} grammar steps; 3 or 4 read best`);
  steps.forEach((s, i) => {
    const w = `${at} grammar step ${i + 1}`;
    text(w, s.title, "title"); viText(w, s.titleVi, "titleVi");
    if (!s.vi && !s.en) warn(w, "no explanation (en or vi)");
    const pics = s.images || (s.image ? [s.image] : []);
    if (!pics.length) err(w, "needs image or images");
    pics.forEach((p) => image(w, p));
    if (!Array.isArray(s.examples) || !s.examples.length) warn(w, "no examples");
    (s.examples || []).forEach((e, k) => { if (!Array.isArray(e) || e.length !== 2) err(w, `example ${k + 1} must be ["English", "Tiếng Việt"]`); });
    /* the general structure: formula in slot words, then numbered arrows (from → to, why in Vietnamese) */
    if (!s.formula) warn(w, "no formula: give the general structure, e.g. \"The + job + works + at the + place.\"");
    if (G?.kind !== "talk") {
      if (!Array.isArray(s.arrows) || !s.arrows.length) warn(w, "no arrows: explain the step with 2-4 arrows [from, to, why in Vietnamese] (content.md, General structure)");
      else {
        if (s.arrows.length > 4) warn(w, `${s.arrows.length} arrows; 2-4 read best`);
        s.arrows.forEach((r, k) => { if (!Array.isArray(r) || (r.length !== 3 && !(r.length === 4 && r[3] === "x")) || r.some((x) => typeof x !== "string" || !x.trim())) err(w, `arrow ${k + 1} must be ["from", "to", "why in Vietnamese"], with "x" after it when "from" is a mistake`); });
      }
    }
  });
  /* grammar slides: every lesson with grammar steps has them, step by step, few words a slide */
  if (steps.length) {
    const SL = Array.isArray(G) ? null : G?.slides;
    if (!Array.isArray(SL) || !SL.length) err(at, "no grammar.slides: every grammar step needs its step-by-step slides (references/content.md, Grammar slides)");
    else {
      const covered = new Set();
      SL.forEach((sl, i) => {
        const w = `${at} slide ${i + 1}`;
        const k = Number(sl.step);
        if (!Number.isInteger(k) || k < 1 || k > steps.length) err(w, `step must be 1 to ${steps.length} (the grammar step it explains)`); else covered.add(k);
        (sl.images || (sl.image ? [sl.image] : [])).forEach((p) => image(w, p));
        for (const f of ["line", "line2"]) if (sl[f] != null) markup(`${w} ${f}`, sl[f]);
        if (sl.ask) { if (!sl.ask.q || !sl.ask.a) err(w, "ask needs q and a"); else { markup(`${w} ask q`, sl.ask.q); markup(`${w} ask a`, sl.ask.a); } if (!sl.aVi) warn(w, "ask has no aVi (the answer in Vietnamese)"); }
        if (sl.pair && (!Array.isArray(sl.pair) || sl.pair.length !== 2)) err(w, 'pair must be ["short", "long"]');
        if (sl.build != null) {
          if (!Array.isArray(sl.build) || !sl.build.length) err(w, "build must be a list of [markup, meaning]");
          else sl.build.forEach((b, j) => { if (!Array.isArray(b) || b.length !== 2 || !String(b[0] || "").trim()) err(w, `build piece ${j + 1} must be ["[role:text]", "nghĩa"]`); else { markup(`${w} build ${j + 1}`, b[0]); if (!String(b[1] || "").trim()) warn(w, `build piece ${j + 1} has no meaning`); } });
          if (sl.build.length > 6) warn(w, `${sl.build.length} pieces; split the sentence or use bigger pieces`);
        }
        if (!sl.line && !sl.line2 && !sl.build && !sl.ask && !sl.pair && !sl.bad) err(w, "shows no English: give line, build, pair, bad or ask");
        if (!sl.vi && !sl.build) warn(w, "no vi line");
        const words = [sl.top, sl.line, sl.line2].filter(Boolean).join(" ").replace(/\[[a-z]+:|\]|\|/g, " ").split(/\s+/).filter(Boolean).length;
        if (words > 12) warn(w, `${words} words on one slide; keep each slide to a few words`);
      });
      for (let k = 1; k <= steps.length; k++) if (!covered.has(k)) err(at, `grammar step ${k} has no slides`);
      if (!SL.some((sl) => sl.build)) warn(at, "no build slide: show at least one sentence being built piece by piece");
      if (!SL.some((sl) => sl.ask)) warn(at, "no ask slide: end with a Your turn question");
    }
  }
  if (L.builder) {
    const B = L.builder, w = `${at} builder`;
    if (!Array.isArray(B.pickers) || !B.pickers.length) err(w, "needs pickers");
    if (!Array.isArray(B.rows) || !B.rows.length) err(w, "needs rows");
    else {
      const sizes = (B.pickers || []).map((P) => (P.options || []).length);
      (B.pickers || []).forEach((P, k) => (P.options || []).forEach((o, i) => { text(w, o.label, `picker ${k + 1} option ${i + 1} label`); if (o.image) image(w, o.image); }));
      const combos = sizes.reduce((acc, n) => acc.flatMap((c) => Array.from({ length: n }, (_, i) => [...c, i])), [[]]);
      const key = (p) => (p || []).join(",");
      const have = new Set(B.rows.map((r) => key(r.pick)));
      const missing = combos.filter((c) => !have.has(key(c)));
      if (missing.length) err(w, `${missing.length} choice combination(s) have no row, e.g. pick [${missing[0]}]`);
      B.rows.forEach((r, i) => {
        if (!Array.isArray(r.pick) || r.pick.length !== sizes.length) err(w, `row ${i + 1} pick must list one index per picker`);
        markup(`${w} row ${i + 1} q`, r.q);
        if (r.a) markup(`${w} row ${i + 1} a`, r.a);
        viText(`${w} row ${i + 1}`, r.qVi, "qVi");
        if (r.image) image(`${w} row ${i + 1}`, r.image);
      });
      const noPic = B.rows.filter((r) => !r.image) && (B.pickers || []).every((P) => (P.options || []).every((o) => !o.image));
      if (noPic && B.rows.every((r) => !r.image)) warn(w, "no picture on the stage for any row");
    }
  }
  if (L.story) {
    const panels = L.story.panels || [];
    if (!panels.length) err(`${at} story`, "needs panels");
    panels.forEach((p, i) => { image(`${at} story panel ${i + 1}`, p.image); (p.lines || []).forEach((l, k) => { if (!Array.isArray(l) || l.length !== 3) err(`${at} story panel ${i + 1}`, `line ${k + 1} must be [speaker, English, Tiếng Việt]`); }); });
    if (panels.length > 6) warn(`${at} story`, "more than six panels is long for one lesson");
  }
  if (L.oops) { text(`${at} oops`, L.oops.right, "right"); if (L.oops.tip) viText(`${at} oops`, L.oops.tipVi, "tipVi"); }
  else warn(at, "no watch-out or remember box (fine if the design explains mistakes another way)");
});

/* questions */
const Q = Array.isArray(C.questions) ? C.questions : [];
if (Q.length < 20) warn("questions", `only ${Q.length} questions; the bank feels thin under 20`);
const qids = new Set();
Q.forEach((q, i) => {
  const w = `question ${q.id ?? i + 1}`;
  if (q.id && qids.has(q.id)) err(w, "id used twice"); if (q.id) qids.add(q.id);
  const lesson = String(q.lesson ?? "mix");
  if (lesson !== "mix" && !ids.has(lesson)) err(w, `lesson "${lesson}" is not a lesson id (use one of ${[...ids].join(", ")} or "mix")`);
  if (!["mc", "tf", "blank", "scramble"].includes(q.mode)) { err(w, `mode must be mc, tf, blank or scramble (got ${JSON.stringify(q.mode)})`); return; }
  text(w, q.prompt, "prompt"); text(w, q.answer, "answer");
  if (q.mode === "mc") { if (!Array.isArray(q.options) || q.options.length < 2) err(w, "mc needs at least two options"); else if (!q.options.includes(q.answer)) err(w, "answer is not one of the options"); }
  if (q.mode === "tf" && !["True", "False"].includes(q.answer)) err(w, 'tf answer must be "True" or "False"');
  if (q.mode === "scramble") {
    if (!Array.isArray(q.words) || q.words.length < 2) err(w, "scramble needs words");
    else { const n = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?“”"]/g, " ").replace(/\s+/g, " ").trim(); if (n(q.words.join(" ")) !== n(q.answer)) err(w, "words do not join up to the answer"); }
  }
  if (q.mode === "blank" && q.accept && !q.accept.includes(q.answer)) warn(w, "accept list leaves out the answer itself");
  if (KIT && !KIT.judge({ ...q }, q.mode === "scramble" ? (q.words || []) : q.answer)) err(w, "the kit does not accept this question's own answer");
  if (q.image) image(w, q.image);
});
const byGroup = {};
for (const q of Q) byGroup[String(q.lesson ?? "mix")] = (byGroup[String(q.lesson ?? "mix")] || 0) + 1;
for (const id of ids) if (!byGroup[id]) warn("questions", `no questions for lesson ${id}`);
for (const id of ids) if (byGroup[id] && !Q.some((q) => String(q.lesson) === id && (q.mode === "mc" || q.mode === "tf"))) warn("questions", `lesson ${id} has no mc or tf question, so its "Your turn" quiz is skipped`);

/* big review and the collect mission */
const prizes = C.collect?.items?.length ? C.collect.items : lessons.flatMap((L) => L.words || []).filter((w) => w.image).slice(0, 10);
if (C.collect?.items) C.collect.items.forEach((it, i) => { text(`collect item ${i + 1}`, it.word, "word"); image(`collect item "${it.word}"`, it.image); });
if (prizes.length > Q.length) err("collect", `${prizes.length} things to collect but only ${Q.length} questions`);
if (prizes.length > 12) warn("collect", `${prizes.length} things to collect make a long mission; 8 to 12 is right`);
for (const [k, v] of Object.entries(C.collect || {})) if (typeof v === "string" && /\{(?!n\}|total\}|word\}|vi\})[^}]*\}/.test(v)) err("collect", `${k} uses an unknown {placeholder}; use {n}, {total}, {word} or {vi}`);
(C.final?.stories || []).forEach((t, i) => (t.lines || []).forEach((l, k) => { if (!Array.isArray(l) || l.length !== 3) err(`final story ${i + 1}`, `line ${k + 1} must be [speaker, English, Tiếng Việt]`); }));
(C.final?.deck || []).forEach((d, i) => image(`final deck card ${i + 1}`, d.image));

/* the page's own files (load order, fonts and landing are check-page.mjs) */
if (!fs.existsSync(path.join(dir, "index.html"))) err("index.html", "missing");
if (!fs.existsSync(path.join(dir, "review-games-data.js"))) err("games", "review-games-data.js missing: run node tools/build-review-games.mjs <unit>");

const tally = `${lessons.length} lessons, ${lessons.reduce((n, L) => n + (L.words || []).length, 0)} words, ${Q.length} questions, ${seenImages.size} pictures`;
if (warnings.length) console.log(`! ${warnings.length} warning(s)\n- ${warnings.join("\n- ")}`);
if (errors.length) { console.log(`✗ ${errors.length} error(s)\n- ${errors.join("\n- ")}`); process.exit(1); }
console.log(`✓ unit.js checks passed (${tally})`);
