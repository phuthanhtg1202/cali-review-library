/* Record Quiz Show, Family and Friends 3 Unit 9: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one round of the quiz show; each round runs its own way.
   1 Quiz time!            close-ups of the places, the quiz story, the general structure, quick lines, odd one out, a flash game
   2 Bigger or the biggest? the rule first, built block by block, the Record Podium, all the words on one board, yes or no, spin the wheel
   3 My quiz               the pictures come out of the blur, the structure, the pattern as a table, ask and answer, mystery boxes
   4 nd, nt, mp            spell the words, the chant, the structure, the endings in whole lines, match, guess the word
   5 World records         the four facts first, hear each word before you see it, the structure, the steps, say it in English, what’s missing
   6 Lakes and rivers      a spotlight peek, the rule first, the structure, the steps as a table, put it in order, two teams
   Final round             round recap, the Record Podium for every record, point to it, mixed questions */
(() => {
  /* the unit's own slide: the Record Podium. Three things stand in a row; the class says which is the winner;
     then they move onto gold, silver and bronze steps with the sentence. */
  const B = window.PEA_UNIT.lessons.find((L) => L.builder).builder;
  const RECS = B.pickers[0].options.map((o, i) => ({ label: o.label, pics: o.podium, row: B.rows.find((r) => r.pick[0] === i && r.pick[1] === 1) }));
  const plain = (src) => window.PeaKit.sentence(src);

  function podium(P, ch) {
    const list = ch.big ? RECS : RECS.slice(0, 3);
    P.add(ch, "check", "The Record Podium", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, R = list[k];
      const order = open ? [1, 0, 2] : [2, 0, 1];          /* closed: in a row, mixed; open: silver, gold, bronze */
      const q = plain(R.row.q), a = plain(R.row.a);
      return `<article class="pv-slide pv-podium${open ? " is-open" : ""}">
        <h2 class="pv-podium-q">${P.esc(P.nice(q))}</h2>${P.vi(open ? R.row.aVi : R.row.qVi)}
        <div class="pv-podium-stage">${order.map((i) => `<div class="pv-pstep p${i + 1}">${P.pic(R.pics[i])}${open ? `<span class="pv-medal">${i + 1}</span>` : ""}</div>`).join("")}</div>
        ${open ? `<p class="pv-podium-a">${P.esc(P.nice(a))}</p>` : `<p class="pv-podium-a is-wait">Who wins? <span lang="vi">Ai thắng?</span></p>`}
      </article>`;
    }, (f) => { const R = list[Math.floor(f / 2)]; return f % 2 ? plain(R.row.a) : plain(R.row.q); });
  }

  window.PeaPresent.start({
    chapter: "Round", chapterVi: "Vòng",
    big: "Final round", bigVi: "Vòng chung kết",
    calm: true,
    tints: ["gold", "magenta", "teal", "violet", "cyan", "coral"],
    bigTint: "studio",
    asks: {
      1: ["What’s this place?", "Đây là cảnh gì?"],
      2: ["Is it long or short?", "Nó dài hay ngắn?"],
      3: ["What’s this?", "Đây là gì?"],
      4: ["What’s the end?", "Âm cuối là gì?"],
      5: ["What can you see?", "Em thấy gì?"],
      6: ["Which country is it?", "Đây là nước nào?"],
    },
    teams: [["Gold buzzers", "Đội Chuông Vàng"], ["Silver buzzers", "Đội Chuông Bạc"]],
    flow: {
      1: ["cover", "words:zoom", "story", "structure", "grammar:quick", "odd", "flash"],
      2: ["cover", "grammar-intro", "structure", "grammar-steps", "podium", "board", "yesno", "spin"],
      3: ["cover", "words:reveal", "structure", "grammar:table", "chat", "mystery"],
      4: ["cover", "words:spell", "story", "structure", "grammar-steps:quick", "match", "guess"],
      5: ["cover", "story", "words:listen", "structure", "grammar", "recall", "missing"],
      6: ["cover", "peek", "grammar-intro", "structure", "grammar-steps:table", "order", "teams"],
      big: ["cover", "recap", "podium", "find", "checks", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { gram: "flip", board: "stack" },
      3: { word: "flip" },
      4: { word: "stack", story: "flip" },
      5: { word: "flip", gram: "stack" },
      6: { gram: "flip" },
    },
    kinds: {
      podium(P, ch) { podium(P, ch); },   /* three things on gold, silver and bronze steps: who wins the record? */
    },
    end: "That’s right! You are the quiz champions!", endVi: "Đúng rồi! Các em là nhà vô địch câu đố!",
    home: "Record Quiz Show",
  });
})();
