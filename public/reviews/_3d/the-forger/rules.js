/* The Forger: the rules only. No 3D and no page in here, so thousands of games can be played in a second (see the test).
   Alone:  ready -> question -> reveal -> ... -> over        the fox has hung a painting: is it real, or which word is fake?
   Teams:  ready -> eyes -> forge -> hung -> question -> hold -> reveal -> ... -> over
           one team is the forger: it sees the true words and keeps them, or swaps in a fake. Then the others look and bet coins.
   A right bet is paid by the museum. A wrong bet pays the forger. Everyone forges equally often, nobody is ever out in a team game,
   and in the last round (alone: the last three paintings) every coin counts double; not in a game of one round.
   Coins are always worked out new from `base`, so bets can still be corrected after the answer has been shown. */
import { shuffle } from "../lib/questions.js";
import { parts } from "./paintings.js";
export const SPEEDS = { slow: 1.6, normal: 1, fast: 0.7 };
export const TUNE = { coins: 5, most: 3, fake: 0.55, base: 8, perWord: 0.6, max: 45, talk: 8, forge: 20, hung: 5, late: 1, golden: 3, lucky: [0.45, 0.4] };   // seconds; `talk`: a team also has to agree; lucky: chance of a power-up each painting, alone and in teams
export const countWords = (q) => [q.passage, q.label, q.text].join(" ").split(/\s+/).filter(Boolean).length;
export const secondsFor = (q, speed = "normal", team = false) => Math.min(TUNE.max, TUNE.base + countWords(q) * TUNE.perWord + (team ? TUNE.talk : 0)) * (SPEEDS[speed] || 1);
/* where the wrong part of a fake ends. When a word is missing ("She’s teacher"), the word after the hole is a right answer too */
export function wrongEnd(q, fake) { const f = q.fakes[fake], end = f.at + f.to.length, [, , rest] = parts(q, fake), lost = f.from.split(/\s+/).length > f.to.split(/\s+/).length; return end + (lost ? (rest.match(/^\s*\S+/)?.[0].length ?? 0) : 0); }
/* everyone forges equally often: 4, 8 or 12 paintings, or the next number that can be shared */
export const roundsFor = (players, length) => (players === 1 ? length : Math.ceil(length / players) * players);

export function createGame({ deck, players = 1, length = 8, speed = "normal", kinds = [], random = Math.random, on = () => {} }) {
  const solo = players === 1, any = (n) => Math.floor(random() * n), first = any(players);
  const s = { phase: "ready", solo, length, speed, paused: false, round: 0, maxShown: roundsFor(players, length), q: null, fakes: [], fake: -1, say: null, stake: 1, left: 0, total: 0, forger: -1, golden: false, right: 0, missed: [], end: null, hint: null,
    fox: solo ? TUNE.coins : 0, teams: Array.from({ length: players }, () => ({ coins: TUNE.coins, base: TUNE.coins, item: null, armed: null, bet: null, result: null, won: 0, fooled: 0 })) };
  let foxBase = s.fox, run = 0, spent = [];
  const tell = (type, more = {}) => on({ type, state: s, ...more }), timed = () => speed !== "off", clock = (sec) => { s.total = s.left = sec; };
  const isFake = () => s.fake >= 0, double = () => (s.golden ? 2 : 1);

  /* ---------- the coins of this painting ---------- */
  function count() {
    spent = []; s.fox = foxBase; const worth = double();
    const pay = (i, n) => { const t = s.teams[i], lucky = n > 0 && t.armed === "lucky"; if (lucky) spent.push([i, "armed"]); t.won += lucky ? n * 2 : n; };
    const lose = (i, n) => { const t = s.teams[i], can = Math.min(n, t.base); if (can > 0 && t.item === "safe") { spent.push([i, "item"]); t.saved = true; return; } t.won -= can; };
    s.teams.forEach((t) => { t.result = null; t.won = 0; t.fooled = 0; t.saved = false; });
    if (solo) {
      const t = s.teams[0], c = s.say; t.result = !!c && (c.real ? !isFake() : isFake()); s.found = t.result && (c.real || c.at === "all" || c.at === true);
      if (t.result) pay(0, (s.found ? s.stake : 1) * worth); else { lose(0, (c ? s.stake : TUNE.late) * worth); s.fox = foxBase + (c ? s.stake : TUNE.late) * worth; }
    } else {
      s.teams.forEach((t, i) => { if (i === s.forger || !t.bet) return; t.result = t.bet.real === !isFake(); if (t.result) pay(i, t.bet.coins * worth); });
      s.teams.forEach((t, i) => { if (i === s.forger || !t.bet || t.result) return; lose(i, t.bet.coins * worth); s.teams[s.forger].fooled += t.bet.coins; });
      if (s.teams[s.forger].fooled) pay(s.forger, s.teams[s.forger].fooled * worth);
    }
    s.teams.forEach((t) => { t.coins = t.base + t.won; });
  }
  /* the results become final when the class moves on */
  function settle() {
    s.missed = s.missed.filter((q) => q.id !== s.q.id); const good = s.teams.some((t) => t.result);
    if (good) s.right++; else if (solo || s.teams.some((t) => t.bet)) { deck.missed(s.q); s.missed.push(s.q); }
    for (const [i, what] of spent) s.teams[i][what] = null;
    s.teams.forEach((t) => { t.base = t.coins; t.bet = t.result = null; t.won = t.fooled = 0; t.saved = false; }); foxBase = s.fox; spent = [];
  }
  /* a power-up by luck: never for everybody, a little more often for a team that is behind */
  function luck() {
    if (!kinds.length || s.round < 2 || random() > TUNE.lucky[solo ? 0 : 1]) return;
    const best = Math.max(...s.teams.map((t) => t.coins)), can = s.teams.flatMap((t, i) => (t.item ? [] : t.coins < best ? [i, i, i] : [i, i])); if (!can.length) return;
    const i = can[any(can.length)], t = s.teams[i]; let k = kinds.filter((x) => x !== t.last && x !== t.armed); if (!k.length) k = kinds; t.item = t.last = k[any(k.length)]; tell("item", { team: i, item: t.item });
  }
  function next() {
    if (!["ready", "reveal"].includes(s.phase)) return;
    if (s.phase === "reveal") settle();
    if (solo && s.teams[0].coins <= 0) { s.phase = "over"; s.end = "broke"; return tell("over"); }
    if (s.round >= s.maxShown) { s.phase = "over"; s.end = "rounds"; return tell("over"); }
    s.round++; const was = s.golden; s.golden = (solo || s.maxShown > players) && s.round > s.maxShown - (solo ? TUNE.golden : players); s.paused = false; s.say = s.hint = null; s.stake = 1;
    s.q = deck.draw(); s.fake = -1;
    /* up to three fakes to choose from, first in different places of the sentence */
    const seen = new Set(), pool = shuffle(s.q.fakes.map((_, i) => i)); s.fakes = [...pool.filter((i) => !seen.has(s.q.fakes[i].at) && seen.add(s.q.fakes[i].at)), ...pool].filter((x, i, a) => a.indexOf(x) === i).slice(0, 3);
    luck();
    if (s.golden && !was) tell("golden");
    if (solo) {
      let f = random() < TUNE.fake; if (Math.abs(run) >= 3) f = run < 0; run = f ? Math.max(1, run + 1) : Math.min(-1, run - 1);      // never four of the same in a row
      s.fake = f ? s.fakes[0] : -1; open();
    } else { s.forger = (first + s.round - 1) % players; s.phase = "eyes"; s.left = s.total = 1; tell("eyes"); }
  }
  function open() { s.phase = "question"; clock(secondsFor(s.q, speed, !solo)); tell("question"); if (solo && s.teams[0].armed === "glass") { s.teams[0].armed = null; look(); } }
  /* the magnifier: which word to check. In a painting of one piece: how the true word begins */
  function look() {
    const q = s.q, spot = isFake() ? q.fakes[s.fake].at : q.fakes[s.fakes[0]].at;
    s.hint = q.kind === "line" ? { at: spot } : { first: q.text.replace(/\p{L}[\p{L}’']*/gu, (w) => w[0] + "_".repeat(w.length - 1)) }; tell("hint", { team: 0 });
  }
  function reveal() { s.phase = "reveal"; s.paused = false; count(); tell("reveal"); s.teams.forEach((t, i) => { if (t.result !== null) tell(t.result ? "right" : "wrong", { team: i, late: solo && !s.say }); }); }
  const richest = (i) => { const o = s.teams.map((t, k) => ({ k, n: t.base })).filter((x) => x.k !== i && x.n > 0).sort((a, b) => b.n - a.n); return o.length ? o.filter((x) => x.n === o[0].n)[0].k : -1; };
  const game = {
    state: s, next,
    /* alone. call = { real: true } or { at: a letter's place in the hanging text } or, for the tests, one of q.options: the right one is always the right call */
    answer(call) {
      if (!solo || s.phase !== "question" || s.paused) return;
      if (typeof call === "string") { const good = call === s.q.answer; call = good === isFake() ? { at: isFake() ? s.q.fakes[s.fake].at : 0 } : { real: true }; }
      if (call.at !== undefined) { const f = s.q.fakes[s.fake]; s.tapped = call.at; call = { at: !!f && call.at + (call.size ?? 1) > f.at && call.at < wrongEnd(s.q, s.fake) }; }
      s.say = call; reveal();
    },
    stake(n) { if (solo && s.phase === "question" && n >= 1 && n <= TUNE.most) { s.stake = n; tell("stake"); } },
    /* teams */
    closed() { if (s.phase === "eyes") { s.phase = "forge"; clock(TUNE.forge * (SPEEDS[speed] || 1)); tell("forge"); } },
    forge(i, late = false) { if (s.phase !== "forge" || (i !== -1 && !s.fakes.includes(i))) return; s.fake = i; s.phase = "hung"; clock(TUNE.hung); tell("hung", { team: s.forger, late }); },
    show() { if (s.phase === "hung") open(); },
    hold(late = false) { if (!solo && s.phase === "question") { s.phase = "hold"; s.paused = false; tell("hold", { late }); } },
    /* tap again: one coin more, then back to one */
    bet(i, real) { const t = s.teams[i]; if (solo || !t || i === s.forger || s.phase !== "hold") return; t.bet = t.bet?.real === real ? { real, coins: (t.bet.coins % TUNE.most) + 1 } : { real, coins: 1 }; tell("bet", { team: i }); },
    reveal() { if (!solo && s.phase === "hold") reveal(); },
    /* a bet was written down wrong: back to the bets, all coins as before */
    fix() { if (solo || s.phase !== "reveal") return; s.teams.forEach((t) => { t.result = null; t.won = t.fooled = 0; t.saved = false; t.coins = t.base; }); spent = []; s.phase = "hold"; tell("fix"); },
    ready(i) { const t = s.teams[i]; return !!t.item && s.phase !== "over" && (t.item === "lucky" || t.item === "glass" ? !t.armed : t.item === "magnet" ? richest(i) >= 0 && s.phase !== "reveal" : false); },
    use(i) {
      const t = s.teams[i]; if (!t || !game.ready(i)) return; const item = t.item; t.item = null;
      if (item === "magnet") { const k = richest(i), o = s.teams[k], n = Math.min(2, o.base); o.base -= n; t.base += n; o.coins -= n; t.coins += n; return tell("use", { team: i, item, from: k, coins: n }); }
      if (item === "glass" && s.phase === "question") { tell("use", { team: i, item }); return look(); }
      t.armed = item; tell("use", { team: i, item });
    },
    pause(yes = !s.paused) { if (["question", "forge"].includes(s.phase) && timed()) { s.paused = !!yes; tell("pause"); } },
    tick(dt) {
      if (!["question", "forge", "hung"].includes(s.phase) || s.paused || !timed()) return;
      s.left = Math.max(0, s.left - dt); if (s.left > 1e-9) return;
      if (s.phase === "hung") return open();
      if (s.phase === "forge") return game.forge([-1, ...s.fakes][any(s.fakes.length + 1)], true);
      if (solo) { s.say = null; reveal(); } else game.hold(true);
    },
    ranking() { return s.teams.map((t, i) => ({ team: i, ...t })).sort((a, b) => b.coins - a.coins); },
    winners() { if (solo) return s.end === "rounds" && s.teams[0].coins > s.fox ? [0] : []; const r = this.ranking(); return r.filter((t) => t.coins === r[0].coins).map((t) => t.team); },
  };
  return game;
}
