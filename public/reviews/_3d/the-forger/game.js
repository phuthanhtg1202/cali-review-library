/* The Forger: joins the rules, the museum and the page. The rules decide everything, the museum shows it, the page asks.
   The page around it (menu, clock, teams, power-ups, keys, end screen) is ../lib/shell.js; the cards of this game are here, because
   nobody taps A, B or C: teams forge and bet, and alone you tap the word that is wrong. */
import * as THREE from "three";
import { still } from "../lib/motion.js";
import { createShell, $, esc, vi, say, button, list, TEAMS, tint } from "../lib/shell.js";
import { readPaintings, parts } from "./paintings.js";
import { createGame, TUNE } from "./rules.js";
import { createWorld, loadKit, PIC, FOX, EASEL, PICS } from "./world.js";
import { POWERS, powerIcon } from "./powers.js";
const P = (x, y, z) => new THREE.Vector3(x, y, z), brushIcon = `<svg class="brush" viewBox="0 0 24 24" role="img" aria-label="is the forger"><path d="M21.5 2.5c1 1 .5 2.4-.6 3.6l-8.2 8.1-3-3 8.2-8.1c1.200-1.100 2.600-1.600 3.600-.6zM8.300 12.600l3 3c.3 3.700-2.900 6.700-8.800 5.900 1.800-.9 1.900-2.200 2.100-4.300.200-2.600 1.500-4.300 3.700-4.600z"/></svg>`;
let world = null, built = "", stirred = false, view = "all", viewLeft = 0, drama = 0, later = [], news = [], picture = Math.floor(Math.random() * PICS);
const after = (seconds, job, keep = false) => { if (still()) job(); else later.push([seconds, job, keep]); };   // keep: also when the class moves on before it has happened

const ui = createShell({
  id: "the-forger", read: readPaintings, clocked: ["question", "forge"], ownVoice: true,
  words: { goal: ["Real or fake? Look closely, bet your coins, and beat the forger!", "Thật hay giả? Nhìn thật kỹ, đặt xu và thắng kẻ làm tranh giả!"], start: ["Start", "Bắt đầu"], again: ["Play again", "Chơi lại"], count: "Painting" },
  defaults: { length: 8 }, order: ["players", "who", "length", "speed"],
  picks: { length: ["How long?", "Chơi bao lâu?", [[4, "Short", "Ngắn"], [8, "Normal", "Vừa"], [12, "Long", "Dài"]]] },
  chipMoods: { bet: "got", item: "" }, stage: { sky: "#0b161d", fog: [42, 95], fov: 36 }, rig: { ease: 2.4, sway: 0.8 },
  powers: { kinds: POWERS, icon: powerIcon, boost: "lucky", list: (solo) => (solo ? ["lucky", "safe", "glass"] : ["lucky", "safe", "magnet"]) },
  hooks: {
    build, aim, heard, opening, ending, phase, intro, act,
    create: (o) => createGame({ ...o, players: opts.players, length: opts.players === 1 ? { 4: 10, 8: 15, 12: 20 }[opts.length] : opts.length, speed: opts.speed, kinds: opts.players === 1 ? ["lucky", "safe", "glass"] : ["lucky", "safe", "magnet"] }),
    chip(t, i) { const s = ui.game.state, n = drama > 0 ? t.base : t.coins; return s.solo ? ["You", coin(n), `<span class="foxbag">Fox${coin(drama > 0 ? foxWas : s.fox)}</span>`] : [ui.name(i) + (i === s.forger && s.phase !== "over" ? brushIcon : ""), coin(n)]; },
    menu() { later = []; drama = 0; view = "all"; }, detail: (d) => world?.friends.concat(world.fox).forEach((k) => k.setShells(Math.max(5, Math.round(18 * d)))),
    waiting: () => later.length > 0 || drama > 0, over,
  },
});
const { opts, rig, sound, shout, stage } = ui, area = $("stage"); let foxWas = 0; await loadKit(stage.renderer).catch(ui.failed);
function coin(n) { return `<span class="coin">${n}</span>`; }

/* ---------- the museum ---------- */
function build(again) {
  const want = `${opts.players}/${opts.players === 1 ? opts.who : ""}`; if (!again && want === built) return false;
  world?.dispose(); world = createWorld(stage, opts); built = want; later = []; drama = 0; view = "all"; picture = (picture + 1) % PICS; world.hang(picture); world.candle(1); world.fox.play(world.fox.desk()); world.friends.concat(world.fox).forEach((k) => k.setShells(Math.max(5, Math.round(18 * ui.detail))));
  world.friends.forEach((_, i) => world.coins(i, TUNE.coins, true)); if (opts.players === 1) world.coins("fox", TUNE.coins, true);
  world.friends.forEach((k, i) => { k.on("gather", () => sound.gather()); k.on("takeoff", () => sound.jump()); k.on("land", () => { sound.land(0.55); rig.bump(0.1); world.bits.burst(7, (n, r) => ({ kind: 2, at: k.group.position, v: { x: r(-1.4, 1.4), y: r(0.2, 0.9), z: r(-0.2, 1) }, life: r(0.4, 0.8), size: r(0.08, 0.2), color: "#c9a68c", glow: 0.35 })); }); k.on("flop", () => sound.land(0.8));
    k.on("stroke", () => { sound.brush(); world.dip(); world.cloth.bump((Math.random() - 0.5) * 2.4, PIC.at.y + (Math.random() - 0.5) * 1.6, 0.05); const h = k.bone.handR.getWorldPosition(P(0, 0, 0)); world.burst(h, 3); }); k.on("giggle", () => sound.giggle()); });
  const f = world.fox; f.on("raise", () => world.knock()); f.on("bang", () => { world.strike(); sound.gavel(); rig.bump(0.3); }); f.on("tug", () => { sound.cloth(); }); f.on("giggle", () => sound.giggle()); f.on("takeoff", () => sound.jump()); f.on("land", () => sound.land(0.5)); f.on("gone", () => sound.splash());
  return true;
}
/* everything that matters, in the free part of the screen; or closer: the picture, or the friends */
function aim(now = false, soon = false) {
  if (ui.intro > 0 && !soon) return; const w = PIC.w / 2 + PIC.edge, top = PIC.at.y + PIC.h / 2 + PIC.edge, low = PIC.at.y - PIC.h / 2 - PIC.edge, z = PIC.at.z, pts = [];
  const f = ui.free(), slot = f.bottom - f.top < 135;                             // a tiny phone: only a slot is left above the card, so only the painting is shown
  if (view === "picture" || slot) pts.push(P(-w, top, z), P(w, top, z), slot ? P(0, low, z) : P(0, 0.7, z + 1.2));
  else if (view === "makers") { pts.push(P(EASEL.x - 0.8, 0, EASEL.z), P(EASEL.x, 2.4, EASEL.z), P(w * 0.8, top - 0.2, z), P(1.4, low, z)); world.friends.forEach((k) => pts.push(k.group.position.clone(), k.group.position.clone().add(P(0, 1.7, 0)))); }
  else { pts.push(P(-w, top, z), P(w, low, z), P(FOX.x + 0.75, FOX.y + 1.9, FOX.z), P(FOX.x + 0.5, 0, FOX.z + 1.9)); world.friends.forEach((_, i) => { const h = world.home(i); pts.push(h.clone().add(P(-0.75, 0, 0.5)), h.clone().add(P(0.8, 1.9, 0.5))); }); }
  rig.frame(pts, { ...f, top: Math.min(f.top, f.bottom - 80) }, area, { from: P(-0.05, view === "picture" ? 0.06 : 0.17, 1), pad: view === "picture" ? 0.2 : 0.22, side: 0.25, min: 6 }); if (now) rig.snap();
}
const look = (v, seconds = 0) => { view = v; viewLeft = seconds; aim(); };
function opening() {
  rig.shot(P(-2.5, 6.4, 7.5), P(0.5, 5.6, -1), 1.3, { cut: true, rate: 0.8 }); world.friends.forEach((k) => k.play(k.peer(0.8 + Math.random() * 0.5)));
  return { seconds: 5.2, script: [[4.3, () => rig.shot(P(4.7, 2.7, 3.1), P(3.0, 2.0, -1.2), 1.7, { rate: 1.7 })], [3.6, () => world.fox.play(world.fox.hammer(0.35))], [2.5, () => { rig.shot(P(-0.8, 2.6, 6.2), P(0, 2.8, -2.5), 1.5, { rate: 1.6 }); world.cloth.cover(); sound.cloth(false); }], [1.0, () => { rig.release(); aim(false, true); }]] };
}

/* ---------- the cards ---------- */
/* the sentence in its frame. mode: "tap" every word is a button; "hang" as it hangs; "truth" with the wrong word crossed out; "true" the forger's secret */
function frame(s, mode) {
  const q = s.q, [a, b, c] = parts(q, mode === "true" ? -1 : s.fake), text = a + b + c;
  const plate = q.label ? `<p class="plate" ${q.kind === "word" ? `lang="vi"` : ""}>${esc(q.label)}</p>` : "", means = q.kind === "word" ? `<p class="note means">means${vi("nghĩa là")}</p>` : "";
  let inside = esc(text);
  if (mode === "tap") {
    const at = s.hint?.at, piece = (t, i) => button(`say-${i}`, esc(t), "", `w ${at !== undefined && i <= at && i + t.length > at ? "spot" : ""}`, `data-n="${t.length}" ${s.paused ? "disabled" : ""}`).replace(/ <span lang="vi"><\/span>/, "");
    inside = q.kind === "line" ? [...text.matchAll(/\S+/g)].map((m) => piece(m[0], m.index)).join(" ") : piece(text, 0);
  }
  if (mode === "truth" && s.fake >= 0) { const f = q.fakes[s.fake]; inside = `${esc(a)}<del>${esc(b)}</del> <mark>${esc(f.from)}</mark>${esc(c)}`; }
  return `${q.passage && s.phase !== "hold" ? `<p class="passage">${esc(q.passage)}</p>` : ""}<div class="hung ${mode} ${q.kind} ${mode === "truth" ? (s.fake >= 0 ? "bad" : "good") : ""}">${plate}${means}<p class="prompt" lang="en">${inside}</p>${mode === "truth" ? `<span class="stamp">${s.fake >= 0 ? `✗ Fake${vi("Giả")}` : `✓ Real${vi("Thật")}`}</span>` : ""}</div>`;
}
const coinsWord = (n) => `${n} ${n === 1 ? "coin" : "coins"}`, gold = (s) => (s.golden ? `<p class="note golden">Golden painting: every coin counts double!${vi("Bức tranh vàng: mỗi xu tính gấp đôi!")}</p>` : "");
function phase(s) {
  if (!s.q) return {};
  const F = s.forger, who = F >= 0 ? TEAMS[F] : null, tag = who ? `<b class="who" style="${tint(F)}">${who[0]}</b>` : "";
  if (s.phase === "eyes") return { untimed: true, body: `<div class="ask">${gold(s)}<p class="prompt">${tag} makes this painting.${vi(`Đội ${who[1]} làm bức tranh này.`)}</p><p class="prompt">Everyone else, close your eyes!${vi("Các đội khác nhắm mắt lại!")}</p></div>`, foot: button("closed", "All eyes are closed", "Mọi người đã nhắm mắt", "go") };
  if (s.phase === "forge") return { body: `<div class="ask"><p class="note">Only ${tag} may look! This is the real one:${vi("Chỉ đội này được nhìn! Đây là câu thật:")}</p>${frame(s, "true")}<p class="note">What will you hang up?${vi("Các em sẽ treo bức nào?")}</p><div class="options forge">${button("forge-0", "Keep it real", "Để nguyên bức thật", "opt", `data-opt="0" ${s.paused ? "disabled" : ""}`)}${s.fakes.map((i, k) => { const f = s.q.fakes[i]; return `<button type="button" class="opt" data-opt="${k + 1}" data-do="forge-${k + 1}" ${s.paused ? "disabled" : ""}><span>Fake it: ${f.from === s.q.text ? "" : `<del>${esc(f.from)}</del> → `}<strong>${esc(f.to)}</strong>${vi("Làm giả")}</span></button>`; }).join("")}</div></div>`, foot: "" };
  if (s.phase === "hung") return { untimed: true, body: `<div class="ask"><p class="prompt">The painting is ready. Open your eyes!${vi("Bức tranh xong rồi. Mở mắt ra nào!")}</p></div>`, foot: button("show", "Show the painting", "Cho xem tranh", "go") };
  if (s.phase === "question" && s.solo) return {
    body: `<div class="ask">${gold(s)}<p class="note">${s.q.kind === "line" ? `Real or fake? If it is fake, tap the wrong word.${vi("Thật hay giả? Nếu giả, chạm vào từ sai.")}` : `Real or fake? If it is fake, tap the painting.${vi("Thật hay giả? Nếu giả, chạm vào bức tranh.")}`}</p>${frame(s, "tap")}${s.hint ? `<p class="note clue">${s.hint.first ? `The real one looks like this: <b class="mask">${esc(s.hint.first)}</b>${vi("Bức thật trông như thế này")}` : `Check the marked word!${vi("Xem kỹ từ được đánh dấu nhé!")}`}</p>` : ""}</div>`,
    foot: `<div class="row stakes" role="group" aria-label="How many coins?"><p class="note">Your bet${vi("Em đặt")}</p>${[1, 2, 3].map((n) => `<button type="button" data-do="stake-${n}" aria-pressed="${s.stake === n}" aria-label="${coinsWord(n)}" ${s.paused ? "disabled" : ""}>${coin(n)}</button>`).join("")}</div>${button("real", "✓ It’s real!", "Tranh thật!", "go", s.paused ? "disabled" : "")}`,
  };
  if (s.phase === "question") return { body: `<div class="ask">${gold(s)}<p class="note">${tag} hung this up. Is it real or fake?${vi("Bức tranh này thật hay giả?")}</p>${frame(s, "hang")}<p class="note how"><span>Thumb up: <b>real</b>. Thumb down: <b>fake</b>.</span> <span>Fingers: 1, 2 or 3 coins.</span>${vi("Ngón cái lên: thật. Ngón cái xuống: giả. Giơ ngón tay: 1, 2 hoặc 3 xu.")}</p></div>`, foot: button("hold", "Show your bets!", "Giơ tay đặt xu!", "go") };
  if (s.phase === "hold") return { untimed: true, body: `<div class="ask">${frame(s, "hang")}<p class="note tap">Tap each team’s bet. Tap again for more coins.${vi("Chạm vào lựa chọn của mỗi đội. Chạm nữa để thêm xu.")}</p><div class="bets">${s.teams.map((t, i) => (i === F ? "" : `<div class="betrow" style="${tint(i)}" role="group" aria-label="${ui.name(i)}"><b>${ui.name(i)}</b>${[["yes", true, "✓ Real", "Thật"], ["no", false, "✗ Fake", "Giả"]].map(([c, r, en, v]) => { const on = t.bet?.real === r; return button(`${c}-${i}`, on ? `${en} ${coin(t.bet.coins)}` : en, v, `bet ${c}`, `aria-pressed="${on}"`); }).join("")}</div>`)).join("")}</div></div>`, foot: button("reveal", "Show the truth", "Xem sự thật", "go", s.teams.some((t) => t.bet) ? "" : "disabled") };
  if (s.phase === "reveal" && drama > 0) return { untimed: true, body: `<div class="ask">${frame(s, "hang")}<p class="prompt wait">Going… going…${vi("Chuẩn bị nhé…")}</p></div>`, foot: `<p class="note">&nbsp;</p>` };
  if (s.phase === "reveal") {
    const plus = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0"); let foot;
    if (s.solo) { const t = s.teams[0], word = s.fake >= 0 && s.q.kind === "line"; foot = `<p class="note result">${t.result ? (s.found ? `You saw it! ${coin(plus(t.won))}${vi("Em tinh mắt quá!")}` : `Yes, it is a fake, but another word is wrong. ${coin(plus(t.won))}${vi("Đúng là giả, nhưng từ sai là từ khác.")}`) : t.saved ? `The fox tricked you, but your safe kept your coins.${vi("Cáo lừa được em, nhưng két sắt đã giữ xu.")}` : `${s.say ? "The fox tricked you!" : "Time’s up!"} ${coin(plus(t.won))}${vi(s.say ? "Em bị cáo lừa rồi!" : "Hết giờ!")}`}</p>${button("next", "Next", "Tiếp theo", "go")}`; }
    else foot = `<ul class="won">${s.teams.map((t, i) => `<li style="${tint(i)}"><b>${ui.name(i)}</b>${i === F ? `<small>${t.fooled ? "tricked them" : "forger"}</small>` : t.result === null ? `<small>no bet</small>` : `<small>${t.saved ? "safe!" : t.result ? "right" : "tricked"}</small>`}${coin(plus(t.won))}</li>`).join("")}</ul><div class="row">${button("fix", "Change a bet", "Sửa lại")}${button("next", "Next", "Tiếp theo", "go")}</div>`;
    return { untimed: true, body: `<div class="ask">${frame(s, "truth")}</div>`, foot };
  }
  return {};
}
function intro() {
  const solo = +opts.players === 1;
  return { head: ["Welcome to the museum of lies!", "Chào mừng đến bảo tàng nói dối!"], how: solo ? ["The fox hangs up sentences. Some are real, some are fakes. Say “real”, or tap the wrong word.", "Cáo treo các câu lên tường. Có câu thật, có câu giả. Chọn “real” hoặc chạm vào từ sai."] : ["Teams take turns to be the forger. The others say real or fake, and bet coins. Trick them and win their bets!", "Các đội lần lượt làm tranh giả. Các đội khác đoán thật hay giả và đặt xu. Lừa được bạn thì được xu!"] };
}
function act(cmd, n) {
  const g = ui.game;
  if (cmd === "closed") g.closed(); else if (cmd === "forge") g.forge(n ? g.state.fakes[n - 1] : -1); else if (cmd === "show") g.show(); else if (cmd === "yes" || cmd === "no") g.bet(n, cmd === "yes"); else if (cmd === "fix") g.fix();
  else if (cmd === "stake") g.stake(n); else if (cmd === "real") g.answer({ real: true }); else if (cmd === "say") g.answer({ at: n, size: +(ui.card.querySelector(`[data-do="say-${n}"]`)?.dataset.n ?? 1) }); else return false;
  return true;
}

/* ---------- every rule event becomes a scene ---------- */
const spotFor = (i) => (i === ui.game.state.forger ? EASEL.clone() : world.home(i));
/* the cloth comes off (after it has come down, if there is still an old painting) */
function unveil(s) {
  const swap = () => { picture = (picture + 1) % PICS; world.hang(picture, s.solo ? "fox" : s.forger); }, off = () => { if (ui.game?.state !== s || !["question", "hold"].includes(s.phase)) { world.cloth.hide(); return; } world.fox.play(world.fox.tug(), FOX); after(0.18, () => world.cloth.pull((t) => { const k = Math.min(1, t / 0.7); return P(2.2 + 2.2 * k, 4.6 - 2.6 * k * k, -1.6 + 1.7 * k); })); world.friends.forEach((k, i) => { if (i !== s.forger) k.play(k.peer(0.25 + i * 0.12), world.home(i)); }); };
  if (still()) { swap(); world.cloth.hide(); return; }
  if (s.solo) { if (!world.cloth.covering) { world.cloth.cover(); sound.cloth(false); } after(0.75, swap); after(1.0, off); } else { swap(); off(); }
}
function heard(e) {
  const s = e.state, k = world.friends[e.team];
  if (e.type === "item") { const i = e.team; after(0.5, () => { world.powers.put(i, 0, e.item); sound.pop(); }, true); after(1.7, () => ui.arrive(i, () => world.powers.take(i, 0)), true); return; }
  if (e.type === "golden") after(0.3, () => { shout(s.solo ? "Golden paintings!" : "Golden round!", s.solo ? "Những bức tranh vàng!" : "Vòng vàng!", { seconds: 2.6, more: "Every coin counts double." }); sound.shine(); }, true);
  if (e.type === "eyes") {
    finishScenes(); look("makers", 3.2); world.candle(1); world.friends.forEach((f, i) => { world.vote(i, null); f.face = 0; if (i === s.forger) return; const h = world.home(i); if (f.group.position.distanceTo(h) > 0.1) { f.play(f.hopTo(h, "hide"), h); after(1.4, () => ui.game?.state === s && ["eyes", "forge"].includes(s.phase) && f.play(f.hide(), h)); } else f.play(f.hide(), h); });
    const f = world.friends[s.forger]; f.play(f.hopTo(EASEL.clone(), "grin"), EASEL.clone()); f.face = 0.5; if (!world.cloth.covering) { if (still()) world.cloth.hide(); else world.cloth.cover(); sound.cloth(false); }
  }
  if (e.type === "forge") { const f = world.friends[s.forger]; look("makers"); f.play(f.paint(), EASEL.clone()); f.face = 0.75; world.paint(s.forger); world.fox.play(world.fox.desk(), FOX); }
  if (e.type === "hung") { const f = world.friends[s.forger]; f.play(f.innocent(), EASEL.clone()); f.face = 0.2; world.paint(-1); sound.power(); shout("Open your eyes!", "Mở mắt ra nào!", { seconds: 2.4 }); }
  if (e.type === "question") { if (s.solo) { finishScenes(); if (!s.speed || s.speed === "off") world.candle(1); } foxWas = s.fox; look("all"); unveil(s); }
  if (e.type === "hint") { const at = PIC.at.clone().add(P(0, 0, 0.5)); world.sparkle(at, 26, 1.4, "#9fe0ff"); sound.shine(); }
  if (e.type === "use") {
    sound.power(); if (e.item === "lucky") world.sparkle(k.group.position.clone().add(P(0, 1.2, 0.4)), 24, 1);
    if (e.item === "magnet") { world.coins(e.team, s.teams[e.team].coins); world.coins(e.from, s.teams[e.from].coins); world.fly(e.from, e.team, e.coins, { each: () => sound.coins(1) }); shout(`${ui.name(e.team)} pulls ${coinsWord(e.coins)} from ${ui.name(e.from)}!`, `Đội ${TEAMS[e.team][1]} hút ${e.coins} xu của đội ${TEAMS[e.from][1]}!`, { seconds: 2.4 }); }
  }
  if (e.type === "hold") { world.friends.forEach((f, i) => i !== s.forger && !s.teams[i].bet && f.play(f.peer(0), world.home(i))); }
  if (e.type === "fix") { later = []; world.settle(); world.friends.forEach((f, i) => { world.coins(i, s.teams[i].coins, true); f.face = i === s.forger ? 0.2 : 0; }); }
  if (e.type === "bet") { const t = s.teams[e.team], what = t.bet.real ? "real" : "fake"; world.vote(e.team, what); sound.pop(); if (t.bet.coins === 1) k.play(k.show(t.bet.real), world.home(e.team)); else k.kick("squash", 5); }
  if (e.type === "reveal") { news = []; if (still()) queueMicrotask(truth); else { drama = 1.5; sound.drums(1.3); world.dim(true); look("picture"); world.fox.play(world.fox.hammer(1.25), FOX); if (s.solo) { const f = world.friends[0]; if (s.say) world.vote(0, s.say.real ? "real" : "fake"); f.play(s.say ? f.show(true) : f.peer(0), world.home(0)); } } }
  if (e.type === "right" || e.type === "wrong") news.push(e);
  if (e.type === "over") { later = []; finishScenes(); }
}
/* scenes that are still running when the class moves on end at once, where the rules say */
function finishScenes() { const s = ui.game.state; later = later.filter((x) => x[2]); drama = 0; world.dim(false); world.settle(); s.teams.forEach((t, i) => { world.coins(i, t.base, true); world.vote(i, null); }); if (s.solo) world.coins("fox", s.fox, true); world.settle(); }
/* bang! now everybody sees it: the painting melts or wakes up, and the coins move */
function truth() {
  drama = 0; const s = ui.game?.state; if (!s || s.phase !== "reveal") return; const fake = s.fake >= 0, now = still(), F = s.forger;
  if (fake) { world.melt(now); sound.melt(); shout("It’s a fake!", "Tranh giả!", { seconds: 2.2, high: true }); } else { world.wake(now); sound.shine(); shout("It’s real!", "Tranh thật!", { seconds: 2.2, high: true }); }
  world.dim(false); ui.draw(); ui.chips(); if (!now) { view = "picture"; after(1.1, () => look("all")); } if (s.q) ui.speak(s.q.text);
  s.teams.forEach((t, i) => world.coins(i, t.coins)); if (s.solo) world.coins("fox", s.fox);
  for (const e of news) {
    const i = e.team, k = world.friends[i], t = s.teams[i], home = world.home(i), wait = 0.9 + i * 0.15;
    if (e.type === "right") after(wait, () => { sound.right(); k.play(k.win(t.won >= 3), home); world.fly(null, i, t.won, { delay: 0.2, each: () => sound.coins(1) }); if (s.solo && s.found) world.fox.play(world.fox.caught(), FOX); });
    else after(wait, () => { sound.wrong(); k.play(k.fooled(home), home); if (t.saved) { world.sparkle(home.clone().add(P(0.5, 0.6, 0.6)), 30, 1.2, "#8fc2ff"); sound.shield(); shout(s.solo ? "Your safe saved your coins!" : `${ui.name(i)}’s safe saved the coins!`, "Két sắt đã giữ xu!", { seconds: 2.2 }); } else world.fly(i, s.solo ? "fox" : F, -t.won, { delay: 0.35, each: () => sound.coins(1) }); if (s.solo) world.fox.play(world.fox.gloat(), FOX); });
  }
  if (!s.solo) { const f = world.friends[F], won = s.teams[F].won, taken = s.teams.reduce((n, t, i) => n + (i !== F && t.result === false ? -t.won : 0), 0); if (won > 0) after(1.3, () => { f.play(f.gloat(), EASEL.clone()); if (won > taken) world.fly(null, F, won - taken, { delay: 0.5, each: () => sound.coins(1) }); }); else if (s.teams.some((t) => t.bet)) after(1.1, () => f.play(f.caught(), EASEL.clone())); }
  else if (s.teams[0].result && s.speed !== "off") ui.auto = now ? 0 : 5.2;
  if (now) world.settle(); else after(4.6, () => world.settle());
  ui.fit();
}
function over() {
  const s = ui.game.state, win = ui.game.winners(); world.settle(); s.teams.forEach((t, i) => { world.coins(i, t.coins, true); world.vote(i, null); }); look("all");
  if (s.solo && !win.length) { world.fox.play(world.fox.foxWins(), FOX); world.friends[0].play(world.friends[0].droop(), world.home(0)); sound.wrong(); return; }
  sound.win(); win.forEach((i) => { const k = world.friends[i]; if (k.group.position.distanceTo(world.home(i)) > 0.1) k.place(world.home(i)); k.face = 0; k.play(k.party(), world.home(i)); }); world.friends.forEach((k, i) => { if (!win.includes(i)) { if (k.group.position.distanceTo(world.home(i)) > 0.1) k.place(world.home(i)); k.face = 0; k.play((function* () { k.pose("cheer"); yield 1.6; k.pose("stand"); yield 1e9; })(), world.home(i)); } });
  if (s.solo) world.fox.play(world.fox.flee(P(FOX.x + 1.5, 0, FOX.z + 2.2)), FOX);
  if (!still()) for (let n = 0; n < 5; n++) later.push([n * 0.5, () => world.bits.burst(26, (i, r) => ({ kind: 3, at: { x: r(-3.4, 3.4), y: r(5, 6.2), z: r(-1, 2) }, v: { x: r(-0.5, 0.5), y: r(-1, 0), z: 0 }, life: r(2, 3.6), size: r(0.05, 0.1), color: ["#ffce3a", "#ff6a86", "#6fd0ff", "#8fe07a"][i % 4], gravity: 1.1, drag: 0.9, sway: 0.7 })), true]);
}
function ending(s, win) {
  if (s.solo) {
    const me = s.teams[0].coins, most = TUNE.coins + 3 * (s.maxShown + TUNE.golden), stars = !win.length ? 0 : me >= most * 0.75 ? 3 : me >= most * 0.5 ? 2 : 1, { old, won } = win.length ? ui.best(`solo.${s.length}`, { coins: me }, (a, b) => a.coins > b.coins) : {};
    return { head: s.end === "broke" ? ["Your purse is empty. The fox wins this time!", "Hết xu rồi. Lần này cáo thắng!"] : stars ? ["You beat the forger!", "Em đã thắng kẻ làm tranh giả!"] : ["The fox has more coins this time!", "Lần này cáo có nhiều xu hơn!"], more: `<p class="stars" role="img" aria-label="${stars} of 3 stars">${"★".repeat(stars)}<span class="off">${"★".repeat(3 - stars)}</span></p><p class="note">You: ${coinsWord(me)}. The fox: ${coinsWord(s.fox)}. ${s.right} of ${s.round} paintings right.${vi(`Em: ${me} xu. Cáo: ${s.fox} xu.`)}</p>${stars < 3 && s.right >= s.round * 0.8 ? `<p class="note">Next time, bet more when you are sure!${vi("Lần sau, khi chắc chắn hãy đặt nhiều xu hơn!")}</p>` : ""}${win.length && !won && old ? `<p class="note">Your best: ${coinsWord(old.coins)}.</p>` : win.length && old ? `<p class="note">A new best!${vi("Kỷ lục mới!")}</p>` : ""}` };
  }
  const names = list(win.map((i) => TEAMS[i][0]));
  return { head: win.length === s.teams.length ? ["Everybody wins!", "Tất cả cùng thắng!"] : [`${names} ${win.length > 1 ? "share the win!" : "wins!"}`, `Đội ${list(win.map((i) => TEAMS[i][1]), "và")} thắng!`], more: `<ol class="list">${ui.game.ranking().map((t) => `<li class="place" style="${tint(t.team)}">${TEAMS[t.team][0]} <span>${coinsWord(t.coins)}</span></li>`).join("")}</ol>` };
}

stage.onTick((dt, _, real) => {
  if (drama > 0 && (drama -= real) <= 0) truth();
  if (later.length) { const due = []; later = later.filter((x) => ((x[0] -= real) > 0 ? true : (due.push(x[1]), false))); due.forEach((job) => job()); }
  if (viewLeft > 0 && (viewLeft -= real) <= 0) look(view === "makers" && ["eyes", "forge"].includes(ui.game?.state.phase) ? "makers" : "all");
  ui.tick(real); const s = ui.game?.state; if (s && s.phase === "question" && s.speed !== "off") world.candle(s.left / s.total);
  const moving = world.friends.some((k) => k.flying); if ((moving || stirred) && ui.intro <= 0 && !rig.staged && view === "makers") { aim(); stirred = moving; }
  world.tick(dt); rig.tick(real);
});
await ui.open({ get world() { return world; }, truth: () => { if (drama > 0) { drama = 0; truth(); } } });
