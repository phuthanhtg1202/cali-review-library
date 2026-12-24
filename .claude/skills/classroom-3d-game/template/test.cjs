/* Tests GAME_NAME. node test-GAME_ID.cjs <repo-root> <part> [screenshot-folder]
   part: rules, solo, lose, teams, wide, small, units, cards (units-1of3 = the first third). They share nothing: run them at the same time. */
const path = require("path"), assert = require("assert"), { harness, source, ok, run } = require("./harness.cjs");
const root = path.resolve(process.argv[2]), part = process.argv[3], shots = process.argv[4];
async function rules() {
  const { createGame } = await source(root, "GAME_ID/rules.js"), { createDeck } = await source(root, "lib/questions.js");
  const qs = Array.from({ length: 40 }, (_, i) => ({ id: "q" + i, kind: "mc", passage: "", prompt: "p", options: ["a", "b", "c", "d"], answer: "a" })); let g, s;
  const make = (o) => { g = createGame({ deck: createDeck(qs), ...o }); s = g.state; g.next(); };
  make({ players: 1 }); g.answer("a"); assert.equal(s.teams[0].step, 1); g.next(); g.answer("b"); assert.equal(s.teams[0].step, 1); ok("right goes on, wrong stays");
  make({ players: 1 }); const d = s.danger; g.tick(1); assert(s.danger > d); g.pause(); const w = s.danger; g.tick(5); assert.equal(s.danger, w); ok("the danger follows, and stops with the pause");
  make({ players: 3 }); g.hold(); g.reveal(); g.mark(2); g.mark(0); g.mark(2); assert.deepEqual(s.teams.map((t) => t.step), [1, 0, 0]); ok("marks can be undone, in any order");
  /* how hard is it? Simulate children before drawing anything */
  for (const p of [0.4, 0.55, 0.7, 0.85]) { let won = 0; for (let n = 0; n < 400; n++) { make({ players: 1 }); while (s.phase !== "over") { g.tick(s.total * (0.4 + Math.random() * 0.5)); if (s.phase === "question") g.answer(Math.random() < p ? "a" : "b"); if (s.phase === "reveal") g.next(); } won += s.end === "home"; } console.log(`    right ${Math.round(p * 100)}% of the time: wins ${Math.round(won / 4)}%`); }
  for (const players of [1, 2, 3, 4]) for (const speed of ["slow", "fast", "off"]) for (let n = 0; n < 100; n++) { make({ players, speed }); let guard = 0; while (s.phase !== "over" && guard++ < 5000) { if (s.phase === "question") { g.tick(Math.random() * 6); if (s.phase === "question" && Math.random() < 0.4) players === 1 ? g.answer(Math.random() < 0.6 ? "a" : "b") : g.hold(); } else if (s.phase === "hold") g.reveal(); else { if (players > 1) s.teams.forEach((_, i) => Math.random() < 0.6 && g.mark(i)); g.next(); } } assert.equal(s.phase, "over"); assert(g.winners().length); }
  ok("1,200 random games all end");
}
const browser = (work) => async () => {
  const H = await harness({ game: "GAME_ID", root, part, shots });
  const settled = async (p) => assert(await p.evaluate(() => { const G = __game; for (let i = 0; i < 300; i++) { if (G.game.state.teams.every((t, i) => (t.out ? G.world.friends[i].gone : !G.world.friends[i].flying && G.world.friends[i].group.position.distanceTo(G.world.spot(i, t.step)) < 1e-6))) return true; G.stage.advance(1 / 30, 1 / 30); } return false; }), "a friend is not where the rules say after ten seconds");
  await work({ ...H, H, open: H.page, settled }); await H.finish();
};
const parts = { rules };
parts.solo = browser(async ({ open, S, go, begin, answer, shot, settled, H }) => {
  const p = await open({ length: 5 }); await begin(p); await answer(p, true); await go(p, 0.5); await shot(p, "hop"); await settled(p); await p.keyboard.press("Enter"); assert.equal((await S(p)).round, 2); await answer(p, false); await go(p, 0.4); await shot(p, "slip"); await settled(p); ok("right hops on, wrong stays, both end exactly in place");
  for (let i = 0; i < 12 && (await S(p)).phase !== "over"; i++) { if ((await S(p)).phase === "reveal") await p.click('[data-do="next"]'); if ((await S(p)).phase === "question") await answer(p, true); } assert.equal((await S(p)).end, "home"); await p.waitForSelector('[data-do="again"]'); await go(p, 1); await shot(p, "win"); await H.leaks(p); ok("a whole game, and three restarts leak nothing");
});
parts.lose = browser(async ({ open, st, S, go, begin, settled, shot }) => {
  const p = await open(); await begin(p); await st(p, () => { __game.game.state.danger = -0.12; }); await go(p, 0.6); assert.equal((await S(p)).end, "caught"); assert.equal(await p.isVisible('[data-do="again"]'), false); await shot(p, "caught"); await settled(p); await go(p, 0.1); assert(await p.isVisible('[data-do="again"]')); ok("one touch: out, you see it happen, and only then the end card");
  const r = await open({}, [640, 480], { reducedMotion: "reduce" }); await r.click("#start"); await st(r, () => { __game.game.state.danger = 0; __game.game.tick(0.1); }); assert(await r.isVisible('[data-do="again"]')); ok("reduced motion: no scene, the card says why");
});
parts.teams = browser(async ({ open, S, begin, settled, shot }) => {
  const p = await open({ players: 4, length: 5 }); await begin(p); for (const k of ["Enter", "Enter", "1", "3", "1"]) await p.keyboard.press(k); assert.deepEqual((await S(p)).teams.map((t) => t.step), [0, 0, 1, 0]); await settled(p); await shot(p, "teams"); await p.click('[data-do="next"]'); assert.equal((await S(p)).round, 2); ok("teams: answers up, show, mark, undo, next");
});
const seen = () => { const G = __game, k = document.getElementById("card").getBoundingClientRect(), side = k.left > innerWidth * 0.3, cam = G.stage.camera; G.aim(true); cam.updateMatrixWorld(); const head = document.getElementById("teams").getBoundingClientRect().bottom;
  return G.game.state.teams.every((t, i) => t.out || [0.05, 1.5].every((y) => { const v = G.world.spot(i, t.step); v.y += y; v.project(cam); const X = (v.x + 1) / 2 * innerWidth, Y = (1 - v.y) / 2 * innerHeight; return X > 8 && X < (side ? k.left : innerWidth) - 8 && Y > head - 4 && Y < (side ? innerHeight : k.top); })); };
parts.wide = parts.small = browser(async ({ open, st, begin, shot, H }) => {
  await Promise.all([1, 4].map(async (players) => { const p = await open({ players, unit: process.env.UNIT || "ff6-unit2-adventure-games" });
    for (const [w, h] of H.sizes) { const at = `${w}x${h} x${players}`; await p.setViewportSize({ width: w, height: h }); await st(p, () => __game.act("menu")); await p.waitForTimeout(120); await H.menuFits(p, at); await begin(p); await H.fits(p, `question ${at}`, seen); await shot(p, `ask-${w}x${h}-${players}`);
      await H.everyCard(p, players === 1 ? ["question", "reveal"] : ["question", "hold", "reveal"], at); await st(p, (q) => { const G = __game, s = G.game.state; Object.assign(s.q, q); if (s.solo) G.game.answer(s.q.options[0]); else { s.teams.forEach((t, i) => { t.step = t.base = [0, 3, 6, 1][i]; G.world.friends[i].place(G.world.spot(i, t.step)); }); G.game.hold(); G.game.reveal(); } }, H.longest); await p.waitForTimeout(120); await H.fits(p, `longest ${at}`, seen); await shot(p, `long-${w}x${h}-${players}`); } }));
  ok(`menu, every question and the longest card fit at ${H.sizes.map((s) => s.join("x")).join(", ")}; nobody is hidden`);
});
parts.units = browser(({ H }) => H.units()); parts.cards = browser(({ H }) => H.cards());
run(parts, part);
