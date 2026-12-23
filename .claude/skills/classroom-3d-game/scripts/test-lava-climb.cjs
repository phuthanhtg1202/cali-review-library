/* Tests Lava Climb. node test-lava-climb.cjs <repo-root> <part> [screenshot-folder]
   part: rules, solo, lose, teams, wide, small, units. They share nothing: run them at the same time. */
const http = require("http"), fs = require("fs"), path = require("path"), assert = require("assert"), { pathToFileURL } = require("url");
const root = path.resolve(process.argv[2]), part = process.argv[3], shots = process.argv[4];
const pub = path.join(root, "public"), G = path.join(pub, "reviews/_3d"), ok = (t) => console.log("ok  " + t);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".glb": "model/gltf-binary", ".woff2": "font/woff2" };
const src = (f) => import("data:text/javascript;base64," + fs.readFileSync(path.join(G, f)).toString("base64"));

async function rules() {
  const { createClimb, TUNE } = await src("lava-climb/rules.js"), { createDeck } = await src("lib/questions.js");
  const qs = Array.from({ length: 30 }, (_, i) => ({ id: "q" + i, kind: "mc", passage: "", prompt: "p", options: ["a", "b"], answer: "a" }));
  const make = (o) => createClimb({ deck: createDeck(qs), ...o });
  let g = make({ players: 4 }); g.next();
  const round = (m) => { if (g.state.phase === "leap") g.go(); g.hold(); g.reveal(); m.forEach((i) => g.mark(i)); g.next(); };
  round([0, 1]); round([0, 1]); round([0]); if (g.state.phase === "leap") g.go();
  assert.deepEqual(g.state.teams.map((t) => t.worth), [1, 1, 2, 2]); ok("a team three steps behind climbs two");
  g.hold(); g.reveal(); g.mark(2); assert.equal(g.state.teams[2].steps, 2); g.mark(2); assert.equal(g.state.teams[2].steps, 0); ok("a wrong tap can be undone");
  g = make({ players: 2 }); g.next(); for (let i = 0; i < 2; i++) { g.hold(); g.reveal(); g.mark(0); g.mark(1); g.next(); }
  assert.equal(g.state.phase, "leap"); g.setLeap(0, true); g.setLeap(1, true); g.go(); g.hold(); g.reveal(); g.mark(0); g.next();
  assert.deepEqual(g.state.teams.map((t) => t.steps), [2 + TUNE.leap, 2 - TUNE.slip]); ok("a big leap wins three or slips two");
  g = make({ players: 2 }); g.next(); g.tick(999); assert.equal(g.state.phase, "hold"); const at = g.state.lava; g.tick(5); assert.equal(g.state.lava, at); ok("when time is up the lava waits for the class");
  g = make({ players: 1 }); g.next(); g.pause(); const l = g.state.lava; g.tick(3); g.answer("a"); assert.deepEqual([g.state.lava, g.state.phase], [l, "question"]); ok("pause stops the lava and the answers");
  g = make({ players: 1, speed: "off" }); g.next(); g.tick(9999); assert.equal(g.state.phase, "question"); g.answer("b"); assert(g.state.lava > TUNE.lavaStart); ok("with no clock the lava rises once per question");
  for (const players of [1, 2, 3, 4]) for (const height of [8, 12, 16]) for (const speed of ["slow", "fast", "off"]) for (let n = 0; n < 60; n++) {
    g = make({ players, height, speed }); g.next(); let guard = 0;
    while (g.state.phase !== "over" && guard++ < 5000) {
      const s = g.state;
      if (s.phase === "leap") { if (players === 1) g.setLeap(0, Math.random() < 0.5); else { s.teams.forEach((_, i) => g.setLeap(i, Math.random() < 0.5)); g.go(); } }
      else if (s.phase === "question") { g.tick(Math.random() * 6); if (s.phase === "question" && Math.random() < 0.4) players === 1 ? g.answer(Math.random() < 0.5 ? "a" : "b") : g.hold(); }
      else if (s.phase === "hold") g.reveal(); else { if (players > 1) s.teams.forEach((_, i) => Math.random() < 0.5 && g.mark(i)); g.next(); }
      s.teams.forEach((t) => assert(t.steps >= 0 && t.steps <= height && t.hearts >= 0 && t.hearts <= 3 && Number.isInteger(t.steps)));
    }
    assert.equal(g.state.phase, "over"); assert(g.winners().length >= 1);
  }
  ok("2,160 random games all end, with every score in range");
  const { UNITS } = await import("data:text/javascript;base64," + fs.readFileSync(path.join(G, "units.js")).toString("base64"));
  const have = fs.readdirSync(path.join(pub, "reviews")).filter((d) => fs.existsSync(path.join(pub, "reviews", d, "review-games-data.js"))).sort();
  assert.deepEqual(UNITS.map((u) => u.id).sort(), have); ok("units.js lists every unit that has questions");
}

async function browser() {
  const { chromium } = require("playwright");
  const server = http.createServer((q, r) => {
    const f = path.join(pub, decodeURIComponent(new URL(q.url, "http://x").pathname));
    if (!f.startsWith(pub) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const b = await chromium.launch(), bad = [];
  const sizes = { wide: [[1366, 768], [1280, 720], [1920, 1080], [1024, 768]], small: [[390, 844], [360, 640], [844, 390], [768, 1024]] }[part];
  const open = async (set = {}, size = [800, 450], extra = sizes || part === "units" ? { reducedMotion: "reduce" } : {}, query = "") => {
    const p = await (await b.newContext({ viewport: { width: size[0], height: size[1] }, ...extra })).newPage();
    p.on("pageerror", (e) => bad.push(e.message)); p.on("requestfailed", (r) => bad.push("failed " + r.url())); p.on("response", (r) => r.status() >= 400 && !/favicon/.test(r.url()) && bad.push(r.status() + " " + r.url()));
    p.on("request", (r) => { if (!/^(http:\/\/127|data:|blob:)/.test(r.url())) bad.push("outside request " + r.url()); });
    p.on("console", (m) => ["error", "warning"].includes(m.type()) && !/GPU stall|favicon|404/.test(m.text()) && bad.push(m.text()));
    await p.goto(`http://127.0.0.1:${server.address().port}/reviews/_3d/lava-climb/index.html${query || (set.unit ? `?unit=${set.unit}` : "?")}&quality=${extra.quality ?? 3}`); await p.waitForFunction(() => window.__lava, null, { timeout: 60000 });
    await p.evaluate((s) => { Object.assign(__lava.opts, s); __lava.act("menu"); }, set);
    if (!extra.live) await p.evaluate(() => __lava.stage.loop(false)); // the test moves time itself: the same on every computer, and quick
    return p;
  };
  const go = (p, s) => p.evaluate((s) => __lava.stage.advance(s, 1 / 30), s);
  const begin = async (p) => { await p.click("#start"); await p.evaluate(() => { __lava.skipIntro(); __lava.stage.advance(0.05); }); await p.waitForFunction(() => __lava.game?.state.phase === "question"); };
  const problems = []; const st = (p, f, a) => p.evaluate(f, a), S = (p) => st(p, () => JSON.parse(JSON.stringify(__lava.game.state)));
  const shot = async (p, n) => shots && (await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => { __lava.stage.draw(); r(); }))), fs.mkdirSync(shots, { recursive: true }), p.screenshot({ path: path.join(shots, n + ".png") }));
  const answer = (p, right) => p.evaluate((r) => { const q = __lava.game.state.q; document.querySelector(`[data-opt="${q.options.findIndex((o) => (o === q.answer) === r)}"]`).click(); }, right);
  const landed = async (p) => assert(await p.evaluate(() => { for (let i = 0; i < 180; i++) { if (__lava.game.state.teams.every((t, i) => !__lava.world.climbers[i].flying && __lava.world.climbers[i].group.position.distanceTo(__lava.world.spot(i, t.steps)) < 1e-6)) return true; __lava.stage.advance(1 / 30, 1 / 30); } return false; }), "a climber did not land on its ledge in six seconds");
  const sizes_ = (label) => label.match(/(\d+)x(\d+)/).slice(1).map(Number);
  /* nothing cut off: the card needs no scrolling, targets are big, every climber is in the free part of the screen */
  const fits = async (p, label) => {
    const r = await st(p, () => {
      const c = document.getElementById("card"), k = c.getBoundingClientRect(), side = k.left > innerWidth * 0.3, cam = __lava.stage.camera;
      __lava.aim(true); cam.updateMatrixWorld(); __lava.clearAir();
      const head = document.getElementById("teams").getBoundingClientRect().bottom;
      return { scroll: c.scrollHeight - c.clientHeight, wide: c.scrollWidth - c.clientWidth, k: +c.style.getPropertyValue("--k"), small: [...c.querySelectorAll("button")].filter((x) => x.getBoundingClientRect().height < 43.5).length,
        foot: c.querySelector(".foot")?.childElementCount ? k.bottom - c.querySelector(".foot").getBoundingClientRect().bottom >= -1 : true, font: parseFloat(getComputedStyle(c).fontSize), out: k.left < 0 || k.right > innerWidth || k.bottom > innerHeight,
        seen: __lava.game.state.teams.every((t, i) => [0.05, 1.5].every((y) => { const v = __lava.world.spot(i, t.steps); v.y += y; const far = v.distanceTo(cam.position); if (far > __lava.air.fogNear.value + 12) return false; v.project(cam); const X = (v.x + 1) / 2 * innerWidth, Y = (1 - v.y) / 2 * innerHeight; return X > 8 && X < (side ? k.left : innerWidth) - 8 && Y > head - 4 && Y < (side ? innerHeight : k.top); })) };
    });
    const scrollOk = r.scroll <= 1 || (r.foot && /longest/.test(label) && Math.min(...sizes_(label)) <= 390); // the made-up worst card may scroll on a phone, with its buttons in view
    assert(scrollOk && r.font >= 13 && r.wide <= 1 && !r.small && !r.out && r.seen, `${label}: ${JSON.stringify(r)}`);
  };

  if (part === "solo") {
    const p = await open({ height: 8, unit: "ff6-unit2-sports-cards" });
    await begin(p); await p.keyboard.press("p"); assert((await S(p)).paused); const a = (await S(p)).lava; await go(p, 1); assert.equal((await S(p)).lava, a); await p.keyboard.press("p"); await go(p, 0.2); assert((await S(p)).lava > a); ok("P pauses and goes on");
    const q = (await S(p)).q; await p.keyboard.press("ABCD"[q.options.indexOf(q.answer)]); assert.equal((await S(p)).teams[0].steps, 1); await landed(p); ok("keys answer, and the climber lands exactly on the next ledge");
    await go(p, 3.5); assert.equal((await S(p)).round, 2); ok("after a right answer the next question comes by itself");
    await answer(p, false); assert.equal((await S(p)).teams[0].steps, 1); await go(p, 0.3); assert(await st(p, () => __lava.world.loose()) > 0); await p.keyboard.press("Enter"); ok("a wrong answer keeps the place, drops rock, and Enter goes on");
    assert.equal((await S(p)).phase, "leap"); await p.click('[data-do="leap"]'); await answer(p, true); assert.equal((await S(p)).teams[0].steps, 4); ok("a big leap climbs three");
    for (let i = 0; i < 12 && (await S(p)).phase !== "over"; i++) { const s = await S(p); if (s.phase === "leap") await p.click('[data-do="safe"]'); if (s.phase === "question") await answer(p, true); await p.keyboard.press("Enter"); }
    let s = await S(p); assert.deepEqual([s.phase, s.end, s.teams[0].steps], ["over", "top", 8]); await landed(p); await go(p, 3); await shot(p, "solo-top"); ok("the whole game can be won, standing by the flag");
    const again = () => st(p, () => { __lava.act("again"); __lava.skipIntro(); __lava.stage.advance(0.1); __lava.stage.draw(); }); await again(); const m1 = await st(p, () => __lava.stage.info()); for (let i = 0; i < 3; i++) { await again(); await p.waitForFunction(() => __lava.game.state.phase === "question"); }
    const m2 = await st(p, () => __lava.stage.info()); s = await S(p); assert(m2.geometries <= m1.geometries && m2.textures <= m1.textures, JSON.stringify([m1, m2])); assert.deepEqual([s.round, s.teams[0].steps, s.teams[0].hearts], [1, 0, 3]); ok("three restarts start clean and leak nothing"); console.log("    drawing cost", JSON.stringify(m2));
    await answer(p, true); await go(p, 0.6); await p.click('[data-do="menu"]'); await go(p, 1); assert(await p.isVisible("#start")); ok("stopping in mid-jump is safe");
    const r = await open({ height: 8 }, [640, 480], { reducedMotion: "reduce" }); await r.click("#start"); await answer(r, true); assert(await st(r, () => __lava.world.climbers[0].group.position.distanceTo(__lava.world.spot(0, 1)) < 1e-6)); ok("reduced motion: no jump, no opening flight");
    const live = await open({ height: 8 }, [480, 320], { live: true }); await live.click("#start"); await live.waitForFunction(() => __lava.game?.state.phase === "question", null, { timeout: 60000 }); ok("the real clock plays the opening by itself, then asks");
  }
  if (part === "lose") {
    const p = await open({ height: 12 }); await begin(p);
    let burned = false;
    for (let i = 0; i < 60 && (await S(p)).phase !== "over"; i++) {
      const s = await S(p);
      if (s.phase === "leap") await p.click('[data-do="safe"]'); else if (s.phase === "question") await st(p, () => { __lava.game.tick(999); __lava.stage.advance(0.5, 1 / 30); }); else await p.keyboard.press("Enter");
      if (!burned && (await S(p)).teams[0].hearts === 2) { burned = true; await go(p, 0.2); await shot(p, "burn"); await landed(p); const t = await S(p); assert(t.teams[0].steps > t.lava); ok("the lava costs a heart and shoots the climber clear of it"); }
    }
    const s = await S(p); assert.deepEqual([s.phase, s.end, s.teams[0].hearts], ["over", "lava", 0]); assert(s.missed.length > 0); await shot(p, "lose"); ok("doing nothing loses, and the missed questions are shown");
    assert(await p.isVisible('[data-do="again"]')); assert.match(await p.innerText("#card"), /The lava won|So close/);
  }
  if (part === "teams") {
    const p = await open({ players: 4, height: 8 }); await begin(p);
    await p.keyboard.press("Enter"); assert.equal((await S(p)).phase, "hold"); await p.keyboard.press("Enter"); assert.equal((await S(p)).phase, "reveal"); ok("Enter: answers up, then show the answer");
    await p.keyboard.press("1"); await p.click('[data-do="mark-2"]'); assert.deepEqual((await S(p)).teams.map((t) => t.steps), [1, 0, 1, 0]); await p.keyboard.press("1"); assert.equal((await S(p)).teams[0].steps, 0); await p.keyboard.press("1"); await landed(p); ok("teams are marked by tap or number key, and undone");
    await p.click('[data-do="next"]'); await st(p, () => __lava.game.tick(999)); assert.equal((await S(p)).phase, "hold"); await p.click('[data-do="reveal"]'); await p.keyboard.press("1"); await p.click('[data-do="next"]');
    assert.equal((await S(p)).phase, "leap"); await p.keyboard.press("1"); await p.keyboard.press("2"); await p.click('[data-do="go"]'); await p.click('[data-do="hold"]'); await p.click('[data-do="reveal"]'); await p.keyboard.press("1"); await p.click('[data-do="next"]');
    assert.deepEqual((await S(p)).teams.map((t) => t.steps)[0], 5); ok("a team that leaps climbs three; one that fails slips");
    for (let i = 0; i < 20 && (await S(p)).phase !== "over"; i++) { const s = await S(p); if (s.phase === "leap") await p.click('[data-do="go"]'); if (["question", "leap"].includes(s.phase)) { await p.click('[data-do="hold"]'); await p.click('[data-do="reveal"]'); await p.keyboard.press("1"); await p.keyboard.press("4"); await p.click('[data-do="next"]'); } }
    const s = await S(p); assert.equal(s.end, "top"); await landed(p); await go(p, 3); await shot(p, "teams-win"); assert.match(await p.innerText("#card"), /Blue wins the climb/); ok("a team game ends with a winner and the order");
  }
  if (sizes) await Promise.all([1, 4].map(async (players) => {
    const p = await open({ players, height: 12, unit: process.env.UNIT || "ff6-unit2-adventure-games" });
    for (const [w, h] of sizes) {
      await p.setViewportSize({ width: w, height: h }); await st(p, () => __lava.act("menu")); await p.waitForTimeout(120);
      const m = await st(p, () => { const c = document.getElementById("card"), r = c.getBoundingClientRect(); return [c.scrollWidth - c.clientWidth, r.top < 0, r.bottom > innerHeight, r.right > innerWidth]; }); assert.deepEqual(m, [0, false, false, false], `menu ${w}x${h}: ${m}`);
      await begin(p); await fits(p, `question ${w}x${h} x${players}`);
      /* every real question, with its picture, not one at random */
      for (const phase of players === 1 ? ["question", "reveal"] : ["question", "hold", "reveal"]) { const tall = await st(p, async (phase) => {
        const c = document.getElementById("card"), s = __lava.game.state, keep = s.q, was = s.phase, bad = []; s.phase = phase; s.teams[0].result = phase === "reveal" ? false : null;
        for (const q of __lava.questions) {
          s.q = q; __lava.draw();
          if (q.image && await __lava.real(q)) for (let i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 0)); const im = document.getElementById("pic"); if (im.classList.contains("on") && im.complete) { await im.decode().catch(() => {}); await new Promise((r) => setTimeout(r, 0)); break; } }
          const phone = Math.min(innerWidth, innerHeight) <= 390, foot = c.querySelector(".foot").getBoundingClientRect(), yes = c.querySelector(".opt.yes")?.getBoundingClientRect(), box = c.getBoundingClientRect();
          /* on a phone the marking screen may scroll, but the right answer and the buttons must be in view */
          const okay = phone && phase !== "question" && foot.bottom <= box.bottom + 1 && (phase === "hold" || (yes.top >= box.top - 1 && yes.bottom <= foot.top + 1));
          if (c.scrollHeight - c.clientHeight > 1 && !okay) bad.push([c.scrollHeight - c.clientHeight, q.prompt.slice(0, 40), !!q.image, q.passage.length]);
        }
        s.q = keep; s.phase = was; s.teams[0].result = null; __lava.draw(); return bad.sort((a, b) => b[0] - a[0]);
      }, phase);
      if (tall.length) problems.push(`${phase} ${w}x${h} x${players}: ${tall.length} too tall, worst ${JSON.stringify(tall.slice(0, 3))}`); }
      /* the hardest card in the library: the longest passage, four long answers, the marking row */
      await st(p, () => { const s = __lava.game.state; Object.assign(s.q, { image: "", passage: "William Trubridge was born in the U.K. He grew up on a boat and arrived in New Zealand when he was five. He trained in Italy, broke a world record in 2007 and dived 100 meters in 2010. Today he teaches free-diving in the Bahamas.", prompt: "True or False: The second conditional is for things that are unreal or unlikely to happen.", kind: "mc", options: ["the cooking demonstration", "red, gold, and green lanterns", "Has she done the pictures yet?", "in the Bahamas"], answer: "in the Bahamas" }); if (!s.solo) { __lava.game.hold(); __lava.game.reveal(); __lava.game.mark(3); s.teams[3].steps = 11; __lava.world.climbers[3].place(__lava.world.spot(3, 11)); __lava.game.mark(1); } else { __lava.game.pause(true); __lava.game.pause(false); __lava.game.answer(s.q.options[0]); } });
      await p.waitForTimeout(150); await fits(p, `longest reveal ${w}x${h} x${players}`); await shot(p, `long-${w}x${h}-${players}`);
    }
  }));
  if (sizes) ok(`menu, every question and the longest card fit at ${sizes.map((s) => s.join("x")).join(", ")}, alone and with four teams; nobody is hidden`);
  if (part === "units") for (const u of fs.readdirSync(path.join(pub, "reviews")).filter((d) => fs.existsSync(path.join(pub, "reviews", d, "review-games-data.js")))) {
    const p = await open({}, [640, 480], undefined, `?unit=${u}`); await p.waitForFunction(() => !document.getElementById("start").disabled); assert.equal(await st(p, () => __lava.opts.unit), u);
    const n = await st(p, () => __lava.hidden.size), lessons = await st(p, () => [...document.querySelectorAll("#lesson option")].map((o) => o.value));
    for (const l of lessons) { await st(p, (v) => { __lava.opts.lesson = v; __lava.act("start"); __lava.skipIntro(); __lava.stage.advance(0.05); }, l); await p.waitForFunction(() => __lava.game?.state.phase === "question"); const s = await S(p); assert(l === "all" || s.q.lesson === l || s.q.lesson.endsWith(l)); await st(p, () => __lava.act("menu")); }
    console.log(`ok  ${u}: every lesson plays; ${n} questions wait for a real picture`); await p.close();
  }
  assert.deepEqual(problems, []); assert.deepEqual([...new Set(bad)], []); ok("no errors, no missing files, nothing loaded from outside");
  await b.close(); server.close();
}
(part === "rules" ? rules() : ["solo", "lose", "teams", "wide", "small", "units"].includes(part) ? browser() : Promise.reject(new Error("unknown part"))).then(() => { console.log(`    ${(process.uptime()).toFixed(0)} s`); process.exit(0); }, (e) => { console.error("FAILED", e.message); process.exit(1); });
