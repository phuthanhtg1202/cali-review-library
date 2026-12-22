/* Festival Lantern Street, Family and Friends 6 Unit 3: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a stall on the festival street; each stall opens in its own way.
   1 The mural plan        the story first, the phrases one by one, quick lines, ask and answer, what’s missing
   2 Festival words        hear four adjectives, odd one out, the rest in close-up, -ous built block by block,
                           guess the word (the teacher picks the letters), spin the wheel
   3 Live from the festival all the reporter’s words on one board, the rule before the words, spell them, the steps,
                           yes or no, mystery boxes
   4 The future parade     close-ups, past or perfect as a pattern table, ask and answer, put it in order, a flash game
   5 Top food festivals    spotlight peek, hear the food words, which festival?, quick lines, match
   6 Festival food words   act half the words, which festival?, the rest come out of the blur, recall, ask and answer, spin
   7 A thank you letter    the letter words blurred then clear, the rule first, the steps, odd one out, yes or no, guess the word
   8 Time to celebrate!    the song board, act the words, fix the sentence, what’s missing, put it in order, the questions
   Lantern street          which festival?, a line from every stall, spin, two teams, mixed questions */
(() => {
  /* the unit's own slide: a festival food or thing, three festival lanterns; which festival is it from? */
  const FEST = {
    kimchi: ["The Kimchi Festival", "Lễ hội Kim chi", "Korea", "red"],
    garlic: ["The Gilroy Garlic Festival", "Lễ hội tỏi Gilroy", "the U.S.A.", "saffron"],
    moon: ["The Moon Festival", "Tết Trung thu", "China", "jade"],
  };
  const FROM = { kimchi: "kimchi", "kimchi-contest": "kimchi", spicy: "kimchi", "garlic-ice-cream": "garlic", "garlic-fries": "garlic", garlic: "garlic", "garlic-demo": "garlic",
    "moon-cakes": "moon", lanterns: "moon", harvest: "moon", filling: "moon" };
  const keyOf = (w) => FROM[String(w.image || "").replace(/^.*\/|\.webp$/g, "")];
  const LAMP = '<svg viewBox="0 0 40 56" aria-hidden="true"><rect x="13" y="2" width="14" height="5" rx="1.5" fill="#2c2418"/><ellipse cx="20" cy="26" rx="17" ry="19"/><path d="M20 7c-7 6-7 32 0 38M20 7c7 6 7 32 0 38M3.5 26h33" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.4"/><rect x="13" y="44" width="14" height="4" rx="1.5" fill="#2c2418"/></svg>';

  function festival(P, ch) {
    const pool = ch.big ? P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c)) : P.wordsOf(ch);
    const seen = new Set();
    const list = P.shuffle(pool.filter((w) => keyOf(w) && !seen.has(w.image) && seen.add(w.image))).slice(0, ch.big ? 4 : 3);
    if (list.length < 2) return;
    P.add(ch, "check", "Which festival?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k], right = keyOf(w);
      return `<article class="pv-slide pv-fest">
        <div class="pv-fest-pic">${P.pic(w.image)}<p class="pv-fest-word">${P.esc(P.nice(w.word))}</p></div>
        <div class="pv-text">${P.kicker(`Which festival? ${k + 1} / ${list.length}`, "Món này ở lễ hội nào?")}
          <p class="pv-ask">Where can you find ${P.esc(P.nice(w.word))}?</p>${P.vi(`Em tìm thấy ${w.vi} ở lễ hội nào?`)}
          <ul class="pv-fest-opts">${Object.keys(FEST).map((f) => `<li class="f-${FEST[f][3]}${open ? (f === right ? " is-right" : " is-out") : ""}${open && f === right && ctx.fresh ? " is-new" : ""}">${LAMP}<b>${FEST[f][0]}</b><span lang="vi">${FEST[f][1]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">${P.esc(P.cap(P.nice(w.word)))}: ${FEST[right][0]}, ${FEST[right][2]}!</p>` : ""}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `${w.word}. ${FEST[keyOf(w)][0]}!` : `${w.word}. Which festival?`; });
  }

  window.PeaPresent.start({
    chapter: "Stall", chapterVi: "Quầy",
    big: "Lantern street", bigVi: "Phố đèn lồng",
    tints: ["lantern", "saffron", "jade", "lotus", "ember", "tea", "moon", "plum"],
    bigTint: "night",
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["What was it like?", "Nó thế nào?"],
      3: ["What can you see at the festival?", "Em thấy gì ở lễ hội?"],
      4: ["Have you ever …?", "Em đã từng … chưa?"],
      5: ["What can you eat there?", "Ở đó em ăn được gì?"],
      6: ["What’s the word?", "Từ này là gì?"],
      7: ["What’s in a letter?", "Lá thư có những phần nào?"],
      8: ["What can you hear in the song?", "Em nghe thấy gì trong bài hát?"],
    },
    teams: [["Lanterns", "Đội Đèn Lồng"], ["Fireworks", "Đội Pháo Hoa"]],
    flow: {
      1: ["cover", "story", "words:reveal", "grammar:quick", "chat", "missing"],
      2: ["cover", "words-a:listen", "odd", "words-b:zoom", "grammar", "guess:pick", "spin"],
      3: ["cover", "board", "grammar-intro", "words:spell", "grammar-steps", "yesno", "mystery"],
      4: ["cover", "words:zoom", "grammar:table", "chat", "order", "flash"],
      5: ["cover", "peek", "words:listen", "festival", "grammar:quick", "match"],
      6: ["cover", "words-a:act", "festival", "words-b:reveal", "recall", "chat", "spin"],
      7: ["cover", "words:reveal", "grammar-intro", "grammar-steps", "odd", "yesno", "guess"],
      8: ["cover", "board", "words:act", "grammar", "missing", "order", "checks"],
      big: ["cover", "festival", "recap", "spin", "teams", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip", quiz: "stack" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip" },
      7: { word: "stack", gram: "stack" },
      8: { word: "flip", gram: "flip" },
    },
    kinds: {
      festival(P, ch) { festival(P, ch); },   /* match a festival food to its festival lantern */
    },
    end: "Every lantern is lit. Happy festival, everyone!", endVi: "Mọi đèn lồng đều sáng. Chúc cả lớp một lễ hội vui vẻ!",
    home: "Festival Lantern Street",
  });
})();
