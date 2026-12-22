/* Ticket to Yesterday, Family and Friends 3 Unit 11: presentation mode. The slideshow is ../_kit/present-kit.js; it builds
   the word, grammar and game slides from assets/js/unit.js, and the kinds below draw this unit's own slides.
   Each lesson opens on a full-screen picture and a departure board, and ends by stamping the ticket.
   1 On the move          what is under the dust cloth?, odd one out, the story, the structure, a pattern table, mystery boxes
   2 Yesterday            act the time words, the structure, block by block, lift the cloth (Was there …?),
                          put the sentence in order, two teams
   3 Lots, some, any      all the words on one board, the time lever on three places, the song line by line, the structure,
                          yes or no, a flash game
   4 ea, ee and y         spell the words, the structure, a pattern table, the chant, three platforms (sort the sounds),
                          guess the word, match
   5 First Thanksgiving   guess before reading, the journey part by part, who says it?, close-up words, the structure,
                          block by block, spin the wheel
   6 Then and now         listen to the words, which picture? (listening), the structure, the time lever again,
                          two postcards (the writing), what's missing
   The last hall          the six halls, the big ticket, a line from each lesson, two teams, mixed questions */
(() => {
  const K = window.PeaKit, U = K.data;
  const ui = (n) => `assets/img/ui/${n}.webp`;
  const ico = (n) => `<img class="pv-ico" src="${ui(n)}" alt="">`;
  const cloth = (open, lifting) => `<img class="pz-cloth${open ? " is-off" : ""}${open && lifting ? " is-lifting" : ""}" src="assets/img/cloth.webp" alt="" aria-hidden="true">`;
  const state = {};
  const stateOf = (id) => state[id] || (state[id] = { picked: new Set(), value: {} });
  const hearBtn = (text, label = "Hear it", viLabel = "Nghe") => `<button type="button" class="pz-hear" data-pz-hear="${K.esc(K.plain(text))}">${ico("listen")}<span>${label} <span lang="vi">${viLabel}</span></span></button>`;

  /* ---------- openings and endings ---------- */
  function bigcover(P, ch) {
    const { title: en, titleVi: vi, image } = P.o.covers[ch.id];
    P.add(ch, "cover", "Start", 1, () => `<article class="pv-slide pz-cover">
        <img class="pz-cover-pic" src="${image}" alt="">
        <div class="pz-cover-text"><p class="pz-cover-no">${ch.big ? "The last hall" : `Hall ${ch.id}`}</p>
          <h2>${P.esc(P.nice(en))}</h2>${P.vi(vi)}</div></article>`, () => en);
  }
  const PLANS = {
    1: [["Words", "Từ mới", "trolley"], ["Story", "Truyện", "story-2"], ["Grammar", "Ngữ pháp", "ferry"], ["Game: mystery boxes", "Hộp bí ẩn", "ui/box"]],
    2: [["Time words", "Từ chỉ thời gian", "yesterday"], ["Grammar", "Ngữ pháp", "last-week"], ["Lift the cloth", "Bỏ vải ra xem", "cloth"], ["Game: two teams", "Thi đội", "ui/star"]],
    3: [["Words", "Từ mới", "bike"], ["The time lever", "Cần thời gian", "then-street"], ["Song", "Bài hát", "horse"], ["Game: quick look", "Nhìn nhanh", "cart"]],
    4: [["Words", "Từ mới", "dream"], ["Grammar", "Ngữ pháp", "green"], ["Chant", "Đọc nhịp", "happy"], ["Game: guess the word", "Đoán từ", "city"]],
    5: [["Words", "Từ mới", "through"], ["Reading", "Bài đọc", "read-1"], ["Grammar", "Ngữ pháp", "between"], ["Game: the wheel", "Vòng quay", "feast"]],
    6: [["Words", "Từ mới", "house"], ["Listening", "Nghe", "frame-1"], ["Writing", "Viết", "writing"], ["Game: what’s missing?", "Hình nào mất?", "ui/ear"]],
  };
  function departures(P, ch) {
    const list = PLANS[ch.id];
    P.add(ch, "cover", "Today’s plan", list.length + 1, (ctx) => `<article class="pv-slide pz-departures">
        <h2>Departures <span lang="vi">Hôm nay mình đi đâu</span></h2>
        <ol>${list.map(([en, vi, img], k) => { const open = k < ctx.f; return `<li class="${open ? "is-open" : ""}${k === ctx.f - 1 && ctx.fresh ? " is-new" : ""}">
          <b class="pz-gate">${k + 1}</b><span class="pz-dest">${open ? `${P.esc(P.nice(en))}<span lang="vi">${P.esc(vi)}</span>` : "Waiting"}</span>
          <span class="pz-thumb">${open ? `<img src="assets/img/${img}.webp" alt="">` : ""}</span></li>`; }).join("")}</ol></article>`,
      (f) => (f ? list[f - 1][0] : "Departures"));
  }
  function stamp(P, ch) {
    const s = P.SUMMARY[ch.n];
    P.add(ch, "recap", "Stamp the ticket", ch.words.length + 2, (ctx) => {
      const lines = ctx.f > ch.words.length;
      return `<article class="pv-slide pz-stamp">
        <h2>Say it and stamp it! <span lang="vi">Nói đúng thì đóng dấu!</span></h2>
        <ol class="pz-grid n-${ch.words.length}">${ch.words.map((w, k) => `<li class="${k < ctx.f ? "is-on" : ""}${k === ctx.f - 1 ? " is-now" : ""}"><span class="pz-hole-pic"><img src="${w.image}" alt="">${k < ctx.f ? `<img class="pz-mark" src="${ui("punch")}" alt="stamped">` : ""}</span><b>${k < ctx.f ? P.esc(P.nice(w.word)) : "?"}</b></li>`).join("")}</ol>
        ${lines && s ? `<p class="pz-key${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(s.cue))} <em>${P.esc(P.nice(s.reply))}</em>${P.vi(s.keyVi)}</p>` : ""}</article>`;
    }, (f) => (f > ch.words.length ? (s ? `${s.cue} ${s.reply}` : "") : f ? ch.words[f - 1].word : "Say it and stamp it!"));
  }

  /* ---------- exhibits under dust cloths ---------- */
  function clothWords(P, ch) {
    ch.words.forEach((w, i) => P.add(ch, "words", w.word, 3, (ctx) => `<article class="pv-slide pz-window">
        <figure class="pz-frame"><img src="${w.image}" alt="">${cloth(ctx.f > 0, ctx.f === 1 && ctx.fresh)}</figure>
        <div class="pv-text"><p class="pv-counter">${i + 1} <span>/ ${ch.words.length}</span></p>
          ${ctx.f === 0 ? `<p class="pv-ask">What’s under the cloth?</p>${P.vi("Dưới tấm vải là gì?")}` : `<p class="pv-big">${P.esc(P.nice(w.word))}</p>`}
          ${ctx.f >= 2 ? `<div class="pv-more">${P.vi(w.vi, "pv-vi pv-vi-big")}<p class="pv-example">${P.esc(P.nice(w.model))}</p>${P.vi(w.modelVi)}</div>` : ""}</div></article>`,
      (f) => (f === 1 ? w.word : f === 2 ? w.model : "")));
  }

  /* ---------- the time lever ---------- */
  function timeLever(P, ch) {
    U.pairs.forEach((p, i) => P.add(ch, "story", `Then and now: ${p.title}`, 3, (ctx) => {
      const now = ctx.f === 2, list = now ? p.nowLines : p.lines;
      return `<article class="pv-slide pz-window pz-lever" data-pz="lever-${i}">
        <figure class="pz-frame pz-wipe${now ? " is-now" : ""}${now && ctx.fresh ? " is-wiping" : ""}"><img src="${p.now}" alt="${P.esc(p.title)} now"><img class="pz-then" src="${p.then}" alt="${P.esc(p.title)} then"></figure>
        <div class="pv-text">${P.kicker(`${p.title} ${i + 1} / ${U.pairs.length}`, p.titleVi)}
          <p class="pz-era${now ? " is-now" : ""}">${now ? "Now" : "Then"}</p>${P.vi(now ? "Bây giờ" : "Ngày xưa")}
          ${ctx.f === 0 ? `<p class="pv-ask">What was there?</p>${P.vi("Ngày xưa ở đó có gì?")}`
            : `<ul class="pz-lines">${list.map(([en, v]) => `<li>${P.esc(P.nice(en))}${P.vi(v)}</li>`).join("")}</ul>${hearBtn(list.map((l) => l[0]).join(" "))}`}</div></article>`;
    }, (f) => (f === 0 ? "What was there?" : (f === 2 ? p.nowLines : p.lines).map((l) => l[0]).join(" "))));
  }

  /* ---------- lift the cloth: was there …? ---------- */
  function liftCloth(P, ch) {
    const B = ch.L.builder, rows = [[0, 0], [1, 3], [2, 2], [3, 3], [1, 2], [0, 1]].map(([a, b]) => B.rows.find((r) => r.pick[0] === a && r.pick[1] === b));
    P.add(ch, "check", "Lift the cloth", rows.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rows[k], room = B.pickers[0].options[r.pick[0]].label;
      return `<article class="pv-slide pz-window" data-pz="lift-${k}">
        <figure class="pz-frame"><img src="${r.image}" alt="">${cloth(open, ctx.fresh)}</figure>
        <div class="pv-text">${P.kicker(`${room} ${k + 1} / ${rows.length}`, "Đoán rồi mới mở")}
          <p class="pv-ask">${P.esc(P.nice(K.plain(K.sentence(r.q))))}</p>${P.vi(r.qVi)}
          ${open ? `<p class="pv-verdict is-yes"><span>${ico("check")}</span>${P.esc(P.nice(K.plain(K.sentence(r.a))))}</p>${P.vi(r.aVi)}`
            : `<p class="pv-ask">Yes or no? Guess!</p>${P.vi("Có hay không? Đoán đi!")}`}</div></article>`;
    }, (f) => K.plain(K.sentence(rows[Math.floor(f / 2)][f % 2 ? "a" : "q"])));
  }

  /* ---------- the book’s parts ---------- */
  function song(P, ch) {
    const S = ch.L.song, bank = S.lines.map((l) => l.answer);
    P.add(ch, "story", "Song: listen for", 2, (ctx) => `<article class="pv-slide pz-song">
        <h2>${P.esc(S.title)} <span lang="vi">Trang ${P.esc(S.page)}</span></h2>
        <p class="pv-ask">${ctx.f ? "Ring a bell when you hear them!" : "Listen for these words."}</p>${P.vi(ctx.f ? "Giả tiếng chuông khi nghe thấy!" : "Nghe tìm các từ này.")}
        <ul class="pz-grid n-4">${S.listenFor.map((w) => { const l = S.lines.find((x) => x.answer === w); return `<li><button type="button" data-pz-tap="song-${w}" class="${stateOf("song-tap").picked.has(`song-${w}`) ? "is-on" : ""}"><img src="${l.image}" alt=""></button><b>${w}</b></li>`; }).join("")}</ul></article>`,
      () => S.listenFor.join(", "));
    S.lines.forEach((l, i) => {
      const opts = [l.answer, bank[(i + 1) % bank.length]];
      if (i % 2) opts.reverse();
      const full = l.line.replace("___", l.answer);
      P.add(ch, "story", `Song line ${i + 1}`, 2, (ctx) => `<article class="pv-slide pz-window" data-pz="line-${i}">
          <figure class="pz-frame"><img src="${l.image}" alt=""></figure>
          <div class="pv-text">${P.kicker(`Sing line ${i + 1} / ${S.lines.length}`, "Hát theo")}
            <p class="pv-ask">${ctx.f ? P.esc(P.nice(full)) : P.esc(P.nice(l.line)).replace("___", "_____")}</p>${P.vi(l.vi)}
            ${ctx.f ? hearBtn(full) : `<div class="pz-choices">${opts.map((o) => `<button type="button" data-pz-right="${o === l.answer ? 1 : 0}">${o}</button>`).join("")}</div>`}</div></article>`,
        (f) => (f ? full : ""));
    });
    P.add(ch, "story", "The whole song", 1, () => `<article class="pv-slide pz-text">
        <h2>Sing it all! <span lang="vi">Hát cả bài!</span></h2>
        <ol>${S.lines.map((l) => `<li>${P.esc(P.nice(l.line)).replace("___", `<mark>${l.answer}</mark>`)}</li>`).join("")}</ol>
        <p class="pz-source">${P.esc(S.source)}</p></article>`, () => S.lines.map((l) => l.line.replace("___", l.answer)).join(" "));
  }
  function chant(P, ch) {
    const T = ch.L.chant, mark = (t) => K.esc(t).replace(/(ee|ea|y\b)/gi, "<mark>$1</mark>");
    P.add(ch, "story", "Chant", T.lines.length + 1, (ctx) => `<article class="pv-slide pz-text">
        <h2>${P.esc(T.title)} <span lang="vi">Đọc nhịp, trang ${P.esc(T.page)}</span></h2>
        <ol>${T.lines.map(([en, vi], k) => `<li class="${k === ctx.f - 1 ? "is-now" : ""}">${k < ctx.f ? mark(en) : P.esc(en)}${k === ctx.f - 1 ? P.vi(vi) : ""}</li>`).join("")}</ol>
        <p class="pz-source">${P.esc(T.source)}</p></article>`, (f) => (f ? T.lines[f - 1][0] : T.lines.map((l) => l[0]).join(" ")));
  }
  function platforms(P, ch) {
    const list = [0, 3, 6, 4, 1, 7, 5, 8, 2].map((i) => ch.words[i]);
    const gapped = (word, key, fill) => (key === "y" ? word.replace(/y$/, fill) : word.replace(key, fill));
    P.add(ch, "check", "ea, ee or y?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k], key = ch.L.sounds.find((s) => s.words.includes(w.word)).key;
      return `<article class="pv-slide pz-window" data-pz="sound-${k}">
        <figure class="pz-frame"><img src="${w.image}" alt=""></figure>
        <div class="pv-text">${P.kicker(`Which platform? ${k + 1} / ${list.length}`, "Sân ga nào?")}
          <p class="pv-big">${open ? gapped(w.word, key, `<mark>${key}</mark>`) : gapped(w.word, key, "__")}</p>${P.vi(w.vi, "pv-vi pv-vi-big")}
          ${open ? hearBtn(w.word) : `<div class="pz-choices">${ch.L.sounds.map((s) => `<button type="button" data-pz-right="${s.key === key ? 1 : 0}">${s.key}</button>`).join("")}</div>`}</div></article>`;
    }, (f) => list[Math.floor(f / 2)].word);
  }
  function preread(P, ch) {
    const R = ch.L.reading;
    P.add(ch, "story", "Before reading", 2, (ctx) => `<article class="pv-slide pz-window" data-pz="pre">
        <figure class="pz-frame"><img src="${R.paras[0].image}" alt=""></figure>
        <div class="pv-text">${P.kicker("Before we read", "Trước khi đọc")}<p class="pv-ask">${P.esc(R.topic)}</p>${P.vi(R.topicVi)}
          <div class="pz-choices">${["The sailors did.", "People who lived there did."].map((o) => `<button type="button" data-pz-say="${o}" data-word="${o}" aria-pressed="${stateOf("pre").value.said === o}">${o}</button>`).join("")}</div>
          ${ctx.f ? `<p class="pv-ask">Read and find out!</p>${P.vi("Đọc rồi xem em đoán đúng không!")}` : ""}</div></article>`, () => R.topic);
  }
  function route(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => P.add(ch, "story", `Reading ${i + 1}`, 2, (ctx) => `<article class="pv-slide pz-window pz-read">
        <figure class="pz-frame"><img src="${p.image}" alt=""></figure>
        <div class="pv-text">${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
          <ol class="pz-dots" aria-hidden="true">${R.paras.map((_, k) => `<li class="${k <= i ? "is-on" : ""}"></li>`).join("")}</ol>
          <p class="pz-passage">${P.esc(P.nice(p.en))}</p>${hearBtn(p.en)}${ctx.f ? P.vi(p.vi, "pv-vi pv-vi-big") : ""}</div></article>`, () => p.en));
    P.add(ch, "story", "The whole story", 1, () => `<article class="pv-slide pz-whole">
        <h2>${P.esc(R.title)} <span lang="vi">${P.esc(R.titleVi)}</span></h2>
        <ol>${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol>
        <p class="pz-source">${P.esc(R.source)}</p></article>`, () => R.paras.map((p) => p.en).join(" "));
  }
  function whoSays(P, ch) {
    const R = ch.L.reading, list = R.who;
    P.add(ch, "story", "Who says it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[k];
      return `<article class="pv-slide pz-window" data-pz="who-${k}">
        <figure class="pz-frame"><img src="${R.paras[w.part - 1].image}" alt=""></figure>
        <div class="pv-text">${P.kicker(`Who says it? ${k + 1} / ${list.length}`, "Ai nói?")}
          <p class="pv-ask">“${P.esc(P.nice(w.line))}”</p>${P.vi(w.vi)}
          ${open ? `<p class="pv-verdict is-yes"><span>${ico("check")}</span>${P.esc(w.answer)}</p><p class="pz-passage">Proof: ${P.esc(P.nice(w.proof))}</p>`
            : `<div class="pz-choices">${R.choices.map((n) => `<button type="button" data-pz-right="${n === w.answer ? 1 : 0}">${P.esc(n)}</button>`).join("")}</div>`}</div></article>`;
    }, (f) => (f % 2 ? list[Math.floor(f / 2)].answer : list[Math.floor(f / 2)].line));
  }
  function frames(P, ch) {
    const list = ch.L.listening.frames, order = [3, 0, 5, 2, 4, 1];
    order.forEach((at, k) => P.add(ch, "check", `Which picture? ${k + 1}`, 2, (ctx) => {
      const f = list[at];
      return `<article class="pv-slide pz-frames" data-pz="frame-${k}">
        <h2>Listen. Which picture? <span lang="vi">Nghe. Bức tranh nào?</span> ${hearBtn(f.en, `Clue ${k + 1}`, `Câu ${k + 1}`)}</h2>
        <ol class="pz-grid n-6">${list.map((x, i) => `<li><button type="button" data-pz-right="${i === at ? 1 : 0}" class="${ctx.f && i === at ? "is-on" : ""}" aria-label="Picture ${i + 1}"><img src="${x.image}" alt=""></button><b>${i + 1}</b></li>`).join("")}</ol>
        ${ctx.f ? `<p class="pz-key">${P.esc(P.nice(f.en))}${P.vi(f.vi)}</p>` : ""}</article>`;
    }, () => list[at].en));
  }
  function postcards(P, ch) {
    const W = ch.L.writing;
    P.add(ch, "story", "Writing: then and now", 2, (ctx) => {
      const st = stateOf("card");
      const line = (s, i) => (st.value[i] ? s.frame.replace("___", st.value[i]) : s.frame);
      const post = (group, en, vi) => `<div class="pz-card"><h3>${en} <span lang="vi">${vi}</span></h3>${W.slots.map((s, i) => (s.group === group ? `<p data-line="${i}" data-frame="${P.esc(s.frame)}">${P.esc(P.nice(line(s, i)))}</p>` : "")).join("")}</div>`;
      return `<article class="pv-slide pz-writing" data-pz="card">
        <h2>${P.esc(W.title)} <span lang="vi">${P.esc(W.titleVi)}</span></h2>
        ${ctx.f === 0 ? `<div class="pz-pickers">${W.slots.map((s, i) => `<div class="pz-choices">${s.choices.map((c) => `<button type="button" data-pz-card="${i}" data-word="${c}" aria-pressed="${st.value[i] === c}">${c}</button>`).join("")}</div>`).join("")}</div>`
          : `<p class="pv-ask">Copy your two paragraphs!</p>${P.vi("Chép hai đoạn vào vở!")}`}
        <div class="pz-cards">${post("then", "1. Then", "Ngày xưa")}${post("now", "2. Now", "Bây giờ")}</div></article>`;
    }, () => "");
  }

  /* ---------- the last hall ---------- */
  function halls(P, ch) {
    const list = P.CHAPTERS.filter((c) => !c.big);
    P.add(ch, "recap", "Our six halls", list.length + 1, (ctx) => `<article class="pv-slide pz-halls">
        <h2>Our six halls <span lang="vi">Sáu phòng đã đi qua</span></h2>
        <ol class="pz-grid n-6">${list.map((c, k) => `<li class="${k === ctx.f - 1 ? "is-now" : ""}"><img src="${c.stop}" alt=""><b>${k + 1}. ${P.esc(P.nice(c.title))}</b></li>`).join("")}</ol></article>`,
      (f) => (f ? list[f - 1].title : "Our six halls"));
  }
  function punchCard(P, ch) {
    const items = K.data.collect.items;
    P.add(ch, "check", "The big ticket", items.length + 1, (ctx) => {
      const st = stateOf("punch");
      return `<article class="pv-slide pz-ticket" data-pz="punch">
        <h2>Pick a hole. What was there? <span lang="vi">Chọn một ô. Ở đó có gì?</span></h2>
        <ol class="pz-grid n-12">${items.map((w, k) => { const open = k < ctx.f || st.picked.has(String(k));
          return `<li><button type="button" class="pz-hole" data-pz-open="${k}" data-word="${P.esc(w.word)}" aria-label="Hole ${k + 1}"><img src="${w.image}" alt="">${cloth(open, k === ctx.f - 1 && ctx.fresh)}<em>${k + 1}</em></button><b>${open ? P.esc(P.nice(w.word)) : ""}</b></li>`; }).join("")}</ol></article>`;
    }, (f) => (f ? items[f - 1].word : ""));
  }

  /* ---------- taps on this unit’s own slides (buttons never move the show on) ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.pzHear != null) { K.say(b.dataset.pzHear, { rate: 0.78 }); return; }
    const art = b.closest("[data-pz]"); if (!art) return;
    const id = art.dataset.pz, st = stateOf(id);
    if (b.dataset.pzRight != null) { const ok = b.dataset.pzRight === "1"; b.classList.add(ok ? "is-on" : "is-off"); if (!ok) b.disabled = true; return; }
    if (b.dataset.pzSay != null) {
      st.value.said = b.dataset.word;
      art.querySelectorAll("[data-pz-say]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      return;
    }
    if (b.dataset.pzTap != null) { const t = stateOf("song-tap"); t.picked.add(b.dataset.pzTap); b.classList.add("is-on"); return; }
    if (b.dataset.pzOpen != null) {
      st.picked.add(b.dataset.pzOpen); b.querySelector(".pz-cloth").classList.add("is-off", "is-lifting");
      b.parentNode.querySelector("b").textContent = b.dataset.word; K.say(b.dataset.word, { rate: 0.78 }); return;
    }
    if (b.dataset.pzCard != null) {
      const i = b.dataset.pzCard, value = b.dataset.word, line = art.querySelector(`[data-line="${i}"]`);
      st.value[i] = value;
      b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (line) line.textContent = line.dataset.frame.replace("___", value);
    }
  });

  window.PeaPresent.start({
    chapter: "Hall", chapterVi: "Phòng",
    calm: true,
    covers: {
      1: { title: "All aboard!", titleVi: "Lên xe nào!", image: "assets/img/cover-1.webp" },
      2: { title: "Who was here yesterday?", titleVi: "Hôm qua ở đây có gì?", image: "assets/img/cover-2.webp" },
      3: { title: "Pull the time lever!", titleVi: "Kéo cần thời gian!", image: "assets/img/cover-3.webp" },
      4: { title: "A dream on a green train", titleVi: "Giấc mơ trên tàu xanh", image: "assets/img/cover-4.webp" },
      5: { title: "Across the big sea", titleVi: "Vượt biển lớn", image: "assets/img/cover-5.webp" },
      6: { title: "My town, long ago", titleVi: "Phố em ngày xưa", image: "assets/img/cover-6.webp" },
      big: { title: "One full ticket!", titleVi: "Một tấm vé kín dấu!", image: "assets/img/cover-big.webp" },
    },
    big: "The last hall", bigVi: "Phòng cuối",
    tints: ["ochre", "cobalt", "oxblood", "sage", "teal", "plum"],
    bigTint: "deep",
    asks: {
      1: ["What’s this?", "Đây là xe gì?"],
      2: ["When was it?", "Chuyện đó khi nào?"],
      3: ["What was there?", "Ở đó đã có gì?"],
      4: ["ea, ee or y?", "Chữ ea, ee hay y?"],
      5: ["Which word?", "Từ nào đây?"],
      6: ["What was there long ago?", "Ngày xưa có gì?"],
    },
    teams: [["Conductors", "Đội Soát vé"], ["Drivers", "Đội Lái tàu"]],
    icons: { cross: ui("cross"), check: ui("check"), star: ui("star"), ear: ui("ear"), hand: ui("hand"), box: ui("box"), arrow: ui("arrow"), down: ui("down") },
    flow: {
      1: ["bigcover", "departures", "cloth", "odd", "story", "structure", "grammar:table", "mystery", "stamp"],
      2: ["bigcover", "departures", "words:act", "structure", "grammar", "lift", "order", "teams", "stamp"],
      3: ["bigcover", "departures", "board", "lever", "song", "structure", "grammar:quick", "yesno", "flash", "stamp"],
      4: ["bigcover", "departures", "words:spell", "structure", "grammar:table", "chant", "platforms", "guess:pick", "match", "stamp"],
      5: ["bigcover", "departures", "words:zoom", "preread", "route", "whosays", "structure", "grammar", "spin", "stamp"],
      6: ["bigcover", "departures", "words:listen", "frames", "structure", "grammar:quick", "lever", "postcards", "missing", "stamp"],
      big: ["bigcover", "halls", "punchcard", "recap", "teams", "checks", "end"],
    },
    layouts: {
      1: { gram: "flip", quiz: "flip" },
      2: { word: "flip", gram: "stack" },
      3: { word: "stack", quiz: "flip" },
      4: { gram: "flip", quiz: "stack" },
      5: { word: "stack" },
      6: { word: "flip", gram: "flip" },
    },
    kinds: {
      cloth(P, ch) { clothWords(P, ch); },
      bigcover, departures, stamp, song, chant, platforms, preread, route, frames, postcards, halls,
      lever: timeLever, lift: liftCloth, whosays: whoSays, punchcard: punchCard,
    },
    end: "Your ticket is full. What a journey!", endVi: "Vé đã kín dấu. Một chuyến đi tuyệt vời!",
    home: "Ticket to Yesterday",
  });
})();
