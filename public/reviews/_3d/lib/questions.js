/* Questions for a 3D game, from any unit's review-games-data.js (window.PEA_REVIEW_GAMES).
   Uses "trail" (mc, tf) and "fill" (choose the word); both become one shape:
   { id, lesson, kind, prompt, options, answer, hint, passage, image } */
export const shuffle = (list) => {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

/* "What sport is this?" cannot be answered without its picture, and some units still have blank placeholders. */
const PICTURE = /^(true or false: )?(this|these|what( \w+)? (is|are) (this|these))\b/i;
export const needsPicture = (q) => !!q.image && !/_{2,}/.test(q.prompt) && !q.passage && PICTURE.test(q.prompt);

export function readQuestions(data, { lessons = null, kinds = ["mc", "tf", "fill"] } = {}) {
  const out = [];
  for (const L of data?.lessons || []) {
    if (lessons && !lessons.includes(L.id)) continue;
    const add = (q, kind, i) => {
      const options = [...new Set(q.options || [])];
      if (kinds.includes(kind) && options.length >= 2 && options.includes(q.answer)) out.push({
        id: q.id || `${L.id}-${kind}-${i}`, lesson: L.id, kind, prompt: q.prompt, options, answer: q.answer,
        hint: q.hint || "", passage: q.passage || "", image: q.image || "",
      });
    };
    (L.trail || []).forEach((q, i) => add(q, q.mode, i));
    (L.fill || []).forEach((q, i) => add(q, "fill", i));
  }
  return out;
}

/* A deck never repeats a question until all have been seen; a missed question comes back `gap` draws later. */
export function createDeck(questions, { gap = 4 } = {}) {
  if (!questions.length) throw new Error("This unit has no questions the game can use.");
  let pile = shuffle(questions);
  const again = [];
  let drawn = 0, last = null;
  return {
    draw() {
      drawn++;
      const k = again.findIndex((x) => x.at <= drawn);
      let q = k >= 0 ? again.splice(k, 1)[0].q : null;
      if (!q) {
        if (!pile.length) { pile = shuffle(questions); if (pile.length > 1 && pile[0] === last) pile.push(pile.shift()); }
        q = pile.shift();
      }
      last = q;
      return { ...q, options: q.kind === "tf" ? ["True", "False"] : shuffle(q.options) };
    },
    missed(q) {
      const original = questions.find((x) => x.id === q.id);
      if (original && !again.some((x) => x.q.id === q.id)) again.push({ q: original, at: drawn + gap });
    },
  };
}
