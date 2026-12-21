/* Record Quiz Show, Family and Friends 3 Unit 9: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one round of the quiz show; each round runs its own way.
   1 Quiz time!            close-ups of the places, the quiz story, the general structure, quick lines, odd one out, a flash game
   2 Bigger or the biggest? the rule first, built block by block, the Record Podium, all the words on one board, yes or no, spin the wheel
   3 My quiz               the pictures come out of the blur, the structure, the pattern as a table, ask and answer, mystery boxes
   4 nd, nt, mp            spell the words, the chant, the structure, the endings in whole lines, match, guess the word
   5 World records         the four facts first, hear each word before you see it, the structure, the steps, say it in English, what’s missing
   6 Lakes and rivers      a spotlight peek, the rule first, the structure, the steps as a table, put it in order, two teams
   Final round             the scoreboard (every round on one slide), one review slide per round, the Record Podium for every
                           record, point to it, mixed questions, then the champion's card ticks every round
   Every round opens on a full-screen picture with an exciting title and today's quiz plan (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive).
   The Record Podium keeps its three pictures on the steps (a grid of pictures, not one picture beside words). */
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
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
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
    /* each round opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-2.webp", title: "What’s the highest mountain in the world?", titleVi: "Ngọn núi nào cao nhất thế giới?", at: "45% 45%" },
      2: { image: "assets/img/sandcastle-1.webp", title: "Whose sandcastle is the biggest?", titleVi: "Lâu đài cát của ai to nhất?", at: "50% 55%" },
      3: { image: "assets/img/song.webp", title: "Can you guess the answer?", titleVi: "Em đoán được đáp án không?", at: "50% 45%" },
      4: { image: "assets/img/chant-1.webp", title: "Camping under the stars!", titleVi: "Cắm trại dưới bầu trời sao!", at: "55% 50%" },
      5: { image: "assets/img/old.webp", title: "Wow! How old is it?", titleVi: "Ồ! Nó bao nhiêu tuổi rồi?", at: "45% 45%" },
      6: { image: "assets/img/wide.webp", title: "Which lake is the biggest?", titleVi: "Hồ nào lớn nhất?", at: "30% 50%" },
      big: { image: "assets/img/hero.webp", title: "Final round! Press your buzzer!", titleVi: "Vòng chung kết! Bấm chuông nào!", at: "50% 50%" },
    },
    intro: { title: ["Today’s quiz plan", "Hôm nay mình học gì"], names: { podium: ["Record Podium", "Bục kỷ lục"] } },
    /* the can-do lines that the unit review ticks, one round at a time */
    goals: {
      1: [["I can name places in nature: lake, mountain, waterfall, ocean.", "Em gọi tên được cảnh thiên nhiên: hồ, núi, thác nước, đại dương."],
        ["I can ask What’s the highest mountain in the world?", "Em hỏi được What’s the highest mountain in the world?"]],
      2: [["I can compare two things: bigger than, longer than.", "Em so sánh được hai thứ: bigger than, longer than."],
        ["I can say the winner: the fastest, the biggest.", "Em nói được ai nhất: the fastest, the biggest."]],
      3: [["I can ask What’s the slowest animal? and answer A monkey!", "Em hỏi được What’s the slowest animal? và trả lời A monkey!"],
        ["I can sing the quiz song.", "Em hát được bài hát đố vui."]],
      4: [["I can read words that end in nd, nt and mp.", "Em đọc được từ có âm cuối nd, nt và mp."],
        ["I can say the chant with hand, tent and lamp.", "Em đọc được bài đồng dao với hand, tent và lamp."]],
      5: [["I can read four amazing world records.", "Em đọc được bốn kỷ lục thế giới thú vị."],
        ["I can say how long or how old: 4,000 miles long, 5,500 years old.", "Em nói được dài bao nhiêu, bao nhiêu tuổi: 4,000 miles long, 5,500 years old."]],
      6: [["I can ask What’s the biggest lake in Spain?", "Em hỏi được What’s the biggest lake in Spain?"],
        ["I can say how often: always, sometimes, never.", "Em nói được mức độ thường xuyên: always, sometimes, never."]],
    },
    review: {
      title: ["Scoreboard: what we learned", "Bảng điểm: chúng mình đã học gì"],
      prompt: ["Buzz in and name them!", "Bấm chuông và gọi tên nào!"],
      cando: ["Champion’s card: I can …", "Thẻ nhà vô địch: em làm được …"],
      done: ["Quiz champions!", "Nhà vô địch đố vui!"],
      doneImage: "assets/img/high.webp",
    },
    teams: [["Gold buzzers", "Đội Chuông Vàng"], ["Silver buzzers", "Đội Chuông Bạc"]],
    flow: {
      1: ["cover", "intro", "words:zoom", "story", "structure", "grammar:quick", "odd", "flash", "lesson-review"],
      2: ["cover", "intro", "grammar-intro", "structure", "grammar-steps", "podium", "board", "yesno", "spin", "lesson-review"],
      3: ["cover", "intro", "words:reveal", "structure", "grammar:table", "chat", "mystery", "lesson-review"],
      4: ["cover", "intro", "words:spell", "story", "structure", "grammar-steps:quick", "match", "guess", "lesson-review"],
      5: ["cover", "intro", "story", "words:listen", "structure", "grammar", "recall", "missing", "lesson-review"],
      6: ["cover", "intro", "peek", "grammar-intro", "structure", "grammar-steps:table", "order", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "podium", "find", "checks", "cando", "end"],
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
