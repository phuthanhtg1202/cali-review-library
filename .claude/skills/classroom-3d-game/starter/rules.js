/* The game's rules, with no 3D and no page in them, so they can be tested on their own.
   phase: ready -> question -> reveal -> question ... -> over
   One team = single player. Several teams = everyone answers the same question, the teacher marks who was right. */
export const SPEEDS = { slow: 1.6, normal: 1, fast: 0.7 };

/* time to read the question and its answers, then think; tune with a real class */
export function secondsFor(q, speed = "normal", { base = 6, perWord = 0.55, min = 8, max = 40 } = {}) {
  const words = [q.passage, q.prompt, ...q.options].join(" ").split(/\s+/).filter(Boolean).length;
  return Math.min(max, Math.max(min, base + words * perWord)) * (SPEEDS[speed] || 1);
}

export function createRules({ deck, teams = ["You"], rounds = 10, speed = "normal", catchUpGap = 3, on = () => {} }) {
  const s = {
    phase: "ready", paused: false, round: 0, rounds, q: null, left: 0, total: 0,
    teams: teams.map((name) => ({ name, steps: 0, right: 0, streak: 0, result: null, worth: 1 })),
  };
  const say = (type, detail = {}) => on({ type, state: s, ...detail });

  function next() {
    if (s.phase === "question" || s.phase === "over") return;
    if (s.q && !s.teams.some((t) => t.result)) deck.missed(s.q);   // nobody got it: it comes back later
    if (s.round >= rounds) { s.phase = "over"; say("over", { winners: winners() }); return; }
    s.round++; s.q = deck.draw(); s.total = s.left = secondsFor(s.q, speed); s.phase = "question"; s.paused = false;
    const lead = Math.max(...s.teams.map((t) => t.steps));       // fixed now, so the order of marking changes nothing
    s.teams.forEach((t) => { t.result = null; t.worth = lead - t.steps >= catchUpGap ? 2 : 1; });
    say("question");
  }
  /* mark one team right or wrong, once per question */
  function mark(i, right) {
    const t = s.teams[i];
    if (!t || t.result !== null || s.paused || (s.phase !== "question" && s.phase !== "reveal")) return;
    t.result = !!right;
    let steps = 0;
    if (right) {
      steps = t.worth;                                            // 2 for a team that was far behind
      t.steps += steps; t.right++; t.streak++;
    } else t.streak = 0;
    say("mark", { team: i, right: !!right, steps });
    if (s.phase === "question" && s.teams.every((x) => x.result !== null)) reveal();
  }
  function reveal(timeUp = false) {
    if (s.phase !== "question") return;
    s.phase = "reveal";
    if (timeUp && s.teams.length === 1 && s.teams[0].result === null) mark(0, false);
    say("reveal", { timeUp });
  }
  const winners = () => { const top = Math.max(...s.teams.map((t) => t.steps)); return s.teams.filter((t) => t.steps === top).map((t) => t.name); };
  return {
    state: s, next, mark, reveal, winners,
    answer(option) { if (s.teams.length === 1 && s.phase === "question") mark(0, option === s.q.answer); },
    pause(on = !s.paused) { if (s.phase === "question") { s.paused = on; say("pause"); } },
    tick(dt) {
      if (s.phase !== "question" || s.paused || speed === "off") return;   // "off" = no clock
      s.left = Math.max(0, s.left - dt);
      if (s.left === 0) reveal(true);
    },
  };
}
