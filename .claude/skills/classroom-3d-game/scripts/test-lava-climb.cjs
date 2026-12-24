/* Tests Lava Climb. node test-lava-climb.cjs <repo-root> <part> [screenshot-folder]
   part: rules, solo, powers, lose, teams, wide, small, units, cards (units-1of3 = the first third). They share nothing: run them at the same time. */
const path = require("path"), assert = require("assert"), { harness, source, units, ok, run } = require("./harness.cjs");
const root = path.resolve(process.argv[2]), part = process.argv[3], shots = process.argv[4];

const PLACES = { solo: { 2: "ice", 5: "clue", 8: "shield", 11: "rocket" }, teams: { 2: "ice", 5: "rocket", 8: "shield", 11: "ice" } };          // luck switched off: the same places in every test
const fix = (s) => { s.items = s.teams.map(() => ({ ...PLACES[s.solo ? "solo" : "teams"] })); s.luck = 0; };
async function rules() {
  const { createClimb, TUNE } = await source(root, "lava-climb/rules.js"), { createDeck } = await source(root, "lib/questions.js");
  const qs = Array.from({ length: 30 }, (_, i) => ({ id: "q" + i, kind: "mc", passage: "", prompt: "p", options: ["a", "b"], answer: "a" }));
  const make = (o) => { const g = createClimb({ deck: createDeck(qs), ...o }); if (!o.luck) fix(g.state); return g; };
  let g = make({ players: 4 }); g.next();
  const round = (m) => { if (g.state.phase === "leap") g.go(); g.hold(); g.reveal(); m.forEach((i) => g.mark(i)); g.next(); };
  round([0, 1]); round([0, 1]); round([0]); if (g.state.phase === "leap") g.go();
  assert.deepEqual(g.state.teams.map((t) => t.worth), [1, 1, 2, 2]); ok("a team three steps behind climbs two");
  g.hold(); g.reveal(); g.mark(2); assert.equal(g.state.teams[2].steps, 2); g.mark(2); assert.equal(g.state.teams[2].steps, 0); ok("a wrong tap can be undone");
  g = make({ players: 2 }); g.next(); for (let i = 0; i < 2; i++) { g.hold(); g.reveal(); g.mark(0); g.mark(1); g.next(); }
  assert.equal(g.state.phase, "leap"); g.setLeap(0, true); g.setLeap(1, true); g.go(); g.hold(); g.reveal(); g.mark(0); g.next();
  assert.deepEqual(g.state.teams.map((t) => t.steps), [2 + TUNE.leap, Math.max(0, 2 - TUNE.slip)]); ok("a big leap wins three or falls three");
  /* wrong always breaks the rock: down one, or down a leap; on the lowest ledge, or after the safe step, the height stays */
  const seen = []; const watch = (o) => { seen.length = 0; g = make({ ...o, on: (e) => seen.push(e) }); g.next(); return g.state; };
  let s = watch({ players: 1 }); g.answer("b"); assert.deepEqual([s.teams[0].steps, seen.at(-1).type, seen.at(-1).moved], [0, "fall", 0]); g.next(); s.teams[0].steps = s.teams[0].base = 5; g.answer("b"); assert.equal(s.teams[0].steps, 4); g.next(); assert.equal(s.phase, "leap"); g.setLeap(0, false); g.answer("b"); assert.deepEqual([s.teams[0].steps, seen.at(-1).type], [4, "fall"]); ok("every wrong answer breaks the rock and falls one; the safe step only breaks it");
  s = watch({ players: 3 }); s.teams.forEach((t) => { t.steps = t.base = 4; }); s.teams[1].item = "shield"; g.hold(); g.reveal(); g.mark(0); assert.deepEqual(s.teams.map((t) => t.steps), [5, 4, 4]); g.next(); assert.deepEqual([s.teams.map((t) => t.steps), s.teams[1].item, s.teams[0].item], [[5, 4, 3], null, "rocket"]); ok("teams fall when the teacher goes on; a shield holds once");
  /* power-ups */

  /* luck: other places for every team and every game, never a ledge where all get something, nobody far behind, surprises just ahead */
  { const { createLuck, LUCK } = await source(root, "lib/luck.js"); const maps = new Set(); let none = 0, all = 0, pops = 0, asks = 0;
    for (let n = 0; n < 3000; n++) for (const players of [1, 2, 3, 4]) {
      const s = { teams: Array.from({ length: players }, () => ({ steps: 0, out: 0, taken: [] })) }, L = createLuck(s, { last: 11, kinds: ["ice", "rocket", "shield"], at: (t) => t.steps }), many = () => s.items.map((x) => Object.keys(x).length);
      const calm = (why) => { for (let k = 1; k <= 12; k++) assert(players === 1 ? k >= 2 || !s.items[0][k] : !s.items.every((x) => x[k]), `${why}: every team at ${k}`); s.items.forEach((x) => Object.keys(x).forEach((k) => assert(k >= 2 && k <= 11 && !x[+k + 1], `${why}: ${JSON.stringify(x)}`))); assert(Math.max(...many()) - Math.min(...many()) <= 2, `${why}: ${many()}`); };
      calm("dealt"); assert(many().reduce((a, b) => a + b, 0) >= players); if (players === 4) { maps.add(JSON.stringify(s.items)); all += many().reduce((a, b) => a + b, 0); none += many().includes(0); }
      for (let r = 0; r < 6; r++) { s.teams.forEach((t) => { t.steps = Math.min(11, t.steps + Math.round(Math.random())); }); const e = L.surprise(); if (players === 4) asks++; if (e) { if (players === 4) pops++; assert(s.items[e.team][e.ledge] === e.item && e.ledge > s.teams[e.team].steps && e.ledge <= s.teams[e.team].steps + LUCK.far); calm("surprise"); } }
      L.again(0); s.luck = 0; const was = JSON.stringify(s.items); L.again(0); assert.equal(L.surprise(), null); assert.equal(JSON.stringify(s.items), was);
    }
    assert(maps.size > 2900); ok(`luck: ${maps.size} different deals in 3000 games; four teams start with ${(all / 12000).toFixed(1)} each, in ${Math.round(none / 30)}% of games a team starts with none; a surprise with ${Math.round((pops / asks) * 100)}% of new questions`); }
  s = watch({ players: 1 }); s.teams[0].steps = s.teams[0].base = 1; g.answer("a"); assert.equal(s.teams[0].item, "ice"); assert(g.ready(0)); g.next(); if (s.phase === "leap") g.setLeap(0, false); const cold = s.lava; g.use(0); g.tick(3); assert.deepEqual([s.lava, s.teams[0].item, s.frozen], [cold, null, true]); g.answer("a"); g.next(); assert.equal(s.frozen, false); if (s.phase === "leap") g.setLeap(0, false); g.tick(1); assert(s.lava > cold); ok("ice is picked up once and stops the lava for one question");
  s = watch({ players: 1 }); s.teams[0].item = "rocket"; g.use(0); g.answer("a"); assert.deepEqual([s.teams[0].steps, s.teams[0].item], [1 + TUNE.rocket, "ice"]); s = watch({ players: 1 }); s.teams[0].item = "clue"; Object.assign(s.q, { options: ["a", "b", "c", "d"] }); g.use(0); assert(s.gone.length === 2 && !s.gone.includes("a")); g.answer(s.gone[0]); assert.equal(s.phase, "question"); s.q.options = ["a", "b"]; ok("a rocket adds two steps; a clue takes two wrong answers away, never the right one");
  /* easy to use: any moment is a good moment, nothing is wasted, and ice helps by itself at the last moment */
  const on = (k) => { s = watch({ players: 1 }); s.teams[0].item = k; }, after = () => { g.next(); if (s.phase === "leap") g.setLeap(0, false); };
  on("rocket"); g.use(0); g.answer("b"); after(); assert.equal(s.teams[0].boost, true); const low = s.teams[0].steps; g.answer("a"); assert.equal(s.teams[0].steps, low + 1 + TUNE.rocket); after(); assert.equal(s.teams[0].boost, false); ok("a rocket stays on after a wrong answer, until a right one uses it");
  on(null); g.answer("b"); s.teams[0].item = "rocket"; assert(g.ready(0)); g.use(0); assert.deepEqual([s.teams[0].armed, s.teams[0].boost, seen.at(-1).later], ["rocket", false, true]); after(); assert.deepEqual([s.teams[0].armed, s.teams[0].boost, seen.at(-1).type, seen.at(-1).armed], [null, true, "use", true]);
  on(null); g.answer("b"); s.teams[0].item = "ice"; g.use(0); after(); assert.equal(s.frozen, true); on("clue"); g.use(0); assert.deepEqual([s.gone.length, s.teams[0].armed], [0, "clue"]); after(); assert.deepEqual([s.gone.length, s.teams[0].armed], [0, "clue"]); qs.forEach((q) => { q.options = ["a", "b", "c", "d"]; }); g.answer("b"); after(); assert.deepEqual([s.gone.length, s.teams[0].armed], [2, null]); qs.forEach((q) => { q.options = ["a", "b"]; }); ok("a power-up tapped between questions starts with the next one; a clue waits for a question with enough answers");
  on("ice"); s.lava = -0.2; g.tick(s.total * 0.5); assert.deepEqual([s.phase, s.teams[0].out, s.teams[0].item, s.frozen, seen.at(-1).auto], ["question", 0, null, true, true]); const kept = s.lava; g.tick(s.total * 0.2); assert.equal(s.lava, kept); ok("forgotten ice freezes the lava by itself, just in time");
  s = watch({ players: 2 }); s.teams[0].item = "rocket"; g.hold(); g.reveal(); g.use(0); g.mark(0); assert.equal(s.teams[0].steps, 1); g.mark(0); assert.deepEqual([s.teams[0].item, s.teams[0].armed], [null, "rocket"]); g.next(); assert.equal(s.teams[0].boost, true); ok("after the answer is shown a rocket counts for the next question, also when a tap is undone");
  s = watch({ players: 2 }); s.teams[0].steps = s.teams[0].base = 1; g.hold(); g.reveal(); g.mark(0); assert.equal(s.teams[0].item, "ice"); g.mark(0); assert.deepEqual([s.teams[0].item, s.teams[0].taken], [null, []]); g.mark(0); assert.equal(s.teams[0].item, "ice"); ok("undoing a tap gives the power-up back to its ledge");
  s = watch({ players: 1 }); s.teams[0].item = "shield"; s.lava = -0.2; g.tick(s.total * 0.6); assert.deepEqual([s.phase, s.teams[0].out, s.teams[0].item, seen.some((e) => e.type === "burn")], ["question", 0, PLACES.solo[2], true]); assert(s.teams[0].steps > s.lava); ok("a shield throws you clear of the lava, once");
  /* one touch and you are out */
  s = watch({ players: 1 }); s.lava = -0.2; g.tick(s.total * 0.3); assert.deepEqual([s.phase, s.end, s.teams[0].out, s.missed.length], ["over", "lava", 1, 1]); s = watch({ players: 1 }); s.teams[0].steps = s.teams[0].base = 3; s.lava = 2.2; g.answer("b"); assert.deepEqual([s.phase, s.end, seen.map((e) => e.type).slice(-3)], ["over", "lava", ["fall", "caught", "over"]]); ok("alone, one touch of the lava ends the game; so does falling into it");
  s = watch({ players: 3 }); [3, 5, 6].forEach((n, i) => { s.teams[i].steps = s.teams[i].base = n; }); s.lava = 2.85; g.tick(s.total * 0.1); assert.deepEqual([s.phase, s.teams.map((t) => t.out)], ["question", [1, 0, 0]]); g.hold(); g.reveal(); g.mark(0); assert.equal(s.teams[0].result, null); g.mark(1); g.mark(2); g.next(); assert.deepEqual(s.teams.map((t) => t.steps), [3, 6, 7]); s.lava = 5.8; g.tick(s.total * 0.1); assert.deepEqual([s.phase, s.end, g.winners(), g.ranking().map((t) => t.team)], ["over", "last", [2], [2, 1, 0]]); assert.equal(s.missed.length, 1); ok("with teams the others go on, and the last one left wins");
  s = watch({ players: 2 }); s.lava = -0.12; g.tick(s.total * 0.1); assert.deepEqual([s.end, g.winners()], ["lava", [0, 1]]); s = watch({ players: 2 }); s.teams.forEach((t) => { t.steps = t.base = 4; }); s.lava = 3.3; g.hold(); g.reveal(); g.mark(0); g.next(); assert.deepEqual([s.end, g.winners(), s.teams[1].out], ["last", [0], 1]); s = watch({ players: 1, speed: "off" }); s.teams[0].steps = s.teams[0].base = 2; s.lava = 1.6; g.answer("a"); assert.equal(s.phase, "reveal"); ok("caught together is a draw; a wrong team can fall in; with no clock a right answer still saves you");
  g = make({ players: 2 }); g.next(); g.tick(999); assert.equal(g.state.phase, "hold"); const at = g.state.lava; g.tick(5); assert.equal(g.state.lava, at); ok("when time is up the lava waits for the class");
  g = make({ players: 1 }); g.next(); g.pause(); const l = g.state.lava; g.tick(3); g.answer("a"); assert.deepEqual([g.state.lava, g.state.phase], [l, "question"]); ok("pause stops the lava and the answers");
  g = make({ players: 1, speed: "off" }); g.next(); g.tick(9999); assert.equal(g.state.phase, "question"); g.answer("b"); assert(g.state.lava > TUNE.lavaStart); ok("with no clock the lava rises once per question");
  for (const players of [1, 2, 3, 4]) for (const height of [8, 12, 16]) for (const speed of ["slow", "fast", "off"]) for (let n = 0; n < 60; n++) {
    g = make({ players, height, speed, luck: true }); g.next(); let guard = 0;
    while (g.state.phase !== "over" && guard++ < 5000) {
      const s = g.state;
      if (s.phase === "leap") { if (players === 1) g.setLeap(0, Math.random() < 0.5); else { s.teams.forEach((_, i) => g.setLeap(i, Math.random() < 0.5)); g.go(); } }
      else if (s.phase === "question") { if (Math.random() < 0.3) s.teams.forEach((_, i) => g.use(i)); g.tick(Math.random() * 6); if (s.phase === "question" && Math.random() < 0.4) players === 1 ? g.answer(Math.random() < 0.5 ? "a" : "b") : g.hold(); }
      else if (s.phase === "hold") g.reveal(); else { if (players > 1) s.teams.forEach((_, i) => Math.random() < 0.5 && g.mark(i)); g.next(); }
      s.teams.forEach((t) => assert(t.steps >= 0 && t.steps <= height && Number.isInteger(t.steps) && new Set(t.taken).size === t.taken.length));
    }
    assert.equal(g.state.phase, "over"); assert(g.winners().length >= 1);
  }
  ok("2,160 random games all end, with every score in range");
  const { UNITS } = await source(root, "units.js"); assert.deepEqual(UNITS.map((u) => u.id).sort(), units(root)); ok("units.js lists every unit that has questions");
}

const browser = (work) => async () => {
  const H = await harness({ game: "lava-climb", places: PLACES, root, part, shots }), { page: open, st, S, go, begin, answer, shot } = H;
  const landed = async (p) => assert(await p.evaluate(() => { for (let i = 0; i < 180; i++) { if (__game.game.state.teams.every((t, i) => !__game.world.climbers[i].flying && __game.world.climbers[i].group.position.distanceTo(__game.world.spot(i, t.steps)) < 1e-6)) return true; __game.stage.advance(1 / 30, 1 / 30); } return false; }), "a climber did not land on its ledge in six seconds");
  await work({ ...H, H, open, landed }); await H.finish();
};
const parts = { rules };
parts.solo = browser(async ({ open, st, S, go, begin, answer, shot, landed, H }) => {
  const p = await open({ height: 8, unit: "ff6-unit2-sports-cards" });
  await begin(p); await p.keyboard.press("p"); assert((await S(p)).paused); const a = (await S(p)).lava; await go(p, 1); assert.equal((await S(p)).lava, a); await p.keyboard.press("p"); await go(p, 0.2); assert((await S(p)).lava > a); ok("P pauses and goes on");
  const q = (await S(p)).q; await p.keyboard.press("ABCD"[q.options.indexOf(q.answer)]); assert.equal((await S(p)).teams[0].steps, 1); await landed(p); ok("keys answer, and the climber lands exactly on the next ledge");
  await go(p, 3.5); assert.equal((await S(p)).round, 2); ok("after a right answer the next question comes by itself");
  await answer(p, false); assert.equal((await S(p)).teams[0].steps, 0); await go(p, 0.9); assert(await st(p, () => __game.world.loose()) > 12); await shot(p, "break"); await landed(p); await p.keyboard.press("Enter"); ok("a wrong answer breaks the whole rock, the climber lands one lower, and Enter goes on");
  assert.equal((await S(p)).phase, "leap"); await p.click('[data-do="leap"]'); await answer(p, true); assert.equal((await S(p)).teams[0].steps, 3); ok("a big leap climbs three");
  for (let i = 0; i < 12 && (await S(p)).phase !== "over"; i++) { const s = await S(p); if (s.phase === "leap") await p.click('[data-do="safe"]'); if (s.phase === "question") await answer(p, true); await p.keyboard.press("Enter"); }
  let s = await S(p); assert.deepEqual([s.phase, s.end, s.teams[0].steps], ["over", "top", 8]); await landed(p); await go(p, 3); await shot(p, "solo-top"); ok("the whole game can be won, standing by the flag");
  await H.leaks(p); s = await S(p); assert.deepEqual([s.round, s.teams[0].steps, s.teams[0].out], [1, 0, 0]); ok("three restarts start clean and leak nothing");
  await answer(p, true); await go(p, 0.6); await p.click('[data-do="menu"]'); await go(p, 1); assert(await p.isVisible("#start")); ok("stopping in mid-jump is safe");
  const r = await open({ height: 8 }, [640, 480], { reducedMotion: "reduce" }); await r.click("#start"); await answer(r, true); assert(await st(r, () => __game.world.climbers[0].group.position.distanceTo(__game.world.spot(0, 1)) < 1e-6)); ok("reduced motion: no jump, no opening flight");
  const live = await open({ height: 8 }, [480, 320], { live: true }); await live.click("#start"); await live.waitForFunction(() => __game.game?.state.phase === "question", null, { timeout: 60000 }); ok("the real clock plays the opening by itself, then asks");
});
parts.powers = browser(async ({ open, st, S, go, begin, answer, shot, landed, H }) => {
  for (const size of [[1280, 720], [390, 844], [844, 390]]) { const w = await open({ players: 4 }, size); await begin(w); const got = await st(w, () => { const G = __game, s = G.game.state; s.items = s.teams.map(() => ({})); G.world.powers.deal(s.items); s.luck = 1; G.game.hold(); G.game.reveal(); [0, 1, 2, 3].forEach((i) => G.game.mark(i)); G.game.next(); if (s.phase === "choose") G.game.go(); const all = s.items.flatMap((x, i) => Object.entries(x).map(([k, kind]) => [i, +k, kind])); G.stage.advance(2.6, 1 / 30); return { all, seen: G.world.powers.items.filter((p) => p.here && p.size > 0.8).map((p) => [p.team, p.ledge, p.kind]), words: document.getElementById("shout").innerText, clear: G.world.powers.items.filter((p) => p.here).every((p) => { const v = p.at.clone(); v.y += 0.86; v.project(G.stage.camera); const x = ((v.x + 1) / 2) * innerWidth, y = ((1 - v.y) / 2) * innerHeight; return y > 0 && y < innerHeight - 10 && x > 0 && !["card", "teams", "shout"].some((id) => { const b = document.getElementById(id).getBoundingClientRect(); return x > b.left && x < b.right && y > b.top && y < b.bottom; }); }) }; });
    assert.equal(got.all.length, 1); assert(got.clear, "nobody can see the surprise"); assert.deepEqual(got.seen, got.all); assert.match(got.words, /Surprise! (Blue|Red|Yellow|Green): \w+/); await shot(w, `surprise-${size[0]}`); await w.close(); } ok("a surprise pops up for one team, in sight, and the picture says whose it is");
  const p = await open({ height: 12 }, [1000, 562]); await begin(p); const icon = () => st(p, () => document.querySelector("#teams .pow img")?.getAttribute("src") || ""), quiet = () => go(p, 3.2);
  const place = (n) => st(p, (n) => { const t = __game.game.state.teams[0], k = __game.world.climbers[0]; t.steps = t.base = n; k.place(__game.world.spot(0, n)); k.from = n; }, n), step = async () => { await p.keyboard.press("Enter"); if ((await S(p)).phase === "leap") await p.click('[data-do="safe"]'); };
  await place(1); await answer(p, true); assert.equal(await icon(), ""); await landed(p); await go(p, 0.1); await p.waitForFunction(() => /power-ice/.test(document.querySelector("#teams .pow img")?.src)); assert.equal(await st(p, () => __game.world.powers.items.find((x) => x.ledge === 2).here), false); ok("landing on a power-up pops its bubble and its icon flies to the bag");
  await step(); await p.click("[data-use]"); const cold = (await S(p)).lava; await go(p, 2); assert.equal((await S(p)).lava, cold); assert(await st(p, () => __game.air.cold.value) > 0.95); assert.equal(await icon(), ""); await shot(p, "ice"); ok("tapping ice freezes the lava, in the rules and in the picture");
  await answer(p, false); await step(); await go(p, 1.5); assert(await st(p, () => __game.air.cold.value) < 0.05); await landed(p); ok("the next question melts it");
  await place(6); await st(p, () => { __game.game.state.teams[0].item = "shield"; __game.draw(); }); await go(p, 0.6); const loose = await st(p, () => __game.world.loose()); await answer(p, false); await go(p, 0.6); await shot(p, "shield"); await quiet(); assert.equal((await S(p)).teams[0].steps, 6); assert.equal(await icon(), ""); await landed(p); ok("the shield holds the rock once");
  await step(); await st(p, () => { __game.game.state.teams[0].item = "rocket"; __game.draw(); }); await p.keyboard.press("s"); await answer(p, true); await go(p, 1); await shot(p, "rocket"); assert.equal((await S(p)).teams[0].steps, 9); await landed(p); ok("S uses the rocket: three steps in one flight");
  /* the lava and a wrong answer at the same moment, with a rock already breaking */
  for (const at of [3, 7]) { await quiet(); await st(p, () => { __game.game.state.teams[0].item = null; }); if ((await S(p)).phase === "reveal") await step(); await place(at); await answer(p, false); await go(p, 0.2); await step(); await st(p, () => { const s = __game.game.state; s.teams[0].item = "shield"; s.lava = s.teams[0].steps + 0.2; __game.game.tick(0.05); }); await go(p, 0.3); await answer(p, false); await landed(p); } ok("lava, a broken rock and a new wrong answer together still end on the right ledge");
});
parts.lose = browser(async ({ open, st, S, go, begin, answer, shot, landed, H }) => {
  const sunk = async (p) => { for (let i = 0; i < 90 && await st(p, () => __game.world.climbers.some((k) => k.sinking)); i++) await go(p, 0.1); assert(await st(p, () => __game.game.state.teams.every((t, i) => !!t.out === __game.world.climbers[i].gone)), "who is out is not who is gone"); await go(p, 0.1); };
  const p = await open({ height: 12 }); await begin(p); await st(p, () => __game.aim(true)); await st(p, () => { const s = __game.game.state; __game.game.tick(s.total * 0.4); });
  for (let i = 0; i < 80 && (await S(p)).phase !== "over"; i++) { const s = await S(p); if (s.phase === "leap") await p.click('[data-do="safe"]'); else if (s.phase === "question") await go(p, 1); else await p.keyboard.press("Enter"); }
  let s = await S(p); assert.deepEqual([s.phase, s.end, s.teams[0].out], ["over", "lava", 1]); assert(s.missed.length > 0); assert.equal(await p.isVisible('[data-do="again"]'), false); await go(p, 1.5); await shot(p, "caught");
  assert(await st(p, () => { const k = __game.world.climbers[0]; return !k.gone && __game.world.surface(0) > k.group.position.y + 0.3; }), "the lava is not over the climber's feet"); await sunk(p); assert(await p.isVisible('[data-do="again"]')); assert.match(await p.innerText("#card"), /The lava got you/); await shot(p, "lose"); ok("doing nothing: the lava climbs over the climber, who sinks and is gone; only then the end card comes");
  await p.click('[data-do="again"]'); await st(p, () => { __game.skipIntro(); __game.stage.advance(0.1); }); assert(await st(p, () => !__game.world.climbers[0].gone && !__game.world.climbers[0].sinking)); ok("the next game starts with the climber back");
  const put = (p, list, lava) => st(p, ([list, lava]) => { const s = __game.game.state; list.forEach((n, i) => { if (s.teams[i].out) return; const t = s.teams[i], k = __game.world.climbers[i]; t.steps = t.base = n; k.place(__game.world.spot(i, n)); k.from = n; }); s.lava = lava; __game.aim(true); }, [list, lava]);
  await put(p, [5], 4.2); await answer(p, false); assert.equal((await S(p)).end, "lava"); await go(p, 0.4); await p.keyboard.press("Enter"); await sunk(p); assert(await p.isVisible('[data-do="again"]')); ok("a rock that breaks just above the lava drops the climber in");
  await p.click('[data-do="again"]'); await st(p, () => { __game.skipIntro(); __game.stage.advance(0.1); }); await put(p, [4], 3.95); await go(p, 1); await p.click('[data-do="menu"]'); await go(p, 6); assert(await p.isVisible("#start")); ok("stopping while the lava has the climber is safe");
  const q = await open({ height: 12, players: 4 }); await begin(q); await put(q, [3, 5, 6, 8], 2.95); await go(q, 0.2); assert.deepEqual((await S(q)).teams.map((t) => !!t.out), [true, false, false, false]); await go(q, 1); await shot(q, "team-caught"); await sunk(q); assert.equal((await S(q)).phase, "question"); await q.keyboard.press("Enter"); await q.keyboard.press("Enter"); assert(await st(q, () => document.querySelector('[data-do="mark-0"]').disabled)); await q.keyboard.press("1"); for (const k of "234") await q.keyboard.press(k); await q.keyboard.press("Enter"); await sunk(q); ok("a team that is caught is out; the others go on");
  await put(q, [3, 6, 7, 9], 5.95); await st(q, () => { __game.game.state.teams[2].item = "shield"; __game.game.state.teams[2].steps = 6; }); await go(q, 0.3); await sunk(q); assert.deepEqual((await S(q)).teams.map((t) => !!t.out), [true, true, false, false]); await st(q, () => { __game.game.state.lava = 8.5; __game.game.tick(0.05); }); s = await S(q); assert.equal(s.end, "last"); await sunk(q); await go(q, 2); assert.match(await q.innerText("#card"), /last one standing/); await shot(q, "last"); ok("the last team left wins and dances");
  const r = await open({ height: 8 }, [640, 480], { reducedMotion: "reduce" }); await r.click("#start"); await st(r, () => { __game.game.state.lava = -0.1; __game.game.tick(0.1); }); assert(await r.isVisible('[data-do="again"]')); assert(await st(r, () => __game.world.climbers[0].gone)); ok("reduced motion: no struggle, the climber is gone and the card says why");
});
parts.teams = browser(async ({ open, st, S, go, begin, answer, shot, landed, H }) => {
  const p = await open({ players: 4, height: 8 }); await begin(p);
  await p.keyboard.press("Enter"); assert.equal((await S(p)).phase, "hold"); await p.keyboard.press("Enter"); assert.equal((await S(p)).phase, "reveal"); ok("Enter: answers up, then show the answer");
  await p.keyboard.press("1"); await p.click('[data-do="mark-2"]'); assert.deepEqual((await S(p)).teams.map((t) => t.steps), [1, 0, 1, 0]); await p.keyboard.press("1"); assert.equal((await S(p)).teams[0].steps, 0); await p.keyboard.press("1"); await landed(p); ok("teams are marked by tap or number key, and undone");
  await p.click('[data-do="next"]'); await st(p, () => __game.game.tick(999)); assert.equal((await S(p)).phase, "hold"); await p.click('[data-do="reveal"]'); await p.keyboard.press("1"); await p.click('[data-do="next"]');
  assert.equal((await S(p)).phase, "leap"); await p.keyboard.press("1"); await p.keyboard.press("2"); await p.click('[data-do="go"]'); await p.click('[data-do="hold"]'); await p.click('[data-do="reveal"]'); await p.keyboard.press("1"); await p.click('[data-do="next"]');
  assert.deepEqual((await S(p)).teams.map((t) => t.steps)[0], 5); ok("a team that leaps climbs three");
  for (let i = 0; i < 20 && (await S(p)).phase !== "over"; i++) { const s = await S(p); if (s.phase === "leap") await p.click('[data-do="go"]'); if (["question", "leap"].includes(s.phase)) { await p.click('[data-do="hold"]'); await p.click('[data-do="reveal"]'); await p.keyboard.press("1"); await p.keyboard.press("4"); await p.click('[data-do="next"]'); } }
  const s = await S(p); assert.equal(s.end, "top"); await landed(p); await go(p, 3); await shot(p, "teams-win"); assert.match(await p.innerText("#card"), /Blue wins the climb/); ok("a team game ends with a winner and the order");
});
/* in the free part of the screen, and not behind the fog */
const seen = () => {
  const k = document.getElementById("card").getBoundingClientRect(), side = k.left > innerWidth * 0.3, cam = __game.stage.camera;
  __game.aim(true); cam.updateMatrixWorld(); __game.clearAir(); const head = document.getElementById("teams").getBoundingClientRect().bottom;
  return __game.game.state.teams.every((t, i) => [0.05, 1.5].every((y) => { const v = __game.world.spot(i, t.steps); v.y += y; if (v.distanceTo(cam.position) > __game.air.fogNear.value + 12) return false; v.project(cam); const X = (v.x + 1) / 2 * innerWidth, Y = (1 - v.y) / 2 * innerHeight; return X > 8 && X < (side ? k.left : innerWidth) - 8 && Y > head - 4 && Y < (side ? innerHeight : k.top); }));
};
parts.wide = parts.small = browser(async ({ open, st, begin, shot, H }) => {
  await Promise.all([1, 4].map(async (players) => {
    const p = await open({ players, height: 12, unit: process.env.UNIT || "ff6-unit2-adventure-games" });
    for (const [w, h] of H.sizes) {
      const at = `${w}x${h} x${players}`; await p.setViewportSize({ width: w, height: h }); await st(p, () => __game.act("menu")); await p.waitForTimeout(120); await H.menuFits(p, at);
      await begin(p); await st(p, () => { __game.game.state.teams.forEach((t, i) => { t.item = ["ice", "rocket", "shield", "ice"][i]; }); __game.ui.chips(); __game.draw(); }); await H.fits(p, `question ${at}`, seen);
      await H.everyCard(p, players === 1 ? ["question", "reveal"] : ["question", "hold", "reveal"], at);
      await st(p, (q) => { const g = __game.game, s = g.state, w = __game.world; Object.assign(s.q, q); if (!s.solo) { g.hold(); g.reveal(); g.mark(3); s.teams[3].steps = 11; w.climbers[3].place(w.spot(3, 11)); g.mark(1); } else { g.pause(true); g.pause(false); g.answer(s.q.options[0]); } }, H.longest);
      await p.waitForTimeout(150); await H.fits(p, `longest reveal ${at}`, seen); await shot(p, `long-${w}x${h}-${players}`);
    }
  }));
  ok(`menu, every question and the longest card fit at ${H.sizes.map((s) => s.join("x")).join(", ")}, alone and with four teams; nobody is hidden`);
});
parts.units = browser(({ H }) => H.units());
parts.cards = browser(({ H }) => H.cards());
run(parts, part);
