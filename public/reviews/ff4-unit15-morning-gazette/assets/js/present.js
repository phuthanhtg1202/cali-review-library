/* Morning Gazette, Family and Friends 4 Unit 15: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one page of the newspaper, and each one runs its own way.
   1 Good news, bad news   all the jobs on one board, a peek, the rest heard first, the story, good news or bad news?,
                           the useful lines, the structure, mystery boxes
   2 What were you doing?  the words acted out, the structure, block-by-block grammar, the newsflash (what happened?),
                           ask and answer, put it in order, the questions
   3 They’re almost there! the words out of the blur, the structure as a pattern table, the song (listen for there,
                           they’re, their, then the practice lines), odd one out, what’s missing
   4 Sound twins           the words spelled, the structure, which spelling?, the chant, quick grammar, guess the word
   5 Three Wishes          the story first (guess, read part by part, see it whole, check the guesses, tell it in order),
                           the words zoomed, the structure, quick grammar, a flash game
   6 Wishes and endings    listen first and pick each wish, the words, the structure, the speech-mark check,
                           write an ending, yes or no, spin the wheel
   Front page              every page on one slide, one review per page, the newsflash again, two teams,
                           mixed questions, then the can-do list */
(() => {
  const U = window.PEA_UNIT;
  const img = (name) => `assets/img/${name}.webp`;
  const show = () => window.PeaPresent.show;
  const say = (text) => window.PeaKit.say(window.PeaKit.plain(text), { rate: 0.8 });
  const L = (id) => U.lessons.find((x) => x.id === id);
  const ic = (name) => `<img class="pv-ic" src="${img(`icon-${name}`)}" alt="">`;
  const hearBtn = (attrs, label = "Hear it", vi = "Nghe") => `<span class="gz-hear"${attrs}>${ic("speak")}<span>${label} <span lang="vi">${vi}</span></span></span>`;
  const TRY = ["Not this one. Try again!", "Chưa đúng. Thử lại nhé!"];
  const task = (P, missed, en, vi) => `<p class="gz-task">${P.esc(missed ? TRY[0] : en)}</p>${P.vi(missed ? TRY[1] : vi)}`;
  const NEWS = ["good", "good", "bad", "good", "good", "good"];

  /* ---------- Page 1: each story picture, good news or bad news? (this unit's own slide) ---------- */
  function headlines(P, ch) {
    const panels = ch.L.story.panels;
    panels.forEach((p, k) => {
      const missed = new Set();
      const t = P.tap((arg) => { if (arg === NEWS[k]) { missed.clear(); show().next(); } else { missed.add(arg); P.redraw(); } });
      P.add(ch, "check", `Headline ${k + 1}`, 2, (ctx) => {
        const open = ctx.f === 1, good = NEWS[k] === "good";
        return `<article class="pv-slide pv-headline">${P.pic(p.image)}<div class="pv-text">${P.kicker(`Headline ${k + 1} / ${panels.length}`, "Tin vui hay tin buồn?")}
          ${open ? `<p class="gz-banner is-${NEWS[k]}${ctx.fresh ? " is-new" : ""}">${good ? "GOOD NEWS!" : "BAD NEWS!"}</p>${P.vi(good ? "Tin vui!" : "Tin buồn!")}
            <p class="gz-quote"><b>${P.esc(p.lines[0][0])}:</b> ${P.esc(P.nice(p.lines[0][1]))}</p>${P.vi(p.lines[0][2])}`
          : `<p class="pv-ask">Good news or bad news?</p>${task(P, missed.size, "Look at the picture. Tap one.", "Nhìn tranh rồi chạm vào một ô.")}
            <ul class="gz-opts is-big" data-hold>${[["good", "Good news", "Tin vui"], ["bad", "Bad news", "Tin buồn"]].map(([x, en, vi]) => `<li class="is-${x}${missed.has(x) ? " is-miss" : ""}"${missed.has(x) ? "" : t(x)}>${en} <span lang="vi">${vi}</span></li>`).join("")}</ul>`}
        </div></article>`;
      }, (f) => (f === 1 ? `${NEWS[k] === "good" ? "Good news!" : "Bad news!"} ${p.lines[0][1]}` : "Good news or bad news?"));
    });
  }

  /* ---------- Page 2 and the front page: the newsflash. A long action, then tap what broke in ---------- */
  function newsflash(P, ch) {
    const B = L("2").builder, longs = B.pickers[0].options, shorts = B.pickers[1].options;
    const rounds = ch.big ? [[1, 0]] : [[0, 2], [1, 0], [2, 1]];
    rounds.forEach(([i, j], n) => {
      const row = B.rows.find((r) => r.pick[0] === i && r.pick[1] === j), missed = new Set();
      const t = P.tap((arg) => { if (Number(arg) === j) { missed.clear(); show().next(); } else { missed.add(Number(arg)); P.redraw(); } });
      const plain = (s) => window.PeaKit.sentence(s);
      P.add(ch, "grammar", `Newsflash ${n + 1}`, 3, (ctx) => `<article class="pv-slide pv-newsflash no-pic">
          ${P.kicker(`Newsflash ${n + 1} / ${rounds.length}`, "Bản tin nhanh")}
          <div class="gz-flash">
            <figure class="is-long"><img src="${P.esc(longs[i].image)}" alt=""><figcaption>${P.esc(plain(row.a).split(" when ")[0])}…</figcaption></figure>
            ${ctx.f === 0 ? `<div class="gz-flash-ask"><p class="pv-ask">… when what happened?</p>${task(P, missed.size, "Tap the newsflash.", "Chạm vào việc xen vào.")}
              <ul class="gz-flashes" data-hold>${shorts.map((s, k) => `<li class="${missed.has(k) ? "is-miss" : ""}"${missed.has(k) ? "" : t(k)}><img src="${P.esc(s.image)}" alt=""><span>${P.esc(s.label)}</span></li>`).join("")}</ul></div>`
            : `<figure class="is-short${ctx.f === 1 && ctx.fresh ? " is-new" : ""}"><img src="${P.esc(shorts[j].image)}" alt=""><figcaption>${P.esc(shorts[j].label)}</figcaption></figure>`}
          </div>
          ${ctx.f >= 1 ? `<p class="gz-answer${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(plain(row.a)))}</p>${P.vi(row.aVi)}` : ""}
          ${ctx.f === 2 ? `<p class="gz-small">${P.esc(P.nice(plain(row.q)))}</p>${P.vi(row.qVi)}` : ""}
        </article>`, (f) => (f === 0 ? `${plain(row.a).split(" when ")[0]} when what happened?` : f === 1 ? plain(row.a) : plain(row.q)));
    });
  }

  /* ---------- Page 3: the song, then our practice lines two at a time ---------- */
  function song(P, ch) {
    const S = ch.L.song;
    const words = new Set();
    const tw = P.tap((w) => { if (words.has(w)) words.delete(w); else words.add(w); say(w); P.redraw(); });
    P.add(ch, "story", `Song: ${S.title}`, 1, () => `<article class="pv-slide pv-song">
        ${P.pic(img("hilltop"))}<div class="pv-text">${P.kicker(`Song · Student Book page ${S.page}`, "Bài hát trong sách")}
          <p class="pv-call">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
          <p class="gz-task">Sing the song from the book. Tap a word each time you hear it:</p>${P.vi("Hát bài trong sách. Mỗi lần nghe thấy từ nào thì chạm vào từ đó:")}
          <ul class="gz-opts" data-hold>${S.listenFor.map((w) => `<li class="${words.has(w) ? "is-on" : ""}"${tw(w)}>${P.esc(P.nice(w))}</li>`).join("")}</ul></div></article>`, () => S.title);
    const CHOICES = ["there", "they’re", "their"];
    for (let v = 0; v < S.lines.length; v += 2) {
      const pair = S.lines.slice(v, v + 2), missed = new Set();
      const t = P.tap((arg) => { const f = show().pos.f, [j, w] = String(arg).split("|"); if (+j !== f) return; if (w.toLowerCase() === pair[f].answer.toLowerCase()) { missed.clear(); show().next(); } else { missed.add(`${f}|${w}`); P.redraw(); } });
      P.add(ch, "story", `Practice lines ${v + 1}–${v + 2}`, 3, (ctx) => `<article class="pv-slide pv-songgap">
          ${P.pic(pair[Math.min(ctx.f, 1)].image)}<div class="pv-text">${P.kicker(`Practice lines ${v / 2 + 1} / ${S.lines.length / 2}`, "Điền there, they’re hay their")}
          <ol class="gz-lines">${pair.map((l, i) => { const open = i < ctx.f, cap = /^___/.test(l.line); return `<li class="${i === ctx.f ? "is-now" : ""}">
            <p>${open ? P.esc(P.nice(l.line.replace("___", l.answer))) : P.esc(P.nice(l.line)).replace("___", '<span class="gz-gap">_____</span>')}</p>${open ? P.vi(l.vi) : ""}
            ${i === ctx.f ? `<ul class="gz-opts" data-hold>${CHOICES.map((c) => { const w = cap ? c[0].toUpperCase() + c.slice(1) : c; return missed.has(`${i}|${w}`) ? `<li class="is-miss">${P.esc(w)}</li>` : `<li${t(`${i}|${w}`)}>${P.esc(w)}</li>`; }).join("")}</ul>` : ""}</li>`; }).join("")}</ol>
          ${ctx.f === 2 ? `<p class="gz-task">Say the two lines together!</p>${P.vi("Cả lớp đọc hai câu nào!")}` : ""}</div></article>`,
        (f) => (f > 0 ? pair[f - 1].line.replace("___", pair[f - 1].answer) : ""));
    }
    P.add(ch, "story", "All the lines", 1, () => `<article class="pv-slide pv-songall no-pic">
        ${P.kicker("All the practice lines", "Tất cả các câu")}
        <ol class="gz-whole">${S.lines.map((l) => `<li><img src="${P.esc(l.image)}" alt=""><span>${P.esc(P.nice(l.line.replace("___", l.answer)))}</span></li>`).join("")}</ol>
        <p class="gz-small">${P.esc(S.source)}</p></article>`, () => S.lines.map((l) => l.line.replace("___", l.answer)).join(" "));
  }

  /* ---------- Page 4: hear the sentence, pick the spelling ---------- */
  function twins(P, ch) {
    const words = ch.L.words, list = P.shuffle(ch.L.pairs.flatMap((pair) => pair.map((w) => ({ w, pair })))).slice(0, 6), missed = new Set();
    const t = P.tap((arg) => {
      const k = Math.floor(show().pos.f / 2);
      if (arg === "hear") { say(words.find((x) => x.word === list[k].w).model); return; }
      if (arg === list[k].w) { missed.clear(); show().next(); } else { missed.add(arg); P.redraw(); }
    });
    P.add(ch, "check", "Which spelling?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = list[k], w = words.find((x) => x.word === it.w);
      return `<article class="pv-slide pv-twins">${P.pic(w.image)}<div class="pv-text">${P.kicker(`Which spelling? ${k + 1} / ${list.length}`, "Viết thế nào?")}
        ${open ? `<p class="gz-word${ctx.fresh ? " is-new" : ""}">${P.esc(w.word)}</p>${P.vi(w.vi)}<p class="gz-small">${P.esc(P.nice(w.model))}</p>`
          : `${hearBtn(t("hear"), "Hear the sentence", "Nghe câu")}${task(P, missed.size, "Which word do you hear?", "Em nghe thấy từ nào?")}
            <ul class="gz-opts is-big" data-hold>${it.pair.map((x) => `<li class="${missed.has(x) ? "is-miss" : ""}"${missed.has(x) ? "" : t(x)}>${P.esc(x)}</li>`).join("")}</ul>`}
      </div></article>`;
    }, (f) => (f % 2 ? list[Math.floor(f / 2)].w : words.find((x) => x.word === list[Math.floor(f / 2)].w).model));
  }

  /* ---------- Page 4: the chant, tap every sound-twin word ---------- */
  function chant(P, ch) {
    const T = ch.L.chant, set = new Set(T.words), isTwin = (w) => set.has(w.toLowerCase().replace(/[^a-z]/g, ""));
    for (let v = 0; v < T.lines.length; v += 3) {
      const part = T.lines.slice(v, v + 3), hits = new Set(), no = new Set();
      const ids = part.flatMap(([en], i) => en.split(" ").map((w, j) => ({ id: `${i}-${j}`, hit: isTwin(w) })));
      const total = ids.filter((x) => x.hit).length;
      const t = P.tap((id) => { const x = ids.find((y) => y.id === id); (x.hit ? hits : no).add(id); say(part[+id.split("-")[0]][0].split(" ")[+id.split("-")[1]]); P.redraw(); });
      P.add(ch, "story", `Chant ${v / 3 + 1}`, 2, (ctx) => `<article class="pv-slide pv-chant">
          ${P.pic(T.image)}<div class="pv-text">${P.kicker(`Chant: ${T.title}`, T.titleVi)}
          <ol class="gz-chant">${part.map(([en, vi], i) => `<li><p>${en.split(" ").map((w, j) => { const id = `${i}-${j}`, lit = isTwin(w) && (ctx.f === 1 || hits.has(id));
            return `<span class="gz-cw${lit ? " is-hit" : no.has(id) ? " is-miss" : ""}"${lit || no.has(id) ? "" : t(id)}>${P.esc(w)}</span>`; }).join(" ")}</p>${ctx.f === 1 ? P.vi(vi) : ""}</li>`).join("")}</ol>
          <p class="gz-task">${ctx.f === 1 ? "Say the chant and clap on every sound twin!" : `Tap the sound twins: ${hits.size} of ${total}`}</p>${P.vi(ctx.f === 1 ? "Đọc chant và vỗ tay ở mỗi từ đồng âm!" : "Chạm vào các từ đồng âm.")}</div></article>`,
        (f) => (f === 1 ? part.map((l) => l[0]).join(" ") : ""));
    }
  }

  /* ---------- Page 5: Three Wishes. Guess, read part by part, see it whole, check, then tell it in order ---------- */
  function tale(P, ch) {
    const R = ch.L.reading, picked = new Set();
    const g = P.tap((k) => { const n = Number(k); if (picked.has(n)) picked.delete(n); else picked.add(n); P.redraw(); });
    P.add(ch, "story", "Before reading", 1, () => `<article class="pv-slide pv-guesses no-pic">
        ${P.kicker("Before reading · Student Book page 124", "Trước khi đọc")}
        <p class="pv-call">A magic fish gives three wishes. What will they wish for?</p>${P.vi("Con cá thần cho ba điều ước. Họ sẽ ước gì? Chạm vào tranh em đoán.")}
        <ul class="gz-ideas" data-hold>${R.guesses.map(([pic, en], k) => `<li class="${picked.has(k) ? "is-picked" : ""}"${g(k)}><img src="${img(pic)}" alt=""><span>${P.esc(en)}</span></li>`).join("")}</ul></article>`, () => "A magic fish gives three wishes. What will they wish for?");
    R.paras.forEach((p, k) => {
      const t = P.tap(() => say(p.en));
      P.add(ch, "story", `Three Wishes ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-talepart">
          ${P.pic(p.image)}<div class="pv-text">${P.kicker(`Three Wishes ${k + 1} / ${R.paras.length}`, "Ba điều ước")}
          <p class="gz-para">${P.esc(P.nice(p.en))}</p>${ctx.f === 1 ? P.vi(p.vi) : ""}${hearBtn(t(""))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "The whole story", 1, () => `<article class="pv-slide pv-taleall no-pic">
        ${P.kicker("Three Wishes", "Cả câu chuyện")}
        <div class="gz-column">${R.paras.map((p) => `<p>${P.esc(P.nice(p.en))}</p>`).join("")}</div>
        <p class="gz-small">${P.esc(R.source)}</p></article>`, () => R.paras.map((p) => p.en).join(" "));
    P.add(ch, "check", "Were we right?", R.guesses.length, (ctx) => `<article class="pv-slide pv-guesscheck no-pic">
        ${P.kicker("Were we right?", "Mình đoán đúng không?")}
        <ul class="gz-ideas">${R.guesses.map(([pic, en, yes], k) => `<li class="${k <= ctx.f ? (yes ? "is-right" : "is-dim") : ""}${k === ctx.f && ctx.fresh ? " is-new" : ""}"><img src="${img(pic)}" alt=""><span>${P.esc(en)}</span>${k <= ctx.f ? `<b>${yes ? "Yes!" : "No"}</b>` : ""}</li>`).join("")}</ul>
      </article>`, (f) => `${R.guesses[f][1]}? ${R.guesses[f][2] ? "Yes!" : "No."}`);
    const order = [0, 1, 2, 3], places = P.shuffle([0, 1, 2, 3]), wrong = new Set();
    const o = P.tap((arg) => { const k = Number(arg); if (k === show().pos.f) { wrong.clear(); show().next(); } else { wrong.add(k); P.redraw(); } });
    P.add(ch, "check", "Tell it in order", order.length + 1, (ctx) => `<article class="pv-slide pv-taleorder no-pic">
        ${P.kicker("Tell it in order", "Kể theo thứ tự")}
        <p class="gz-task">${P.esc(ctx.f >= order.length ? "Now tell the story!" : wrong.size ? TRY[0] : ctx.f === 0 ? "What happened first? Tap it." : "What happened next?")}</p>
        ${P.vi(ctx.f >= order.length ? "Cả lớp kể lại truyện nào!" : wrong.size ? TRY[1] : ctx.f === 0 ? "Chuyện gì xảy ra đầu tiên? Chạm vào câu đó." : "Tiếp theo là gì?")}
        <ul class="gz-events" data-hold>${places.map((k) => `<li class="${k < ctx.f ? "is-done" : wrong.has(k) ? "is-miss" : ""}"${k < ctx.f ? "" : o(k)}>${k < ctx.f ? `<b>${k + 1}</b>` : ""}${P.esc(P.nice(R.order[k]))}</li>`).join("")}</ul>
      </article>`, (f) => (f > 0 ? R.order[f - 1] : ""));
  }

  /* ---------- Page 6: listen first, then pick each wish ---------- */
  function radio(P, ch) {
    const N = ch.L.listening, whole = N.lines.map((l) => l[1]).join(" ");
    const play = P.tap(() => say(whole));
    P.add(ch, "story", "Listen", 1, () => `<article class="pv-slide pv-radio">
        ${P.pic(N.image)}<div class="pv-text">${P.kicker("Listening · Student Book page 125", "Bài nghe")}
        <p class="pv-call">What does everyone wish for?</p>${P.vi("Mỗi người ước gì?")}
        ${hearBtn(play(""), "Play the family’s talk", "Nghe cả nhà nói")}
        <p class="gz-small" lang="vi">${P.esc(N.noteVi)}</p></div></article>`, () => whole);
    const missed = new Set();
    const t = P.tap((arg) => {
      const k = Math.floor(show().pos.f / 2);
      if (arg === "again") { say(whole); return; }
      if (arg === N.wishes[k][1]) { missed.clear(); show().next(); } else { missed.add(arg); P.redraw(); }
    });
    P.add(ch, "check", "Whose wish?", N.wishes.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [who, right, line, lineVi, opts] = N.wishes[k];
      return `<article class="pv-slide pv-wishes no-pic">${P.kicker(`Which wish? ${k + 1} / ${N.wishes.length}`, "Điều ước nào?")}
        <p class="pv-ask">What does ${P.esc(who)} wish for?</p>${P.vi(`${who} ước gì?`)}
        <ul class="gz-ideas is-three" data-hold>${opts.map((name) => `<li class="${open ? (name === right ? "is-right" : "is-dim") : missed.has(name) ? "is-miss" : ""}"${open || missed.has(name) ? "" : t(name)}><img src="${img(name)}" alt=""></li>`).join("")}</ul>
        ${open ? `<p class="gz-answer${ctx.fresh ? " is-new" : ""}">“${P.esc(P.nice(line))}”</p>${P.vi(lineVi)}` : `${hearBtn(t("again"), "Listen again", "Nghe lại")}${missed.size ? P.vi(TRY[1]) : ""}`}
      </article>`;
    }, (f) => { const x = N.wishes[Math.floor(f / 2)]; return f % 2 ? x[2] : ""; });
    P.add(ch, "story", "Read along", 1, () => `<article class="pv-slide pv-script no-pic">
        ${P.kicker("Read along", "Đọc theo")}
        <ol class="gz-script">${N.lines.map(([who, en]) => `<li class="${who === "Mom" ? "is-mom" : ""}"><b>${P.esc(who)}</b> ${P.esc(P.nice(en))}</li>`).join("")}</ol>
        <p class="gz-small">${P.esc(N.source)}</p></article>`, () => whole);
  }

  /* ---------- Page 6: speech marks, then an ending together ---------- */
  function marks(P, ch) {
    const W = ch.L.writing, items = W.items.map((opts) => ({ right: opts[0], shown: P.shuffle([...opts]) })), missed = new Set();
    const t = P.tap((x) => { const k = Math.floor(show().pos.f / 2); if (x === items[k].right) { missed.clear(); show().next(); } else { missed.add(x); P.redraw(); } });
    P.add(ch, "check", "Speech marks", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = items[k];
      return `<article class="pv-slide pv-marks no-pic">${P.kicker(`Speech marks ${k + 1} / ${items.length}`, "Dấu ngoặc kép")}
        <p class="pv-ask">Which one is right?</p>${P.vi("Câu nào đúng?")}
        <ul class="gz-sents" data-hold>${it.shown.map((x) => `<li class="${open ? (x === it.right ? "is-right" : "is-dim") : missed.has(x) ? "is-miss" : ""}"${open || missed.has(x) ? "" : t(x)}>${P.esc(x)}</li>`).join("")}</ul>
        ${missed.size && !open ? P.vi(TRY[1]) : ""}</article>`;
    }, (f) => (f % 2 ? items[Math.floor(f / 2)].right : "Which one is right?"));
    let sel = 0;
    const R = L("5").reading;
    const c = P.tap((j) => { sel = Number(j); P.redraw(); });
    P.add(ch, "grammar", "Write an ending", 2, (ctx) => `<article class="pv-slide pv-ending">
        ${P.pic(img(W.endings[sel][2]))}<div class="pv-text">${P.kicker(ctx.f ? "Now you write" : "Choose an ending", ctx.f ? "Đến lượt em viết" : "Chọn đoạn kết")}
        <p class="gz-small">${P.esc(P.nice(R.paras[R.paras.length - 2].en))}</p>
        ${ctx.f ? `<div class="gz-note"><p>______ ______ ______.</p><p>“______,” said ______.</p></div><p class="gz-task">Write your own ending in your notebook. Use speech marks!</p>${P.vi("Viết đoạn kết của em vào vở. Nhớ dùng dấu ngoặc kép!")}`
          : `<ul class="gz-sents" data-hold>${W.endings.map(([en], j) => `<li class="${sel === j ? "is-on" : ""}"${c(j)}>${P.esc(P.nice(en))}</li>`).join("")}</ul>${P.vi(W.endings[sel][1])}`}
        </div></article>`, (f) => (f ? "" : W.endings[sel][0]));
  }

  const cover = (name, title, titleVi, at = "50% 45%") => ({ image: img(name), title, titleVi, at });
  const ICONS = {};
  ["check", "cross", "star", "ear", "hand", "box", "words", "story", "grammar", "song", "reading", "listen", "writing", "goals", "play", "passage", "close"].forEach((k) => { ICONS[k] = img(`icon-${k}`); });

  window.PeaPresent.start({
    chapter: "Page", chapterVi: "Trang",
    big: "The front page", bigVi: "Trang nhất",
    tints: ["sun", "red", "sky", "blue", "sun", "red"],
    bigTint: "ink",
    icons: ICONS,
    calm: true,
    immersive: true,
    asks: {
      1: ["What’s his job? What’s her job?", "Người đó làm nghề gì?"],
      2: ["What were they doing?", "Lúc đó họ đang làm gì?"],
      3: ["Where are they? Whose is it?", "Họ ở đâu? Đồ của ai?"],
      4: ["Which spelling?", "Viết thế nào?"],
      5: ["What can you see?", "Em nhìn thấy gì?"],
      6: ["What do you wish for?", "Em ước gì?"],
    },
    covers: {
      1: cover("cover-1", "Good news or bad news?", "Tin vui hay tin buồn?"),
      2: cover("cover-2", "Ring, ring! What were you doing?", "Reng reng! Lúc đó bạn đang làm gì?"),
      3: cover("cover-3", "They’re almost there!", "Các bạn sắp tới nơi rồi!"),
      4: cover("cover-4", "Sound twins: see the sea!", "Từ đồng âm: see và sea!"),
      5: cover("cover-5", "A magic fish and three wishes", "Con cá thần và ba điều ước"),
      6: cover("cover-6", "If you had one wish…", "Nếu em có một điều ước…"),
      big: cover("cover-big", "Stop the press! Print the front page!", "Dừng máy in! In trang nhất nào!"),
    },
    intro: { title: ["Today’s page", "Trang báo hôm nay"],
      names: { headlines: ["Good news or bad news?", "Tin vui hay tin buồn?"], newsflash: ["Newsflash", "Bản tin nhanh"], twins: ["Which spelling?", "Viết thế nào?"], marks: ["Speech marks", "Dấu ngoặc kép"] },
      book: { song: "song", chant: "chant", tale: "reading", radio: "listen", marks: "writing" } },
    goals: {
      1: [["I can name ten jobs.", "Em gọi tên được mười nghề."], ["I can say “Good news!” and “Bad news!”", "Em nói được “Good news!” và “Bad news!”"]],
      2: [["I can say what someone was doing.", "Em nói được ai đó đang làm gì trong quá khứ."], ["I can use when: … was writing when the phone rang.", "Em dùng được when để nối hai việc."]],
      3: [["I can use there, they’re and their.", "Em dùng đúng there, they’re và their."], ["I can sing the song.", "Em hát được bài hát."]],
      4: [["I can spell sound twins: see, sea, hear, here, wear, where, write, right.", "Em viết đúng các từ đồng âm."]],
      5: [["I can read “Three Wishes”.", "Em đọc hiểu được truyện “Ba điều ước”."], ["I can say “I wish I had …”", "Em nói được “I wish I had …”"]],
      6: [["I can listen for wishes.", "Em nghe được các điều ước."], ["I can use speech marks and write an ending.", "Em dùng được dấu ngoặc kép và viết đoạn kết."]],
    },
    review: { title: ["Good news, bad news", "Tin vui, tin buồn"], prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Look what you can do!", "Xem em làm được gì này!"], done: ["The front page is ready. Read all about it!", "Trang nhất xong rồi. Mời cả nhà đọc báo!"], doneImage: img("hot-off-press") },
    teams: [["Reporters", "Đội Phóng viên"], ["Editors", "Đội Biên tập"]],
    flow: {
      1: ["cover", "intro", "board", "peek", "words-b:listen", "story", "headlines", "grammar:quick", "structure", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:act", "structure", "grammar", "newsflash", "chat", "order", "checks", "lesson-review"],
      3: ["cover", "intro", "words:reveal", "structure", "grammar:table", "song", "odd", "missing", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "twins", "chant", "grammar:quick", "guess", "lesson-review"],
      5: ["cover", "intro", "tale", "words:zoom", "structure", "grammar:quick", "flash", "lesson-review"],
      6: ["cover", "intro", "radio", "words", "structure", "grammar-intro", "grammar-steps", "marks", "yesno", "spin", "lesson-review"],
      big: ["cover", "review-map", "review", "newsflash", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "stack" },
      2: { word: "stack", gram: "flip" },
      3: { word: "flip", pattern: "stack" },
      4: { word: "stack", gram: "flip" },
      5: { word: "flip", quiz: "stack" },
      6: { word: "stack", quiz: "flip" },
    },
    kinds: {
      headlines(P, ch) { headlines(P, ch); },   /* this unit's own slide: good news or bad news? */
      newsflash(P, ch) { newsflash(P, ch); },
      song(P, ch) { song(P, ch); },
      twins(P, ch) { twins(P, ch); },
      chant(P, ch) { chant(P, ch); },
      tale(P, ch) { tale(P, ch); },
      radio(P, ch) { radio(P, ch); },
      marks(P, ch) { marks(P, ch); },
    },
    end: "Great reporting! The newspaper is ready!", endVi: "Các em làm phóng viên giỏi lắm! Tờ báo xong rồi!",
    home: "Morning Gazette",
  });
})();
