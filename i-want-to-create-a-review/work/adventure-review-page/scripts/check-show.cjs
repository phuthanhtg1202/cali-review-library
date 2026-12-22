#!/usr/bin/env node
/* Opens a unit's presentation in a real browser and checks what the stub-DOM smoke test cannot see.

   node check-show.cjs <unit-dir>                  both checks, at 1366x768 and 1920x1080
   node check-show.cjs <unit-dir> --size 1366x768  one size (or several, with commas)
   node check-show.cjs <unit-dir> --look           measure the slides only
   node check-show.cjs <unit-dir> --taps           tap through the games only
   node check-show.cjs <unit-dir> --all            every warning (the first 20 otherwise)
   node check-show.cjs <unit-dir> --shots 37:4,79 [--to dir]   pictures of slides (slide:step) to look at

   Look: every slide at every step: text outside the stage or its plan quarter, name labels on top of each other, low
   contrast, slides shrunk below 80%, and book parts (reading, song, chant, listening, writing) that no slide shows.
   Taps: the tapped mystery box is the one that opens, wrong answers can be tried again, Next still works, and so on.
   ✗ is a fault (exit 1). ! is worth a look: contrast is estimated, and a picture behind text is taken as dark. */
const fs = require("fs"), path = require("path"), http = require("http");
let chromium;
try { ({ chromium } = require("playwright")); } catch { console.log("no playwright here: this check was not run; say so in the report"); process.exit(2); }

const argv = process.argv.slice(2), opt = (n) => { const i = argv.indexOf(n); return i < 0 ? null : argv[i + 1]; };
const dir = argv[0] && path.resolve(argv[0]);
if (!dir || !fs.existsSync(path.join(dir, "present.html"))) { console.log("usage: node check-show.cjs <unit-dir with present.html> [--size WxH,…] [--look | --taps | --shots n:step,…]"); process.exit(1); }
const unit = path.basename(dir), root = path.dirname(dir);
const sizes = (opt("--size") || "1366x768,1920x1080").split(",").map((s) => s.split("x").map(Number));
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const server = http.createServer((q, r) => {
  const f = path.join(root, path.normalize(decodeURIComponent(q.url.split("?")[0])));
  if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
});
const faults = [], notes = [];

/* runs in the page: one slide at one step */
async function measure([i, f]) {
  PeaPresent.show.go(i, f);
  await Promise.all([...document.querySelectorAll(".pv-stage img")].map((x) => (x.complete ? 0 : x.decode().catch(() => 0))));
  for (let k = 0; k < 3; k++) await new Promise((r) => requestAnimationFrame(r));
  const box = (e) => e.getBoundingClientRect(), st = box(document.querySelector(".pv-stage")), sl = document.querySelector(".pv-slide");
  const lum = (c) => { const m = c.match(/[\d.]+/g).map(Number), g = m.slice(0, 3).map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return [g[0] * 0.2126 + g[1] * 0.7152 + g[2] * 0.0722, m[3] === undefined ? 1 : m[3]]; };
  const cut = [], low = [], tags = [];
  document.querySelectorAll(".pv-stage *").forEach((e) => {
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
    const R = box(e), t = e.textContent.trim().replace(/\s+/g, " ").slice(0, 40);
    if (!R.width) return;
    const q = e.closest(".pv-quad"), A = q ? box(q) : st;
    if (R.bottom > A.bottom + 3 || R.top < A.top - 3 || R.right > A.right + 3 || R.left < A.left - 3) cut.push(t);
    let p = e, bg = null;
    while (p && p !== document.documentElement) {
      const [l, a] = lum(getComputedStyle(p).backgroundColor);
      if (a > 0.6) { bg = l; break; }
      if (["is-imm", "pv-quad", "pv-storyall", "pv-cover"].some((c) => p.classList.contains(c))) { bg = 0.02; break; }
      p = p.parentElement;
    }
    if (bg === null) bg = 0.9;
    const c = lum(getComputedStyle(e).color)[0], ratio = (Math.max(c, bg) + 0.05) / (Math.min(c, bg) + 0.05);
    if (ratio < 3) low.push(`“${t}” ${ratio.toFixed(1)}`);
    if (e.classList.contains("pv-tile-name")) tags.push([R, t]);
  });
  const over = [];
  tags.forEach(([a, s], x) => tags.slice(x + 1).forEach(([b, t]) => { if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 8 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 8) over.push(`“${s}” and “${t}”`); }));
  return { i, f, cut, low, over, zoom: Number(sl.style.zoom || 1), text: sl.textContent.replace(/\s+/g, " ") };
}

async function open(browser, [width, height], scale = 1) {
  const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  p.on("pageerror", (e) => faults.push(`page error: ${String(e).slice(0, 140)}`));
  await p.goto(`http://127.0.0.1:${server.address().port}/${unit}/present.html`);
  /* the blurred picture behind a slide is slow to draw: the measuring runs leave the blur out, the pictures keep it */
  await p.addStyleTag({ content: `*{animation:none!important;transition:none!important}${argv.includes("--shots") ? "" : ".pv-backdrop{filter:none!important}"}` });
  await p.evaluate(() => PeaPresent.show.go(0));
  return p;
}

async function look(browser, size, first) {
  const pages = await Promise.all([0, 1, 2].map(() => open(browser, size)));
  const slides = await pages[0].evaluate(() => PeaPresent.show.slides.map((s) => ({ ch: s.ch, steps: s.steps, label: s.label })));
  const jobs = slides.flatMap((s, i) => Array.from({ length: s.steps }, (_, f) => [i, f])), res = [];
  let next = 0;
  await Promise.all(pages.map(async (p) => { while (next < jobs.length) { const j = jobs[next++]; res.push(await p.evaluate(measure, j)); } }));
  const by = {};
  res.sort((a, b) => a.i - b.i || a.f - b.f).forEach((r) => {
    const s = by[r.i] || (by[r.i] = { cut: new Set(), low: new Set(), over: new Set(), zoom: 1 });
    ["cut", "low", "over"].forEach((k) => r[k].forEach((x) => s[k].add(x)));
    s.zoom = Math.min(s.zoom, r.zoom);
  });
  Object.entries(by).forEach(([i, s]) => {
    const at = `${size.join("x")} slide ${Number(i) + 1} (${slides[i].label})`, few = (x) => [...x].slice(0, 3).join(", ");
    if (s.cut.size) faults.push(`${at}: text cut off: ${few(s.cut)}`);
    if (s.over.size) notes.push(`${at}: labels touch: ${few(s.over)}`);
    if (s.low.size) notes.push(`${at}: low contrast: ${few(s.low)}`);
    if (s.zoom < 0.8) notes.push(`${at}: shrunk to ${Math.round(s.zoom * 100)}%; make it smaller in its own CSS`);
  });
  if (first) {
    const lessons = await pages[0].evaluate(() => PEA_UNIT.lessons.map((L) => ({ id: L.id, title: L.title, parts: ["reading", "forum", "letter", "report", "song", "chant", "listening", "listen", "writing"].filter((k) => L[k]).map((k) => {
      const out = [], walk = (x) => { if (typeof x === "string") { if (x.length > 9 && !/^assets\//.test(x) && !/[àáảãạăâđèéẻẽẹêìíỉĩịòóỏõọôơùúủũụưỳýỷỹỵ]/i.test(x)) out.push(x); } else if (x && typeof x === "object") Object.entries(x).forEach(([n, v]) => { if (!/^(title|note|source|how|image)/.test(n) || k === "song") walk(v); }); };
      walk(L[k]); return { k, say: out };
    }) })));
    const plain = (t) => t.replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]/gi, "").replace(/\s+/g, " ").toLowerCase().trim();
    lessons.forEach((L, k) => {
      const mine = slides.map((s, i) => i).filter((i) => slides[i].ch === k), quiz = (i) => ["Quick check", "Today’s plan"].includes(slides[i].label);
      const text = plain(res.filter((r) => slides[r.i].ch === k && !quiz(r.i)).map((r) => r.text).join(" "));
      console.log(`  lesson ${L.id}: ${mine.length} slides, ${mine.reduce((n, i) => n + slides[i].steps, 0)} clicks  ${L.title}`);
      L.parts.forEach(({ k: part, say }) => { if (say.length && !say.some((x) => text.includes(plain(x)))) notes.push(`lesson ${L.id} has a ${part} that no slide shows; at most it is behind Show passage (present.md, The book's own parts)`); });
    });
  }
  await Promise.all(pages.map((p) => p.close()));
}

async function taps(browser) {
  const p = await open(browser, [1366, 768]), done = [];
  const slides = await p.evaluate(() => PeaPresent.show.slides.map((s) => ({ label: s.label, steps: s.steps })));
  const all = (l) => slides.map((s, i) => (s.label === l ? i : -1)).filter((i) => i >= 0);
  const go = (i, f = 0) => p.evaluate(([a, b]) => PeaPresent.show.go(a, b), [i, f]);
  const at = () => p.evaluate(() => `${PeaPresent.show.pos.i}.${PeaPresent.show.pos.f}`), $ = (s) => p.locator(s);
  const has = (l, c) => l.evaluate((e, k) => e.classList.contains(k), c), apos = (t) => t.replace(/'/g, "’");
  const ok = (name, i, good) => { if (good) done.push(name); else faults.push(`slide ${i + 1}: ${name}`); };
  /* tap until the step changes: wrong ones must stay on the slide, the right one moves on */
  const until = async (here, sel, max) => { for (let n = 0; n < max && (await at()) === here; n++) await $(sel).first().click(); return (await at()) !== here; };
  const inOrder = async (i, rounds) => {
    for (let k = 0; k < rounds; k++) {
      for (let c = 0; c < 200 && (await at()) === `${i}.${2 * k}`; c++) await $(".pv-mixed .pv-chip").nth(c % (await $(".pv-mixed .pv-chip").count())).click();
      if ((await at()) !== `${i}.${2 * k + 1}`) return false;
      await p.keyboard.press("Space");
    }
    return true;
  };
  const test = async (label, max, fn) => { for (const i of all(label).slice(0, max)) { try { await go(i); await fn(i, slides[i].steps); } catch (e) { faults.push(`slide ${i + 1} (${label}): ${String(e).split("\n")[0].slice(0, 120)}`); } } };

  await test("Mystery boxes", 9, async (i, steps) => {
    const n = (steps - 1) / 2, order = [...Array(n).keys()].reverse();
    let good = true;
    for (let k = 0; k < n; k++) { const b = $(".pv-box").nth(order[k]); await b.click(); good = good && (await has(b, "is-open")) && (await $(".pv-box.is-open").count()) === k + 1; if (k % 2) await b.click(); }
    ok("the tapped mystery box opens", i, good);
    await go(i); await p.keyboard.press("Space"); ok("Next still opens a box", i, (await at()) === `${i}.1`);
  });
  await test("Spin the wheel", 1, async (i) => { const seen = new Set(); for (let k = 0; k < 12; k++) { await $(".pv-wheel-wrap").click(); seen.add(await $(".pv-wheel li.is-pick").evaluate((e) => [...e.parentNode.children].indexOf(e))); } ok("the wheel stops by chance", i, seen.size > 1); });
  await test("Odd one out", 9, async (i, steps) => { let good = true; for (let k = 0; k < steps / 2; k++) { good = (await until(`${i}.${2 * k}`, ".pv-tile[data-tap]", 5)) && good; await p.keyboard.press("Space"); } ok("odd one out", i, good); });
  await test("Yes or no?", 9, async (i, steps) => { let good = true; for (let k = 0; k < steps / 2; k++) { good = (await until(`${i}.${2 * k}`, ".pv-yn-b[data-tap]", 3)) && good; await p.keyboard.press("Space"); } ok("yes or no", i, good); });
  await test("Point to it", 9, async (i) => ok("point to it", i, await until(`${i}.0`, ".pv-tile[data-tap]", 20)));
  await test("Match", 9, async (i, steps) => {
    const names = await p.evaluate(() => { const o = {}; PEA_UNIT.lessons.flatMap((l) => l.words || []).forEach((w) => (o[w.image] = o[w.image] || []).push(w.word)); return o; });
    const words = await $(".pv-match-words li").evaluateAll((a) => a.map((x) => x.textContent.replace(/^\s*\d+/, "").trim()));
    const src = await $(".pv-tile img").evaluateAll((a) => a.map((x) => x.getAttribute("src")));
    for (let r = words.length - 1; r >= 0; r--) { await $(".pv-match-words li").nth(r).click(); await $(".pv-tile").nth(src.findIndex((s) => (names[s] || []).some((w) => apos(w) === apos(words[r])))).click(); }
    ok("match in any order", i, (await at()) === `${i}.${steps - 1}`);
  });
  await test("Make a sentence", 9, async (i, steps) => ok("words tapped in order make the sentence", i, await inOrder(i, steps / 2)));
  await test("Quick check", 99, async (i) => {
    if (await $(".pv-options").count()) { const moved = await until(`${i}.0`, ".pv-options li[data-tap]", 5); ok("a question has one right answer", i, moved && (await $(".is-right").count()) === 1); }
    else if (await $(".pv-mixed").count()) ok("a question's words tapped in order", i, await inOrder(i, 1));
  });
  await test("What’s missing?", 9, async (i) => { await go(i, 1); await $(".pv-tile").last().click(); ok("the tapped picture hides", i, await has($(".pv-tile").last(), "is-gone")); });
  await test("All the words", 9, async (i) => { await $(".pv-tile").last().click(); ok("the board opens any picture", i, await has($(".pv-tile").last(), "is-lit")); });
  await test("Say it in English", 9, async (i) => { await $(".pv-recall li").last().click(); ok("any line can be opened", i, (await $(".pv-recall li").last().locator(".pv-recall-en").count()) === 1); });
  await test("The whole story", 1, async (i) => { await $(".pv-storyall-grid>li").nth(1).click(); ok("any story panel", i, (await at()) === `${i}.2`); });
  await test("Guess the word", 1, async (i) => { const b = $("button.pv-letterbox").nth(1); await b.click(); ok("any letter box", i, (await $(".pv-letterbox").nth(1).textContent()) !== ""); });
  await test("Team challenge", 1, async (i) => { for (const k of [1, 1, 0]) await $(".pv-plus").nth(k).click(); ok("points go up and down", i, (await $(".pv-points").first().textContent()) === "1"); });
  await p.close();
  console.log(`  taps: ${done.length} passed (${[...new Set(done)].join("; ")})`);
}

(async () => {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const browser = await chromium.launch(), only = ["--look", "--taps", "--shots"].find((x) => argv.includes(x));
  try {
    if (only === "--shots") {
      const to = path.resolve(opt("--to") || "shots"); fs.mkdirSync(to, { recursive: true });
      const p = await open(browser, sizes[0], 1);
      for (const s of String(opt("--shots")).split(",")) { const [n, f] = s.split(":").map(Number); await p.evaluate(([a, b]) => PeaPresent.show.go(a - 1, b), [n, f || 0]); await p.waitForTimeout(400); await p.screenshot({ path: path.join(to, `slide-${n}-${f || 0}.png`) }); }
      console.log(`pictures in ${to}`);
    } else {
      console.log(unit);
      await Promise.all([...(only === "--taps" ? [] : sizes.map((s, k) => look(browser, s, k === 0))), ...(only === "--look" ? [] : [taps(browser)])]);
    }
  } finally { await browser.close(); server.close(); }
  /* the parts no slide shows come first; long lists are cut unless --all */
  notes.sort((a, b) => (b.startsWith("lesson") ? 1 : 0) - (a.startsWith("lesson") ? 1 : 0));
  const show = argv.includes("--all") ? notes.length : 20;
  notes.slice(0, show).forEach((x) => console.log(`! ${x}`));
  if (notes.length > show) console.log(`! … and ${notes.length - show} more (--all prints them)`);
  [...new Set(faults)].forEach((x) => console.log(`✗ ${x}`));
  if (only !== "--shots") console.log(faults.length ? `✗ ${new Set(faults).size} fault(s)` : `✓ show checked in the browser${notes.length ? `, ${notes.length} to look at` : ""}`);
  process.exit(faults.length ? 1 : 0);
})().catch((e) => { console.log(`✗ ${e.stack || e}`); process.exit(1); });
