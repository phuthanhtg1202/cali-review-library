/* The Forger: turns a unit's review questions into paintings: a true sentence (or word, or answer) and its possible FAKES.
   A fake must be wrong for everyone who knows the English. "It is under the box" for "It is on the box" is only another
   sentence, so it is never used. Fair fakes are: the wrong word for a Vietnamese meaning, a broken grammar form, a wrong
   answer about a text that stands on the card.
   One painting: { id, lesson, kind, label, passage, image, text, fakes: [{ at, from, to }], prompt, options, answer }
   kind: word (label = the Vietnamese meaning), line (a sentence), fact (label = the question, text = the answer).
   A fake puts `to` in the place of `from`, `at` letters into the text. prompt, options, answer: what the shared page expects. */
const low = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/^[\s.!?,…]+|[\s.!?,…]+$/g, "").replace(/\s+/g, " ");
const words = (s) => low(s).split(" "), tidy = (s) => String(s).replace(/\s+/g, " ").trim();
const VIET = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const table = (s) => Object.fromEntries(s.trim().split(/\s*;\s*/).map((r) => { const [k, v] = r.split("="); return [k.trim(), v.trim().split(" ")]; }));

/* small words: verb, who it goes with (i, s = he, p = they), tense, no */
const AUX = table(`am=be i now; is=be s now; are=be p now; was=be s past; were=be p past; do=do p now; does=do s now; did=do any past; have=have p now; has=have s now; had=have any past;
  isn't=be s now no; aren't=be p now no; wasn't=be s past no; weren't=be p past no; don't=do p now no; doesn't=do s now no; didn't=do any past no; haven't=have p now no; hasn't=have s now no; hadn't=have any past no`);
const MODAL = "can can't could couldn't will won't would wouldn't must mustn't should shouldn't may might shall".split(" ");
const SAME = [["i", "me", "my", "mine"], ["he", "him", "his"], ["she", "her", "hers"], ["we", "us", "our", "ours"], ["they", "them", "their", "theirs"], ["you", "your", "yours"], ["a", "an"], ["since", "for"], ["who", "which"], ["much", "many"], ["few", "little"], ["a few", "a little"], ["than", "that", "then", "as"], ["this", "these"], ["this", "those"], ["that", "these"], ["that", "those"], ["good", "well"], ["good", "better", "best"], ["bad", "worse", "worst"]];
const IRREGULAR = "be was been;become became become;begin began begun;break broke broken;bring brought brought;build built built;buy bought bought;catch caught caught;choose chose chosen;come came come;do did done;draw drew drawn;drink drank drunk;drive drove driven;eat ate eaten;fall fell fallen;feel felt felt;find found found;fly flew flown;forget forgot forgotten;get got got;give gave given;go went gone;grow grew grown;have had had;hear heard heard;hold held held;keep kept kept;know knew known;leave left left;lose lost lost;make made made;meet met met;ride rode ridden;ring rang rung;run ran run;say said said;see saw seen;sell sold sold;send sent sent;sing sang sung;sit sat sat;sleep slept slept;speak spoke spoken;spend spent spent;stand stood stood;swim swam swum;take took taken;teach taught taught;tell told told;think thought thought;throw threw thrown;wear wore worn;win won won;write wrote written".split(";").map((r) => r.split(" "));
const WHEN = /\b(yesterday|last (night|week|month|year|summer|winter|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|ago|in (1[5-9]|20)\d\d|tomorrow|now|right now|every (day|week|morning|year|\w+day)|always|usually|often|at the moment|when i was|when he was|when she was)\b/;
const TIME = /^\s*(the (morning|afternoon|evening|weekend|summer|winter|spring|fall)|night|noon|midnight|weekends?|(mon|tues|wednes|thurs|fri|satur|sun)days?|january|february|march|april|may|june|july|august|september|october|november|december|spring|summer|fall|winter|\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|half|quarter)\b/i;

/* what kind of ending: gives [stem, form] pairs a word could be */
function forms(w) {
  const out = [[w, "base"]], add = (s, f) => s.length > 1 && out.push([s, f]);
  if (/ing$/.test(w)) { const s = w.slice(0, -3); add(s, "ing"); add(s + "e", "ing"); if (/(.)\1$/.test(s)) add(s.slice(0, -1), "ing"); }
  if (/ed$/.test(w)) { add(w.slice(0, -2), "ed"); add(w.slice(0, -1), "ed"); if (/ied$/.test(w)) add(w.slice(0, -3) + "y", "ed"); if (/(.)\1ed$/.test(w)) add(w.slice(0, -3), "ed"); }
  if (/s$/.test(w)) { add(w.slice(0, -1), "s"); if (/es$/.test(w)) add(w.slice(0, -2), "s"); if (/ies$/.test(w)) add(w.slice(0, -3) + "y", "s"); }
  for (const [e, f] of [["er", "er"], ["est", "est"]]) if (w.endsWith(e)) { const s = w.slice(0, -e.length); add(s, f); add(s + "e", f); if (/(.)\1$/.test(s)) add(s.slice(0, -1), f); if (/i$/.test(s)) add(s.slice(0, -1) + "y", f); }
  for (const [b, p, d] of IRREGULAR) { if (w === p) add(b, "ed"); if (w === d) add(b, "done"); }
  return out;
}
/* is `b` clearly wrong where `a` is right? `before`, `after`: the rest of the sentence */
export function clearlyWrong(a, b, before = "", after = "") {
  a = low(a); b = low(b); if (!a || !b || a === b) return false;
  const all = low(`${before} ${after}`), pre = low(before), when = WHEN.test(all), short = /\b(yes|no), \S+( \S+)?$/.test(pre), A = AUX[a], B = AUX[b];
  if (A && B) {
    if (A[0] !== B[0]) return !A[3] === !B[3] && !(A[0] === "have" && B[0] === "be" && /^(a|an|the|my)\b/.test(low(after)) === false);    // "I have cold" is wrong, "I am a cold" too; "had / was happy" are both fine
    if (!!A[3] !== !!B[3]) return short;
    return A[2] === B[2] ? A[1] !== B[1] : when || short;
  }
  if ((A && MODAL.includes(b)) || (B && MODAL.includes(a))) return (A ?? B)[0] === "be" && !/\b(be|been)$/.test(pre);
  if (SAME.some((g) => g.includes(a) && g.includes(b))) return !(/^(his|her)$/.test(a) && /^(his|her)$/.test(b));
  if (/^(in|on|at)$/.test(a) && /^(in|on|at)$/.test(b)) return TIME.test(after) && !(a === "at" && /^\s*\d/.test(after) && b === "in");
  const x = words(a), y = words(b);
  if (x.length === y.length && x.length > 1) {                                   // the same words with one of them changed
    const d = x.map((w, i) => (w === y[i] ? -1 : i)).filter((i) => i >= 0);
    return d.length === 1 && clearlyWrong(x[d[0]], y[d[0]], `${before} ${x.slice(0, d[0]).join(" ")}`, `${x.slice(d[0] + 1).join(" ")} ${after}`);
  }
  if (x.length > 1 || y.length > 1) return x.length + y.length < 7 && x.slice().sort().join() === y.slice().sort().join();     // the same words in another order
  /* two forms of one word */
  for (const [s, f] of forms(a)) for (const [t, g] of forms(b)) {
    if (s !== t || f === g || s.length < 2) continue;
    const pair = [f, g].sort().join("+"), after2 = /\b(to|did|didn't|can|can't|could|couldn't|will|won't|would|must|mustn't|should|shouldn't|does|doesn't|do|don't|let's|have|has|haven't|hasn't|had|having|i've|you've|he's|she's|we've|they've)$/.test(pre);
    if (/er|est/.test(pair)) return pair === "er+est" ? /\b(than|the)\b/.test(all) : /\b(than|the|as)\b/.test(all) && !/ing|ed|done/.test(pair) && (f !== "base" || /\bas$/.test(pre));
    if (pair === "base+s") return !/\b(the|my|your|his|her|our|their|some|any|no|and|or)( \w+)?$/.test(pre) && !!pre;
    if (/ing/.test(pair)) return !!pre && !/\b(and|or|hate|love|like|start|begin|see|hear|watch)s?$/.test(pre);
    return after2 || when;                                                       // only the tense differs
  }
  return false;
}

/* clear grammar slips that can be painted into any right sentence: [what to find, how to break it] */
let DOES;
const vowel = (w) => /^[aeiou]/i.test(w) && !/^(uni|use|usu|euro|one\b|once)/i.test(w) || /^(hour|honest)/i.test(w);
const third = (v) => (/^(go|do)$/.test(v) || /(s|sh|ch|x|z)$/.test(v) ? v + "es" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ies" : v === "have" ? "has" : v + "s");
const SLIPS = () => [
  [/\b(He|She|It|There|This|That|he|she|it|there|this|that) (is)\b(?! are)/g, () => "are"], [/\b(They|We|You|There|These|Those|they|we|you|there|these|those) (are)\b/g, () => "is"], [/\b(I) (am)\b/g, () => "is"],
  [/\b(He|She|It|he|she|it) (doesn[’']t)\b/g, () => "don’t"], [/\b(I|They|We|You|they|we|you) (don[’']t)\b/g, () => "doesn’t"], [/\b(He|She|It|I|he|she|it) (was)\b/g, () => "were"], [/\b(They|We|You|they|we|you) (were)\b/g, () => "was"],
  [/\b(He|She|It|he|she|it) (has)\b/g, () => "have"], [/\b(They|We|You|I|they|we|you) (have)\b/g, () => "has"],
  [/\b(can|must|will|should|can[’']t|mustn[’']t|won[’']t|didn[’']t|doesn[’']t|don[’']t) (go|play|eat|make|see|do|have|like|run|swim|read|write|help|buy|take|wear|live|come|sleep|walk|jump|fly|ride|cook|drink|sing|dance|visit|watch|find|get|work|speak|talk|listen|clean|wash|climb|use|put|bring|look|want)\b(?! (is|are))/g, (v) => third(v)],
  [/\b(to) (go|play|eat|make|see|do|have|run|swim|read|write|help|buy|take|wear|live|come|sleep|walk|jump|fly|ride|cook|drink|sing|dance|visit|watch|find|get|work|speak|talk|listen|clean|wash|climb|use|put|bring|look|paint|build|learn|feed|call|stop|cut|keep|study|leave|carry|travel)\b/g, (v) => third(v)],
  [new RegExp(`\\b(He|She|It|he|she|it|Mom|Dad|Everyone|never|always|usually) (${Object.keys(DOES = Object.fromEntries("like play eat go live have work want need make see run read write get take wear drink watch help know love walk sleep speak look come buy ride sing cook clean feel say think give start open close share".split(" ").map((v) => [third(v), v]))).join("|")})\\b`, "g"), (v) => DOES[v]],
  [/\b(two|three|four|five|six|seven|eight|nine|ten|twelve|twenty) ([a-z]{2,}[^aeisuxzh\W\d]s)\b/g, (n) => n.slice(0, -1)],
];
const ARTICLE = /\b(a|an|A|An) ([a-z]+)\b/g;
const ONE = /\b(a|an) ([a-z]{3,})\b(?=[.!?,]|$)/g;                                 // "a pens."
function slips(text) {
  const out = [], article = [];
  for (const [find, make] of (SLIPS.all ??= SLIPS())) for (const m of text.matchAll(find)) {
    if (/\b(is|are)\b/.test(m[2]) && /[?]/.test(text.slice(0, m.index + 30)) && /(what|where|who|how|when|why|if)\b[^?]*$/i.test(text.slice(0, m.index))) continue;       // do not touch longer questions
    out.push({ at: m.index + m[0].length - m[2].length, from: m[2], to: make(m[2]) });
  }
  for (const m of text.matchAll(ARTICLE)) { const an = vowel(m[2]); if (an === /n$/i.test(m[1])) article.push({ at: m.index, from: m[1], to: an ? m[1][0] : m[1] + "n" }); }
  for (const m of text.matchAll(ONE)) if (!/(s|y|full|ing|ed|day)$/.test(m[2])) article.unshift({ at: m.index + m[1].length + 1, from: m[2], to: third(m[2]) });
  return [...out, ...article.slice(0, Math.max(1, 3 - out.length))];                 // only a few of these: they are everywhere
}
/* where two sentences differ, in whole words; never an empty place, or nobody could point at it */
function difference(text, wrong) {
  const a = text.match(/\S+/g) ?? [], b = wrong.match(/\S+/g) ?? []; let i = 0, j = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  while (b.length - i - j < 1 || a.length - i - j < 1) { if (i) i--; else if (j) j--; else break; }
  const from = a.slice(i, a.length - j).join(" "), at = a.slice(0, i).join(" ").length + (i ? 1 : 0); return { at, from, to: b.slice(i, b.length - j).join(" ") };
}

/* two whole sentences, one of them marked wrong in the unit: is the difference grammar, and not another fact ("She likes" / "He likes")? */
const PEOPLE = "i you he she it we they my your his her our their".split(" "), letters = (s) => low(s).replace(/[^\p{L}\p{N}' ]/gu, "").replace(/\s+/g, " ");
function broken({ from, to }) {
  const a = letters(from), b = letters(to), x = a.split(" "), y = b.split(" "); if (a === b) return false;
  if (x.length !== y.length || x.length > 1) { const more = x.length > y.length ? [x, y] : [y, x]; return x.slice().sort().join() === y.slice().sort().join() || more[1].every((w) => more[0].some((v) => v === w || kin(v, w))); }
  if (PEOPLE.includes(a) && PEOPLE.includes(b)) return clearlyWrong(a, b);
  const A = AUX[a], B = AUX[b]; if (A && B) return !A[3] === !B[3] && (A[0] !== B[0] || A[2] === B[2]);
  if (MODAL.includes(a) && MODAL.includes(b)) return false;
  return kin(a, b) ? !forms(a).some(([s, f]) => forms(b).some(([v, g]) => s === v && f !== g && /ed|done/.test(f + g) && !/ing/.test(f + g))) : [a, b].every((w) => SMALL.includes(w)) || clearlyWrong(a, b);
}
const SMALL = [...Object.keys(AUX), ...PEOPLE, ..."a an the in on at to for of some any much many this that these those not".split(" ")], kin = (a, b) => { let n = 0; while (n < a.length && a[n] === b[n]) n++; return n >= 2 && n >= Math.min(a.length, b.length) * 0.6; };

/* "A person who paints pictures is an ___.": here another word is a wrong fact for everyone */
const DEFINES = /^(“?)(A|An|The|Someone|People|Something)\b.*\b(who|that|which|where|for|of|in|at|about|with|when|you)\b.* (is|are|is called|are called)( (a|an|the|your|its))? _{2,}[.!”]*$/;
export function readPaintings(data, { lessons = null } = {}) {
  const out = [], seen = new Set(), had = new Map();
  const add = (p) => {
    p.text = tidy(p.text); const once = new Set([p.text]);
    p.fakes = p.fakes.filter((f) => { const t = p.text.slice(0, f.at) + f.to + p.text.slice(f.at + f.from.length), k = low(t); if (!f.to || letters(t) === letters(p.text) || once.has(k)) return false; once.add(k); return true; });
    const key = `${p.lesson}|${p.label}|${low(p.text)}`; if (!p.fakes.length || !p.text || p.text.length > 130) return;
    if (seen.has(key)) { const old = had.get(key); for (const f of p.fakes) if (!old.fakes.some((g) => g.at === f.at && g.to === f.to)) old.fakes.push(f); old.options = [old.answer, ...old.fakes.map((g) => g.to)]; return; }
    seen.add(key); const q = { passage: "", image: "", hint: "", label: "", ...p, image: "", prompt: p.label ?? "", answer: p.text }; q.options = [p.text, ...p.fakes.map((f) => f.to)]; had.set(key, q); out.push(q);
  };
  for (const L of data?.lessons ?? []) {
    if (lessons && !lessons.includes(L.id)) continue;
    /* sentences and answers */
    [...(L.trail ?? []), ...(L.fill ?? [])].forEach((q, n) => {
      const wrong = [...new Set(q.options ?? [])].filter((o) => o !== q.answer), P = tidy(q.prompt), base = { id: `${L.id}-s${n}-${q.id ?? ""}`, lesson: L.id, image: q.image ?? "" };
      if (q.mode === "tf" || /^true or false/i.test(P) || !wrong.length || !(q.options ?? []).includes(q.answer)) return;
      const ask = P.replace(/\s*_+\s*$/, ""), gaps = P.match(/_{2,}/g)?.length ?? 0, asks = gaps === 0 || /\?$/.test(ask);
      if (asks && /\bwhich\b.*\b(one|sentence|question)\b.*\bright\b/i.test(ask)) {
        if (/\s/.test(q.answer)) add({ ...base, kind: "line", text: q.answer, fakes: [...wrong.filter((w) => words(w).length > 1).map((w) => difference(tidy(q.answer), tidy(w))).filter(broken), ...slips(tidy(q.answer))] });
      } else if (asks && q.passage && /\?$/.test(ask) && !/\bmeans?\b/.test(ask)) add({ ...base, kind: "fact", label: ask, passage: q.passage, text: q.answer, fakes: wrong.map((w) => ({ at: 0, from: tidy(q.answer), to: tidy(w) })) });
      else if (gaps === 1 && !asks && !/[a-z0-9]_{2,}|_{2,}[a-z0-9]/i.test(P) && !/[/=(]|^(which|listen|look)\b/i.test(P)) {
        const at = P.indexOf("__"), end = at + P.match(/_{2,}/)[0].length, before = P.slice(0, at), after = P.slice(end), text = before + tidy(q.answer) + after, start = !before.trim() || /[.?!“"]\s*$/.test(before);
        const up = (w) => (start ? w[0].toUpperCase() + w.slice(1) : w), full = before + up(tidy(q.answer)) + after;
        const meaning = DEFINES.test(P) && words(P).length > 6;
        const fakes = wrong.filter((w) => meaning || clearlyWrong(q.answer, w, before, after)).map((w) => ({ at, from: up(tidy(q.answer)), to: up(tidy(w)) }));
        if (words(text).length > 2) add({ ...base, kind: "line", passage: "", text: full, fakes: [...fakes, ...slips(full).filter((s) => s.at + s.from.length <= at || s.at >= at + q.answer.length)] });
      }
    });
    const lines = out.filter((q) => q.lesson === L.id).length;
    /* words and their Vietnamese meaning: not more of them than sentences, so that the game stays about sentences */
    const pairs = (L.match ?? []).filter((m) => m.clue && m.answer && low(m.clue) !== low(m.answer)), near = (a, b) => { const x = low(a).split(/[\s,;()/]+/).filter(Boolean), y = low(b).split(/[\s,;()/]+/).filter(Boolean); return x.some((w) => y.includes(w)) && (x.every((w) => y.includes(w)) || y.every((w) => x.includes(w)) || /[,;/]/.test(a + b)); };
    const most = Math.max(5, lines), step = Math.max(1, pairs.length / most);
    pairs.forEach((m, n) => {
      if (Math.floor(n / step) === Math.floor((n - 1) / step) && n) return;
      const others = pairs.filter((o) => low(o.answer) !== low(m.answer) && !near(o.clue, m.clue)).map((o) => tidy(o.answer)), turn = others.length ? (n * 7) % others.length : 0, some = [...others.slice(turn), ...others.slice(0, turn)];
      /* the most tempting ones first: the same first letter or nearly the same length */
      some.sort((a, b) => close(b, m.answer) - close(a, m.answer)); add({ id: `${L.id}-w${n}`, lesson: L.id, image: "", kind: "word", label: tidy(m.clue), text: m.answer, fakes: some.slice(0, 3).map((to) => ({ at: 0, from: tidy(m.answer), to })) });
    });
  }
  return out;
}
const close = (a, b) => (low(a)[0] === low(b)[0] ? 2 : 0) + (Math.abs(a.length - b.length) < 2 ? 1 : 0) + (/\s/.test(a) === /\s/.test(b) ? 1 : 0);
/* the painting as it hangs on the wall: `fake` = the number of a fake, or -1 for the real one. Gives [before, the word, after] */
export const parts = (q, fake = -1) => { const f = q.fakes[fake]; return f ? [q.text.slice(0, f.at), f.to, q.text.slice(f.at + f.from.length)] : [q.text, "", ""]; };
