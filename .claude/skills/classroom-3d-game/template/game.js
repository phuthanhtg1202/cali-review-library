/* GAME_NAME: joins the rules, the world and the page. The rules decide everything, the world shows it, the page asks.
   The whole page (menu, card, clock, teams, keys, end screen) is ../lib/shell.js; its first lines list every hook. */
import * as THREE from "three";
import { still } from "../lib/motion.js";
import { createShell, $, list, TEAMS, tint } from "../lib/shell.js";
import { createGame } from "./rules.js";
import { createWorld, loadKit } from "./world.js";
const P = (x, y, z) => new THREE.Vector3(x, y, z); let world = null, built = "", stirred = false;

const ui = createShell({
  id: "GAME_ID",
  words: { goal: ["Get to the gold block before the water gets you!", "Đến khối vàng trước khi nước dâng tới!"], start: ["Start", "Bắt đầu"], again: ["Play again", "Chơi lại"], hold: ["Answers up! Stop the clock", "Giơ đáp án!"] },
  defaults: { length: 8 }, order: ["players", "who", "length", "speed"],
  picks: { length: ["How long?", "Chơi bao lâu?", [[5, "Short", "Ngắn"], [8, "Normal", "Vừa"], [12, "Long", "Dài"]]] },
  chipMoods: { right: "up", caught: "hurt" },
  stage: { sky: "#bfe0f2", fog: [40, 120] },
  hooks: {
    build, aim, heard, opening, ending,
    create: (o) => createGame({ ...o, players: opts.players, length: opts.length, speed: opts.speed }),
    chip: (t, i) => [ui.game.state.solo ? "Step" : ui.name(i), t.step], mark: () => "Up 1",
    waiting: () => world.friends.some((k) => k.sinking),           // first the scene, then the words
    over() { const s = ui.game.state; if (s.end !== "caught") { sound.win(); ui.game.winners().forEach((i) => world.friends[i].play(world.friends[i].party(), home(i))); } },
  },
});
const { opts, rig, sound, shout, stage } = ui, area = $("stage"); await loadKit(stage.renderer).catch(ui.failed);
const home = (i) => world.spot(i, ui.game.state.teams[i].step);

function build(fresh) {
  const want = `${opts.length}/${opts.players}/${opts.players === 1 ? opts.who : ""}`; if (!fresh && want === built) return false;
  world?.dispose(); world = createWorld(stage, opts); built = want; world.setDanger(-2.4);
  world.friends.forEach((k) => { k.on("gather", () => sound.gather()); k.on("takeoff", () => { sound.jump(); rig.kick(3); }); k.on("land", () => { sound.land(0.7); rig.bump(0.2); world.dust(k.group.position); }); k.on("gone", () => { sound.splash(); rig.bump(0.5); }); });
  return true;
}
/* everyone who still plays in the free part of the screen, whoever is moving too */
function aim(now = false, soon = false) {
  if (ui.intro > 0 && !soon) return;
  const T = ui.game?.state.teams, pts = world.friends.flatMap((k, i) => { if (T?.[i].out && !k.sinking) return []; const p = world.spot(i, T ? T[i].step : 0), g = k.group.position; return [p.clone().add(P(0, -0.6, 0)), p.clone().add(P(0, 1.8, 0)), g.clone(), g.clone().add(P(0, 1.6, 0))]; });
  if (!pts.length) pts.push(P(0, 0, 0), P(0, 2, 0)); rig.frame(pts, ui.free(), area, { from: P(0.12, 0.42, 1), pad: 0.5, side: 1.1, min: 7 }); if (now) rig.snap();
}
/* the opening: from the goal down to the friends */
function opening() { const top = world.spot(0, opts.length); rig.shot(P(5, top.y + 4, top.z + 11), P(0, top.y, top.z), 1.4, { cut: true, rate: 1 }); world.friends.forEach((k) => k.play(k.watchUp())); return { seconds: 3.4, script: [[2, () => { rig.release(); aim(false, true); }]] }; }

function heard(e) {
  const i = e.team, k = world.friends[i], solo = e.state.solo;
  if (e.type === "right") { sound.right(); k.play(k.hop(home(i)), home(i)); if (solo) ui.auto = 2.4; }
  if (e.type === "undo") k.play(k.hop(home(i)), home(i));
  if (e.type === "wrong") { sound.wrong(); k.play(k.slip(home(i)), home(i)); shout(e.late ? "Time’s up!" : "Oh no!", e.late ? "Hết giờ!" : "Ôi không!"); }
  if (e.type === "caught") { if (still()) k.vanish(); else k.taken(k.caught()); ui.together("caught", i, (n) => shout(solo ? "The water got you!" : `The water got ${list(n.map(ui.name))}!`, "Nước dâng tới rồi!", { seconds: 3, high: true })); }
}
function ending(s, win) {
  if (s.solo) return { head: s.end === "caught" ? [`The water got you at step ${s.teams[0].step}.`, `Nước cuốn em ở bậc ${s.teams[0].step}.`] : ["You made it!", "Em đến nơi rồi!"], more: `<p class="note">${s.teams[0].right} right out of ${s.round} questions.</p>` };
  const names = list(win.map((i) => TEAMS[i][0]));
  return { head: s.end === "caught" ? [`The water got everyone! ${names} lasted the longest.`, "Nước cuốn hết rồi!"] : [`${names} ${win.length > 1 ? "share the win!" : "wins!"}`, "Chiến thắng!"], more: `<ol class="list">${ui.game.ranking().map((t) => `<li class="place" style="${tint(t.team)}">${TEAMS[t.team][0]} <span>step ${t.step}, ${t.right} right</span></li>`).join("")}</ol>` };
}
stage.onTick((dt, _, real) => {
  ui.tick(real); const s = ui.game?.state;
  if (s) { world.setDanger(s.danger); s.teams.forEach((t, i) => { world.friends[i].danger = t.out || s.phase === "over" ? 0 : Math.max(0, Math.min(1, 1 - (t.step - s.danger - 0.4) / 1.4)); }); }
  const moving = world.friends.some((k) => k.busy); if ((moving || stirred) && ui.intro <= 0 && !rig.staged) { aim(); stirred = moving; }
  world.tick(dt); rig.tick(real);
});
await ui.open({ get world() { return world; } });
