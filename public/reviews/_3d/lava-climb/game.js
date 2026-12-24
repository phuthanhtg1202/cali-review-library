/* Lava Climb: joins the rules, the volcano and the card. The words always come from the unit's review-games-data.js. */
import * as THREE from "three";
import { createStage, webglWorks } from "../lib/stage.js";
import { createCameraRig, still } from "../lib/motion.js";
import { createSound } from "../lib/sound.js";
import { readQuestions, needsPicture, createDeck } from "../lib/questions.js";
import { UNITS } from "../units.js";
import { createClimb } from "./rules.js";
import { createWorld, loadKit, COLORS, STEP } from "./world.js";
import { air } from "./shading.js";
import { POWERS, powerIcon } from "./powers.js";
import { ITEMS } from "./rules.js";

const $ = (id) => document.getElementById(id), card = $("card");
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const vi = (t) => ` <span lang="vi">${t}</span>`;
const TEAMS = [["Blue", "Xanh dương", "#cfe0ff"], ["Red", "Đỏ", "#ffd3d0"], ["Yellow", "Vàng", "#ffecb3"], ["Green", "Xanh lá", "#cdeed6"]];
const tint = (i) => `--team:${COLORS[i]};--team-soft:${TEAMS[i][2]}`;
const saved = (() => { try { return JSON.parse(localStorage.getItem("pea.lava-climb.v1")) || {}; } catch { return {}; } })();
const save = () => { try { localStorage.setItem("pea.lava-climb.v1", JSON.stringify(saved)); } catch { /* private window */ } };

/* ---------- choices ---------- */
const query = new URLSearchParams(location.search), asked = query.get("unit");
const opts = { unit: UNITS[0].id, lesson: "all", players: 1, height: 12, speed: "normal", who: 0, ...saved.opts };
if (UNITS.some((u) => u.id === asked)) { opts.unit = asked; opts.lesson = "all"; }
if (!UNITS.some((u) => u.id === opts.unit)) opts.unit = UNITS[0].id;
const PICKS = {
  players: ["Who is playing?", "Ai chơi?", [[1, "Alone", "Một mình"], [2, "2 teams", "2 đội"], [3, "3 teams", "3 đội"], [4, "4 teams", "4 đội"]]],
  who: ["Your climber", "Bạn leo núi", [[0, "Blue", "Xanh dương"], [1, "Red", "Đỏ"], [2, "Yellow", "Vàng"], [3, "Green", "Xanh lá"]]],
  height: ["How high?", "Leo cao bao nhiêu?", [[8, "Short", "8 bậc"], [12, "Normal", "12 bậc"], [16, "Long", "16 bậc"]]],
  speed: ["Lava speed", "Tốc độ dung nham", [["slow", "Slow", "Chậm"], ["normal", "Normal", "Vừa"], ["fast", "Fast", "Nhanh"], ["off", "No clock", "Không giờ"]]],
};

const files = new Map();
function loadUnit(id) {
  if (!files.has(id)) files.set(id, new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = new URL(`../../${id}/review-games-data.js`, import.meta.url);
    s.onload = () => ok(window.PEA_REVIEW_GAMES); s.onerror = () => { files.delete(id); no(new Error("no data")); };
    document.head.append(s);
  }));
  return files.get(id);
}
/* a picture is shown only when it is a real one: blank placeholders are almost all one colour */
const looked = new Map();
function realPicture(src) {
  if (!looked.has(src)) looked.set(src, new Promise((done) => {
    const im = new Image();
    im.onerror = () => done(false);
    im.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = c.height = 24;
        const g = c.getContext("2d"); g.drawImage(im, 0, 0, 24, 24);
        const d = g.getImageData(0, 0, 24, 24).data; let sum = 0, sq = 0;
        for (let i = 0; i < d.length; i += 4) { const v = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; sum += v; sq += v * v; }
        const n = d.length / 4; done(Math.sqrt(sq / n - (sum / n) ** 2) > 22);
      } catch { done(false); }
    };
    im.src = src;
  }));
  return looked.get(src);
}

/* questions that only make sense with a picture wait until that picture is a real one */
const hidden = new Set(), pictureUrl = (unit, image) => new URL(`../../${unit}/${image}`, import.meta.url).href;
const checkPictures = (data, unit) => Promise.all(readQuestions(data).filter(needsPicture).map(async (q) => {
  const key = `${unit}/${q.id}`; hidden.add(key);
  if (await realPicture(pictureUrl(unit, q.image))) hidden.delete(key);
}));

/* ---------- stage ---------- */
if (!webglWorks()) {
  card.innerHTML = `<p class="prompt">This computer cannot show 3D. Please play the other review games.${vi("Máy này không chạy được 3D. Em hãy chơi các trò ôn tập khác nhé.")}</p>`;
  throw new Error("WebGL 2 is not available");
}
let world = null, game = null, unitData = null, intro = 0, auto = 0, lastTick = 0, warned = false, shoutTimer = 0, mood = 0, beat = 0, slow = 0, fin = 0, flood = 0, stirred = false, built = "", party = 0;
/* the picture starts one level better than this computer managed last time, in case it was only busy; ?quality=0 (best) to 3 (lightest) for trying things */
const asks = query.get("quality");
const stage = createStage($("stage"), { film: true, fov: 38, sky: "#1c1016", fog: [40, 140], level: asks !== null ? +asks : Math.max(0, (saved.level ?? 0) - 1), onLevel(level, L) { if (world) world.detail = L.detail; if (asks === null && saved.level !== level) { saved.level = level; save(); } } });
const kit = await loadKit(stage.renderer).catch(() => null);
if (!kit) {
  stage.dispose(); card.innerHTML = `<p class="prompt">The volcano did not load. ${vi("Chưa tải được trò chơi. Kiểm tra mạng rồi thử lại nhé.")}</p><div class="foot">${button("reload", "Try again", "Thử lại", "go")}</div>`;
  card.onclick = () => location.reload(); throw new Error("the pictures did not load");
}
stage.film.u.flow.value = kit.flow;
const rig = createCameraRig(stage.camera, { ease: 2.6, sway: 1 }), sound = createSound(), P = (x, y, z) => new THREE.Vector3(x, y, z);
stage.focus = rig.at;

/* where the picture shows the lava: below the first rock it is drawn a little higher, so it is in sight from the start */
const shown = (lava) => (lava < -0.6 ? -0.6 + (lava + 0.6) * 0.5 : lava);
function buildWorld(fresh = true) {
  const want = `${opts.height}/${opts.players}/${opts.players === 1 ? opts.who : ""}`;
  if (!fresh && want === built) return;
  world?.dispose(); world = createWorld(stage, { height: opts.height, players: opts.players, who: opts.who }); built = want;
  world.detail = [1, 0.75, 0.45, 0.25][stage.level]; world.setLava(-1.8, true); stage.speed = 1; slow = party = mood = fin = flood = 0; air.heat.value = 1;
  world.onSplash = (power) => { if (power > 0.6) sound.splash(); };
  world.climbers.forEach((k, i) => {
    k.on("gather", ({ big }) => { sound.gather(); if (big) { rig.kick(-5); sound.rumble(0.5); } });
    k.on("takeoff", ({ big }) => { sound.jump(big); rig.kick(big ? 7 : 3); if (game && !k.falling) world.press(i, k.from ?? 0, 5); if (k.rocket) sound.rocket(); if (big && opts.players < 3) slow = 0.75; });
    k.on("land", ({ power, big, hard }) => { const n = game ? game.state.teams[i].steps : 0; world.press(i, n, power); sound.land(Math.min(1.3, power / 9)); rig.bump(hard ? 0.5 : big ? 0.45 : 0.2); rig.kick(hard || big ? -4 : -1.6); k.from = n; k.rocket = false; pickUp(i); });
    k.on("crack", () => { world.crack(i, k.from ?? 0); sound.crumble(); rig.bump(0.4); });
    k.on("break", ({ quick }) => { world.shatter(i, k.from ?? 0, quick); sound.shatter(); rig.bump(0.6); rig.kick(4); });
    const at = () => world.spot(i, game?.state.teams[i].steps ?? 0);
    k.on("caught", ({ rise }) => { world.engulf(i, at(), rise); sound.sizzle(); rig.bump(0.3); });
    k.on("splash", ({ power }) => { const p = k.group.position; world.splash(p.x, p.z + 0.2, power, world.surface(i)); sound.splash(); rig.bump(power * 0.3); });
    k.on("glub", () => { const p = k.group.position; world.splash(p.x + (Math.random() - 0.5) * 0.6, p.z + 0.4, 0.4, world.surface(i)); sound.glub(); });
    k.on("gone", () => { const p = at(); world.gulp(i, p); world.engulf(i, p, null); sound.splash(); sound.rumble(1); rig.bump(0.6); rig.kick(4); });
    k.on("scorch", () => { sound.sizzle(); world.splash(k.group.position.x, k.group.position.z + 0.4, 1.7); rig.bump(0.55); rig.kick(5); });
  });
}
function free() {
  const c = card.getBoundingClientRect(), side = c.left > innerWidth * 0.3, menu = document.body.classList.contains("menu");
  const head = (menu ? $("title") : $("teams")).getBoundingClientRect();
  return side ? { left: menu ? 0 : 52, right: c.left, top: innerHeight < 480 && menu ? 0 : head.bottom, bottom: innerHeight } : { left: 0, right: innerWidth, top: head.bottom, bottom: c.top };
}
/* show every team, and the lava too when it is close enough to matter; low and looking up when calm, higher when the lava is near */
function aim(now = false) {
  if (intro > 0) return;
  const T = game?.state.teams, over = game?.state.phase === "over" && !fin, winners = over ? game.winners() : [], menu = !game;
  const victims = game ? world.climbers.flatMap((k, i) => (k.sinking ? [i] : [])) : [];
  if (victims.length && (fin || T.length === 1)) {                                            // the lava takes someone and the game is over: nothing else matters now
    const pts = victims.flatMap((i) => { const p = world.spot(i, T[i].steps), y = world.climbers[i].group.position.y; return [p.clone().add(P(-1.3, -0.5, 0)), p.clone().add(P(1.3, 0, 0)), P(p.x, Math.max(p.y + 2.1, y + 1.7), p.z)]; });
    rig.frame(pts, free(), $("stage"), { from: P(0.12, 0.4, 1), pad: 0.35, side: 1, min: 5.4 }); if (now) rig.snap(); return;
  }
  const who = game ? T.flatMap((t, i) => (over ? winners.includes(i) : !t.out) ? [i] : []) : Array.from({ length: opts.players }, (_, i) => i); if (!who.length) who.push(...T.keys());
  const step = (i) => (game ? T[i].steps : 0), steps = who.map(step), high = Math.max(...steps), low = over ? high : Math.min(...steps), far = high - low > 3;
  const pts = who.flatMap((i) => [world.spot(i, step(i)).add(P(0, menu ? 0 : -0.5, 0)), world.spot(i, step(i)).add(P(0, 1.75, 0))]);
  const lava = game ? shown(game.state.lava) : -1.8, next = Math.min(opts.height, high + (far ? 0 : 1)), sky = high >= opts.height;
  if (!menu && !sky && !over) { pts.push(P(0, Math.max(lava, low - (far ? 0.7 : opts.players === 1 ? 1.25 : 1.3)) * STEP, 1.2)); if (!far) pts.push(world.spot(0, next).add(P(0, next === opts.height ? 1.6 : 0.5, 0))); }
  world.climbers.forEach((k, i) => { if (k.busy && (!over || winners.includes(i))) { const g = k.group.position, y = k.sinking ? Math.max(g.y, world.spot(i, step(i)).y - 0.2) : g.y; pts.push(P(g.x, y - 0.2, g.z), P(g.x, y + 1.5, g.z)); } });   // whoever is moving stays in the picture
  if (menu) pts.push(P(0, -1.5, 2)); if (sky) pts.push(P(0, high * STEP + (over ? 3.4 : 2.6), 1));
  const near = Math.max(0, Math.min(1, 1 - (low - lava - 0.5) / 2)), turn = still() ? 0 : Math.sin((game?.state.round ?? 0) * 1.9) * 0.16;
  rig.frame(pts, free(), $("stage"), { from: P(menu ? 0.22 : turn, sky ? 0.06 : menu ? 0.2 : 0.22 + near * 0.16, 1), pad: 0.45, side: opts.players > 1 ? 1.3 : 1.15, min: menu ? 5.2 : 7 });
  if (now) rig.snap();
}

/* ---------- acting: the climbers always end exactly where the rules say ---------- */
const actor = (i) => world.climbers[i], home = (i) => world.spot(i, game.state.teams[i].steps);
function act3d(i, scene, end = home(i)) { const k = actor(i), n = game.state.teams[i].steps; world.steady(i, n); k.play(scene, end); if (still()) k.from = n; }
function climbTo(i, undo) { const k = actor(i), to = home(i), up = game.state.teams[i].steps - (k.from ?? 0); act3d(i, k.jump(to, { big: up >= 3 || k.rocket, quick: undo, rocket: k.rocket })); }

/* power-ups are taken by the rules at once, but seen when the climber gets there: the bubble pops, the icon flies to the team */
const coming = [[], [], [], []];
function pickUp(i) {
  for (const got of coming[i].filter((c) => !c.sent)) {
    const { item, ledge } = got; got.sent = true;
    const at = world.pop(i, ledge), p = POWERS[item], img = document.createElement("img"); sound.power(); rig.bump(0.12);
    shout(game.state.solo ? `${p.en}!` : `${name(i)}: ${p.en}!`, game.state.solo ? p.viet : `Đội ${TEAMS[i][1]}: ${p.vi}`, 2.6, game.state.solo ? p.say : "");
    const slot = $("teams").children[i]?.querySelector(".pow");
    const show = () => { img.remove(); coming[i] = coming[i].filter((c) => c !== got); if (game) drawTeams({ type: "got", team: i }); };
    if (!at || !slot || still()) { show(); continue; }
    at.project(stage.camera); const x = ((at.x + 1) / 2) * innerWidth, y = ((1 - at.y) / 2) * innerHeight, b = slot.getBoundingClientRect(), X = b.left + b.width / 2 - x, Y = b.top + b.height / 2 - y;
    img.src = powerIcon(item); img.alt = ""; img.className = "fly"; img.style.left = `${x}px`; img.style.top = `${y}px`; document.body.append(img);
    img.animate([{ transform: "translate(-50%,-50%) scale(.6)" }, { transform: "translate(-50%,-70%) scale(1.5)", offset: 0.35, easing: "ease-in-out" }, { transform: `translate(calc(-50% + ${X * 0.5}px), calc(-50% + ${Y * 0.7}px)) scale(1.1)`, offset: 0.75 }, { transform: `translate(calc(-50% + ${X}px), calc(-50% + ${Y}px)) scale(.6)` }], { duration: 950, easing: "ease-out" }).onfinish = show;
  }
}
/* what the picture must show besides the climbers: shields, moved-aside power-ups, frozen lava */
function showPowers() { const s = game.state; world.cold = s.frozen; $("gauge").classList.toggle("cold", s.frozen); s.teams.forEach((t, i) => { world.shield(i, t.item === "shield" && !coming[i].some((c) => c.item === "shield") ? "on" : "away"); world.powers.aside(i, coming[i].some((c) => c.ledge === t.steps) ? -1 : t.steps); }); }

/* ---------- words on the picture ---------- */
function shout(en, v, seconds = 1.9, more = "", high = false) { $("shout").innerHTML = esc(en) + (more ? `<small>${esc(more)}</small>` : "") + vi(esc(v)); $("shout").classList.add("on"); shoutTimer = seconds; const f = free(); $("shout").style.top = `${Math.round(high ? f.top + 14 : f.bottom - $("shout").offsetHeight - Math.min(48, (f.bottom - f.top) * 0.06))}px`; }
function speak(text) {
  if (!sound.on || !window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).replace(/[’‘]/g, "'").replace(/…/g, " ")); u.lang = "en-US"; u.rate = 0.85; speechSynthesis.speak(u);
}

/* ---------- the card ---------- */
const list = (a, and) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} ${and} ${a.at(-1)}` : a[0]);
const name = (i) => (opts.players === 1 ? "You" : TEAMS[i][0]);
const button = (act, en, v, cls = "", extra = "") => `<button type="button" data-do="${act}" class="${cls}" ${extra}>${en}${vi(v)}</button>`;
function drawTeams(e = {}) {
  const s = game.state;
  const slot = (t, i) => {
    const kind = t.boost ? "rocket" : t.item, p = POWERS[kind];
    if (!kind || (!t.boost && coming[i].some((c) => c.item === kind))) return `<span class="pow empty"></span>`;
    const pic = `<img src="${powerIcon(kind)}" alt="">`, words = `${p.en}: ${p.say}`;
    return t.boost || kind === "shield" ? `<span class="pow on" role="img" aria-label="${t.boost ? "Rocket ready" : words}">${pic}</span>` : `<button type="button" class="pow" data-use="${i}" style="--c:${p.color}" aria-label="${s.solo ? "" : `${name(i)}, `}${words}" title="${words} (${s.solo ? "S" : "QWER"[i]})" ${game.ready(i) ? "" : "disabled"}>${pic}</button>`;
  };
  $("teams").innerHTML = s.teams.map((t, i) => `<li style="${tint(i)}" class="${t.out ? "out" : ""} ${e.team === i ? ({ climb: "up", got: "got", burn: "hurt", fall: "hurt", caught: "hurt" }[e.type] || "") : ""}"><span class="n">${s.solo ? "Step" : name(i)}<b>${t.steps}</b></span>${t.out ? `<span class="lost">Out${vi("Bị loại")}</span>` : slot(t, i)}</li>`).join("");
  showPowers();
  const at = (n) => `${Math.max(0, Math.min(100, ((n + 2) / (s.height + 2)) * 100))}%`;
  if (!$("hot")) $("gauge").innerHTML = `<div class="hot" id="hot"></div>${s.teams.map((_, i) => `<div class="dot" style="${tint(i)};--dx:${(i - (s.teams.length - 1) / 2) * 7}px"></div>`).join("")}<span class="end">Top</span>${world.powers.items.filter((p) => p.team === 0).map((p) => `<img class="on" src="${powerIcon(p.kind)}" alt="" style="bottom:${at(p.ledge)}">`).join("")}`;
  document.querySelectorAll(".gauge .dot").forEach((d, i) => { d.style.bottom = `min(${at(s.teams[i].steps)}, 100% - 12px)`; d.classList.toggle("out", !!s.teams[i].out); });
}
const toolbar = (s) => `<div class="bar"><span class="where">Question ${s.round}</span>
  ${s.phase === "question" && s.speed !== "off" ? button("pause", s.paused ? "Go on" : "Pause", s.paused ? "Tiếp tục" : "Tạm dừng", "", `aria-pressed="${s.paused}"`) : ""}
  ${button("sound", sound.on ? "Sound on" : "Sound off", sound.on ? "Có tiếng" : "Tắt tiếng", "", `aria-pressed="${sound.on}"`)}${button("menu", "Stop", "Dừng")}</div>`;

function sentence(q, shown) {
  const text = esc(q.prompt).replace(/\?\s*_+\s*$/, "?");
  return shown && /_{2,}/.test(text) ? text.replace(/_{2,}/, `<mark>${esc(q.answer)}</mark>`) : text;
}
function questionHtml(s) {
  const q = s.q, shown = s.phase === "reveal";
  return `<div class="ask"><img class="pic" id="pic" alt="">${q.passage ? `<p class="passage">${esc(q.passage)}</p>` : ""}
    ${/[?.!]["”]?$|_{2,}/.test(q.prompt.trim()) ? "" : `<p class="note">Which word means this?${vi("Từ nào có nghĩa này?")}</p>`}<p class="prompt">${sentence(q, shown)}</p>
    <div class="options ${q.kind}">${q.options.map((o, i) => {
      const cls = shown ? (o === q.answer ? "yes" : o === s.picked ? "no" : "") : "", inside = `<b>${"ABCD"[i]}</b><span>${esc(o)}</span>`;
      return s.solo && s.phase === "question" ? `<button type="button" class="opt ${s.gone.includes(o) ? "gone" : ""}" data-opt="${i}" ${s.paused || s.gone.includes(o) ? "disabled" : ""}>${inside}</button>` : `<div class="opt ${cls}">${inside}</div>`;
    }).join("")}</div></div>`;
}
function draw() {
  const s = game.state, leap = s.isLeap;
  document.body.classList.remove("menu"); card.classList.remove("wait");
  let body = "", foot = "";
  if (s.phase === "leap") {
    body = `<div class="ask"><p class="prompt">Big leap! How brave are you?${vi("Cú nhảy lớn! Em có dám không?")}</p>
      <p class="note">Leap: right goes up 3, wrong falls down 3.${vi("Nhảy xa: đúng lên 3 bậc, sai rơi 3 bậc.")}</p><p class="note">Step: right goes up 1, wrong stays at the same height.${vi("Bước an toàn: đúng lên 1 bậc, sai vẫn ở bậc cũ.")}</p></div>`;
    foot = s.solo ? `<div class="row">${button("safe", "Safe step", "Bước an toàn", "go")}${button("leap", "Big leap", "Nhảy xa", "go")}</div>`
      : `<p class="note">Tap the teams that want to leap.${vi("Chạm vào đội muốn nhảy xa.")}</p><div class="row">${s.teams.map((t, i) => button(`leap-${i}`, t.leap ? "Leap!" : name(i), t.out ? "Out · Bị loại" : t.leap ? name(i) : TEAMS[i][1], "team", `style="${tint(i)}" aria-pressed="${t.leap}" ${t.out ? "disabled" : ""}`)).join("")}</div>${button("go", "Show the question", "Xem câu hỏi", "go")}`;
  } else if (s.phase === "question" || s.phase === "hold" || s.phase === "reveal") {
    body = questionHtml(s);
    if (!s.solo && s.phase === "question") foot = button("hold", s.speed === "off" ? "Answers up!" : "Answers up! Stop the lava", "Giơ đáp án!", "go");
    if (s.phase === "hold") foot = `<p class="note">Hold up your letter. No changing now!${vi("Giơ chữ cái lên. Không đổi nữa nhé!")}</p>${button("reveal", "Show the answer", "Xem đáp án", "go")}`;
    if (s.phase === "reveal" && s.solo) {
      const ok = s.teams[0].result;
      foot = `<p class="note">${ok ? `Right!${vi("Đúng rồi!")}` : `The answer is “${esc(s.q.answer)}”.${s.q.hint ? ` ${esc(s.q.hint)}` : ""}${vi("Câu này sẽ quay lại nhé.")}`}</p>${button("next", "Next", "Tiếp theo", "go")}`;
    }
    if (s.phase === "reveal" && !s.solo) foot = `<p class="note">Tap every team that was right.${vi("Chạm vào các đội trả lời đúng.")}</p>
      <div class="row">${s.teams.map((t, i) => button(`mark-${i}`, t.result ? `✓ Up ${t.steps - t.base}` : name(i), t.out ? "Out · Bị loại" : t.result ? name(i) : TEAMS[i][1] + (leap && t.leap ? " (nhảy xa)" : ""), "team", `style="${tint(i)}" aria-pressed="${!!t.result}" ${t.out ? "disabled" : ""}`)).join("")}</div>${button("next", "Next", "Tiếp theo", "go")}`;
  }
  card.innerHTML = `${toolbar(s)}${s.q && s.speed !== "off" ? `<div class="time" id="time"><i></i></div>` : ""}${body}<div class="foot">${foot}</div>`;
  if (s.q?.image && $("pic")) {
    const q = s.q, src = pictureUrl(opts.unit, q.image);
    realPicture(src).then((ok) => { if (ok && game?.state.q === q && $("pic")) { $("pic").onload = () => { fit(); aim(); }; $("pic").src = src; $("pic").classList.add("on"); } });
  }
  card.classList.toggle("done", s.phase === "hold" || s.phase === "reveal");
  bar(); fit();
}
/* when there is not enough room: a smaller picture first, then slightly smaller words, never smaller buttons */
function fit() {
  let k = 1, p = 1; card.classList.remove("tight");
  const set = () => { card.style.setProperty("--k", k.toFixed(2)); card.style.setProperty("--p", p.toFixed(2)); };
  set();
  const least = 13 / parseFloat(getComputedStyle(card).fontSize);  // never smaller than this: then the card scrolls instead
  while (card.scrollHeight > card.clientHeight + 1) {
    if (p > 0.55 && $("pic")) p -= 0.1; else if (k - 0.05 >= least - 0.001) k -= 0.05; else if (!card.classList.contains("tight")) card.classList.add("tight"); else if (p > 0.3 && $("pic")) p -= 0.05; else break;
    set();
  }
  if (card.scrollHeight > card.clientHeight + 1) { card.style.scrollPaddingBottom = `${(card.querySelector(".foot")?.offsetHeight || 0) + 4}px`; card.querySelector(".opt.yes")?.scrollIntoView({ block: "nearest" }); }  // the answer is never out of sight
}
function bar() {
  const s = game?.state, t = $("time");
  if (s && $("hot")) $("hot").style.height = `${Math.max(0, Math.min(100, ((shown(s.lava) + 2) / (s.height + 2)) * 100))}%`;
  if (!t || !s?.q) return;
  t.firstElementChild.style.transform = `scaleX(${s.left / s.total})`;
  t.classList.toggle("late", s.left < 5);
}

/* ---------- start screen and end screen ---------- */
let played = false;
function menu(note = "") {
  game = null; intro = auto = fin = 0; card.classList.remove("wait"); $("gauge").innerHTML = ""; $("shout").classList.remove("on"); window.speechSynthesis?.cancel();
  document.body.classList.add("menu"); rig.release(); rig.speed.rate = 2.6; stage.speed = 1;
  const same = built; buildWorld(played); const fresh = played || same !== built; played = false;
  const group = (key) => { const [en, v, list] = PICKS[key]; return `<div class="set" role="group" aria-label="${en}"><label>${en}${vi(v)}</label><div class="pick">${list.map(([val, a, b]) => `<button type="button" data-set="${key}" data-val="${val}" aria-pressed="${String(opts[key]) === String(val)}">${a}${vi(b)}</button>`).join("")}</div></div>`; };
  const books = [...new Set(UNITS.map((u) => u.book))];
  const lessons = unitData?.lessons || [];
  card.innerHTML = `<p class="goal">Get out before the lava gets you! Right answers climb, wrong answers break the rock. One touch of the lava and you are out!${vi("Thoát ra trước khi dung nham tới! Đúng thì leo lên, sai thì đá vỡ. Chạm dung nham là thua!")}</p>
    <div class="set"><label for="unit">Unit${vi("Bài học")}</label><select id="unit">${books.map((b) => `<optgroup label="${esc(b)}">${UNITS.filter((u) => u.book === b).map((u) => `<option value="${u.id}" ${u.id === opts.unit ? "selected" : ""}>${esc(u.title)}</option>`).join("")}</optgroup>`).join("")}</select></div>
    <div class="set"><label for="lesson">Lessons${vi("Phần ôn")}</label><select id="lesson"><option value="all">All lessons</option>${lessons.map((L) => `<option value="${esc(L.id)}" ${L.id === opts.lesson ? "selected" : ""}>${esc(L.label)}</option>`).join("")}</select></div>
    ${group("players")}${+opts.players === 1 ? group("who") : ""}${group("height")}${group("speed")}
    ${note ? `<p class="note" role="alert">${note}</p>` : ""}
    <div class="row">${button("sound", sound.on ? "Sound on" : "Sound off", sound.on ? "Có tiếng" : "Tắt tiếng", "", `aria-pressed="${sound.on}"`)}${button("start", "Start climbing", "Bắt đầu leo", "go", `id="start" ${unitData ? "" : "disabled"}`)}</div>`;
  fit(); aim(fresh);
}
async function pickUnit() {
  const id = opts.unit; unitData = null; menu();
  try { const d = await loadUnit(id); if (opts.unit !== id || game) return; unitData = d; await checkPictures(d, id); if (opts.unit !== id || game) return; if (!d.lessons.some((L) => L.id === opts.lesson)) opts.lesson = "all"; menu(); }
  catch { if (opts.unit === id) menu(`The questions did not load. Please check the internet and choose the unit again.${vi("Chưa tải được câu hỏi. Hãy chọn lại bài.")}`); }
}
function ending() {
  fin = 0; card.classList.remove("wait"); const s = game.state, solo = s.solo, win = game.winners(), out = s.end === "top";
  let head, more = "";
  if (solo) {
    const key = `${opts.unit}.${opts.height}`, best = saved.best?.[key], me = { steps: s.teams[0].steps, asked: s.round };
    const better = !best || me.steps > best.steps || (me.steps === best.steps && me.asked < best.asked);
    if (better) { saved.best = { ...saved.best, [key]: me }; save(); }
    head = out ? `You made it out!${vi("Em đã thoát ra rồi!")}` : `${me.steps > s.height * 0.6 ? "So close! " : ""}The lava got you at step ${me.steps}.${vi(`${me.steps > s.height * 0.6 ? "Suýt được rồi! " : ""}Dung nham nuốt em ở bậc ${me.steps}.`)}`;
    more = `<p class="note">${s.teams[0].right} right out of ${s.round} questions. ${better && best ? "A new best!" : best && !better ? `Your best: step ${best.steps} in ${best.asked} questions.` : ""}</p>`;
  } else {
    const names = list(win.map((i) => TEAMS[i][0]), "and");
    const all = `Đội ${list(win.map((i) => TEAMS[i][1]), "và")}`;
    head = s.end === "last" ? `${names} wins: the last one standing!${vi(`${all} thắng: đội cuối cùng còn trụ lại!`)}` : s.end === "lava" ? `The lava got everyone! ${names} lasted the longest.${vi(`Dung nham nuốt hết rồi! ${all} trụ lâu nhất.`)}` : `${names} ${win.length > 1 ? "share the top!" : "wins the climb!"}${vi(`${all} ${win.length > 1 ? "cùng về nhất!" : "chiến thắng!"}`)}`;
    more = `<ol class="list">${game.ranking().map((t) => `<li class="place" style="${tint(t.team)}">${TEAMS[t.team][0]} <span>${t.out ? "caught at" : ""} step ${t.steps}, ${t.right} right</span></li>`).join("")}</ol>`;
  }
  card.innerHTML = `<div class="ask" style="margin-top:0"><p class="prompt">${head}</p>${more}
    ${s.missed.length ? `<p class="note">Look at these again:${vi("Cùng xem lại nhé:")}</p><ul class="list">${s.missed.map((q) => `<li>${sentence(q, true)}${/_{2,}/.test(q.prompt) && !/\?\s*_+\s*$/.test(q.prompt) ? "" : ` <b>${esc(q.answer)}</b>`}</li>`).join("")}</ul>` : `<p class="note">${solo ? "You got every question in the end. Well done!" : "Every question had a right answer. Well done, class!"}${vi(solo ? "Không còn câu nào sai. Giỏi lắm!" : "Câu nào cũng có đội trả lời đúng. Cả lớp giỏi lắm!")}</p>`}</div>
    <div class="foot"><div class="row">${button("menu", "Change the game", "Đổi trò")}${button("again", "Climb again", "Leo lại", "go")}</div></div>`;
  card.style.setProperty("--k", 1); card.scrollTop = 0;
  /* let the last jump land first, then the party */
  party = out || s.end === "last" ? 0.1 : 0; if (s.end === "rounds" && !solo) world.climbers.forEach((k, i) => { if (win.includes(i)) k.play(k.party(true), home(i)); });
}
function celebrate() {
  party = 0; sound.win(); const win = game.winners(), n = game.state.teams[win[0]].steps, x = world.spot(win[0], n).x;
  world.climbers.forEach((k, i) => game.state.teams[i].out || k.play(win.includes(i) ? k.party(n < opts.height) : k.watchUp(), home(i)));
  for (const i of win) world.confetti(world.spot(i, n));
  if (n < opts.height) { rig.release(); aim(); return; }                                          // the last one standing: just show the winner
  const f = rig.place.clone().sub(rig.look); rig.shot(rig.look.clone().add(f.clone().multiplyScalar(opts.players === 1 ? 0.86 : 0.7)).add(P(2.2, -0.4, 0)), rig.look.clone().add(P(x * 0.25, -0.1, 0)), 3.2, { rate: 1.3 });
}

/* ---------- playing ---------- */
function start() {
  const questions = readQuestions(unitData, { lessons: opts.lesson === "all" ? null : [opts.lesson] }).filter((q) => !hidden.has(`${opts.unit}/${q.id}`));
  if (!questions.length) return menu(`This lesson has no questions for the game. Please choose another.${vi("Phần này chưa có câu hỏi. Hãy chọn phần khác.")}`);
  saved.opts = { ...opts }; save();
  buildWorld(); played = true; $("gauge").innerHTML = ""; warned = false; auto = 0; coming.forEach((c) => { c.length = 0; });
  game = createClimb({ deck: createDeck(questions), players: opts.players, height: opts.height, speed: opts.speed, on: heard });
  document.body.classList.remove("menu"); drawTeams();
  card.innerHTML = `<div class="ask"><p class="prompt">Look up! That is the way out.${vi("Nhìn lên! Lối thoát ở trên kia.")}</p>${opts.players > 1 ? `<p class="note">Everyone answers every question. Hold up A, B, C or D.${vi("Tất cả các đội cùng trả lời. Giơ A, B, C hoặc D.")}</p>` : `<p class="note">Tap an answer, or press A, B, C or D.${vi("Chạm vào đáp án, hoặc nhấn A, B, C, D.")}</p>`}
    <ul class="powers">${ITEMS[opts.players > 1 ? "teams" : "solo"].map((k) => `<li><img src="${powerIcon(k)}" alt=""><span><b>${POWERS[k].en}.</b> ${POWERS[k].say}${vi(POWERS[k].viet)}</span></li>`).join("")}</ul></div><div class="foot">${button("skip", "Start now", "Vào luôn", "go")}</div>`;
  fit(); intro = 0; aim(true);
  if (still()) { game.next(); return; }
  /* the opening: down from the sky, over the rim, into the fire */
  const top = opts.height * STEP; rig.speed.rate = 1.7; intro = 7.5;
  rig.frame([P(-4, 0, 1), P(4, 4, 1)], free(), $("stage"), { min: 9 });
  rig.shot(P(7, top + 7.5, 24), P(0, top + 1.2, -6), 1.7, { cut: true, rate: 0.7 });
  world.climbers.forEach((k) => k.play(k.watchUp()));
}
const SCRIPT = [
  [4.3, () => { rig.shot(P(3.4, 7, 15), P(0, 2.6, 0), 1.5, { rate: 1.9 }); shout("The volcano is waking up!", "Núi lửa thức giấc rồi!", 2.2); sound.rumble(0.8); }],
  [2.9, () => { world.erupt(1.5); sound.rumble(1.2); sound.splash(); rig.bump(0.55); world.climbers.forEach((k, i) => setTimeout(() => intro > 0 && k.play(k.gulp()), i * 90)); }],
  [2.6, () => { rig.release(); const t = intro; intro = 0; aim(); intro = t; rig.speed.rate = 2.4; }],
];
function runIntro(dt) {
  const was = intro; intro -= dt;
  for (const [at, job] of SCRIPT) if (was > at && intro <= at && was < 8) job();
  if (intro <= 0) { intro = 0; rig.release(); rig.speed.rate = 2.6; game.next(); }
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
  const how = from === null && settled(i, game.state.teams[i].steps) ? "rising" : from !== null && settled(i, from) ? "broken" : "falling";
  if (how === "rising") world.steady(i, game.state.teams[i].steps);
  k.taken(k.swallow(() => world.surface(i), how, home(i)));
}
/* several teams in the same moment make one shout */
const lost = [], fallen = [];
const together = (list, i, job) => { list.push(i); if (list.length === 1) queueMicrotask(() => { job([...list]); list.length = 0; }); };
function heard(e) {
  const s = e.state, i = e.team;
  if (e.type === "climb") {
    if (e.undo) { coming[i].length = 0; world.powers.sync(i, s.teams[i].taken); } else sound.right();
    actor(i).rocket = !e.undo && s.teams[i].boost; climbTo(i, e.undo);
  }
  if (e.type === "fall") { sound.wrong(); if (!e.into) { fallDown(i, e); together(fallen, i, (n) => { if (!lost.length) shout(e.late ? "Time’s up! The rock breaks!" : n.length > 1 ? "Crack! The rocks break!" : "Crack! The rock breaks!", e.late ? "Hết giờ! Đá vỡ rồi!" : "Rắc! Đá vỡ rồi!"); }); } }
  if (e.type === "caught") { takeAway(i, e.from); world.erupt(0.4); sound.rumble(1); together(lost, i, (n) => shout(s.solo ? "The lava got you!" : `The lava got ${list(n.map(name), "and")}!`, s.solo ? "Dung nham nuốt em rồi!" : `Dung nham nuốt đội ${list(n.map((x) => TEAMS[x][1]), "và")} rồi!`, 3.4, "", !s.solo)); }
  if (e.type === "saved") { sound.shield(); if (settled(i, s.teams[i].steps)) act3d(i, actor(i).saved()); world.shield(i, "off"); shout(s.solo ? "The shield saved you!" : `The shield saved ${name(i)}!`, s.solo ? "Khiên đã cứu em!" : `Khiên đã cứu đội ${TEAMS[i][1]}!`); }
  if (e.type === "item") { coming[i].push(e); if (still() || !actor(i).busy) pickUp(i); }
  if (e.type === "use") {
    const p = POWERS[e.item];
    if (e.item === "ice") { sound.freeze(); rig.bump(0.25); shout("The lava is frozen!", "Dung nham đóng băng rồi!"); }
    if (e.item === "rocket") { sound.rocket(); shout(s.solo ? "Rocket ready!" : `${name(i)}: rocket ready!`, "Tên lửa sẵn sàng!"); actor(i).kick("squash", 5); }
    if (e.item === "clue") { sound.power(); shout(s.gone.length > 1 ? "Two wrong answers are gone!" : "One wrong answer is gone!", s.gone.length > 1 ? "Bớt hai đáp án sai rồi!" : "Bớt một đáp án sai rồi!"); }
  }
  if (e.type === "burn") { world.erupt(1.3); world.shield(i, "off"); sound.shield(); act3d(i, actor(i).scorch(home(i))); shout(s.solo ? "The shield saved you!" : `The shield saved ${name(i)}!`, s.solo ? "Khiên đã cứu em!" : `Khiên đã cứu đội ${TEAMS[i][1]}!`); }
  if (e.type === "hold" && e.late) shout("Time’s up! Answers up!", "Hết giờ! Giơ đáp án!");
  if (e.type === "reveal") { speak(s.q.answer); auto = 0; }
  if (e.type === "leap") { sound.rumble(0.9); world.erupt(1); shout("Big leap!", "Cú nhảy lớn!", 1.6); world.climbers.forEach((k) => { if (!k.busy && !still()) k.play(k.gulp()); }); }
  if (e.type === "question") {
    lastTick = 0; auto = 0;
    if (!warned && Math.max(...s.teams.map((t) => t.steps)) > s.height * 0.6 && s.speed !== "off") { warned = true; world.erupt(1.4); sound.rumble(1.2); rig.bump(0.4); shout("The lava is speeding up!", "Dung nham dâng nhanh hơn!"); }
  }
  if (s.solo && e.type === "climb") auto = s.teams[0].leap || s.teams[0].boost ? 3.9 : 2.5;  // alone, a right answer moves on by itself, after the landing
  if (e.type === "item" && s.solo && auto) auto += 1.6;                                                      // time to read what it does
  drawTeams(e);
  if (e.type === "over" && world.climbers.some((k) => k.sinking)) { fin = 1; card.classList.add("wait"); }      // first the lava has its moment, then the words
  else if (e.type === "over") ending(); else draw();
  aim();
  const main = card.querySelector(".foot .go");
  if (main && s.phase !== "question" && s.phase !== "leap" && document.activeElement !== main) main.focus({ preventScroll: true });
}
function act(what) {
  const s = game?.state, [cmd, n] = what.split("-");
  if (cmd === "sound") { sound.set(!sound.on); if (!sound.on) window.speechSynthesis?.cancel(); if (game && s.phase !== "over") draw(); else if (!game) menu(); return; }
  if (cmd === "menu") return menu();
  if (cmd === "start" || cmd === "again") return unitData && start();
  if (!game) return;
  if (cmd === "skip") { if (intro > 0) intro = 1e-6; return; }
  if (cmd === "next") { auto = 0; game.next(); }
  if (cmd === "safe") game.setLeap(0, false);
  if (cmd === "leap") { if (n === undefined) game.setLeap(0, true); else game.setLeap(+n, !s.teams[n].leap); }
  if (cmd === "go") game.go();
  if (cmd === "hold") game.hold();
  if (cmd === "reveal") game.reveal();
  if (cmd === "mark") game.mark(+n);
  if (cmd === "pause") game.pause();
}
/* redrawing must not lose the keyboard's place */
function keepFocus(run) {
  const was = document.activeElement?.dataset || {}, key = was.do ? `[data-do="${was.do}"]` : was.set ? `[data-set="${was.set}"][data-val="${was.val}"]` : "";
  run();
  if (key && document.activeElement === document.body) card.querySelector(key)?.focus({ preventScroll: true });
}
card.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || b.disabled) return;
  keepFocus(() => {
    if (b.dataset.do) act(b.dataset.do);
    else if (b.dataset.opt) game.answer(game.state.q.options[b.dataset.opt]);
    else if (b.dataset.set) { opts[b.dataset.set] = b.dataset.set === "speed" ? b.dataset.val : Number(b.dataset.val); menu(); }
  });
});
card.addEventListener("change", (e) => {
  if (e.target.id === "unit") { opts.unit = e.target.value; opts.lesson = "all"; pickUnit().then(() => $("unit")?.focus()); }
  if (e.target.id === "lesson") opts.lesson = e.target.value;
});
addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.closest?.("select")) return;
  const k = e.key.toLowerCase(), press = (sel) => { const b = card.querySelector(sel); if (b) { e.preventDefault(); b.click(); } };
  if (k === "enter" && !e.target.closest?.("button")) press(".foot > .go, #start");
  else if (/^[a-d]$/.test(k)) press(`[data-opt="${"abcd".indexOf(k)}"]`);
  else if (/^[1-4]$/.test(k) && game && !game.state.solo) press(`[data-do="mark-${k - 1}"], [data-do="leap-${k - 1}"]`);
  else if (game && (game.state.solo ? k === "s" : /^[qwer]$/.test(k))) game.use(game.state.solo ? 0 : "qwer".indexOf(k));
  else if (k === "p") press('[data-do="pause"]');
});
$("teams").addEventListener("click", (e) => { const b = e.target.closest("[data-use]"); if (b && !b.disabled) game?.use(+b.dataset.use); });
document.addEventListener("visibilitychange", () => { if (document.hidden) game?.pause(true); });
let sizing = 0;
addEventListener("resize", () => { cancelAnimationFrame(sizing); sizing = requestAnimationFrame(() => { if (game?.state.phase !== "over") fit(); aim(true); }); });

/* the fog always starts behind the climbers, however far back the camera goes */
function clearAir() { const cam = stage.camera, away = cam.position.z; air.fogNear.value = Math.max(16, away + 4); air.fogFar.value = Math.max(70, away + 80); if (Math.abs(cam.far - away - 260) > 4) { cam.far = away + 260; cam.near = Math.max(0.1, away / 60); cam.updateProjectionMatrix(); } }
const lavaUp = new THREE.Vector3();
stage.onTick((dt, _, real) => {
  if (intro > 0) runIntro(real);
  if (auto > 0 && (auto -= real) <= 0 && game?.state.phase === "reveal") game.next();
  if (shoutTimer > 0 && (shoutTimer -= real) <= 0) $("shout").classList.remove("on");
  if (slow > 0) { const k = world.climbers.find((c) => c.flying && c.apex > 0.55); if (k) slow -= real; stage.speed += ((k && slow > 0 ? 0.38 : 1) - stage.speed) * Math.min(1, real * 9); } else stage.speed += (1 - stage.speed) * Math.min(1, real * 6);
  let danger = 0;
  if (game) {
    game.tick(real); const s = game.state;
    if (s.teams.every((t) => t.out)) flood = Math.min(0.95, flood + real * 0.35);                                  // nobody left: the lake goes on rising
    world.setLava(shown(s.lava) + flood, still()); bar(); if (fin && !world.climbers.some((k) => k.sinking)) { ending(); aim(); }
    s.teams.forEach((t, i) => { const d = s.phase === "over" || s.frozen || t.out ? 0 : Math.max(0, Math.min(1, 1 - (t.steps - s.lava - 0.35) / 1.5)); actor(i).danger += (d - actor(i).danger) * Math.min(1, real * 2); danger = Math.max(danger, d); });
    if (s.phase === "question" && !s.paused && s.speed !== "off" && !s.frozen && s.left < 5) { const n = Math.ceil(s.left); if (n !== lastTick) { if (n === 5) { sound.rumble(0.7); world.erupt(0.8); } lastTick = n; sound.tick(); } }
    if (danger > 0.45 && s.phase === "question" && (beat -= real) <= 0) { beat = 1.15 - danger * 0.45; sound.heart(); }
    if (party && !world.climbers.some((k) => k.flying)) { if ((party += real) > 0.7) celebrate(); }
    const moving = world.climbers.some((k) => k.busy); rig.speed.rate = intro > 0 ? rig.speed.rate : world.climbers.some((k) => k.flying) ? 4.2 : 2.6; if ((moving || stirred) && intro <= 0 && !rig.staged) { aim(); stirred = moving; }
  }
  world.climbers.forEach((k) => { if (k.flying && k.scorched) world.smokeTrail(k.group.position); else if (k.flying && k.rocket) world.rocketTrail(k.group.position); });
  mood += (danger * 0.8 - mood) * Math.min(1, real * 1.5); sound.rumbleBed(game ? 0.25 + mood * 0.6 : 0);
  world.tick(dt); rig.tick(real); clearAir();
  const f = stage.film.u, c = stage.camera; f.time.value += real; f.mood.value = mood; lavaUp.set(0, world.lavaY(), 2).project(c); f.hazeY.value = lavaUp.y * 0.5 + 0.5; f.haze.value = still() ? 0 : 0.9 + mood * 0.5;
});
await pickUnit();
window.__lava = { stage, hidden, draw, clearAir, real: (q) => realPicture(pictureUrl(opts.unit, q.image)), get questions() { return readQuestions(unitData).filter((q) => !hidden.has(`${opts.unit}/${q.id}`)); }, rig, air, opts, act, aim, get game() { return game; }, get world() { return world; }, skipIntro() { if (intro > 0) intro = 1e-6; } };
