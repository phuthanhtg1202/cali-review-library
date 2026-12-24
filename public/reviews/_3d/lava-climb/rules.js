/* Lava Climb: the rules only. No 3D and no page in here, so they can be tested alone.
   phase: ready -> (leap) -> question -> (hold) -> reveal -> ... -> over
   Alone: the player answers. Teams: everyone holds up a letter (hold), the answer shows (reveal), the teacher marks. */
import { createLuck } from "../lib/luck.js";
export const SPEEDS = { slow: 1.6, normal: 1, fast: 0.7 };
export const TUNE = {
  base: 6, perWord: 0.55, min: 9, max: 40,      // seconds: time to start, per word, shortest, longest
  lavaStart: -3, riseFirst: 1.4, riseLast: 2.1, // steps the lava climbs over one full question, at the bottom and near the top
  calmRise: 0.5,                               // the same with the clock off: once per question
  fall: 1,                                     // a wrong answer breaks the rock: down this many
  leapEvery: 3, leap: 3, slip: 3,               // every third question is a big leap: up 3, or down 3
  behind: 3, touch: 0.1, clear: 2,              // this far behind climbs 2; the lava catches you this close under your feet; where the shield throws you, above the lava
  itemFirst: 2, rocket: 2,                      // no power-up below this ledge; how many more steps a rocket gives
};
/* One touch of the lava and you are out: no lives. Alone the game is over; with teams the others go on, and the last one left wins. */
/* Power-ups come by luck (../lib/luck.js): other ledges for every team, new ones in every game, and surprises while you climb.
   You carry one at a time; what you cannot take stays there.
   They can be tapped at ANY time. What cannot help in this moment is `armed`: it starts with the next question. Nothing is wasted.
   ice: the lava stops for a question; if you forget it, it freezes by itself when the lava touches you
   shield: works by itself, saves you once from a broken rock or the lava
   rocket: the next right answer goes up 2 more; it stays on until then
   clue: up to two wrong answers go away (alone only) */
export const ITEMS = { solo: ["ice", "clue", "shield", "rocket"], teams: ["ice", "rocket", "shield"] };

export function secondsFor(q, speed = "normal") {
  const words = [q.passage, q.prompt, ...q.options].join(" ").split(/\s+/).filter(Boolean).length;
  return Math.min(TUNE.max, Math.max(TUNE.min, TUNE.base + words * TUNE.perWord)) * (SPEEDS[speed] || 1);
}

export function createClimb({ deck, players = 1, height = 12, speed = "normal", on = () => {} }) {
  const solo = players === 1;
  const s = {
    phase: "ready", solo, height, speed, paused: false, round: 0, maxRounds: height * 2, q: null, picked: null, left: 0, total: 0,
    lava: TUNE.lavaStart, isLeap: false, frozen: false, gone: [], missed: [], end: null, outs: 0,
    teams: Array.from({ length: players }, () => ({ steps: 0, base: 0, out: 0, right: 0, leap: false, result: null, worth: 1, item: null, taken: [], boost: false, armed: null, keep: null })),
  };
  const luck = createLuck(s, { first: TUNE.itemFirst, last: height - 1, kinds: ITEMS[solo ? "solo" : "teams"], at: (t) => t.steps });
  const say = (type, more = {}) => on({ type, state: s, ...more });
  const alive = () => s.teams.filter((t) => !t.out);
  const lead = () => Math.max(0, ...alive().map((t) => t.steps));
  const under = (t) => s.lava >= t.steps - TUNE.touch;
  const rise = () => TUNE.riseFirst + (TUNE.riseLast - TUNE.riseFirst) * Math.min(1, lead() / height);

  function finish(end) { s.phase = "over"; s.end = end; say("over"); }
  /* the last question's results become final when the class moves on, so a wrong tap can still be undone */
  function settle() {
    if (!s.q) return;
    const got = s.teams.some((t) => t.result);
    s.missed = s.missed.filter((q) => q.id !== s.q.id);
    if (!got) { deck.missed(s.q); s.missed.push(s.q); }
    s.teams.forEach((t, i) => {
      if (t.result) t.right++;
      else if (!solo && !t.out) fall(i);
      t.base = t.steps;
    });
  }
  /* wrong: the rock always breaks. On the lowest ledge, or after choosing the safe step, a new one slides in just in time */
  function fall(i, late = false) {
    const t = s.teams[i], from = t.steps;
    if (t.item === "shield") { t.item = null; say("saved", { team: i, late }); return; }
    t.steps = Math.max(0, from - (t.leap ? TUNE.slip : s.isLeap ? 0 : TUNE.fall));   // who chose the safe step keeps the height
    const into = under(t);
    say("fall", { team: i, from, moved: from - t.steps, late, into });
    if (into) caught(i, from);                                                       // nothing below but lava
  }
  function caught(i, from = null) { const t = s.teams[i]; t.out = s.outs + 1; t.item = t.armed = null; t.boost = false; say("caught", { team: i, from }); }
  /* after someone was caught: is it over? */
  function count() {
    const left = alive().length; s.outs = Math.max(0, ...s.teams.map((t) => t.out));
    if (left > (solo ? 0 : 1) || s.phase === "over") return false;
    if (!s.teams.some((t) => t.result) && s.q && !s.missed.some((q) => q.id === s.q.id)) s.missed.push(s.q);
    finish(left ? "last" : "lava"); return true;
  }
  /* pick up what waits on the ledges just passed or reached */
  function collect(i, from) {
    const t = s.teams[i];
    for (let n = from + 1; n <= t.steps && n < height; n++) {
      const item = s.items[i][n];
      if (!item || t.taken.includes(n) || t.item) continue;
      t.taken.push(n); t.item = item;
      say("item", { team: i, item, ledge: n });
    }
  }
  function next() {
    if (!["ready", "reveal"].includes(s.phase)) return;
    if (s.phase === "reveal") settle();
    if (lead() >= height) return finish("top");
    if (count()) return;
    burn(); if (s.phase === "over") return;                                         // with the clock off the lava rose with the answer
    if (s.round >= s.maxRounds) return finish("rounds");
    s.round++;
    const top = lead();
    s.teams.forEach((t) => { t.boost &&= !t.result; t.result = null; t.leap = false; t.base = t.steps; t.worth = top - t.steps >= TUNE.behind ? 2 : 1; });
    s.q = null; s.picked = null; s.frozen = false; s.gone = [];
    s.isLeap = s.round % TUNE.leapEvery === 0;
    if (s.isLeap) { s.phase = "leap"; say("leap"); } else ask();
  }
  function ask() {
    s.q = deck.draw(); s.total = s.left = secondsFor(s.q, speed); s.paused = false; s.phase = "question";
    const now = wake(), drop = s.round > 1 && luck.surprise(); say("question"); now.forEach((u) => say("use", u)); if (drop) say("drop", drop);
  }
  const hide = () => { s.gone = s.q.options.filter((o) => o !== s.q.answer).sort(() => Math.random() - 0.5).slice(0, Math.min(2, s.q.options.length - 2)); };
  const canHide = () => !s.gone.length && s.q.options.length > 2;
  /* a new question: what was tapped too early for the last one starts now */
  function wake() {
    const now = [];
    s.teams.forEach((t, team) => {
      const item = t.armed; if (!item || t.out || (item === "rocket" ? t.boost : item === "clue" ? !canHide() : s.frozen)) return;
      t.armed = null; if (item === "rocket") t.boost = true; if (item === "ice") s.frozen = true; if (item === "clue") hide(); now.push({ team, item, armed: true });
    });
    return now;
  }
  const gain = (t) => Math.min(height - t.base, (t.leap ? TUNE.leap : t.worth) + (t.boost ? TUNE.rocket : 0));
  function reveal() {
    if (s.phase !== "question" && s.phase !== "hold") return;
    s.phase = "reveal"; s.paused = false;
    if (speed === "off" && !s.frozen) s.lava += TUNE.calmRise;
    s.teams.forEach((t) => { t.keep = { item: t.item, armed: t.armed, taken: [...t.taken] }; });   // so a wrong tap can be undone
    say("reveal");
  }
  function burn() {
    let hit = false;
    s.teams.forEach((t, i) => {
      if (t.out || !under(t)) return;
      if (t.item === "ice" && !s.frozen) { t.item = null; s.frozen = true; s.lava = Math.min(s.lava, t.steps - TUNE.touch - 0.05); if (t.keep) t.keep.item = null; say("use", { team: i, item: "ice", auto: true }); return; }
      if (t.item !== "shield") { hit = true; caught(i); return; }
      const from = t.steps; t.item = null;
      t.steps = t.base = Math.min(height - 1, Math.floor(s.lava) + TUNE.clear);
      say("burn", { team: i }); collect(i, from);
    });
    if (hit) count();
  }
  /* does it help in this moment? */
  const works = (t) => (t.item === "rocket" ? !t.boost && ["question", "hold", "leap"].includes(s.phase) : t.item === "ice" ? !s.frozen && (s.phase === "question" || (s.phase === "hold" && speed === "off")) : s.phase === "question" && canHide());
  return {
    state: s, next,
    setLeap(i, yes) { if (s.phase === "leap" && s.teams[i] && !s.teams[i].out) { s.teams[i].leap = !!yes; say("choose", { team: i }); if (solo) ask(); } },
    go() { if (s.phase === "leap" && !solo) ask(); },
    answer(option) {
      if (!solo || s.phase !== "question" || s.paused || s.gone.includes(option)) return;
      const t = s.teams[0];
      s.picked = option; t.result = option === s.q.answer;
      reveal();
      if (s.phase === "over") return;
      if (t.result) { t.steps = t.base + gain(t); say("climb", { team: 0 }); collect(0, t.base); } else { fall(0); count(); }
      if (s.phase === "reveal" && t.steps < height) burn();
    },
    hold() { if (!solo && s.phase === "question") { s.phase = "hold"; s.paused = false; say("hold"); } },
    reveal() { if (!solo) reveal(); },
    /* tap a team: right; tap again: undo */
    mark(i, right = !s.teams[i]?.result) {
      const t = s.teams[i];
      if (solo || !t || t.out || s.phase !== "reveal" || !!t.result === !!right) return;
      t.result = !!right; t.steps = t.base + (right ? gain(t) : 0);
      if (!right) { t.item = t.keep.item; t.armed = t.keep.armed; t.taken = [...t.keep.taken]; }
      say("climb", { team: i, undo: !right });
      if (right) collect(i, t.base);
    },
    /* can team i use what it carries? Always, but the shield works by itself, and only one thing can wait for the next question */
    ready(i) { const t = s.teams[i]; return !!t?.item && t.item !== "shield" && !t.out && s.phase !== "over" && (!t.armed || works(t)); },
    use(i) {
      const t = s.teams[i], item = t?.item;
      if (!this.ready(i)) return;
      const now = works(t); t.item = null;
      if (s.phase === "reveal" && t.keep?.item) Object.assign(t.keep, { item: null, armed: item });
      if (!now) t.armed = item; else if (item === "ice") s.frozen = true; else if (item === "rocket") t.boost = true; else hide();
      say("use", { team: i, item, later: !now });
    },
    pause(yes = !s.paused) { if (s.phase === "question" && speed !== "off") { s.paused = !!yes; say("pause"); } },
    tick(dt) {
      if (s.phase !== "question" || s.paused || speed === "off") return;
      const before = s.left; s.left = Math.max(0, s.left - dt);
      if (!s.frozen) { s.lava += (rise() * Math.min(dt, before)) / s.total; burn(); }
      if (s.phase === "question" && s.left === 0) {
        if (solo) { s.teams[0].result = false; reveal(); if (s.phase !== "over") { fall(0, true); count(); } } else { s.phase = "hold"; say("hold", { late: true }); }
      }
    },
    /* best first: who is still climbing, by height; then who lasted longest */
    ranking() { return s.teams.map((t, i) => ({ team: i, ...t })).sort((a, b) => !!a.out - !!b.out || b.out - a.out || b.steps - a.steps); },
    winners() { const r = this.ranking(); return r.filter((t) => t.out === r[0].out && t.steps === r[0].steps).map((t) => t.team); },
  };
}
