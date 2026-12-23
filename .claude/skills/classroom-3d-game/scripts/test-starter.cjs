/* Runs the starter modules in a real browser with a unit's real questions.
   node test-starter.cjs <repo-root> <vendor-folder> <part> [screenshot-folder]
   part: rules (no browser), solo, teams, units. They share nothing, so run them at the same time. */
const http = require("http"), fs = require("fs"), path = require("path"), assert = require("assert");
const { chromium } = require("playwright");
const [root, vendor] = process.argv.slice(2, 4).map((p) => path.resolve(p)), part = process.argv[4], shots = process.argv[5] && path.resolve(process.argv[5]);
if (!["rules", "solo", "teams", "units"].includes(part)) { console.error("part must be rules, solo, teams or units"); process.exit(2); }
const starter = path.join(__dirname, "../starter");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const server = http.createServer((q, r) => {
  const p = decodeURIComponent(new URL(q.url, "http://x").pathname);
  const [base, rest] = p.startsWith("/_3d/bench/") ? [starter, p.slice(11) || "index.html"] : p.startsWith("/_3d/vendor/") ? [vendor, p.slice(12)] : [path.join(root, "public/reviews"), p.slice(1)];
  const f = path.join(base, rest);
  if (!f.startsWith(base) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
});
async function rules() {
  const load = async (f) => import("data:text/javascript;base64," + fs.readFileSync(path.join(starter, f)).toString("base64"));
  const { createRules, secondsFor } = await load("rules.js"), { createDeck, readQuestions } = await load("questions.js");
  const qs = Array.from({ length: 8 }, (_, i) => ({ id: "q" + i, kind: "mc", prompt: "p", options: ["a", "b"], answer: "a" }));
  const seen = [], d = createDeck(qs); for (let i = 0; i < 8; i++) seen.push(d.draw().id);
  assert.equal(new Set(seen).size, 8); console.log("ok  no question repeats before all are seen");
  const r = createRules({ deck: createDeck(qs), teams: ["A", "B"], rounds: 6 }); r.next(); const first = r.state.q.id, ids = [];
  for (let i = 0; i < 5; i++) { r.reveal(); if (i) r.mark(0, true); r.next(); ids.push(r.state.q.id); }
  assert.equal(ids.indexOf(first), 3); console.log("ok  a question no team got right comes back four questions later");
  const run = (order) => { const g = createRules({ deck: createDeck(qs), teams: ["A", "B"] }); for (let i = 0; i < 3; i++) { g.next(); g.reveal(); g.mark(0, true); } g.next(); g.reveal(); order.forEach((t) => g.mark(t, true)); return g.state.teams.map((t) => t.steps); };
  assert.deepEqual(run([0, 1]), [4, 2]); assert.deepEqual(run([1, 0]), [4, 2]); console.log("ok  the order the teacher marks teams changes nothing");
  assert(secondsFor(qs[0], "slow") > secondsFor(qs[0], "fast"));
  const calm = createRules({ deck: createDeck(qs), speed: "off" }); calm.next(); calm.tick(9999); assert.equal(calm.state.phase, "question"); console.log("ok  with the clock off, time never runs out");
  global.window = {}; for (const u of units()) { (0, eval)(fs.readFileSync(path.join(root, "public/reviews", u, "review-games-data.js"), "utf8")); const all = readQuestions(window.PEA_REVIEW_GAMES); assert(all.length >= 20 && all.every((q) => q.options.includes(q.answer))); console.log("ok ", all.length, "usable questions in", u); }
}
const units = () => fs.readdirSync(path.join(root, "public/reviews")).filter((d) => fs.existsSync(path.join(root, "public/reviews", d, "review-games-data.js")));
(async () => {
  if (part === "rules") return rules();
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  const url = `http://127.0.0.1:${server.address().port}/_3d/bench/index.html`;
  const browser = await chromium.launch();
  const problems = [];
  const open = async (query, size = { width: 1280, height: 720 }, extra = {}) => {
    const page = await (await browser.newContext({ viewport: size, ...extra })).newPage();
    page.on("pageerror", (e) => problems.push(e.message));
    page.on("console", (m) => { if (["error", "warning"].includes(m.type()) && !/GPU stall|favicon|404/.test(m.text())) problems.push(m.text()); });
    await page.goto(`${url}?${query}`); await page.waitForFunction(() => window.__bench);
    return page;
  };
  const ok = (name) => console.log("ok  " + name);
  const st = (p, f) => p.evaluate(f);
  const shot = (p, n) => shots && (fs.mkdirSync(shots, { recursive: true }), p.screenshot({ path: path.join(shots, n + ".png") }));

  let p;
  if (part === "solo") {
  p = await open("teams=1&rounds=3");
  await p.evaluate(() => { const q = __bench.rules.state.q; document.querySelector(`[data-o="${q.options.indexOf(q.answer)}"]`).click(); });
  assert.equal(await st(p, () => __bench.rules.state.teams[0].steps), 1);
  await p.waitForFunction(() => __bench.climbers[0].position.distanceTo(__bench.spot(0, 1)) < 1e-6, null, { timeout: 20000 }); ok("a right answer climbs one step and lands exactly on it");
  await p.keyboard.press("Enter");
  await p.evaluate(() => { const q = __bench.rules.state.q; document.querySelector(`[data-o="${q.options.findIndex((o) => o !== q.answer)}"]`).click(); });
  assert.equal(await st(p, () => __bench.rules.state.teams[0].steps), 1);
  assert(await st(p, () => __bench.debris.active()) > 0); ok("a wrong answer keeps the place and crumbles the rock");
  await shot(p, "solo-wrong");
  await p.keyboard.press("Enter");
  await p.click("#pause"); const a = await st(p, () => __bench.rules.state.left); await p.waitForTimeout(700);
  assert.equal(await st(p, () => __bench.rules.state.left), a); ok("pause stops the clock");
  await p.click("#pause"); await p.waitForFunction((v) => __bench.rules.state.left < v, a); ok("and it runs again");
  await st(p, () => __bench.rules.tick(999));
  assert.deepEqual(await st(p, () => [__bench.rules.state.phase, __bench.rules.state.teams[0].result]), ["reveal", false]); ok("time running out shows the answer");
  await p.keyboard.press("Enter"); assert.equal(await st(p, () => __bench.rules.state.phase), "over"); ok("the game ends after its last question");
  await p.waitForTimeout(300); const mem = await st(p, () => __bench.stage.info());
  for (let i = 0; i < 3; i++) await st(p, () => __bench.start());
  await p.waitForTimeout(300); const mem2 = await st(p, () => __bench.stage.info());
  assert.deepEqual([mem2.geometries, mem2.textures], [mem.geometries, mem.textures]); assert.equal(await st(p, () => __bench.rules.state.round), 1); ok("three restarts start clean and leak nothing");
  console.log("    drawing cost", mem2);
  await p.waitForFunction(() => __bench.debris.active() === 0, null, { timeout: 60000 }); ok("the debris goes away");

  p = await open("teams=1", undefined, { reducedMotion: "reduce" });
  await p.evaluate(() => { const q = __bench.rules.state.q; document.querySelector(`[data-o="${q.options.indexOf(q.answer)}"]`).click(); });
  assert(await st(p, () => __bench.climbers[0].position.distanceTo(__bench.spot(0, 1)) < 1e-6)); ok("reduced motion moves without the jump");
  }
  if (part === "teams") {
  p = await open("teams=4&rounds=12");
  for (let i = 0; i < 4; i++) {
    await p.click("#show"); assert.equal(await st(p, () => __bench.rules.state.phase), "reveal");
    await p.click('[data-m="0"]'); if (i % 2) await p.click('[data-m="1"]'); if (i === 3) { await p.click('[data-m="3"]'); await p.waitForTimeout(1500); await shot(p, "teams-reveal"); }
    await p.click("#next");
  }
  assert.deepEqual(await st(p, () => __bench.rules.state.teams.map((t) => t.steps)), [4, 2, 0, 2]); ok("teams are marked one by one; a team far behind climbs two");
  await p.waitForTimeout(1200); await shot(p, "teams-question");
  for (const [w, h] of [[1366, 768], [1920, 1080], [390, 844], [844, 390]]) {
    await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(150);
    const bad = await st(p, () => { const c = document.getElementById("card"), r = c.getBoundingClientRect(), h = document.querySelector(".hud").getBoundingClientRect(); return [r.left < 0 || r.right > innerWidth || r.bottom > innerHeight, c.scrollWidth > c.clientWidth, h.bottom > r.top && innerHeight > 500]; });
    assert.deepEqual(bad, [false, false, false], `layout at ${w}x${h}: ${bad}`);
    const seen = await st(p, () => { __bench.rig.snap(); const cam = __bench.stage.camera; cam.updateMatrixWorld(); const card = document.getElementById("card").getBoundingClientRect().top;
      return __bench.climbers.map((c) => [0.05, 1.2].every((y) => { const v = c.position.clone(); v.y += y; v.project(cam); const X = (v.x + 1) / 2 * innerWidth, Y = (1 - v.y) / 2 * innerHeight; return X > 0 && X < innerWidth && Y > 0 && Y < card; })); });
    assert.deepEqual(seen, [true, true, true, true], `every team in view at ${w}x${h}: ${seen}`);
    if (w === 390) await shot(p, "phone");
  }
  ok("the question card fits a laptop, a class screen and a phone both ways, and no team is ever hidden");

  }
  if (part === "units") for (const u of units()) {
    p = await open(`unit=${u}`); console.log("ok  opens with", u); await p.close();
  }
  assert.deepEqual(problems, []); ok("no errors or warnings in the browser");
  await browser.close(); server.close();
})().catch((e) => { console.error("FAILED", e.message); process.exit(1); });
