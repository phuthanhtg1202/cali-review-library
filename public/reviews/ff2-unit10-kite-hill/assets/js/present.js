/* Kite Hill Weather, Family and Friends 2 Unit 10: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a day of the forecast; each day opens in its own way.
   Monday      hear the weather word first, the structure, the pattern table, Billy's sun hat, odd one out, mystery boxes
   Tuesday     act out what to put on, the dress-up slide, block by block, ask and answer, a quick flash
   Wednesday   actions come out of the blur, the steps without questions in between, match, what's missing
   Thursday    spotlight peek, spell the i_e words, whole sentences, guess the word (the teacher picks letters), yes or no
   Friday      the weather report first, times in close-up, dress for the report, put it in order, the questions
   Saturday    the whole week on one board, the structure, block by block, ask and answer, yes or no, two teams
   Sunday      act the words, the story, whole sentences, put it in order, spin the wheel
   Kite day    dress for the weather, a line from every day, two teams, spin, mixed questions */
(() => {
  /* the unit's own slide: here is the weather, what do you put on? A coat or a sun hat on the peg. */
  const CLOTHES = { coat: ["Put on your coat.", "Mặc áo khoác vào.", "coat"], hat: ["Put on your sun hat.", "Đội mũ che nắng.", "sun-hat"] };
  const DAYS = [
    ["sunny", "It’s sunny.", "Trời nắng.", "hat"], ["hot", "It’s hot.", "Trời nóng.", "hat"], ["cold", "It’s cold.", "Trời lạnh.", "coat"],
    ["snowing", "It’s snowing.", "Trời có tuyết.", "coat"], ["raining", "It’s raining.", "Trời đang mưa.", "coat"], ["windy", "It’s windy.", "Trời có gió.", "coat"],
  ];
  const REPORT = [
    ["report-1", "It’s very cold.", "Trời rất lạnh.", "coat"], ["report-2", "It’s raining.", "Trời đang mưa.", "coat"], ["report-3", "It’s hot.", "Trời nóng.", "hat"],
  ];
  const picOf = (n) => `assets/img/${n}.webp`;

  function dressup(P, ch) {
    const list = ch.lesson && ch.lesson.id === "5" ? REPORT : P.shuffle(DAYS).slice(0, ch.big ? 4 : 3);
    P.add(ch, "check", "What do you put on?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [pic, en, viText, right] = list[k];
      return `<article class="pv-slide pv-dress">
        <div class="pv-dress-sky">${P.pic(picOf(pic))}<p class="pv-dress-word">${P.esc(en)}</p></div>
        <div class="pv-text">${P.kicker(`What do you put on? ${k + 1} / ${list.length}`, "Em mặc gì?")}
          ${P.vi(viText)}
          <ul class="pv-pegs">${Object.keys(CLOTHES).map((c) => `<li class="${open ? (c === right ? "is-right" : "is-out") : ""}${open && c === right && ctx.fresh ? " is-new" : ""}">${P.pic(picOf(CLOTHES[c][2]))}<b>${CLOTHES[c][0]}</b><span lang="vi">${CLOTHES[c][1]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">${P.esc(en)} ${CLOTHES[right][0]}</p>` : ""}</div>
      </article>`;
    }, (f) => { const [, en, , right] = list[Math.floor(f / 2)]; return f % 2 ? `${en} ${CLOTHES[right][0]}` : `${en} What do you put on?`; });
  }

  window.PeaPresent.start({
    calm: true,
    chapter: "Day", chapterVi: "Ngày",
    big: "Kite day", bigVi: "Ngày thả diều",
    tints: ["sun", "rain", "snow", "wind", "night", "cloud", "sunset"],
    bigTint: "kite",
    asks: {
      1: ["What’s the weather like?", "Thời tiết thế nào?"],
      2: ["What can you put on?", "Em mặc gì được?"],
      3: ["What are they doing?", "Các bạn đang làm gì?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["When is it?", "Lúc nào vậy?"],
      6: ["What day is it?", "Hôm đó là thứ mấy?"],
      7: ["What do you say?", "Em nói gì?"],
    },
    teams: [["Red kites", "Đội Diều Đỏ"], ["Blue kites", "Đội Diều Xanh"]],
    flow: {
      1: ["cover", "words:listen", "structure", "grammar:table", "story", "odd", "mystery"],
      2: ["cover", "words:act", "dressup", "structure", "grammar", "chat", "flash"],
      3: ["cover", "words:reveal", "structure", "grammar-intro", "grammar-steps", "match", "missing"],
      4: ["cover", "peek", "words:spell", "structure", "grammar:quick", "guess:pick", "yesno"],
      5: ["cover", "story", "words:zoom", "dressup", "structure", "grammar:table", "order", "checks"],
      6: ["cover", "board", "structure", "grammar", "chat", "yesno", "teams"],
      7: ["cover", "words:act", "story", "structure", "grammar:quick", "order", "spin"],
      big: ["cover", "dressup", "recap", "teams", "spin", "checks", "end"],
    },
    layouts: {
      1: { word: "flip", story: "flip" },
      2: { word: "stack", gram: "flip" },
      3: { word: "flip", gintro: "stack" },
      4: { word: "stack", quiz: "flip" },
      5: { story: "stack", quiz: "stack" },
      6: { gram: "stack" },
      7: { word: "flip", gram: "flip" },
    },
    kinds: {
      dressup(P, ch) { dressup(P, ch); },
    },
    end: "The kite is flying high. Great job, weather watchers!", endVi: "Diều bay cao rồi. Các bạn nhỏ xem trời làm tốt lắm!",
    home: "Kite Hill Weather",
  });
})();
