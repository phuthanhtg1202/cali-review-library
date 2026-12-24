/* Lava Climb: the rules only. No 3D and no page in here, so they can be tested alone.
   phase: ready -> (leap) -> question -> (hold) -> reveal -> ... -> over
   Alone: the player answers. Teams: everyone holds up a letter (hold), the answer shows (reveal), the teacher marks. */
export const SPEEDS = { slow: 1.6, normal: 1, fast: 0.7 };
export const TUNE = {
  base: 6, perWord: 0.55, min: 9, max: 40,      // seconds: time to start, per word, shortest, longest
  lavaStart: -1.8, riseFirst: 1.4, riseLast: 2.1, // steps the lava climbs over one full question, at the bottom and near the top
  calmRise: 0.5,                               // the same with the clock off: once per question
  fall: 1,                                     // a wrong answer breaks the rock: down this many
  leapEvery: 3, leap: 3, slip: 3,               // every third question is a big leap: up 3, or down 3
  behind: 3, hearts: 3, clear: 2,               // this far behind climbs 2; lives; where a burn throws you, above the lava
  itemFirst: 2, itemEvery: 3, rocket: 2,        // a power-up on ledges 2, 5, 8 ...; how many more steps a rocket gives
};
/* Power-ups wait on the same ledges for every team, so it is fair. You carry one at a time; what you cannot take stays there.
   ice: the lava stops for this question    shield: works by itself, saves you once from a broken rock or the lava
   rocket: right goes up 2 more             clue: up to two wrong answers go away (alone only)     heart: one life back, at once */
export const ITEMS = { solo: ["ice", "clue", "shield", "rocket", "heart"], teams: ["ice", "rocket", "shield", "heart"] };
export const itemAt = (ledge, solo) => (ledge >= TUNE.itemFirst && (ledge - TUNE.itemFirst) % TUNE.itemEvery === 0 ? (solo ? ITEMS.solo : ITEMS.teams)[((ledge - TUNE.itemFirst) / TUNE.itemEvery) % (solo ? 5 : 4)] : null);

export function secondsFor(q, speed = "normal") {
  const words = [q.passage, q.prompt, ...q.options].join(" ").split(/\s+/).filter(Boolean).length;
  return Math.min(TUNE.max, Math.max(TUNE.min, TUNE.base + words * TUNE.perWord)) * (SPEEDS[speed] || 1);
}

export function createClimb({ deck, players = 1, height = 12, speed = "normal", on = () => {} }) {
  const solo = players === 1;
  const s = {
    phase: "ready", solo, height, speed, paused: false, round: 0, maxRounds: height * 2, q: null, picked: null, left: 0, total: 0,
    lava: TUNE.lavaStart, isLeap: false, frozen: false, gone: [], missed: [], end: null,
    teams: Array.from({ length: players }, () => ({ steps: 0, base: 0, hearts: TUNE.hearts, right: 0, leap: false, result: null, worth: 1, item: null, taken: [], boost: false, keep: null })),
  };
  const say = (type, more = {}) => on({ type, state: s, ...more });
  const lead = () => Math.max(...s.teams.map((t) => t.steps));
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
      else if (!solo) fall(i);
      t.base = t.steps;
    });
  }
  /* wrong: the rock always breaks. On the lowest ledge, or after choosing the safe step, a new one slides in just in time */
  function fall(i, late = false) {
    const t = s.teams[i], from = t.steps;
    if (t.item === "shield") { t.item = null; say("saved", { team: i, late }); return; }
    t.steps = Math.max(0, from - (t.leap ? TUNE.slip : s.isLeap ? 0 : TUNE.fall));   // who chose the safe step keeps the height
    say("fall", { team: i, from, moved: from - t.steps, late });
  }
  /* pick up what waits on the ledges just passed or reached */
  function collect(i, from) {
    const t = s.teams[i];
    for (let n = from + 1; n <= t.steps && n < height; n++) {
      const item = itemAt(n, solo);
      if (!item || t.taken.includes(n) || (item === "heart" ? t.hearts >= TUNE.hearts : t.item)) continue;
      t.taken.push(n); if (item === "heart") t.hearts++; else t.item = item;
      say("item", { team: i, item, ledge: n });
    }
  }
  function next() {
    if (!["ready", "reveal"].includes(s.phase)) return;
    if (s.phase === "reveal") settle();
    if (lead() >= height) return finish("top");
    if (s.round >= s.maxRounds) return finish("rounds");
    s.round++;
    const top = lead();
    s.teams.forEach((t) => { t.result = null; t.leap = t.boost = false; t.base = t.steps; t.worth = top - t.steps >= TUNE.behind ? 2 : 1; });
    s.q = null; s.picked = null; s.frozen = false; s.gone = [];
    s.isLeap = s.round % TUNE.leapEvery === 0;
    if (s.isLeap) { s.phase = "leap"; say("leap"); } else ask();
  }
  function ask() {
    s.q = deck.draw(); s.total = s.left = secondsFor(s.q, speed); s.paused = false; s.phase = "question";
    say("question");
  }
  const gain = (t) => Math.min(height - t.base, (t.leap ? TUNE.leap : t.worth) + (t.boost ? TUNE.rocket : 0));
  function reveal() {
    if (s.phase !== "question" && s.phase !== "hold") return;
    s.phase = "reveal"; s.paused = false;
    if (speed === "off" && !s.frozen) s.lava += TUNE.calmRise;
    s.teams.forEach((t) => { t.keep = { item: t.item, hearts: t.hearts, taken: [...t.taken] }; });   // so a wrong tap can be undone
    say("reveal");
    if (speed === "off") burn();
  }
  function burn() {
    for (let i = 0; i < s.teams.length; i++) {
      const t = s.teams[i];
      if (s.lava < t.steps - 0.1) continue;
      const from = t.steps, saved = t.item === "shield";
      if (saved) t.item = null; else t.hearts = Math.max(0, t.hearts - 1);
      t.steps = t.base = Math.min(height - 1, Math.floor(s.lava) + TUNE.clear);
      say("burn", { team: i, saved });
      if (t.hearts || !solo) collect(i, from);
      if (solo && t.hearts === 0) { if (!t.result && s.q && !s.missed.some((q) => q.id === s.q.id)) s.missed.push(s.q); finish("lava"); return; }
    }
  }
  return {
    state: s, next,
    setLeap(i, yes) { if (s.phase === "leap" && s.teams[i]) { s.teams[i].leap = !!yes; say("choose", { team: i }); if (solo) ask(); } },
    go() { if (s.phase === "leap" && !solo) ask(); },
    answer(option) {
      if (!solo || s.phase !== "question" || s.paused || s.gone.includes(option)) return;
      const t = s.teams[0];
      s.picked = option; t.result = option === s.q.answer;
      reveal();
      if (s.phase === "over") return;
      if (t.result) { t.steps = t.base + gain(t); say("climb", { team: 0 }); collect(0, t.base); } else fall(0);
    },
    hold() { if (!solo && s.phase === "question") { s.phase = "hold"; s.paused = false; say("hold"); } },
    reveal() { if (!solo) reveal(); },
    /* tap a team: right; tap again: undo */
    mark(i, right = !s.teams[i]?.result) {
      const t = s.teams[i];
      if (solo || !t || s.phase !== "reveal" || !!t.result === !!right) return;
      t.result = !!right; t.steps = t.base + (right ? gain(t) : 0);
      if (!right) { t.item = t.keep.item; t.hearts = t.keep.hearts; t.taken = [...t.keep.taken]; }
      say("climb", { team: i, undo: !right });
      if (right) collect(i, t.base);
    },
    /* can team i use what it carries now? The shield works by itself */
    ready(i) {
      const item = s.teams[i]?.item, asking = s.phase === "question" && !s.paused;
      return item === "ice" ? asking && !s.frozen : item === "clue" ? asking && !s.gone.length && s.q.options.length > 2 : item === "rocket" ? asking || s.phase === "hold" : false;
    },
    use(i) {
      const t = s.teams[i], item = t?.item;
      if (!this.ready(i)) return;
      t.item = null;
      if (item === "ice") s.frozen = true;
      if (item === "rocket") t.boost = true;
      if (item === "clue") s.gone = s.q.options.filter((o) => o !== s.q.answer).sort(() => Math.random() - 0.5).slice(0, Math.min(2, s.q.options.length - 2));
      say("use", { team: i, item });
    },
    pause(yes = !s.paused) { if (s.phase === "question" && speed !== "off") { s.paused = !!yes; say("pause"); } },
    tick(dt) {
      if (s.phase !== "question" || s.paused || speed === "off") return;
      const before = s.left; s.left = Math.max(0, s.left - dt);
      if (!s.frozen) { s.lava += (rise() * Math.min(dt, before)) / s.total; burn(); }
      if (s.phase === "question" && s.left === 0) {
        if (solo) { s.teams[0].result = false; reveal(); if (s.phase !== "over") fall(0, true); } else { s.phase = "hold"; say("hold", { late: true }); }
      }
    },
    /* best first: higher, then more lives */
    ranking() { return s.teams.map((t, i) => ({ team: i, ...t })).sort((a, b) => b.steps - a.steps || b.hearts - a.hearts); },
    winners() { const r = this.ranking(); return r.filter((t) => t.steps === r[0].steps && t.hearts === r[0].hearts).map((t) => t.team); },
  };
}
