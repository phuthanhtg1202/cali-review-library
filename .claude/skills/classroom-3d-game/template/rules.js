/* GAME_NAME: the rules only. No 3D and no page in here, so thousands of games can be played in a second (see the test).
   phase: ready -> question -> (hold) -> reveal -> ... -> over
   Alone: the player answers. Teams: everyone holds up a letter (hold), the answer shows (reveal), the teacher marks.
   In boxes: right = one step on, wrong = stay. The danger follows, and one touch is the end. TODO: your own idea, with one small risky choice. */
export const SPEEDS = { slow: 1.6, normal: 1, fast: 0.7 };
export const TUNE = { base: 6, perWord: 0.55, min: 9, max: 40, start: -2.4, follow: 0.85, calm: 0.5, touch: 0.1 };   // seconds to read; steps the danger comes closer in one full question
export function secondsFor(q, speed = "normal") {
  const words = [q.passage, q.prompt, ...q.options].join(" ").split(/\s+/).filter(Boolean).length;
  return Math.min(TUNE.max, Math.max(TUNE.min, TUNE.base + words * TUNE.perWord)) * (SPEEDS[speed] || 1);
}
export function createGame({ deck, players = 1, length = 8, speed = "normal", on = () => {} }) {
  const solo = players === 1;
  const s = { phase: "ready", solo, length, speed, paused: false, round: 0, maxRounds: length * 2, q: null, picked: null, left: 0, total: 0, danger: TUNE.start, gone: [], missed: [], end: null,
    teams: Array.from({ length: players }, () => ({ step: 0, base: 0, right: 0, out: 0, result: null })) };
  const say = (type, more = {}) => on({ type, state: s, ...more }), alive = () => s.teams.filter((t) => !t.out);
  const finish = (end) => { s.phase = "over"; s.end = end; say("over"); };
  /* the danger touches: out at once. Teams taken in the same moment share their place */
  function touch() {
    const place = s.teams.length - alive().length + 1; let hit = false;
    s.teams.forEach((t, i) => { if (!t.out && s.danger >= t.step - TUNE.touch) { t.out = place; hit = true; say("caught", { team: i }); } });
    if (!hit || alive().length > (solo ? 0 : 1)) return false;
    if (s.q && !s.teams.some((t) => t.result) && !s.missed.some((q) => q.id === s.q.id)) s.missed.push(s.q);
    finish(alive().length ? "last" : "caught"); return true;
  }
  /* the results become final when the class moves on, so a wrong tap can still be undone */
  function settle() {
    s.missed = s.missed.filter((q) => q.id !== s.q.id);
    if (!s.teams.some((t) => t.result)) { deck.missed(s.q); s.missed.push(s.q); }
    s.teams.forEach((t) => { if (t.result) t.right++; t.base = t.step; });
  }
  function next() {
    if (!["ready", "reveal"].includes(s.phase)) return;
    if (s.phase === "reveal") settle();
    if (alive().some((t) => t.step >= length)) return finish("home");
    if (touch()) return;
    if (s.round >= s.maxRounds) return finish("rounds");
    s.round++; s.teams.forEach((t) => { t.result = null; });
    s.q = deck.draw(); s.picked = null; s.total = s.left = secondsFor(s.q, speed); s.paused = false; s.phase = "question"; say("question");
  }
  function reveal() { if (!["question", "hold"].includes(s.phase)) return; s.phase = "reveal"; s.paused = false; if (speed === "off") s.danger += TUNE.calm; say("reveal"); }
  const move = (i, right) => { const t = s.teams[i]; t.result = right; t.step = t.base + (right ? 1 : 0); };
  return {
    state: s, next, ready: () => false,
    answer(option) { if (!solo || s.phase !== "question" || s.paused) return; s.picked = option; const right = option === s.q.answer; s.teams[0].result = right; reveal(); move(0, right); say(right ? "right" : "wrong", { team: 0 }); touch(); },
    hold() { if (!solo && s.phase === "question") { s.phase = "hold"; s.paused = false; say("hold"); } },
    reveal() { if (!solo) reveal(); },
    /* tap a team: right; tap again: undo */
    mark(i, right = !s.teams[i]?.result) { const t = s.teams[i]; if (solo || !t || t.out || s.phase !== "reveal" || !!t.result === !!right) return; move(i, !!right); say(right ? "right" : "undo", { team: i }); },
    pause(yes = !s.paused) { if (s.phase === "question" && speed !== "off") { s.paused = !!yes; say("pause"); } },
    tick(dt) {
      if (s.phase !== "question" || s.paused || speed === "off") return;
      const used = Math.min(dt, s.left); s.left -= used; s.danger += (TUNE.follow * used) / s.total; if (touch() || s.left > 1e-9) return;
      s.left = 0; if (solo) { s.teams[0].result = false; reveal(); say("wrong", { team: 0, late: true }); } else { s.phase = "hold"; say("hold", { late: true }); }
    },
    /* best first: who is still there, by steps; then who lasted longest */
    ranking() { return s.teams.map((t, i) => ({ team: i, ...t })).sort((a, b) => !!a.out - !!b.out || b.out - a.out || b.step - a.step); },
    winners() { const r = this.ranking(); return r.filter((t) => t.out === r[0].out && t.step === r[0].step).map((t) => t.team); },
  };
}
