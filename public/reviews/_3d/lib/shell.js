/* The page around every 3D review game: the start screen, the question card, the clock, the team chips, marking, power-up
   buttons, keys, pictures, saved choices and the end screen. A game brings its rules, its world and its words (see `cfg`);
   it never has to touch the card. The words of the questions always come from the unit's review-games-data.js.

   const ui = createShell({ id, words, picks, order, defaults, stage, rig, powers, hooks });   ui.open();
   hooks a game must give:   build(again)  make the world for ui.opts (again = false: only if the choices changed), true if new
                             aim(now)      point the camera           create({ deck, on })  the rules
                             opening()     { seconds, script } or nothing: the flight before question 1 (script: [[seconds left, job]])
                             chip(t, i)    [label, number, more html]  ending(s, win)  { head, more }
   a game may also give:     read(data, { lessons })  its own questions made from the unit (default: questions.js)   clocked  the phases in which the clock
                             runs (default: question)   ownVoice  the game itself calls ui.speak   words.count  what a round is called
   hooks it may give:        intro()  heard(e)  phase(s)  mark(t, i)  act(cmd, n)  chips()  bar()  menu()  over()  waiting()  late()  record(s) */
import { createStage, webglWorks } from "./stage.js";
import { createCameraRig, still } from "./motion.js";
import { createSound } from "./sound.js";
import { readQuestions, needsPicture, createDeck } from "./questions.js";
import { UNITS } from "../units.js";

export const $ = (id) => document.getElementById(id);
export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const vi = (t) => ` <span lang="vi">${t}</span>`;
export const say = ([en, v]) => en + vi(v);
export const button = (act, en, v, cls = "", extra = "") => `<button type="button" data-do="${act}" class="${cls}" ${extra}>${en}${vi(v)}</button>`;
export const list = (a, and = "and") => (a.length > 1 ? `${a.slice(0, -1).join(", ")} ${and} ${a.at(-1)}` : a[0]);
export const TEAMS = [["Blue", "Xanh dương", "#cfe0ff"], ["Red", "Đỏ", "#ffd3d0"], ["Yellow", "Vàng", "#ffecb3"], ["Green", "Xanh lá", "#cdeed6"]];
export const COLORS = ["#2f7df0", "#e8413c", "#f7b500", "#33a457"];
export const tint = (i) => `--team:${COLORS[i]};--team-soft:${TEAMS[i][2]}`;
const FEW = 4;                                                    // a lesson with fewer questions than this would only repeat itself

/* ---------- units, their questions and their pictures ---------- */
const files = new Map(), looked = new Map();
const link = (unit, file) => new URL(`../../${unit}/${file}`, import.meta.url).href;
function loadUnit(id) {
  if (!files.has(id)) files.set(id, new Promise((ok, no) => {
    const s = document.createElement("script"); s.src = link(id, "review-games-data.js");
    s.onload = () => ok(window.PEA_REVIEW_GAMES); s.onerror = () => { files.delete(id); no(new Error("no data")); };
    document.head.append(s);
  }));
  return files.get(id);
}
/* a picture is shown only when it is a real one: blank placeholders are almost all one colour */
function realPicture(src) {
  if (!looked.has(src)) looked.set(src, new Promise((done) => {
    const im = new Image(); im.onerror = () => done(false);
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
/* a blank in the middle of a sentence is filled in; "?  ___" at the end is only a question */
function sentence(q, shown) {
  const text = esc(q.prompt).replace(/\?\s*_+\s*$/, "?");
  return shown && /_{2,}/.test(text) ? text.replace(/_{2,}/, `<mark>${esc(q.answer)}</mark>`) : text;
}

export function createShell(cfg) {
  const { hooks, words, read = readQuestions, clocked = ["question"] } = cfg, card = $("card"), key = `pea.${cfg.id}.v1`;
  const saved = (() => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } })();
  const save = () => { try { localStorage.setItem(key, JSON.stringify(saved)); } catch { /* private window */ } };
  const PICKS = {
    players: ["Who is playing?", "Ai chơi?", [[1, "Alone", "Một mình"], [2, "2 teams", "2 đội"], [3, "3 teams", "3 đội"], [4, "4 teams", "4 đội"]]],
    who: ["Your friend", "Bạn đồng hành", TEAMS.map(([en, v], i) => [i, en, v])],
    speed: ["Clock", "Đồng hồ", [["slow", "Slow", "Chậm"], ["normal", "Normal", "Vừa"], ["fast", "Fast", "Nhanh"], ["off", "No clock", "Không giờ"]]],
    ...cfg.picks,
  }, ORDER = cfg.order ?? Object.keys(PICKS);

  /* ---------- choices ---------- */
  const query = new URLSearchParams(location.search), asked = query.get("unit");
  const opts = { unit: UNITS[0].id, lesson: "all", players: 1, who: 0, speed: "normal", ...cfg.defaults, ...saved.opts };
  if (UNITS.some((u) => u.id === asked)) { opts.unit = asked; opts.lesson = query.get("lesson") || "all"; }   // the menu falls back to all lessons if this one cannot be played
  /* opened from a unit's page: a way back to its games */
  const home = opts.unit === asked ? `<a class="btn" href="${esc(link(asked, "index.html#games"))}">‹ Games${vi("Các trò chơi")}</a>` : "";
  if (!UNITS.some((u) => u.id === opts.unit)) opts.unit = UNITS[0].id;
  for (const k of ORDER) if (!PICKS[k][2].some(([v]) => v === opts[k])) opts[k] = cfg.defaults?.[k] ?? PICKS[k][2][0][0];

  const stop = (html, why) => { card.innerHTML = html; throw new Error(why); };
  if (!webglWorks()) stop(`<p class="prompt">This computer cannot show 3D. Please play the other review games.${vi("Máy này không chạy được 3D. Em hãy chơi các trò ôn tập khác nhé.")}</p>`, "WebGL 2 is not available");
  let detail = 1;
  /* the picture starts one level better than this computer managed last time, in case it was only busy; ?quality=0 (best) to 3 (lightest) for trying things */
  const asks = query.get("quality");
  const stage = createStage($("stage"), { film: true, fov: 38, ...cfg.stage, level: asks !== null ? +asks : Math.max(0, (saved.level ?? 0) - 1), onLevel(level, L) { detail = L.detail; hooks.detail?.(detail); if (asks === null && saved.level !== level) { saved.level = level; save(); } } });
  const rig = createCameraRig(stage.camera, { ease: 2.6, sway: 1, ...cfg.rig }), sound = createSound();
  stage.focus = rig.at;

  let game = null, unitData = null, intro = 0, script = [], auto = 0, lastTick = 0, shoutTimer = 0, fin = false, played = false;
  const hidden = new Set(), coming = [[], [], [], []];                // questions that wait for a picture; power-ups on their way to the bag
  const usable = (lesson = null) => (unitData ? read(unitData, { lessons: lesson && lesson !== "all" ? [lesson] : null }).filter((q) => !hidden.has(`${opts.unit}/${q.id}`)) : []);
  const checkPictures = (data, unit) => Promise.all(read(data).filter(needsPicture).map(async (q) => {
    const k = `${unit}/${q.id}`; hidden.add(k); if (await realPicture(link(unit, q.image))) hidden.delete(k);
  }));
  const name = (i) => (+opts.players === 1 ? "You" : TEAMS[i][0]);

  /* the part of the screen that no panel covers, in pixels */
  function free() {
    const c = card.getBoundingClientRect(), side = c.left > innerWidth * 0.3, menu = document.body.classList.contains("menu");
    const head = (menu ? $("title") : $("teams")).getBoundingClientRect(), gauge = $("gauge"), edge = !menu && gauge?.offsetWidth ? 52 : 0;
    if (!menu && gauge) gauge.style.top = Math.round(head.bottom + (innerHeight < 480 ? 6 : 16)) + "px";    // the height bar starts below the teams, however tall their boxes are
    return side ? { left: edge, right: c.left, top: innerHeight < 480 && menu ? 0 : head.bottom, bottom: innerHeight } : { left: 0, right: innerWidth, top: head.bottom, bottom: c.top };
  }

  /* ---------- words on the picture ---------- */
  function shout(en, v, { seconds = 1.9, more = "", high = false } = {}) {
    const el = $("shout"); el.innerHTML = esc(en) + (more ? `<small>${esc(more)}</small>` : "") + vi(esc(v)); el.classList.add("on"); shoutTimer = seconds;
    const f = free(); el.style.top = `${Math.round(high ? f.top + 14 : f.bottom - el.offsetHeight - Math.min(48, (f.bottom - f.top) * 0.06))}px`;
  }
  function speak(text) {
    if (!sound.on || !window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/[’‘]/g, "'").replace(/…/g, " ")); u.lang = "en-US"; u.rate = 0.85; speechSynthesis.speak(u);
  }

  /* ---------- the team chips and their power-ups ---------- */
  const POW = cfg.powers?.kinds ?? {}, icon = cfg.powers?.icon;
  function chips(e = {}) {
    const s = game.state;
    const slot = (t, i) => {
      /* in the hand: a big button that says its name and what it does. After the tap: it is on, and waits for its moment */
      const waits = t.boost && !(t.result && t.spent !== false) ? cfg.powers.boost : t.armed, held = t.item && !coming[i].some((c) => c.item === t.item) ? t.item : null, kind = held ?? waits, p = POW[kind];
      if (!kind) return `<span class="pow empty"></span>`;
      const lit = !held, can = !lit && !p.auto && game.ready(i), words = lit ? p.on : !can && p.wait ? p.wait : p.tip;
      const tap = can ? ["Tap!", "Chạm!"] : lit ? ["It’s on!", "Đã bật!"] : p.auto ? ["By itself", "Tự động"] : ["Not yet", "Chưa cần"];
      const pic = `<span class="face"><img src="${icon(kind)}" alt="">${held && waits ? `<img class="also" src="${icon(waits)}" alt="">` : ""}</span>`, text = s.solo ? `<span class="what"><b>${can ? "Tap: " : ""}${p.en}</b><small>${words[0]}</small><small lang="vi">${words[1]}</small></span>` : `<span class="what"><b>${p.en}</b><small>${tap[0]} <i lang="vi">${tap[1]}</i></small></span>`;
      const w = `${s.solo ? "" : `${name(i)}, `}${p.en}: ${lit ? words[0] : p.say}`;
      return lit || p.auto ? `<span class="pow ${lit ? "on" : "auto"}" style="--c:${p.color}" role="img" aria-label="${w}">${pic}${text}</span>` : `<button type="button" class="pow" data-use="${i}" style="--c:${p.color}" aria-label="${w}" title="${s.solo ? "S" : "QWER"[i]}" ${can ? "" : "disabled"}>${pic}${text}</button>`;
    };
    const mood = { climb: "up", got: "got", ...cfg.chipMoods };
    $("teams").innerHTML = s.teams.map((t, i) => {
      const [label, number, more = ""] = hooks.chip(t, i);
      return `<li style="${tint(s.solo ? opts.who : i)}" class="${s.solo && cfg.powers ? "solo" : ""} ${t.out ? "out" : ""} ${e.team === i ? mood[e.type] || "" : ""}"><span class="n">${label}<b>${number}</b></span>${t.out ? `<span class="lost">Out${vi("Bị loại")}</span>` : cfg.powers ? slot(t, i) : ""}${more}</li>`;
    }).join("");
    hooks.chips?.(e);
  }
  /* power-ups are taken by the rules at once, but seen when the friend gets there: `pop` bursts the bubble and says where it was,
     and the icon flies to the team */
  function arrive(i, pop) {
    for (const got of coming[i].filter((c) => !c.sent)) {
      const { item } = got, p = POW[item], img = document.createElement("img"), at = pop(got); got.sent = true; sound.power(); rig.bump(0.12);
      shout(game.state.solo ? `${p.en}!` : `${name(i)}: ${p.en}!`, game.state.solo ? p.viet : `Đội ${TEAMS[i][1]}: ${p.vi}`, { seconds: 2.6, more: game.state.solo ? p.say : p.auto ? "" : "Tap it any time." });
      const slot = $("teams").children[i]?.querySelector(".pow .face, .pow");
      const show = () => { img.remove(); coming[i] = coming[i].filter((c) => c !== got); if (game) chips({ type: "got", team: i }); };
      if (!at || !slot || still()) { show(); continue; }
      at.project(stage.camera); const x = ((at.x + 1) / 2) * innerWidth, y = ((1 - at.y) / 2) * innerHeight, b = slot.getBoundingClientRect(), X = b.left + b.width / 2 - x, Y = b.top + b.height / 2 - y;
      img.src = icon(item); img.alt = ""; img.className = "fly"; img.style.left = `${x}px`; img.style.top = `${y}px`; document.body.append(img);
      img.animate([{ transform: "translate(-50%,-50%) scale(.6)" }, { transform: "translate(-50%,-70%) scale(1.5)", offset: 0.35, easing: "ease-in-out" }, { transform: `translate(calc(-50% + ${X * 0.5}px), calc(-50% + ${Y * 0.7}px)) scale(1.1)`, offset: 0.75 }, { transform: `translate(calc(-50% + ${X}px), calc(-50% + ${Y}px)) scale(.6)` }], { duration: 950, easing: "ease-out" }).onfinish = show;
    }
  }

  /* ---------- the card ---------- */
  const toolbar = (s) => `<div class="bar"><span class="where">${words.count ?? "Question"} ${s.round}${s.maxShown ? ` of ${s.maxShown}` : ""}</span>
    ${clocked.includes(s.phase) && s.speed !== "off" ? button("pause", s.paused ? "Go on" : "Pause", s.paused ? "Tiếp tục" : "Tạm dừng", "", `aria-pressed="${s.paused}"`) : ""}
    ${button("sound", sound.on ? "Sound on" : "Sound off", sound.on ? "Có tiếng" : "Tắt tiếng", "", `aria-pressed="${sound.on}"`)}${button("menu", "Stop", "Dừng")}</div>`;
  function questionHtml(s) {
    const q = s.q, shown = s.phase === "reveal";
    return `<div class="ask"><img class="pic" id="pic" alt="">${q.passage ? `<p class="passage">${esc(q.passage)}</p>` : ""}
      ${/[?.!]["”]?$|_{2,}/.test(q.prompt.trim()) ? "" : `<p class="note">Which word means this?${vi("Từ nào có nghĩa này?")}</p>`}<p class="prompt">${sentence(q, shown)}</p>
      <div class="options ${q.kind}">${q.options.map((o, i) => {
        const cls = shown ? (o === q.answer ? "yes" : o === s.picked ? "no" : "") : "", inside = `<b>${"ABCD"[i]}</b><span>${esc(o)}</span>`, gone = s.gone?.includes(o);
        return s.solo && s.phase === "question" ? `<button type="button" class="opt ${gone ? "gone" : ""}" data-opt="${i}" ${s.paused || gone ? "disabled" : ""}>${inside}</button>` : `<div class="opt ${cls}">${inside}</div>`;
      }).join("")}</div></div>`;
  }
  /* one button for each team; a team that is out keeps its place, so no button ever moves */
  const teamRow = (cmd, on, lit, small = () => "", off = () => false) => `<div class="row">${game.state.teams.map((t, i) => button(`${cmd}-${i}`, on(t) ? lit(t, i) : name(i), t.out ? "Out · Bị loại" : on(t) ? name(i) : TEAMS[i][1] + small(t, i), "team", `style="${tint(i)}" aria-pressed="${!!on(t)}" ${t.out || off(t, i) ? "disabled" : ""}`)).join("")}</div>`;
  function draw() {
    const s = game.state, own = hooks.phase?.(s) ?? {}, next = own.next ?? button("next", "Next", "Tiếp theo", "go");
    document.body.classList.remove("menu"); card.classList.remove("wait");
    let body = own.body ?? "", foot = own.foot ?? "";
    if (!own.body && s.q && ["question", "hold", "reveal"].includes(s.phase)) {
      body = questionHtml(s);
      if (!s.solo && s.phase === "question") foot = button("hold", s.speed === "off" ? "Answers up!" : words.hold?.[0] ?? "Answers up!", words.hold?.[1] ?? "Giơ đáp án!", "go");
      if (s.phase === "hold") foot = `<p class="note">Hold up your letter. No changing now!${vi("Giơ chữ cái lên. Không đổi nữa nhé!")}</p>${button("reveal", "Show the answer", "Xem đáp án", "go")}`;
      if (s.phase === "reveal" && s.solo) foot = `<p class="note">${s.teams[0].result ? `Right!${vi("Đúng rồi!")}` : `The answer is “${esc(s.q.answer)}”.${s.q.hint ? ` ${esc(s.q.hint)}` : ""}${vi("Câu này sẽ quay lại nhé.")}`}</p>${next}`;
      if (s.phase === "reveal" && !s.solo) foot = `<p class="note">Tap every team that was right.${vi("Chạm vào các đội trả lời đúng.")}</p>${teamRow("mark", (t) => t.result, (t, i) => `✓ ${hooks.mark?.(t, i) ?? "Right"}`, own.small)}${next}`;
    }
    card.innerHTML = `${toolbar(s)}${s.q && s.speed !== "off" && !own.untimed ? `<div class="time" id="time"><i></i></div>` : ""}${body}<div class="foot">${foot}</div>`;
    if (s.q?.image && $("pic")) {
      const q = s.q, src = link(opts.unit, q.image);
      realPicture(src).then((ok) => { if (ok && game?.state.q === q && $("pic")) { const im = $("pic"); im.onload = () => { im.classList.add("on"); if (im.isConnected) { fit(); hooks.aim(); } }; im.src = src; } });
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
    const s = game?.state, t = $("time"); if (s) hooks.bar?.(s);
    if (!t || !s?.q) return;
    t.firstElementChild.style.transform = `scaleX(${s.left / s.total})`; t.classList.toggle("late", s.left < 5);
  }

  /* ---------- start screen and end screen ---------- */
  function menu(note = "") {
    game = null; ui.game = null; intro = auto = 0; fin = false; card.classList.remove("wait"); $("gauge") && ($("gauge").innerHTML = ""); $("shout").classList.remove("on"); window.speechSynthesis?.cancel();
    document.body.classList.add("menu"); rig.release(); rig.speed.rate = 2.6; stage.speed = 1; hooks.menu?.();
    const fresh = hooks.build(played) || played; played = false;
    const group = (k) => { const [en, v, list] = PICKS[k]; return `<div class="set" role="group" aria-label="${en}"><label>${en}${vi(v)}</label><div class="pick">${list.map(([val, a, b]) => `<button type="button" data-set="${k}" data-val="${val}" aria-pressed="${String(opts[k]) === String(val)}">${a}${vi(b)}</button>`).join("")}</div></div>`; };
    const books = [...new Set(UNITS.map((u) => u.book))], lessons = (unitData?.lessons || []).filter((L) => usable(L.id).length >= FEW);
    if (unitData && opts.lesson !== "all" && !lessons.some((L) => L.id === opts.lesson)) opts.lesson = "all";
    card.innerHTML = `<p class="goal">${say(words.goal)}</p>
      <div class="set"><label for="unit">Unit${vi("Bài học")}</label><select id="unit">${books.map((b) => `<optgroup label="${esc(b)}">${UNITS.filter((u) => u.book === b).map((u) => `<option value="${u.id}" ${u.id === opts.unit ? "selected" : ""}>${esc(b.replace(/^Family and Friends /, "Book "))} · ${esc(u.title)}</option>`).join("")}</optgroup>`).join("")}</select></div>
      <div class="set"><label for="lesson">Lessons${vi("Phần ôn")}</label><select id="lesson"><option value="all">All lessons</option>${lessons.map((L) => `<option value="${esc(L.id)}" ${L.id === opts.lesson ? "selected" : ""}>${esc(L.label)}</option>`).join("")}</select></div>
      ${ORDER.filter((k) => k !== "who" || +opts.players === 1).map(group).join("")}
      ${note ? `<p class="note" role="alert">${note}</p>` : ""}
      <div class="row">${home}${button("sound", sound.on ? "Sound on" : "Sound off", sound.on ? "Có tiếng" : "Tắt tiếng", "", `aria-pressed="${sound.on}"`)}${button("start", ...words.start, "go", `id="start" ${unitData ? "" : "disabled"}`)}</div>`;
    fit(); hooks.aim(fresh);
  }
  async function pickUnit() {
    const id = opts.unit, here = () => opts.unit === id && !game; unitData = null; menu();
    try { const d = await loadUnit(id); if (!here()) return; await checkPictures(d, id); if (!here()) return; unitData = d; menu(); }
    catch { if (here()) menu(`The questions did not load. Please check the internet and choose the unit again.${vi("Chưa tải được câu hỏi. Hãy chọn lại bài.")}`); }
  }
  function ending() {
    fin = false; card.classList.remove("wait"); const s = game.state, { head, more = "" } = hooks.ending(s, game.winners());
    card.innerHTML = `<div class="ask" style="margin-top:0"><p class="prompt">${say(head)}</p>${more}
      ${s.missed.length ? `<p class="note">Look at these again:${vi("Cùng xem lại nhé:")}</p><ul class="list">${s.missed.map((q) => `<li>${sentence(q, true)}${/_{2,}/.test(q.prompt) && !/\?\s*_+\s*$/.test(q.prompt) ? "" : ` <b>${esc(q.answer)}</b>`}</li>`).join("")}</ul>` : `<p class="note">${s.solo ? "You got every question in the end. Well done!" : "Every question had a right answer. Well done, class!"}${vi(s.solo ? "Không còn câu nào sai. Giỏi lắm!" : "Câu nào cũng có đội trả lời đúng. Cả lớp giỏi lắm!")}</p>`}</div>
      <div class="foot"><div class="row">${button("menu", "Change the game", "Đổi trò")}${button("again", ...words.again, "go")}</div></div>`;
    card.style.setProperty("--k", 1); card.scrollTop = 0; hooks.over?.();
  }

  /* ---------- playing ---------- */
  function start() {
    const questions = usable(opts.lesson);
    if (!questions.length) return menu(`This lesson has no questions for the game. Please choose another.${vi("Phần này chưa có câu hỏi. Hãy chọn phần khác.")}`);
    saved.opts = { ...opts }; save();
    hooks.build(true); played = true; if ($("gauge")) $("gauge").innerHTML = ""; auto = 0; coming.forEach((c) => { c.length = 0; });
    game = ui.game = hooks.create({ deck: createDeck(questions), on: heard });
    document.body.classList.remove("menu"); chips();
    const own = hooks.intro?.() ?? {}, solo = +opts.players === 1, P = cfg.powers?.list(solo) ?? [];
    card.innerHTML = `<div class="ask"><p class="prompt">${say(own.head ?? ["Ready?", "Sẵn sàng chưa?"])}</p>${own.body ?? ""}<p class="note">${own.how ? say(own.how) : solo ? `Tap an answer, or press A, B, C or D.${vi("Chạm vào đáp án, hoặc nhấn A, B, C, D.")}` : `Everyone answers every question. Hold up A, B, C or D.${vi("Tất cả các đội cùng trả lời. Giơ A, B, C hoặc D.")}`}</p>
      ${P.length ? `<p class="note">Power-ups come by luck. Tap them any time.${vi("Vật phẩm đến ngẫu nhiên. Chạm vào lúc nào cũng được.")}</p><ul class="powers">${P.map((k) => `<li><img src="${icon(k)}" alt=""><span><b>${POW[k].en}.</b> ${POW[k].say}${vi(POW[k].viet)}</span></li>`).join("")}</ul>` : ""}</div><div class="foot">${button("skip", "Start now", "Vào luôn", "go")}</div>`;
    fit(); intro = 0; hooks.aim(true);
    const film = still() ? null : hooks.opening?.(); if (!film) { game.next(); return; }
    intro = film.seconds; script = film.script ?? [];
  }
  function runIntro(dt) {
    const was = intro; intro -= dt;
    for (const [at, job] of script) if (was > at && intro <= at) job();
    if (intro <= 0) { intro = 0; rig.release(); rig.speed.rate = 2.6; game.next(); }
  }
  /* every rule event comes through here: first the game's scene, then the words */
  function heard(e) {
    const s = e.state; if (e.type === "item") coming[e.team].push(e);
    if (e.type === "reveal") { if (!cfg.ownVoice) speak(s.q.answer); auto = 0; } if (e.type === "question") { lastTick = 0; auto = 0; }
    hooks.heard?.(e);
    if (e.type === "hold" && e.late) shout("Time’s up! Answers up!", "Hết giờ! Giơ đáp án!");
    chips(e);
    if (e.type === "over" && hooks.waiting?.()) { fin = true; card.classList.add("wait"); }                       // first the scene, then the words
    else if (e.type === "over") ending(); else draw();
    hooks.aim();
    const main = card.querySelector(".foot .go");
    if (main && !clocked.includes(s.phase) && card.querySelectorAll(".foot .go").length === 1 && document.activeElement !== main) main.focus({ preventScroll: true });
  }
  function act(what) {
    const s = game?.state, [cmd, n] = what.split("-");
    if (cmd === "sound") { sound.set(!sound.on); if (!sound.on) window.speechSynthesis?.cancel(); if (game && s.phase !== "over") draw(); else if (!game) menu(); return; }
    if (cmd === "menu") return menu();
    if (cmd === "start" || cmd === "again") return unitData && start();
    if (!game) return;
    if (cmd === "skip") { if (intro > 0) intro = 1e-6; return; }
    if (hooks.act?.(cmd, n === undefined ? undefined : +n)) return;
    if (cmd === "next") { auto = 0; game.next(); }
    if (cmd === "hold") game.hold();
    if (cmd === "reveal") game.reveal();
    if (cmd === "mark") game.mark(+n);
    if (cmd === "pause") game.pause();
  }
  /* redrawing must not lose the keyboard's place */
  function keepFocus(run) {
    const was = document.activeElement?.dataset || {}, k = was.do ? `[data-do="${was.do}"]` : was.set ? `[data-set="${was.set}"][data-val="${was.val}"]` : "";
    run(); if (k && document.activeElement === document.body) card.querySelector(k)?.focus({ preventScroll: true });
  }
  card.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || b.disabled) return;
    keepFocus(() => {
      if (b.dataset.do) act(b.dataset.do);
      else if (b.dataset.opt) game.answer(game.state.q.options[b.dataset.opt]);
      else if (b.dataset.set) { opts[b.dataset.set] = PICKS[b.dataset.set][2].find(([v]) => String(v) === b.dataset.val)[0]; menu(); }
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
    else if (/^[1-4]$/.test(k) && game && !game.state.solo) press(`.team[data-do$="-${k - 1}"]`);
    else if (game?.use && (game.state.solo ? k === "s" : /^[qwer]$/.test(k))) game.use(game.state.solo ? 0 : "qwer".indexOf(k));
    else if (k === "p") press('[data-do="pause"]');
  });
  $("teams").addEventListener("click", (e) => { const b = e.target.closest("[data-use]"); if (b && !b.disabled) game?.use(+b.dataset.use); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) game?.pause(true); });
  let sizing = 0;
  addEventListener("resize", () => { cancelAnimationFrame(sizing); sizing = requestAnimationFrame(() => { if (game?.state.phase !== "over") fit(); hooks.aim(true); }); });

  /* several teams in the same moment make one shout */
  const groups = {};
  function together(what, i, job) { const g = (groups[what] ??= []); g.push(i); if (g.length === 1) queueMicrotask(() => { job([...g]); g.length = 0; }); }

  const ui = {
    opts, stage, rig, sound, card, saved, hidden, coming, game: null, name, free, shout, speak, chips, arrive, together, draw, fit, bar, act, teamRow,
    get detail() { return detail; }, get intro() { return intro; }, set auto(v) { auto = v; }, get auto() { return auto; }, get finishing() { return fin; },
    hush(kind) { return groups[kind]?.length > 0; },
    get questions() { return usable(); }, real: (q) => realPicture(link(opts.unit, q.image)),
    skipIntro() { if (intro > 0) intro = 1e-6; },
    /* remember the best result for this unit and choice; says the old one and whether this is better */
    best(k, me, better) { const id = `${opts.unit}.${k}`, old = saved.best?.[id], won = !old || better(me, old); if (won) { saved.best = { ...saved.best, [id]: me }; save(); } return { old, won }; },
    /* call this first in the game's own tick; `real` is real seconds, even in slow motion */
    tick(real) {
      if (intro > 0) runIntro(real);
      if (auto > 0 && (auto -= real) <= 0 && game?.state.phase === "reveal") game.next();
      if (shoutTimer > 0 && (shoutTimer -= real) <= 0) $("shout").classList.remove("on");
      if (!game) return;
      game.tick(real); bar(); const s = game.state;
      if (fin && !hooks.waiting()) { ending(); hooks.aim(); }
      if (s.phase === "question" && !s.paused && s.speed !== "off" && !s.frozen && s.left < 5) { const n = Math.ceil(s.left); if (n !== lastTick) { if (n === 5) hooks.late?.(); lastTick = n; sound.tick(); } }
    },
    failed() { stage.dispose(); card.innerHTML = `<p class="prompt">The game did not load. ${vi("Chưa tải được trò chơi. Kiểm tra mạng rồi thử lại nhé.")}</p><div class="foot">${button("reload", "Try again", "Thử lại", "go")}</div>`; card.onclick = () => location.reload(); throw new Error("the pictures did not load"); },
    /* show the start screen; everything a test needs is in window.__game */
    async open(more = {}) {
      await pickUnit();
      window.__game = { ui, stage, hidden, rig, opts, act, draw, aim: hooks.aim, real: ui.real, skipIntro: ui.skipIntro, get questions() { return usable(); }, get game() { return game; } };
      Object.defineProperties(window.__game, Object.getOwnPropertyDescriptors(more));
    },
  };
  return ui;
}
