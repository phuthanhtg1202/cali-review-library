/* Homework Desktop, Family and Friends 4 Unit 10: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a window on Holly's computer; each window runs its own way.
   1 Computers          hear half the words before seeing them, the first photo of the story, close-ups of the rest, the rest
                        of the story, the whole story, the structure, quick lines, odd one out, a flash game
   2 I have done it!    out of the printer (what has happened?), act the sentences out, the structure, the grammar block by
                        block, sentences in order, mystery boxes
   3 Have you …?        every job on one board, Ryan's chart (has he or hasn't he?), the structure, the grammar as a pattern
                        table, ask and answer as a chat, the song (tap the words you hear), spin the wheel
   4 ur and ir          spell the words with gaps, the chant (tap the ur and ir words), the structure, the rule as a
                        pattern table, guess the word, match
   5 Sending an email   a spotlight peek, the words out of the blur, the email steps one by one (the reading), the structure,
                        the grammar, yes or no, what’s missing
   6 How I use a computer  each word on its own, the video calls (hear first, then pick), the structure, the grammar block by
                        block, notes to a sentence (the writing), say it from the Vietnamese, two teams
   Print room           every window on one slide, one review slide per window, out of the printer again, spin, two teams,
                        mixed questions, then the homework checklist ticks every window
   Every window opens on a full-screen picture with an exciting title and today's plan, ends with its own review, and every
   picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hear = (P, text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="hd-hear" data-hd-say="${P.esc(P.K.plain(text))}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-hd-say]");
    if (b) { e.stopPropagation(); window.PeaKit.say(b.dataset.hdSay, { rate: 0.8 }); }
  }, true);

  /* the unit's own slide: a sheet slides out of the printer; the class says what has been done before the line shows */
  function printout(P, ch) {
    const L2 = P.K.lesson("2"); if (!L2) return;
    const list = ch.big ? L2.words.slice(3, 6) : L2.words.slice(0, 4);
    P.add(ch, "check", "Out of the printer", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      return `<article class="pv-slide pv-printout">
        ${P.pic(w.image)}
        <div class="pv-text"><p class="hd-printer" aria-hidden="true"><span class="hd-slot"></span><span class="hd-paper${ctx.fresh ? " is-new" : ""}"></span></p>
          <p class="pv-ask">${P.esc("What has happened? Say it!")}</p>${P.vi("Chuyện gì đã xảy ra? Nói đi nào!")}
          ${open ? `<p class="hd-print-line">${P.esc(P.nice(w.word))}</p>${P.vi(w.vi)}<p class="hd-print-long">${P.esc(P.nice(w.model))}</p>`
            : `<p class="hd-hint">${P.esc("Use have or has: I’ve … / She’s …")}</p>${P.vi("Dùng have hoặc has: I’ve … / She’s …")}`}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 === 0 ? "What has happened?" : w.word; });
  }

  /* Ryan's chart: has he or hasn't he? A tap on the right answer moves on; a wrong one goes grey */
  function chores(P, ch) {
    const list = P.K.data.chores || []; if (!list.length) return;
    const M = P.misses();
    P.add(ch, "check", "Ryan’s chart", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, c = list[k], miss = M.of(k);
      const pick = P.tap((arg) => { if ((arg === "yes") === c.ok) { M.clear(k); P.redraw(ctx.f + 1); } else M.add(k, arg); });
      const a = c.ok ? `Yes, he has. He’s ${c.done} ${c.thing}.` : `No, he hasn’t. He hasn’t ${c.done} ${c.thing}.`;
      const seen = (i) => i < k || (i === k && open);
      return `<article class="pv-slide pv-chores">
        ${P.pic(c.image)}
        <div class="pv-text"><ul class="hd-chart" aria-label="Ryan’s chart">${list.map((x, i) => `<li class="${i === k ? "is-now" : ""}${seen(i) ? (x.ok ? " is-ok" : " is-no") : ""}"><span aria-hidden="true">${seen(i) ? (x.ok ? "✓" : "✗") : ""}</span>${P.esc(x.label)}</li>`).join("")}</ul>
          <p class="pv-ask">${P.esc(`Has Ryan ${c.done} ${c.thing}?`)}</p>${P.vi(`Ryan ${c.vi} chưa?`)}
          ${open ? `<p class="hd-answer${c.ok ? " is-ok" : " is-no"}">${P.esc(P.nice(a))}</p>${P.vi(c.ok ? `Rồi. Bạn ấy ${c.vi} rồi.` : `Chưa. Bạn ấy chưa ${c.vi}.`)}`
            : `<p class="hd-choices"><span class="hd-choice${miss.has("yes") ? " is-miss" : ""}"${pick("yes", "Yes, he has")}>${P.esc("Yes, he has.")}</span><span class="hd-choice${miss.has("no") ? " is-miss" : ""}"${pick("no", "No, he hasn’t")}>${P.esc(P.nice("No, he hasn’t."))}</span></p>`}</div>
      </article>`;
    }, (f) => { const c = list[Math.floor(f / 2)]; return f % 2 === 0 ? `Has Ryan ${c.done} ${c.thing}?` : c.ok ? `Yes, he has. He’s ${c.done} ${c.thing}.` : `No, he hasn’t. He hasn’t ${c.done} ${c.thing}.`; });
  }

  /* the song from the book: title, page, and the words to tap when they are sung */
  function song(P, ch) {
    const S = ch.L && ch.L.song; if (!S) return;
    const lit = new Set();
    P.add(ch, "story", "Song", 2, (ctx) => {
      const t = P.tap((arg) => { lit.add(arg); P.redraw(); });
      return `<article class="pv-slide pv-song">
        <div class="pv-text hd-player"><p class="hd-disc" aria-hidden="true"></p>
          <p class="hd-song-title">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
          <p class="hd-page">${P.esc(`Student Book page ${S.page}`)}</p>
          ${ctx.f === 0 ? `<p class="hd-hint">${P.esc("Open the book. Listen and sing!")}</p>${P.vi("Mở sách. Nghe và hát nào!")}`
            : `<p class="hd-hint">${P.esc("Tap a word when you hear it.")}</p>${P.vi("Nghe thấy từ nào thì chạm vào từ đó.")}
              <p class="hd-words">${(S.listenFor || []).map((w) => `<span class="hd-word${lit.has(w) ? " is-lit" : ""}"${t(w, w)}>${P.esc(P.nice(w))}</span>`).join("")}</p>`}</div>
      </article>`;
    }, (f) => (f === 0 ? S.title : ""));
  }

  /* the chant: one line at a time, the ur and ir words light up when tapped */
  function chant(P, ch) {
    const c = ch.L && ch.L.chant; if (!c) return;
    const lines = P.nice(c.en).split(/(?<=\.)\s+/), lit = new Set();
    P.add(ch, "story", "Chant", lines.length + 1, (ctx) => {
      const t = P.tap((arg) => { lit.add(arg); P.redraw(); });
      const shown = ctx.f >= lines.length ? lines : lines.slice(0, ctx.f + 1);
      const word = (wd, key) => (/(ur|ir)/i.test(wd) ? `<span class="hd-sound${lit.has(key) ? " is-lit" : ""}"${t(key, wd)}>${P.esc(wd)}</span>` : P.esc(wd));
      return `<article class="pv-slide pv-chant">
        <div class="pv-text hd-rec"><p class="hd-rec-h">${P.esc("Say the chant")} <span lang="vi">Đọc bài vè</span></p>
          ${shown.map((ln, i) => `<p class="hd-chant-line">${ln.split(/(\s+)/).map((wd, j) => (wd.trim() ? word(wd, `${i}-${j}`) : wd)).join("")}</p>`).join("")}
          ${ctx.f >= lines.length ? `${P.vi(c.vi)}<p class="hd-hint">${P.esc("Tap every word with ur or ir.")}</p>` : hear(P, lines[ctx.f])}</div>
      </article>`;
    }, (f) => (f < lines.length ? lines[f] : c.en));
  }

  /* the reading: what is an email, one step a slide (English, then the Vietnamese), then Holly's email */
  function email(P, ch) {
    const R = ch.L && ch.L.reading; if (!R) return;
    const paras = R.paras, Lt = R.letter;
    P.add(ch, "story", "Reading", paras.length * 2 + 1, (ctx) => {
      if (ctx.f >= paras.length * 2) {
        return `<article class="pv-slide pv-email pv-read">
          <div class="pv-text"><div class="hd-mail"><p class="hd-mail-row"><b>To</b> ${P.esc(Lt.to)}</p><p class="hd-mail-row"><b>Subject</b> ${P.esc(P.nice(Lt.subject))}</p>
            <div class="hd-mail-body">${Lt.lines.map(([en]) => `<p>${P.esc(P.nice(en))}</p>`).join("")}</div><p class="hd-mail-att">+ robin photo</p></div>
            ${hear(P, Lt.lines.map(([en]) => en).join(" "))}</div></article>`;
      }
      const k = Math.floor(ctx.f / 2), s = paras[k];
      return `<article class="pv-slide pv-email">
        ${P.pic(s.image)}
        <div class="pv-text"><p class="hd-step-no">${P.esc(s.tag)}</p><p class="hd-step-text">${P.esc(P.nice(s.en))}</p>
          ${ctx.f % 2 === 1 ? P.vi(s.vi) : ""}${hear(P, s.en)}</div>
      </article>`;
    }, (f) => (f >= paras.length * 2 ? Lt.lines.map(([en]) => en).join(" ") : f % 2 === 0 ? paras[Math.floor(f / 2)].en : ""));
  }

  /* the listening: each child is heard first, then the class picks the picture; the answer shows after */
  function calls(P, ch) {
    const list = ch.L && ch.L.listen; if (!list) return;
    const M = P.misses();
    const line = (n) => `Hi, I’m ${n.who}. I use a computer ${n.use} ${n.often}. This week, ${n.week}`;
    P.add(ch, "check", "Video calls", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, n = list[k], miss = M.of(k);
      const pick = P.tap((arg) => { if (arg === n.use) { M.clear(k); P.redraw(ctx.f + 1); } else M.add(k, arg); });
      return `<article class="pv-slide pv-calls">
        <div class="pv-text"><p class="hd-call-h"><img src="${P.esc(n.image)}" alt=""><span>${P.esc(n.who)}</span></p>${hear(P, line(n))}
          <p class="pv-ask">${P.esc(`What does ${n.who} use a computer for?`)}</p>${P.vi(`${n.vi} dùng máy tính để làm gì?`)}
          <ul class="hd-call-opts">${list.map((x) => `<li class="hd-call-opt${open && x.use === n.use ? " is-right" : ""}${miss.has(x.use) ? " is-miss" : ""}"${open ? "" : pick(x.use, x.use)}><img src="${P.esc(x.pic)}" alt=""><span>${P.esc(P.nice(x.use))}</span></li>`).join("")}</ul>
          ${open ? `<p class="hd-answer is-ok">${P.esc(P.nice(`${n.who} uses a computer ${n.use}.`))}</p>${P.vi(`${n.vi} dùng máy tính ${n.useVi}.`)}` : ""}</div>
      </article>`;
    }, (f) => (f % 2 === 0 ? line(list[Math.floor(f / 2)]) : `${list[Math.floor(f / 2)].who} uses a computer ${list[Math.floor(f / 2)].use}.`));
  }

  /* the writing: notes first, then the notes become sentences */
  function notes(P, ch) {
    const Wr = ch.L && ch.L.writing; if (!Wr) return;
    const sets = [[0, 0, 0, 3], [1, 2, 3, 2], [2, 1, 1, 0]].map(([u, o, w, a]) => ({ u: Wr.uses[u], o: Wr.often[o], w: Wr.week[w], a: Wr.adjectives[a] }));
    const text = (s) => `I use a computer to ${s.u}. I use it ${s.o}. This week, I’ve ${s.w}. My computer is ${s.a}!`;
    P.add(ch, "grammar", "Writing", sets.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), s = sets[k], open = ctx.f % 2 === 1;
      return `<article class="pv-slide pv-notes">
        <div class="pv-text"><p class="hd-rec-h">${P.esc("How I use a computer")} <span lang="vi">Mình dùng máy tính thế nào</span></p>
          <ul class="hd-notes"><li><b>to + verb</b> ${P.esc(s.u)}</li><li><b>how often</b> ${P.esc(s.o)}</li><li><b>this week</b> ${P.esc(s.w)}</li><li><b>adjective</b> ${P.esc(s.a)}</li></ul>
          ${open ? `<p class="hd-note-text">${P.esc(P.nice(text(s)))}</p>` : `<p class="hd-hint">${P.esc("Make the notes into sentences. Say them!")}</p>${P.vi("Biến ghi chú thành câu. Nói đi nào!")}`}</div>
      </article>`;
    }, (f) => (f % 2 === 1 ? text(sets[Math.floor(f / 2)]) : ""));
  }

  window.PeaPresent.start({
    chapter: "Window", chapterVi: "Cửa sổ",
    big: "Print room", bigVi: "Phòng in",
    tints: ["lime", "magenta", "yellow", "blue", "lime", "magenta"],
    bigTint: "deep",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["What has happened?", "Chuyện gì đã xảy ra?"],
      3: ["What’s the job?", "Đó là việc gì?"],
      4: ["ur or ir?", "ur hay ir?"],
      5: ["What do you do?", "Em làm gì?"],
      6: ["What do you use a computer for?", "Em dùng máy tính để làm gì?"],
    },
    covers: {
      1: { image: "assets/img/story-4.webp", title: "Oh no! Why isn’t the printer working?", titleVi: "Ôi không! Sao máy in không chạy?", at: "50% 45%" },
      2: { image: "assets/img/pp-finished.webp", title: "Done! What have they done?", titleVi: "Xong rồi! Các bạn đã làm gì?", at: "50% 45%" },
      3: { image: "assets/img/chore-dog.webp", title: "Has Ryan walked the dog?", titleVi: "Ryan đã dắt chó đi dạo chưa?", at: "50% 45%" },
      4: { image: "assets/img/nurse.webp", title: "Who has hurt her arm?", titleVi: "Ai bị đau tay thế?", at: "50% 40%" },
      5: { image: "assets/img/send-a-message.webp", title: "Click! Where does the email go?", titleVi: "Bấm! Email bay đi đâu?", at: "50% 45%" },
      6: { image: "assets/img/use-videocall.webp", title: "Who’s on the video call?", titleVi: "Ai đang gọi video thế?", at: "50% 45%" },
      big: { image: "assets/img/print-room.webp", title: "Print every page of the homework!", titleVi: "In hết các trang bài tập nào!", at: "50% 45%" },
    },
    intro: { title: ["Today’s windows", "Hôm nay mình học gì"],
      names: { printout: ["Out of the printer", "Ra khỏi máy in"], chores: ["Ryan’s chart", "Bảng việc của Ryan"] },
      book: { song: "song", chant: "chant", email: "reading", calls: "listen", notes: "writing" } },
    goals: {
      1: [["I can name nine computer words.", "Em gọi tên được chín từ về máy tính."],
        ["I can say Can I use the computer? and I’ve printed my homework!", "Em nói được Can I use the computer? và I’ve printed my homework!"]],
      2: [["I can say what is done with have or has: She’s saved the document.", "Em nói được việc đã xong với have / has: She’s saved the document."],
        ["I can say printed, saved, done and put.", "Em nói được printed, saved, done và put."]],
      3: [["I can ask Have you …? and Has he …?", "Em hỏi được Have you …? và Has he …?"],
        ["I can answer Yes, he has. / No, he hasn’t.", "Em trả lời được Yes, he has. / No, he hasn’t."]],
      4: [["I can read and say words with ur and ir.", "Em đọc được các từ có ur và ir."],
        ["I can spell nurse, girl and bird.", "Em viết đúng nurse, girl và bird."]],
      5: [["I can say how to send an email, step by step.", "Em nói được cách gửi email từng bước."],
        ["I can use First, Next and Finally.", "Em dùng được First, Next và Finally."]],
      6: [["I can say what I use a computer for.", "Em nói được mình dùng máy tính để làm gì."],
        ["I can find a noun, a verb and an adjective.", "Em tìm được danh từ, động từ và tính từ."]],
    },
    review: {
      title: ["Homework checklist: what we learned", "Danh sách bài tập: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Homework check: I can …", "Kiểm tra bài tập: em làm được …"],
      done: ["We’ve printed our homework!", "Chúng mình in xong bài tập rồi!"],
      doneImage: "assets/img/story-5.webp",
    },
    teams: [["Mice", "Đội Chuột"], ["Printers", "Đội Máy in"]],
    flow: {
      1: ["cover", "intro", "words-a:listen", "story-a", "words-b:zoom", "story-b", "story-all", "structure", "grammar:quick", "odd", "flash", "lesson-review"],
      2: ["cover", "intro", "printout", "words:act", "structure", "grammar", "order", "mystery", "lesson-review"],
      3: ["cover", "intro", "board", "chores", "structure", "grammar:table", "chat", "song", "spin", "lesson-review"],
      4: ["cover", "intro", "words:spell", "chant", "structure", "grammar:table", "guess", "match", "lesson-review"],
      5: ["cover", "intro", "peek", "words:reveal", "email", "structure", "grammar", "yesno", "missing", "lesson-review"],
      6: ["cover", "intro", "words", "calls", "structure", "grammar", "notes", "recall", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "printout", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "flip" },
      2: { word: "stack", gram: "flip" },
      3: { board: "flip", pattern: "flip" },
      4: { word: "stack" },
      5: { word: "flip", gram: "stack" },
      6: { gram: "flip" },
    },
    kinds: {
      printout(P, ch) { printout(P, ch); },   /* the unit's own: a sheet out of the printer, the class says what has been done */
      chores(P, ch) { chores(P, ch); },       /* Ryan's chart: has he or hasn't he? */
      song(P, ch) { song(P, ch); },           /* the book's song: title, page, words to tap when sung */
      chant(P, ch) { chant(P, ch); },         /* the chant line by line, ur and ir words to tap */
      email(P, ch) { email(P, ch); },         /* the reading: the email steps, then Holly's email */
      calls(P, ch) { calls(P, ch); },         /* the listening: hear the child first, then pick */
      notes(P, ch) { notes(P, ch); },         /* the writing: notes become sentences */
    },
    end: "Every page is printed. Holly’s homework is ready!", endVi: "Đã in hết các trang. Bài tập của Holly xong rồi!",
    home: "Homework Desktop",
  });
})();
