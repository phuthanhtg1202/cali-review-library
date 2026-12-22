/* School Gates, Family and Friends 2 Unit 5: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a classroom along the corridor, and each room opens its own way.
   1 School subjects      the story first, the subjects acted out, quick lines, ask and answer, what’s missing
   2 Our timetable        hear the days first, the structure, the grammar built block by block, odd one out, spin the wheel
   3 At our school        the rooms come out of the blur, which room?, the structure, yes or no, open the lockers
   4 dr, tr, cr           spell the words, the structure, the sounds as a pattern table, match, guess the word
   5 Our computer room    spotlight peek, hear the words, quick lines, put it in order, a flash game
   6 Around our school    all the things on one board, which room?, the structure, ask and answer, recall
   7 Art Time             close-ups, the phrases one by one, quick lines, odd one out, yes or no
   Our timetable          the report card (every room on one slide), one review slide per room, which room?, two teams,
                          mixed questions, then the gold star chart ticks every room
   Every room opens on a full-screen picture with an exciting title and today's timetable (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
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
      /* the picture leads the slide (full height when immersive); its word sits with the question */
      return `<article class="pv-slide pv-room">
        ${P.pic(w.image)}
        <div class="pv-text">
          <p class="pv-room-word">${P.esc(P.nice(w.word))}</p>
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
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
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
    /* each room opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-4.webp", title: "Oh no! Whose clothes are these?", titleVi: "Ôi không! Quần áo này của ai vậy?", at: "50% 45%" },
      2: { image: "assets/img/thursday.webp", title: "What do we have today?", titleVi: "Hôm nay mình học môn gì nhỉ?", at: "50% 50%" },
      3: { image: "assets/img/gym.webp", title: "Run, jump and play at school!", titleVi: "Chạy, nhảy và vui chơi ở trường!", at: "50% 45%" },
      4: { image: "assets/img/chant.webp", title: "A crab, a drum and a truck!", titleVi: "Con cua, cái trống và xe tải!", at: "45% 55%" },
      5: { image: "assets/img/computer-room.webp", title: "Headphones on! Let’s listen!", titleVi: "Đeo tai nghe vào! Mình cùng nghe nào!", at: "50% 45%" },
      6: { image: "assets/img/art-room.webp", title: "What’s in the art room?", titleVi: "Trong phòng mỹ thuật có gì nhỉ?", at: "50% 45%" },
      7: { image: "assets/img/artist.webp", title: "Let’s be artists!", titleVi: "Mình cùng làm họa sĩ nào!", at: "55% 40%" },
      big: { image: "assets/img/hero.webp", title: "Ring the bell! Time for school!", titleVi: "Reng reng! Đến giờ vào học rồi!", at: "50% 55%" },
    },
    intro: { title: ["Today’s timetable", "Hôm nay mình học gì"], names: { room: ["Which room?", "Phòng nào?"] } },
    /* the can-do lines that the unit review ticks, one room at a time */
    goals: {
      1: [["I can name six school subjects.", "Em gọi tên được sáu môn học."],
        ["I can ask What do we have on Monday?", "Em hỏi được What do we have on Monday?"]],
      2: [["I can say the days from Monday to Thursday.", "Em nói được các thứ từ thứ Hai đến thứ Năm."],
        ["I can ask When do we have …? and say our or their.", "Em hỏi được When do we have …? và nói được our, their."]],
      3: [["I can name places at school: the gym, the field, the art room.", "Em gọi tên được các nơi ở trường: phòng thể dục, sân cỏ, phòng mỹ thuật."],
        ["I can sing At our school.", "Em hát được bài At our school."]],
      4: [["I can say words with dr, tr and cr.", "Em đọc được các từ có dr, tr và cr."],
        ["I can say the chant: A crab and a drum.", "Em đọc được bài vè: A crab and a drum."]],
      5: [["I can read about a big computer room.", "Em đọc được bài về một phòng máy tính lớn."],
        ["I can say what students can do: listen and speak.", "Em nói được học sinh làm được gì: nghe và nói."]],
      6: [["I can ask What do we have in the art room?", "Em hỏi được What do we have in the art room?"],
        ["I can write days with a capital letter.", "Em viết hoa được chữ cái đầu của các thứ."]],
      7: [["I can talk about my self-portrait: My hair is …", "Em nói được về tranh tự họa của mình: My hair is …"],
        ["I can say My eyes are … and what is in the background.", "Em nói được My eyes are … và những gì có ở phông nền."]],
    },
    review: {
      title: ["Report card: what we learned", "Phiếu học tập: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Gold star chart: I can …", "Bảng sao vàng: em làm được …"],
      done: ["Gold stars for everyone!", "Sao vàng cho cả lớp!"],
      doneImage: "assets/img/our-bags.webp",
    },
    flow: {
      1: ["cover", "intro", "story", "words:act", "grammar:quick", "chat", "missing", "lesson-review"],
      2: ["cover", "intro", "words:listen", "structure", "grammar", "odd", "spin", "lesson-review"],
      3: ["cover", "intro", "words:reveal", "room", "structure", "grammar-steps", "yesno", "mystery", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "grammar:table", "match", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "peek", "words:listen", "structure", "grammar:quick", "order", "flash", "lesson-review"],
      6: ["cover", "intro", "board", "room", "structure", "grammar", "chat", "recall", "lesson-review"],
      7: ["cover", "intro", "words:zoom", "structure", "grammar:quick", "odd", "yesno", "lesson-review"],
      big: ["cover", "review-map", "review", "room", "teams", "checks", "cando", "end"],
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
