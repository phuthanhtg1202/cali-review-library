/* The Family Quilt, Family and Friends 3 Starter: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one quilt block Grandma sews with the class, and each
   block opens in its own way:
   1 My family         the whole family on one board, who is it to Max?, the story, the structure, the pattern table,
                       point to it, what's missing
   2 Bigger and faster close-ups of the animals, the structure, the grammar built block by block, yes or no,
                       odd one out, spin the wheel
   3 Twelve months     hear each month first, the structure, ask and answer, quick sentences, put it in order,
                       a flash game
   4 Numbers 10 to 100 spell the first half, say it from the Vietnamese, spell the rest, the structure, the rule,
                       its steps, the block's questions, guess the word
   The quilt           every block's pattern, who is it to Max?, mystery squares, mixed questions, two teams, the end */
(() => {
  /* the unit's own slide: a person from the family tree. Who is it to Max (or to Holly, or to Leo)? */
  function whois(P, ch) {
    const fam = (ch.big ? P.CHAPTERS.find((c) => !c.big && c.id === "1") : ch);
    const pool = ((fam && fam.words) || []).filter((w) => w.rel);
    const list = ch.big ? P.shuffle(pool).slice(0, 4) : pool.filter((w) => ["grandma", "uncle", "brother", "cousin"].includes(w.word));
    if (list.length < 2) return;
    const be = (w) => (w.rel === "They" ? "are" : "is"), say = (w) => (w.rel === "They" ? "They’re" : `${w.rel}’s`);
    const whose = (w) => w.who || "Max", word = (w) => w.plural || w.word;
    P.add(ch, "check", "Who is it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      const q = `Who ${be(w)} ${w.rel === "They" ? "they" : w.rel.toLowerCase()} to ${whose(w)}?`;
      return `<article class="pv-slide pv-whois">
        <div class="pv-hoop${open ? " is-open" : ""}">${P.pic(w.image)}</div>
        <div class="pv-text"><p class="pv-ask">${P.esc(q)}</p>${P.vi(`Người này là gì của ${whose(w)}?`)}
          <ul class="pv-who-tree" aria-hidden="true"><li class="is-me">${P.esc(whose(w))}</li><li>${open ? P.esc(word(w)) : "?"}</li></ul>
          ${open ? `<p class="pv-big pv-who-a">${P.esc(`${say(w)} ${whose(w)}’s ${word(w)}.`)}</p>${P.vi(w.vi)}` : ""}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `${say(w)} ${whose(w)}’s ${word(w)}.` : `Who ${be(w)} ${w.rel === "They" ? "they" : w.rel.toLowerCase()} to ${whose(w)}?`; });
  }

  window.PeaPresent.start({
    chapter: "Block", chapterVi: "Ô chăn",
    big: "The quilt", bigVi: "Tấm chăn",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    tints: ["mulberry", "denim", "mustard", "moss"],
    bigTint: "coral",
    asks: {
      1: ["Who is it?", "Đây là ai?"],
      2: ["What animal is it?", "Đây là con vật gì?"],
      3: ["Which month is it?", "Đây là tháng nào?"],
      4: ["What number is it?", "Đây là số mấy?"],
    },
    teams: [["Needles", "Đội Kim"], ["Buttons", "Đội Cúc áo"]],
    flow: {
      1: ["cover", "board", "whois", "story", "structure", "grammar:table", "find", "missing"],
      2: ["cover", "words:zoom", "structure", "grammar", "yesno", "odd", "spin"],
      3: ["cover", "words:listen", "structure", "chat", "grammar:quick", "order", "flash"],
      4: ["cover", "words-a:spell", "recall-a", "words-b:spell", "structure", "grammar-intro", "grammar-steps", "checks", "guess"],
      big: ["cover", "recap", "whois", "mystery", "checks", "teams", "end"],
    },
    layouts: {
      1: { board: "stack", story: "flip", pattern: "stack" },
      2: { word: "flip", gram: "stack" },
      3: { word: "stack", chat: "flip" },
      4: { word: "flip", quiz: "stack" },
    },
    kinds: {
      whois(P, ch) { whois(P, ch); },            /* a family member: who is it to Max? */
    },
    end: "The family quilt is finished. Thank you for sewing with Grandma!", endVi: "Tấm chăn của cả nhà đã xong. Cảm ơn các em đã khâu cùng bà!",
    home: "The Family Quilt",
  });
})();
