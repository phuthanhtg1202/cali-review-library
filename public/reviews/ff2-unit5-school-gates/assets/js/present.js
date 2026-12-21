/* School Gates, Family and Friends 2 Unit 5: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a classroom along the corridor, and each room opens its own way.
   1 School subjects      the story first, the subjects acted out, quick lines, ask and answer, what’s missing
   2 Our timetable        hear the days first, the structure, the grammar built block by block, odd one out, spin the wheel
   3 At our school        the rooms come out of the blur, which room?, the structure, yes or no, open the lockers
   4 dr, tr, cr           spell the words, the structure, the sounds as a pattern table, match, guess the word
   5 Our computer room    spotlight peek, hear the words, quick lines, put it in order, a flash game
   6 Around our school    all the things on one board, which room?, the structure, ask and answer, recall
   7 Art Time             close-ups, the phrases one by one, quick lines, odd one out, yes or no
   Our timetable          which room?, a line from every room, two teams, mixed questions */
(() => {
  /* the unit's own slide: a thing from school and three classroom doors; which room is it in? */
  const ROOMS = {
    art: ["the art room", "phòng mỹ thuật", "red"],
    computer: ["the computer room", "phòng máy tính", "blue"],
    field: ["the field", "sân cỏ", "green"],
  };
  const FROM = { art: "art", "art-room": "art", crayons: "art", crayon: "art", "draw-color": "art", computers: "computer", headphones: "computer",
    "computer-room": "computer", "listen-speak": "computer", "reading-room": "computer", "soccer-goals": "field", field: "field" };
  const keyOf = (w) => FROM[String(w.image || "").replace(/^.*\/|\.webp$/g, "")];
  const DOOR = '<svg viewBox="0 0 40 56" aria-hidden="true"><rect x="2" y="2" width="36" height="53" rx="3" fill="#e9e2d0"/><rect class="door" x="6" y="6" width="28" height="49" rx="2"/><rect class="win" x="11" y="11" width="18" height="14" rx="2"/><circle class="knob" cx="28.5" cy="33" r="2.4"/></svg>';

  function room(P, ch) {
    const pool = ch.big ? P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c)) : P.wordsOf(ch);
    const seen = new Set();
    const list = P.shuffle(pool.filter((w) => keyOf(w) && !seen.has(w.image) && seen.add(w.image))).slice(0, ch.big ? 4 : 3);
    if (list.length < 2) return;
    P.add(ch, "check", "Which room?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k], right = keyOf(w);
      return `<article class="pv-slide pv-room">
        <div class="pv-room-pic">${P.pic(w.image)}<p class="pv-room-word">${P.esc(P.nice(w.word))}</p></div>
        <div class="pv-text">
          <p class="pv-ask">Where can you find ${P.esc(P.nice(w.word))}?</p>${P.vi(`Em thấy ${w.vi} ở đâu?`)}
          <ul class="pv-room-opts">${Object.keys(ROOMS).map((r) => `<li class="f-${ROOMS[r][2]}${open ? (r === right ? " is-right" : " is-out") : ""}">${DOOR}<b>${ROOMS[r][0]}</b><span lang="vi">${ROOMS[r][1]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">${P.esc(P.cap(P.nice(w.word)))}: ${ROOMS[right][0]}!</p>` : ""}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `${w.word}. ${P.cap(ROOMS[keyOf(w)][0])}!` : `${w.word}. Which room?`; });
  }

  window.PeaPresent.start({
    chapter: "Room", chapterVi: "Phòng",
    big: "Our timetable", bigVi: "Thời khóa biểu",
    tints: ["red", "yellow", "green", "blue", "orange", "sky", "purple"],
    bigTint: "brick",
    calm: true,
    asks: {
      1: ["What subject is it?", "Đây là môn gì?"],
      2: ["What day is it?", "Đây là thứ mấy?"],
      3: ["Where are we?", "Chúng mình đang ở đâu?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What can you see in the computer room?", "Em thấy gì trong phòng máy tính?"],
      6: ["What do we have here?", "Ở đây có gì?"],
      7: ["What’s this?", "Đây là gì?"],
    },
    teams: [["Pencils", "Đội Bút Chì"], ["Crayons", "Đội Bút Sáp"]],
    flow: {
      1: ["cover", "story", "words:act", "grammar:quick", "chat", "missing"],
      2: ["cover", "words:listen", "structure", "grammar", "odd", "spin"],
      3: ["cover", "words:reveal", "room", "structure", "grammar-steps", "yesno", "mystery"],
      4: ["cover", "words:spell", "structure", "grammar:table", "match", "guess:pick"],
      5: ["cover", "peek", "words:listen", "structure", "grammar:quick", "order", "flash"],
      6: ["cover", "board", "room", "structure", "grammar", "chat", "recall"],
      7: ["cover", "words:zoom", "structure", "grammar:quick", "odd", "yesno"],
      big: ["cover", "room", "recap", "teams", "checks", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "stack" },
      3: { word: "stack" },
      4: { word: "flip", gram: "flip" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip" },
      7: { word: "stack", gram: "flip" },
    },
    kinds: {
      room(P, ch) { room(P, ch); },   /* a school thing and three classroom doors: which room is it in? */
    },
    end: "The timetable is full. Ring the bell: great work, everyone!", endVi: "Thời khóa biểu đã đầy. Rung chuông nào: cả lớp giỏi lắm!",
    home: "School Gates",
  });
})();
