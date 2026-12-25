/* Ground Control, Family and Friends 6 Unit 11: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one console at mission control, and each console
   opens in its own way:
   1 The dolphin on the beach   the story first, the phrases come out of the blur, the structure, quick sentences,
                                ask and answer, what's missing
   2 Space words                spell the first half, odd one out, act the rest, the structure, the pattern table,
                                match, spin the wheel
   3 The reporter's questions   every word on one board, the structure, built block by block, relay the message,
                                put it in order, mystery boxes
   4 At the space show          act the words, the structure, the rule, its steps, relay the message, yes or no, two teams
   5 Dreaming in a spaceship    a spotlight peek, the poem verse by verse (real or a dream?), close-ups of the words,
                                the structure, quick sentences, say it from the Vietnamese, a flash game
   6 Life as an astronaut       hear the first half, the listening lines with their gaps, the rest from the blur,
                                the structure, the pattern table, ask and answer, guess the word (the teacher picks)
   7 In the sky                 hear each simile, Lisa's poem (night or day?), the structure, built block by block,
                                the writing notes for Sam and the stars, point to it, guess the word
   Splashdown                   every console on one slide, one review slide per console, relay the message, spin,
                                mixed questions, two teams, then the can-do list and the splashdown
   Every console opens on a full-screen picture with an exciting title and today's plan, ends with its own review,
   and every picture-led slide shows its picture full height beside the words (immersive).
   The poems and the listening lines are short versions written for this review: the book's own texts and recordings
   are on Student Book pages 112–114. */
(() => {
  const img = (n) => `assets/img/${n}.webp`;

  /* the unit's own slide: a radio message comes in from space. Which line reports it correctly?
     The teacher taps the class's choice: a wrong one goes grey, the right one opens the answer. */
  const RELAY = {
    3: [
      ["“Where are you?”", "Anh ở đâu?", "He asked him where he was.", ["He asked him where was he.", "He asked him where is he."], "interview"],
      ["“Why are you in space?”", "Vì sao anh ở trên vũ trụ?", "He asked him why he was in space.", ["He asked him why was he in space.", "He asked him why he is in space?"], "research"],
      ["“What do you do every day?”", "Hằng ngày anh làm gì?", "He asked him what he did every day.", ["He asked him what did he do every day.", "He asked him what he does do every day."], "satellite"],
      ["“When are you landing?”", "Khi nào anh hạ cánh?", "He asked him when he was landing.", ["He asked him when was he landing.", "He asked him when are you landing."], "landing"],
    ],
    4: [
      ["“Turn off your cell phones!”", "Tắt điện thoại đi!", "She told us to turn off our cell phones.", ["She told us turn off our cell phones.", "She told to us turn off your cell phones."], "turn-off"],
      ["“Please leave quietly.”", "Làm ơn ra về nhẹ nhàng.", "He asked them to leave quietly.", ["He asked them leave quietly.", "He asked to them to leave quietly."], "leave"],
      ["“Don’t touch my computer!”", "Đừng chạm vào máy tính của tôi!", "He told me not to touch his computer.", ["He told me don’t touch his computer.", "He told me to touch his computer."], "touch"],
      ["“Please take your seats quietly.”", "Làm ơn ngồi vào chỗ thật yên lặng.", "She asked us to take our seats quietly.", ["She asked us take our seats quietly.", "She told us not to take our seats."], "quietly"],
    ],
  };
  const KEYS = ["A", "B", "C"];
  function relay(P, ch) {
    const src = ch.big ? [RELAY[3][0], RELAY[4][2], RELAY[3][3], RELAY[4][1]] : RELAY[ch.id];
    if (!src) return;
    const rounds = src.map(([said, saidVi, right, wrong, pic]) => ({ said, saidVi, right, pic: img(pic), opts: P.shuffle([right, ...wrong]) }));
    const M = P.misses();
    let at = 0;
    const t = P.tap((arg) => { const k = Math.floor(at / 2), r = rounds[k]; if (r.opts[Number(arg)] === r.right) { M.clear(k); P.redraw(at + 1); } else M.add(k, Number(arg)); });
    P.add(ch, "check", "Relay the message", rounds.length * 2, (ctx) => {
      at = ctx.f;
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k];
      return `<article class="pv-slide pv-relay">
        ${P.pic(r.pic)}
        <div class="pv-text">${P.kicker(`Relay the message ${k + 1} / ${rounds.length}`, "Chuyển lời tin nhắn")}
          <p class="pv-radio"><span class="pv-radio-dot" aria-hidden="true"></span>Message from space <span lang="vi">Tin từ vũ trụ</span></p>
          <p class="pv-said">${P.esc(P.nice(r.said))}</p>${P.vi(r.saidVi)}
          <ol class="pv-relay-opts" data-hold>${r.opts.map((o, j) => {
            const miss = M.of(k).has(j), win = open && o === r.right;
            return `<li class="${miss ? "is-miss" : ""}${win ? " is-right" : ""}${open && !win ? " is-out" : ""}"${open || miss ? "" : t(j, o)}><b>${KEYS[j]}</b><span>${P.esc(P.nice(o))}</span></li>`;
          }).join("")}</ol>
          ${open ? `<p class="pv-verdict is-yes">Relayed! ${P.esc(P.nice(r.right))}</p>` : P.vi(M.of(k).size ? "Thử lại nào!" : "Câu nào tường thuật đúng?")}</div>
      </article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)]; return f % 2 ? r.right : `${r.said} Which one reports it?`; });
  }

  /* the book's reading: a poem, one verse a slide (the English, then its Vietnamese), then the clues: real or a dream? */
  const CHOICE = { dream: ["A dream", "Mơ"], real: ["Real", "Thật"], night: ["At night", "Ban đêm"], day: ["In the day", "Ban ngày"] };
  function poem(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    R.paras.forEach((p, k) => {
      P.add(ch, "story", `Verse ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-verse">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${R.title}: verse ${k + 1} / ${R.paras.length}`, `${R.titleVi}: khổ ${k + 1}`)}
          <p class="pv-poem">${P.esc(P.nice(p.en)).replace(/\n/g, "<br>")}</p>
          ${ctx.f ? `<p class="pv-poem-vi" lang="vi">${P.esc(p.vi).replace(/\n/g, "<br>")}</p>` : ""}</div>
      </article>`, () => p.en.replace(/\n/g, " "));
    });
    const kinds = [...new Set(R.clues.map((c) => c[2]))], M = P.misses();
    let at = 0;
    const t = P.tap((arg) => { const k = Math.floor(at / 2); if (arg === R.clues[k][2]) { M.clear(k); P.redraw(at + 1); } else M.add(k, arg); });
    const ask = kinds.includes("dream") ? ["Real or a dream?", "Thật hay mơ?"] : ["At night or in the day?", "Ban đêm hay ban ngày?"];
    P.add(ch, "check", ask[0], R.clues.length * 2, (ctx) => {
      at = ctx.f;
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, v, ans] = R.clues[k];
      return `<article class="pv-slide pv-clue">
        ${P.pic(R.paras[Math.min(k, R.paras.length - 1)].image)}
        <div class="pv-text">${P.kicker(`${ask[0]} ${k + 1} / ${R.clues.length}`, ask[1])}
          <p class="pv-said">${P.esc(P.nice(en))}</p>${P.vi(v)}
          <ul class="pv-clue-opts" data-hold>${kinds.map((kd) => `<li class="${M.of(k).has(kd) ? "is-miss" : ""}${open && kd === ans ? " is-right" : ""}${open && kd !== ans ? " is-out" : ""}"${open || M.of(k).has(kd) ? "" : t(kd, CHOICE[kd][0])}><b>${CHOICE[kd][0]}</b><span lang="vi">${CHOICE[kd][1]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">${CHOICE[ans][0]}!</p>` : ""}</div>
      </article>`;
    }, (f) => { const c = R.clues[Math.floor(f / 2)]; return f % 2 ? `${CHOICE[c[2]][0]}!` : `${c[0]} ${ask[0]}`; });
  }

  /* the book's listening: each line with its gap; the class says the missing word, the teacher taps it, then it opens */
  function listengaps(P, ch) {
    const N = ch.L && ch.L.listening;
    if (!N) return;
    const bank = [...new Set(N.lines.map((l) => l.answer))];
    const rounds = N.lines.map((l) => ({ l, opts: P.shuffle([l.answer, ...P.shuffle(bank.filter((b) => b !== l.answer)).slice(0, 2)]) }));
    const M = P.misses();
    let at = 0;
    const t = P.tap((arg) => { const k = Math.floor(at / 2); if (rounds[k].opts[Number(arg)] === rounds[k].l.answer) { M.clear(k); P.redraw(at + 1); } else M.add(k, Number(arg)); });
    P.add(ch, "check", "Listen for the missing word", rounds.length * 2, (ctx) => {
      at = ctx.f;
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k];
      const text = P.esc(P.nice(r.l.line)).replace("___", open ? `<b class="pv-gap is-open">${P.esc(r.l.answer)}</b>` : '<b class="pv-gap">?</b>');
      return `<article class="pv-slide pv-gaps">
        ${P.pic(r.l.image)}
        <div class="pv-text">${P.kicker(`Listen: line ${k + 1} / ${rounds.length}`, "Nghe tìm từ còn thiếu")}
          <p class="pv-said">${text}</p>
          <ul class="pv-gap-opts" data-hold>${r.opts.map((o, j) => `<li class="${M.of(k).has(j) ? "is-miss" : ""}${open && o === r.l.answer ? " is-right" : ""}${open && o !== r.l.answer ? " is-out" : ""}"${open || M.of(k).has(j) ? "" : t(j, o)}>${P.esc(o)}</li>`).join("")}</ul>
          ${P.vi(open ? "Nghe lại và đọc to cả câu." : "Nghe và chọn từ còn thiếu.")}</div>
      </article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)]; return f % 2 ? r.l.line.replace("___", r.l.answer) : r.l.line.replace("___", "…"); });
    P.add(ch, "check", "Listen in class", 1, () => `<article class="pv-slide pv-gaps-book">
        ${P.pic(N.image)}
        <div class="pv-text">${P.kicker("The book’s recording", "Bài nghe trong sách")}
          <p class="pv-said">${P.esc(P.nice(N.listen))}</p>${P.vi(N.listenVi)}</div>
      </article>`, () => N.listen);
  }

  /* the book's writing: notes first (each picture's notes), then the notes become a sentence; then the whole story */
  function notes(P, ch) {
    const T = ch.L && ch.L.writing;
    if (!T) return;
    T.pictures.forEach((p, k) => {
      P.add(ch, "story", `Picture ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-notes">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${T.title}: picture ${k + 1} / ${T.pictures.length}`, `${T.titleVi}: tranh ${k + 1}`)}
          <ul class="pv-note-list">${p.notes.map((n) => `<li>${P.esc(P.nice(n))}</li>`).join("")}</ul>
          ${ctx.f ? `<p class="pv-said">${P.esc(P.nice(p.line))}</p>${P.vi(p.vi)}` : P.vi("Nhìn ghi chú. Em nói thành câu nhé!")}</div>
      </article>`, (f) => (f ? p.line : p.notes.join(". ")));
    });
    const all = T.pictures.map((p) => p.line).join(" "), n = all.split(/\s+/).length;
    P.add(ch, "story", "Our story", 1, () => `<article class="pv-slide pv-story-all">
        <div class="pv-text">${P.kicker(T.title, T.titleVi)}
          <p class="pv-said">${P.esc(P.nice(all))}</p>
          <p class="pv-count-words">${n} words <span lang="vi">${n} từ · cần từ 20 từ trở lên</span></p></div>
      </article>`, () => all);
  }

  window.PeaPresent.start({
    chapter: "Console", chapterVi: "Bàn điều khiển",
    big: "Splashdown", bigVi: "Đáp xuống biển",
    calm: true,
    immersive: true,
    tints: ["mint", "violet", "rose", "ocean", "sun", "lime", "coral"],
    bigTint: "night",
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["What can you see in space?", "Em thấy gì ngoài vũ trụ?"],
      3: ["What is it?", "Đây là gì?"],
      4: ["What did they tell us to do?", "Họ bảo chúng mình làm gì?"],
      5: ["What can you see in the dream?", "Em thấy gì trong giấc mơ?"],
      6: ["What’s the word?", "Từ này là gì?"],
      7: ["What is it like?", "Nó giống cái gì?"],
    },
    covers: {
      1: { image: img("story-2"), title: "It isn’t a shark. It’s a dolphin!", titleVi: "Không phải cá mập. Là cá heo!", at: "50% 45%" },
      2: { image: img("shooting-star"), title: "Look up! Make a wish!", titleVi: "Nhìn lên kìa! Ước đi!", at: "50% 40%" },
      3: { image: img("interview"), title: "Live from the space station!", titleVi: "Trực tiếp từ trạm không gian!", at: "50% 40%" },
      4: { image: img("touch"), title: "Don’t touch the machine!", titleVi: "Đừng chạm vào máy!", at: "50% 45%" },
      5: { image: img("spaceship"), title: "Was it real, or only a dream?", titleVi: "Thật hay chỉ là giấc mơ?", at: "50% 45%" },
      6: { image: img("launch"), title: "Would you fly into space?", titleVi: "Em có muốn bay vào vũ trụ không?", at: "50% 45%" },
      7: { image: img("stars-jewels"), title: "Stars like silver jewels!", titleVi: "Sao lấp lánh như châu báu bạc!", at: "50% 40%" },
      big: { image: img("splashdown"), title: "Can we bring the crew home?", titleVi: "Mình có đưa phi hành đoàn về nhà được không?", at: "50% 45%" },
    },
    intro: {
      title: ["Today’s mission", "Nhiệm vụ hôm nay"],
      names: { relay: ["Relay the message", "Chuyển lời tin nhắn"] },
      book: { poem: "reading", listengaps: "listen", notes: "writing" },
    },
    goals: {
      1: [["I can tell the story of the dolphin on the beach.", "Em kể được câu chuyện chú cá heo trên bãi biển."],
        ["I can say It isn’t a shark. It’s a dolphin! and We must …", "Em nói được It isn’t a shark. It’s a dolphin! và We must …"]],
      2: [["I can name eight space words.", "Em gọi tên được tám từ về không gian."],
        ["I can use come back, come in, come out and come over.", "Em dùng được come back, come in, come out và come over."]],
      3: [["I can report Wh- questions: He asked him where he was.", "Em tường thuật được câu hỏi Wh-: He asked him where he was."],
        ["I can put the person before the verb in a reported question.", "Em đặt người trước động từ trong câu hỏi tường thuật."]],
      4: [["I can report commands: She told us to turn off our phones.", "Em tường thuật được mệnh lệnh: She told us to turn off our phones."],
        ["I can report requests with asked … to and Don’t with not to.", "Em tường thuật được lời nhờ với asked … to, và Don’t với not to."]],
      5: [["I can read a poem about a dream of space.", "Em đọc được bài thơ về giấc mơ vũ trụ."],
        ["I can find clues: real or a dream?", "Em tìm được manh mối: thật hay mơ?"]],
      6: [["I can use eight new words from the poem.", "Em dùng được tám từ mới trong bài thơ."],
        ["I can say if I would like to be an astronaut, and why.", "Em nói được em có muốn làm phi hành gia không, và vì sao."]],
      7: [["I can make similes with like and as … as.", "Em đặt được câu so sánh với like và as … as."],
        ["I can write a story from three pictures, 20 words or more.", "Em viết được câu chuyện từ ba bức tranh, từ 20 từ trở lên."]],
    },
    review: {
      title: ["Mission check: what we learned", "Kiểm tra nhiệm vụ: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Flight check: I can …", "Kiểm tra bay: em làm được …"],
      done: ["Parachutes open … splashdown!", "Dù bung … đáp xuống biển!"],
      doneImage: img("splashdown"),
    },
    teams: [["Comets", "Đội Sao Chổi"], ["Rockets", "Đội Tên Lửa"]],
    flow: {
      1: ["cover", "intro", "story", "words:reveal", "structure", "grammar:quick", "chat", "missing", "lesson-review"],
      2: ["cover", "intro", "words-a:spell", "odd", "words-b:act", "structure", "grammar:table", "match", "spin", "lesson-review"],
      3: ["cover", "intro", "board", "structure", "grammar", "relay", "order", "mystery", "lesson-review"],
      4: ["cover", "intro", "words:act", "structure", "grammar-intro", "grammar-steps", "relay", "yesno", "teams", "lesson-review"],
      5: ["cover", "intro", "peek", "poem", "words:zoom", "structure", "grammar:quick", "recall", "flash", "lesson-review"],
      6: ["cover", "intro", "words-a:listen", "listengaps", "words-b:reveal", "structure", "grammar:table", "chat", "guess:pick", "lesson-review"],
      7: ["cover", "intro", "words:listen", "poem", "structure", "grammar", "notes", "find", "guess", "lesson-review"],
      big: ["cover", "review-map", "review", "relay", "spin", "checks", "teams", "cando", "end"],
    },
    layouts: {
      1: { story: "stack", word: "flip" },
      2: { word: "stack", pattern: "flip" },
      3: { board: "stack", gram: "flip" },
      4: { word: "flip", quiz: "stack" },
      5: { word: "stack", story: "flip" },
      6: { word: "flip", pattern: "stack" },
      7: { word: "stack", gram: "flip" },
    },
    kinds: {
      relay(P, ch) { relay(P, ch); },          /* a radio message from space: which line reports it correctly? */
      poem(P, ch) { poem(P, ch); },            /* the reading: the poem verse by verse, then real or a dream? */
      listengaps(P, ch) { listengaps(P, ch); },/* the listening: the missing word in each line */
      notes(P, ch) { notes(P, ch); },          /* the writing: notes, then sentences, then the whole story */
    },
    end: "Splashdown! The crew is home. Great work, Ground Control!", endVi: "Đáp xuống biển an toàn! Phi hành đoàn đã về. Đội điều khiển làm tốt lắm!",
    home: "Ground Control",
  });
})();
