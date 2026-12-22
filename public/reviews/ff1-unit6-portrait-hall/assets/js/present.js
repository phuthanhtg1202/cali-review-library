/* Portrait Hall, Family and Friends 1 Unit 6: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one gallery of the Portrait Hall, and each gallery is walked its own way.
   1 Billy’s teddy bear!  the whole family wall on one slide, close-ups of each portrait, the story, the whole story, the structure,
                          whole sentences, point to it, which portrait is missing?
   2 Grandpa’s hat        Whose is it? first (a lost thing and the owners’ portraits), the things out of the blur, the structure,
                          the grammar block by block, put it in order, covered frames (mystery boxes)
   3 In my family         hear aunt, uncle, cousin first, the song (tap the words you hear) and our family chant line by line,
                          the structure, the grammar as a pattern table, odd one out, spin the wheel
   4 Van, window, box     spell the words with gaps, our V–Z chant line by line, at the start or at the end?, the structure,
                          the rule and its steps, match, guess the word
   5 Beth’s family day    spotlight peek, each word plainly, the reading (guess, part by part, the whole text, check the guesses),
                          the structure, whole sentences, yes or no, a flash game
   6 Who’s this?          half the words out of the blur, half in close-up, Rosy’s photo album (hear it, pick the person),
                          the structure, the grammar as a pattern table, ask and answer, ? or . and my family’s things, two teams
   Toy trolley            the hall map (every gallery on one slide), one review slide per gallery, Whose is it? with every lost
                          thing, covered frames, mixed questions, then the can-do list ticks every gallery
   Every gallery opens on a full-screen picture with an exciting title and today’s gallery guide (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const show = () => window.PeaPresent.show;
  const say = (text) => window.PeaKit.say(text, { rate: 0.8 });
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>';
  const task = (P, missed, en, viText) => `<p class="ph-task">${P.esc(missed ? "Not this one. Try again!" : en)}</p>${P.vi(missed ? "Chưa đúng. Thử lại nhé!" : viText)}`;
  const marked = (P, text, part) => { const t = P.nice(text), k = part ? t.toLowerCase().indexOf(P.nice(part).toLowerCase()) : -1;
    return k < 0 ? P.esc(t) : `${P.esc(t.slice(0, k))}<mark>${P.esc(t.slice(k, k + P.nice(part).length))}</mark>${P.esc(t.slice(k + P.nice(part).length))}`; };

  /* ---------- the unit's own slide: Whose is it? A lost thing and the owners' portraits; the class names the owner ---------- */
  function whose(P, ch) {
    const all = P.K.data.owners || [];
    const mine = ch.big ? P.shuffle(all).slice(0, 6) : all.filter((o) => (P.wordsOf(ch) || []).some((w) => w.word === o.thing));
    const list = mine.length >= 2 ? mine : all.slice(0, 4);
    if (!list.length) return;
    /* four portraits per round: the owner and three others, in a fixed shuffle */
    const faces = [...new Map(all.map((o) => [o.who, o.face])).entries()];
    const rounds = list.map((o) => P.shuffle([[o.who, o.face], ...P.shuffle(faces.filter(([w]) => w !== o.who)).slice(0, 3)]));
    const M = P.misses(), t = P.tap((who) => { const k = Math.floor(show().pos.f / 2); if (who === list[k].who) { M.clear(k); show().next(); } else M.add(k, who); });
    P.add(ch, "check", "Whose is it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, o = list[k], miss = M.of(k);
      return `<article class="pv-slide pv-whose${open ? " is-open" : ""}">
        ${P.pic(o.image)}
        <div class="pv-text">
          <p class="ph-thing">${P.esc(P.nice(o.thing))}</p>
          ${open ? `<p class="ph-whose${ctx.fresh ? " is-new" : ""}">It’s ${P.esc(P.nice(o.whose))} ${P.esc(P.nice(o.thing))}!</p>${P.vi(`Đó là ${o.vi} ${o.whoseVi}!`)}`
            : `<p class="pv-ask">Whose is it?</p>${P.vi("Đồ này của ai?")}`}
          <ul class="ph-faces" data-hold>${rounds[k].map(([who, face]) => { const right = who === o.who;
            return `<li class="${open ? (right ? "is-right" : "is-dim") : miss.has(who) ? "is-miss" : ""}"${open || miss.has(who) ? "" : t(who, who)}><span class="ph-oval"><img src="${P.esc(face)}" alt=""></span><b>${P.esc(who)}</b></li>`; }).join("")}</ul>
          ${open ? "" : task(P, miss.size, "Look at the portraits. Who has it? Tap the owner.", "Nhìn các bức chân dung. Ai có món đồ này? Chạm vào chủ nhân.")}</div>
      </article>`;
    }, (f) => { const o = list[Math.floor(f / 2)]; return f % 2 ? `It’s ${P.K.plain(o.whose)} ${o.thing}!` : `${o.thing}. Whose is it?`; });
  }

  /* ---------- Gallery 3: the song (by its title; the words are in the book) and our own family chant ---------- */
  function familySong(P, ch) {
    const S = ch.L && ch.L.song;
    if (!S) return;
    const heard = new Set();
    const t = P.tap((w) => { if (heard.has(w)) heard.delete(w); else heard.add(w); P.redraw(); });
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-song">
        ${P.pic(S.image)}
        <div class="pv-text">
          <p class="pv-big is-long">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi, "pv-vi pv-vi-big")}
          <p class="ph-task">Student Book page ${P.esc(S.page)}. Play the song. Tap each word when you hear it!</p>${P.vi(`Mở bài hát trong sách trang ${S.page}. Chạm vào từ khi em nghe thấy!`)}
          <ul class="ph-chips" data-hold>${S.listenFor.map((w) => `<li class="${heard.has(w) ? "is-on" : ""}"${t(w, w)}>${heard.has(w) ? STAR : ""}${P.esc(w)}</li>`).join("")}</ul></div>
      </article>`, () => S.title);
    const H = S.chant;
    if (!H) return;
    const n = H.lines.length;
    P.add(ch, "story", "Our family chant", n + 1, (ctx) => {
      const k = Math.min(ctx.f, n - 1), all = ctx.f === n, ln = H.lines[k];
      return `<article class="pv-slide pv-fchant">
        ${P.pic(`assets/img/${all ? "family" : ln[2]}.webp`)}
        <div class="pv-text">
          <p class="ph-label">${P.esc(P.nice(H.title))} <span lang="vi">${P.esc(H.titleVi)}</span></p>
          <ol class="ph-lines">${H.lines.map(([en, v], j) => `<li class="${j === ctx.f ? "is-now" : j > ctx.f ? "is-later" : ""}">${P.esc(P.nice(en))}${j === ctx.f ? P.vi(v) : ""}</li>`).join("")}</ol>
          ${all ? `<p class="ph-task">Say it all! Girls, then boys.</p>${P.vi("Cả lớp cùng đọc! Các bạn nữ, rồi các bạn nam.")}` : ""}
          <p class="ph-note">${P.esc(H.source)}</p></div>
      </article>`;
    }, (f) => (f === n ? H.lines.map((l) => l[0]).join(" ") : H.lines[f][0]));
  }

  /* ---------- Gallery 4: our V–Z chant, a line at a time with its letters marked; then at the start or at the end? ---------- */
  function vzChant(P, ch) {
    const T = ch.L && ch.L.chant;
    if (!T) return;
    const n = T.lines.length, mark = (s) => P.esc(P.nice(s)).replace(/([vwxyz])/gi, "<mark>$1</mark>");
    P.add(ch, "story", "Chant", n + 1, (ctx) => `<article class="pv-slide pv-vzchant">
        ${P.pic(T.image)}
        <div class="pv-text">
          <p class="ph-label">${P.esc(P.nice(T.title))} <span lang="vi">${P.esc(T.titleVi)}</span></p>
          <ol class="ph-lines is-two">${T.lines.map(([en, v], j) => `<li class="${j === ctx.f - 1 ? "is-now" : j >= ctx.f ? "is-later" : ""}">${j < ctx.f ? mark(en) : P.esc(P.nice(en))}${j === ctx.f - 1 ? P.vi(v) : ""}</li>`).join("")}</ol>
          ${ctx.f === 0 ? `<p class="ph-task">Listen. Find v, w, x, y and z!</p>${P.vi("Nghe nhé. Tìm các chữ v, w, x, y và z!")}` : ctx.f === n ? `<p class="ph-task">Say it fast!</p>${P.vi("Đọc thật nhanh nào!")}` : ""}
          <p class="ph-note">${P.esc(T.note)}</p></div>
      </article>`, (f) => (f === 0 || f === n ? T.lines.map((l) => l[0]).join(" ") : T.lines[f - 1][0]));
  }
  function startEnd(P, ch) {
    const S = ch.L && ch.L.sort;
    if (!S) return;
    const list = S.items, LET = (w) => (/x$/.test(w) ? "x" : w[0]);
    const M = P.misses(), t = P.tap((b) => { const k = Math.floor(show().pos.f / 2); if (Number(b) === list[k][2]) { M.clear(k); show().next(); } else M.add(k, b); });
    P.add(ch, "check", "At the start or at the end?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [word, im, bin] = list[k], miss = M.of(k), l = LET(word);
      const shown = open ? P.esc(word).replace(new RegExp(l), `<mark>${l}</mark>`) : P.esc(word);
      return `<article class="pv-slide pv-startend">
        ${P.pic(`assets/img/${im}.webp`)}
        <div class="pv-text">
          <p class="pv-big">${shown}</p>
          <p class="pv-ask">Where is ${P.esc(l)}?</p>${P.vi(`Chữ ${l} nằm ở đâu?`)}
          <ul class="ph-two" data-hold>${S.bins.map(([b, bv], j) => `<li class="${open ? (j === bin ? "is-right" : "is-dim") : miss.has(String(j)) ? "is-miss" : ""}"${open || miss.has(String(j)) ? "" : t(j, b)}>${P.esc(b)} <span lang="vi">${P.esc(bv)}</span></li>`).join("")}</ul>
          ${open ? "" : task(P, miss.size, "Say the word. Then tap.", "Đọc từ. Rồi chạm để chọn.")}</div>
      </article>`;
    }, (f) => list[Math.floor(f / 2)][0]);
  }

  /* ---------- Gallery 5: the reading. Guess first; one part at a time with one thing to find; the whole text; check ---------- */
  function outing(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const guessed = new Set();
    const g = P.tap((k) => { if (guessed.has(k)) guessed.delete(k); else guessed.add(k); P.redraw(); });
    const idea = ([en, v, im], k, extra = "", attrs = "") => `<li class="${guessed.has(String(k)) ? "is-guess" : ""}${extra}"${attrs}><img src="${P.esc(im)}" alt="">${guessed.has(String(k)) ? `<i class="ph-star">${STAR}</i>` : ""}<p>${P.esc(en)} <span lang="vi">${P.esc(v)}</span></p></li>`;
    P.add(ch, "story", "Before you read", 1, () => `<article class="pv-slide pv-guesses">
        <div class="ph-head"><p class="pv-call">${P.esc(P.nice(R.topic))}</p>${P.vi(`${R.topicVi} Chạm vào những điều em đoán có trong truyện.`)}
          <p class="ph-task">Tap what you think Beth’s story says.</p></div>
        <ul class="ph-ideas" data-hold>${R.ideas.map((x, k) => idea(x, k, "", g(k, x[0]))).join("")}</ul>
      </article>`, () => R.topic);
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Read ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
          ${P.pic(p.image)}
          <div class="pv-text">
            <p class="pv-ask">${P.esc(P.nice(p.find))}</p>${P.vi(p.findVi)}
            <p class="ph-para">${ctx.f ? marked(P, p.en, p.key) : P.esc(P.nice(p.en))}</p>
            ${ctx.f ? P.at(ctx, 1, `<div class="ph-meaning">${P.vi(p.vi)}</div>`) : `<button type="button" class="ph-hear" data-ph-say="${P.esc(P.K.plain(p.en))}">${EAR}<span>Hear it <span lang="vi">Nghe</span></span></button>`}</div>
        </article>`, (f) => (f ? p.key : p.en));
    });
    P.add(ch, "story", "The whole story", 1, () => `<article class="pv-slide pv-readall">
        <p class="pv-call">${P.esc(P.nice(R.title))}</p>
        <ol class="ph-text">${R.parts.map((p) => `<li><img src="${P.esc(p.image)}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol>
      </article>`, () => R.parts.map((p) => p.en).join(" "));
    const order = R.ideas.map((_, k) => k), c = P.tap((k) => { if (P.bring(order, Number(k), show().pos.f)) show().next(); });
    P.add(ch, "check", "Check your guesses", R.ideas.length + 1, (ctx) => {
      const seen = order.slice(0, ctx.f), last = ctx.f ? R.ideas[order[ctx.f - 1]] : null;
      return `<article class="pv-slide pv-guesses is-check">
        <div class="ph-head"><p class="pv-call">${last ? (last[3] ? "Yes, it’s in the story!" : "No, it isn’t in the story.") : "Were you right?"}</p>
          ${last ? `<p class="ph-proof${ctx.fresh ? " is-new" : ""}">${last[3] ? `“${P.esc(P.nice(last[3]))}”` : `The story doesn’t say “${P.esc(last[0])}”.`}</p>` : P.vi("Em đoán đúng không? Chạm vào từng hình để kiểm tra.")}</div>
        <ul class="ph-ideas" data-hold>${R.ideas.map((x, k) => { const on = seen.includes(k);
          return idea(x, k, `${on ? (x[3] ? " is-yes" : " is-no") : ""}${last === x ? " is-last" : ""}`, on ? "" : c(k, x[0])).replace("</p></li>", `</p>${on ? `<i class="ph-mark">${x[3] ? P.ICON.check : P.ICON.cross}</i>` : ""}</li>`); }).join("")}</ul>
      </article>`;
    }, (f) => { const x = f ? R.ideas[order[f - 1]] : null; return x ? x[3] || `The story doesn’t say ${x[0]}.` : "Were you right?"; });
  }

  /* ---------- Gallery 6: the listening (Rosy's photo album: hear it, then pick the person) and the writing ---------- */
  function album(P, ch) {
    const F = ch.L && ch.L.listen;
    if (!F) return;
    const list = F.items, faces = list.map(([who, im]) => [who, im]), opts = [...faces.slice(2), ...faces.slice(0, 2)];
    const M = P.misses(), t = P.tap((who) => { const k = Math.floor(show().pos.f / 2); if (who === list[k][0]) { M.clear(k); show().next(); } else M.add(k, who); });
    P.add(ch, "check", "Listen: Rosy’s photo album", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [who, , thing, line] = list[k], miss = M.of(k);
      return `<article class="pv-slide pv-album">
        ${P.pic(open ? `assets/img/${thing}.webp` : F.image)}
        <div class="pv-text">
          <p class="pv-ask">Photo ${k + 1}: Who’s this?</p>${P.vi("Đây là ai?")}
          ${open ? "" : `<button type="button" class="ph-hear" data-ph-say="${P.esc(P.K.plain(line))}">${EAR}<span>Hear Rosy <span lang="vi">Nghe Rosy</span></span></button>`}
          <ul class="ph-faces is-five" data-hold>${opts.map(([f, im]) => `<li class="${open ? (f === who ? "is-right" : "is-dim") : miss.has(f) ? "is-miss" : ""}"${open || miss.has(f) ? "" : t(f, f)}><span class="ph-oval"><img src="assets/img/${P.esc(im)}.webp" alt=""></span><b>${P.esc(f)}</b></li>`).join("")}</ul>
          ${open ? `<p class="pv-bubble ph-said${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(line))}</p>` : task(P, miss.size, "Listen, then tap the person.", "Nghe rồi chạm vào đúng người.")}</div>
      </article>`;
    }, (f) => list[Math.floor(f / 2)][3]);
  }
  function marks(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const list = W.items;
    const M = P.misses(), t = P.tap((b) => { const k = Math.floor(show().pos.f / 2); if (Number(b) === list[k][2]) { M.clear(k); show().next(); } else M.add(k, b); });
    P.add(ch, "check", "? or .", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [text, im, bin] = list[k], miss = M.of(k);
      return `<article class="pv-slide pv-marks">
        ${P.pic(`assets/img/${im}.webp`)}
        <div class="pv-text">
          <p class="ph-sentence">${P.esc(P.nice(text))}<span class="ph-gap${open ? " is-on" : ""}">${open ? P.esc(W.bins[bin][0]) : ""}</span></p>
          <p class="pv-ask">A question or a sentence?</p>${P.vi("Câu hỏi hay câu kể?")}
          <ul class="ph-two is-marks" data-hold>${W.bins.map(([b, bv], j) => `<li class="${open ? (j === bin ? "is-right" : "is-dim") : miss.has(String(j)) ? "is-miss" : ""}"${open || miss.has(String(j)) ? "" : t(j, b)}><b>${P.esc(b)}</b><span lang="vi">${P.esc(bv)}</span></li>`).join("")}</ul>
          ${open ? "" : task(P, miss.size, "Tap ? or .", "Chạm vào dấu ? hoặc dấu .")}</div>
      </article>`;
    }, (f) => { const [text, , bin] = list[Math.floor(f / 2)]; return f % 2 ? `${text}${W.bins[bin][0]}` : text; });
    /* my family's things: tap a person and a thing; the sentence builds; then write it */
    const F = W.frame, st = { who: 1, what: 1 };
    const pick = P.tap((a) => { const [key, i] = a.split("|"); st[key] = Number(i); P.redraw(); });
    P.add(ch, "check", "My family’s things", 2, (ctx) => {
      const who = F.who[st.who], what = F.what[st.what], b = (v) => (ctx.f ? "<i>____</i>" : `<b>${P.esc(v)}</b>`);
      return `<article class="pv-slide pv-myfamily">
        ${P.pic(`assets/img/${what}.webp`)}
        <div class="pv-text">
          <p class="ph-label">${P.esc(F.title)} <span lang="vi">${P.esc(F.titleVi)}</span></p>
          <p class="ph-sentence is-frame">This is my ${b(who)}’s ${b(what)}.</p>
          ${ctx.f ? `<p class="ph-task">Now write about your family!</p>${P.vi("Bây giờ em viết về đồ của người trong nhà mình nhé!")}`
            : `<ul class="ph-row" data-hold>${F.who.map((x, i) => `<li class="${st.who === i ? "is-on" : ""}"${pick(`who|${i}`, x)}>${P.esc(x)}</li>`).join("")}</ul>
               <ul class="ph-row" data-hold>${F.what.map((x, i) => `<li class="${st.what === i ? "is-on" : ""}"${pick(`what|${i}`, x)}>${P.esc(x)}</li>`).join("")}</ul>`}</div>
      </article>`;
    }, (f) => (f ? "Now write about your family!" : `This is my ${F.who[st.who]}’s ${F.what[st.what]}.`));
  }

  /* the Hear buttons on the book's parts */
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-ph-say]"); if (b) say(b.dataset.phSay); });

  window.PeaPresent.start({
    chapter: "Gallery", chapterVi: "Phòng tranh",
    big: "Toy trolley", bigVi: "Xe đẩy đồ thất lạc",
    tints: ["claret", "gilt", "sage", "slate", "blush", "plum"],
    bigTint: "walnut",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["Who’s this?", "Đây là ai?"],
      2: ["What’s this?", "Đây là gì?"],
      3: ["Who’s this?", "Đây là ai?"],
      4: ["What’s this? v, w, x, y or z?", "Đây là gì? v, w, x, y hay z?"],
      5: ["What can you see at the park?", "Em thấy gì ở công viên?"],
      6: ["What’s this?", "Đây là gì?"],
    },
    /* each gallery opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-3.webp", title: "Oh no! Where’s Billy’s teddy bear?", titleVi: "Ôi không! Gấu bông của Billy đâu rồi?", at: "50% 40%" },
      2: { image: "assets/img/lost-things.webp", title: "So many lost things! Who owns them?", titleVi: "Bao nhiêu đồ bị bỏ quên! Của ai đây?", at: "50% 55%" },
      3: { image: "assets/img/song.webp", title: "Meet Aunt Jenny, Uncle Joe and Ella!", titleVi: "Gặp dì Jenny, chú Joe và Ella nào!", at: "50% 40%" },
      4: { image: "assets/img/chant.webp", title: "A fox in a box? Really?", titleVi: "Một chú cáo trong hộp? Thật sao?", at: "45% 50%" },
      5: { image: "assets/img/beth-3.webp", title: "Whoosh! Grandpa’s hat is in the tree!", titleVi: "Vù! Mũ của ông bay lên cây rồi!", at: "50% 35%" },
      6: { image: "assets/img/album.webp", title: "Who’s in Rosy’s photo album?", titleVi: "Trong album ảnh của Rosy có ai?", at: "50% 45%" },
      big: { image: "assets/img/lost-toys.webp", title: "Help! Take every toy home!", titleVi: "Giúp với! Mang mọi món đồ về với chủ!", at: "50% 55%" },
    },
    intro: { title: ["Today’s gallery guide", "Hôm nay mình học gì"],
      names: { whose: ["Whose is it?", "Đồ này của ai?"], startend: ["Start or end?", "Đầu hay cuối?"] },
      book: { familysong: "song", vzchant: "chant", outing: "reading", album: "listen", marks: "writing" } },
    /* the can-do lines that the unit review ticks, one gallery at a time */
    goals: {
      1: [["I can name my family: mom, dad, sister, brother, grandma, grandpa.", "Em gọi tên được người trong gia đình."],
        ["I can say This is my mom. and Where’s my teddy bear?", "Em nói được This is my mom. và Where’s my teddy bear?"]],
      2: [["I can say whose it is: It’s Grandpa’s hat.", "Em nói được đồ của ai: It’s Grandpa’s hat."],
        ["I can name six things: teddy bear, hat, bag, book, doll, ball.", "Em gọi tên được sáu đồ vật."]],
      3: [["I can say aunt, uncle and cousin.", "Em nói được aunt, uncle và cousin."],
        ["I can say He’s my uncle. She’s my aunt.", "Em nói được He’s my uncle. She’s my aunt."]],
      4: [["I can say van, window, box, yo-yo, zebra.", "Em đọc được van, window, box, yo-yo, zebra."],
        ["I can hear x at the end of box.", "Em nghe được âm x ở cuối từ box."]],
      5: [["I can read Beth’s family day.", "Em đọc được truyện Ngày vui của gia đình Beth."],
        ["I can ask Where’s Grandpa’s hat?", "Em hỏi được Where’s Grandpa’s hat?"]],
      6: [["I can ask Who’s this? and answer This is my uncle.", "Em hỏi được Who’s this? và trả lời This is my uncle."],
        ["I can end a question with ? and a sentence with .", "Em kết thúc câu hỏi bằng dấu ? và câu kể bằng dấu ."]],
    },
    review: {
      title: ["The hall map: what we learned", "Sơ đồ phòng tranh: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Every toy is home: I can …", "Mọi món đồ đã về với chủ: em làm được …"],
      done: ["Billy has his teddy bear! Well done!", "Billy đã có lại gấu bông! Giỏi lắm!"],
      doneImage: "assets/img/story-4.webp",
    },
    teams: [["Gold frames", "Đội Khung Vàng"], ["Red ropes", "Đội Dây Đỏ"]],
    flow: {
      1: ["cover", "intro", "board", "words:zoom", "story", "story-all", "structure", "grammar:quick", "find", "missing", "lesson-review"],
      2: ["cover", "intro", "whose", "words:reveal", "structure", "grammar", "order", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:listen", "familysong", "structure", "grammar:table", "odd", "spin", "lesson-review"],
      4: ["cover", "intro", "words:spell", "vzchant", "startend", "structure", "grammar-intro", "grammar-steps", "match", "guess", "lesson-review"],
      5: ["cover", "intro", "peek", "words", "outing", "structure", "grammar:quick", "yesno", "flash", "lesson-review"],
      6: ["cover", "intro", "words-a:reveal", "words-b:zoom", "album", "structure", "grammar:table", "chat", "marks", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "whose", "mystery", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "stack" },
      2: { word: "stack", gram: "flip" },
      3: { word: "flip", pattern: "flip" },
      4: { word: "stack", quiz: "flip" },
      5: { word: "flip", gram: "stack" },
      6: { word: "stack", quiz: "stack" },
    },
    kinds: {
      whose(P, ch) { whose(P, ch); },             /* a lost thing and the owners’ portraits: whose is it? */
      familysong(P, ch) { familySong(P, ch); },   /* the book’s song by its title, then our family chant */
      vzchant(P, ch) { vzChant(P, ch); },         /* our V–Z chant, a line at a time */
      startend(P, ch) { startEnd(P, ch); },       /* is the letter at the start or at the end? */
      outing(P, ch) { outing(P, ch); },           /* the reading: guess, part by part, the whole text, check */
      album(P, ch) { album(P, ch); },             /* the listening: hear Rosy, pick the person */
      marks(P, ch) { marks(P, ch); },             /* the writing: ? or ., then my family’s things */
    },
    end: "Every toy is home. Thank you for visiting the Portrait Hall!", endVi: "Mọi món đồ đã về với chủ. Cảm ơn các em đã ghé thăm phòng tranh!",
    home: "Portrait Hall",
  });
})();
