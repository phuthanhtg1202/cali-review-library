/* Luck: who gets a power-up, which one and where. No 3D in here, so it can be tested alone.
   Every game is dealt anew, and every team has its own places, so nobody can learn them. Then surprises pop up while you play.
   It looks wild, but three rules keep it friendly:
   - never the same ledge for every team: somebody always gets nothing there
   - nobody is ever more than two ahead in what luck has given (alone there is always something not far away)
   - never two in a row for one team, and never the same thing twice running
   The game keeps the places in state.items: one { ledge: kind } for each team. `state.luck` is the chance of a surprise with every new
   question; 0 also stops the dealing anew, so a test can put things where it wants them. */
const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const LUCK = { cell: 0.3, solo: 0.18, team: 0.12, near: 1, far: 3 };   // a ledge has one; a surprise alone, and for each team; how far ahead it pops up

export function createLuck(s, { first = 2, last, kinds, at }) {
  const n = s.teams.length, solo = n === 1, given = Array(n).fill(0), latest = Array(n).fill(null);
  s.luck = solo ? LUCK.solo : LUCK.team * n; s.items = s.teams.map(() => ({}));
  const waits = (i, k) => !!s.items[i][k] && !s.teams[i].taken.includes(k), living = () => s.teams.map((_, i) => i).filter((i) => !s.teams[i].out);
  const free = (i, k) => k >= first && k <= last && !s.items[i][k] && !waits(i, k - 1) && !waits(i, k + 1) && (solo || living().some((j) => j !== i && !s.items[j][k]));
  const fair = (i) => given[i] <= Math.min(...living().map((j) => given[j])) + 1;
  function put(i, k) { const kind = pick(kinds.filter((x) => x !== latest[i])); latest[i] = kind; given[i]++; return (s.items[i][k] = kind); }
  /* one team's ledges: alone every second to fourth one, with teams each ledge by chance */
  const wants = () => { const list = []; if (solo) for (let k = first + Math.floor(Math.random() * 2); k <= last; k += 2 + Math.floor(Math.random() * 3)) list.push(k); else for (let k = first; k <= last; k++) if (Math.random() < LUCK.cell) list.push(k); return list; };
  function deal() {
    for (let go = 0; go < 20; go++) {
      s.items = s.teams.map(() => ({})); given.fill(0);
      const all = s.teams.flatMap((_, i) => wants().map((k) => [Math.random(), i, k])).sort((a, b) => a[0] - b[0]);
      all.forEach(([, i, k]) => { if (free(i, k) && fair(i)) put(i, k); });
      if (given.reduce((a, b) => a + b, 0) >= n) return;                           // a game with nearly nothing in it is no fun: deal again
    }
  }
  deal();
  return {
    /* everything grows anew for one team, in new places */
    again(i) { if (!s.luck) return; s.items[i] = {}; const was = given[i]; wants().forEach((k) => { if (free(i, k)) put(i, k); }); given[i] = was; },
    /* with a new question: perhaps something pops up a little ahead of somebody. Gives back { team, item, ledge } or null */
    surprise() {
      if (Math.random() >= s.luck) return null;
      const spots = living().filter(fair).flatMap((i) => Array.from({ length: LUCK.far - LUCK.near + 1 }, (_, d) => [i, at(s.teams[i]) + LUCK.near + d])).filter(([i, k]) => free(i, k));
      if (!spots.length) return null; const team = pick([...new Set(spots.map(([i]) => i))]), ledge = pick(spots.filter(([i]) => i === team))[1];
      return { team, ledge, item: put(team, ledge) };
    },
  };
}
