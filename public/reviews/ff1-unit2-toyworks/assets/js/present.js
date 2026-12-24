/* Toyworks, Family and Friends 1 Unit 2: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one wind-up key on Grandpa's pegboard, and each key winds up its own way.
   1 Grandpa’s Toyworks   half the toys come out of the blur, the story panel by panel, the whole story on one slide,
                          the other toys acted out, the structure, quick lines, point to it, mystery boxes
   2 Is this your ball?   the owner tags first (whose toy? Yes, it is. / No, it isn’t.), the structure, the grammar block by
                          block, hear each phrase before seeing it, yes or no, the lesson's questions, spin the wheel
   3 Toys, toys, toys!    a spotlight peek, spell the toys, the book's song (tap each toy when it is sung), our Wind it up! chant
                          line by line, the structure, a pattern table, odd one out, guess the word
   4 A goat in a hat      every word on one board, the letter chant (tap the first letter of each line), the structure,
                          the sounds as whole lines, match, what’s missing
   5 Guess my toy!        close-ups of the clue words, the poems (guess first, then each poem clue by clue, whose toy?,
                          the whole page), the structure, the grammar block by block, put it in order, two teams
   6 My favorite toys     the listening first (hear each child, tap the toy), each phrase plainly, the structure, a pattern
                          table, ask your partner, the word cutter (tap the spaces into a string of letters), my favorite toy
                          sentence to write, a flash game
   Toy parade             the parade map (every key on one slide), one review slide per key, the owner tags with every toy,
                          spin, mixed questions, then the can-do list winds up every key
   Every key opens on a full-screen picture with an exciting title and today's plan (four picture quarters), ends with its
   own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const U = window.PEA_UNIT, K = window.PeaKit;
  const show = () => window.PeaPresent.show;
  const say = (text) => K.say(text, { rate: 0.8 });
  const L = (id) => U.lessons.find((x) => x.id === id);
  const imgOf = (word) => { const w = K.words().find((x) => x.word === word); return w ? w.image : `assets/img/${word.replace(/\s+/g, "-")}.webp`; };
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const KEY = '<svg class="tw-key" viewBox="0 0 64 32" aria-hidden="true"><path class="tw-key-bow" d="M4 16c0-7 5-12 10-12s8 5 8 12-3 12-8 12S4 23 4 16zm18 0c0-7 3-12 8-12s10 5 10 12-5 12-10 12-8-5-8-12z"/><path class="tw-key-shaft" d="M40 14h20v4H40z"/><path class="tw-key-shaft" d="M54 18h6v6h-6z"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>';
  const task = (P, missed, en, viText) => `<p class="tw-task">${P.esc(missed ? "Not this one. Try again!" : en)}</p>${P.vi(missed ? "Chưa đúng. Thử lại nhé!" : viText)}`;
  const hearBtn = (P, t, k, label = "Hear it", labelVi = "Nghe") => `<span class="tw-hear"${t(k)}>${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></span>`;

  /* ---------- the unit's own slide: the owner tags. A toy is held up to a child: Is this your …?
     The class answers; the teacher taps Yes, it is. or No, it isn't. (a wrong tap goes grey), then the tag shows. ---------- */
  const OW = L("2").owners;
  const kidOf = (name) => OW.list.find((k) => k.name === name);
  const toyOf = (word) => OW.toys.find((t) => t.word === word);
  const ROUNDS = {
    2: [["doll", "Rosy"], ["car", "Billy"], ["teddy bear", "Billy"], ["ball", "Rosy"], ["kite", "Rosy"], ["puzzle", "Tim"]],
    big: [["ball", "Tim"], ["doll", "Billy"], ["puzzle", "Billy"], ["car", "Rosy"]],
  };
  function owner(P, ch) {
    const list = (ROUNDS[ch.big ? "big" : ch.id] || []).map(([toy, kid]) => ({ toy: toyOf(toy), kid: kidOf(kid) })).filter((r) => r.toy && r.kid);
    if (!list.length) return;
    const yesOf = (r) => r.toy.owner === r.kid.name;
    const M = P.misses(), t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if ((v === "yes") === yesOf(list[k])) { M.clear(k); show().next(); } else M.add(k, v); });
    P.add(ch, "check", "Whose toy?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], yes = yesOf(r), miss = M.of(k);
      const b = (v, en, viText) => `<li class="tw-ans ${v === "yes" ? "is-yes" : "is-no"}${open ? ((v === "yes") === yes ? " is-right" : " is-dim") : miss.has(v) ? " is-miss" : ""}"${open || miss.has(v) ? "" : t(v)}>${v === "yes" ? P.ICON.check : P.ICON.cross}<span>${en} <span lang="vi">${viText}</span></span></li>`;
      /* the toy is the slide's own picture (full height when immersive); the child and the talk sit beside it */
      return `<article class="pv-slide pv-owner${open ? (yes ? " is-yes" : " is-no") : ""}">
        ${P.pic(r.toy.image)}
        <div class="pv-text">${P.kicker(`Whose toy? ${k + 1} / ${list.length}`, "Đồ chơi của ai?")}
          <div class="tw-kid"><img src="${P.esc(r.kid.image)}" alt=""><b>${P.esc(r.kid.name)}</b></div>
          <p class="pv-ask">Is this your ${P.esc(r.toy.word)}, ${P.esc(r.kid.name)}?</p>${P.vi(`${r.kid.name} ơi, đây có phải ${r.toy.vi} của cháu không?`)}
          <ul class="tw-answers" data-hold>${b("yes", "Yes, it is.", "Phải.")}${b("no", "No, it isn’t.", "Không phải.")}</ul>
          ${open ? `<p class="tw-tag${ctx.fresh ? " is-new" : ""}">${KEY}<span>${yes ? `It’s my ${P.esc(r.toy.word)}! Thank you!` : `It isn’t my ${P.esc(r.toy.word)}.`}</span></p>${P.vi(yes ? `Đó là ${r.toy.vi} của cháu! Cháu cảm ơn!` : `Đó không phải ${r.toy.vi} của cháu.`)}`
            : task(P, miss.size, `What does ${r.kid.name} say?`, `${r.kid.name} trả lời thế nào?`)}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? (yesOf(r) ? `Yes, it is. It’s my ${r.toy.word}!` : "No, it isn’t.") : `Is this your ${r.toy.word}, ${r.kid.name}?`; });
  }

  /* ---------- Key 3: the book's song. The teacher plays it; a tap lights each toy when it is sung ---------- */
  function songSlides(P, ch) {
    const S = ch.L && ch.L.song;
    if (!S) return;
    const lit = new Set(), t = P.tap((w) => { if (lit.has(w)) lit.delete(w); else lit.add(w); P.redraw(); });
    const toys = S.listenFor.map((w) => ({ w, image: imgOf(w) }));
    P.add(ch, "story", `Song: ${S.title}`, 3, (ctx) => {
      const all = ctx.f === 2;
      return `<article class="pv-slide pv-songshelf">${P.kicker(`Song · Student Book page ${S.page}`, "Bài hát")}
        <div class="tw-head"><p class="pv-call">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
          ${ctx.f === 0 ? `<p class="tw-task">Look at the toys. Say their names!</p>${P.vi("Nhìn các đồ chơi. Đọc tên chúng nào!")}`
            : ctx.f === 1 ? `<p class="tw-task">Play the song (page ${P.esc(S.page)}). Tap each toy when you hear it.</p>${P.vi("Mở bài hát (trang " + S.page + "). Chạm vào đồ chơi khi nghe thấy tên nó.")}`
            : `<p class="tw-task">Sing again! Hold up your hand for each toy.</p>${P.vi("Hát lại! Giơ tay khi nghe tên mỗi đồ chơi.")}`}</div>
        <ul class="tw-shelf" data-hold>${toys.map(({ w, image }) => { const on = all || lit.has(w); return `<li class="${on ? "is-on" : ""}"${ctx.f === 1 ? t(w) : ""}><img src="${P.esc(image)}" alt="">${on ? `<i class="tw-lit">${KEY}</i>` : ""}<span>${ctx.f === 0 || on ? P.esc(w) : "&nbsp;"}</span></li>`; }).join("")}</ul>
        ${ctx.f === 1 ? `<p class="tw-count">${lit.size} / ${toys.length}</p>` : ""}
      </article>`;
    }, (f) => (f === 0 ? `${S.title} ${S.listenFor.join(", ")}` : f === 1 ? "" : S.title));
  }
  /* our own chant after the song: a line at a time; the toys in it come out on the shelf; then two teams say it */
  function windup(P, ch) {
    const T = ch.L && ch.L.song && ch.L.song.chant;
    if (!T) return;
    const hear = P.tap((k) => say(T.lines[Number(k)][0]));
    const toysIn = (line) => ch.words.filter((w) => new RegExp(`\\b${w.word}\\b`, "i").test(line));
    const n = T.lines.length;
    P.add(ch, "story", "Our chant: Wind it up!", n + 1, (ctx) => {
      const now = Math.min(ctx.f, n - 1), whole = ctx.f === n, pics = whole ? [] : toysIn(T.lines[now][0]);
      return `<article class="pv-slide pv-windup${whole ? " is-whole" : ""}">${P.kicker("Our chant", "Bài vè của lớp mình")}
        <div class="tw-head"><p class="pv-call">${P.esc(P.nice(T.title))}</p>${P.vi(T.titleVi)}
          ${whole ? `<p class="tw-task">Two teams: one team says a line, the other team says the next!</p>${P.vi("Hai đội: một đội đọc một câu, đội kia đọc câu tiếp theo!")}` : ""}</div>
        <div class="tw-chant"><ol data-hold>${T.lines.slice(0, whole ? n : now + 1).map(([en, v], k) => `<li class="${k === now && !whole ? "is-now" : ""}${whole ? (k % 2 ? " is-b" : " is-a") : ""}"${hear(k)}><span>${P.esc(P.nice(en))}</span>${k === now && !whole ? P.vi(v) : ""}</li>`).join("")}</ol>
          ${pics.length ? `<ul class="tw-chant-pics">${pics.map((w) => `<li><img src="${P.esc(w.image)}" alt=""><b>${P.esc(w.word)}</b></li>`).join("")}</ul>` : whole ? `<img class="tw-chant-scene" src="${P.esc(T.image)}" alt="">` : ""}</div>
        <p class="tw-note">${P.esc(T.note)}</p>${P.vi(T.noteVi)}
      </article>`;
    }, (f) => (f === n ? T.lines.map((l) => l[0]).join(" ") : T.lines[f][0]));
  }

  /* ---------- Key 4: the letter chant. A line with its first letters missing; tap the letter; then say it all ---------- */
  function letters(P, ch) {
    const T = ch.L && ch.L.chant;
    if (!T) return;
    const rows = T.lines.map(([en, v]) => { const m = /^([A-H]), ([a-h]), (\w+)!$/.exec(en); return m ? { en, v, big: m[1], word: m[3] } : null; }).filter(Boolean);
    const n = rows.length, order = ["G", "E", "H", "F"];
    const M = P.misses(), t = P.tap((x) => { const f = show().pos.f; if (x === rows[f].big) { M.clear(f); show().next(); } else M.add(f, x); });
    P.add(ch, "story", "Chant: which letter?", n + 1, (ctx) => {
      const f = ctx.f, whole = f === n, miss = M.of(f), r = rows[Math.min(f, n - 1)];
      return `<article class="pv-slide pv-letters${whole ? " is-whole" : ""}">
        ${whole ? "" : P.pic(imgOf(r.word))}
        <div class="pv-text">${P.kicker(whole ? "Say the chant" : `Chant ${f + 1} / ${n}`, "Bài vè")}
          <p class="pv-call">${P.esc(P.nice(T.title))}</p>
          <ol class="tw-letter-lines">${(whole ? T.lines : rows.map((x) => [x.en, x.v])).map(([en, v], k) => {
            const x = rows[k], hide = !whole && k === f, later = !whole && k > f;
            return `<li class="${hide ? "is-now" : later ? "is-later" : ""}">${hide || later ? `<span class="tw-gap">${later ? "" : "?"}</span>, <span class="tw-gap">${later ? "" : "?"}</span>, ${later ? "…" : P.esc(x.word)}!` : P.esc(P.nice(en))}</li>`;
          }).join("")}</ol>
          ${whole ? `<p class="tw-task">Say the chant! Clap on every first sound.</p>${P.vi("Đọc bài vè! Vỗ tay ở mỗi âm đầu.")}`
            : `<ul class="tw-letter-tiles" data-hold>${order.map((x) => `<li class="${miss.has(x) ? "is-miss" : ""}"${miss.has(x) ? "" : t(x, `Letter ${x}`)}>${x}<small>${x.toLowerCase()}</small></li>`).join("")}</ul>${task(P, miss.size, "Which letter starts the word?", "Từ này bắt đầu bằng chữ cái nào?")}`}
          <p class="tw-note">${P.esc(T.note)}</p>${P.vi(T.noteVi)}</div>
      </article>`;
    }, (f) => (f === n ? T.lines.map((l) => l[0]).join(" ") : rows[f].word));
  }

  /* ---------- Key 5: the poems. Guess first; each poem clue by clue; whose favorite toy?; the whole page ---------- */
  const guessed = new Set();
  function poem(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const g = P.tap((k) => { if (guessed.has(k)) guessed.delete(k); else guessed.add(k); P.redraw(); });
    P.add(ch, "story", "Before you read", 1, () => `<article class="pv-slide pv-guesses">${P.kicker("Before you read", "Trước khi đọc")}
        <div class="tw-head"><p class="pv-call">Three children, three favorite toys. Guess!</p>${P.vi("Ba bạn nhỏ, ba đồ chơi yêu thích nhất. Đoán xem! Chạm vào những đồ chơi lớp đoán.")}</div>
        <div class="tw-guess-row"><ul class="tw-kids">${R.parts.map((p) => `<li><img src="${P.esc(p.image)}" alt=""><b>${P.esc(p.name)}</b></li>`).join("")}</ul>
          <ul class="tw-toys" data-hold>${R.guesses.map(([w, im], k) => `<li class="${guessed.has(String(k)) ? "is-guess" : ""}"${g(k)}><img src="assets/img/${P.esc(im)}.webp" alt="">${guessed.has(String(k)) ? `<i class="tw-star">${STAR}</i>` : ""}<span>${P.esc(w)}</span></li>`).join("")}</ul></div>
      </article>`, () => "Three children, three favorite toys. Guess!");
    const hear = P.tap((k) => say(R.parts[Number(k)].en));
    R.parts.forEach((p, i) => {
      const opts = R.guesses.map(([w, im]) => ({ w, image: `assets/img/${im}.webp` }));
      const M = P.misses(), t = P.tap((w) => { if (w === p.answer) { M.clear(i); show().next(); } else M.add(i, w); });
      const clued = (en) => P.esc(P.nice(en)).replace(new RegExp(`\\b(${p.clues.join("|")})\\b`, "g"), "<mark>$1</mark>");
      P.add(ch, "story", `${p.name}’s poem`, 4, (ctx) => {
        const f = ctx.f, miss = M.of(i), solved = f === 3;
        return `<article class="pv-slide pv-poem pv-read${solved ? " is-solved" : ""}">
          ${P.pic(solved ? p.answerImage : p.image)}
          <div class="pv-text">${P.kicker(`Poem ${i + 1} / ${R.parts.length}: ${p.name}`, `Bài thơ của ${p.name}`)}
            <p class="tw-poem-by">${P.esc(p.name)}’s poem <span lang="vi">Bài thơ của ${P.esc(p.name)}</span></p>
            <ol class="tw-poem-lines">${p.lines.map(([en, v]) => `<li>${f >= 1 ? clued(en) : P.esc(P.nice(en))}${f === 1 ? P.vi(v) : ""}</li>`).join("")}</ol>
            ${f === 0 ? hearBtn(P, hear, i) + `<p class="tw-task">Listen and read.</p>${P.vi("Nghe và đọc.")}` : ""}
            ${f === 1 ? `<p class="tw-task">Find the clues: ${p.clues.map((c) => `<b>${P.esc(c)}</b>`).join(", ")}.</p>${P.vi("Tìm các gợi ý.")}` : ""}
            ${f === 2 ? `<ul class="tw-pick" data-hold>${opts.map((o) => `<li class="${miss.has(o.w) ? "is-miss" : ""}"${miss.has(o.w) ? "" : t(o.w)}><img src="${P.esc(o.image)}" alt=""><span>${P.esc(o.w)}</span></li>`).join("")}</ul>${task(P, miss.size, `What’s ${p.name}’s favorite toy?`, `Đồ chơi yêu thích nhất của ${p.name} là gì?`)}` : ""}
            ${solved ? `<p class="tw-proof${ctx.fresh ? " is-new" : ""}">It’s ${P.esc(p.name)}’s ${P.esc(p.answer)}!</p>${P.vi(`Đó là ${p.answer === "teddy bear" ? "gấu bông" : p.answer === "car" ? "ô tô" : "quả bóng"} của ${p.name}!`)}` : ""}</div>
        </article>`;
      }, (f) => (f === 0 ? p.en : f === 1 ? p.clues.join(", ") : f === 2 ? `What’s ${p.name}’s favorite toy?` : `It’s ${p.name}’s ${p.answer}!`));
    });
    P.add(ch, "story", "The whole page", 1, () => `<article class="pv-slide pv-poempage">${P.kicker("The whole page", "Cả trang thơ")}
        <p class="pv-call">${P.esc(P.nice(R.title))}</p>${P.vi(R.titleVi)}
        <ol class="tw-page">${R.parts.map((p) => `<li><img src="${P.esc(p.answerImage)}" alt=""><div><b>${P.esc(p.name)}</b>${p.lines.map(([en]) => `<p>${P.esc(P.nice(en))}</p>`).join("")}</div></li>`).join("")}</ol>
        <p class="tw-note">${P.esc(R.source)}</p>${P.vi(R.sourceVi)}
      </article>`, () => R.parts.map((p) => p.en).join(" "));
  }

  /* ---------- Key 6: the listening. Hear a child first, then tap the toy (no question before the line is played) ---------- */
  function listening(P, ch) {
    const H = ch.L && ch.L.listening;
    if (!H) return;
    const hear = P.tap((k) => say(H.items[Number(k)].line));
    H.items.forEach((it, i) => {
      const M = P.misses(), t = P.tap((w) => { if (w === it.toy) { M.clear(i); show().next(); } else M.add(i, w); });
      P.add(ch, "story", `Listen ${i + 1}`, 2, (ctx) => {
        const open = ctx.f === 1, miss = M.of(i);
        return `<article class="pv-slide pv-listen${open ? " is-open" : ""}">${P.kicker(`Listening ${i + 1} / ${H.items.length}`, "Bài nghe")}
          <div class="tw-head"><p class="pv-call">${open ? `${P.esc(it.who)}: ${P.esc(P.nice(it.line))}` : "Whose favorite toy? Listen!"}</p>${open ? P.vi(it.vi) : P.vi("Đồ chơi yêu thích nhất của ai? Nghe nào!")}</div>
          <div class="tw-radio-row"><div class="tw-radio">${open ? `<img src="${P.esc(it.image)}" alt="">` : `<span class="tw-radio-ear">${EAR}</span>`}${hearBtn(P, hear, i, "Play", "Nghe")}</div>
            <ul class="tw-pick is-big" data-hold>${it.options.map((o) => `<li class="${open ? (o === it.toy ? "is-right" : "is-dim") : miss.has(o) ? "is-miss" : ""}"${open || miss.has(o) ? "" : t(o)}><img src="${P.esc(imgOf(o))}" alt=""><span>${P.esc(o)}</span></li>`).join("")}</ul></div>
          ${open ? "" : task(P, miss.size, "Play the line. Tap the toy you hear.", "Mở câu nghe. Chạm vào đồ chơi em nghe thấy.")}
        </article>`;
      }, (f) => (f === 0 ? it.line : `${it.who}. My favorite toy is my ${it.toy}.`));
    });
  }

  /* ---------- Key 6, writing: the word cutter. Tap the gaps where the spaces go; the right gaps make the sentence ---------- */
  function cutter(P, ch) {
    const Wt = ch.L && ch.L.writing;
    if (!Wt) return;
    const items = Wt.items.map(([str, ans]) => { const need = []; let k = -1; ans.replace(/[^A-Za-z ]/g, "").toLowerCase().split(" ").slice(0, -1).forEach((w) => { k += w.length; need.push(k); }); return { str, ans, need }; });
    const cut = items.map(() => new Set()), wrong = items.map(() => new Set());
    const t = P.tap((a) => { const [i, k] = a.split(":").map(Number), x = items[i];
      if (x.need.includes(k)) { cut[i].add(k); if (x.need.every((j) => cut[i].has(j))) { show().next(); return; } } else wrong[i].add(k);
      P.redraw(); });
    items.forEach((x, i) => {
      P.add(ch, "check", `Word cutter ${i + 1}`, 2, (ctx) => {
        const open = ctx.f === 1;
        return `<article class="pv-slide pv-cutter${open ? " is-open" : ""}">${P.kicker(`Find the words ${i + 1} / ${items.length}`, "Tìm các từ")}
          <div class="tw-head"><p class="tw-task">${open ? "Now it has spaces. Read it!" : wrong[i].size ? "Not there. Try another gap!" : `Tap the gaps between the words (${x.need.length + 1} words).`}</p>${P.vi(open ? "Bây giờ đã có khoảng cách. Đọc nào!" : wrong[i].size ? "Không phải chỗ đó. Thử chỗ khác nhé!" : `Chạm vào chỗ cách giữa các từ (${x.need.length + 1} từ).`)}</div>
          ${open ? `<p class="tw-written${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(x.ans))}</p>`
            : `<p class="tw-letters" data-hold>${[...x.str].map((c, k) => `<span class="tw-l">${P.esc(c)}</span>${k < x.str.length - 1 ? `<span class="tw-cut${cut[i].has(k) ? " is-cut" : wrong[i].has(k) ? " is-miss" : ""}"${cut[i].has(k) || wrong[i].has(k) ? "" : t(`${i}:${k}`, `gap after letter ${k + 1}`)}></span>` : ""}`).join("")}</p>`}
          ${open && /[?.]$/.test(x.ans) ? `<p class="tw-note">A big letter at the start, ${x.ans.endsWith("?") ? "a question mark" : "a full stop"} at the end.</p>${P.vi(`Viết hoa chữ đầu, ${x.ans.endsWith("?") ? "dấu chấm hỏi" : "dấu chấm"} ở cuối.`)}` : ""}
        </article>`;
      }, (f) => (f === 1 ? x.ans : ""));
    });
  }
  /* My favorite toys: tap a toy, the sentence fills; then the class writes it */
  function mytoy(P, ch) {
    const Wr = ch.L && ch.L.writing && ch.L.writing.write;
    if (!Wr) return;
    let pick = "kite";
    const t = P.tap((w) => { pick = w; P.redraw(); });
    P.add(ch, "check", "My favorite toys", 2, (ctx) => {
      const write = ctx.f === 1;
      return `<article class="pv-slide pv-mytoy">
        ${P.pic(imgOf(pick))}
        <div class="pv-text">${P.kicker("Writing: My favorite toys", "Viết: Đồ chơi yêu thích của mình")}
          <p class="pv-call">${P.esc(Wr.title)}</p>${P.vi(Wr.titleVi)}
          <p class="tw-line">My favorite toy is my ${write ? '<span class="tw-blank"></span>' : `<b>${P.esc(pick)}</b>`}.</p>
          ${write ? `<p class="tw-task">Now write your own sentence!</p>${P.vi("Bây giờ em viết câu của mình nhé!")}`
            : `<ul class="tw-mini" data-hold>${Wr.toys.map((w) => `<li class="${w === pick ? "is-on" : ""}"${t(w)}><img src="${P.esc(imgOf(w))}" alt=""><span>${P.esc(w)}</span></li>`).join("")}</ul>${P.vi("Chạm để chọn đồ chơi, rồi đọc câu.")}`}</div>
      </article>`;
    }, (f) => (f === 0 ? `My favorite toy is my ${pick}.` : "Now write your own sentence!"));
  }

  window.PeaPresent.start({
    chapter: "Key", chapterVi: "Chìa",
    big: "Toy parade", bigVi: "Diễu hành đồ chơi",
    tints: ["tinred", "toyteal", "brass", "plum", "petrol", "coral"],
    bigTint: "parade",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What toy is it?", "Đây là đồ chơi gì?"],
      2: ["What do we say?", "Mình nói gì?"],
      3: ["What’s this?", "Đây là gì?"],
      4: ["What’s the first letter?", "Chữ cái đầu là gì?"],
      5: ["What’s the clue?", "Gợi ý là gì?"],
      6: ["What do you say?", "Em nói gì?"],
    },
    /* each key opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-4.webp", title: "Stop that car! Whose toy is it?", titleVi: "Dừng chiếc ô tô lại! Đồ chơi của ai thế?", at: "50% 45%" },
      2: { image: "assets/img/is-this-your.webp", title: "Is this your ball, Tim?", titleVi: "Tim ơi, đây có phải quả bóng của cháu không?", at: "50% 40%" },
      3: { image: "assets/img/song.webp", title: "Wind them up: five new toys!", titleVi: "Lên dây cót: năm đồ chơi mới!", at: "50% 45%" },
      4: { image: "assets/img/chant.webp", title: "A goat in a hat?!", titleVi: "Một chú dê đội mũ?!", at: "50% 45%" },
      5: { image: "assets/img/poem-rosy.webp", title: "Soft and brown… what is it?", titleVi: "Mềm và màu nâu… là gì nhỉ?", at: "50% 40%" },
      6: { image: "assets/img/listen.webp", title: "What’s your favorite toy?", titleVi: "Đồ chơi yêu thích nhất của bạn là gì?", at: "50% 45%" },
      big: { image: "assets/img/parade.webp", title: "Wind up the toy parade!", titleVi: "Lên dây cót cho đoàn diễu hành đồ chơi!", at: "50% 50%" },
    },
    intro: {
      title: ["On the workbench today", "Hôm nay trên bàn thợ"],
      names: { owner: ["Whose toy?", "Đồ chơi của ai?"] },
      book: { song: "song", windup: "song", letters: "chant", poem: "reading", listening: "listen", cutter: "writing", mytoy: "writing" },
    },
    /* the can-do lines that the unit review ticks, one key at a time */
    goals: {
      1: [["I can name five toys.", "Em gọi tên được năm đồ chơi."],
        ["I can say It’s my doll!", "Em nói được It’s my doll!"]],
      2: [["I can say my doll and your car.", "Em nói được my doll và your car."],
        ["I can ask Is this your …? and answer Yes, it is. / No, it isn’t.", "Em hỏi được Is this your …? và trả lời Yes, it is. / No, it isn’t."]],
      3: [["I can name kite, bike, train, game and scooter.", "Em gọi tên được kite, bike, train, game và scooter."],
        ["I can sing Toys, toys, toys!", "Em hát được bài Toys, toys, toys!"]],
      4: [["I can say egg, fig, goat, hat.", "Em đọc được egg, fig, goat, hat."],
        ["I know the letters E, F, G and H.", "Em biết các chữ cái E, F, G và H."]],
      5: [["I can find the clues in a poem.", "Em tìm được gợi ý trong bài thơ."],
        ["I can say It’s my favorite toy.", "Em nói được It’s my favorite toy."]],
      6: [["I can ask What’s your favorite toy?", "Em hỏi được What’s your favorite toy?"],
        ["I can find the words in a string of letters.", "Em tách được các từ trong một chuỗi chữ cái."]],
    },
    review: {
      title: ["The parade map: what we learned", "Bản đồ diễu hành: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Every key wound up: I can …", "Mọi chìa khóa đã lên dây cót: em làm được …"],
      done: ["The toy parade marches off! Hooray!", "Đoàn diễu hành đồ chơi xuất phát! Hoan hô!"],
      doneImage: "assets/img/parade.webp",
    },
    teams: [["Wind-ups", "Đội Dây Cót"], ["Spinning tops", "Đội Con Quay"]],
    flow: {
      1: ["cover", "intro", "words-a:reveal", "story", "story-all", "words-b:act", "structure", "grammar:quick", "find", "mystery", "lesson-review"],
      2: ["cover", "intro", "owner", "structure", "grammar", "words:listen", "yesno", "checks", "spin", "lesson-review"],
      3: ["cover", "intro", "peek", "words:spell", "song", "windup", "structure", "grammar:table", "odd", "guess", "lesson-review"],
      4: ["cover", "intro", "board", "letters", "structure", "grammar-steps:quick", "checks", "match", "missing", "lesson-review"],
      5: ["cover", "intro", "words:zoom", "poem", "structure", "grammar", "order", "teams", "lesson-review"],
      6: ["cover", "intro", "listening", "words", "structure", "grammar:table", "chat", "cutter", "mytoy", "flash", "lesson-review"],
      big: ["cover", "review-map", "review", "owner", "spin", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "stack" },
      2: { word: "stack", gram: "flip" },
      3: { word: "flip", pattern: "stack" },
      4: { word: "stack", board: "flip" },
      5: { word: "flip", gram: "stack" },
      6: { word: "stack", quiz: "flip" },
    },
    kinds: {
      owner(P, ch) { owner(P, ch); },          /* the unit's own slide: a toy held up to a child, Is this your …? Yes, it is. / No, it isn't. */
      song(P, ch) { songSlides(P, ch); }, windup(P, ch) { windup(P, ch); }, letters(P, ch) { letters(P, ch); }, poem(P, ch) { poem(P, ch); },
      listening(P, ch) { listening(P, ch); }, cutter(P, ch) { cutter(P, ch); }, mytoy(P, ch) { mytoy(P, ch); },
    },
    end: "Every key is wound up. Thank you for finding the right toys!", endVi: "Mọi chìa khóa đã lên dây cót. Cảm ơn các em đã tìm đúng đồ chơi!",
    home: "Toyworks",
  });
})();
