/* School Gates, Family and Friends 2 Unit 5: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a classroom along the corridor, and each room opens its own way.
   1 School subjects      the story first, who says it?, the subjects acted out, quick lines, ask and answer, what’s missing
   2 Our timetable        hear the days first, the structure, the grammar built block by block, odd one out, spin the wheel
   3 At our school        the rooms come out of the blur, which room?, the structure, the song with its missing words, yes or no, open the lockers
   4 dr, tr, cr           spell the words, the structure, the sounds as a pattern table, the chant, match, guess the word
   5 Our computer room    spotlight peek, hear the words, the reading (guess, read, check), quick lines, put it in order, a flash game, our own room
   6 Around our school    all the things on one board, which room?, the structure, capital letters, ask and answer, recall
   7 Art Time             close-ups, the phrases one by one, quick lines, true or false, odd one out, yes or no, paint a self-portrait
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
          <p class="pv-ask">Where can you find ${/^(school yard|field|art room|computer room|gym|board)$/.test(w.word) ? "the " : ""}${P.esc(P.nice(w.word))}?</p>${P.vi(`Em thấy ${w.vi} ở đâu?`)}
          <ul class="pv-room-opts">${Object.keys(ROOMS).map((r) => `<li class="f-${ROOMS[r][2]}${open ? (r === right ? " is-right" : " is-out") : ""}">${DOOR}<b>${ROOMS[r][0]}</b><span lang="vi">${ROOMS[r][1]}</span></li>`).join("")}</ul>
          ${open ? `<p class="pv-verdict is-yes">${P.esc(P.cap(P.nice(w.word)))}: ${ROOMS[right][0]}!</p>` : ""}</div>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `${w.word}. ${P.cap(ROOMS[keyOf(w)][0])}!` : `${w.word}. Which room?`; });
  }

  /* ---------- the book's own parts and the story check: a tap answers, a wrong tap goes grey, Next always works ---------- */
  const show = () => window.PeaPresent.show;
  const say = (text) => window.PeaKit.say(text, { rate: 0.8 });
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>';
  const hearBtn = (attrs) => `<span class="sg-hear"${attrs}>${EAR}<span>Hear it <span lang="vi">Nghe</span></span></span>`;
  const task = (P, missed, en, viText) => `<p class="sg-task">${P.esc(missed ? "Not this one. Try again!" : en)}</p>${P.vi(missed ? "Chưa đúng. Thử lại nhé!" : viText)}`;
  const marked = (P, text, part) => { const t = P.nice(text), k = part ? t.indexOf(P.nice(part)) : -1;
    return k < 0 ? P.esc(t) : `${P.esc(t.slice(0, k))}<mark>${P.esc(P.nice(part))}</mark>${P.esc(t.slice(k + P.nice(part).length))}`; };

  /* Room 1: who says it? A line from the story and three names; then the picture it comes from */
  const LINES = [[0, 0], [2, 0], [3, 0], [5, 0], [5, 1]];   /* [panel, line] */
  const WHO = ["Rosy", "Mom", "Tim", "Teacher"];
  function whoSays(P, ch) {
    const panels = (ch.L && ch.L.story && ch.L.story.panels) || [];
    const list = LINES.map(([p, l]) => panels[p] && panels[p].lines[l] && { image: panels[p].image, who: panels[p].lines[l][0], en: panels[p].lines[l][1], vi: panels[p].lines[l][2] }).filter(Boolean);
    if (!list.length) return;
    const M = P.misses(), t = P.tap((n) => { const k = Math.floor(show().pos.f / 2); if (n === list[k].who) { M.clear(k); show().next(); } else M.add(k, n); });
    P.add(ch, "check", "Who says it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], miss = M.of(k);
      return `<article class="pv-slide pv-whosays${open ? " is-open" : ""}">${P.kicker(`Who says it? ${k + 1} / ${list.length}`, "Ai nói câu này?")}
        <p class="pv-call">“${P.esc(P.nice(r.en))}”</p>${open ? P.vi(r.vi) : ""}
        ${open ? `<img class="sg-scene${ctx.fresh ? " is-new" : ""}" src="${P.esc(r.image)}" alt="">` : ""}
        <ul class="sg-names" data-hold>${WHO.map((n) => `<li class="${open ? (n === r.who ? "is-right" : "is-dim") : miss.has(n) ? "is-miss" : ""}"${open || miss.has(n) ? "" : t(n)}>${n}</li>`).join("")}</ul>
        ${open ? "" : task(P, miss.size, "Who says it?", "Ai nói câu này?")}
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? `${r.who} says it.` : r.en; });
  }

  /* Room 3: the song. Two lines at a time; hear the missing words and tap them into place, then sing it all with actions */
  function songGaps(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const V = [0, 1, 2].map((k) => G.lines.slice(k * 2, k * 2 + 2)).filter((v) => v.length === 2);
    const swap = [true, false, true];   /* so the first word of a pair is not always the first answer */
    const M = P.misses(), t = P.tap((w) => { const f = show().pos.f, v = V[Math.floor(f / 3)]; if (w === v[f % 3].answer) { M.clear(f); show().next(); } else M.add(f, w); });
    const line = (l, on, now) => { const [a, b] = l.line.split("___"); return `<p>${P.esc(P.nice(a))}<span class="sg-gap${on ? " is-on" : now ? " is-now" : ""}">${on ? P.esc(l.answer) : ""}</span>${P.esc(P.nice(b))}</p>`; };
    P.add(ch, "story", "Song: the missing words", V.length * 3, (ctx) => {
      const k = Math.floor(ctx.f / 3), n = ctx.f % 3, v = V[k], miss = M.of(ctx.f), words = swap[k] ? [v[1].answer, v[0].answer] : v.map((l) => l.answer);
      return `<article class="pv-slide pv-song">
        ${P.pic(v[n === 1 ? 1 : 0].image)}
        <div class="pv-text">${P.kicker(`Song ${k + 1} / ${V.length}`, "Bài hát")}
          <div class="sg-lines">${line(v[0], n > 0, n === 0)}${line(v[1], n > 1, n === 1)}</div>
          <ul class="sg-words" data-hold>${words.map((w) => { const used = v.findIndex((l) => l.answer === w) < n; return `<li class="${used ? "is-dim" : miss.has(w) ? "is-miss" : ""}"${used || miss.has(w) ? "" : t(w)}>${P.esc(w)}</li>`; }).join("")}</ul>
          ${n === 2 ? `<p class="sg-task">${P.esc(`${P.cap(v[0].answer)} and ${v[1].answer}. Sing it!`)}</p>${P.vi("Hát hai câu này nào!")}` : task(P, miss.size, `Play the song (${G.source.replace("Student Book ", "")}). Tap the missing word.`, "Mở bài hát. Chạm vào từ còn thiếu.")}</div>
      </article>`;
    }, (f) => (f % 3 === 2 ? V[Math.floor(f / 3)].map((l) => l.line.replace("___", l.answer)).join(" ") : ""));
    const DO = ["play", "talk", "jump", "run", "paint", "draw", "look", "hear"];
    P.add(ch, "story", "Sing with actions", 1, () => `<article class="pv-slide pv-singall">${P.kicker("Song", "Bài hát")}
        <div class="sg-head"><p class="pv-call">Sing and do the actions!</p>${P.vi("Vừa hát vừa làm động tác nhé!")}</div>
        <ol class="sg-verses">${V.map((v) => `<li><img src="${P.esc(v[0].image)}" alt=""><div>${v.map((l) => `<p>${P.esc(P.nice(l.line.replace("___", l.answer))).replace(new RegExp(`\\b(${DO.join("|")})\\b`, "g"), "<mark>$1</mark>")}</p>`).join("")}</div></li>`).join("")}</ol>
      </article>`, () => G.lines.map((l) => l.line.replace("___", l.answer)).join(" "));
  }

  /* Room 4: the chant. Five lines, five pictures; hear a line, tap the picture that ends it */
  const PICS = { truck: "truck", drum: "drum", crayons: "crayons", dress: "dress", tree: "tree" };
  function chantEnds(P, ch) {
    const list = ((ch.L && ch.L.quiz && ch.L.quiz.items) || []).map(([gap, full]) => ({ start: P.nice(gap.split("___")[0]), word: (/(\w+)\.$/.exec(full) || [])[1], full })).filter((r) => PICS[r.word]);
    if (list.length < 3) return;
    const n = list.length, order = [3, 0, 4, 1, 2].filter((k) => k < n);
    const M = P.misses(), t = P.tap((w) => { const f = show().pos.f; if (w === list[f].word) { M.clear(f); show().next(); } else M.add(f, w); });
    P.add(ch, "story", "Chant: finish the line", n + 1, (ctx) => {
      const f = ctx.f, miss = M.of(f);
      return `<article class="pv-slide pv-chantends">${P.kicker("Chant", "Bài vè")}
        <div class="sg-head"><p class="pv-call">${f === n ? "Say the chant!" : miss.size ? "Listen again!" : "How does the line end?"}</p>${P.vi(f === n ? "Nửa lớp đọc phần đầu, nửa lớp đọc phần cuối mỗi câu!" : miss.size ? "Nghe lại nhé!" : "Nghe bài vè. Câu này kết thúc bằng từ nào?")}</div>
        <div class="sg-chant"><ol>${list.map((r, k) => `<li class="${k === f ? "is-now" : k > f ? "is-later" : ""}">${P.esc(r.start)}<span class="sg-gap${k < f ? " is-on" : k === f ? " is-now" : ""}${k === f - 1 && ctx.fresh ? " is-new" : ""}">${k < f ? `<b>${P.esc(r.word.slice(0, 2))}</b>${P.esc(r.word.slice(2))}` : ""}</span>.</li>`).join("")}</ol>
          <ul class="sg-pics" data-hold>${order.map((k) => { const w = list[k].word, used = k < f; return `<li class="${used ? "is-used" : miss.has(w) ? "is-miss" : ""}"${used || miss.has(w) ? "" : t(w, w)}><img src="assets/img/${PICS[w]}.webp" alt=""><span>${used ? P.esc(w) : "&nbsp;"}</span></li>`; }).join("")}</ul></div>
      </article>`;
    }, (f) => (f === n ? list.map((r) => r.full).join(" ") : ""));
  }

  /* Room 5: the reading. Guess first; read one part at a time with one thing to find; the whole text; then check the guesses */
  const IDEAS = [["listen and speak", "nghe và nói", "listen-speak", "The students can listen and speak."],
    ["play soccer", "đá bóng", "soccer-goals", ""],
    ["draw pictures", "vẽ tranh", "draw-color", "They can draw and color pictures with the computer."],
    ["study math", "học toán", "math", "The students can study English, music, and math."],
    ["drive a truck", "lái xe tải", "truck", ""],
    ["read and write", "đọc và viết", "english", "The computers also help the students to read and write."]];
  const FIND = [["How many computers do they have?", "Các bạn có bao nhiêu máy tính?", "12 computers"], ["What can they study here?", "Ở đây các bạn học được gì?", "English, music, and math"], ["When do they come?", "Các bạn đến đây khi nào?", "every Tuesday and Thursday"]];
  const guessed = new Set();
  function reading(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const g = P.tap((k) => { if (guessed.has(k)) guessed.delete(k); else guessed.add(k); P.redraw(); });
    P.add(ch, "story", "Before you read", 1, () => `<article class="pv-slide pv-guesses">${P.kicker("Before you read", "Trước khi đọc")}
        <div class="sg-head"><p class="pv-call">What can students do with a computer at school?</p>${P.vi("Ở trường, học sinh làm được gì với máy tính? Chạm vào những điều em đoán.")}</div>
        <ul class="sg-ideas" data-hold>${IDEAS.map(([en, viText, img], k) => `<li class="${guessed.has(String(k)) ? "is-guess" : ""}"${g(k)}><img src="assets/img/${img}.webp" alt="">${guessed.has(String(k)) ? `<i class="sg-star">${STAR}</i>` : ""}<p>${en} <span lang="vi">${viText}</span></p></li>`).join("")}</ul>
      </article>`, () => "What can students do with a computer at school?");
    const hear = P.tap((k) => say(R.paras[k][0]));
    R.paras.forEach(([en, viText], k) => {
      const [q, qVi, key] = FIND[k] || ["", "", ""];
      P.add(ch, "story", `Read ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
          ${P.pic(R.images[k])}
          <div class="pv-text">${P.kicker(`Read ${k + 1} / ${R.paras.length}`, "Đọc")}
            <p class="pv-ask">${P.esc(q)}</p>${P.vi(qVi)}
            <p class="sg-para">${ctx.f ? marked(P, en, key) : P.esc(P.nice(en))}</p>
            ${ctx.f ? P.at(ctx, 1, `<div class="sg-meaning">${P.vi(viText)}</div>`) : hearBtn(hear(k))}</div>
        </article>`, (f) => (f ? key : en));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-readall">${P.kicker("The whole text", "Cả bài đọc")}
        <p class="pv-call">${P.esc(P.nice(R.title))}</p>
        <ol class="sg-text">${R.paras.map(([en], k) => `<li><img src="${P.esc(R.images[k])}" alt=""><p>${P.esc(P.nice(en))}</p></li>`).join("")}</ol>
      </article>`, () => R.paras.map((p) => p[0]).join(" "));
    const order = IDEAS.map((_, k) => k), t = P.tap((k) => { if (P.bring(order, Number(k), show().pos.f)) show().next(); });
    P.add(ch, "check", "Check your guesses", IDEAS.length + 1, (ctx) => {
      const seen = order.slice(0, ctx.f), last = ctx.f ? IDEAS[order[ctx.f - 1]] : null;
      return `<article class="pv-slide pv-guesses is-check">${P.kicker("Check your guesses", "Kiểm tra dự đoán")}
        <div class="sg-head"><p class="pv-call">${last ? (last[3] ? "Yes, it’s in the text!" : "No, it isn’t in the text.") : "Were you right?"}</p>
          ${last ? `<p class="sg-proof${ctx.fresh ? " is-new" : ""}">${last[3] ? `“${P.esc(last[3])}”` : `The text doesn’t say “${P.esc(last[0])}”.`}</p>` : P.vi("Em đoán đúng không? Chạm vào từng hình để kiểm tra.")}</div>
        <ul class="sg-ideas" data-hold>${IDEAS.map(([en, viText, img, proof], k) => { const on = seen.includes(k); return `<li class="${on ? (proof ? "is-yes" : "is-no") : ""}${last === IDEAS[k] ? " is-last" : ""}"${on ? "" : t(k)}><img src="assets/img/${img}.webp" alt="">${guessed.has(String(k)) ? `<i class="sg-star">${STAR}</i>` : ""}${on ? `<i class="sg-mark">${proof ? P.ICON.check : P.ICON.cross}</i>` : ""}<p>${en} <span lang="vi">${viText}</span></p></li>`; }).join("")}</ul>
      </article>`;
    }, (f) => { const x = f ? IDEAS[order[f - 1]] : null; return x ? x[3] || `The text doesn’t say ${x[0]}.` : "Were you right?"; });
  }
  /* a row of choices that fills a blank */
  const row = (st, key, list, tap) => `<ul class="sg-pick" data-hold>${list.map((w, i) => `<li class="${st[key] === i ? "is-on" : ""}"${tap(`${key}|${i}`)}>${w}</li>`).join("")}</ul>`;
  function ourRoom(P, ch) {
    const O = { n: ["10", "12", "20", "30"], can: ["listen and speak", "draw and color", "read and write"], day: ["Monday", "Tuesday", "Wednesday", "Thursday"] }, st = { n: 1, can: 0, day: 1 };
    const t = P.tap((a) => { const [k, i] = a.split("|"); st[k] = Number(i); P.redraw(); });
    P.add(ch, "check", "Our computer room", 2, (ctx) => { const b = (v) => (ctx.f ? "<i>____</i>" : `<b>${v}</b>`);
      return `<article class="pv-slide pv-ourroom">
        ${P.pic("assets/img/computer-room.webp")}
        <div class="pv-text">${P.kicker("Our computer room", "Phòng máy của mình")}
          ${ctx.f ? `<p class="sg-task">Now write about your school.</p>${P.vi("Bây giờ em viết về trường của mình.")}` : `<p class="sg-task">Tell us about your school. Tap the words.</p>${P.vi("Kể về trường của em. Chạm để chọn từ.")}`}
          <div class="sg-note"><p>We have ${b(O.n[st.n])} computers.</p><p>We can ${b(O.can[st.can])}.</p><p>We go there every ${b(O.day[st.day])}.</p></div>
          ${ctx.f ? "" : row(st, "n", O.n, t) + row(st, "can", O.can, t) + row(st, "day", O.day, t)}</div>
      </article>`; }, (f) => (f ? "" : `We have ${O.n[st.n]} computers. We can ${O.can[st.can]}. We go there every ${O.day[st.day]}.`));
  }

  /* Room 6, the writing: tap every word that needs a capital letter */
  function capitals(P, ch) {
    const list = ((ch.L && ch.L.quiz && ch.L.quiz.items) || []).map(([a, b]) => { const w = a.split(" "), r = b.split(" "); return { w, r, full: b, need: w.map((x, i) => (x !== r[i] ? i : -1)).filter((i) => i >= 0) }; }).filter((x) => x.w.length === x.r.length && x.need.length);
    if (!list.length) return;
    const found = list.map(() => new Set()), wrong = new Set();
    const t = P.tap((a) => { const k = Math.floor(show().pos.f / 2), i = Number(a), x = list[k]; wrong.clear();
      if (x.need.includes(i)) found[k].add(i); else wrong.add(i);
      if (x.need.every((j) => found[k].has(j))) show().next(); else P.redraw(); });
    P.add(ch, "check", "Capital letters", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, x = list[k];
      return `<article class="pv-slide pv-capitals">${P.kicker(`Capital letters ${k + 1} / ${list.length}`, "Chữ viết hoa")}
        <div class="sg-head"><p class="sg-task">${open ? "The first word and the day start with a capital letter." : !open && wrong.size ? "Not this one. Try again!" : `Tap ${x.need.length} words that need a capital letter.`}</p>${P.vi(open ? "Từ đầu câu và tên thứ luôn viết hoa." : wrong.size ? "Chưa đúng. Thử lại nhé!" : `Chạm vào ${x.need.length} từ cần viết hoa.`)}</div>
        <p class="sg-caps" data-hold>${x.w.map((w, i) => { const hit = x.need.includes(i) && (open || found[k].has(i)), v = hit ? x.r[i] : w;
          return `<span class="${hit ? "is-cap" : !open && wrong.has(i) ? "is-miss" : ""}"${open || hit ? "" : t(i)}>${hit ? `<b>${P.esc(v[0])}</b>${P.esc(v.slice(1))}` : P.esc(v)}</span>`; }).join(" ")}</p>
      </article>`;
    }, (f) => list[Math.floor(f / 2)].full);
  }

  /* Room 7: true or false about the self-portraits in the book; then paint one, a tap at a time, and say it */
  const ART = ["self-portrait", "hand-mirror", "artist", "art", "background"];
  function artQuiz(P, ch) {
    const list = ((ch.L && ch.L.quiz && ch.L.quiz.items) || []).map(([q, a], k) => ({ q, yes: /^True/.test(a), why: a.replace(/^(True|False)\.\s*/, ""), image: `assets/img/${ART[k] || "artist"}.webp` }));
    if (!list.length) return;
    const M = P.misses(), t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if ((v === "yes") === list[k].yes) { M.clear(k); show().next(); } else M.add(k, v); });
    P.add(ch, "check", "Self-portraits: true or false?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], miss = M.of(k), book = k > 1;
      const b = (v, en, viText) => `<li class="${open ? ((v === "yes") === r.yes ? "is-right" : "is-dim") : miss.has(v) ? "is-miss" : ""}"${open || miss.has(v) ? "" : t(v)}>${en} <span lang="vi">${viText}</span></li>`;
      return `<article class="pv-slide pv-artquiz">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`True or false? ${k + 1} / ${list.length}`, "Đúng hay sai?")}
          <p class="pv-ask">${P.esc(P.nice(r.q))}</p>
          <ul class="sg-names" data-hold>${b("yes", "True", "Đúng")}${b("no", "False", "Sai")}</ul>
          ${open ? (r.why ? `<p class="sg-proof${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(r.why))}</p>` : "") : task(P, miss.size, book ? `Look at the pictures in your book (page ${ch.L.page}).` : "What do you think?", book ? `Nhìn tranh trong sách trang ${ch.L.page}.` : "Em nghĩ sao?")}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? `${r.yes ? "True." : "False."} ${r.why}` : r.q; });
  }
  const PAINT = { len: ["long", "short"], hair: ["black", "brown", "blond", "red"], eyes: ["brown", "blue", "green"], back: ["flowers", "trees", "stars"] };
  const HEX = { black: "#2b2430", brown: "#7a4a2b", blond: "#f1c14b", red: "#c4502c", blue: "#2f7fd0", green: "#2f8f5b" };
  /* the portrait, drawn from the choices */
  function portrait(c) {
    const hair = HEX[c.hair], eye = c.eyes === "brown" ? "#6b3f22" : HEX[c.eyes], spots = [[44, 52], [40, 150], [58, 236], [276, 50], [282, 146], [262, 236], [160, 26]];
    const thing = { flowers: ([x, y], i) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<circle r="9" cx="${(13 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" cy="${(13 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" fill="${["#e8453c", "#ffffff", "#ff8a5c"][i % 3]}"/>`).join("")}<circle r="8" fill="#ffc93c"/></g>`,
      trees: ([x, y]) => `<g transform="translate(${x} ${y})"><rect x="-4" y="6" width="8" height="22" fill="#7a4a2b"/><circle cy="-8" r="20" fill="#1f7a52"/></g>`,
      stars: ([x, y]) => `<path transform="translate(${x - 21} ${y - 21}) scale(1.75)" fill="#ffc93c" d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/>` }[c.back];
    const sky = { flowers: "#bfe3f5", trees: "#e6f3d8", stars: "#3a3f7d" }[c.back];
    return `<svg class="sg-portrait" viewBox="0 0 320 340" role="img" aria-label="A self-portrait with ${c.len} ${c.hair} hair and ${c.eyes} eyes">
      <rect width="320" height="340" fill="${sky}"/>${spots.map(thing).join("")}
      ${c.len === "long" ? `<path d="M84 150c0-56 34-92 76-92s76 36 76 92v128c-18 12-134 12-152 0z" fill="${hair}"/>` : `<path d="M88 160c-6-62 28-100 72-100s78 38 72 100c-2 14-8 22-14 26H102c-6-4-12-12-14-26z" fill="${hair}"/>`}
      <path d="M72 340c2-50 36-72 88-72s86 22 88 72z" fill="#e8453c"/><rect x="142" y="226" width="36" height="52" rx="16" fill="#eab48c"/>
      <ellipse cx="160" cy="168" rx="60" ry="70" fill="#f8cda8"/>
      <path d="M98 162c-2-50 26-82 62-82s66 32 62 82c-14-10-24-26-30-42-18 18-58 26-78 22-6 6-12 14-16 20z" fill="${hair}"/>
      ${[136, 184].map((x) => `<ellipse cx="${x}" cy="172" rx="12" ry="14" fill="#fff"/><circle cx="${x}" cy="174" r="8.5" fill="${eye}"/><circle cx="${x}" cy="174" r="4" fill="#1d2033"/><circle cx="${x + 3}" cy="170" r="2.4" fill="#fff"/>`).join("")}
      <circle cx="120" cy="198" r="9" fill="#f29a8a" opacity=".7"/><circle cx="200" cy="198" r="9" fill="#f29a8a" opacity=".7"/>
      <path d="M156 190q4 5 8 0" fill="none" stroke="#c98a62" stroke-width="3" stroke-linecap="round"/><path d="M138 208q22 20 44 0" fill="none" stroke="#a5322b" stroke-width="5" stroke-linecap="round"/>
    </svg>`;
  }
  function paint(P, ch) {
    const st = { len: 0, hair: 0, eyes: 0, back: 0 }, t = P.tap((a) => { const [k, i] = a.split("|"); st[k] = Number(i); P.redraw(); });
    const now = () => Object.fromEntries(Object.keys(PAINT).map((k) => [k, PAINT[k][st[k]]]));
    P.add(ch, "check", "Paint a self-portrait", 2, (ctx) => { const c = now(), b = (v) => (ctx.f ? "<i>____</i>" : `<b>${v}</b>`);
      return `<article class="pv-slide pv-paint">${P.kicker("Paint a self-portrait", "Vẽ chân dung")}
        <div class="sg-frame">${portrait(c)}</div>
        <div class="sg-side"><div class="sg-head is-left"><p class="pv-call">${ctx.f ? "Now draw yours!" : "Paint a self-portrait!"}</p>${P.vi(ctx.f ? "Bây giờ em vẽ mình, rồi viết ba câu." : "Chạm để vẽ, rồi đọc ba câu.")}</div>
          <div class="sg-note"><p>My hair is ${b(c.len)} and ${b(c.hair)}.</p><p>My eyes are ${b(c.eyes)}.</p><p>There are ${b(c.back)} in the background.</p></div>
          ${ctx.f ? "" : `<div class="sg-rows">${row(st, "len", PAINT.len, t)}${row(st, "hair", PAINT.hair, t)}${row(st, "eyes", PAINT.eyes.map((e) => `${e} eyes`), t)}${row(st, "back", PAINT.back, t)}</div>`}</div>
      </article>`; }, (f) => { const c = now(); return f ? "" : `My hair is ${c.len} and ${c.hair}. My eyes are ${c.eyes}. There are ${c.back} in the background.`; });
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
    intro: { title: ["Today’s timetable", "Hôm nay mình học gì"], 
      names: { room: ["Which room?", "Phòng nào?"], whosays: ["Who says it?", "Ai nói?"], ourroom: ["Our computer room", "Phòng máy của mình"],
        capitals: ["Capital letters", "Chữ viết hoa"], artquiz: ["True or false?", "Đúng hay sai?"], paint: ["Paint a self-portrait", "Vẽ chân dung"], chantends: ["The chant", "Bài vè"] },
      book: { song: "song", reading: "reading" } },   /* the book's own parts, so today's timetable names what the slides hold */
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
      1: ["cover", "intro", "story", "whosays", "words:act", "grammar:quick", "chat", "missing", "lesson-review"],
      2: ["cover", "intro", "words:listen", "structure", "grammar", "odd", "spin", "lesson-review"],
      3: ["cover", "intro", "words:reveal", "room", "structure", "grammar-steps", "song", "yesno", "mystery", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "grammar:table", "chantends", "match", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "peek", "words:listen", "reading", "structure", "grammar:quick", "order", "flash", "ourroom", "lesson-review"],
      6: ["cover", "intro", "board", "room", "structure", "grammar", "capitals", "chat", "recall", "lesson-review"],
      7: ["cover", "intro", "words:zoom", "structure", "grammar:quick", "artquiz", "odd", "yesno", "paint", "lesson-review"],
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
      whosays(P, ch) { whoSays(P, ch); }, song(P, ch) { songGaps(P, ch); }, chantends(P, ch) { chantEnds(P, ch); }, reading(P, ch) { reading(P, ch); },
      ourroom(P, ch) { ourRoom(P, ch); }, capitals(P, ch) { capitals(P, ch); }, artquiz(P, ch) { artQuiz(P, ch); }, paint(P, ch) { paint(P, ch); },
      room(P, ch) { room(P, ch); },   /* a school thing and three classroom doors: which room is it in? */
    },
    end: "The timetable is full. Ring the bell: great work, everyone!", endVi: "Thời khóa biểu đã đầy. Rung chuông nào: cả lớp giỏi lắm!",
    home: "School Gates",
  });
})();
