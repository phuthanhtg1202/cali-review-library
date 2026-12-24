/* Deep Dive: joins the rules, the sea and the page. The rules decide everything, the sea shows it, the page asks. */
import * as THREE from "three";
import { still } from "../lib/motion.js";
import { createShell, $, vi, button, list, TEAMS, tint } from "../lib/shell.js";
import { createDive, ITEMS, STARS } from "./rules.js";
import { createWorld, loadKit, STEP } from "./sea.js";
import { sea } from "./shading.js";
import { POWERS, powerIcon } from "./powers.js";

const P = (x, y, z) => new THREE.Vector3(x, y, z), clamp = THREE.MathUtils.clamp;
let peek = null, world = null, built = "", party = 0, beat = 0, stirred = false, mood = 0, tour = null, saver = null;
const shown = [1, 1, 1, 1], held = [null, null, null, null];            // the air that the picture shows; held: not yet, the clam has not shut

const ui = createShell({
  id: "deep-dive",
  words: {
    goal: ["Right answers win treasure. Swim home before your air runs out, or the sea monster eats you!", "Đúng thì được kho báu. Bơi về trước khi hết không khí, nếu không quái vật nuốt em!"],
    start: ["Start diving", "Bắt đầu lặn"], again: ["Dive again", "Lặn lại"], hold: ["Answers up! Save air", "Giơ đáp án!"],
  },
  defaults: { length: "normal" }, order: ["players", "who", "length", "speed"],
  picks: {
    who: ["Your diver", "Bạn thợ lặn", [[0, "Penguin", "Cánh cụt"], [1, "Crab", "Cua"], [2, "Starfish", "Sao biển"], [3, "Turtle", "Rùa"]]],
    length: ["How long?", "Chơi bao lâu?", [["short", "10 questions", "10 câu"], ["normal", "15 questions", "15 câu"], ["long", "20 questions", "20 câu"]]],
    speed: ["Time to answer", "Thời gian trả lời", [["slow", "Slow", "Chậm"], ["normal", "Normal", "Vừa"], ["fast", "Fast", "Nhanh"], ["off", "No clock", "Không giờ"]]],
  },
  powers: { kinds: POWERS, icon: powerIcon, boost: "fins", list: (solo) => ITEMS[solo ? "solo" : "teams"] },
  chipMoods: { dive: "up", home: "up", snap: "hurt", eaten: "hurt" },
  stage: { sky: "#0a3a60", fog: [900, 1000] },
  hooks: {
    build, aim, heard, opening, chips, bar, ending, phase,
    detail(d) { if (world) world.detail = d; },
    create(o) { const g = createDive({ ...o, players: opts.players, length: opts.length, speed: opts.speed }); world.powers.deal(g.state.items); return g; },
    chip(t, i) { const n = ui.game.carried(t); return [ui.game.state.solo ? "Safe" : ui.name(i), t.bank, t.out ? "" : `<span class="sea"><span class="bagged ${n ? "" : "none"}" role="img" aria-label="${many(n)} in the bag, not safe yet">+${n}</span><span class="air" role="img" aria-label="air"><i></i></span></span>`]; },
    mark: () => "Right!",
    intro: () => ({ head: ["The treasure is down there!", "Kho báu ở dưới kia!"], body: `<p class="note">Your bubble is your air. Small and red? Swim home!${vi("Bong bóng là không khí của em. Nhỏ và đỏ? Bơi về ngay!")}</p>` }),
    act(cmd, n) {
      const g = ui.game;
      if (cmd === "home") { if (n === undefined) { ui.auto = 0; g.home(0); } else g.home(n); return true; }
      if (cmd === "go") { g.go(); return true; }
    },
    waiting: () => world.friends.some((k) => k.busy) || world.monster.feeding,      // first the monster has its moment, or the divers get home; then the words
    over() { const s = ui.game.state; party = s.end === "eaten" && s.solo ? 0 : 0.1; },
    late() { sound.bubbles(5); },
  },
});
const { opts, stage, rig, sound, shout, name } = ui, area = $("stage"), coming = ui.coming;
const kit = await loadKit(stage.renderer).catch(ui.failed);
stage.film.u.flow.value = kit.flow; stage.film.u.bloom.value = 0.5;

/* ---------- the sea ---------- */
const full = () => ui.game.state.maxShown * STARS[2] * (opts.players === 1 ? 1 : 0.6);       // a full chest
function build(fresh) {
  const want = `${opts.players}/${opts.players === 1 ? opts.who : ""}`;
  if (!fresh && want === built) return false;
  world?.dispose(); world = createWorld(stage, { floor: 8, players: opts.players, who: opts.who }); built = want; peek = null; world.powers.deal(createDive({ players: opts.players }).state.items);
  world.detail = ui.detail; stage.speed = 1; party = mood = 0; tour = saver = null; shown.fill(1); held.fill(null); world.evening = 0; sea.evening.value = 0;
  const M = world.monster, near = () => (M.at.y > (stage.focus?.y ?? 0) - 9 ? 1 : 0.4);
  M.on("rise", () => { sound.roar(); rig.bump(0.3); }); M.on("open", () => { rig.kick(-5); sound.rumble(0.8); });
  M.on("snap", () => { sound.chomp(); rig.bump(0.6); rig.kick(6); world.bubbles(M.mouth.clone(), 34, 2); }); M.on("chew", () => { sound.glub(); world.bubbles(M.mouth.clone(), 4, 1); });
  M.on("gulp", () => sound.gulp()); M.on("burp", () => { sound.burp(); rig.bump(0.35 * near()); const p = M.mouth.clone(); world.bubbles(p, 46, 2.6); }); M.on("light", () => { sound.roar(); world.sparkle(M.at.clone().add(P(0, 1.2, 1.4)), 30, "#fff3b0", 1.4); });
  world.friends.forEach((k, i) => {
    const at = () => k.group.position.clone().add(P(0, 0.7, 0.4));
    k.on("gather", () => sound.gather()); k.on("push", () => { sound.swim(); world.bubbles(at(), 9, 1); rig.kick(2.5); });
    k.on("open", (c) => { world.open(c); sound.creak(); rig.kick(-3); }); k.on("take", (c) => { world.take(c, i); sound.coins(3); world.bag(i, (k.bag.count = (k.bag.count ?? 0) + c.k)); });
    k.on("happy", () => { sound.power(); world.sparkle(at(), 14, "#ffd34a", 1); pickUp(i); });
    k.on("snap", (c) => { world.snap(c); held[i] = null; world.leak(i, 26); sound.clack(); rig.bump(0.6); rig.kick(5); }); k.on("shake", (c) => { world.shake(c); sound.glub(); }); k.on("spit", (c) => { world.spit(c); sound.bubbles(10); rig.kick(-4); });
    k.on("burst", () => { if (ui.game?.state.phase === "over" && party === 0 && !ui.finishing) world.pop(i); const p = k.group.position; world.splash(p.x, p.z, 1.3); sound.splash(); rig.kick(5); }); k.on("bank", () => { const n = k.banked ?? 0; world.bank(i, n, full()); world.bag(i, 0); k.bag.count = 0; world.fill(i, ui.game?.state.teams[i].bank ?? 0, full()); sound.coins(n); });
    k.on("splash", () => { const p = k.group.position; world.splash(p.x, p.z, 1.1); world.leak(i, 14); sound.splash(); rig.bump(0.25); });
    k.on("pop", () => { sound.bubbles(12); }); k.on("shine", () => { sound.power(); k.shining = true; }); k.on("dark", () => { k.shining = false; }); k.on("gone", () => world.bubbles(at(), 20, 1.6)); k.on("party", () => { sound.win(); world.confetti(at()); });
  });
  return true;
}

/* ---------- the camera ---------- */
const depth = (i) => (ui.game ? ui.game.state.teams[i].depth : 0);
function aim(now = false, soon = false) {
  if (ui.intro > 0 && !soon) return;
  const s = ui.game?.state, T = s?.teams, over = s?.phase === "over" && !ui.finishing, menu = !s, solo = opts.players === 1, wins = over ? ui.game.winners() : [], pts = [];
  const eaten = s ? world.friends.flatMap((k, i) => (k.sinking || (world.monster.feeding && T[i].out && depthOut[i] !== undefined && k.eaten) ? [i] : [])) : [];
  if (eaten.length && (ui.finishing || solo)) {                                                        // the monster is here and the game is over: nothing else matters now
    const p = world.friends[eaten[0]].mealAt; pts.push(P(p.x - 2.6, p.y - 3.2, 1), P(p.x + 2.6, p.y + 1.9, 1)); for (const i of eaten) pts.push(world.friends[i].mealAt.clone());
    rig.frame(pts, ui.free(), area, { from: P(0.16, 0.10, 1), pad: 0.3, side: 0.4, min: 7 }); if (now) rig.snap(); return;
  }
  if (menu) pts.push(P(-2.2, 1.9, 0), P(2.2, 0, 0), world.spot(0, 0).add(P(0, -0.7, 0)), world.spot(opts.players - 1, 0).add(P(0, -0.7, 0)));
  else if (over) { if (s.end !== "eaten") { const x = wins.map((i) => world.deck(i).x); pts.push(P(Math.min(...x) - 1.6, 3.2, 0), P(Math.max(...x) + 1.6, -1.6, 0)); } else for (const i of wins) pts.push(world.friends[i].mealAt.clone().add(P(-2, -1.5, 0)), world.friends[i].mealAt.clone().add(P(2, 2, 0))); }
  else {
    const who = T.flatMap((t, i) => (t.out ? [] : [i])), deeps = who.map(depth), top = Math.min(...deeps), low = Math.max(...deeps), far = low - top > 2;
    for (const i of who) { const p = world.spot(i, depth(i)); pts.push(p.clone().add(P(0, -0.55, 0)), p.clone().add(P(0, 1.85, 0))); if (!far || depth(i) === low) { const k = depth(i) + 1; if (k <= world.floor) pts.push(world.clamAt(i, k).add(P(0, -0.35, 0))); else pts.push(p.clone().add(P(0, -1.5, 0))); } }
    if (top === 0) pts.push(P(solo ? 0.8 : 0, solo ? 1.35 : 1.15, 0));
    if (s.phase === "choose") for (const i of who) if (T[i].home) pts.push(world.spot(i, depth(i)).add(P(0, 2.2, 0)));
  }
  if (s && !over && world.monster.busy && !world.monster.feeding && saver) pts.push(saver.clone().add(P(-1, -3.4, 0)), saver.clone().add(P(1, 2.6, 0)));
  if (s && !over) world.friends.forEach((k) => { if (k.sinking) pts.push(k.mealAt.clone().add(P(0, 3.6, 0)), k.mealAt.clone().add(P(0, -2.6, 0))); if (k.busy && !k.gone) { const g = k.group.position; pts.push(P(g.x, g.y - 0.4, g.z), P(g.x, g.y + 1.8, g.z)); } });
  if (peek && !over) pts.push(peek.at.clone().add(P(0, 0.6, 0)), peek.at.clone().add(P(0, -0.8, 0)));               // a surprise must be seen
  const turn = still() || menu ? 0.10 : Math.sin((s?.round ?? 0) * 1.7) * 0.13;
  rig.frame(pts, ui.free(), area, { from: P(turn, menu || over ? -0.015 : 0.07, 1), pad: 0.35, side: solo ? 1.25 : 1.45, min: menu ? 6.5 : 7.4 });
  if (!(ui.intro > 0)) rig.speed.max = Math.max(6, rig.place.distanceTo(rig.look) / 3);                                  // from far away (a phone, four teams) the same speed looks slow
  if (now) rig.snap();
}

/* ---------- acting: the divers always end exactly where the rules say ---------- */
const actor = (i) => world.friends[i], home = (i) => world.spot(i, depth(i)), depthOut = [];
function act3d(i, scene) { const k = actor(i); k.play(scene, home(i)); if (still()) { held[i] = null; const n = ui.game.carried(ui.game.state.teams[i]); k.bag.count = n; world.bag(i, n); pickUp(i); } }
function pickUp(i) { ui.arrive(i, (got) => world.powers.take(i, got.ledge)); }
function chips() { ui.game.state.teams.forEach((t, i) => world.powers.aside(i, coming[i].some((c) => c.ledge === t.depth) ? -1 : t.depth)); bar(ui.game.state); }
function bar(s) { document.querySelectorAll(".teams li").forEach((li, i) => { const a = li.querySelector(".air"); if (!a) return; a.firstElementChild.style.transform = `scaleX(${shown[i].toFixed(3)})`; a.classList.toggle("low", !!s.teams[i] && (shown[i] < 0.36 || ui.game.risky(s.teams[i]))); }); }

/* ---------- the game's own cards ---------- */
const many = (n) => `${n} treasure${n === 1 ? "" : "s"}`, danger = (t) => ui.game.risky(t);
function phase(s) {
  if (s.phase === "reveal" && s.solo) {
    const t = s.teams[0], last = s.round >= s.maxShown, n = ui.game.carried(t);
    if (last) return { next: button("next", "Swim home", "Bơi về", "go") };
    if (!t.depth) return {};
    const warn = danger(t) ? `<p class="note warn">Careful! One wrong answer and the monster gets you.${vi("Cẩn thận! Sai một câu nữa là quái vật nuốt em.")}</p>` : "";
    return { next: `${warn}<div class="row">${button("home", n ? `Swim home: +${n}` : "Swim home", "Bơi về cất kho báu", "go")}${button("next", "Dive deeper", "Lặn sâu hơn", "go")}</div>` };
  }
  if (s.phase === "reveal") return s.round >= s.maxShown ? { next: button("next", "Swim home", "Bơi về", "go") } : {};
  if (s.phase !== "choose") return {};
  return {
    body: `<div class="ask"><p class="prompt">Home or deeper?${vi("Bơi về hay lặn tiếp?")}</p><p class="note">Treasure counts only on the boat. Going home fills your air.${vi("Kho báu chỉ tính khi đã lên thuyền. Bơi về thì đầy lại không khí.")}</p>
      <ul class="plan">${s.teams.map((t, i) => (t.out ? "" : `<li style="${tint(i)}">${TEAMS[i][0]}: ${t.depth ? `${many(ui.game.carried(t))} in the bag` : "on the boat"}${t.depth && danger(t) ? ` <span class="warn">Low air!${vi("Sắp hết khí!")}</span>` : ""}</li>`)).join("")}</ul></div>`,
    foot: `<p class="note">Tap the teams that swim home.${vi("Chạm vào đội muốn bơi về.")}</p>${ui.teamRow("home", (t) => t.home, () => "Home!", (t) => (t.depth ? "" : " (trên thuyền)"), (t) => !t.depth)}${button("go", "Show the question", "Xem câu hỏi", "go")}`,
  };
}
function ending(s, win) {
  if (s.solo) {
    const t = s.teams[0], n = ui.game.stars(), me = { bank: t.bank }, { old, won } = ui.best(opts.length, me, (a, b) => a.bank > b.bank), got = s.end === "eaten";
    return {
      head: got ? [`Gulp! The sea monster got you${t.lost ? ` and ${many(t.lost)}` : ""}!`, `Ực! Quái vật biển nuốt em${t.lost ? ` và ${t.lost} kho báu` : ""} rồi!`] : t.bank ? [`You brought home ${many(t.bank)}!`, `Em mang về ${t.bank} kho báu!`] : ["No treasure this time. Try again!", "Lần này chưa có kho báu. Thử lại nhé!"],
      more: `${got ? "" : `<p class="stars" role="img" aria-label="${n} of 3 stars">${[0, 1, 2].map((k) => `<span class="${k < n ? "" : "off"}">★</span>`).join("")}</p>`}<p class="note">${got ? `${many(t.bank)} safe on the boat. ` : ""}${t.right} right out of ${s.round} questions. ${won && old && t.bank ? "A new best!" : old && !won ? `Your best: ${many(old.bank)}.` : ""}</p>`,
    };
  }
  const names = list(win.map((i) => TEAMS[i][0])), all = `Đội ${list(win.map((i) => TEAMS[i][1]), "và")}`, tie = win.length > 1;
  return {
    head: s.end === "last" ? [`${names} wins: the monster ate all the others!`, `${all} thắng: quái vật nuốt hết các đội khác!`] : s.end === "eaten" ? [`The monster ate everyone! ${names} lasted the longest.`, `Quái vật nuốt hết rồi! ${all} trụ lâu nhất.`] : [`${names} ${tie ? "share the treasure crown!" : "wins the treasure hunt!"}`, `${all} ${tie ? "cùng về nhất!" : "chiến thắng!"}`],
    more: `<ol class="list">${ui.game.ranking().map((t) => `<li class="place" style="${tint(t.team)}">${TEAMS[t.team][0]} <span>${t.out ? "eaten, " : ""}${many(t.bank)}, ${t.right} right</span></li>`).join("")}</ol>`,
  };
}
function celebrate() {
  party = 0; const s = ui.game.state, win = ui.game.winners(); world.monster.lurk(null); if (s.end === "eaten") return; if (s.solo && !s.teams[0].bank) { actor(0).play(actor(0).wave(), home(0)); return; }
  s.teams.forEach((t, i) => { if (t.out) return; const k = actor(i); if (win.includes(i)) { if (still()) { sound.win(); continue_(); } else k.play(k.deck(() => world.boat.localToWorld(world.deck(i).add(P(0, 0.36, -0.2))), win.indexOf(i))); } else k.play(k.wave(), home(i)); });
  function continue_() { for (const i of win) world.confetti(home(i)); }
  aim();
}

/* ---------- playing ---------- */
/* the opening: the boat in the sun, over the side, down the reef into the dark... two eyes... and quickly up again */
function opening() {
  const deep = -world.floor * STEP; rig.speed.rate = 1.7; rig.speed.max = 2.6; tour = null;   // never faster: the pale shelves would flicker past
  rig.frame([P(-3, 0, 1), P(3, 3, 1)], ui.free(), area, { min: 9 }); rig.shot(P(-5.5, 2.6, 13), P(0, 1.0, 0), 0.7, { cut: true, rate: 0.8 });
  world.friends.forEach((k) => k.play(k.wave()));
  const script = [
    [8.6, () => rig.shot(P(1.6, -5, 12.5), P(0, -6, 0), 3, { rate: 1.5 })],
    [7.5, () => { sound.splash(); world.bubbles(P(0, -1.5, 3), 50, 3.2); }],
    [6.3, () => { rig.speed.max = 6; tour = { p: P(0.4, deep + 5.2, 1.0), near: 0.15 }; rig.shot(P(2.2, deep + 1.5, 13), P(0, deep + 0.2, 0), 3.9, { rate: 1.6 }); shout("Who lives down there?", "Ai sống dưới đó vậy?", { seconds: 2.2 }); sound.rumble(0.7); }],
    [4.1, () => { tour.near = 1; sound.roar(); rig.bump(0.4); }],
    [2.9, () => { tour = null; world.monster.lurk(null); rig.release(); aim(false, true); rig.speed.rate = 2.2; world.friends.forEach((k, i) => setTimeout(() => ui.intro > 0 && k.play(k.gulp()), i * 90)); }],
  ];
  return { seconds: 9.2, script };
}

function heard(e) {
  const s = e.state, i = e.team, k = i === undefined ? null : actor(i), t = i === undefined ? null : s.teams[i], vn = i === undefined ? "" : TEAMS[i][1];
  if (e.type === "dive") { sound.right(); pickUp(i); act3d(i, k.dive(e.got.map((n) => world.clamOf(i, n)), home(i), { quick: e.got.length > 1 })); if (s.solo) ui.auto = 0; }
  if (e.type === "undo") { coming[i].length = 0; world.powers.sync(i, t.taken, s.items[i]); world.settle(i); const n = ui.game.carried(t); k.bag.count = n; world.bag(i, n); act3d(i, k.back(home(i))); }
  if (e.type === "snap") {
    sound.wrong(); pickUp(i); held[i] = shown[i]; ui.together("snapped", i, (n) => { if (!ui.hush("lost") && !ui.hush("saved")) shout(e.late ? "Time’s up! Snap!" : n.length > 1 ? "Snap! The clams bite!" : "Snap! The clam bites!", e.late ? "Hết giờ! Sò kẹp rồi!" : "Phập! Sò kẹp rồi!"); });
    if (t.air > 0) act3d(i, k.snap(world.clamOf(i, e.to), home(i))); else k.bite = world.clamOf(i, e.to);
  }
  if (e.type === "home") {
    pickUp(i); held[i] = null; k.banked = e.got; world.powers.sync(i, t.taken, s.items[i]); if (e.from) { const p = home(i); k.play(k.home(P(p.x, 0, 1.6), p, e.got), p); if (still()) { k.bag.count = 0; world.bag(i, 0); world.fill(i, t.bank, full()); } if (e.got) ui.together("banked", i, (n) => shout(s.solo ? `${many(e.got)} safe!` : `${list(n.map(name))}: treasure safe!`, "Cất kho báu an toàn!")); }
  }
  if (e.type === "saved") {
    ui.together("saved", i, (n) => shout(s.solo ? "Your lamp scares the monster away!" : `The lamp saved ${list(n.map(name))}!`, s.solo ? "Đèn làm quái vật sợ chạy mất!" : `Đèn đã cứu đội ${list(n.map((x) => TEAMS[x][1]), "và")}!`, { seconds: 3.4, high: true })); held[i] = null; const p = home(i), bite = e.snapped ? k.bite : null; saver = p;
    act3d(i, (function* () { if (bite) yield* k.snap(bite, p, true); if (!world.monster.busy) world.monster.play(world.monster.flee(() => k.group.position)); yield* k.saved(p); })());
  }
  if (e.type === "eaten") {
    pickUp(i); coming[i].length = 0; world.powers.clear(i); const p = home(i), bite = e.snapped && !still() ? k.bite : null; k.mealAt = p.clone(); k.eaten = true; depthOut[i] = t.depth; let shut = false;
    ui.together("lost", i, (n) => shout(s.solo ? "No air! The monster is coming!" : `No air! The monster wants ${list(n.map(name))}!`, s.solo ? "Hết không khí! Quái vật tới!" : `Hết không khí! Quái vật tới bắt đội ${list(n.map((x) => TEAMS[x][1]), "và")}!`, { seconds: 3, high: true }));
    if (still()) { k.vanish(); world.air(i, 0, false); return; }
    k.taken((function* () { if (bite) yield* k.snap(bite, p, true); held[i] = null; world.pop(i); world.monster.feed({ at: () => k.group.position, shut: () => { shut = true; } }); yield* k.eaten_(() => shut); })());
  }
  if (e.type === "item") { if (still() || !k.busy) pickUp(i); }
  if (e.type === "use" && e.later) { sound.power(); shout(s.solo ? `${POWERS[e.item].en} on!` : `${name(i)}: ${POWERS[e.item].en} on!`, "Đã bật cho câu sau!"); k.kick("squash", 5); }
  else if (e.type === "use") {
    if (e.item === "tank") { sound.bubbles(14); sound.power(); world.bubbles(k.group.position.clone().add(P(0, 0.6, 0.5)), 24, 1.4); shout(e.auto ? "Just in time! The spare tank opens!" : s.solo ? "More air!" : `${name(i)}: more air!`, e.auto ? "Vừa kịp! Bình khí tự mở rồi!" : "Thêm không khí rồi!"); k.kick("squash", 6); }
    if (e.item === "fins") { sound.rocket(); shout(s.solo ? "Flippers on!" : `${name(i)}: flippers on!`, "Đeo chân vịt rồi! Đúng thì lấy hai!"); k.kick("squash", 5); }
    if (e.item === "clue") { sound.power(); shout(s.gone.length > 1 ? "Two wrong answers are gone!" : "One wrong answer is gone!", s.gone.length > 1 ? "Bớt hai đáp án sai rồi!" : "Bớt một đáp án sai rồi!"); }
  }
  if (e.type === "drop") {                                                                                        // luck: a power-up pops up ahead of somebody
    peek = { at: world.powers.put(i, e.ledge, e.item), left: 4 }; sound.pop(); if (!$("shout").classList.contains("on")) shout(s.solo ? "Look! A surprise!" : `Surprise! ${name(i)}: ${POWERS[e.item].en}!`, s.solo ? `Nhìn kìa! ${POWERS[e.item].vi}!` : `Bất ngờ! Đội ${TEAMS[i][1]}: ${POWERS[e.item].vi}!`, { high: true });
  }
  if (e.type === "question") { world.evening = Math.max(0, (s.round - 1) / Math.max(1, s.maxShown - 1)) ** 1.4; if (s.round === s.maxShown) shout("Last question!", "Câu cuối cùng!"); }
}

const focus = new THREE.Vector3(); stage.focus = focus;
stage.onTick((dt, _, real) => {
  stage.speed += (1 - stage.speed) * Math.min(1, real * 6); if (peek && (peek.left -= real) <= 0) { peek = null; aim(); } ui.tick(real); let worst = 0, who = null, far = 0;
  if (ui.game) {
    const s = ui.game.state;
    s.teams.forEach((t, i) => {
      const goal = held[i] ?? t.air; shown[i] += (goal - shown[i]) * (1 - Math.exp(-real * 5)); if (still()) shown[i] = t.air; if (s.phase !== "over" || ui.finishing) world.air(i, shown[i], !t.out || (actor(i).sinking && !!held[i]));
      const d = s.phase === "over" || t.out ? 0 : clamp((0.52 - shown[i]) / 0.40, 0, 1), fear = Math.max(d, !t.out && t.depth && ui.game.risky(t) ? 0.45 : 0); actor(i).danger += (fear * 0.9 - actor(i).danger) * Math.min(1, real * 2); if (fear > worst) { worst = fear; who = i; }
    });
    if (ui.intro <= 0) world.threat(who, worst); far = worst;
    if (far > 0.5 && s.phase === "question" && !s.paused && s.speed !== "off" && (beat -= real) <= 0) { beat = 1.2 - far * 0.45; sound.heart(); }
    if (party && !world.friends.some((k) => k.busy)) { if ((party += real) > 0.5) celebrate(); }
    const moving = world.friends.some((k) => k.busy) || world.monster.feeding; rig.speed.rate = ui.intro > 0 ? rig.speed.rate : world.friends.some((k) => k.flying) ? 3.6 : 2.4; if ((moving || stirred) && ui.intro <= 0 && !rig.staged) { aim(); stirred = moving; }
  } else world.threat(null, 0);
  if (tour) world.threat(-1, tour.near, tour.p);
  mood += (far * 0.55 - mood) * Math.min(1, real * 1.5); sound.rumbleBed(ui.game ? 0.12 + mood * 0.6 : 0);
  focus.copy(rig.at); world.tick(dt); rig.tick(real); clearWater();
  const f = stage.film.u; f.time.value += real; f.mood.value = mood * 0.5; f.haze.value = 0;
});
/* the water starts to hide things only behind the divers, however far back the camera goes */
function clearWater() { const cam = stage.camera, away = cam.position.z; sea.near.value = Math.max(8, away * 1.03 + 0.5 + Math.max(0, away - 16) * 0.12); sea.thick.value = 15 + Math.max(0, away - 16) * 0.5; if (Math.abs(cam.far - away - 200) > 4) { cam.far = away + 200; cam.near = Math.max(0.1, away / 60); cam.updateProjectionMatrix(); } }
await ui.open({ deal(items) { ui.game.state.items = items; ui.game.state.luck = 0; world.powers.deal(items); }, get world() { return world; }, sea, clearWater });
