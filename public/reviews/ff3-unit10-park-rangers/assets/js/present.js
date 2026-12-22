/* Park Rangers, Family and Friends 3 Unit 10: presentation mode. The slideshow is ../_kit/present-kit.js; it builds
   every slide from assets/js/unit.js. One walk round Green Gate Park: every lesson is a place, opens on a full-screen
   picture, gets its own mission, and brings in its words, grammar, practice and game in its own way.
   1 The park gate     listen first, the comic panel by panel, notice boards one piece at a time, match, guess the word
   2 The rule board    act the words, the grammar as a table, put up the right sign, put in order, a quick-eye game
   3 The bandstand     close-ups, quick lines, the song, yes or no, spin
   4 The toy train     spell the words, ride the right carriage (ai, ay, a_e), the chant, table, odd one out, mystery boxes
   5 The river bank    turn the pages of The Gingerbread Man, words come out of the mist, true or false, order, teams
   6 The park library  Ben’s recording (listening), every word on one board, quick lines, join with and or or, peek
   The clean-up        the park map, pick up the litter, one rule from every place, teams, spin, questions */
(() => {
  const icon = (name) => `<img src="assets/img/icons/${name}.webp" alt="">`;

  /* a picture that fills its side of the screen, then the words beside it */
  const slide = (cls, image, body, extra = "") => `<article class="pv-slide pv-${cls}"${extra}>${image}<div class="pv-text">${body}</div></article>`;
  const signPic = (must) => `<img class="pv-sign" src="assets/img/icons/${must ? "sign-must" : "sign-mustnt"}.webp" alt="${must ? "must" : "mustn’t"}">`;

  /* ---------- opening, mission, the rules of the day ---------- */
  function opening(P, ch) {
    const { image, title: en, titleVi: vi } = P.o.covers[ch.id];
    P.add(ch, "cover", "Start", 1, () => `<article class="pv-slide pv-open"><img class="pv-open-pic" src="${image}" alt="">
      <div class="pv-open-sign"><p class="pv-open-name">${ch.big ? "The big clean-up" : P.esc(ch.L.place)}</p><h2>${P.esc(en)}</h2>${P.vi(vi)}</div></article>`, () => en);
  }
  const MISSION = {
    1: [["Find eight things in the park", "Tìm tám thứ trong công viên"], ["Read the story", "Đọc truyện"], ["Say what you see", "Nói em thấy gì"]],
    2: [["Learn six rules", "Học sáu nội quy"], ["must and mustn’t", "phải và không được"], ["Put up the right sign", "Gắn biển cho đúng"]],
    3: [["Good or bad?", "Tốt hay xấu?"], ["Sing the park song", "Hát bài công viên"], ["Play a game", "Chơi trò chơi"]],
    4: [["Hear ai, ay and a_e", "Nghe âm ai, ay, a_e"], ["Say the chant", "Đọc vè"], ["Spell the words", "Đánh vần"]],
    5: [["Read The Gingerbread Man", "Đọc truyện Người bánh gừng"], ["True or false?", "Đúng hay sai?"], ["Tell the story", "Kể lại truyện"]],
    6: [["Listen in the library", "Nghe trong thư viện"], ["Library rules", "Nội quy thư viện"], ["and or or?", "and hay or?"]],
  };
  function mission(P, ch) {
    const L = ch.L, list = MISSION[L.id];
    const pics = [L.words[0].image, L.words[Math.floor(L.words.length / 2)].image, L.words[L.words.length - 1].image];
    P.add(ch, "cover", "Ranger’s mission", list.length, (ctx) => `<article class="pv-slide pv-mission3">
      <p class="pv-h">Today’s mission ${P.vi("Nhiệm vụ hôm nay", "pv-h-vi")}</p>
      <ol>${list.map(([en, vi], i) => (i <= ctx.f ? `<li${i === ctx.f && ctx.fresh ? ' class="is-new"' : ""}><img src="${pics[i]}" alt=""><b>${P.esc(en)}</b><span lang="vi">${P.esc(vi)}</span></li>` : "<li class=\"is-wait\"></li>")).join("")}</ol></article>`,
    (f) => list[f][0]);
  }
  function rules(P, ch) {
    const L = ch.L, list = L.words, sum = ch.sum;
    P.add(ch, "recap", "Remember", list.length + 2, (ctx) => {
      if (ctx.f <= list.length) return `<article class="pv-slide pv-poster">
        <p class="pv-h">Name them, rangers!</p>${P.vi("Kiểm lâm gọi tên nào!")}
        <ul style="--n:${list.length > 6 ? 4 : 3}">${list.map((w, i) => `<li${i === ctx.f - 1 ? ` class="is-now${ctx.fresh ? " is-new" : ""}"` : ""}><img src="${w.image}" alt="">${i < ctx.f ? `<b>${P.esc(P.nice(w.word))}</b>` : "<b class=\"is-hidden\">?</b>"}</li>`).join("")}</ul></article>`;
      return slide("say", P.pic(L.stop), `<p class="pv-cue">${P.esc(P.nice(sum.cue))}</p>${P.vi(sum.cueVi)}
        <p class="pv-reply">${P.esc(P.nice(sum.reply))}</p>${P.vi(sum.replyVi)}<p class="pv-key">${P.esc(P.nice(sum.key))}</p>${P.vi(sum.keyVi)}`);
    }, (f) => (f === 0 ? "" : f <= list.length ? list[f - 1].word : `${sum.cue} ${sum.reply}`));
  }

  /* ---------- lesson 1: the comic, panel by panel ---------- */
  function panels(P, ch) {
    const S = ch.L.story;
    S.panels.forEach((p, i) => {
      P.add(ch, "story", `Comic panel ${i + 1}`, p.lines.length, (ctx) => slide("panel", P.pic(p.image), `${P.kicker(`${S.title} ${i + 1} / ${S.panels.length}`, "Truyện")}
        <ol class="pv-talk">${p.lines.map(([who, en, vi], k) => (k <= ctx.f ? `<li class="${k === ctx.f && ctx.fresh ? "is-new" : ""}"><b>${P.esc(who)}</b><p>${P.esc(P.nice(en))}</p>${P.vi(vi)}</li>` : "")).join("")}</ol>`),
      (f) => p.lines[f][1]);
    });
  }

  /* ---------- lesson 2: put up the right sign ---------- */
  function signit(P, ch) {
    const list = ch.L.signs;
    list.forEach((s, i) => {
      const full = `You ${s.must ? "must" : "mustn’t"} ${s.text}.`;
      P.add(ch, "check", `Sign ${i + 1}: ${s.text}`, 2, (ctx) => slide("signit", P.pic(s.image), `${P.kicker(`Which sign? ${i + 1} / ${list.length}`, "Biển nào?")}
        <p class="pv-big-line">${P.esc(P.nice(s.text))}</p>
        ${ctx.f ? `<div class="pv-signed">${signPic(s.must)}<p>${P.esc(full)}</p></div>`
          : `<div class="pv-choose">${[true, false].map((m) => `<button type="button" class="pv-opt pv-signbtn" data-choose data-ok="${m === s.must ? 1 : 0}">${signPic(m)}<span>${m ? "must" : "mustn’t"}</span></button>`).join("")}</div>${P.vi("Gắn biển nào đây?")}`}`),
      (f) => (f ? full : s.text));
    });
  }

  /* ---------- lesson 3: the song ---------- */
  function song(P, ch) {
    const S = ch.L.song, full = (l) => l.line.replace("___", l.answer);
    S.lines.forEach((l, i) => {
      const pair = i % 2 ? [l.answer, l.other] : [l.other, l.answer];
      P.add(ch, "story", `Song line ${i + 1}`, 2, (ctx) => slide("song", P.pic(l.image), `${P.kicker(`${S.title} ${i + 1} / ${S.lines.length}`, "Bài hát")}
        <p class="pv-big-line">${ctx.f ? P.esc(P.nice(full(l))) : P.esc(P.nice(l.line)).replace("___", "<i class=\"pv-gap\"></i>")}</p>
        ${ctx.f ? "" : `<div class="pv-choose">${pair.map((o) => `<button type="button" class="pv-opt" data-choose data-ok="${o === l.answer ? 1 : 0}">${P.esc(o)}</button>`).join("")}</div>${P.vi("Chọn từ rồi hát cả dòng!")}`}`),
      (f) => (f ? full(l) : ""));
    });
    P.add(ch, "story", "Sing it all", 1, () => `<article class="pv-slide pv-sing"><p class="pv-h">Now sing the whole song!</p>${P.vi("Cả lớp cùng hát!")}
      <ol>${S.lines.map((l) => `<li><img src="${l.image}" alt=""><span>${P.esc(P.nice(full(l)))}</span></li>`).join("")}</ol><p class="pv-source">${P.esc(S.source)}</p></article>`,
    () => S.lines.map(full).join(" "));
  }

  /* ---------- lesson 4: the sound carriages, the chant ---------- */
  function carriages(P, ch) {
    const L = ch.L;
    L.sounds.forEach(([a, b, spell, word], i) => {
      const w = L.words.find((x) => x.word === word);
      const show = (open) => (spell === "a_e" ? `${P.esc(a)}<i class="pv-gap">${open ? "a" : ""}</i>${P.esc(b)}<i class="pv-gap">${open ? "e" : ""}</i>`
        : `${P.esc(a)}<i class="pv-gap">${open ? P.esc(spell) : ""}</i>${P.esc(b)}`);
      P.add(ch, "check", `Carriage: ${word}`, 2, (ctx) => slide("car", P.pic(w.image), `${P.kicker(`ai, ay or a_e? ${i + 1} / ${L.sounds.length}`, "Toa nào?")}
        <p class="pv-sound-word">${show(ctx.f)}</p>
        ${ctx.f ? P.vi(w.vi, "pv-vi pv-vi-big") : `<div class="pv-choose">${["ai", "ay", "a_e"].map((o) => `<button type="button" class="pv-opt" data-choose data-ok="${o === spell ? 1 : 0}">${o}</button>`).join("")}</div>`}`),
      () => word);
    });
  }
  function chant(P, ch) {
    const T = ch.L.chant;
    P.add(ch, "story", "Chant", T.lines.length + 1, (ctx) => slide("chant", P.pic(T.image), `${P.kicker(T.title, "Bài vè")}
      <ol class="pv-chant">${T.lines.map((t, i) => `<li class="${i === ctx.f - 1 ? "is-now" : ""}">${P.esc(P.nice(t))}</li>`).join("")}</ol>
      <p class="pv-source">${P.esc(T.source)}</p>`), (f) => (f ? T.lines[f - 1] : ""));
  }

  /* ---------- lesson 5: the book ---------- */
  function book(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Book page ${i + 1}`, 2, (ctx) => slide("page", P.pic(p.image), `${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, "Đọc truyện")}
        <p class="pv-big-line">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi, "pv-vi pv-page-vi") : ""}`), (f) => (f ? "" : p.en));
    });
    P.add(ch, "story", "The whole story", 1, () => `<article class="pv-slide pv-allread"><p class="pv-h">Read it all again.</p>
      <div>${R.paras.map((p) => `<p>${P.esc(P.nice(p.en))}</p>`).join("")}</div><p class="pv-source">${P.esc(R.source)}</p></article>`, () => R.paras.map((p) => p.en).join(" "));
  }
  function truefalse(P, ch) {
    const R = ch.L.reading;
    R.check.forEach((c, i) => {
      P.add(ch, "check", `True or false ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-tf">
        ${P.kicker(`True or false? ${i + 1} / ${R.check.length}`, "Đúng hay sai?")}<p class="pv-tf-q">${P.esc(P.nice(c.q))}</p>
        <div class="pv-choose">${[true, false].map((v) => `<button type="button" class="pv-opt${ctx.f && v === c.answer ? " is-right" : ""}" data-choose data-ok="${v === c.answer ? 1 : 0}">${v ? "True" : "False"}</button>`).join("")}</div>
        ${ctx.f ? `<p class="pv-proof">“${P.esc(P.nice(c.proof))}”</p>` : ""}</article>`, (f) => (f ? c.proof : c.q));
    });
  }

  /* ---------- lesson 6: listening, and / or ---------- */
  function listening(P, ch) {
    const N = ch.L.listening;
    P.add(ch, "story", "Listening", 2, (ctx) => `<article class="pv-slide pv-listening">
      ${P.kicker("Listen and number", "Nghe và đánh số")}<p class="pv-h">Listen. Which comes first?</p>${P.vi("Nghe nhé: hình nào đến trước? Chạm theo thứ tự.")}
      <ol data-next="1">${N.pics.map((p) => `<li><button type="button" data-num="${p.at}"${ctx.f ? " class=\"is-done\"" : ""}><img src="${p.image}" alt="${P.esc(p.label)}"><b>${p.letter}</b><i>${ctx.f ? p.at : ""}</i></button></li>`).join("")}</ol></article>`,
    (f) => (f ? "" : N.script.join(" ")));
    P.add(ch, "story", "Ben’s dad says", N.script.length, (ctx) => `<article class="pv-slide pv-script">${P.kicker(N.title, "Lời nghe")}
      <ol>${N.script.map((t, i) => (i <= ctx.f ? `<li class="${i === ctx.f && ctx.fresh ? "is-new" : ""}">${P.esc(P.nice(t))}</li>` : "")).join("")}</ol><p class="pv-source">${P.esc(N.source)}</p></article>`,
    (f) => N.script[f]);
  }
  function joins(P, ch) {
    const W = ch.L.writing;
    W.items.forEach((it, i) => {
      const full = `${it.a} ${it.answer} ${it.b}`;
      P.add(ch, "check", `and or or ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-joins">
        ${P.kicker(`and or or? ${i + 1} / ${W.items.length}`, "and hay or?")}<p class="pv-big-line">${P.esc(P.nice(it.a))} <i class="pv-gap">${ctx.f ? P.esc(it.answer) : ""}</i> ${P.esc(P.nice(it.b))}</p>
        ${ctx.f ? P.vi(W.noteVi) : `<div class="pv-choose">${["and", "or"].map((o) => `<button type="button" class="pv-opt" data-choose data-ok="${o === it.answer ? 1 : 0}">${o}</button>`).join("")}</div>`}</article>`,
      (f) => (f ? full : ""));
    });
  }

  /* ---------- the big clean-up (big review) ---------- */
  function parkmap(P, ch) {
    const list = P.CHAPTERS.filter((c) => !c.big);
    P.add(ch, "recap", "Our walk", list.length + 1, (ctx) => `<article class="pv-slide pv-map6"><p class="pv-h">Our walk round the park</p>${P.vi("Một vòng công viên")}
      <ol>${list.map((c, i) => `<li class="${i < ctx.f ? "is-on" : ""}${i === ctx.f - 1 && ctx.fresh ? " is-new" : ""}"><img src="${c.stop}" alt=""><b>${P.esc(c.L.place)}</b><span>${P.esc(P.nice(c.title))}</span></li>`).join("")}</ol></article>`,
    (f) => (f ? list[f - 1].title : ""));
  }
  function cleanup(P, ch) {
    const items = P.K.data.collect.items;
    P.add(ch, "check", "Pick up the litter", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k], gone = k + (open ? 1 : 0);
      return `<article class="pv-slide pv-clean"><figure class="pv-pic is-photo"><img src="${w.image}" alt=""></figure>
        <div class="pv-text">${P.kicker(`Litter ${k + 1} / ${items.length}`, "Nhặt rác")}<p class="pv-h">What is it?</p>${P.vi("Đây là gì?")}
          ${open ? `<p class="pv-big is-long${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(w.word))}</p>` : ""}
          <ol class="pv-litter" aria-label="${gone} pieces in the can">${items.map((_, i) => `<li class="${i < gone ? "is-gone" : ""}">${i < gone ? "" : "<img src=\"assets/img/litter-piece.webp\" alt=\"\">"}</li>`).join("")}</ol></div></article>`;
    }, (f) => (f % 2 ? items[Math.floor(f / 2)].word : ""));
  }

  /* one tap handler for the unit’s own slides: the class chooses, a wrong choice goes grey */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.choose != null) { t.classList.add(t.dataset.ok === "1" ? "is-right" : "is-out"); return; }
    if (t.dataset.num != null) {
      const list = t.closest("[data-next]"), want = Number(list.dataset.next);
      if (Number(t.dataset.num) === want) { t.classList.add("is-done"); t.querySelector("i").textContent = want; list.dataset.next = want + 1; }
      else { t.classList.add("is-out"); setTimeout(() => t.classList.remove("is-out"), 900); }
    }
  });

  document.documentElement.classList.add("pv-big-pics");
  window.PeaPresent.start({
    chapter: "Place", chapterVi: "Nơi",
    big: "The big clean-up", bigVi: "Tổng vệ sinh",
    immersive: true,   /* big pictures: see .pv-big-pics in present.css */
    covers: {          /* every lesson opens on one full-screen picture with an exciting title ("opening" below) */
      1: { image: "assets/img/place-1.webp", title: "The gate is open!", titleVi: "Cổng mở rồi!" },
      2: { image: "assets/img/place-2.webp", title: "Stop! Read the board!", titleVi: "Dừng lại! Đọc bảng đã!" },
      3: { image: "assets/img/place-3.webp", title: "Can you sing the rules?", titleVi: "Hát nội quy được không?" },
      4: { image: "assets/img/place-4.webp", title: "Chuff, chuff! Rain on the train!", titleVi: "Xình xịch! Tàu gặp mưa!" },
      5: { image: "assets/img/place-5.webp", title: "Run, run, Gingerbread Man!", titleVi: "Chạy đi, Người bánh gừng!" },
      6: { image: "assets/img/place-6.webp", title: "Shh! This is the library.", titleVi: "Suỵt! Đây là thư viện." },
      big: { image: "assets/img/messy-park.webp", title: "Who will clean the park?", titleVi: "Ai dọn công viên nào?" },
    },
    calm: true,
    tints: ["gate", "board", "band", "train", "river", "hut"],
    bigTint: "clean",
    icons: { cross: icon("cross"), check: icon("check"), star: icon("star"), ear: icon("ear"), hand: icon("hand"), box: icon("box") },
    asks: {
      1: ["What can you see in the park?", "Em thấy gì trong công viên?"],
      2: ["What must you do?", "Phải làm gì?"],
      3: ["Good or bad?", "Tốt hay xấu?"],
      4: ["What’s this? ai, ay or a_e?", "Đây là gì? ai, ay hay a_e?"],
      5: ["What is he doing?", "Cậu ấy đang làm gì?"],
      6: ["What mustn’t you do here?", "Ở đây không được làm gì?"],
    },
    teams: [["Squirrels", "Đội Sóc"], ["Hedgehogs", "Đội Nhím"]],
    flow: {
      1: ["opening", "mission", "words:listen", "panels", "structure", "grammar", "match", "guess:pick", "rules"],
      2: ["opening", "mission", "words:act", "structure", "grammar:table", "signit", "order", "flash", "rules"],
      3: ["opening", "mission", "words:zoom", "structure", "grammar:quick", "song", "yesno", "spin", "rules"],
      4: ["opening", "mission", "words:spell", "carriages", "chant", "structure", "grammar:table", "odd", "mystery", "rules"],
      5: ["opening", "mission", "book", "words:reveal", "structure", "grammar", "truefalse", "order", "teams", "rules"],
      6: ["opening", "mission", "listening", "board", "structure", "grammar:quick", "joins", "peek", "rules"],
      big: ["opening", "parkmap", "cleanup", "recap", "teams", "spin", "checks", "end"],
    },
    layouts: {
      1: { gram: "flip" },
      2: { word: "flip", pattern: "stack" },
      4: { word: "stack" },
      5: { gram: "flip" },
      6: { pattern: "flip" },
    },
    kinds: {
      opening(P, ch) { opening(P, ch); },
      mission(P, ch) { mission(P, ch); },
      rules(P, ch) { rules(P, ch); },
      panels(P, ch) { panels(P, ch); },
      signit(P, ch) { signit(P, ch); },
      song(P, ch) { song(P, ch); },
      carriages(P, ch) { carriages(P, ch); },
      chant(P, ch) { chant(P, ch); },
      book(P, ch) { book(P, ch); },
      truefalse(P, ch) { truefalse(P, ch); },
      listening(P, ch) { listening(P, ch); },
      joins(P, ch) { joins(P, ch); },
      parkmap(P, ch) { parkmap(P, ch); },
      cleanup(P, ch) { cleanup(P, ch); },
    },
    end: "The park is clean. Goodbye, rangers!", endVi: "Công viên sạch rồi. Tạm biệt các kiểm lâm!",
    home: "Park Rangers",
  });
})();
