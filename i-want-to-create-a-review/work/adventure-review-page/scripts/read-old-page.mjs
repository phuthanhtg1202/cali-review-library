#!/usr/bin/env node
/* Loads an old unit page's own scripts in a sandbox and prints what they put on window, so you can see
   where its words, grammar, stories and questions live before you write unit.js.

   node read-old-page.mjs <unit-dir>                       list the globals with a short shape of each
   node read-old-page.mjs <unit-dir> DINO_DATA.grammar     print one global (or a path inside it) as JSON
   node read-old-page.mjs <unit-dir> --questions DINO_QUESTIONS [--out q.json]
        map a question bank to the PEA_UNIT question format (mode mc | tf | blank | scramble) and print or save it

   Only the page's own local scripts run. Network, timers and the DOM are stubbed out. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const [dirArg, ...rest] = process.argv.slice(2);
if (!dirArg) { console.error("usage: read-old-page.mjs <unit-dir> [path] [--questions path] [--out file]"); process.exit(2); }
const dir = path.resolve(dirArg);
const flag = (name) => { const i = rest.indexOf(name); return i >= 0 ? rest.splice(i, 2)[1] : null; };
const qPath = flag("--questions");
const out = flag("--out");
const entry = flag("--entry") || "index.html";
const want = rest[0];

const html = fs.readFileSync(path.join(dir, entry), "utf8");
const files = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1])
  .filter((src) => !/^(?:https?:)?\/\//.test(src) && !/_final-review|_adventure|_kit|review-kit|review-games-data/.test(src))
  .map((src) => path.resolve(dir, src.split(/[?#]/)[0]));
const inline = [...html.matchAll(/<script(?![^>]*\ssrc=)(?![^>]*type="(?:application\/json|text\/template|module))[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).filter((c) => c.trim());

const noop = () => {};
const fake = () => new Proxy(function () {}, {
  get: (_, k) => (k === Symbol.toPrimitive ? () => "" : k === Symbol.iterator ? () => [][Symbol.iterator]() : k === "length" ? 0 : k === "then" || typeof k === "symbol" ? undefined : fake()),
  apply: () => fake(), construct: () => fake(), set: () => true,
});
const box = {
  console: { log: noop, warn: noop, error: noop, info: noop, debug: noop }, setTimeout: noop, setInterval: noop, clearTimeout: noop, clearInterval: noop,
  addEventListener: noop, removeEventListener: noop, requestAnimationFrame: noop, localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
  sessionStorage: { getItem: () => null, setItem: noop }, navigator: { userAgent: "", language: "en" }, location: { hash: "", href: "http://localhost/", search: "", pathname: "/" },
  matchMedia: () => ({ matches: false, addEventListener: noop }), getComputedStyle: () => fake(), speechSynthesis: fake(), SpeechSynthesisUtterance: function () {},
  Audio: function () { return fake(); }, Image: function () { return fake(); }, fetch: () => new Promise(noop), URL, URLSearchParams,
  MutationObserver: function () { return { observe: noop, disconnect: noop }; }, IntersectionObserver: function () { return { observe: noop, disconnect: noop }; },
  ResizeObserver: function () { return { observe: noop, disconnect: noop }; }, CustomEvent: function () {}, Event: function () {}, HTMLElement: function () {}, Element: function () {},
  history: { replaceState: noop, pushState: noop }, innerWidth: 1280, innerHeight: 800, performance: { now: () => 0 },
  scrollTo: noop, scroll: noop, structuredClone: (v) => JSON.parse(JSON.stringify(v)), HTMLVideoElement: function () {}, HTMLAudioElement: function () {},
  HTMLCanvasElement: function () {}, Node: function () {}, alert: noop, confirm: () => false, open: noop, dispatchEvent: noop, devicePixelRatio: 1,
};
box.window = box; box.self = box; box.globalThis = box;
box.document = new Proxy({ readyState: "loading", addEventListener: noop, querySelector: () => fake(), querySelectorAll: () => [], getElementById: () => fake(), createElement: () => fake(), body: fake(), documentElement: fake(), head: fake() },
  { get: (t, k) => (k in t ? t[k] : fake()), set: () => true });
vm.createContext(box);
const before = new Set(Object.keys(box));
for (const code of [...files.map((f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "")), ...inline]) {
  try { vm.runInContext(code, box, { timeout: 4000 }); } catch (e) { console.error(`(a script stopped early: ${String(e.message).slice(0, 90)})`); }
}
const globals = Object.fromEntries(Object.keys(box).filter((k) => !before.has(k)).map((k) => [k, box[k]]));
const at = (p) => p.split(".").reduce((v, k) => (v == null ? v : v[k]), globals);
const shape = (v, depth = 0) => {
  if (Array.isArray(v)) return `[${v.length}] ${v.length ? shape(v[0], depth + 1) : ""}`;
  if (v && typeof v === "object") return depth > 1 ? "{…}" : `{${Object.keys(v).slice(0, 14).map((k) => `${k}${depth < 1 ? ": " + shape(v[k], depth + 1) : ""}`).join(", ")}}`;
  return typeof v === "string" ? JSON.stringify(v.slice(0, 40)) : String(typeof v);
};

const shuffleless = (list) => list.filter((v) => v != null && v !== ""); // keep the order; the page shuffles options itself
const plainText = (s) => String(s ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
function mapQuestion(q, i) {
  const pick = (...keys) => { for (const k of keys) if (q[k] != null && q[k] !== "") return q[k]; return undefined; };
  const prompt = plainText(pick("prompt", "question", "q", "text", "stem"));
  let answer = pick("answer", "correct", "a", "key", "solution");
  let options = pick("options", "choices", "answers", "opts");
  if (Array.isArray(options)) options = options.map((o) => plainText(typeof o === "object" ? o.text ?? o.label ?? o.value : o));
  // QUESTION_BANK style: distractors may be a note like "movie theater; post office - why they are wrong".
  let distractors = q.distractors ?? q.wrong ?? q.wrongAnswers;
  if (typeof distractors === "string") distractors = distractors.split(/\s+[-–—]\s+/)[0].split(/\s*[;|]\s*/).filter(Boolean);
  if (!Array.isArray(options) && Array.isArray(distractors) && distractors.length) options = shuffleless([q.correct ?? q.answer, ...distractors]).map((o) => plainText(typeof o === "object" ? o.text ?? o.label ?? o.value : o));
  if (Array.isArray(options)) options = options.map((o) => (o.split(" ").length <= 3 ? o.replace(/[.]$/, "") : o));
  if (Array.isArray(answer)) answer = answer.join(" ");
  if (typeof answer === "number" && Array.isArray(options)) answer = options[answer];
  answer = plainText(answer);
  const words = pick("tokens", "words", "pieces", "parts");
  let accepted = pick("accept", "accepted", "alternatives");
  if (typeof accepted === "string") accepted = accepted.split(/\s*[;|/]\s*/).filter(Boolean);
  const kind = String(pick("mode", "format", "kind", "type") || "").toLowerCase();
  let mode = "mc";
  if (/scramble|order|build|arrange/.test(kind) || (Array.isArray(words) && !options)) mode = "scramble";
  else if (/fill|blank|type|write|spell|input|gap/.test(kind) && !options) mode = "blank";
  else if (!options || !options.length) mode = "blank";
  if (mode === "mc" && options && options.length === 2 && options.map((o) => o.toLowerCase()).sort().join() === "false,true") mode = "tf";
  const lessonRaw = pick("lesson", "lesson_page", "lessonPage", "unit", "group", "section");
  const lessonMatch = lessonRaw == null ? null : String(lessonRaw).match(/(?:lesson|^l)\s*(\w+)/i);
  const lesson = lessonRaw == null ? "mix" : lessonMatch ? lessonMatch[1] : String(lessonRaw);
  const out = { id: String(pick("id") ?? `q${i + 1}`), lesson, mode, prompt, answer };
  if (mode === "mc") out.options = options.includes(answer) ? options : [answer, ...options];
  if (mode === "blank") out.accept = [...new Set([answer, ...(Array.isArray(accepted) ? accepted : [])].map((a) => plainText(a)))];
  if (mode === "scramble") out.words = (words || answer.split(/\s+/)).map(String);
  for (const [k, keys] of Object.entries({ image: ["image", "img", "picture"], passage: ["passage", "reading", "context"], hint: ["hint", "clue", "tip"], speak: ["speak", "audio", "say"] })) {
    const v = pick(...keys); if (typeof v === "string" && v.trim()) out[k] = k === "passage" ? plainText(v) : v;
  }
  return out;
}

if (qPath) {
  const list = at(qPath);
  if (!Array.isArray(list)) { console.error(`${qPath} is not an array (found ${shape(list)})`); process.exit(1); }
  const mapped = list.map(mapQuestion);
  const counts = mapped.reduce((m, q) => ((m[`${q.lesson}/${q.mode}`] = (m[`${q.lesson}/${q.mode}`] || 0) + 1), m), {});
  console.error(`mapped ${mapped.length} questions:`, counts);
  const odd = mapped.filter((q) => (q.options || []).some((o) => o.length > 40) || !q.answer);
  if (odd.length) console.error(`check by hand (long option or no answer): ${odd.map((q) => q.id).join(", ")}`);
  const json = JSON.stringify(mapped, null, 1);
  if (out) fs.writeFileSync(out, json + "\n"); else console.log(json);
} else if (want) {
  console.log(JSON.stringify(at(want), null, 1));
} else {
  console.log(`scripts run: ${files.map((f) => path.relative(dir, f)).join(", ")}${inline.length ? ` + ${inline.length} inline` : ""}`);
  for (const [k, v] of Object.entries(globals)) if (typeof v !== "function") console.log(`${k}: ${shape(v)}`);
}
