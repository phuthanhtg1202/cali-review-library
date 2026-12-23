/* Lava Climb: the rules only. No 3D and no page in here, so they can be tested alone.
   phase: ready -> (leap) -> question -> (hold) -> reveal -> ... -> over
   Alone: the player answers. Teams: everyone holds up a letter (hold), the answer shows (reveal), the teacher marks. */
export const SPEEDS = { slow: 1.6, normal: 1, fast: 0.7 };
export const TUNE = {
  base: 6, perWord: 0.55, min: 9, max: 40,      // seconds: time to start, per word, shortest, longest
  lavaStart: -1.8, riseFirst: 0.75, riseLast: 1.25, // steps the lava climbs over one full question, at the bottom and near the top
  calmRise: 0.5,                               // the same with the clock off: once per question
  leapEvery: 3, leap: 3, slip: 2,               // every third question is a big leap: up 3, or slip 2
  behind: 3, hearts: 3, clear: 2,               // this far behind climbs 2; lives; where the bubble puts you above the lava
};

export function secondsFor(q, speed = "normal") {
  const words = [q.passage, q.prompt, ...q.options].join(" ").split(/\s+/).filter(Boolean).length;
  return Math.min(TUNE.max, Math.max(TUNE.min, TUNE.base + words * TUNE.perWord)) * (SPEEDS[speed] || 1);
}

export function createClimb({ deck, players = 1, height = 12, speed = "normal", on = () => {} }) {
  const solo = players === 1;
  const s = {
    phase: "ready", solo, height, speed, paused: false, round: 0, maxRounds: height * 2, q: null, picked: null, left: 0, total: 0,
    lava: TUNE.lavaStart, from: TUNE.lavaStart, isLeap: false, missed: [], end: null,
    teams: Array.from({ length: players }, () => ({ steps: 0, base: 0, hearts: TUNE.hearts, right: 0, leap: false, result: null, worth: 1 })),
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
      else if (!solo && t.leap) slip(i);
      else if (!solo) say("miss", { team: i });
      t.base = t.steps;
    });
  }
  function slip(i) {
    const t = s.teams[i], to = Math.max(0, t.steps - TUNE.slip), moved = to !== t.steps;
    t.steps = to;
    say("slip", { team: i, moved });
  }
  function next() {
    if (!["ready", "reveal"].includes(s.phase)) return;
    if (s.phase === "reveal") settle();
    if (lead() >= height) return finish("top");
    if (s.round >= s.maxRounds) return finish("rounds");
    s.round++;
    const top = lead();
    s.teams.forEach((t) => { t.result = null; t.leap = false; t.base = t.steps; t.worth = top - t.steps >= TUNE.behind ? 2 : 1; });
    s.q = null; s.picked = null;
    s.isLeap = s.round % TUNE.leapEvery === 0;
    if (s.isLeap) { s.phase = "leap"; say("leap"); } else ask();
  }
  function ask() {
    s.q = deck.draw(); s.total = s.left = secondsFor(s.q, speed); s.from = s.lava; s.paused = false; s.phase = "question";
    say("question");
  }
  const gain = (t) => Math.min(height - t.base, t.leap ? TUNE.leap : t.worth);
  function reveal() {
    if (s.phase !== "question" && s.phase !== "hold") return;
    s.phase = "reveal"; s.paused = false;
    if (speed === "off") { s.lava += TUNE.calmRise; }
    say("reveal");
    if (speed === "off") burn();
  }
  function burn() {
    for (let i = 0; i < s.teams.length; i++) {
      const t = s.teams[i];
      if (s.lava < t.steps - 0.1) continue;
      t.hearts = Math.max(0, t.hearts - 1);
      t.steps = t.base = Math.min(height - 1, Math.floor(s.lava) + TUNE.clear);
      say("burn", { team: i });
      if (solo && t.hearts === 0) { if (!t.result && s.q && !s.missed.some((q) => q.id === s.q.id)) s.missed.push(s.q); finish("lava"); return; }
    }
  }
  return {
    state: s, next,
    setLeap(i, yes) { if (s.phase === "leap" && s.teams[i]) { s.teams[i].leap = !!yes; say("choose", { team: i }); if (solo) ask(); } },
    go() { if (s.phase === "leap" && !solo) ask(); },
    answer(option) {
      if (!solo || s.phase !== "question" || s.paused) return;
      const t = s.teams[0];
      s.picked = option; t.result = option === s.q.answer;
      reveal();
      if (s.phase === "over") return;
      if (t.result) { t.steps = t.base + gain(t); say("climb", { team: 0 }); }
      else if (t.leap) slip(0); else say("wrong", { team: 0 });
    },
    hold() { if (!solo && s.phase === "question") { s.phase = "hold"; s.paused = false; say("hold"); } },
    reveal() { if (!solo) reveal(); },
    /* tap a team: right; tap again: undo */
    mark(i, right = !s.teams[i]?.result) {
      const t = s.teams[i];
      if (solo || !t || s.phase !== "reveal" || !!t.result === !!right) return;
      t.result = !!right; t.steps = t.base + (right ? gain(t) : 0);
      say("climb", { team: i, undo: !right });
    },
    pause(yes = !s.paused) { if (s.phase === "question" && speed !== "off") { s.paused = !!yes; say("pause"); } },
    tick(dt) {
      if (s.phase !== "question" || s.paused || speed === "off") return;
      s.left = Math.max(0, s.left - dt);
      s.lava = s.from + rise() * (1 - s.left / s.total);
      burn();
      if (s.phase === "question" && s.left === 0) {
        if (solo) { s.teams[0].result = false; reveal(); if (s.teams[0].leap) slip(0); else say("wrong", { team: 0, late: true }); } else { s.phase = "hold"; say("hold", { late: true }); }
      }
    },
    /* best first: higher, then more lives */
    ranking() { return s.teams.map((t, i) => ({ team: i, ...t })).sort((a, b) => b.steps - a.steps || b.hearts - a.hearts); },
    winners() { const r = this.ranking(); return r.filter((t) => t.steps === r[0].steps && t.hearts === r[0].hearts).map((t) => t.team); },
  };
}
