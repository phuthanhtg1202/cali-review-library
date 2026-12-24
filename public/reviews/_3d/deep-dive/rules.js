/* Deep Dive: the rules only. No 3D and no page in here, so they can be tested alone.
   phase: ready -> (choose) -> question -> (hold) -> reveal -> ... -> over
   Treasure counts only when it is home on the boat. Air is the clock: it runs while the question is open, faster when deeper,
   and a wrong answer spills a lot of it. Beside the boat there is always a new breath: only divers who go down are in danger. No air: the sea monster swallows the diver, and that diver is out. */
import { createLuck } from "../lib/luck.js";
export const SPEEDS = { slow: 1.6, normal: 1, fast: 0.7 };
export const TUNE = {
  base: 6, perWord: 0.55, min: 9, max: 40,      // seconds: time to start, per word, shortest, longest
  floor: 8,                                     // the deepest clam; the treasure at depth 6 is worth 6
  use: 0.075, deeper: 0.011,                    // air for one full question at the surface, and more for every step down
  calm: 0.6,                                    // with the clock off every question uses this part of it
  miss: 0.2,                                    // the clam snaps: this much air is gone
  tank: 0.35, lamp: 0.3,                        // air in the spare tank; air left after the lamp has scared the monster away
  chooseEvery: 2,                               // teams: home or deeper? after every second question, and always when someone could be swallowed next
};
export const LENGTHS = { short: 10, normal: 15, long: 20 };
export const STARS = [1, 2.2, 3.4];           // alone: treasure for one, two, three stars, for every question asked
/* Power-ups come by luck (../lib/luck.js): other clams for every team, new ones in every game and after every trip home, and surprises
   while you dive. You carry one at a time.
   They can be tapped at ANY time. What cannot help in this moment is `armed`: it starts with the next question. Nothing is wasted.
   tank: more air now; if you forget it, it opens by itself when the air is gone
   fins: the next right answer goes two deeper and takes both treasures; they stay on until then
   lamp: works by itself, scares the monster once    clue: up to two wrong answers go away (alone only) */
export const ITEMS = { solo: ["clue", "tank", "fins", "lamp"], teams: ["fins", "tank", "lamp"] };
export const useAt = (depth) => TUNE.use + TUNE.deeper * depth;

export function secondsFor(q, speed = "normal") {
  const words = [q.passage, q.prompt, ...q.options].join(" ").split(/\s+/).filter(Boolean).length;
  return Math.min(TUNE.max, Math.max(TUNE.min, TUNE.base + words * TUNE.perWord)) * (SPEEDS[speed] || 1);
}

export function createDive({ deck, players = 1, length = "normal", speed = "normal", on = () => {} }) {
  const solo = players === 1, rounds = LENGTHS[length] ?? LENGTHS.normal, floor = TUNE.floor;
  const s = {
    phase: "ready", solo, floor, length, speed, paused: false, round: 0, maxShown: rounds, q: null, picked: null, left: 0, total: 0, gone: [], missed: [], end: null, outs: 0,
    teams: Array.from({ length: players }, () => ({ depth: 0, air: 1, bag: [], bank: 0, dives: 0, right: 0, out: 0, result: null, home: false, item: null, taken: [], boost: false, armed: null, spent: false, keep: null })),
  };
  const luck = createLuck(s, { last: floor, kinds: ITEMS[solo ? "solo" : "teams"], at: (t) => t.depth });
  const say = (type, more = {}) => on({ type, state: s, ...more });
  const alive = () => s.teams.filter((t) => !t.out), carried = (t) => t.bag.reduce((a, b) => a + b, 0);
  const cost = (t) => useAt(t.depth) + TUNE.miss;                                    // the most one question can take
  const risky = (t) => !t.out && t.air <= cost(t) + 1e-9;                            // a wrong answer could be the end
  const canGoHome = (t) => !t.out && t.depth > 0;

  function finish(end) { s.phase = "over"; s.end = end; say("over"); }
  /* the last question's results become final when the class moves on, so a wrong tap can still be undone */
  function settle() {
    if (!s.q) return;
    s.missed = s.missed.filter((q) => q.id !== s.q.id);
    if (!s.teams.some((t) => t.result)) { deck.missed(s.q); s.missed.push(s.q); }
    s.teams.forEach((t, i) => { if (t.result) t.right++; else if (!solo && !t.out) snap(i); });
    s.q = null;
  }
  /* wrong: the clam shuts on the diver, and air bubbles away */
  function snap(i, late = false) {
    const t = s.teams[i]; t.air = Math.max(0, t.air - TUNE.miss); const spare = opens(t);
    say("snap", { team: i, late, to: Math.min(floor, t.depth + 1), last: t.air <= 0 && t.item !== "lamp" }); if (spare) say("use", { team: i, item: "tank", auto: true }); else breathe(i, true);
  }
  /* the spare tank opens by itself in the last moment */
  function opens(t) { if (t.air > 0 || t.item !== "tank") return false; t.item = null; t.air = TUNE.tank; return true; }
  /* no air left: the lamp helps once, then the monster comes */
  function breathe(i, snapped = false) {
    const t = s.teams[i]; if (t.air > 0 || t.out) return;
    if (opens(t)) { say("use", { team: i, item: "tank", auto: true }); return; }
    if (t.item === "lamp") { t.item = null; t.air = TUNE.lamp; say("saved", { team: i, snapped }); return; }
    t.air = 0; t.out = s.outs + 1; t.lost = carried(t); t.bag = []; t.item = t.armed = null; t.boost = false; say("eaten", { team: i, snapped });
  }
  function count() {
    const left = alive().length; s.outs = Math.max(0, ...s.teams.map((t) => t.out));
    if (left > (solo ? 0 : 1) || s.phase === "over") return false;
    if (s.q && !s.teams.some((t) => t.result) && !s.missed.some((q) => q.id === s.q.id)) s.missed.push(s.q);
    if (left && !solo) s.teams.forEach((t, i) => !t.out && surface(i));
    finish(left ? "last" : "eaten"); return true;
  }
  /* up to the boat: the bag is emptied into the chest, the tank is filled, the power-ups below grow back */
  function surface(i) {
    const t = s.teams[i], got = carried(t), from = t.depth, items = t.bag;
    t.bank += got; t.bag = []; t.depth = 0; t.air = 1; t.home = false; t.taken = []; if (from) { t.dives++; luck.again(i); }
    say("home", { team: i, got, items, from });
  }
  function collect(i, from) {
    const t = s.teams[i];
    for (let n = from + 1; n <= t.depth; n++) {
      const item = s.items[i][n]; if (!item || t.taken.includes(n) || t.item) continue;
      t.taken.push(n); t.item = item; say("item", { team: i, item, ledge: n });
    }
  }
  function dive(i) {
    const t = s.teams[i], from = t.depth, got = [];
    for (let n = 0; n < (t.boost ? 2 : 1); n++) { if (n && t.depth >= floor) break; t.depth = Math.min(floor, t.depth + 1); got.push(t.depth); t.bag.push(t.depth); }
    t.spent = t.boost && got.length > 1;
    say("dive", { team: i, from, got }); collect(i, from);
  }
  function next() {
    if (!["ready", "reveal"].includes(s.phase)) return;
    if (s.phase === "reveal") { settle(); if (count()) return; }
    if (s.round >= rounds) { s.teams.forEach((t, i) => !t.out && surface(i)); return finish("sunset"); }
    s.teams.forEach((t) => { t.home = false; });
    if (!solo && s.round && s.teams.some(canGoHome) && (s.round % TUNE.chooseEvery === 0 || s.teams.some((t) => risky(t) && canGoHome(t)))) { s.phase = "choose"; say("choose"); return; }
    ask();
  }
  function ask() {
    s.teams.forEach((t, i) => { if (t.home) surface(i); if (!t.depth && !t.out) t.air = 1; t.result = null; t.boost &&= !t.spent; t.spent = false; t.keep = null; });
    s.round++; s.picked = null; s.gone = []; s.q = deck.draw(); s.total = s.left = secondsFor(s.q, speed); s.paused = false; s.phase = "question"; const now = wake(), drop = s.round > 1 && luck.surprise(); say("question"); now.forEach((u) => say("use", u)); if (drop) say("drop", drop);
  }
  const hide = () => { s.gone = s.q.options.filter((o) => o !== s.q.answer).sort(() => Math.random() - 0.5).slice(0, Math.min(2, s.q.options.length - 2)); };
  const canHide = () => !s.gone.length && s.q.options.length > 2;
  /* a new question: what was tapped too early for the last one starts now */
  function wake() {
    const now = [];
    s.teams.forEach((t, team) => {
      const item = t.armed; if (!item || t.out || (item === "fins" ? t.boost : !canHide())) return;
      t.armed = null; if (item === "fins") t.boost = true; else hide(); now.push({ team, item, armed: true });
    });
    return now;
  }
  function reveal() {
    if (s.phase !== "question" && s.phase !== "hold") return;
    s.phase = "reveal"; s.paused = false;
    if (speed === "off") { s.teams.forEach((t, i) => { if (!t.out) { t.air = Math.max(0, t.air - useAt(t.depth) * TUNE.calm); breathe(i); } }); if (count()) return; }
    s.teams.forEach((t) => { t.keep = { depth: t.depth, bag: [...t.bag], item: t.item, armed: t.armed, taken: [...t.taken] }; });   // so a wrong tap can be undone
    say("reveal");
  }
  /* does it help in this moment? */
  const works = (t) => (t.item === "fins" ? !t.boost && ["question", "hold", "choose"].includes(s.phase) : s.phase === "question" && canHide());
  return {
    state: s, next, carried, risky, canGoHome, cost,
    /* deeper or home? Alone: after an answer. Teams: in the choose phase; a tap changes it back */
    home(i, yes = !s.teams[i]?.home) {
      const t = s.teams[i]; if (!t || !canGoHome(t)) return;
      if (solo && s.phase === "reveal") { if (s.round >= rounds) return next(); t.home = true; settle(); ask(); }
      else if (s.phase === "choose") { t.home = !!yes; say("pick", { team: i }); }
    },
    go() { if (s.phase === "choose") ask(); },
    answer(option) {
      if (!solo || s.phase !== "question" || s.paused || s.gone.includes(option)) return;
      const t = s.teams[0]; s.picked = option; t.result = option === s.q.answer; reveal();
      if (s.phase === "over") return;
      if (t.result) dive(0); else { snap(0); count(); }
    },
    hold() { if (!solo && s.phase === "question") { s.phase = "hold"; s.paused = false; say("hold"); } },
    reveal() { if (!solo) reveal(); },
    /* tap a team: right; tap again: undo */
    mark(i, right = !s.teams[i]?.result) {
      const t = s.teams[i]; if (solo || !t || t.out || s.phase !== "reveal" || !!t.result === !!right) return;
      t.result = !!right;
      if (right) dive(i); else { const from = t.depth; Object.assign(t, { depth: t.keep.depth, bag: [...t.keep.bag], item: t.keep.item, armed: t.keep.armed, spent: false, taken: [...t.keep.taken] }); say("undo", { team: i, from }); }
    },
    /* can team i use what it carries? Always, but the lamp works by itself, a tank needs room, and only one thing can wait for the next question */
    ready(i) { const t = s.teams[i], item = t?.item; return !!item && item !== "lamp" && !t.out && s.phase !== "over" && (item === "tank" ? t.air < 0.98 : !t.armed || works(t)); },
    use(i) {
      const t = s.teams[i], item = t?.item; if (!this.ready(i)) return;
      const now = item === "tank" || works(t); t.item = null;
      if (s.phase === "reveal" && t.keep?.item) Object.assign(t.keep, { item: null, armed: now ? t.keep.armed : item });
      if (!now) t.armed = item; else if (item === "tank") t.air = Math.min(1, t.air + TUNE.tank); else if (item === "fins") t.boost = true; else hide();
      say("use", { team: i, item, later: !now });
    },
    pause(yes = !s.paused) { if (s.phase === "question" && speed !== "off") { s.paused = !!yes; say("pause"); } },
    tick(dt) {
      if (s.phase !== "question" || s.paused || speed === "off") return;
      const part = Math.min(dt, s.left) / s.total; s.left = Math.max(0, s.left - dt);
      s.teams.forEach((t, i) => { if (!t.out) { t.air = Math.max(0, t.air - useAt(t.depth) * part); breathe(i); } });
      if (count()) return;
      if (s.left === 0) { if (solo) { s.teams[0].result = false; reveal(); snap(0, true); count(); } else { s.phase = "hold"; say("hold", { late: true }); } }
    },
    stars() { return STARS.filter((k) => s.teams[0].bank >= k * rounds).length; },
    /* best first: who is home safe, by treasure; then who lasted longest */
    ranking() { return s.teams.map((t, i) => ({ team: i, ...t })).sort((a, b) => !!a.out - !!b.out || b.out - a.out || b.bank - a.bank || b.right - a.right); },
    winners() { const r = this.ranking(); return r.filter((t) => t.out === r[0].out && t.bank === r[0].bank).map((t) => t.team); },
  };
}
