/* Pulse Kingdom, Family and Friends 1 Unit 3: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one tower window of the kingdom, and each window lights its own way.
   1 This is my nose!       act each body word out, the face-paint story, the whole story, follow the signal (the glass child lights
                            a part: This is my … or These are my …?), the structure, quick lines, point to it, what's missing
   2 One nose, two ears     the structure first, the grammar as a pattern table, every word on one board, follow the signal with one
                            pane or two, sentences in order, mystery boxes
   3 Ten fingers            close-ups of the words, the song card (tap each word you hear) and our action rhyme (which word is
                            missing?), the structure, the grammar block by block, yes or no, two teams
   4 Ink, jelly, kite, lion spell the words, letter windows (hear it, pick the first letter), the chant line by line, the structure,
                            quick lines, a flash game
   5 Make a paper lion      a spotlight peek, the words out of the blur, the reading (what you need, one step a slide, the whole
                            page), put the steps in order, the structure, the grammar block by block, match, spin the wheel
   6 Who am I?              listen first (who is behind the window?), half the words heard first, the rest out of the blur, the
                            structure, a pattern table, ask and answer, whole sentences and My body (writing), guess the word
   Rose window              the window map (every lesson on one slide), one review slide per window, follow the signal with every
                            body part, mystery boxes, two teams, mixed questions, then the can-do list lights every window
   Every window opens on a full-screen picture with an exciting title and what we light today (four picture quarters), ends with
   its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const U = window.PEA_UNIT;
  const show = () => window.PeaPresent.show;
  const next = () => show().next();
  const lessonOf = (k) => U.lessons.find((L) => L[k]);

  /* the glass child: the same stained-glass figure as the review page */
  const PART_IDS = { face: ["face"], nose: ["nose"], ear: ["ear-l", "ear-r"], eye: ["eye-l", "eye-r"], eyebrow: ["eyebrow-l", "eyebrow-r"], arm: ["arm-l", "arm-r"],
    hand: ["hand-l", "hand-r"], finger: ["hand-l", "hand-r"], leg: ["leg-l", "leg-r"], shoulder: ["shoulder-l", "shoulder-r"] };
  const singular = (word) => String(word).toLowerCase().replace(/s$/, "");
  const isPart = (w) => !!PART_IDS[singular(w.word)];
  const ONLY_ONE = new Set(["face", "nose"]);
  const ONE_VI = { face: "khuôn mặt", nose: "cái mũi", ear: "cái tai", eye: "con mắt", eyebrow: "hàng lông mày", arm: "cánh tay", hand: "bàn tay", leg: "cái chân", shoulder: "bờ vai", finger: "ngón tay" };
  const TWO_VI = (one) => (one === "finger" ? "các ngón tay" : `hai ${ONE_VI[one]}`);
  function glassChild(lit = []) {
    const on = new Set(lit), p = (id, tag, attrs) => `<${tag} class="gc-pane gc-${id.replace(/-[lr]$/, "")}${on.has(id) ? " is-lit" : ""}" ${attrs}/>`;
    return `<svg class="pv-glass-child" viewBox="0 0 200 300" aria-hidden="true">
      <path class="gc-body" d="M74 118h52l8 74H66z"/>
      ${p("shoulder-l", "ellipse", 'cx="70" cy="124" rx="15" ry="11"')}${p("shoulder-r", "ellipse", 'cx="130" cy="124" rx="15" ry="11"')}
      ${p("arm-l", "path", 'd="M58 130l13 6-12 58-13-4z"')}${p("arm-r", "path", 'd="M142 130l-13 6 12 58 13-4z"')}
      ${p("hand-l", "circle", 'cx="50" cy="205" r="12"')}${p("hand-r", "circle", 'cx="150" cy="205" r="12"')}
      ${p("leg-l", "path", 'd="M74 192h22l-2 80H78z"')}${p("leg-r", "path", 'd="M104 192h22l-4 80h-16z"')}
      <path class="gc-foot" d="M74 272h24v10H70zM102 272h24l4 10h-28z"/>
      ${p("ear-l", "ellipse", 'cx="60" cy="68" rx="9" ry="14"')}${p("ear-r", "ellipse", 'cx="140" cy="68" rx="9" ry="14"')}
      ${p("face", "circle", 'cx="100" cy="66" r="40"')}
      ${p("eyebrow-l", "path", 'd="M78 50q9-7 18 0l-1 5q-8-5-16 0z"')}${p("eyebrow-r", "path", 'd="M104 50q9-7 18 0l-1 5q-8-5-16 0z"')}
      ${p("eye-l", "circle", 'cx="87" cy="64" r="6"')}${p("eye-r", "circle", 'cx="113" cy="64" r="6"')}
      ${p("nose", "path", 'd="M100 70l7 14h-14z"')}
      <path class="gc-mouth" d="M86 92q14 10 28 0"/>
    </svg>`;
  }
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  /* a Hear button: it speaks, it never moves the slide on */
  const hear = (P, text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="pk-hear" data-pk-say="${P.esc(P.K.plain(text))}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-pk-say]");
    if (b) { e.stopPropagation(); window.PeaKit.say(b.dataset.pkSay, { rate: 0.8 }); }
  }, true);
  const TRY = ["Not this one. Try again!", "Chưa đúng. Thử lại nhé!"];

  /* ---------- the unit's own slide: follow the signal ----------
     A part of the glass child lights up; the class touches that part on themselves and picks This is my … or These are my ….
     In "count" the same part is lit once (one pane) or twice (both panes), so the class must look. A wrong tap goes grey. */
  function signal(P, ch, variant) {
    const all = P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c)).filter(isPart);
    const seen = new Set();
    let list = (ch.big ? all : P.wordsOf(ch).filter(isPart)).filter((w) => !seen.has(singular(w.word)) && seen.add(singular(w.word)));
    if (variant === "count") list = all.filter((w) => !ONLY_ONE.has(singular(w.word)) && !seen.has("c:" + singular(w.word)) && seen.add("c:" + singular(w.word)));
    list = P.shuffle(list).slice(0, ch.big ? 6 : variant === "count" ? 6 : 5);
    if (list.length < 2) return;
    const rounds = list.map((w, k) => {
      const one = singular(w.word), two = variant === "count" ? k % 2 === 1 : !ONLY_ONE.has(one) && /s$/.test(w.word);
      const ids = PART_IDS[one], name = two ? `${one}s` : one;
      return { w, two, lit: two ? ids : ids.slice(0, 1), line: two ? `[who:These] [be:are] [plain:my] [key:${one}|ask:s].` : `[who:This] [be:is] [plain:my] [key:${one}].`,
        say: two ? `These are my ${name}.` : `This is my ${name}.`, vi: `Đây là ${two ? TWO_VI(one) : ONE_VI[one]} của mình.` };
    });
    const M = P.misses(), t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if ((arg === "two") === rounds[k].two) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Follow the signal", rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k], miss = M.of(k);
      return `<article class="pv-slide pv-signal${open ? " is-open" : ""}">
        <div class="pv-lens pk-window">${glassChild(r.lit)}</div>
        <div class="pv-text">
          <p class="pk-count">${k + 1} / ${rounds.length}</p>
          <p class="pv-ask">${open ? "Touch it and say it!" : "Look at the signal! One or two?"}</p>${P.vi(open ? "Chạm vào và nói nào!" : "Nhìn tín hiệu! Một hay hai?")}
          ${open ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.chips(r.line)}${P.vi(r.vi)}</div>`
            : `<div class="pk-pick" data-hold>${[["one", "This is my …", "Một: This is"], ["two", "These are my …", "Hai: These are"]].map(([v, en, vv]) => `<span class="pk-choice${miss.has(v) ? " is-miss" : ""}"${miss.has(v) ? "" : t(v)}><b>${P.esc(P.nice(en))}</b><span lang="vi">${vv}</span></span>`).join("")}</div>
            ${miss.size ? P.vi(TRY[1]) : `<p class="pv-tapnote">Teacher: tap what the class says. <span lang="vi">Chạm vào câu cả lớp chọn.</span></p>`}`}
        </div></article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)]; return f % 2 ? r.say : "One or two?"; });
  }

  /* ---------- Lesson 3: the song card, then our own action rhyme with a word missing ---------- */
  function song(P, ch) {
    const S = ch.L && ch.L.song, R = ch.L && ch.L.rhyme;
    if (!S) return;
    const { esc, nice } = P, on = new Set();
    const t = P.tap((arg) => { if (on.has(arg)) on.delete(arg); else on.add(arg); P.redraw(); });
    P.add(ch, "story", "Song", 2, (ctx) => `<article class="pv-slide pv-song">
        ${P.pic(S.image)}
        <div class="pv-text">
          <p class="pk-label">Song <span lang="vi">Bài hát</span></p>
          <p class="pv-big is-long">${esc(nice(S.title))}</p>${P.vi(S.titleVi, "pv-vi pv-vi-big")}
          <p class="pk-say">Student Book page ${esc(S.page)}. ${ctx.f ? "Sing it again with the actions!" : "Listen. Tap each word when you hear it."}</p>${P.vi(ctx.f ? "Hát lại và làm động tác nhé!" : `Sách học sinh trang ${S.page}. Nghe và chạm vào từ khi em nghe thấy.`)}
          <div class="pk-words" data-hold>${S.listenFor.map((w) => `<span class="pk-word${on.has(w) ? " is-on" : ""}"${t(w)}>${esc(w)}</span>`).join("")}</div></div>
      </article>`, (f) => (f ? "Sing it again with the actions!" : S.title));
    if (!R) return;
    P.add(ch, "story", R.title, R.lines.length + 1, (ctx) => {
      const k = Math.min(ctx.f, R.lines.length - 1), whole = ctx.f >= R.lines.length, w = P.wordsOf(ch).find((x) => x.word === R.lines[k][2]);
      return `<article class="pv-slide pv-rhyme">
        ${P.pic(whole ? R.image : w ? w.image : R.image)}
        <div class="pv-text">
          <p class="pk-label">${esc(R.title)} <span lang="vi">${esc(R.titleVi)}</span></p>
          <ol class="pk-rhyme">${R.lines.map(([en], j) => `<li class="${!whole && j === k ? "is-now" : j > ctx.f ? "is-later" : ""}">${esc(nice(en))}</li>`).join("")}</ol>
          ${whole ? `<p class="pk-say">All together, with the actions!</p>${P.vi("Cả lớp cùng đọc và làm động tác!")}` : P.vi(R.lines[k][1])}
          <p class="pk-source">${esc(R.source)}</p></div>
      </article>`;
    }, (f) => (f >= R.lines.length ? R.lines.map((l) => l[0]).join(" ") : R.lines[f][0]));
    /* which word is missing? two choices; a wrong one goes grey */
    const rounds = P.shuffle(R.lines.map((l, j) => j)).slice(0, 3).map((j) => {
      const [en, v, word] = R.lines[j], other = R.lines[(j + 2) % R.lines.length][2];
      return { en, v, word, opts: j % 2 ? [word, other] : [other, word] };
    });
    const M = P.misses(), tg = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if (arg === rounds[k].word) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Which word is missing?", rounds.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rounds[k], miss = M.of(k), w = P.wordsOf(ch).find((x) => x.word === r.word);
      return `<article class="pv-slide pv-gap">
        ${P.pic(w ? w.image : R.image)}
        <div class="pv-text">
          <p class="pk-count">${k + 1} / ${rounds.length}</p>
          <p class="pv-bubble pk-gapline">${open ? esc(nice(r.en)).replace(r.word, `<mark>${r.word}</mark>`) : esc(nice(r.en)).replace(r.word, '<span class="pk-gap">_____</span>')}</p>
          ${open ? P.vi(r.v) : `<div class="pk-pick" data-hold>${r.opts.map((o) => `<span class="pk-choice${miss.has(o) ? " is-miss" : ""}"${miss.has(o) ? "" : tg(o)}><b>${esc(o)}</b></span>`).join("")}</div>${P.vi(miss.size ? TRY[1] : "Từ nào còn thiếu?")}`}
        </div></article>`;
    }, (f) => (f % 2 ? rounds[Math.floor(f / 2)].en : "Which word is missing?"));
  }

  /* ---------- Lesson 4: letter windows (hear the word, pick its first letter) and the chant line by line ---------- */
  function letters(P, ch) {
    const S = ch.L && ch.L.sort;
    if (!S) return;
    const { esc, nice } = P, list = S.items.map(([word, im, bin]) => ({ word, image: `assets/img/${im}.webp`, bin }));
    const M = P.misses(), t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if (Number(arg) === list[k].bin) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Letter windows", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = list[k], miss = M.of(k);
      return `<article class="pv-slide pv-letters">
        ${P.pic(it.image)}
        <div class="pv-text">
          <p class="pk-count">${k + 1} / ${list.length}</p>
          <p class="pv-big pk-firstword">${open ? `<mark>${esc(it.word[0])}</mark>${esc(it.word.slice(1))}` : `<span class="pk-gap">_</span>${esc(it.word.slice(1))}`}</p>
          ${hear(P, it.word, "Hear the word", "Nghe từ")}
          <div class="pk-wins" data-hold>${S.bins.map(([b], j) => `<span class="pk-win w-${j}${open ? (j === it.bin ? " is-right" : " is-off") : miss.has(String(j)) ? " is-miss" : ""}"${open || miss.has(String(j)) ? "" : t(j)}>${esc(b)}</span>`).join("")}</div>
          ${open ? `<p class="pk-say">${esc(S.bins[it.bin][0].split(" ")[0])} is for ${esc(nice(it.word))}!</p>` : P.vi(miss.size ? TRY[1] : "Từ này bắt đầu bằng chữ nào?")}</div>
      </article>`;
    }, (f) => { const it = list[Math.floor(f / 2)]; return f % 2 ? `${it.word[0]}, ${it.word[0]}, ${it.word}!` : it.word; });
  }
  function chant(P, ch) {
    const T = ch.L && ch.L.chant;
    if (!T) return;
    const { esc, nice } = P, words = P.wordsOf(ch);
    P.add(ch, "story", "Chant", T.lines.length + 1, (ctx) => {
      const whole = ctx.f >= T.lines.length, k = Math.min(ctx.f, T.lines.length - 1);
      const w = words.find((x) => T.lines[k][0].toLowerCase().includes(`for ${x.word}`));
      const mark = (en) => esc(nice(en)).replace(new RegExp(`\\b(${words.map((x) => x.word).join("|")})\\b`, "gi"), (m) => `<mark>${m[0]}</mark>${m.slice(1)}`);
      return `<article class="pv-slide pv-chant">
        ${P.pic(whole || !w ? T.image : w.image)}
        <div class="pv-text">
          <p class="pk-label">Chant: ${esc(T.title)} <span lang="vi">Bài vè</span></p>
          <ol class="pk-rhyme">${T.lines.map(([en], j) => `<li class="${!whole && j === k ? "is-now" : j > ctx.f ? "is-later" : ""}">${j <= ctx.f ? mark(en) : esc(nice(en))}</li>`).join("")}</ol>
          ${whole ? `<p class="pk-say">Two teams: say one line each!</p>${P.vi("Hai đội: mỗi đội đọc một dòng!")}` : P.vi(T.lines[k][1])}
          <p class="pk-source">${esc(T.note)}</p></div>
      </article>`;
    }, (f) => (f >= T.lines.length ? T.lines.map((l) => l[0]).join(" ") : T.lines[f][0]));
  }

  /* ---------- Lesson 5, the reading: what you need, one step a slide, the whole page; then the steps in order ---------- */
  function lion(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const { esc, nice } = P;
    P.add(ch, "story", "Before you read", 2, (ctx) => `<article class="pv-slide pv-before">
        ${P.pic(R.image)}
        <div class="pv-text">
          <p class="pk-label">Reading <span lang="vi">Bài đọc</span></p>
          <p class="pv-big is-mid">${esc(nice(R.title))}</p>${P.vi(R.titleVi, "pv-vi pv-vi-big")}
          ${ctx.f ? `<p class="pv-ask">${esc(R.before[0])}</p>${P.vi(R.before[1])}
            <ul class="pk-need${ctx.fresh ? " is-new" : ""}">${R.need.map(([en, v, im]) => `<li><img src="assets/img/${im}.webp" alt=""><b>${esc(en)}</b><span lang="vi">${esc(v)}</span></li>`).join("")}</ul>`
            : `<p class="pk-say">${esc(R.intro[0])}</p>${P.vi(R.intro[1])}`}</div>
      </article>`, (f) => (f ? `${R.before[0]} ${R.need.map((n) => n[0]).join(", ")}.` : R.intro[0]));
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Read: step ${k + 1}`, 2, (ctx) => {
        const open = ctx.f === 1, t = esc(nice(p.en));
        return `<article class="pv-slide pv-step">
          ${P.pic(p.image)}
          <div class="pv-text">
            <p class="pk-stepno"><b>${k + 1}</b> Step ${k + 1} / ${R.parts.length} <span lang="vi">Bước ${k + 1}</span></p>
            <p class="pv-bubble pk-read">${open ? t.replace(esc(nice(p.key)), `<mark>${esc(nice(p.key))}</mark>`) : t}</p>
            ${open ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.vi(p.vi)}</div>` : `<p class="pk-say">Read it. Show it with your hands!</p>${P.vi("Đọc và làm động tác bằng tay nhé!")}`}
            ${hear(P, p.en)}</div>
        </article>`;
      }, () => p.en);
    });
    P.add(ch, "story", "The whole page", 1, () => `<article class="pv-slide pv-steps">
        <p class="pv-call">${esc(nice(R.title))}</p>
        <ol class="pk-allsteps">${R.parts.map((p, k) => `<li><img src="${esc(p.image)}" alt=""><b>${k + 1}</b><p>${esc(nice(p.en))}</p></li>`).join("")}</ol>
      </article>`, () => R.parts.map((p) => p.en).join(" "));
  }
  function lionorder(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const { esc, nice } = P, n = R.parts.length, spots = [3, 0, 4, 1, 2].filter((j) => j < n);
    const M = P.misses(), t = P.tap((arg) => { const f = show().pos.f; if (Number(arg) === f) { M.clear(f); next(); } else M.add(f, arg); });
    P.add(ch, "check", "Steps in order", n + 1, (ctx) => `<article class="pv-slide pv-order-steps">
        <div class="pv-check-head"><p class="pv-call">${ctx.f >= n ? "Now make your own lion!" : `Which is step ${ctx.f + 1}?`}</p>${P.vi(ctx.f >= n ? "Giờ em hãy làm chú sư tử của mình!" : M.of(ctx.f).size ? TRY[1] : `Bước ${ctx.f + 1} là hình nào?`)}</div>
        <ul class="pk-stepgrid" data-hold>${spots.map((j) => { const placed = j < ctx.f, p = R.parts[j];
          return `<li class="${placed ? "is-placed" : M.of(ctx.f).has(String(j)) ? "is-miss" : ""}${placed && j === ctx.f - 1 && ctx.fresh ? " is-new" : ""}"${placed || M.of(ctx.f).has(String(j)) || ctx.f >= n ? "" : t(j)}>
            <img src="${esc(p.image)}" alt="">${placed ? `<b>${j + 1}</b><span>${esc(nice(p.en))}</span>` : ""}</li>`; }).join("")}</ul>
      </article>`, (f) => (f === 0 ? "Which is step one?" : R.parts[f - 1].en));
  }

  /* ---------- Lesson 6: who is behind the window? (heard before any question), then the writing ---------- */
  function riddle(P, ch) {
    const F = ch.L && ch.L.listen;
    if (!F) return;
    const { esc, nice } = P, items = F.items, all = items.map((x) => x.answer);
    const opts = items.map((it, i) => { const others = all.filter((a) => a !== it.answer), two = [others[i % others.length], others[(i + 2) % others.length]];
      return [two[0], it.answer, two[1]].map((x, k, arr) => arr[(k + i) % 3]); });
    const pictureOf = (a) => (items.find((x) => x.answer === a) || {}).image;
    const M = P.misses(), t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if (arg === items[k].answer) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Who am I?", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = items[k], miss = M.of(k);
      return `<article class="pv-slide pv-riddle">
        ${P.pic(open ? it.image : F.image)}
        <div class="pv-text">
          <p class="pk-count">Window ${k + 1} / ${items.length} <span lang="vi">Ô cửa</span></p>
          <p class="pv-ask">${open ? esc(nice(it.reply)) : "Listen. Who am I?"}</p>${P.vi(open ? `Bạn là ${it.vi}!` : "Nghe nào. Mình là ai?")}
          ${hear(P, it.line, "Hear the animal", "Nghe con vật")}
          ${open ? `<p class="pv-bubble pk-read${ctx.fresh ? " is-new" : ""}">${esc(nice(it.line))}</p>${P.vi(it.lineVi)}`
            : `<ul class="pk-cards" data-hold>${opts[k].map((a) => `<li class="${miss.has(a) ? "is-miss" : ""}"${miss.has(a) ? "" : t(a)}><img src="${esc(pictureOf(a))}" alt=""><b>${esc(a)}</b></li>`).join("")}</ul>${P.vi(miss.size ? TRY[1] : "Nghe xong rồi chọn hình.")}`}</div>
      </article>`;
    }, (f) => items[Math.floor(f / 2)].line);
  }
  function mybody(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const { esc, nice } = P, pairs = W.pairs.slice(0, 3);
    const M = P.misses(), t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if (pairs[k][Number(arg)][1]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "A whole sentence?", pairs.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, pr = pairs[k], miss = M.of(k);
      return `<article class="pv-slide pv-whole">
        <div class="pv-check-head"><p class="pv-call">Which is a whole sentence? ${k + 1} / ${pairs.length}</p>${P.vi("Câu nào là câu hoàn chỉnh?")}</div>
        <ul class="pk-sentences" data-hold>${pr.map(([s, ok], j) => `<li class="${open ? (ok ? "is-right" : "is-off") : miss.has(String(j)) ? "is-miss" : ""}"${open || miss.has(String(j)) ? "" : t(j)}>${esc(nice(s))}</li>`).join("")}</ul>
        ${open ? `<p class="pk-say${ctx.fresh ? " is-new" : ""}">A big letter at the start, a full stop at the end.</p>${P.vi("Chữ hoa ở đầu, dấu chấm ở cuối.")}` : miss.size ? P.vi(TRY[1]) : ""}
      </article>`;
    }, (f) => (f % 2 ? pairs[Math.floor(f / 2)].find((x) => x[1])[0] : "Which is a whole sentence?"));
    /* My body: pick This is my or These are my and a part; the glass child lights it; then write it */
    const st = { kind: 0, part: 0 };
    const tk = P.tap((arg) => { const [key, v] = arg.split(":"); st[key] = Number(v); if (key === "kind") st.part = 0; P.redraw(); });
    P.add(ch, "check", "My body", 2, (ctx) => {
      const list = st.kind ? W.many : W.one, part = list[st.part % list.length];
      const line = st.kind ? `[who:These] [be:are] [plain:my] [key:${part[0]}].` : `[who:This] [be:is] [plain:my] [key:${part[0]}].`;
      const ids = PART_IDS[singular(part[0])] || [];
      return `<article class="pv-slide pv-mybody">
        <div class="pv-lens pk-window">${glassChild(st.kind ? ids : ids.slice(0, 1))}</div>
        <div class="pv-text">
          <p class="pk-label">Writing: ${esc(W.title)} <span lang="vi">${esc(W.titleVi)}</span></p>
          <div class="pk-pick is-small" data-hold>${["This is my …", "These are my …"].map((x, k) => `<span class="pk-choice${st.kind === k ? " is-on" : ""}"${tk(`kind:${k}`)}><b>${esc(nice(x))}</b></span>`).join("")}</div>
          <div class="pk-words" data-hold>${list.map(([w], k) => `<span class="pk-word${k === st.part % list.length ? " is-on" : ""}"${tk(`part:${k}`)}>${esc(w)}</span>`).join("")}</div>
          ${P.chips(line)}${P.vi(`Đây là ${part[1]} của em.`)}
          ${ctx.f ? `<p class="pk-say${ctx.fresh ? " is-new" : ""}">Write two sentences about you in your notebook.</p>${P.vi("Viết hai câu về em vào vở nhé.")}` : ""}</div>
      </article>`;
    }, (f) => { const list = st.kind ? W.many : W.one, part = list[st.part % list.length]; return f ? "Write two sentences about you." : `${st.kind ? "These are" : "This is"} my ${part[0]}.`; });
  }

  window.PeaPresent.start({
    chapter: "Window", chapterVi: "Ô cửa",
    big: "Rose window", bigVi: "Cửa sổ hoa hồng",
    tints: ["ruby", "amber", "cobalt", "mint", "violet", "rose"],
    bigTint: "lead",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["Point to it on you!", "Chỉ vào nó trên người em!"],
      2: ["One or two?", "Một hay hai?"],
      3: ["What are these?", "Đây là những gì?"],
      4: ["What’s this? Which letter?", "Đây là gì? Chữ cái nào?"],
      5: ["What do you do?", "Em làm gì?"],
      6: ["What’s this?", "Đây là gì?"],
    },
    /* each window opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-4.webp", title: "Whose red nose is this?!", titleVi: "Cái mũi đỏ này là của ai vậy?!", at: "50% 40%" },
      2: { image: "assets/img/mirror.webp", title: "One nose, two ears: count them!", titleVi: "Một mũi, hai tai: đếm nào!", at: "50% 40%" },
      3: { image: "assets/img/song-1.webp", title: "Ten fingers up! Ready to sing?", titleVi: "Giơ mười ngón tay lên! Sẵn sàng hát chưa?", at: "50% 40%" },
      4: { image: "assets/img/chant.webp", title: "A lion with a kite?!", titleVi: "Sư tử thả diều ư?!", at: "50% 45%" },
      5: { image: "assets/img/paper-lion.webp", title: "Roar! Let’s make a paper lion!", titleVi: "Gừm! Cùng làm sư tử giấy nào!", at: "50% 40%" },
      6: { image: "assets/img/riddle.webp", title: "Who’s behind the window?", titleVi: "Ai đang trốn sau ô cửa?", at: "50% 45%" },
      big: { image: "assets/img/kingdom.webp", title: "Light the great rose window!", titleVi: "Thắp sáng cửa sổ hoa hồng lớn!", at: "50% 50%" },
    },
    intro: {
      title: ["Today’s window", "Hôm nay mình thắp sáng gì"],
      names: { signal: ["Follow the signal", "Đi theo tín hiệu"], letters: ["Letter windows", "Ô cửa chữ cái"], lionorder: ["Steps in order", "Sắp xếp các bước"] },
      book: { song: "song", chant: "chant", lion: "reading", riddle: "listen", mybody: "writing" },
    },
    goals: {
      1: [["I can name my face, nose, ears, arms and legs.", "Em gọi tên được mặt, mũi, tai, tay và chân."],
        ["I can say This is my nose! and These are my arms.", "Em nói được This is my nose! và These are my arms."]],
      2: [["I can say This is for one and These are for two.", "Em dùng This is cho một và These are cho hai."],
        ["I can add s: one ear, two ears.", "Em thêm được s: one ear, two ears."]],
      3: [["I can name fingers, hands, eyes, eyebrows and shoulders.", "Em gọi tên được ngón tay, bàn tay, mắt, lông mày và vai."],
        ["I can sing and point: Ten fingers on my hands.", "Em hát và chỉ được: Ten fingers on my hands."]],
      4: [["I can say i, j, k, l: ink, jelly, kite, lion.", "Em đọc được i, j, k, l: ink, jelly, kite, lion."],
        ["I can find the first letter of a word.", "Em tìm được chữ cái đầu của một từ."]],
      5: [["I can read picture steps to make a paper lion.", "Em đọc được các bước có hình để làm sư tử giấy."],
        ["I can say Draw …, Cut …, Stick … on ….", "Em nói được Draw …, Cut …, Stick … on …."]],
      6: [["I can guess an animal: These are my ears. They’re long.", "Em đoán được con vật: These are my ears. They’re long."],
        ["I can write a whole sentence about my body.", "Em viết được câu hoàn chỉnh về cơ thể mình."]],
    },
    review: {
      title: ["The rose window: what we learned", "Cửa sổ hoa hồng: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Every window is lit: I can …", "Mọi ô cửa đã sáng: em làm được …"],
      done: ["The whole kingdom is lit!", "Cả vương quốc bừng sáng!"],
      doneImage: "assets/img/kingdom.webp",
    },
    teams: [["Ruby", "Đội Hồng ngọc"], ["Cobalt", "Đội Lam ngọc"]],
    flow: {
      1: ["cover", "intro", "words:act", "story", "story-all", "signal", "structure", "grammar:quick", "find", "missing", "lesson-review"],
      2: ["cover", "intro", "structure", "grammar:table", "board", "signal:count", "order", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:zoom", "song", "structure", "grammar", "yesno", "teams", "lesson-review"],
      4: ["cover", "intro", "words:spell", "letters", "chant", "structure", "grammar:quick", "flash", "lesson-review"],
      5: ["cover", "intro", "peek", "words:reveal", "lion", "lionorder", "structure", "grammar", "match", "spin", "lesson-review"],
      6: ["cover", "intro", "riddle", "words-a:listen", "words-b:reveal", "structure", "grammar:table", "chat", "mybody", "guess", "lesson-review"],
      big: ["cover", "review-map", "review", "signal", "mystery", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { pattern: "flip" },
      3: { word: "flip", gram: "stack" },
      4: { word: "stack", quiz: "flip" },
      5: { word: "flip", story: "stack" },
      6: { word: "stack", gram: "flip" },
    },
    kinds: {
      signal(P, ch, variant) { signal(P, ch, variant); },   /* the glass child lights a part: This is my … or These are my …? */
      song, letters, chant, lion, lionorder, riddle, mybody, /* the book's parts and their checks */
    },
    end: "Every window is lit. Well done, everyone!", endVi: "Mọi ô cửa đã sáng. Cả lớp giỏi lắm!",
    home: "Pulse Kingdom",
  });
})();
