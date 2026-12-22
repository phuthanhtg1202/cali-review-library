/* Chippy’s Closet, Family and Friends 1 Unit 7: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one embroidery hoop, and each hoop is stitched its own way.
   1 Chippy’s closet      the story first (panel by panel, then whole), the clothes acted out, his or her?, the structure,
                          whole sentences, point to it, what’s missing
   2 His or her?          the structure first, the grammar built block by block, every word on one board, his or her?, ask and
                          answer, yes or no, mystery boxes
   3 Every day!           a spotlight peek, close-ups of the clothes, the song (tap the clothes you hear), the structure, the
                          grammar as a pattern table, match, a flash game
   4 A to Z on the line   our letter chant line by line, spell the clothes with letter gaps, the washing line (which sock comes
                          next?), the structure, the rule, the steps, remember the words, guess the word letter by letter
   5 Max’s new clothes    hear each word first, the reading (guess the color, one part at a time with one thing to find, the whole
                          text, yes or no with the words that prove it), the structure, the grammar, put it in order, two teams
   6 My favorite clothes  half the clothes out of the blur, listen and pick (before any question about it), the other half,
                          the structure, quick lines, the writing (notes to a long sentence, then short with ’s), odd one out, spin
   Family sampler         the sampler map (every hoop on one slide), one review slide per hoop, his or her? with every pair,
                          mystery boxes, mixed questions, then the can-do list ticks every hoop
   Every hoop opens on a full-screen picture with an exciting title and today's pattern (four picture quarters), ends with its
   own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const img = (n) => `assets/img/${n}.webp`;
  const nx = () => window.PeaPresent.show.next();
  const say = (t) => window.PeaKit.say(t, { rate: 0.8 });
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const X = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg>';
  const task = (P, missed, en, viText) => `<p class="cc-task">${P.esc(missed ? "Not this one. Try again!" : en)}</p>${P.vi(missed ? "Chưa đúng. Thử lại nhé!" : viText)}`;

  /* ---------- the unit's own slide: his or her? A piece of clothing and two faces; the class asks, the teacher taps whose ---------- */
  function whose(P, ch) {
    const B = (P.K.lessons.find((L) => L.builder) || {}).builder;
    if (!B) return;
    let list = B.pickers[0].options.map((o, j) => ({ item: o.label, image: img(o.label), owner: B.owner[j] }));
    list = P.shuffle(list).slice(0, ch.big ? 3 : 4);
    const O = B.owners, M = P.misses();
    const t = P.tap((j) => { const k = Math.floor(window.PeaPresent.show.pos.f / 2); if (Number(j) === list[k].owner) { M.clear(k); nx(); } else M.add(k, Number(j)); });
    P.add(ch, "check", "His or her?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], miss = M.of(k), o = O[r.owner];
      return `<article class="pv-slide pv-whose${open ? " is-open" : ""}">
        ${P.pic(r.image)}
        <div class="pv-text">
          <p class="pv-ask">Whose ${P.esc(r.item)}? <span class="cc-small">${k + 1} / ${list.length}</span></p>${P.vi(`${P.cap(r.item === "pants" ? "quần dài" : r.item === "socks" ? "đôi tất" : r.item === "shorts" ? "quần soóc" : "đôi giày")} này của ai?`)}
          ${open ? "" : P.chips(`[be:Are] [who:these] [key:his] [plain:${r.item}]?`)}
          <ul class="cc-faces" data-hold>${O.map((x, j) => `<li class="w-${j}${open ? (j === r.owner ? " is-right" : " is-dim") : miss.has(j) ? " is-miss" : ""}"${open || miss.has(j) ? "" : t(j, `${x.pr}: ${x.who}`)}>
            <img src="${P.esc(x.image)}" alt=""><b>${P.esc(x.pr)}</b><span>${P.esc(x.who)}</span></li>`).join("")}</ul>
          ${open ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.chips(`[who:They’re] [key:${o.pr}] [plain:${r.item}].`)}${P.vi(`Đó là ${r.item === "pants" ? "quần dài" : r.item === "socks" ? "đôi tất" : r.item === "shorts" ? "quần soóc" : "đôi giày"} ${o.pv}.`)}</div>`
            : task(P, miss.size, "Ask! Then tap: his or her?", "Hỏi đi! Rồi chạm: của cậu ấy hay của cô ấy?")}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? `They’re ${O[r.owner].pr} ${r.item}.` : `Whose ${r.item}? Are these his ${r.item}?`; });
  }

  /* ---------- Hoop 3: the song. The book has its words and music; the class taps each clothes picture when they hear it ---------- */
  const heardSong = new Set();
  function song(P, ch) {
    const S = ch.L && ch.L.song;
    if (!S) return;
    const W = Object.fromEntries((ch.L.words || []).map((w) => [w.word, w]));
    const t = P.tap((w) => { if (heardSong.has(w)) heardSong.delete(w); else heardSong.add(w); P.redraw(); });
    P.add(ch, "story", "Song", 2, (ctx) => `<article class="pv-slide pv-song">
        <div class="cc-head"><p class="pv-call">♪ ${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
          <p class="cc-task">${ctx.f ? "Sing it again. Point to the clothes!" : `Student Book page ${P.esc(S.page)}. Play the song. Tap the clothes you hear!`}</p>${P.vi(ctx.f ? "Hát lại lần nữa. Chỉ vào món đồ nhé!" : `Mở sách trang ${S.page}. Mở bài hát. Chạm vào món đồ em nghe thấy!`)}</div>
        <ul class="cc-songwords" data-hold>${S.listenFor.map((x) => { const w = W[x], on = heardSong.has(x);
          return `<li class="${on ? "is-on" : ""}"${t(x, x)}>${w ? `<img src="${P.esc(w.image)}" alt="">` : ""}<b>${P.esc(x)}</b>${on ? `<i class="cc-x">${X}</i>` : ""}</li>`; }).join("")}</ul>
      </article>`, (f) => (f ? "Sing it again. Point to the clothes!" : S.title));
  }

  /* ---------- Hoop 4: our letter chant, one line a step, the letters marked ---------- */
  function chant(P, ch) {
    const C = ch.L && ch.L.chant;
    if (!C) return;
    const h = P.tap((k) => say(C.lines[Number(k)][0]));
    P.add(ch, "story", "Letter chant", C.lines.length, (ctx) => `<article class="pv-slide pv-chant">
        ${P.pic(C.image)}
        <div class="pv-text"><p class="pv-call">${P.esc(P.nice(C.title))}</p>${P.vi(C.titleVi)}
          <ol class="cc-chant">${C.lines.map(([en, v], k) => k > ctx.f ? "" : `<li class="${k === ctx.f ? "is-now" : ""}${k === ctx.f && ctx.fresh ? " is-new" : ""}">
            <span class="cc-hear"${h(k, "Hear this line")}>${EAR}</span><span>${P.esc(P.nice(en)).replace(/\b([A-Z])\b/g, "<b>$1</b>")}</span>${k === ctx.f ? P.vi(v) : ""}</li>`).join("")}</ol>
          <p class="cc-small">${P.esc(C.note)}</p></div>
      </article>`, (f) => C.lines[f][0]);
  }

  /* ---------- Hoop 4: the washing line. Which sock comes next? Three lines: a to e, k to o, u to z ---------- */
  function abcline(P, ch) {
    const A = ch.L && ch.L.abc;
    if (!A) return;
    const rounds = [0, 2, 4].map((r) => A.rounds[r]).filter(Boolean);
    const steps = []; rounds.forEach((round, r) => { for (let k = 1; k < round.length; k++) steps.push({ r, k }); });
    const ALL = "abcdefghijklmnopqrstuvwxyz".split("");
    const opts = steps.map(({ r, k }) => { const right = rounds[r][k], i = ALL.indexOf(right);
      const near = [ALL[i + 2] || ALL[i - 3], ALL[i - 2] || ALL[i + 3]].filter((x) => x && x !== right);
      return P.shuffle([right, ...near.slice(0, 2)]); });
    const M = P.misses();
    const t = P.tap((x) => { const f = window.PeaPresent.show.pos.f, s = steps[f]; if (s && x === rounds[s.r][s.k]) { M.clear(f); nx(); } else M.add(f, x); });
    P.add(ch, "check", "The washing line", steps.length + 1, (ctx) => {
      const s = steps[ctx.f], done = !s, miss = M.of(ctx.f);
      const lineOf = (round, upto, gap) => `<ol class="cc-line">${round.map((x, i) => `<li class="cc-sock s-${i % 6}${i < upto ? " is-on" : i === gap ? " is-gap" : " is-later"}">${i < upto ? `<b>${x}</b>` : ""}</li>`).join("")}</ol>`;
      return `<article class="pv-slide pv-abc${done ? " is-done" : ""}">
        <div class="cc-head"><p class="pv-call">${done ? "a to z! Say them all!" : `What comes after <b class="cc-letter">${rounds[s.r][s.k - 1]}</b>?`}</p>${P.vi(done ? "Từ a đến z! Đọc hết nào!" : `Sau chữ ${rounds[s.r][s.k - 1]} là chữ gì?`)}</div>
        <div class="cc-rope">${done ? rounds.map((round) => lineOf(round, round.length, -1)).join("") : lineOf(rounds[s.r], s.k, s.k)}</div>
        ${done ? "" : `<ul class="cc-pegs" data-hold>${opts[ctx.f].map((x, i) => `<li class="s-${(i + 3) % 6}${miss.has(x) ? " is-miss" : ""}"${miss.has(x) ? "" : t(x, x)}>${x}</li>`).join("")}</ul>${task(P, miss.size, "Tap the sock that comes next.", "Chạm vào chiếc tất đứng tiếp theo.")}`}
      </article>`;
    }, (f) => { const s = steps[f]; return s ? `${rounds[s.r].slice(0, s.k).join(". ")}. What comes next?` : rounds.map((r) => r.join(". ")).join(". "); });
  }

  /* ---------- Hoop 5: the reading. Guess the color, read one part at a time with one thing to find, the whole text, yes or no ---------- */
  let guess = "";
  function shop(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const { esc, nice } = P;
    const mark = (text, part) => { const s = nice(text), k = s.indexOf(nice(part)); return k < 0 ? esc(s) : `${esc(s.slice(0, k))}<mark>${esc(nice(part))}</mark>${esc(s.slice(k + nice(part).length))}`; };
    const g = P.tap((c) => { guess = guess === c ? "" : c; P.redraw(); });
    P.add(ch, "story", "Before you read", 1, () => `<article class="pv-slide pv-guess">
        ${P.pic(img("store"))}
        <div class="pv-text"><p class="pv-ask">${esc(nice(R.topic))}</p>${P.vi(R.topicVi)}
          <p class="cc-task">Guess! Tap a color.</p>${P.vi("Đoán xem! Chạm vào một màu.")}
          <ul class="cc-swatches" data-hold>${R.colors.map(([en, v, hex]) => `<li class="${guess === en ? "is-guess" : ""}"${g(en, en)}><i style="background:${hex}"></i><b>${esc(en)}</b><span lang="vi">${esc(v)}</span></li>`).join("")}</ul></div>
      </article>`, () => R.topic);
    const h = P.tap((k) => say(R.paras[Number(k)].en));
    R.paras.forEach((p, k) => {
      P.add(ch, "story", `Read ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
          ${P.pic(p.image)}
          <div class="pv-text"><p class="cc-small">Read ${k + 1} / ${R.paras.length}</p>
            <p class="pv-ask">${esc(nice(p.find[0]))}</p>${P.vi(p.find[1])}
            <p class="cc-para">${ctx.f ? mark(p.en, p.find[2]) : esc(nice(p.en))}</p>
            ${ctx.f ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.vi(p.vi)}</div>` : ""}
            <span class="cc-hearbtn"${h(k, "Hear it")}>${EAR}<span>Hear it <span lang="vi">Nghe</span></span></span></div>
        </article>`, (f) => (f ? p.find[2] : p.en));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-wholetext">
        <div class="cc-head"><p class="pv-call">${esc(nice(R.title))}</p>${P.vi(R.titleVi)}</div>
        <ol class="cc-paras">${R.paras.map((p) => `<li><img src="${esc(p.image)}" alt=""><p>${esc(nice(p.en))}</p></li>`).join("")}</ol>
      </article>`, () => R.paras.map((p) => p.en).join(" "));
    const M = P.misses();
    const t = P.tap((a) => { const k = Math.floor(window.PeaPresent.show.pos.f / 2); if ((a === "yes") === R.check[k].yes) { M.clear(k); nx(); } else M.add(k, a); });
    P.add(ch, "check", "Yes or no?", R.check.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, c = R.check[k], miss = M.of(k), last = k === R.check.length - 1;
      return `<article class="pv-slide pv-readcheck${open ? (c.yes ? " is-yes" : " is-no") : ""}">
        ${P.pic(R.paras[Math.min(k, R.paras.length - 1)].image)}
        <div class="pv-text"><p class="cc-small">Yes or no? ${k + 1} / ${R.check.length}</p>
          <p class="pv-ask">${esc(nice(c.line))}</p>${P.vi(c.vi)}
          ${open ? `<p class="cc-proof${ctx.fresh ? " is-new" : ""}"><b>${c.yes ? "Yes ✓" : "No ✗"}</b> “${esc(nice(c.proof))}”</p>${last && guess ? `<p class="cc-task">You guessed ${esc(guess)}. ${guess === R.answer ? "Well done!" : `It’s ${esc(R.answer)}!`}</p>` : ""}`
            : `<ul class="cc-yesno" data-hold>${["yes", "no"].map((a) => `<li class="is-${a}${miss.has(a) ? " is-miss" : ""}"${miss.has(a) ? "" : t(a, a)}>${a === "yes" ? "Yes ✓" : "No ✗"}</li>`).join("")}</ul>${task(P, miss.size, "Yes or no? Find the words.", "Đúng hay sai? Tìm câu trong bài.")}`}</div>
      </article>`;
    }, (f) => { const c = R.check[Math.floor(f / 2)]; return f % 2 ? `${c.yes ? "Yes" : "No"}. ${c.proof}` : c.line; });
  }

  /* ---------- Hoop 6: listen and pick (before any question about it) ---------- */
  function radio(P, ch) {
    const F = ch.L && ch.L.listen;
    if (!F) return;
    const byImg = Object.fromEntries((ch.L.words || []).map((w) => [w.image.replace(/^.*\/|\.webp$/g, ""), w]));
    const opts = [...F.options.slice(2), ...F.options.slice(0, 2)].filter((o) => byImg[o]);
    const M = P.misses();
    const t = P.tap((o) => { const k = Math.floor(window.PeaPresent.show.pos.f / 2); if (o === F.items[k].answer) { M.clear(k); nx(); } else M.add(k, o); });
    const h = P.tap((k) => say(F.items[Number(k)].line));
    P.add(ch, "check", "Listen", F.items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = F.items[k], miss = M.of(k);
      return `<article class="pv-slide pv-radio">
        <div class="cc-head"><p class="cc-small">Listen ${k + 1} / ${F.items.length}</p>
          <p class="pv-call">${open ? `${P.esc(it.who)}: “${P.esc(P.nice(it.line))}”` : `Listen to ${P.esc(it.who)}. Which clothes?`}</p>${P.vi(open ? it.lineVi : `Nghe ${it.who} nói. Món đồ nào?`)}
          ${open ? "" : `<span class="cc-hearbtn"${h(k, "Hear it")}>${EAR}<span>Hear it <span lang="vi">Nghe</span></span></span>`}</div>
        <ul class="cc-clothes" data-hold>${opts.map((o) => { const w = byImg[o], right = o === it.answer;
          return `<li class="${open ? (right ? "is-right" : "is-dim") : miss.has(o) ? "is-miss" : ""}"${open || miss.has(o) ? "" : t(o, w.word)}><img src="${P.esc(w.image)}" alt=""><b>${P.esc(P.nice(w.word))}</b></li>`; }).join("")}</ul>
        ${open ? "" : task(P, miss.size, "Tap the clothes you hear.", "Chạm vào món đồ em nghe thấy.")}
      </article>`;
    }, (f) => F.items[Math.floor(f / 2)].line);
  }

  /* ---------- Hoop 6: writing. Pick the clothes and a color; the long sentence, then the short one with ’s ---------- */
  const pick = { c: 0, k: 0 };
  function write(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const pc = P.tap((i) => { pick.c = Number(i); P.redraw(); }), pk = P.tap((i) => { pick.k = Number(i); P.redraw(); });
    const PIC = { coat: "coat", "T-shirt": "t-shirt", hat: "hat", sweater: "sweater", tracksuit: "tracksuit" };
    P.add(ch, "check", "Writing: my favorite clothes", 3, (ctx) => {
      const [cl, clv] = W.clothes[pick.c], [co, cov, hex] = W.colors[pick.k];
      return `<article class="pv-slide pv-write">
        ${P.pic(img(PIC[cl] || "my-clothes"))}
        <div class="pv-text"><p class="pv-call">${P.esc(P.nice(W.title))}</p>${P.vi(W.titleVi)}
          <ul class="cc-chipset" data-hold>${W.clothes.map(([en], i) => `<li class="${pick.c === i ? "is-on" : ""}"${pc(i, en)}>${P.esc(P.nice(en))}</li>`).join("")}</ul>
          <ul class="cc-chipset is-colors" data-hold>${W.colors.map(([en, , hx], i) => `<li class="${pick.k === i ? "is-on" : ""}"${pk(i, en)}><i style="background:${hx}"></i>${P.esc(en)}</li>`).join("")}</ul>
          ${ctx.f >= 1 ? `<div class="cc-out${ctx.f === 1 && ctx.fresh ? " is-new" : ""}">${P.chips(`[who:My] [plain:${cl}] [be:is] [key:${co}].`)}${P.vi(`${P.cap(clv)} của mình màu ${cov}.`)}</div>` : `<p class="cc-task">Pick your favorite clothes and a color.</p>${P.vi("Chọn món đồ em thích và một màu.")}`}
          ${ctx.f >= 2 ? `<div class="cc-out is-short${ctx.fresh ? " is-new" : ""}"><span class="cc-swatch" style="background:${hex}"></span>${P.chips(`[who:My] [plain:${cl}|be:’s] [key:${co}].`)}<p class="cc-task">is → ’s. Now write it in your notebook!</p>${P.vi("is → ’s. Giờ viết vào vở nhé!")}</div>` : ""}</div>
      </article>`;
    }, (f) => { const [cl] = W.clothes[pick.c], [co] = W.colors[pick.k]; return f === 2 ? `My ${cl}’s ${co}.` : f === 1 ? `My ${cl} is ${co}.` : "Pick your favorite clothes and a color."; });
  }

  window.PeaPresent.start({
    chapter: "Hoop", chapterVi: "Khung thêu",
    big: "Family sampler", bigVi: "Tranh thêu gia đình",
    tints: ["teal", "plum", "gold", "lilac", "rust", "moss"],
    bigTint: "walnut",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["Whose is it?", "Đây là của ai?"],
      3: ["What can you wear?", "Em mặc gì?"],
      4: ["Spell it!", "Đánh vần nào!"],
      5: ["What’s happening?", "Chuyện gì đang xảy ra?"],
      6: ["What color is it?", "Nó màu gì?"],
    },
    /* each hoop opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: img("story-1"), title: "Who’s in the closet?!", titleVi: "Ai ở trong tủ quần áo thế?!", at: "50% 40%" },
      2: { image: img("no-they-arent"), title: "His socks? No way!", titleVi: "Tất của cậu ấy ư? Không phải đâu!", at: "50% 40%" },
      3: { image: img("song"), title: "Coat on, hat on, sing along!", titleVi: "Mặc áo, đội mũ, cùng hát nào!", at: "50% 45%" },
      4: { image: img("abc-line"), title: "Twenty-six socks on the line!", titleVi: "Hai mươi sáu chiếc tất trên dây phơi!", at: "50% 45%" },
      5: { image: img("too-big"), title: "Oh no! It’s too big!", titleVi: "Ôi không! Rộng quá!", at: "50% 40%" },
      6: { image: img("my-clothes"), title: "What color’s your coat?", titleVi: "Áo khoác của em màu gì?", at: "50% 45%" },
      big: { image: img("sampler"), title: "Stitch the family sampler!", titleVi: "Cùng thêu bức tranh gia đình!", at: "50% 50%" },
    },
    intro: { title: ["Today’s pattern", "Hôm nay mình học gì"],
      names: { whose: ["His or her?", "Của cậu ấy hay cô ấy?"], abcline: ["The washing line", "Dây phơi chữ cái"] },
      book: { song: "song", chant: "chant", shop: "reading", radio: "listen", write: "writing" } },
    /* the can-do lines that the unit review ticks, one hoop at a time */
    goals: {
      1: [["I can name five clothes.", "Em gọi tên được năm món quần áo."],
        ["I can ask Are these Tim’s pants?", "Em hỏi được Are these Tim’s pants?"]],
      2: [["I can say his pants and her socks.", "Em nói được his pants và her socks."],
        ["I can answer Yes, they are. / No, they aren’t.", "Em trả lời được Yes, they are. / No, they aren’t."]],
      3: [["I can name shoes, a coat, a hat, a sweater and a tracksuit.", "Em gọi tên được giày, áo khoác, mũ, áo len và bộ đồ thể thao."],
        ["I can ask Is this …? and Are these …?", "Em hỏi được Is this …? và Are these …?"]],
      4: [["I can say the letters from a to z.", "Em đọc được các chữ cái từ a đến z."],
        ["I can spell hat and coat.", "Em đánh vần được hat và coat."]],
      5: [["I can read about Max and his mom.", "Em đọc được bài về Max và mẹ cậu ấy."],
        ["I can say Blue is my favorite color.", "Em nói được Blue is my favorite color."]],
      6: [["I can ask What color’s your coat?", "Em hỏi được What color’s your coat?"],
        ["I can write My coat’s red.", "Em viết được My coat’s red."]],
    },
    review: {
      title: ["Family sampler: what we learned", "Tranh thêu gia đình: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["The sampler is finished: I can …", "Tranh thêu đã xong: em làm được …"],
      done: ["All sorted! Well done!", "Xếp xong hết rồi! Giỏi lắm!"],
      doneImage: img("sampler"),
    },
    teams: [["Socks", "Đội Tất"], ["Hats", "Đội Mũ"]],
    flow: {
      1: ["cover", "intro", "story", "story-all", "words:act", "whose", "structure", "grammar:quick", "find", "missing", "lesson-review"],
      2: ["cover", "intro", "structure", "grammar", "board", "whose", "chat", "yesno", "mystery", "lesson-review"],
      3: ["cover", "intro", "peek", "words:zoom", "song", "structure", "grammar:table", "match", "flash", "lesson-review"],
      4: ["cover", "intro", "chant", "words:spell", "abcline", "structure", "grammar-intro", "grammar-steps", "recall", "guess", "lesson-review"],
      5: ["cover", "intro", "words:listen", "shop", "structure", "grammar", "order", "teams", "lesson-review"],
      6: ["cover", "intro", "words-a:reveal", "radio", "words-b", "structure", "grammar:quick", "write", "odd", "spin", "lesson-review"],
      big: ["cover", "review-map", "review", "whose", "mystery", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { word: "flip", gram: "stack" },
      3: { word: "flip", pattern: "flip" },
      4: { word: "stack", quiz: "flip" },
      5: { word: "flip", gram: "flip" },
      6: { word: "stack", quiz: "stack" },
    },
    kinds: {
      whose(P, ch) { whose(P, ch); },   /* the unit's own: a piece of clothing and two faces, his or her? */
      song, chant, abcline, shop, radio, write,
    },
    end: "The closet is sorted and the sampler is finished. Bye-bye from Chippy!", endVi: "Tủ đã xếp gọn, tranh thêu đã xong. Chippy chào tạm biệt!",
    home: "Chippy’s Closet",
  });
})();
