/* Dear Future, Family and Friends 5 Unit 11: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one compartment of the time capsule, and each opens its own way.
   1 Into the capsule     the phrases out of the blur, the postcards one by one, the whole story, IN THE CAPSULE? (what went in,
                          what stayed out), the structure, ask and answer, quick lines, open the boxes
   2 Things from today    hear half the things first, TWO MEANINGS (a stamp or stamp your feet?), spell the rest, the structure,
                          the grammar as a pattern table, match, guess the word
   3 What is it made of?  every thing on one shelf, the structure, the grammar block by block, THE LABEL MAKER (punch the label:
                          is or are + past participle), yes or no, spin the wheel
   4 Who did it?          the structure first, the rule, act the verbs out, the steps, WHO OR WHAT? (does the answer start with the
                          person or the thing?), put it in order, a flash game
   5 A very bad day       close-ups of the words, THE READING (guess first, part by part, the whole review), PLOT OR OPINION?,
                          the structure, the grammar as a pattern table, point to it, what’s missing
   6 Film night           every film word on one board, hear each word first, THE LISTENING (Kate and Ed, then match each part of
                          the film to what they thought), the structure, the grammar block by block, odd one out, guess the word
   7 The lost city        a spotlight peek, spell the words, THE WRITING (Kate’s notes become the three parts of a review),
                          the structure, quick lines, say it in English
   8 Leave a message      THE SONG (tap what you hear), the words one by one, WHAT IS IT? (two passive clues), the structure,
                          the rule before its steps, the lesson’s checks, two teams
   Opening Day 2076       every compartment on one slide, one review slide per compartment, the label maker, mystery boxes,
                          mixed questions, the can-do list, then the empty capsule
   Every compartment opens on a full-screen picture with an exciting title and today’s plan (four picture quarters), ends with
   its own review, and every picture-led slide shows its picture full height beside the words (immersive). The teacher’s tap
   decides in every game: a tapped answer is the class’s answer, a wrong one goes grey and the class tries again; Next still
   plays in order. */
(() => {
  const K = window.PeaKit, U = window.PEA_UNIT;
  const img = (name) => `assets/img/${name}.webp`;
  const L = (id) => U.lessons.find((x) => x.id === id);
  const next = () => window.PeaPresent.show.next();
  const step = () => window.PeaPresent.show.pos.f;
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  /* a Hear button: reads its text aloud (the stage ignores clicks on buttons, so it never moves the show on) */
  const hear = (P, text, label = "Hear it", labelVi = "Nghe") => `<button type="button" class="df-hear" data-df-say="${P.esc(K.plain(text))}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-df-say]"); if (b) K.say(b.dataset.dfSay, { rate: 0.8 }); });
  const task = (P, en, viText) => `<p class="df-task">${P.esc(en)}</p>${P.vi(viText)}`;
  const choice = (P, t, open, right, miss, value, text) => `<li class="${open ? (value === right ? "is-right" : "is-dim") : miss.has(value) ? "is-miss" : ""}"${open || miss.has(value) ? "" : t(value)}>${text}</li>`;
  const tape = (P, text) => `<span class="df-tape">${P.esc(P.nice(text))}</span>`;

  /* ---------- Lesson 1: in the capsule or not? ---------- */
  const INS = [
    { pic: "photo-album", thing: "the photo album", yes: true, proof: "Libby: “Here’s a photo album of our club.”" },
    { pic: "diary", thing: "Ed’s diary", yes: true, proof: "Ed: “I’ll bring my diary!”" },
    { pic: "map", thing: "the map", yes: false, proof: "Ed: “Don’t forget the map!” They keep the map, so they can find the capsule." },
    { pic: "money", thing: "some money", yes: true, proof: "Ed: “And here’s some money: two coins and a note.”" },
    { pic: "watch", thing: "Grandpa’s watch", yes: false, proof: "Nobody brings a watch in the story." },
  ];
  function whatsIn(P, ch) {
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if ((arg === "yes") === INS[k].yes) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "In the capsule?", INS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, c = INS[k], miss = M.of(k), right = c.yes ? "yes" : "no";
      return `<article class="pv-slide df-in">
        ${P.pic(img(c.pic))}
        <div class="pv-text">${P.kicker(`In the capsule? ${k + 1} / ${INS.length}`, "Có trong hộp không?")}
          <p class="df-clue">Is ${P.esc(P.nice(c.thing))} in the time capsule?</p>${P.vi("Đồ vật này có ở trong hộp thời gian không?")}
          <ul class="df-choices" data-hold>${choice(P, t, open, right, miss, "yes", "Yes, it’s in! <span lang=\"vi\">Có</span>")}${choice(P, t, open, right, miss, "no", "No, it isn’t. <span lang=\"vi\">Không</span>")}</ul>
          ${open ? `<p class="df-proof">${P.esc(P.nice(c.proof))}</p>` : task(P, miss.size ? "Think about the story. Try again!" : "Tap yes or no.", miss.size ? "Nhớ lại câu chuyện rồi thử lại nhé!" : "Chạm có hoặc không.")}</div>
      </article>`;
    }, (f) => { const c = INS[Math.floor(f / 2)]; return f % 2 ? c.proof.replace(/^[A-Za-z]+: /, "") : `Is ${c.thing} in the time capsule?`; });
  }

  /* ---------- Lesson 2: one word, two meanings ---------- */
  const MEAN = [
    { word: "stamp", a: ["stamp", "a stamp", "con tem"], b: ["stamp-feet", "stamp your feet", "dậm chân"], line: "There’s a stamp on the letter. Stamp your feet!" },
    { word: "watch", a: ["watch", "a watch", "đồng hồ đeo tay"], b: ["watch-film", "watch a film", "xem phim"], line: "Grandpa’s watch is old. We watch a film on Friday." },
    { word: "play", a: ["school-play", "the school play", "vở kịch"], b: ["play-soccer", "play soccer", "chơi bóng đá"], line: "Kate is in the school play. We play soccer." },
    { word: "ring", a: ["ring", "a gold ring", "chiếc nhẫn"], b: ["ring-bell", "ring the bell", "rung chuông"], line: "Grandma’s ring is gold. Ring the bell!" },
  ];
  function meanings(P, ch) {
    P.add(ch, "words", "Two meanings", MEAN.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), both = ctx.f % 2 === 1, m = MEAN[k];
      const side = ([pic, en, v], kind, kindVi) => `<figure class="df-mean-side"><img src="${img(pic)}" alt=""><figcaption><b>${P.esc(P.nice(en))}</b><span lang="vi">${P.esc(v)}</span><i>${kind} <span lang="vi">${kindVi}</span></i></figcaption></figure>`;
      return `<article class="pv-slide df-mean">${P.kicker(`One word, two meanings ${k + 1} / ${MEAN.length}`, "Một từ, hai nghĩa")}
        <p class="df-mean-word">${tape(P, m.word)}</p>
        <div class="df-mean-row">${side(m.a, "a thing", "đồ vật")}
          <span class="df-mean-mark" aria-hidden="true">↔</span>
          ${both ? side(m.b, "an action", "hành động") : `<figure class="df-mean-side is-wait"><div class="df-q" aria-hidden="true">?</div><figcaption><b>What else can ${P.esc(m.word)} mean?</b><span lang="vi">Từ này còn nghĩa gì nữa?</span></figcaption></figure>`}</div>
        ${both ? `<p class="df-line">${P.esc(P.nice(m.line))}</p>` : ""}
      </article>`;
    }, (f) => { const m = MEAN[Math.floor(f / 2)]; return f % 2 ? `${m.a[1]}. ${m.b[1]}. ${m.line}` : `${m.a[1]}. What else can ${m.word} mean?`; });
  }

  /* ---------- Lesson 3 and Opening Day: the label maker (is or are + past participle) ---------- */
  const LABELS = [
    { pic: "made-of-steel", thing: "The time capsule", verb: "make", be: "is", pp: "made", rest: "of steel" },
    { pic: "made-of-paper", thing: "Stamps", verb: "make", be: "are", pp: "made", rest: "of paper" },
    { pic: "kept-in-a-box", thing: "Old letters", verb: "keep", be: "are", pp: "kept", rest: "in a box" },
    { pic: "written-by-hand", thing: "Kate’s letter", verb: "write", be: "is", pp: "written", rest: "by hand" },
    { pic: "sold-in-shops", thing: "Diaries", verb: "sell", be: "are", pp: "sold", rest: "in shops" },
    { pic: "sent-by-mail", thing: "Postcards", verb: "send", be: "are", pp: "sent", rest: "by mail" },
  ];
  function labelMaker(P, ch) {
    const list = ch.big ? [LABELS[1], LABELS[3], LABELS[5]] : LABELS;
    const M = P.misses();
    /* three steps per label: the thing and the verb; is or are? (the class taps); the whole label punched out */
    const t = P.tap((arg) => { const k = Math.floor(step() / 3); if (arg === list[k].be) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "The label maker", list.length * 3, (ctx) => {
      const k = Math.floor(ctx.f / 3), s = ctx.f % 3, c = list[k], miss = M.of(k), full = `${c.thing} ${c.be} ${c.pp} ${c.rest}.`;
      return `<article class="pv-slide df-label">
        ${P.pic(img(c.pic))}
        <div class="pv-text">${P.kicker(`The label maker ${k + 1} / ${list.length}`, "Máy in nhãn")}
          <p class="df-clue">${P.esc(P.nice(c.thing))} <span class="df-verb">(${P.esc(c.verb)})</span> … ${P.esc(c.rest)}</p>
          ${s === 0 ? task(P, "Is it one thing or many things?", "Một vật hay nhiều vật?") : ""}
          ${s === 1 ? `<ul class="df-choices" data-hold>${["is", "are"].map((b) => choice(P, t, false, c.be, miss, b, b)).join("")}</ul>${task(P, miss.size ? "Count again. Try again!" : `Tap is or are, then say ${c.verb} → ${c.pp}.`, miss.size ? "Đếm lại rồi thử lại nhé!" : `Chạm is hoặc are, rồi nói ${c.verb} → ${c.pp}.`)}` : ""}
          ${s === 2 ? `<p class="df-tapeline">${tape(P, c.thing)}${tape(P, c.be)}${tape(P, c.pp)}${tape(P, `${c.rest}.`)}</p>${P.vi(`${c.verb} → ${c.pp}`)}` : ""}</div>
      </article>`;
    }, (f) => { const c = list[Math.floor(f / 3)]; return f % 3 === 2 ? `${c.thing} ${c.be} ${c.pp} ${c.rest}.` : f % 3 === 0 ? `${c.thing}. ${c.verb}.` : ""; });
  }

  /* ---------- Lesson 4: who or what? the question picks the start of the answer ---------- */
  const FOCUS = [
    { pic: "write-letter", q: "Who writes the letter?", qVi: "Ai viết lá thư?", active: "Kate writes the letter.", passive: "The letter is written by Kate.", right: "active" },
    { pic: "take-photo", q: "What happens to the photos?", qVi: "Những bức ảnh thì sao?", active: "Ed takes the photos.", passive: "The photos are taken by Ed.", right: "passive" },
    { pic: "grow-rice", q: "Where is rice grown?", qVi: "Lúa được trồng ở đâu?", active: "People grow rice in Vietnam.", passive: "Rice is grown in Vietnam.", right: "passive" },
    { pic: "paint-picture", q: "What does Libby do?", qVi: "Libby làm gì?", active: "Libby paints a picture.", passive: "The picture is painted by Libby.", right: "active" },
    { pic: "bury-capsule", q: "What happens to the capsule?", qVi: "Hộp thời gian thì sao?", active: "The club buries the capsule.", passive: "The capsule is buried in the park.", right: "passive" },
  ];
  function focus(P, ch) {
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === FOCUS[k].right) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Who or what?", FOCUS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, c = FOCUS[k], miss = M.of(k);
      return `<article class="pv-slide df-focus">
        ${P.pic(img(c.pic))}
        <div class="pv-text">${P.kicker(`Who or what? ${k + 1} / ${FOCUS.length}`, "Người làm hay đồ vật?")}
          <p class="df-clue">${P.esc(P.nice(c.q))}</p>${P.vi(c.qVi)}
          <ul class="df-choices is-long" data-hold>${choice(P, t, open, c.right, miss, "active", `${P.esc(P.nice(c.active))} <span lang="vi">người làm đứng đầu</span>`)}${choice(P, t, open, c.right, miss, "passive", `${P.esc(P.nice(c.passive))} <span lang="vi">đồ vật đứng đầu</span>`)}</ul>
          ${open ? task(P, c.right === "active" ? "The question asks who: start with the person." : "The question asks about the thing: start with the thing.", c.right === "active" ? "Câu hỏi hỏi ai làm → bắt đầu bằng người làm." : "Câu hỏi hỏi về đồ vật → bắt đầu bằng đồ vật.")
            : task(P, miss.size ? "Look at the question again. Try again!" : "Which answer fits the question?", miss.size ? "Đọc lại câu hỏi rồi thử lại nhé!" : "Câu trả lời nào hợp với câu hỏi?")}</div>
      </article>`;
    }, (f) => { const c = FOCUS[Math.floor(f / 2)]; return f % 2 ? c[c.right] : c.q; });
  }

  /* ---------- Lesson 5, the reading: guess first; part by part; the whole review; plot or opinion? ---------- */
  const GUESS = [["gum in his hair", "kẹo cao su trên tóc", "terrible-day"], ["a wish", "một điều ước", "wish"], ["a dragon", "một con rồng", "dragon"], ["a trip to the moon", "chuyến đi lên mặt trăng", "moon-trip"]];
  function readBefore(P, ch) {
    if (!(ch.L && ch.L.reading)) return;
    const mine = new Set();
    const t = P.tap((k) => { if (mine.has(k)) mine.delete(k); else mine.add(k); P.redraw(); });
    P.add(ch, "story", "Guess first", 1, () => `<article class="pv-slide df-guessfirst">${P.kicker("Before we read", "Trước khi đọc")}
        <div class="df-head"><p class="pv-call">A terrible, horrible, no good, very bad day! What’s in the film?</p>${P.vi("Một ngày tồi tệ, khủng khiếp! Em đoán trong phim có gì? Chạm vào điều em đoán.")}</div>
        <ul class="df-ideas" data-hold>${GUESS.map(([en, v, pic], k) => `<li class="${mine.has(String(k)) ? "is-on" : ""}"${t(k, en)}><img src="${img(pic)}" alt=""><b>${P.esc(P.nice(en))}</b><span lang="vi">${P.esc(v)}</span></li>`).join("")}</ul>
      </article>`, () => "What’s in the film?");
  }
  function reading(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    R.paras.forEach((p, k) => {
      P.add(ch, "story", `Reading ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Libby’s review ${k + 1} / ${R.paras.length}`, "Bài nhận xét của Libby")}
            <p class="df-para">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi) : ""}
            ${hear(P, p.en)}</div>
        </article>`, (f) => (f ? "" : p.en));
    });
    const all = R.paras.map((p) => p.en).join(" ");
    P.add(ch, "story", "The whole review", 1, () => `<article class="pv-slide df-wholetext">${P.kicker("The whole review", "Cả bài nhận xét")}
        <div class="df-sheet"><p class="df-sheet-title">${P.esc(P.nice(R.title))}</p><p class="df-by">${P.esc(R.by)}</p>${R.paras.map((p, i) => `<p><b>${i + 1}</b> ${P.esc(P.nice(p.en))}</p>`).join("")}${hear(P, all, "Hear it all", "Nghe cả bài")}</div>
      </article>`, () => R.title);
  }
  function plotOpinion(P, ch) {
    const R = (ch.L && ch.L.reading) || L("5").reading;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === R.sort[k][1]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Plot or opinion?", R.sort.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, kind, v] = R.sort[k], miss = M.of(k);
      return `<article class="pv-slide df-sort">${P.kicker(`Plot or opinion? ${k + 1} / ${R.sort.length}`, "Cốt truyện hay ý kiến?")}
        <div class="df-head"><p class="df-quote">“${P.esc(P.nice(en))}”</p>${P.vi(v)}</div>
        <ul class="df-bins" data-hold>${[["plot", "Plot", "Cốt truyện: chuyện gì xảy ra"], ["opinion", "Opinion", "Ý kiến: người viết nghĩ gì"]].map(([val, name, nameVi]) =>
          choice(P, t, open, kind, miss, val, `<b>${name}</b><span lang="vi">${nameVi}</span>`)).join("")}</ul>
        ${open ? task(P, kind === "plot" ? "It tells what happens in the film." : "It tells what Libby thinks.", kind === "plot" ? "Câu này kể chuyện gì xảy ra trong phim." : "Câu này cho biết Libby nghĩ gì.") : task(P, miss.size ? "Not this one. Try again!" : "Tap plot or opinion.", miss.size ? "Chưa đúng. Thử lại nhé!" : "Chạm cốt truyện hoặc ý kiến.")}
      </article>`;
    }, (f) => { const s = R.sort[Math.floor(f / 2)]; return f % 2 ? (s[1] === "plot" ? "Plot." : "Opinion.") : s[0]; });
  }

  /* ---------- Lesson 6, the listening: hear Kate and Ed, then match each part to their opinion ---------- */
  function filmClub(P, ch) {
    const Li = ch.L && ch.L.listening;
    if (!Li) return;
    const all = Li.lines.map(([, en]) => en).join(" ");
    P.add(ch, "story", "Listen to Kate and Ed", 1, () => `<article class="pv-slide df-listen">
        ${P.pic(Li.image)}
        <div class="pv-text">${P.kicker("Listening", "Bài nghe")}
          <p class="pv-call">${P.esc(P.nice(Li.title))}</p>
          ${task(P, "Listen to Kate and Ed. Did they like the film?", "Nghe Kate và Ed. Hai bạn có thích bộ phim không?")}
          ${hear(P, all, "Play the conversation", "Nghe đoạn hội thoại")}</div>
      </article>`, () => "");
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === Li.match[k].answer) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "What did they think?", Li.match.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, m = Li.match[k], miss = M.of(k), line = Li.lines[m.line];
      return `<article class="pv-slide df-club">
        ${P.pic(m.image)}
        <div class="pv-text">${P.kicker(`What did they think? ${k + 1} / ${Li.match.length}`, "Hai bạn nghĩ gì?")}
          <p class="df-clue">${P.esc(P.cap(m.part))}: what did they think?</p>${P.vi(`${m.partVi}: hai bạn nghĩ gì?`)}
          <ul class="df-choices is-chips" data-hold>${Li.opinions.map(([o, ov]) => choice(P, t, open, m.answer, miss, o, `${P.esc(o)} <span lang="vi">${ov}</span>`)).join("")}</ul>
          ${open ? `<p class="df-proof">${P.esc(line[0])}: “${P.esc(P.nice(line[1]))}”</p>` : hear(P, line[1], "Hear it again", "Nghe lại")}</div>
      </article>`;
    }, (f) => { const m = Li.match[Math.floor(f / 2)]; return f % 2 ? Li.lines[m.line][1] : `${m.part}: what did they think?`; });
  }

  /* ---------- Lesson 7, the writing: Kate’s notes become the three parts of her review ---------- */
  function reviewNotes(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const partOf = (id) => W.parts.find((p) => p[0] === id);
    W.notes.forEach((n, k) => {
      const [, pen, pvi] = partOf(n.part);
      P.add(ch, "check", `Notes ${k + 1}`, 2, (ctx) => `<article class="pv-slide df-notes">
          ${P.pic(n.image)}
          <div class="pv-text">${P.kicker(`Kate’s notes ${k + 1} / ${W.notes.length}`, "Ghi chú của Kate")}
            <p class="df-part">${P.esc(pen)} <span lang="vi">${P.esc(pvi)}</span></p>
            <p class="df-note">${P.esc(P.nice(n.note))}</p>
            ${ctx.f === 0 ? task(P, "Say the note as a sentence.", "Em nói ghi chú này thành câu.") : `<p class="df-full">${P.esc(P.nice(n.line))}</p>${P.vi(n.lineVi)}`}</div>
        </article>`, (f) => (f ? n.line : ""));
    });
    P.add(ch, "check", "The whole review", 1, () => `<article class="pv-slide df-wholetext">${P.kicker("Kate’s whole review", "Cả bài nhận xét của Kate")}
        <div class="df-sheet">${W.parts.map(([id, en]) => `<p class="df-sheet-part">${P.esc(en)}</p>${W.notes.filter((n) => n.part === id).map((n) => `<p>${P.esc(P.nice(n.line))}</p>`).join("")}`).join("")}</div>
      </article>`, () => W.notes.map((n) => n.line).join(" "));
    P.add(ch, "check", "Write your review", 1, () => `<article class="pv-slide df-pad">${P.kicker("Your review", "Bài nhận xét của em")}
        <div class="df-head"><p class="pv-call">Write a review of a film you like.</p>${P.vi("Viết bài nhận xét về một bộ phim em thích.")}</div>
        <div class="df-sheet is-pad"><p><i>______</i> is a / an <i>______</i> film from <i>______</i>.</p><p><i>______</i> is a <i>______</i>. He / She <i>______</i>.</p><p>But <i>______</i>.</p><p>I recommend it to kids who like <i>______</i>. I give it <i>___</i> stars!</p></div>
      </article>`, () => "Write a review of a film you like.");
  }

  /* ---------- Lesson 8: the song, and what is it? ---------- */
  const SONG_PICS = { message: "letter", future: "future-city", letter: "letter", photo: "photo-album", "time capsule": "time-capsule", "fifty years": "story-6" };
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const heard = new Set();
    const t = P.tap((k) => { if (heard.has(k)) heard.delete(k); else heard.add(k); P.redraw(); });
    P.add(ch, "story", "Listen to the song", 2, (ctx) => `<article class="pv-slide df-song">${P.kicker(`Song · Student Book page ${G.page}`, "Bài hát")}
        <div class="df-head"><p class="pv-call">${P.esc(P.nice(G.title))}</p>
          ${ctx.f ? task(P, "Sing again. What’s your message for the future?", "Hát lại. Lời nhắn của em gửi tương lai là gì?") : task(P, "Play the song. Tap the words you hear.", "Mở bài hát. Chạm vào từ em nghe thấy.")}</div>
        <ul class="df-ideas is-words" data-hold>${G.listenFor.map((w, k) => `<li class="${heard.has(String(k)) ? "is-on" : ""}"${t(k, w)}><img src="${img(SONG_PICS[w] || "song")}" alt=""><b>${P.esc(P.nice(w))}</b></li>`).join("")}</ul>
      </article>`, () => G.title);
  }
  function whatIsIt(P, ch) {
    const Lr = ch.L && ch.L.riddles ? ch.L : L("8");
    const R = Lr.riddles, M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === R[k].thing) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "What is it?", R.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = R[k], miss = M.of(k);
      const others = R.filter((x) => x.thing !== r.thing);
      const pics = [r, ...others.slice(k % 3, (k % 3) + 3)].sort((a, b) => (a.thing < b.thing ? -1 : 1));
      return `<article class="pv-slide df-riddle">${P.kicker(`What is it? ${k + 1} / ${R.length}`, "Đó là gì?")}
        <div class="df-head"><p class="df-quote">${P.esc(P.nice(r.clue))}</p>${P.vi(r.clueVi)}</div>
        <ul class="df-ideas is-things" data-hold>${pics.map((x) => `<li class="${open ? (x.thing === r.thing ? "is-right" : "is-dim") : miss.has(x.thing) ? "is-miss" : ""}"${open || miss.has(x.thing) ? "" : t(x.thing, x.thing)}><img src="${P.esc(x.image)}" alt=""><b>${P.esc(x.thing)}</b></li>`).join("")}</ul>
        ${open ? `<p class="df-line is-center">It’s a ${P.esc(r.thing)}!</p>` : ""}
      </article>`;
    }, (f) => { const r = R[Math.floor(f / 2)]; return f % 2 ? `It’s a ${r.thing}!` : r.clue; });
  }

  window.PeaPresent.start({
    chapter: "Box", chapterVi: "Ngăn",
    big: "Opening Day 2076", bigVi: "Ngày mở hộp 2076",
    tints: ["copper", "teal", "lilac", "indigo", "rose", "moss", "plum", "sky"],
    bigTint: "wax",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.78,
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["What’s this?", "Đây là gì?"],
      3: ["What is it made of?", "Nó được làm bằng gì?"],
      4: ["What’s happening?", "Chuyện gì đang diễn ra?"],
      5: ["What’s this word?", "Đây là từ gì?"],
      6: ["What’s this in a film?", "Đây là gì trong một bộ phim?"],
      7: ["What can you see?", "Em nhìn thấy gì?"],
      8: ["What’s in our class capsule?", "Hộp thời gian của lớp mình có gì?"],
    },
    teams: [["Team 2026", "Đội 2026"], ["Team 2076", "Đội 2076"]],
    /* every compartment opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: img("story-1"), title: "What would you put in a time capsule?", titleVi: "Em sẽ bỏ gì vào hộp thời gian?", at: "50% 40%" },
      2: { image: img("receipt"), title: "A receipt… for the future?!", titleVi: "Một tờ hóa đơn… gửi tương lai ư?!", at: "50% 45%" },
      3: { image: img("made-of-steel"), title: "Steel, paper or glass? What is it made of?", titleVi: "Thép, giấy hay thủy tinh? Nó làm bằng gì?", at: "50% 45%" },
      4: { image: img("write-letter"), title: "Who wrote this secret letter?", titleVi: "Ai đã viết lá thư bí mật này?", at: "50% 40%" },
      5: { image: img("terrible-day"), title: "Gum in your hair?! The worst day ever!", titleVi: "Kẹo cao su dính tóc?! Ngày tệ nhất!", at: "50% 40%" },
      6: { image: img("film-night"), title: "Popcorn ready! What did you think?", titleVi: "Bỏng ngô sẵn sàng! Em thấy phim thế nào?", at: "50% 45%" },
      7: { image: img("lost-city"), title: "A lost city under the sea!", titleVi: "Một thành phố đã mất dưới đáy biển!", at: "50% 45%" },
      8: { image: img("class-capsule"), title: "Leave a message for the future!", titleVi: "Hãy để lại lời nhắn cho tương lai!", at: "50% 45%" },
      big: { image: img("opening-day"), title: "It’s 2076! Open the capsule!", titleVi: "Năm 2076 rồi! Mở hộp thôi!", at: "50% 40%" },
    },
    intro: {
      title: ["What’s in this compartment?", "Ngăn này có gì?"],
      names: { whatsin: ["In the capsule?", "Có trong hộp không?"], meanings: ["Two meanings", "Hai nghĩa"], labelmaker: ["The label maker", "Máy in nhãn"],
        focus: ["Who or what?", "Người làm hay đồ vật?"], readbefore: ["Guess first", "Đoán trước"], plotopinion: ["Plot or opinion?", "Cốt truyện hay ý kiến?"], whatisit: ["What is it?", "Đó là gì?"] },
      book: { reading: "reading", filmclub: "listen", reviewnotes: "writing", song: "song" },   /* the book's own parts, so today's plan names what the slides hold */
    },
    /* the can-do lines that the unit review ticks, one compartment at a time */
    goals: {
      1: [["I can follow the story of the time capsule.", "Em hiểu được câu chuyện về hộp thời gian."], ["I can say Here’s …, Let’s … and Don’t forget …!", "Em nói được Here’s …, Let’s … và Don’t forget …!"]],
      2: [["I can name eight things for a time capsule.", "Em gọi tên được tám đồ vật cho hộp thời gian."], ["I can find the meaning of a word in a sentence.", "Em tìm được nghĩa của một từ trong câu."]],
      3: [["I can say what things are made of.", "Em nói được đồ vật làm bằng gì."], ["I can use is, are and am + past participle.", "Em dùng được is, are, am + quá khứ phân từ."]],
      4: [["I can turn an active sentence into a passive one.", "Em đổi được câu chủ động sang bị động."], ["I can choose: the person first or the thing first.", "Em chọn được: người làm đứng đầu hay đồ vật đứng đầu."]],
      5: [["I can read a film review.", "Em đọc hiểu được bài nhận xét phim."], ["I can tell the plot from an opinion.", "Em phân biệt được cốt truyện và ý kiến."]],
      6: [["I can name eight film words.", "Em gọi tên được tám từ về phim."], ["I can say what I thought of a film.", "Em nói được em thấy bộ phim thế nào."]],
      7: [["I can write a film review in three parts.", "Em viết được bài nhận xét phim ba phần."]],
      8: [["I can sing Leave a message for the future.", "Em hát được bài Leave a message for the future."], ["I can guess a thing from passive clues.", "Em đoán được đồ vật từ các gợi ý bị động."]],
    },
    review: {
      title: ["Opening Day: what we packed", "Ngày mở hộp: chúng mình đã cất gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Sealed and saved: I can …", "Đã niêm phong: em làm được …"],
      done: ["Every message is out! Hello, future!", "Mọi lời nhắn đã được lấy ra! Xin chào tương lai!"],
      doneImage: img("opening-day"),
    },
    flow: {
      1: ["cover", "intro", "words:reveal", "story", "story-all", "whatsin", "structure", "chat", "grammar:quick", "mystery", "lesson-review"],
      2: ["cover", "intro", "words-a:listen", "meanings", "words-b:spell", "structure", "grammar:table", "match", "guess", "lesson-review"],
      3: ["cover", "intro", "board", "structure", "grammar", "labelmaker", "yesno", "spin", "lesson-review"],
      4: ["cover", "intro", "structure", "grammar-intro", "words:act", "grammar-steps", "focus", "order", "flash", "lesson-review"],
      5: ["cover", "intro", "words:zoom", "readbefore", "reading", "plotopinion", "structure", "grammar:table", "find", "missing", "lesson-review"],
      6: ["cover", "intro", "board", "words:listen", "filmclub", "structure", "grammar", "odd", "guess:pick", "lesson-review"],
      7: ["cover", "intro", "peek", "words:spell", "reviewnotes", "structure", "grammar:quick", "recall", "lesson-review"],
      8: ["cover", "intro", "song", "words", "whatisit", "structure", "grammar-intro", "grammar-steps", "checks", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "labelmaker", "mystery", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "flip" },
      3: { gram: "flip", board: "stack" },
      4: { word: "stack" },
      5: { word: "flip", quiz: "stack" },
      6: { word: "stack", gram: "flip" },
      7: { word: "flip", gram: "stack" },
      8: { word: "stack", gram: "flip" },
    },
    kinds: {
      whatsin(P, ch) { whatsIn(P, ch); },            /* Box 1: did it go into the capsule? the story line proves it */
      meanings(P, ch) { meanings(P, ch); },          /* Box 2: a stamp ↔ stamp your feet, side by side */
      labelmaker(P, ch) { labelMaker(P, ch); },      /* the unit's own slide: punch the label, is or are + past participle */
      focus(P, ch) { focus(P, ch); },                /* Box 4: does the answer start with the person or the thing? */
      readbefore(P, ch) { readBefore(P, ch); }, reading(P, ch) { reading(P, ch); }, plotopinion(P, ch) { plotOpinion(P, ch); },
      filmclub(P, ch) { filmClub(P, ch); },          /* Box 6: hear Kate and Ed, then match each part of the film to their opinion */
      reviewnotes(P, ch) { reviewNotes(P, ch); },    /* Box 7: Kate’s notes become the three parts of a review */
      song(P, ch) { song(P, ch); }, whatisit(P, ch) { whatIsIt(P, ch); },
    },
    end: "The capsule is open. Great work, time travellers!", endVi: "Hộp thời gian đã mở. Các nhà du hành thời gian giỏi lắm!",
    home: "Dear Future",
  });
})();
