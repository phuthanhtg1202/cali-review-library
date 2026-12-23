/* Test bench, not a game: it uses every starter module once with a unit's real questions.
   Open as index.html?unit=<folder in public/reviews>&teams=1..4&speed=slow|normal|fast|off&rounds=N */
import * as THREE from "three";
import { createStage, webglWorks } from "./stage.js";
import { createMotion, createCameraRig } from "./motion.js";
import { createDebris } from "./debris.js";
import { createSound } from "./sound.js";
import { readQuestions, createDeck } from "./questions.js";
import { createRules } from "./rules.js";

const $ = (id) => document.getElementById(id);
const ask = new URLSearchParams(location.search);
const unit = /^[a-z0-9-]+$/.test(ask.get("unit") || "") ? ask.get("unit") : "ff6-unit3-lantern-street";
const count = Math.min(4, Math.max(1, Number(ask.get("teams")) || 1));
const TEAMS = [["Blue", "Đội Xanh", "#2b6fd6"], ["Red", "Đội Đỏ", "#d23b3b"], ["Yellow", "Đội Vàng", "#e0a400"], ["Green", "Đội Lục", "#2b9150"]].slice(0, count);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

await new Promise((ok, no) => { const s = document.createElement("script"); s.src = `../../${unit}/review-games-data.js`; s.onload = ok; s.onerror = () => no(new Error(`No questions found for ${unit}`)); document.head.append(s); })
  .catch((e) => { $("card").textContent = e.message; throw e; });
if (!webglWorks()) { $("card").textContent = "This computer cannot show 3D. Please use the other review games."; throw new Error("no webgl2"); }

const stage = createStage($("stage"));
const motion = createMotion(), rig = createCameraRig(stage.camera), sound = createSound();
const debris = createDebris(stage.scene, { floor: -1 });
const rock = new THREE.RoundedBoxGeometry(1.7, 0.6, 1.7, 2, 0.12), stone = new THREE.MeshLambertMaterial({ color: "#8a6f5c" });
const LANE = 2.3, STEP = 1.1, HIGH = 24;
const spot = (team, step) => new THREE.Vector3((team - (count - 1) / 2) * LANE, step * STEP, -step * 0.9);
const steps = new THREE.InstancedMesh(rock, stone, count * HIGH), m = new THREE.Matrix4();
for (let t = 0; t < count; t++) for (let k = 0; k < HIGH; k++) { const p = spot(t, k); steps.setMatrixAt(t * HIGH + k, m.makeTranslation(p.x, p.y - 0.3, p.z)); }
stage.scene.add(steps);
const climbers = TEAMS.map(([, , color], i) => {
  const g = new THREE.Group(), skin = new THREE.MeshLambertMaterial({ color }), dark = new THREE.MeshLambertMaterial({ color: "#14242b" });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.36, 0.5, 6, 16), skin); body.position.y = 0.62;
  g.add(body);
  for (const x of [-0.13, 0.13]) { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), dark); eye.position.set(x, 0.86, 0.32); g.add(eye); }
  g.position.copy(spot(i, 0)); stage.scene.add(g);
  return g;
});

let rules;
function aim() {
  const card = $("card").getBoundingClientRect(), hud = document.querySelector(".hud").getBoundingClientRect();
  const short = innerHeight < 500;                                // a phone on its side: the bar and the card share the height
  const points = rules.state.teams.flatMap((t, i) => [spot(i, t.steps), spot(i, t.steps).add(new THREE.Vector3(0, 1.3, 0))]);
  rig.frame(points, { top: short ? 0 : hud.bottom, bottom: card.top }, $("stage"));
}
addEventListener("resize", () => { aim(); rig.snap(); });
function drawTeams() {
  $("teams").innerHTML = rules.state.teams.map((t, i) => `<li style="--team:${TEAMS[i][2]}">${count === 1 ? "Steps" : TEAMS[i][0]}<b>${t.steps}</b></li>`).join("");
}
function drawCard() {
  const s = rules.state, q = s.q;
  if (s.phase === "over") { $("card").innerHTML = `<p class="prompt">${count === 1 ? `You climbed ${s.teams[0].steps} steps!` : `${esc(rules.winners().join(" and "))} on top!`}</p><button class="go" id="again">Play again <span lang="vi">Chơi lại</span></button>`; $("again").onclick = start; return; }
  const shown = s.phase === "reveal", solo = count === 1;
  $("card").innerHTML = `<div class="time" id="time"><i></i></div>${q.passage ? `<p class="passage">${esc(q.passage)}</p>` : ""}<p class="prompt">${esc(q.prompt)}</p>
    <div class="options">${q.options.map((o, i) => { const c = shown && o === q.answer ? "right" : shown && o === picked ? "wrong" : ""; return solo && !shown ? `<button data-o="${i}"><kbd>${"ABCD"[i]}</kbd>${esc(o)}</button>` : `<div class="${c}"><kbd>${"ABCD"[i]}</kbd>${esc(o)}</div>`; }).join("")}</div>
    ${!solo && shown ? `<div class="marks">Who was right? ${TEAMS.map((t, i) => `<span style="--team:${t[2]}">${t[0]}</span><button data-m="${i}" ${s.teams[i].result !== null ? "disabled" : ""}>${s.teams[i].result ? "✓ Up!" : "Right"}</button>`).join("")}</div>` : ""}
    ${shown ? `<button class="go" id="next">Next <span lang="vi">Tiếp theo</span></button>` : !solo ? `<button class="go" id="show">Show the answer <span lang="vi">Xem đáp án</span></button>` : ""}`;
  $("card").querySelectorAll("[data-o]").forEach((b) => { b.onclick = () => { picked = q.options[b.dataset.o]; rules.answer(picked); }; });
  $("card").querySelectorAll("[data-m]").forEach((b) => { b.onclick = () => rules.mark(Number(b.dataset.m), true); });
  if ($("next")) $("next").onclick = () => rules.next();
  if ($("show")) $("show").onclick = () => rules.reveal();
}
let picked = null, lastTick = 0;
function start() {
  motion.cancel(); picked = null;
  rules = createRules({
    deck: createDeck(readQuestions(window.PEA_REVIEW_GAMES)), teams: TEAMS.map((t) => t[0]), rounds: Number(ask.get("rounds")) || 10, speed: ask.get("speed") || "normal",
    on(e) {
      if (e.type === "question") picked = null;
      if (e.type === "mark") {
        const c = climbers[e.team];
        if (e.right) { sound.jump(); motion.hop(c, spot(e.team, e.state.teams[e.team].steps)); }
        else { sound.crumble(); rig.bump(); debris.burst(c.position, { count: 14, colors: ["#8a6f5c", "#6d5546", "#a58a75"] }); }
      }
      if (e.type === "over") sound.win();
      drawTeams(); drawCard(); aim();
      ($("next") || $("again"))?.focus({ preventScroll: true });     // so Enter moves on, even after Pause was clicked
    },
  });
  climbers.forEach((c, i) => { c.position.copy(spot(i, 0)); c.scale.setScalar(1); });
  rules.next(); rig.snap();
}
stage.onTick((dt) => {
  rules.tick(dt); motion.tick(dt); debris.tick(dt); rig.tick(dt);
  const s = rules.state, bar = $("time");
  if (bar && s.phase === "question") {
    bar.firstElementChild.style.transform = `scaleX(${s.left / s.total})`; bar.classList.toggle("late", s.left < 5);
    if (s.left < 5 && !s.paused && Math.ceil(s.left) !== lastTick) { lastTick = Math.ceil(s.left); sound.tick(); }
  }
  $("pause").setAttribute("aria-pressed", s.paused);
});
$("pause").onclick = () => rules.pause();
$("sound").onclick = () => { sound.set(!sound.on); $("sound").setAttribute("aria-pressed", sound.on); $("sound").firstChild.data = sound.on ? "Sound on " : "Sound off "; };
addEventListener("keydown", (e) => {
  if (e.target.closest?.("button") && (e.key === " " || e.key === "Enter")) return;
  const i = "abcd".indexOf(e.key.toLowerCase());
  if (i >= 0 && e.key.length === 1) $("card").querySelector(`[data-o="${i}"]`)?.click();
  if (e.key === "p") rules.pause();
  if (e.key === "Enter") ($("next") || $("show") || $("again"))?.click();
});
start();
window.__bench = { stage, debris, get rules() { return rules; }, climbers, spot, start, rig };
