/* Lava Climb: joins the rules, the world and the page. The rules decide everything, the world shows it, the page asks. */
import * as THREE from "three";
import { still } from "../lib/motion.js";
import { createShell, $, vi, say, button, list, TEAMS, tint } from "../lib/shell.js";
import { createClimb, ITEMS } from "./rules.js";
import { createWorld, loadKit, STEP } from "./world.js";
import { air } from "./shading.js";
import { POWERS, powerIcon } from "./powers.js";

const P = (x, y, z) => new THREE.Vector3(x, y, z);
let peek = null, world = null, built = "", warned = false, party = 0, slow = 0, beat = 0, stirred = false, mood = 0, flood = 0;   // flood: the lake over the last one

const ui = createShell({
  id: "lava-climb",
  words: {
    goal: ["Get out before the lava gets you! Right answers climb, wrong answers break the rock. One touch of the lava and you are out!", "Thoát ra trước khi dung nham tới! Đúng thì leo lên, sai thì đá vỡ. Chạm dung nham là thua!"],
    start: ["Start climbing", "Bắt đầu leo"], again: ["Climb again", "Leo lại"], hold: ["Answers up! Stop the lava", "Giơ đáp án!"],
  },
  defaults: { height: 12 }, order: ["players", "who", "height", "speed"],
  picks: {
    who: ["Your climber", "Bạn leo núi", TEAMS.map(([en, v], i) => [i, en, v])],
    height: ["How high?", "Leo cao bao nhiêu?", [[8, "Short", "8 bậc"], [12, "Normal", "12 bậc"], [16, "Long", "16 bậc"]]],
    speed: ["Lava speed", "Tốc độ dung nham", [["slow", "Slow", "Chậm"], ["normal", "Normal", "Vừa"], ["fast", "Fast", "Nhanh"], ["off", "No clock", "Không giờ"]]],
  },
  powers: { kinds: POWERS, icon: powerIcon, boost: "rocket", list: (solo) => ITEMS[solo ? "solo" : "teams"] },
  chipMoods: { burn: "hurt", fall: "hurt", caught: "hurt" },
  stage: { sky: "#1c1016", fog: [40, 140] },
  hooks: {
    build, aim, heard, opening,
    detail(d) { if (world) world.detail = d; },
    create(o) { const g = createClimb({ ...o, players: opts.players, height: opts.height, speed: opts.speed }); world.powers.deal(g.state.items); return g; },
    chip: (t, i) => [ui.game.state.solo ? "Step" : ui.name(i), t.steps],
    chips, bar, ending, phase, mark: (t) => `Up ${t.steps - t.base}`, menu: () => { warned = false; },
    intro: () => ({ head: ["Look up! That is the way out.", "Nhìn lên! Lối thoát ở trên kia."] }),
    act(cmd, n) {
      const g = ui.game, s = g.state;
      if (cmd === "safe") g.setLeap(0, false);
      if (cmd === "leap") { if (n === undefined) g.setLeap(0, true); else g.setLeap(n, !s.teams[n].leap); }
      if (cmd === "go") g.go();
    },
    waiting: () => world.climbers.some((k) => k.sinking),                   // first the lava has its moment, then the words
    over() { const s = ui.game.state; party = s.end === "top" || s.end === "last" ? 0.1 : 0; if (s.end === "rounds" && !s.solo) world.climbers.forEach((k, i) => { if (ui.game.winners().includes(i)) k.play(k.party(true), home(i)); }); },
    late() { sound.rumble(0.7); world.erupt(0.8); },
  },
});
const { opts, stage, rig, sound, shout, name } = ui, area = $("stage"), coming = ui.coming;
const kit = await loadKit(stage.renderer).catch(ui.failed);
stage.film.u.flow.value = kit.flow;

/* ---------- the volcano ---------- */
/* where the picture shows the lava: below the first rock it is drawn a little higher, so it is in sight from the start */
const shown = (lava) => (lava < -0.6 ? -0.6 + (lava + 0.6) * 0.5 : lava);
function build(fresh) {
  const want = `${opts.height}/${opts.players}/${opts.players === 1 ? opts.who : ""}`;
  if (!fresh && want === built) return false;
  world?.dispose(); world = createWorld(stage, { height: opts.height, players: opts.players, who: opts.who }); built = want; peek = null;
  world.powers.deal(createClimb({ players: opts.players, height: opts.height }).state.items);                     // something to see behind the menu
  world.detail = ui.detail; world.setLava(-1.8, true); stage.speed = 1; slow = party = mood = flood = 0; air.heat.value = 1;
  world.onSplash = (power) => { if (power > 0.6) sound.splash(); };
  world.climbers.forEach((k, i) => {
    k.on("gather", ({ big }) => { sound.gather(); if (big) { rig.kick(-5); sound.rumble(0.5); } });
    k.on("takeoff", ({ big }) => { sound.jump(big); rig.kick(big ? 7 : 3); if (ui.game && !k.falling) world.press(i, k.from ?? 0, 5); if (k.rocket) sound.rocket(); if (big && opts.players < 3) slow = 0.75; });
    k.on("land", ({ power, big, hard }) => { const n = ui.game ? ui.game.state.teams[i].steps : 0; world.press(i, n, power); sound.land(Math.min(1.3, power / 9)); rig.bump(hard ? 0.5 : big ? 0.45 : 0.2); rig.kick(hard || big ? -4 : -1.6); k.from = n; k.rocket = false; pickUp(i); });
    k.on("crack", () => { world.crack(i, k.from ?? 0); sound.crumble(); rig.bump(0.4); });
    k.on("break", ({ quick }) => { world.shatter(i, k.from ?? 0, quick); sound.shatter(); rig.bump(0.6); rig.kick(4); });
    const at = () => world.spot(i, ui.game?.state.teams[i].steps ?? 0);
    k.on("caught", ({ rise }) => { world.engulf(i, at(), rise); sound.sizzle(); rig.bump(0.3); });
    k.on("splash", ({ power }) => { const p = k.group.position; world.splash(p.x, p.z + 0.2, power, world.surface(i)); sound.splash(); rig.bump(power * 0.3); });
    k.on("glub", () => { const p = k.group.position; world.splash(p.x + (Math.random() - 0.5) * 0.6, p.z + 0.4, 0.4, world.surface(i)); sound.glub(); });
    k.on("gone", () => { const p = at(); world.gulp(i, p); world.engulf(i, p, null); sound.splash(); sound.rumble(1); rig.bump(0.6); rig.kick(4); });
    k.on("scorch", () => { sound.sizzle(); world.splash(k.group.position.x, k.group.position.z + 0.4, 1.7); rig.bump(0.55); rig.kick(5); });
  });
  return true;
}
/* show every team, and the lava too when it is close enough to matter; low and looking up when calm, higher when the lava is near */
function aim(now = false, soon = false) {
  if (ui.intro > 0 && !soon) return;
  const T = ui.game?.state.teams, over = ui.game?.state.phase === "over" && !ui.finishing, winners = over ? ui.game.winners() : [], menu = !ui.game;
  const victims = ui.game ? world.climbers.flatMap((k, i) => (k.sinking ? [i] : [])) : [];
  if (victims.length && (ui.finishing || T.length === 1)) {                                            // the lava takes someone and the game is over: nothing else matters now
    const pts = victims.flatMap((i) => { const p = world.spot(i, T[i].steps), y = world.climbers[i].group.position.y; return [p.clone().add(P(-1.3, -0.5, 0)), p.clone().add(P(1.3, 0, 0)), P(p.x, Math.max(p.y + 2.1, y + 1.7), p.z)]; });
    rig.frame(pts, ui.free(), area, { from: P(0.12, 0.4, 1), pad: 0.35, side: 1, min: 5.4 }); if (now) rig.snap(); return;
  }
  const who = ui.game ? T.flatMap((t, i) => (over ? winners.includes(i) : !t.out) ? [i] : []) : Array.from({ length: opts.players }, (_, i) => i); if (!who.length) who.push(...T.keys());
  const step = (i) => (ui.game ? T[i].steps : 0), steps = who.map(step), high = Math.max(...steps), low = over ? high : Math.min(...steps), far = high - low > 3;
  const pts = who.flatMap((i) => [world.spot(i, step(i)).add(P(0, menu ? 0 : -0.5, 0)), world.spot(i, step(i)).add(P(0, 1.75, 0))]);
  const lava = ui.game ? shown(ui.game.state.lava) : -1.8, next = Math.min(opts.height, high + (far ? 0 : 1)), sky = high >= opts.height;
  if (!menu && !sky && !over) { pts.push(P(0, Math.max(lava, low - (far ? 0.7 : opts.players === 1 ? 1.25 : 1.3)) * STEP, 1.2)); if (!far) pts.push(world.spot(0, next).add(P(0, next === opts.height ? 1.6 : 0.5, 0))); }
  world.climbers.forEach((k, i) => { if (k.busy && (!over || winners.includes(i))) { const g = k.group.position, y = k.sinking ? Math.max(g.y, world.spot(i, step(i)).y - 0.2) : g.y; pts.push(P(g.x, y - 0.2, g.z), P(g.x, y + 1.5, g.z)); } });   // whoever is moving stays in the picture
  if (peek && !over) pts.push(peek.at.clone().add(P(0, 0.7, 0)));                                                // a surprise must be seen
  if (menu) pts.push(P(0, -1.5, 2)); if (sky) pts.push(P(0, high * STEP + (over ? 3.4 : 2.6), 1));
  const near = Math.max(0, Math.min(1, 1 - (low - lava - 0.5) / 2)), turn = still() ? 0 : Math.sin((ui.game?.state.round ?? 0) * 1.9) * 0.16;
  rig.frame(pts, ui.free(), area, { from: P(menu ? 0.22 : turn, sky ? 0.06 : menu ? 0.2 : 0.22 + near * 0.16, 1), pad: 0.45, side: opts.players > 1 ? 1.3 : 1.15, min: menu ? 5.2 : 7 });
  if (now) rig.snap();
}

/* ---------- acting: the climbers always end exactly where the rules say ---------- */
const actor = (i) => world.climbers[i], home = (i) => world.spot(i, ui.game.state.teams[i].steps);
function act3d(i, scene, end = home(i)) { const k = actor(i), n = ui.game.state.teams[i].steps; world.steady(i, n); k.play(scene, end); if (still()) k.from = n; }
function climbTo(i, undo) { const k = actor(i), to = home(i), up = ui.game.state.teams[i].steps - (k.from ?? 0); act3d(i, k.jump(to, { big: up >= 3 || k.rocket, quick: undo, rocket: k.rocket })); }

/* a power-up is seen when the climber gets there: the bubble pops, the icon flies to the team */
function pickUp(i) { ui.arrive(i, (got) => world.pop(i, got.ledge)); }
/* what the picture must show besides the climbers: the gauge, shields, moved-aside power-ups, frozen lava */
function chips() {
  const s = ui.game.state; world.cold = s.frozen; $("gauge").classList.toggle("cold", s.frozen);
  s.teams.forEach((t, i) => { world.shield(i, t.item === "shield" && !coming[i].some((c) => c.item === "shield") ? "on" : "away"); world.powers.aside(i, coming[i].some((c) => c.ledge === t.steps) ? -1 : t.steps); });
  const at = (n) => `${Math.max(0, Math.min(100, ((n + 2) / (s.height + 2)) * 100))}%`;
  if (!$("hot")) $("gauge").innerHTML = `<div class="hot" id="hot"></div>${s.teams.map((_, i) => `<div class="dot" style="${tint(i)};--dx:${(i - (s.teams.length - 1) / 2) * 7}px"></div>`).join("")}<span class="end">Top</span><span id="marks"></span>`;
  if (s.solo) { const waits = world.powers.items.filter((p) => p.here).map((p) => `<img class="on" src="${powerIcon(p.kind)}" alt="" style="bottom:${at(p.ledge)}">`).join(""); if ($("marks").innerHTML !== waits) $("marks").innerHTML = waits; }   // with teams every lane has its own
  document.querySelectorAll(".gauge .dot").forEach((d, i) => { d.style.bottom = `min(${at(s.teams[i].steps)}, 100% - 12px)`; d.classList.toggle("out", !!s.teams[i].out); });
}
function bar(s) { if ($("hot")) $("hot").style.height = `${Math.max(0, Math.min(100, ((shown(s.lava) + 2) / (s.height + 2)) * 100))}%`; }

/* ---------- the game's own cards ---------- */
function phase(s) {
  if (s.phase === "reveal") return { small: (t) => (s.isLeap && t.leap ? " (nhảy xa)" : "") };
  if (s.phase !== "leap") return {};
  return {
    body: `<div class="ask"><p class="prompt">Big leap! How brave are you?${vi("Cú nhảy lớn! Em có dám không?")}</p>
      <p class="note">Leap: right goes up 3, wrong falls down 3.${vi("Nhảy xa: đúng lên 3 bậc, sai rơi 3 bậc.")}</p><p class="note">Step: right goes up 1, wrong stays at the same height.${vi("Bước an toàn: đúng lên 1 bậc, sai vẫn ở bậc cũ.")}</p></div>`,
    foot: s.solo ? `<div class="row">${button("safe", "Safe step", "Bước an toàn", "go")}${button("leap", "Big leap", "Nhảy xa", "go")}</div>`
      : `<p class="note">Tap the teams that want to leap.${vi("Chạm vào đội muốn nhảy xa.")}</p>${ui.teamRow("leap", (t) => t.leap, () => "Leap!")}${button("go", "Show the question", "Xem câu hỏi", "go")}`,
  };
}
function ending(s, win) {
  if (s.solo) {
    const me = { steps: s.teams[0].steps, asked: s.round }, { old, won } = ui.best(opts.height, me, (a, b) => a.steps > b.steps || (a.steps === b.steps && a.asked < b.asked)), close = me.steps > s.height * 0.6;
    return {
      head: s.end === "top" ? ["You made it out!", "Em đã thoát ra rồi!"] : [`${close ? "So close! " : ""}The lava got you at step ${me.steps}.`, `${close ? "Suýt được rồi! " : ""}Dung nham nuốt em ở bậc ${me.steps}.`],
      more: `<p class="note">${s.teams[0].right} right out of ${s.round} questions. ${won && old ? "A new best!" : old && !won ? `Your best: step ${old.steps} in ${old.asked} questions.` : ""}</p>`,
    };
  }
  const names = list(win.map((i) => TEAMS[i][0])), all = `Đội ${list(win.map((i) => TEAMS[i][1]), "và")}`, many = win.length > 1;
  return {
    head: s.end === "last" ? [`${names} wins: the last one standing!`, `${all} thắng: đội cuối cùng còn trụ lại!`] : s.end === "lava" ? [`The lava got everyone! ${names} lasted the longest.`, `Dung nham nuốt hết rồi! ${all} trụ lâu nhất.`] : [`${names} ${many ? "share the top!" : "wins the climb!"}`, `${all} ${many ? "cùng về nhất!" : "chiến thắng!"}`],
    more: `<ol class="list">${ui.game.ranking().map((t) => `<li class="place" style="${tint(t.team)}">${TEAMS[t.team][0]} <span>${t.out ? "caught at" : ""} step ${t.steps}, ${t.right} right</span></li>`).join("")}</ol>`,
  };
}
function celebrate() {
  party = 0; sound.win(); const win = ui.game.winners(), n = ui.game.state.teams[win[0]].steps, x = world.spot(win[0], n).x;
  world.climbers.forEach((k, i) => ui.game.state.teams[i].out || k.play(win.includes(i) ? k.party(n < opts.height) : k.watchUp(), home(i)));
  for (const i of win) world.confetti(world.spot(i, n));
  if (n < opts.height) { rig.release(); aim(); return; }                                          // the last one standing: just show the winner
  const f = rig.place.clone().sub(rig.look); rig.shot(rig.look.clone().add(f.clone().multiplyScalar(opts.players === 1 ? 0.86 : 0.7)).add(P(2.2, -0.4, 0)), rig.look.clone().add(P(x * 0.25, -0.1, 0)), 3.2, { rate: 1.3 });
}


/* ---------- playing ---------- */
/* the opening: down from the sky, over the rim, into the fire */
function opening() {
  const top = opts.height * STEP; rig.speed.rate = 1.7;
  rig.frame([P(-4, 0, 1), P(4, 4, 1)], ui.free(), area, { min: 9 });
  rig.shot(P(7, top + 7.5, 24), P(0, top + 1.2, -6), 1.7, { cut: true, rate: 0.7 });
  world.climbers.forEach((k) => k.play(k.watchUp()));
  const script = [
    [4.3, () => { rig.shot(P(3.4, 7, 15), P(0, 2.6, 0), 1.5, { rate: 1.9 }); shout("The volcano is waking up!", "Núi lửa thức giấc rồi!", { seconds: 2.2 }); sound.rumble(0.8); }],
    [2.9, () => { world.erupt(1.5); sound.rumble(1.2); sound.splash(); rig.bump(0.55); world.climbers.forEach((k, i) => setTimeout(() => ui.intro > 0 && k.play(k.gulp()), i * 90)); }],
    [2.6, () => { rig.release(); aim(false, true); rig.speed.rate = 2.4; }],
  ];
  return { seconds: 7.5, script };
}
/* a climber already flying somewhere (the lava came in the same moment) must finish that flight */
function settled(i, from) { return still() || (!actor(i).flying && actor(i).group.position.distanceTo(world.spot(i, from)) < 0.05); }
function fallDown(i, e) {
  const k = actor(i), to = home(i); k.rocket = false;
  if (!settled(i, e.from)) act3d(i, k.jump(to, { quick: true }));                                             // still in the air from the lava: just land in the right place
  else act3d(i, e.moved ? k.drop(to, e.moved > 1 ? -1 : 0) : k.scramble(to));
}
/* the lava has climber i: over the rock, or straight in when the rock broke */
function takeAway(i, from) {
  const k = actor(i); k.rocket = false; world.shield(i, "away"); world.powers.clear(i); coming[i].length = 0;
  if (still()) { k.vanish(); return; }
  const how = from === null && settled(i, ui.game.state.teams[i].steps) ? "rising" : from !== null && settled(i, from) ? "broken" : "falling";
  if (how === "rising") world.steady(i, ui.game.state.teams[i].steps);
  k.taken(k.swallow(() => world.surface(i), how, home(i)));
}

function heard(e) {
  const s = e.state, i = e.team;
  if (e.type === "climb") {
    if (e.undo) { coming[i].length = 0; world.powers.sync(i, s.teams[i].taken, s.items[i]); } else sound.right();
    actor(i).rocket = !e.undo && s.teams[i].boost; climbTo(i, e.undo);
  }
  if (e.type === "fall") { sound.wrong(); if (!e.into) { fallDown(i, e); ui.together("fallen", i, (n) => { if (!ui.hush("lost")) shout(e.late ? "Time’s up! The rock breaks!" : n.length > 1 ? "Crack! The rocks break!" : "Crack! The rock breaks!", e.late ? "Hết giờ! Đá vỡ rồi!" : "Rắc! Đá vỡ rồi!"); }); } }
  if (e.type === "caught") { takeAway(i, e.from); world.erupt(0.4); sound.rumble(1); ui.together("lost", i, (n) => shout(s.solo ? "The lava got you!" : `The lava got ${list(n.map(name))}!`, s.solo ? "Dung nham nuốt em rồi!" : `Dung nham nuốt đội ${list(n.map((x) => TEAMS[x][1]), "và")} rồi!`, { seconds: 3.4, high: !s.solo })); }
  if (e.type === "saved") { sound.shield(); if (settled(i, s.teams[i].steps)) act3d(i, actor(i).saved()); world.shield(i, "off"); shout(s.solo ? "The shield saved you!" : `The shield saved ${name(i)}!`, s.solo ? "Khiên đã cứu em!" : `Khiên đã cứu đội ${TEAMS[i][1]}!`); }
  if (e.type === "item") { if (still() || !actor(i).busy) pickUp(i); }
  if (e.type === "use") {
    if (e.later) { sound.power(); shout(s.solo ? `${POWERS[e.item].en} is on!` : `${name(i)}: ${POWERS[e.item].en} is on!`, "Đã bật cho câu sau!"); actor(i).kick("squash", 5); return; }
    if (e.item === "ice") { sound.freeze(); rig.bump(0.25); shout(e.auto ? "Just in time! The ice stops the lava!" : "The lava is frozen!", e.auto ? "Vừa kịp! Băng chặn dung nham rồi!" : "Dung nham đóng băng rồi!"); }
    if (e.item === "rocket") { sound.rocket(); shout(s.solo ? "Rocket ready!" : `${name(i)}: rocket ready!`, "Tên lửa sẵn sàng!"); actor(i).kick("squash", 5); }
    if (e.item === "clue") { sound.power(); shout(s.gone.length > 1 ? "Two wrong answers are gone!" : "One wrong answer is gone!", s.gone.length > 1 ? "Bớt hai đáp án sai rồi!" : "Bớt một đáp án sai rồi!"); }
  }
  if (e.type === "burn") { world.erupt(1.3); world.shield(i, "off"); sound.shield(); act3d(i, actor(i).scorch(home(i))); shout(s.solo ? "The shield saved you!" : `The shield saved ${name(i)}!`, s.solo ? "Khiên đã cứu em!" : `Khiên đã cứu đội ${TEAMS[i][1]}!`); }
  if (e.type === "drop") {                                                                                        // luck: a power-up pops up ahead of somebody
    peek = { at: world.powers.put(i, e.ledge, e.item), left: 4 }; sound.pop(); if (!$("shout").classList.contains("on")) shout(s.solo ? "Look! A surprise!" : `Surprise! ${name(i)}: ${POWERS[e.item].en}!`, s.solo ? `Nhìn kìa! ${POWERS[e.item].vi}!` : `Bất ngờ! Đội ${TEAMS[i][1]}: ${POWERS[e.item].vi}!`);
  }
  if (e.type === "leap") { sound.rumble(0.9); world.erupt(1); shout("Big leap!", "Cú nhảy lớn!", { seconds: 1.6 }); world.climbers.forEach((k) => { if (!k.busy && !still()) k.play(k.gulp()); }); }
  if (e.type === "question") {
    if (!warned && Math.max(...s.teams.map((t) => t.steps)) > s.height * 0.6 && s.speed !== "off") { warned = true; world.erupt(1.4); sound.rumble(1.2); rig.bump(0.4); shout("The lava is speeding up!", "Dung nham dâng nhanh hơn!"); }
  }
  if (s.solo && e.type === "climb") ui.auto = s.teams[0].leap || s.teams[0].boost ? 3.9 : 2.5;  // alone, a right answer moves on by itself, after the landing
  if (e.type === "item" && s.solo && ui.auto) ui.auto += 1.6;                                                      // time to read what it does
}

/* the fog always starts behind the climbers, however far back the camera goes */
function clearAir() { const cam = stage.camera, away = cam.position.z; air.fogNear.value = Math.max(16, away + 4); air.fogFar.value = Math.max(70, away + 80); if (Math.abs(cam.far - away - 260) > 4) { cam.far = away + 260; cam.near = Math.max(0.1, away / 60); cam.updateProjectionMatrix(); } }
const lavaUp = new THREE.Vector3();
stage.onTick((dt, _, real) => {
  const g = ui.game;
  if (slow > 0) { const k = world.climbers.find((c) => c.flying && c.apex > 0.55); if (k) slow -= real; stage.speed += ((k && slow > 0 ? 0.38 : 1) - stage.speed) * Math.min(1, real * 9); } else stage.speed += (1 - stage.speed) * Math.min(1, real * 6);
  if (g?.state.teams.every((t) => t.out)) flood = Math.min(0.95, flood + real * 0.35);                                  // nobody left: the lake goes on rising
  if (peek && (peek.left -= real) <= 0) { peek = null; aim(); }
  ui.tick(real); let danger = 0;
  if (ui.game) {
    const s = ui.game.state; world.setLava(shown(s.lava) + flood, still());
    s.teams.forEach((t, i) => { const d = s.phase === "over" || s.frozen || t.out ? 0 : Math.max(0, Math.min(1, 1 - (t.steps - s.lava - 0.35) / 1.5)); actor(i).danger += (d - actor(i).danger) * Math.min(1, real * 2); danger = Math.max(danger, d); });
    if (danger > 0.45 && s.phase === "question" && (beat -= real) <= 0) { beat = 1.15 - danger * 0.45; sound.heart(); }
    if (party && !world.climbers.some((k) => k.flying)) { if ((party += real) > 0.7) celebrate(); }
    const moving = world.climbers.some((k) => k.busy); rig.speed.rate = ui.intro > 0 ? rig.speed.rate : world.climbers.some((k) => k.flying) ? 4.2 : 2.6; if ((moving || stirred) && ui.intro <= 0 && !rig.staged) { aim(); stirred = moving; }
  }
  world.climbers.forEach((k) => { if (k.flying && k.scorched) world.smokeTrail(k.group.position); else if (k.flying && k.rocket) world.rocketTrail(k.group.position); });
  mood += (danger * 0.8 - mood) * Math.min(1, real * 1.5); sound.rumbleBed(ui.game ? 0.25 + mood * 0.6 : 0);
  world.tick(dt); rig.tick(real); clearAir();
  const f = stage.film.u, c = stage.camera; f.time.value += real; f.mood.value = mood; lavaUp.set(0, world.lavaY(), 2).project(c); f.hazeY.value = lavaUp.y * 0.5 + 0.5; f.haze.value = still() ? 0 : 0.9 + mood * 0.5;
});
await ui.open({ deal(items) { ui.game.state.items = items; ui.game.state.luck = 0; world.powers.deal(items); }, get world() { return world; }, air, clearAir });
