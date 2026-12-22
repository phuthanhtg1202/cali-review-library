/* Dragon First Day, Family and Friends 1 Unit 1: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one chapter of Ember's storybook, and each chapter opens its own way.
   1 Ember’s first day   close-ups of the five school things, the whole story, every page at once, yes or no about the story,
                         the structure, quick lines, a flash game
   2 What’s this?        hear each phrase first, the structure, the grammar built block by block, the magic question (a or an?),
                         yes or no, open the boxes
   3 Open the book!      spotlight peek, act the classroom words out, the song (catch the words, then do the actions),
                         the structure, the grammar as a pattern table, match, spin the wheel
   4 A, B, C, D          spell the four words, the chant (which picture starts with the letter?), the structure, the sounds as
                         quick lines, odd one out, guess the word with the letters the teacher picks
   5 Emma’s school bag   every colour on one board, the reading (guess, read part by part, the whole text, colour each thing),
                         the structure, the grammar block by block, put the words in order, two teams
   6 My school things    the words come out of the blur, the listening (hear, then tap the picture), the structure, the steps as
                         pattern tables, count the words and write, ask and answer, remember the words, what's missing
   Magic pencil case     the storybook map (every chapter on one slide), one review slide per chapter, the magic question with
                         every chapter's things, two teams, mixed riddles, then the can-do list ticks every chapter
   Every chapter opens on a full-screen picture with an exciting title and today's page plan (four picture quarters), ends with
   its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const show = () => window.PeaPresent.show;
  const say = (text) => window.PeaKit.say(text, { rate: 0.8 });
  const img = (name) => `assets/img/${name}.webp`;
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const SPARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg>';
  const task = (P, missed, en, viText) => `<p class="df-task">${P.esc(missed ? "Not this one. Try again!" : en)}</p>${P.vi(missed ? "Chưa đúng. Thử lại nhé!" : viText)}`;

  /* ---------- the unit's own slide: the magic question. A thing under Ember's velvet cloth: a or an? ---------- */
  const THING = { pen: ["pen", "a", "một cây bút"], eraser: ["eraser", "an", "một cục tẩy"], pencil: ["pencil", "a", "một cây bút chì"], ruler: ["ruler", "a", "một cây thước"],
    book: ["book", "a", "một quyển sách"], "pencil-case": ["pencil case", "a", "một cái hộp bút"], apple: ["apple", "an", "một quả táo"], bag: ["bag", "a", "một cái cặp"],
    door: ["door", "a", "một cánh cửa"], bird: ["bird", "a", "một con chim"], crayon: ["crayon", "a", "một cây bút sáp màu"], notebook: ["notebook", "a", "một quyển vở"] };
  const MAGIC = { 2: ["eraser", "pencil-case", "apple", "ruler", "pen"], big: ["apple", "door", "eraser", "crayon", "notebook", "bird"] };
  function magic(P, ch) {
    const list = (MAGIC[ch.big ? "big" : ch.id] || MAGIC[2]).map((k) => ({ key: k, word: THING[k][0], art: THING[k][1], vi: THING[k][2], image: img(k) }));
    const M = P.misses(), t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === list[k].art) { M.clear(k); show().next(); } else M.add(k, v); });
    P.add(ch, "check", "The magic question", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, x = list[k], miss = M.of(k);
      return `<article class="pv-slide pv-magic${open ? " is-open" : ""}">
        ${P.pic(x.image)}
        <div class="pv-text">${P.kicker(`The magic question ${k + 1} / ${list.length}`, "Câu hỏi thần kì")}
          <p class="pv-ask">What’s this?</p>${P.vi("Đây là gì?")}
          ${open ? `<p class="df-answer${ctx.fresh ? " is-new" : ""}">It’s <b class="df-art">${x.art}</b> ${P.esc(x.word)}.</p>${P.vi(`Đó là ${x.vi}.`)}`
            : `<div class="df-arts" data-hold>${["a", "an"].map((v) => `<span class="df-art-btn${miss.has(v) ? " is-miss" : ""}"${miss.has(v) ? "" : t(v, v)}>${v}</span>`).join("")}</div>
               ${task(P, miss.size, `${P.cap(x.word)}: a or an?`, `${P.cap(x.word)}: dùng a hay an?`)}`}</div>
      </article>`;
    }, (f) => { const x = list[Math.floor(f / 2)]; return f % 2 ? `It’s ${x.art} ${x.word}.` : "What’s this?"; });
  }

  /* ---------- Chapter 1: yes or no about the story, with the line that proves it ---------- */
  const FACTS = [
    ["Ember is a little dragon.", "Ember là một chú rồng nhỏ.", true, 0, 1],
    ["Ember’s pencil case is full.", "Hộp bút của Ember đầy đồ.", false, 1, 0],
    ["Tim gives Ember an eraser.", "Tim đưa cho Ember một cục tẩy.", true, 2, 0],
    ["Rosy gives Ember a book.", "Rosy đưa cho Ember một quyển sách.", false, 3, 0],
  ];
  function storyCheck(P, ch) {
    const panels = (ch.L && ch.L.story && ch.L.story.panels) || [];
    if (!panels.length) return;
    const list = FACTS.map(([en, viText, yes, p, l]) => ({ en, vi: viText, yes, image: panels[p].image, proof: panels[p].lines[l] }));
    const M = P.misses(), t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if ((v === "yes") === list[k].yes) { M.clear(k); show().next(); } else M.add(k, v); });
    P.add(ch, "check", "Yes or no?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], miss = M.of(k);
      const b = (v, en, viText) => `<span class="df-yn is-${v}${open ? ((v === "yes") === r.yes ? " is-right" : " is-dim") : miss.has(v) ? " is-miss" : ""}"${open || miss.has(v) ? "" : t(v)}>${en} <span lang="vi">${viText}</span></span>`;
      return `<article class="pv-slide pv-storycheck">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`Yes or no? ${k + 1} / ${list.length}`, "Đúng hay sai?")}
          <p class="pv-ask">${P.esc(P.nice(r.en))}</p>${P.vi(r.vi)}
          <div class="df-yns" data-hold>${b("yes", "Yes", "Đúng")}${b("no", "No", "Sai")}</div>
          ${open ? `<p class="df-proof${ctx.fresh ? " is-new" : ""}"><b>${P.esc(r.proof[0])}:</b> “${P.esc(P.nice(r.proof[1]))}”</p>${P.vi(r.proof[2])}` : task(P, miss.size, "Yes or no? Look at the story.", "Đúng hay sai? Nhìn lại truyện nhé.")}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? `${r.yes ? "Yes." : "No."} ${r.proof[1]}` : r.en; });
  }

  /* ---------- Chapter 3: the song by its title. Catch its words while it plays, then do our own action lines ---------- */
  function song(P, ch) {
    const S = ch.L && ch.L.song;
    if (!S) return;
    const W = ch.L.words, caught = new Set();
    const t = P.tap((w) => { if (caught.has(w)) caught.delete(w); else caught.add(w); P.redraw(); });
    P.add(ch, "story", `Song: ${S.title}`, 1, () => `<article class="pv-slide pv-songcatch">${P.kicker(`Song: ${S.title}`, "Bài hát")}
        <div class="df-head"><p class="pv-call">“${P.esc(P.nice(S.title))}”</p>${P.vi(`${S.titleVi} Mở bài hát trong sách trang ${S.page}. Nghe thấy từ nào thì chạm vào hình đó!`)}
          <p class="df-task">Play the song (Student Book page ${S.page}). Tap a picture when you hear its word!</p></div>
        <ul class="df-catch" data-hold>${S.listenFor.map((word) => { const w = W.find((x) => x.word === word) || {}; return `<li class="${caught.has(word) ? "is-caught" : ""}"${t(word, word)}><img src="${P.esc(w.image)}" alt=""><b>${P.esc(word)}</b>${caught.has(word) ? `<i class="df-spark">${SPARK}</i>` : ""}</li>`; }).join("")}</ul>
        <p class="df-count">${caught.size} / ${S.listenFor.length}</p>
      </article>`, () => S.listenFor.join(", "));
    const A = S.actions;
    /* first the whole class in the song picture, then one action a step */
    P.add(ch, "story", "Do the actions", A.length + 1, (ctx) => {
      if (ctx.f === 0) return `<article class="pv-slide pv-action">
        ${P.pic(S.actionsImage || img(A[0][2]))}
        <div class="pv-text">${P.kicker("After the song", "Sau bài hát")}
          <p class="df-command">After the song: listen and do!</p>${P.vi("Sau bài hát: nghe và làm động tác nhé!")}
          <p class="df-note">${P.esc(S.source)}</p></div>
      </article>`;
      const [en, viText, im] = A[ctx.f - 1];
      return `<article class="pv-slide pv-action">
        ${P.pic(img(im))}
        <div class="pv-text">${P.kicker(`Action ${ctx.f} / ${A.length}`, "Làm động tác")}
          <p class="df-task">Show me!</p>${P.vi("Làm động tác nào!")}
          <p class="df-command${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(en))}</p>${P.vi(viText)}
          <ol class="df-done" aria-hidden="true">${A.map((_, k) => `<li class="${k < ctx.f ? "is-on" : ""}"></li>`).join("")}</ol></div>
      </article>`;
    }, (f) => (f ? A[f - 1][0] : "After the song: listen and do!"));
  }

  /* ---------- Chapter 4: the chant. Show a letter, the class finds the picture that starts with it, then says the line ---------- */
  function chant(P, ch) {
    const T = ch.L && ch.L.chant;
    if (!T) return;
    const W = ch.L.words, rows = T.lines.map(([en, viText, word]) => ({ en, vi: viText, w: W.find((x) => x.word === word) }));
    const order = [2, 0, 3, 1];   /* the pictures in a fixed mixed order, so the first one is never the answer */
    const M = P.misses(), t = P.tap((word) => { const f = show().pos.f, k = Math.floor(f / 2); if (word === rows[k].w.word) { M.clear(k); show().next(); } else M.add(k, word); });
    P.add(ch, "story", `Chant: ${T.title}`, rows.length * 2 + 1, (ctx) => {
      if (ctx.f === rows.length * 2) return `<article class="pv-slide pv-chantall">${P.kicker(`Chant: ${T.title}`, "Bài vè")}
          <div class="df-head"><p class="pv-call">Say the chant!</p>${P.vi("Cả lớp cùng đọc bài vè nào!")}</div>
          <ol class="df-chant">${rows.map((r) => `<li><span class="df-illum">${P.esc(r.w.letter)}<small>${P.esc(r.w.letter.toLowerCase())}</small></span><img src="${P.esc(r.w.image)}" alt=""><p>${P.esc(P.nice(r.en))}</p></li>`).join("")}</ol>
          <p class="df-note">${P.esc(T.note)}</p>
        </article>`;
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rows[k], miss = M.of(k);
      return `<article class="pv-slide pv-chantline">${P.kicker(`Chant ${k + 1} / ${rows.length}`, "Bài vè")}
        <div class="df-letter-big${ctx.fresh && !open ? " is-new" : ""}"><span>${P.esc(r.w.letter)}</span><small>${P.esc(r.w.letter.toLowerCase())}</small></div>
        <div class="df-chant-side">
          ${open ? `<p class="df-command${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(r.en))}</p>${P.vi(r.vi)}` : task(P, miss.size, `Which one starts with ${r.w.letter.toLowerCase()}?`, `Hình nào bắt đầu bằng chữ ${r.w.letter.toLowerCase()}?`)}
          <ul class="df-pics" data-hold>${order.map((j) => { const w = rows[j].w, on = open && j === k; return `<li class="${on ? "is-right" : open ? "is-dim" : miss.has(w.word) ? "is-miss" : ""}"${open || miss.has(w.word) ? "" : t(w.word, w.word)}><img src="${P.esc(w.image)}" alt=""><span>${open ? P.esc(w.word) : "&nbsp;"}</span></li>`; }).join("")}</ul></div>
      </article>`;
    }, (f) => (f === rows.length * 2 ? rows.map((r) => r.en).join(" ") : f % 2 ? rows[Math.floor(f / 2)].en : `${rows[Math.floor(f / 2)].w.letter.toLowerCase()}.`));
  }

  /* ---------- Chapter 5: the reading. Guess the colour, read one part at a time, the whole text, then colour each thing ---------- */
  const guess = { c: null };
  function reading(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const g = P.tap((c) => { guess.c = guess.c === c ? null : c; P.redraw(); });
    const pots = (tapFn, state) => `<ul class="df-pots" data-hold>${R.colours.map(([c, cv, hex]) => `<li class="${state(c)}" style="--pot:${hex}"${tapFn(c)}><span class="df-pot" aria-hidden="true"></span><b>${P.esc(c)}</b><span lang="vi">${P.esc(cv)}</span></li>`).join("")}</ul>`;
    P.add(ch, "story", "Before you read", 1, () => `<article class="pv-slide pv-guess">
        ${P.pic(R.image)}
        <div class="pv-text">${P.kicker("Before you read", "Trước khi đọc")}
          <p class="pv-ask">This is Emma. What colour is her school bag?</p>${P.vi("Đây là Emma. Em đoán cặp sách của bạn ấy màu gì? Chạm vào một màu.")}
          ${pots((c) => g(c, c), (c) => (guess.c === c ? "is-guess" : ""))}</div>
      </article>`, () => "This is Emma. What colour is her school bag?");
    const hear = P.tap((k) => say(R.paras[k].en));
    const marked = (text, key) => { const s = P.nice(text), k = s.indexOf(P.nice(key)); return k < 0 ? P.esc(s) : `${P.esc(s.slice(0, k))}<mark>${P.esc(P.nice(key))}</mark>${P.esc(s.slice(k + P.nice(key).length))}`; };
    R.paras.forEach((p, k) => {
      P.add(ch, "story", `Read ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-readpart">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Read ${k + 1} / ${R.paras.length}`, "Đọc")}
            <p class="pv-ask">${P.esc(P.nice(p.find[0]))}</p>${P.vi(p.find[1])}
            <p class="df-para">${ctx.f ? marked(p.en, p.key) : P.esc(P.nice(p.en))}</p>
            ${ctx.f ? P.at(ctx, 1, `<div class="df-meaning">${P.vi(p.vi)}</div>`) : `<span class="df-hear"${hear(k, "Hear it")}>${EAR}<span>Hear it <span lang="vi">Nghe</span></span></span>`}</div>
        </article>`, (f) => (f ? p.key : p.en));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-readall">${P.kicker("The whole text", "Cả bài đọc")}
        <div class="df-head"><p class="pv-call">${P.esc(P.nice(R.title))}</p>${P.vi(R.titleVi)}</div>
        <ol class="df-text">${R.paras.map((p) => `<li><img src="${P.esc(p.image)}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol>
        <p class="df-note">${P.esc(R.source)}</p>
      </article>`, () => R.paras.map((p) => p.en).join(" "));
    const M = P.misses(), t = P.tap((c) => { const k = Math.floor(show().pos.f / 2); if (c === R.match[k][2]) { M.clear(k); show().next(); } else M.add(k, c); });
    P.add(ch, "check", "Colour it!", R.match.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [thing, im, col, proof] = R.match[k], miss = M.of(k);
      const guessLine = k === 0 && open && guess.c ? `<p class="df-guessed">${guess.c === col ? "Your guess was right!" : `You guessed ${P.esc(guess.c)}.`}</p>${P.vi(guess.c === col ? "Em đoán đúng rồi!" : `Em đã đoán màu ${guess.c}.`)}` : "";
      return `<article class="pv-slide pv-colourit">
        ${P.pic(img(im))}
        <div class="pv-text">${P.kicker(`Colour it! ${k + 1} / ${R.match.length}`, "Tô màu")}
          <p class="pv-ask">What colour is Emma’s ${P.esc(thing)}?</p>${P.vi(`${P.cap(thing)} của Emma màu gì?`)}
          ${pots((c) => (open || miss.has(c) ? "" : t(c, c)), (c) => (open ? (c === col ? "is-right" : "is-dim") : miss.has(c) ? "is-miss" : ""))}
          ${open ? `<p class="df-proof${ctx.fresh ? " is-new" : ""}">“${P.esc(P.nice(proof))}”</p>${guessLine}` : task(P, miss.size, "Read the text again. Tap the colour.", "Đọc lại bài. Chạm vào màu đúng.")}</div>
      </article>`;
    }, (f) => { const m = R.match[Math.floor(f / 2)]; return f % 2 ? m[3] : `What colour is Emma’s ${m[0]}?`; });
  }

  /* ---------- Chapter 6: the listening. Ember takes a thing out of the bag: hear it first, then tap the picture ---------- */
  function listening(P, ch) {
    const F = ch.L && ch.L.listening;
    if (!F) return;
    const hear = P.tap((k) => say(F.items[k].say));
    const M = P.misses(), t = P.tap((o) => { const k = Math.floor(show().pos.f / 2); if (o === F.items[k].answer) { M.clear(k); show().next(); } else M.add(k, o); });
    P.add(ch, "story", "Listen: what’s in the bag?", F.items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = F.items[k], miss = M.of(k);
      return `<article class="pv-slide pv-listenbag">${P.kicker(`Listen ${k + 1} / ${F.items.length}`, "Bài nghe")}
        <div class="df-head"><p class="pv-call">${open ? P.esc(P.nice(it.say)) : "What’s in the bag? Listen!"}</p>${P.vi(open ? "" : "Trong cặp có gì? Nghe nhé!")}
          ${open ? "" : `<span class="df-hear"${hear(k, "Hear it")}>${EAR}<span>Hear it <span lang="vi">Nghe</span></span></span>`}
          ${open ? "" : task(P, miss.size, "Tap the picture.", "Chạm vào hình đúng.")}</div>
        <ul class="df-pics is-four" data-hold>${it.options.map((o) => `<li class="${open ? (o === it.answer ? "is-right" : "is-dim") : miss.has(o) ? "is-miss" : ""}"${open || miss.has(o) ? "" : t(o, o.replace("-", " "))}><img src="${P.esc(img(o))}" alt=""><span>${open && o === it.answer ? P.esc(o.replace("-", " ")) : "&nbsp;"}</span></li>`).join("")}</ul>
        ${open ? "" : `<p class="df-note">${P.esc(F.note)}</p>`}
      </article>`;
    }, (f) => F.items[Math.floor(f / 2)].say);
  }

  /* ---------- Chapter 6: the writing. Tap each word to count it, pick the number; then write about your school things ---------- */
  function writing(P, ch) {
    const Wr = ch.L && ch.L.writing;
    if (!Wr) return;
    const list = Wr.items.slice(0, 4).map((s) => P.nice(s).split(" ")), taps = list.map(() => 0);
    const tw = P.tap((a) => { const [k, j] = a.split("|").map(Number); taps[k] = Math.max(taps[k], j + 1); say(String(taps[k])); P.redraw(); });
    const M = P.misses(), tn = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (Number(v) === list[k].length) { M.clear(k); taps[k] = list[k].length; show().next(); } else M.add(k, v); });
    P.add(ch, "check", "Count the words", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, words = list[k], miss = M.of(k), n = open ? words.length : taps[k];
      return `<article class="pv-slide pv-count">${P.kicker(`Count the words ${k + 1} / ${list.length}`, "Đếm số từ")}
        <div class="df-head"><p class="pv-call">${open ? `${words.length} words!` : "How many words?"}</p>${P.vi(open ? `${words.length} từ! Chữ đầu câu viết hoa, cuối câu có dấu.` : "Câu này có mấy từ? Chạm vào từng từ để đếm.")}</div>
        <p class="df-words" data-hold>${words.map((w, j) => `<span class="${j < n ? "is-on" : ""}"${open ? "" : tw(`${k}|${j}`)}>${j < n ? `<i>${j + 1}</i>` : ""}${j === 0 && open ? `<b>${P.esc(w.charAt(0))}</b>${P.esc(w.slice(1))}` : P.esc(w)}</span>`).join("")}</p>
        ${open ? "" : `<div class="df-nums" data-hold>${[2, 3, 4, 5].map((v) => `<span class="${miss.has(String(v)) ? "is-miss" : ""}"${miss.has(String(v)) ? "" : tn(v, String(v))}>${v}</span>`).join("")}</div>${task(P, miss.size, "Count, then tap the number.", "Đếm rồi chạm vào số.")}`}
      </article>`;
    }, (f) => (f % 2 ? `${list[Math.floor(f / 2)].length} words. ${list[Math.floor(f / 2)].join(" ")}` : list[Math.floor(f / 2)].join(" ")));
    /* write about your school things: tap a thing and a colour, read the sentence, then write it */
    const THINGS = [["crayon", "crayon"], ["notebook", "notebook"], ["glue stick", "glue-stick"], ["sharpener", "sharpener"]];
    const COLS = [["red", "#c8343c"], ["blue", "#2c5aa0"], ["yellow", "#f2c230"], ["green", "#3f8f4e"]];
    const st = { t: 0, c: 0 }, tp = P.tap((a) => { const [kind, i] = a.split("|"); st[kind] = Number(i); P.redraw(); });
    P.add(ch, "check", "My school things", 2, (ctx) => { const [thing, im] = THINGS[st.t], col = COLS[st.c][0], b = (v) => (ctx.f ? "<i>____</i>" : `<b>${P.esc(v)}</b>`);
      return `<article class="pv-slide pv-mythings">
        ${P.pic(img(im))}
        <div class="pv-text">${P.kicker("My school things", "Đồ dùng học tập của mình")}
          <p class="df-task">${ctx.f ? "Now write it in your notebook." : "Tap a thing and a colour."}</p>${P.vi(ctx.f ? "Bây giờ em viết câu vào vở." : "Chạm để chọn đồ vật và màu.")}
          <div class="df-note-card"><p>This is my ${b(thing)}.</p><p>It’s ${b(col)}.</p></div>
          ${ctx.f ? "" : `<ul class="df-row" data-hold>${THINGS.map(([n], i) => `<li class="${st.t === i ? "is-on" : ""}"${tp(`t|${i}`, n)}>${P.esc(n)}</li>`).join("")}</ul>
            <ul class="df-row" data-hold>${COLS.map(([n, hex], i) => `<li class="${st.c === i ? "is-on" : ""}" style="--pot:${hex}"${tp(`c|${i}`, n)}><span class="df-pot" aria-hidden="true"></span>${P.esc(n)}</li>`).join("")}</ul>`}</div>
      </article>`; }, (f) => (f ? "" : `This is my ${THINGS[st.t][0]}. It’s ${COLS[st.c][0]}.`));
  }

  window.PeaPresent.start({
    chapter: "Chapter", chapterVi: "Chương",
    big: "Magic pencil case", bigVi: "Hộp bút thần",
    tints: ["amethyst", "ruby", "sapphire", "jade", "gold", "rose"],
    bigTint: "velvet",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["What do we say?", "Mình nói gì?"],
      3: ["What’s this in the classroom?", "Đây là gì trong lớp học?"],
      4: ["What’s this? Which letter?", "Đây là gì? Chữ cái nào?"],
      5: ["What colour is it?", "Nó màu gì?"],
      6: ["What’s in the bag?", "Trong cặp có gì?"],
    },
    /* each chapter opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-2.webp", title: "Oh no! An empty pencil case!", titleVi: "Ôi không! Hộp bút trống trơn!", at: "55% 45%" },
      2: { image: "assets/img/magic-cloth.webp", title: "What’s under the velvet cloth?", titleVi: "Dưới tấm vải nhung có gì?", at: "60% 45%" },
      3: { image: "assets/img/song-1.webp", title: "Open the book! Open the door!", titleVi: "Mở sách ra! Mở cửa ra!", at: "50% 45%" },
      4: { image: "assets/img/chant.webp", title: "A cat, a dog … and an apple?", titleVi: "Một con mèo, một con chó … và một quả táo?", at: "50% 50%" },
      5: { image: "assets/img/emma-bag.webp", title: "What colour is Emma’s bag?", titleVi: "Cặp sách của Emma màu gì?", at: "50% 45%" },
      6: { image: "assets/img/mystery-bag.webp", title: "Shh! What’s in the bag?", titleVi: "Suỵt! Trong cặp có gì?", at: "45% 50%" },
      big: { image: "assets/img/classroom.webp", title: "Fill Ember’s magic pencil case!", titleVi: "Làm đầy hộp bút thần của Ember!", at: "50% 50%" },
    },
    intro: { title: ["Today’s pages", "Hôm nay mình học gì"],
      names: { magic: ["The magic question", "Câu hỏi thần kì"], storycheck: ["Yes or no?", "Đúng hay sai?"] },
      book: { song: "song", chant: "chant", reading: "reading", listening: "listen", writing: "writing" } },   /* the book's own parts, so the plan names what the slides hold */
    /* the can-do lines that the unit review ticks, one chapter at a time */
    goals: {
      1: [["I can name five school things.", "Em gọi tên được năm đồ dùng học tập."],
        ["I can say Hello, I’m … and Here you are.", "Em nói được Hello, I’m … và Here you are."]],
      2: [["I can ask What’s this?", "Em hỏi được What’s this?"],
        ["I can say It’s a pencil and It’s an eraser.", "Em nói được It’s a pencil và It’s an eraser."]],
      3: [["I can name five things in the classroom.", "Em gọi tên được năm đồ vật trong lớp học."],
        ["I can say Open the book! and Close the window!", "Em nói được Open the book! và Close the window!"]],
      4: [["I can say A, B, C, D and their sounds.", "Em đọc được A, B, C, D và âm của chúng."],
        ["I can say an apple, a bird, a cat, a dog.", "Em nói được an apple, a bird, a cat, a dog."]],
      5: [["I can read about Emma’s school bag.", "Em đọc được bài về cặp sách của Emma."],
        ["I can say It’s red and It’s a blue book.", "Em nói được It’s red và It’s a blue book."]],
      6: [["I can ask What’s in the bag?", "Em hỏi được What’s in the bag?"],
        ["I can count the words in a sentence.", "Em đếm được số từ trong một câu."]],
    },
    review: {
      title: ["The storybook: what we learned", "Cuốn sách truyện: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["The pencil case is full: I can …", "Hộp bút đã đầy: em làm được …"],
      done: ["Ember is ready for school!", "Ember đã sẵn sàng đi học!"],
      doneImage: "assets/img/hero.webp",
    },
    teams: [["Dragons", "Đội Rồng"], ["Owls", "Đội Cú"]],
    flow: {
      1: ["cover", "intro", "words:zoom", "story", "story-all", "storycheck", "structure", "grammar:quick", "flash", "lesson-review"],
      2: ["cover", "intro", "words:listen", "structure", "grammar", "magic", "yesno", "mystery", "lesson-review"],
      3: ["cover", "intro", "peek", "words:act", "song", "structure", "grammar:table", "match", "spin", "lesson-review"],
      4: ["cover", "intro", "words:spell", "chant", "structure", "grammar-intro", "grammar-steps:quick", "odd", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "board", "reading", "structure", "grammar", "order", "teams", "lesson-review"],
      6: ["cover", "intro", "words:reveal", "listening", "structure", "grammar-intro", "grammar-steps:table", "writing", "chat", "recall", "missing", "lesson-review"],
      big: ["cover", "review-map", "review", "magic", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "stack" },
      2: { word: "stack" },
      3: { word: "flip", gram: "stack" },
      4: { word: "stack", gram: "flip" },
      5: { gram: "flip", quiz: "stack" },
      6: { word: "stack", quiz: "flip" },
    },
    kinds: {
      magic(P, ch) { magic(P, ch); },               /* the unit's own slide: a thing under the velvet cloth, a or an? */
      storycheck(P, ch) { storyCheck(P, ch); },     /* yes or no about the story, with the line that proves it */
      song(P, ch) { song(P, ch); },                 /* the book's song by title: catch its words, then our action lines */
      chant(P, ch) { chant(P, ch); },               /* our A–D chant: which picture starts with the letter? */
      reading(P, ch) { reading(P, ch); },           /* Emma's text: guess, read part by part, the whole text, colour each thing */
      listening(P, ch) { listening(P, ch); },       /* hear the line first, then tap the picture */
      writing(P, ch) { writing(P, ch); },           /* count the words, then write about your own school things */
    },
    end: "Ember’s pencil case is full. Great work, everyone!", endVi: "Hộp bút của Ember đã đầy. Cả lớp giỏi lắm!",
    home: "Dragon First Day",
  });
})();
