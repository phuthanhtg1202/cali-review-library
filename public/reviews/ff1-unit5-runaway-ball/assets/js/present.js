/* The Runaway Ball, Family and Friends 1 Unit 5: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one page of Pip's felt quiet book, and each page runs its own way.
   1 Where's my ball?    the story's first page, act the park words out, the rest of the story, the whole story, the structure,
                         whole sentences, odd one out, mystery boxes
   2 In, on, under       close-ups of in / on / under and the places, the structure, the grammar block by block,
                         Where's the ball? (the class guesses in, on or under), put the words in order, what's missing
   3 At the park!        a spotlight peek, the song (its park words tapped when heard, then pointed to), hear each word first,
                         the structure, the grammar as a pattern table, point to it, spin the wheel
   4 Queen, rabbit, sofa first sounds (hear the word, tap its letter), spell the words, the chant line by line, the structure,
                         the steps as whole lines, say it from the Vietnamese, guess the word
   5 Pip's park puzzle   the toys come out of the blur, the puzzle (before you read, clue by clue, the whole text), true or false
                         with the proof, the structure, the grammar block by block, two teams
   6 Where's my car?     every toy on one board, the listening (hear it, then tap the place), the structure, a pattern table,
                         hide the ball and ask, capital letters for names, my sentence, ask and answer, a flash game
   The big search        the quiet book's map (every page on one slide), one review slide per page, Where's the ball? with every
                         place, mystery boxes, mixed questions, then the can-do list ticks every page and Pip finds his ball
   Every page opens on a full-screen picture with an exciting title and today's plan (four picture quarters), ends with its own
   review, and every picture-led slide shows its picture full height beside the words (immersive). The book's own parts (story,
   song, chant, reading, listening, writing) each have slides of their own below. */
(() => {
  const K = window.PeaKit, U = K.data;
  const L = (id) => K.lesson(id);
  const next = () => window.PeaPresent.show && window.PeaPresent.show.next();
  const img = (name) => `assets/img/${name}.webp`;
  const BALL = '<svg class="pb-ball" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#cf3a1e"/><path d="M5 16c9 5 21 5 30 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
  const EAR = '<svg class="pb-ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const TRY = ["Not this one. Try again!", "Chưa đúng. Thử lại nhé!"];

  /* a small felt picture of where the ball is: a box with the ball in, on or under it */
  function where(prep) {
    const box = prep === "under" ? '<rect x="14" y="18" width="52" height="28" rx="6" fill="#f7c948" stroke="#1d2b24" stroke-width="3"/><path d="M20 46v12M60 46v12" stroke="#1d2b24" stroke-width="4" stroke-linecap="round"/>'
      : prep === "in" ? '<path d="M14 26h52v28a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="#f7c948" stroke="#1d2b24" stroke-width="3"/>'
        : '<rect x="14" y="34" width="52" height="28" rx="6" fill="#f7c948" stroke="#1d2b24" stroke-width="3"/>';
    const ball = prep === "under" ? '<circle cx="40" cy="58" r="9"/>' : prep === "in" ? '<circle cx="40" cy="30" r="10"/>' : '<circle cx="40" cy="22" r="11"/>';
    const front = prep === "in" ? '<path d="M14 32h52v22a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="#f7c948" stroke="#1d2b24" stroke-width="3"/>' : "";
    return `<svg class="pb-where" viewBox="0 0 80 70" aria-hidden="true">${box}<g fill="#cf3a1e" stroke="#1d2b24" stroke-width="2.5">${ball}</g>${front}</svg>`;
  }
  const PREP_VI = { in: "trong", on: "trên", under: "dưới" };

  /* ---------- the unit's own slide: Where's the ball? Pip's ball is hidden; the class guesses in, on or under ---------- */
  const HIDES = {
    2: [["hat", "under", "Nó ở dưới cái mũ."], ["box", "in", "Nó ở trong hộp."], ["bag", "on", "Nó ở trên cái túi."]],
    6: [["sofa", "under", "Nó ở dưới ghế sofa."], ["bag", "in", "Nó ở trong túi."], ["box", "on", "Nó ở trên hộp."]],
    big: [["tree", "in", "Nó ở trên cây."], ["slide", "under", "Nó ở dưới cầu trượt."], ["seesaw", "on", "Nó ở trên bập bênh."], ["hat", "under", "Nó ở dưới cái mũ."]],
  };
  function sniff(P, ch) {
    const list = HIDES[ch.big ? "big" : ch.id];
    if (!list) return;
    const M = P.misses(), t = P.tap((arg) => { const k = Math.floor(window.PeaPresent.show.pos.f / 2); if (arg === list[k][1]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Where’s the ball?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [place, prep, lineVi] = list[k], miss = M.of(k);
      const line = `It’s ${prep} the ${place}.`;
      return `<article class="pv-slide pv-sniff${open ? " is-open" : ""}">
        ${P.pic(img(place))}
        <div class="pv-text">
          <p class="pv-ask">${open ? `${P.esc(P.nice(line))}` : "Where’s the ball?"}</p>${P.vi(open ? lineVi : "Quả bóng ở đâu?")}
          <ul class="pb-preps" data-hold>${["in", "on", "under"].map((p) => {
            const cls = open ? (p === prep ? " is-right" : " is-out") : miss.has(p) ? " is-miss" : "";
            return `<li class="pb-prep${cls}"${open || miss.has(p) ? "" : t(p, `${p} the ${place}`)}>${where(p)}<b>${p}</b><span lang="vi">${PREP_VI[p]}</span></li>`;
          }).join("")}</ul>
          ${open ? `<p class="pb-found">${BALL}<span>Found it! <span lang="vi">Tìm thấy rồi!</span></span></p>`
            : `<p class="pv-tapnote">${miss.size ? P.esc(TRY[0]) : "Guess! In, on or under?"} <span lang="vi">${miss.size ? TRY[1] : "Đoán đi: trong, trên hay dưới?"}</span></p>`}</div>
      </article>`;
    }, (f) => { const [place, prep] = list[Math.floor(f / 2)]; return f % 2 ? `It’s ${prep} the ${place}.` : `Where’s the ball? Is it in, on or under the ${place}?`; });
  }

  /* ---------- Lesson 3: the song. Its title and page, the park words tapped when heard; then sing again and point ---------- */
  function song(P, ch) {
    const S = ch.L && ch.L.song;
    if (!S) return;
    const heard = new Set(), pointed = new Set();
    const tw = P.tap((w) => { if (heard.has(w)) heard.delete(w); else heard.add(w); P.redraw(); });
    const tp = P.tap((w) => { if (pointed.has(w)) pointed.delete(w); else pointed.add(w); P.redraw(); });
    P.add(ch, "story", "Song", 2, (ctx) => `<article class="pv-slide pv-song">
        ${P.pic(S.image)}
        <div class="pv-text">
          <p class="pv-big is-mid">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi, "pv-vi pv-vi-big")}
          <p class="pb-page">Student Book page ${P.esc(S.page)} <span lang="vi">Sách học sinh trang ${P.esc(S.page)}</span></p>
          ${ctx.f === 0 ? `<p class="pv-tapnote">Listen to the song. <span lang="vi">Nghe bài hát nhé.</span></p>`
            : `<p class="pv-tapnote">Tap each word when you hear it. <span lang="vi">Chạm vào từ khi em nghe thấy.</span></p>
              <ul class="pb-chips" data-hold>${S.listenFor.map((w) => `<li class="pb-chip${heard.has(w) ? " is-on" : ""}"${tw(w, w)}>${BALL}<span>${P.esc(P.nice(w))}</span></li>`).join("")}</ul>`}</div>
      </article>`, (f) => (f ? S.listenFor.join(", ") : S.title));
    const words = ch.words.filter((w) => S.listenFor.includes(w.word));
    P.add(ch, "story", "Sing and point", 1, () => `<article class="pv-slide pv-singpoint">
        <div class="pb-head"><p class="pv-ask">Sing again! Point to the pictures.</p>${P.vi("Hát lại nào! Chỉ vào tranh khi em hát đến.")}</div>
        <ul class="pb-grid" data-hold>${words.map((w) => `<li class="pb-tile${pointed.has(w.word) ? " is-on" : ""}"${tp(w.word, w.word)}><img src="${P.esc(w.image)}" alt=""><b>${P.esc(P.nice(w.word))}</b>${pointed.has(w.word) ? `<span class="pb-tag">${BALL}</span>` : ""}</li>`).join("")}</ul>
      </article>`, () => `${S.title}. Sing again and point.`);
  }

  /* ---------- Lesson 4: first sounds (hear the word, tap its letter) and the chant line by line ---------- */
  function firstsound(P, ch) {
    const S = ch.L && ch.L.sounds;
    if (!S) return;
    const M = P.misses(), t = P.tap((arg) => { const k = Math.floor(window.PeaPresent.show.pos.f / 2); if (arg === S.items[k][2]) { M.clear(k); next(); } else M.add(k, arg); });
    const say = P.tap((w) => K.say(w, { rate: 0.75 }));
    P.add(ch, "check", "First sounds", S.items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [word, im, first] = S.items[k], miss = M.of(k);
      return `<article class="pv-slide pv-first">
        ${P.pic(img(im))}
        <div class="pv-text">
          ${open ? `<p class="pv-big${word.length > 6 ? " is-mid" : ""}"><span class="pb-first">${P.esc(first)}</span>${P.esc(word.slice(1))}</p>`
            : `<p class="pv-ask">Which letter? <span class="pb-n">${k + 1} / ${S.items.length}</span></p>${P.vi("Từ này bắt đầu bằng chữ nào?")}
              <button type="button" class="pb-hear"${say(word, "Hear the word")}>${EAR}<span>Hear it <span lang="vi">Nghe</span></span></button>`}
          <ul class="pb-letters" data-hold>${S.letters.map((x) => {
            const cls = open ? (x === first ? " is-right" : " is-out") : miss.has(x) ? " is-miss" : "";
            return `<li class="pb-letter${cls}"${open || miss.has(x) ? "" : t(x, x)}>${P.esc(x)}</li>`;
          }).join("")}</ul>
          ${!open && miss.size ? `<p class="pv-tapnote">${TRY[0]} <span lang="vi">${TRY[1]}</span></p>` : ""}</div>
      </article>`;
    }, (f) => { const [word, , first] = S.items[Math.floor(f / 2)]; return f % 2 ? `${first}, ${first}, ${word}!` : word; });
  }
  function chant(P, ch) {
    const T = ch.L && ch.L.chant;
    if (!T) return;
    const on = new Set(), t = P.tap((id) => { if (on.has(id)) on.delete(id); else on.add(id); P.redraw(); });
    const n = T.lines.length;
    P.add(ch, "story", "Chant", n + 1, (ctx) => {
      const shown = ctx.f >= n ? n : ctx.f + 1;
      return `<article class="pv-slide pv-chant${ctx.f >= n ? " is-all" : ""}">
        ${P.pic(T.image)}
        <div class="pv-text">
          <p class="pb-title">${P.esc(T.title)} <span lang="vi">${P.esc(T.titleVi)}</span></p>
          <ol class="pb-lines" data-hold>${T.lines.slice(0, shown).map(([en, v], li) => `<li class="${li === ctx.f && ctx.fresh ? "is-new" : ""}${li === ctx.f ? " is-now" : ""}">
            <p>${en.split(" ").map((word, wi) => { const bare = word.replace(/[^A-Za-z]/g, ""), id = `${li}:${wi}`;
              return /^[qrstu]/i.test(bare) && !/^th/i.test(bare) && bare.length > 1 ? `<span class="pb-cw${on.has(id) ? " is-on" : ""}"${t(id, bare)}><span class="pb-first">${P.esc(word[0])}</span>${P.esc(word.slice(1))}</span>` : P.esc(word); }).join(" ")}</p>
            ${P.vi(v)}</li>`).join("")}</ol>
          ${ctx.f >= n ? `<p class="pv-tapnote">Say it all! Tap the words with q, r, s, t, u. <span lang="vi">Đọc cả bài! Chạm vào từ có q, r, s, t, u.</span></p>` : ""}
          <p class="pb-note">${P.esc(T.note)}</p></div>
      </article>`;
    }, (f) => (f >= n ? T.lines.map((l) => l[0]).join(" ") : T.lines[f][0]));
  }

  /* ---------- Lesson 5: the reading. Before you read, one clue at a time (tap the place), the whole text, true or false ---------- */
  function puzzle(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const placeImg = Object.fromEntries(R.places.map(([p, im]) => [p, img(im)]));
    P.add(ch, "story", "Before you read", 2, (ctx) => `<article class="pv-slide pv-before">
        ${P.pic(R.image)}
        <div class="pv-text">
          <p class="pv-ask">${P.esc(P.nice(R.topic))}</p>${P.vi(R.topicVi)}
          ${P.at(ctx, 1, `<div class="pb-find"><p class="pv-tapnote">Find these toys in the park! <span lang="vi">Tìm những đồ chơi này trong công viên!</span></p>
            <ul class="pb-things">${R.parts.map((c) => `<li><img src="${P.esc(c.image)}" alt=""><b>${P.esc(c.thing)}</b></li>`).join("")}</ul></div>`)}</div>
      </article>`, (f) => (f ? "Find a kite, a teddy, a cap, a bike and a ball." : R.topic));
    R.parts.forEach((c, i) => {
      const others = R.places.map(([p]) => p).filter((p) => p !== c.place);
      const two = [others[i % others.length], others[(i + 2) % others.length]];
      const order = i % 3 === 0 ? [two[0], c.place, two[1]] : i % 3 === 1 ? [two[0], two[1], c.place] : [c.place, two[0], two[1]];
      const M = P.misses(), t = P.tap((p) => { if (p === c.place) { M.clear(0); next(); } else M.add(0, p); });
      P.add(ch, "story", `Read: ${c.name}`, 2, (ctx) => {
        const open = ctx.f === 1, miss = M.of(0);
        return `<article class="pv-slide pv-clue">
          ${P.pic(c.image)}
          <div class="pv-text">
            <p class="pb-title">${P.esc(c.name)} <span class="pb-n">${i + 1} / ${R.parts.length}</span></p>
            <p class="pb-read">${P.esc(P.nice(c.en))}</p>
            ${open ? P.vi(c.vi, "pv-vi pv-vi-big") : `<p class="pv-tapnote">${miss.size ? TRY[0] : "Read. Where is it? Tap the place."} <span lang="vi">${miss.size ? TRY[1] : "Đọc. Nó ở đâu? Chạm vào chỗ đúng."}</span></p>`}
            <ul class="pb-places" data-hold>${order.map((p) => {
              const cls = open ? (p === c.place ? " is-right" : " is-out") : miss.has(p) ? " is-miss" : "";
              return `<li class="pb-place${cls}"${open || miss.has(p) ? "" : t(p, p)}><img src="${P.esc(placeImg[p])}" alt=""><b>${P.esc(p)}</b></li>`;
            }).join("")}</ul></div>
        </article>`;
      }, () => c.en);
    });
    P.add(ch, "story", "The whole puzzle", 1, () => `<article class="pv-slide pv-wholeread">
        <div class="pb-head"><p class="pv-ask">${P.esc(P.nice(R.title))}</p>${P.vi(R.titleVi)}</div>
        <p class="pb-intro">${P.esc(P.nice(R.intro[0]))}</p>${P.vi(R.intro[1])}
        <ol class="pb-allclues">${R.parts.map((c) => `<li><img src="${P.esc(c.image)}" alt=""><div><p>${P.esc(P.nice(c.en))}</p>${P.vi(c.vi)}</div></li>`).join("")}</ol>
      </article>`, () => [R.intro[0], ...R.parts.map((c) => c.en)].join(" "));
  }
  /* true or false about the puzzle: the class answers, then the clue that proves it */
  const PROOF = [
    ["The kite is in the tree.", true, 0, "Con diều ở trên cây."],
    ["The teddy is on the seesaw.", false, 1, "Gấu bông ở trên bập bênh."],
    ["The bike is under the jungle gym.", true, 3, "Xe đạp ở dưới khung leo trèo."],
    ["The ball is in the tree.", false, 4, "Quả bóng ở trên cây."],
  ];
  function proof(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const M = P.misses(), t = P.tap((arg) => { const k = Math.floor(window.PeaPresent.show.pos.f / 2); if ((arg === "true") === PROOF[k][1]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "True or false?", PROOF.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [line, yes, at, lineVi] = PROOF[k], c = R.parts[at], miss = M.of(k);
      return `<article class="pv-slide pv-proof">
        ${P.pic(c.image)}
        <div class="pv-text">
          <p class="pb-read">${P.esc(P.nice(line))}</p>${P.vi(lineVi)}
          ${open ? `<p class="pv-verdict ${yes ? "is-yes" : "is-no"}">${yes ? "True!" : "False!"}</p><p class="pb-proof"><b>${P.esc(c.name)}:</b> <mark>${P.esc(P.nice(c.en))}</mark></p>${P.vi(c.vi)}`
            : `<ul class="pb-tf" data-hold>${[["true", "True", "Đúng"], ["false", "False", "Sai"]].map(([v, en, vv]) => `<li class="pb-tfb is-${v}${miss.has(v) ? " is-miss" : ""}"${miss.has(v) ? "" : t(v, en)}>${en} <span lang="vi">${vv}</span></li>`).join("")}</ul>
              <p class="pv-tapnote">${miss.size ? TRY[0] : "Read the clues again. True or false?"} <span lang="vi">${miss.size ? TRY[1] : "Đọc lại gợi ý. Đúng hay sai?"}</span></p>`}</div>
      </article>`;
    }, (f) => { const [line, yes, at] = PROOF[Math.floor(f / 2)]; return f % 2 ? `${yes ? "True" : "False"}. ${R.parts[at].en}` : `${line} True or false?`; });
  }

  /* ---------- Lesson 6: the listening (hear it first, then tap the place), then the writing ---------- */
  function hearit(P, ch) {
    const F = ch.L && ch.L.listen;
    if (!F) return;
    const say = P.tap((i) => K.say(F.items[Number(i)].line, { rate: 0.8 }));
    F.items.forEach((it, i) => {
      const M = P.misses(), t = P.tap((p) => { if (p === it.place) { M.clear(0); next(); } else M.add(0, p); });
      P.add(ch, "check", `Listen ${i + 1}`, 2, (ctx) => {
        const open = ctx.f === 1, miss = M.of(0);
        return `<article class="pv-slide pv-hearit">
          ${P.pic(it.image)}
          <div class="pv-text">
            <p class="pb-title">Listen <span class="pb-n">${i + 1} / ${F.items.length}</span> <span lang="vi">Nghe</span></p>
            ${open ? `<p class="pb-said">${P.esc(P.nice(it.line))}</p>${P.vi(it.lineVi)}`
              : `<p class="pv-ask">Where’s the ${P.esc(it.toy)}?</p>${P.vi("Nó ở đâu? Nghe rồi chạm vào chỗ đúng.")}
                <button type="button" class="pb-hear"${say(String(i), "Play the line")}>${EAR}<span>Hear it <span lang="vi">Nghe</span></span></button>`}
            <ul class="pb-places" data-hold>${F.places.map(([p, im]) => {
              const cls = open ? (p === it.place ? " is-right" : " is-out") : miss.has(p) ? " is-miss" : "";
              return `<li class="pb-place${cls}"${open || miss.has(p) ? "" : t(p, p)}><img src="${P.esc(img(im))}" alt=""><b>${P.esc(p)}</b></li>`;
            }).join("")}</ul>
            ${!open && miss.size ? `<p class="pv-tapnote">Listen again! <span lang="vi">Nghe lại nhé!</span></p>` : ""}</div>
        </article>`;
      }, () => it.line);
    });
  }
  function capitals(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const Cp = W.capitals;
    Cp.lines.forEach(([en, v], li) => {
      const done = new Set(), miss = new Set();
      const words = en.split(" ");
      const names = words.map((w, i) => (Cp.names.includes(w.replace(/[^a-z]/gi, "").toLowerCase()) ? i : -1)).filter((i) => i >= 0);
      const t = P.tap((i) => { const n = Number(i); if (names.includes(n)) done.add(n); else miss.add(n); if (names.every((x) => done.has(x))) next(); else P.redraw(); });
      const fixed = words.map((w, i) => (names.includes(i) ? w[0].toUpperCase() + w.slice(1) : w)).join(" ");
      P.add(ch, "check", `Capital letters ${li + 1}`, 2, (ctx) => {
        const open = ctx.f === 1;
        return `<article class="pv-slide pv-caps">
          ${P.pic(img("write"))}
          <div class="pv-text">
            <p class="pb-title">Capital letters <span class="pb-n">${li + 1} / ${Cp.lines.length}</span> <span lang="vi">Viết hoa</span></p>
            ${open ? `<p class="pb-read">${P.esc(fixed).replace(/\b([A-Z])/g, '<span class="pb-first">$1</span>')}</p>${P.vi(v)}`
              : `<p class="pv-tapnote">Which word is a name? Tap it! <span lang="vi">Từ nào là tên? Chạm vào nhé!</span></p>
                <p class="pb-words" data-hold>${words.map((w, i) => `<span class="pb-cw${done.has(i) ? " is-on" : ""}${miss.has(i) ? " is-miss" : ""}"${done.has(i) || miss.has(i) ? "" : t(String(i), w)}>${P.esc(done.has(i) ? w[0].toUpperCase() + w.slice(1) : w)}</span>`).join(" ")}</p>
                ${miss.size ? `<p class="pv-tapnote">That’s not a name. <span lang="vi">Đó không phải là tên.</span></p>` : ""}`}</div>
        </article>`;
      }, (f) => (f ? fixed : "Which word is a name?"));
    });
  }
  function mysentence(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const F = W.frame, st = [0, 0, 0];
    const t = P.tap((arg) => { const [k, i] = arg.split(":").map(Number); st[k] = i; P.redraw(); });
    const sent = () => `The ${F.things[st[0]][0]} is ${F.preps[st[1]][0]} the ${F.places[st[2]][0]}.`;
    P.add(ch, "check", "My sentence", 2, (ctx) => {
      const [th, pr, pl] = [F.things[st[0]], F.preps[st[1]], F.places[st[2]]];
      const row = (k, list) => `<ul class="pb-pick" data-hold>${list.map((x, i) => `<li class="${st[k] === i ? "is-on" : ""}"${t(`${k}:${i}`, x[0])}>${P.esc(x[0])}</li>`).join("")}</ul>`;
      return `<article class="pv-slide pv-mysent">
        ${P.pic(img(pl[2]))}
        <div class="pv-text">
          <p class="pb-title">${P.esc(W.title)}: my sentence <span lang="vi">${P.esc(W.titleVi)}: câu của em</span></p>
          ${row(0, F.things)}${row(1, F.preps)}${row(2, F.places)}
          ${P.chips(`[who:The ${th[0]}] [be:is] [key:${pr[0]}] [plain:the ${pl[0]}].`)}${P.vi(`${P.cap(th[1])} ở ${pl[0] === "tree" && pr[0] === "in" ? "trên" : pr[1]} ${pl[1].replace(/^cái /, "")}.`)}
          ${ctx.f ? `<p class="pb-copy">${P.esc(sent())}</p><p class="pv-tapnote">Write it in your notebook. <span lang="vi">Viết câu vào vở nhé.</span></p>`
            : `<p class="pv-tapnote">Choose the words. <span lang="vi">Chọn từ để làm câu của em.</span></p>`}</div>
      </article>`;
    }, () => sent());
  }

  window.PeaPresent.start({
    chapter: "Page", chapterVi: "Trang",
    big: "The big search", bigVi: "Cuộc tìm kiếm lớn",
    tints: ["grass", "rose", "sun", "sky", "clay", "moss"],
    bigTint: "ball",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What’s at the park?", "Ở công viên có gì?"],
      2: ["Where is it?", "Nó ở đâu?"],
      3: ["What’s this?", "Đây là gì?"],
      4: ["What’s the first sound?", "Âm đầu là gì?"],
      5: ["What toy is it?", "Đồ chơi gì đây?"],
      6: ["What toy is it?", "Đồ chơi gì đây?"],
    },
    /* each page opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: img("story-2"), title: "Oh no! Where’s Pip’s ball?", titleVi: "Ôi không! Bóng của Pip đâu rồi?", at: "50% 45%" },
      2: { image: img("hide"), title: "Shh! Billy hides the ball!", titleVi: "Suỵt! Billy giấu quả bóng!", at: "50% 45%" },
      3: { image: img("song"), title: "Sing and play at the park!", titleVi: "Hát và chơi ở công viên!", at: "50% 45%" },
      4: { image: img("chant"), title: "A queen on the sofa?!", titleVi: "Nữ hoàng ngồi trên ghế sofa à?!", at: "50% 50%" },
      5: { image: img("puzzle"), title: "Five toys are hiding. Find them!", titleVi: "Năm món đồ chơi đang trốn. Tìm nhé!", at: "50% 50%" },
      6: { image: img("listen"), title: "Where’s Billy’s car?", titleVi: "Ô tô của Billy đâu rồi?", at: "50% 45%" },
      big: { image: img("park"), title: "Lift the flaps! Find Pip’s ball!", titleVi: "Lật miếng vải! Tìm bóng của Pip!", at: "50% 50%" },
    },
    intro: {
      title: ["Today in the quiet book", "Hôm nay trong cuốn sách vải"],
      names: { sniff: ["Where’s the ball?", "Quả bóng ở đâu?"], firstsound: ["First sounds", "Âm đầu"], proof: ["True or false?", "Đúng hay sai?"] },
      book: { song: "song", chant: "chant", puzzle: "reading", hearit: "listen", capitals: "writing", mysentence: "writing" },
    },
    /* the can-do lines that the unit review ticks, one page at a time */
    goals: {
      1: [["I can name five things at the park.", "Em gọi tên được năm thứ ở công viên."],
        ["I can ask Where’s my ball?", "Em hỏi được Where’s my ball?"]],
      2: [["I can say in, on and under.", "Em nói được in, on và under."],
        ["I can say It’s under the hat.", "Em nói được It’s under the hat."]],
      3: [["I can name five park things from the song.", "Em gọi tên được năm thứ trong bài hát."],
        ["I can answer Yes, it is or No, it isn’t.", "Em trả lời được Yes, it is hoặc No, it isn’t."]],
      4: [["I can hear q, r, s, t and u.", "Em nghe được âm q, r, s, t và u."],
        ["I can say the chant.", "Em đọc được bài vè."]],
      5: [["I can read clues and find the toys.", "Em đọc gợi ý và tìm được đồ chơi."],
        ["I can say The kite is in the tree.", "Em nói được The kite is in the tree."]],
      6: [["I can listen and find a toy.", "Em nghe và tìm được đồ chơi."],
        ["I can write names with a capital letter.", "Em viết hoa được tên người."]],
    },
    review: {
      title: ["The quiet book: what we learned", "Cuốn sách vải: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Ball found! I can …", "Tìm thấy bóng rồi! Em làm được …"],
      done: ["Pip found his ball!", "Pip đã tìm thấy quả bóng!"],
      doneImage: img("found"),
    },
    teams: [["Puppies", "Đội Cún"], ["Kittens", "Đội Mèo"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:act", "story-b", "story-all", "structure", "grammar:quick", "odd", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:zoom", "structure", "grammar", "sniff", "order", "missing", "lesson-review"],
      3: ["cover", "intro", "peek", "song", "words:listen", "structure", "grammar:table", "find", "spin", "lesson-review"],
      4: ["cover", "intro", "firstsound", "words:spell", "chant", "structure", "grammar-steps:quick", "recall", "guess", "lesson-review"],
      5: ["cover", "intro", "words:reveal", "puzzle", "proof", "structure", "grammar", "teams", "lesson-review"],
      6: ["cover", "intro", "board", "hearit", "structure", "grammar:table", "sniff", "capitals", "mysentence", "chat", "flash", "lesson-review"],
      big: ["cover", "review-map", "review", "sniff", "mystery", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { word: "flip", gram: "stack" },
      3: { word: "flip", peek: "stack" },
      4: { word: "stack", gram: "flip" },
      5: { word: "flip", story: "stack" },
      6: { board: "stack", gram: "flip", check: "flip" },
    },
    kinds: {
      sniff(P, ch) { sniff(P, ch); },             /* the unit's own: Pip's ball is hidden; guess in, on or under, then It's … */
      song(P, ch) { song(P, ch); },               /* the book's song: title and page, words tapped when heard, sing and point */
      firstsound(P, ch) { firstsound(P, ch); },   /* hear a word, tap its first letter */
      chant(P, ch) { chant(P, ch); },             /* our chant, one line at a time, the first letters marked (not th: that is another sound) */
      puzzle(P, ch) { puzzle(P, ch); },           /* the reading: before you read, clue by clue, the whole text */
      proof(P, ch) { proof(P, ch); },             /* true or false about the reading, with the clue that proves it */
      hearit(P, ch) { hearit(P, ch); },           /* the listening: hear it first, then tap the place */
      capitals(P, ch) { capitals(P, ch); },       /* the writing: tap the names that need a capital letter */
      mysentence(P, ch) { mysentence(P, ch); },   /* the writing: choose the words, then write the sentence */
    },
    end: "Pip found his ball! Woof, woof! Great searching, everyone!", endVi: "Pip đã tìm thấy bóng! Gâu gâu! Cả lớp tìm giỏi lắm!",
    home: "The Runaway Ball",
  });
})();
