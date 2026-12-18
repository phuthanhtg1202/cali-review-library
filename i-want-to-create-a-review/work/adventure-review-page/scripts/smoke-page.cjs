#!/usr/bin/env node
/* Render every screen of a review page without a browser, through its window.PeaPage contract.
   Usage: node smoke-page.cjs public/reviews/UNIT
   Loads the page's scripts in index.html order into a permissive stub DOM, then:
   - renders every view in PeaPage.views() and every question through PeaPage.question(q)
   - opens every lesson's grammar slides through PeaPage.deck and draws each slide (and each answer)
   - loads present.html the same way and draws every slide of the shared slideshow at every step, with what it reads aloud
   - fails on text that shows a bug (undefined, NaN, [object, {placeholder}), on a thrown error,
     on an image path that has no file, and on a missing required landmark (data-pea=...). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = path.resolve(process.argv[2] || ".");
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1]);
const fail = []; const warn = [];

function el(id = "") {
  const kids = {};
  const e = {
    id, innerHTML: "", textContent: "", hidden: false, value: "", disabled: false, dataset: {}, style: { setProperty() {}, removeProperty() {} },
    classList: { _s: new Set(), add(...c) { c.forEach((x) => this._s.add(x)); }, remove(...c) { c.forEach((x) => this._s.delete(x)); }, toggle(c, on) { const v = on === undefined ? !this._s.has(c) : on; v ? this._s.add(c) : this._s.delete(c); return v; }, contains(c) { return this._s.has(c); } },
    setAttribute(k, v) { this[`attr:${k}`] = String(v); }, getAttribute(k) { return this[`attr:${k}`] ?? null; }, removeAttribute() {},
    addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; },
    querySelector() { return el(); }, querySelectorAll() { return []; }, closest() { return null; },
    appendChild(c) { return c; }, append() {}, prepend() {}, remove() {}, insertAdjacentHTML() {}, replaceChildren() {},
    focus() {}, blur() {}, scrollIntoView() {}, scrollTo() {}, getBoundingClientRect() { return { top: 0, left: 0, width: 800, height: 600, bottom: 600, right: 800 }; },
    animate() { return { finished: Promise.resolve(), cancel() {} }; },
    children: [], childNodes: [], parentNode: null, offsetWidth: 800, offsetHeight: 600, clientWidth: 800, clientHeight: 600,
  };
  return e;
}
function makeCtx() {
const els = {};
const document = {
  getElementById: (id) => (els[id] ||= el(id)), querySelector: (s) => (/^#[\w-]+$/.test(s) ? document.getElementById(s.slice(1)) : el()), querySelectorAll: () => [],
  createElement: () => el(), createElementNS: () => el(), createTextNode: () => el(), createDocumentFragment: () => el(),
  addEventListener() {}, removeEventListener() {}, body: el("body"), documentElement: el("html"), head: el("head"), readyState: "complete", hidden: false,
};
const store = {};
const ctx = {
  console, document, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0, cancelAnimationFrame() {},
  localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
  location: { hash: "", pathname: "/smoke/", href: "http://smoke/" }, history: { replaceState() {}, pushState() {} },
  matchMedia: () => ({ matches: false, addEventListener() {}, addListener() {} }), addEventListener() {}, removeEventListener() {},
  scrollTo() {}, innerWidth: 1280, innerHeight: 800, navigator: { userAgent: "smoke" }, FormData: class { getAll() { return []; } get() { return null; } },
  IntersectionObserver: class { observe() {} unobserve() {} disconnect() {} }, ResizeObserver: class { observe() {} disconnect() {} },
  structuredClone: (x) => JSON.parse(JSON.stringify(x)), Math, JSON, Date, Promise, Set, Map, Array, Object, String, Number, RegExp, Error,
};
ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx;
vm.createContext(ctx);
return ctx;
}
const ctx = makeCtx();

function load(ctx, scripts, page) {
  for (const src of scripts) {
    if (/^https?:/.test(src)) { fail.push(`${page}: script from the web: ${src} (keep every file local)`); continue; }
    const file = path.join(dir, src);
    if (!fs.existsSync(file)) { fail.push(`${page}: missing script: ${src}`); continue; }
    try { vm.runInContext(fs.readFileSync(file, "utf8"), ctx, { filename: src }); }
    catch (e) { fail.push(`${page}: ${src} threw while loading: ${e.message}`); }
  }
}
load(ctx, scripts, "index.html");
const P = ctx.PeaPage, K = ctx.PeaKit;
if (!K) fail.push("window.PeaKit is missing (load ../_kit/review-kit.js before the design script)");
if (!P) fail.push("window.PeaPage is missing: the design script must set window.PeaPage = { views, render, question }");

const BAD = [/\bundefined\b/, /\bNaN\b/, /\[object /, /\{(n|total|word|vi)\}/, /\bnull\b(?![-\w])/];
const imgs = new Set(); let landmarks = new Set();
function look(where, out) {
  if (typeof out !== "string") { fail.push(`${where}: render did not return a string`); return; }
  const text = out.replace(/<[^>]+>/g, " ");
  for (const re of BAD) { const m = text.match(re) || out.match(/(?:src|href|data-say)="[^"]*(undefined|NaN|null)[^"]*"/); if (m) { fail.push(`${where}: shows "${m[0].trim()}"`); break; } }
  for (const m of out.matchAll(/\bsrc="([^"]+)"/g)) imgs.add(m[1]);
  for (const m of out.matchAll(/data-pea="([a-z-]+)"/g)) landmarks.add(m[1]);
}
let views = [], qn = 0, slideN = 0;
if (P && K) {
  try { views = P.views(); } catch (e) { fail.push(`PeaPage.views() threw: ${e.message}`); }
  for (const v of views) { try { look(`view ${v}`, P.render(v)); } catch (e) { fail.push(`view ${v} threw: ${e.message}`); } }
  /* also open each view the way a tap does, when the design offers show(view) */
  if (typeof P.show === "function") for (const v of views) { if (v === "landing") continue; try { P.show(v, { scroll: false }); } catch (e) { fail.push(`opening ${v} threw: ${e.message}`); } }
  if (typeof P.question !== "function") fail.push("PeaPage.question(q) is missing");
  else for (const q of K.questions()) { qn++; try { look(`question ${q.id}`, P.question(q)); } catch (e) { fail.push(`question ${q.id} threw: ${e.message}`); } }
  /* grammar slides: open each lesson's deck and draw every slide, answers shown too */
  for (const L of K.lessons) {
    const n = K.slides ? K.slides.of(L.id).length : 0;
    if (!n) continue;
    if (!P.deck || typeof P.deck.open !== "function") { fail.push("the unit has grammar slides but PeaPage.deck is missing (set it to the deck from PeaKit.slides.deck)"); break; }
    try {
      P.deck.open(L.id);
      for (let i = 0; i < n; i++) {
        if (i) P.deck.move(i);
        look(`lesson ${L.id} slide ${i + 1}`, P.deck.el.innerHTML);
        const sl = P.deck.state.list[i];
        if (sl && sl.ask) { P.deck.reveal(); look(`lesson ${L.id} slide ${i + 1} answer`, P.deck.el.innerHTML); }
        slideN++;
      }
      P.deck.close();
    } catch (e) { fail.push(`lesson ${L.id} slides threw: ${e.message}`); }
  }
  for (const q of K.questions()) {
    if (!K.judge(q, q.answer)) fail.push(`question ${q.id}: its own answer is not judged right`);
    if (q.mode === "mc" && !(q.options || []).includes(q.answer)) fail.push(`question ${q.id}: answer is not among the options`);
  }
}
for (const m of html.matchAll(/data-pea="([a-z-]+)"/g)) landmarks.add(m[1]);

/* presentation mode: every slide of the shared slideshow (../_kit/present-kit.js) at every step, and what it reads aloud */
let presentSlides = 0, presentSteps = 0;
const presentFile = path.join(dir, "present.html");
if (!fs.existsSync(presentFile)) fail.push("no present.html: every page needs its presentation mode (node new-page.mjs <unit> --title … --present-only, references/present.md)");
else {
  const phtml = fs.readFileSync(presentFile, "utf8");
  const pscripts = [...phtml.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1]);
  if (!/href="present\.html"/.test(html) && !/present\.html/.test(scripts.map((s) => { const f = path.join(dir, s); return fs.existsSync(f) && !/^\.\.\//.test(s) ? fs.readFileSync(f, "utf8") : ""; }).join("\n"))) fail.push("the review page has no link to present.html (a Present button in the top bar)");
  for (const m of phtml.matchAll(/<img[^>]*\bsrc="([^"]+)"/g)) imgs.add(m[1]);
  if (!pscripts.includes("../_kit/present-kit.js")) warn.push("present.html runs its own slideshow, not ../_kit/present-kit.js, so its slides were not walked");
  else {
    const pctx = makeCtx();
    load(pctx, pscripts, "present.html");
    const PP = pctx.PeaPresent, A = PP && PP.show;
    if (!PP) fail.push("present.html: window.PeaPresent is missing (load ../_kit/present-kit.js after ../_kit/review-kit.js)");
    else if (!A || !A.slides) fail.push("present.html: assets/js/present.js did not call window.PeaPresent.start({ ... })");
    else {
      const parts = {};
      A.slides.forEach((s, i) => {
        parts[s.part] = (parts[s.part] || 0) + 1;
        for (let f = 0; f < s.steps; f++) {
          const where = `present slide ${i + 1} (${s.part}: ${s.label}) step ${f + 1}`;
          try { look(where, s.render({ f, fresh: true })); } catch (e) { fail.push(`${where} threw: ${e.message}`); }
          try { const t = s.speak(f); if (/undefined|NaN|\[object/.test(String(t ?? ""))) fail.push(`${where} says "${t}"`); } catch (e) { fail.push(`${where} speech threw: ${e.message}`); }
          presentSteps++;
        }
        presentSlides++;
      });
      try { A.go(0); A.next(); A.back(); A.go(A.slides.length - 1); } catch (e) { fail.push(`present.html: moving through the slides threw: ${e.message}`); }
      for (const need of ["cover", "words", "check", "grammar", "end"]) if (!parts[need]) fail.push(`present.html: no ${need} slides in the running order`);
      if (A.chapters.length !== K.lessons.length + 1) fail.push(`present.html: ${A.chapters.length} chapters for ${K.lessons.length} lessons (one per lesson, then the big review)`);
    }
  }
}
for (const need of ["landing", "lesson", "vocab", "grammar", "practice", "review", "bank", "games"]) if (!landmarks.has(need)) fail.push(`no data-pea="${need}" anywhere: every page needs this part`);
for (const src of imgs) { if (/^(https?:|data:)/.test(src)) continue; if (!fs.existsSync(path.join(dir, src))) fail.push(`missing picture: ${src}`); }

if (warn.length) console.log("note: " + warn.join("\nnote: "));
if (fail.length) { console.error(`✗ smoke failed (${fail.length}):\n- ` + [...new Set(fail)].join("\n- ")); process.exit(1); }
console.log(`✓ smoke passed: ${views.length} views, ${qn} questions, ${slideN} slides, presentation ${presentSlides} slides / ${presentSteps} steps, ${imgs.size} pictures, landmarks ${[...landmarks].sort().join(" ")}`);
