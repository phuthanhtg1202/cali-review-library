/* Sunrise Station, Family and Friends 3 Unit 6: presentation mode. The slideshow is ../_kit/present-kit.js; it builds
   every slide from assets/js/unit.js. One day on Jim’s station: every lesson is a time of day, opens on a full-screen
   picture, and brings its words in, shows its grammar, practises and plays in its own way.
   1 Sunrise        act the words, Jim’s email (story), patterns, quick lines, match, a blink-and-you-miss-it game
   2 Morning        every word on one board, the grammar built block by block, put in order, yes or no, mystery boxes
   3 Late morning   clocks come out of the mist, Tom’s morning (ask and answer), the grammar as a table, the song, spin
   4 Noon           listen first, sort oy and oi, the chant, quick lines, odd one out, guess the word
   5 Afternoon      Ellie’s diary (reading), close-ups, first-then-next-finally as a table, true or false, teams
   6 Sunset         Ellie’s recording (listening), spell the words, ask about you, capital letters (writing), peek
   Evening muster   every lesson on one map, bring the sheep home, a line from every time of day, spin, teams, questions */
(() => {
  const icon = (name) => `<img src="assets/img/icons/${name}.webp" alt="">`;
  const PART = { story: "Jim’s email", song: "The song", chant: "The chant", reading: "Ellie’s diary", listening: "Listening", writing: "Capital letters", builder: "Make sentences" };

  /* a picture that fills the screen, then the words beside it */
  const slide = (cls, image, body, extra = "") => `<article class="pv-slide pv-${cls}"${extra}>${image}<div class="pv-text">${body}</div></article>`;

  /* ---------- opening, plan, wrap-up ---------- */
  function opening(P, ch) {
    const { image, title: en, titleVi: vi } = P.o.covers[ch.id];
    P.add(ch, "cover", "Start", 1, () => `<article class="pv-slide pv-open"><img class="pv-open-pic" src="${image}" alt="">
      <div class="pv-open-card"><h2>${P.esc(en)}</h2>${P.vi(vi)}<p class="pv-open-name">${ch.big ? "The evening muster" : `${P.esc(ch.L.time)}: ${P.esc(P.nice(ch.L.title))}`}</p></div></article>`, () => en);
  }
  function plan(P, ch) {
    const L = ch.L, part = Object.keys(PART).find((k) => L[k]);
    const steps = (L.grammar && L.grammar.steps) || [];
    const partPic = L.story ? L.story.panels[0].image : L.song ? L.song.lines[0].image : L.chant ? L.chant.image
      : L.reading ? L.reading.paras[0].image : L.listening ? L.listening.pics[1].image : L.stop;
    const cards = [
      [L.words[0].image, `${L.words.length} words`, `${L.words.length} từ mới`],
      [partPic, PART[part] || "Practice", "Bài trong sách"],
      [(steps[0] && (steps[0].images || [steps[0].image])[0]) || L.stop, L.grammar.kind === "talk" ? "Useful language" : "Grammar", L.grammar.kind === "talk" ? "Mẫu câu" : "Ngữ pháp"],
      [L.words[L.words.length - 1].image, "Games", "Trò chơi"],
    ];
    P.add(ch, "cover", "Today’s plan", cards.length, (ctx) => `<article class="pv-slide pv-plan">
      <p class="pv-plan-h">Today’s plan ${P.vi("Hôm nay mình học gì", "pv-plan-vi")}</p>
      <ol>${cards.map(([src, en, vi], i) => (i <= ctx.f ? `<li${i === ctx.f && ctx.fresh ? ' class="is-new"' : ""}><img src="${src}" alt=""><b>${P.esc(en)}</b><span lang="vi">${P.esc(vi)}</span></li>` : "<li class=\"is-wait\"></li>")).join("")}</ol></article>`,
    (f) => cards[f][1]);
  }
  function wrap(P, ch) {
    const L = ch.L, list = L.words, sum = ch.sum;
    P.add(ch, "recap", "Remember", list.length + 2, (ctx) => {
      if (ctx.f <= list.length) return `<article class="pv-slide pv-wrap">
        <p class="pv-ask">Name them!</p>${P.vi("Gọi tên nào!")}
        <ul style="--n:${list.length > 6 ? 4 : 3}">${list.map((w, i) => `<li${i === ctx.f - 1 ? ` class="is-now${ctx.fresh ? " is-new" : ""}"` : ""}><img src="${w.image}" alt="">${i < ctx.f ? `<b>${P.esc(P.nice(w.word))}</b>` : "<b class=\"is-hidden\">?</b>"}</li>`).join("")}</ul></article>`;
      return slide("wrap-say", P.pic(L.stop), `<p class="pv-wrap-cue">${P.esc(P.nice(sum.cue))}</p>${P.vi(sum.cueVi)}
        <p class="pv-wrap-reply">${P.esc(P.nice(sum.reply))}</p>${P.vi(sum.replyVi)}<p class="pv-wrap-key">${P.esc(P.nice(sum.key))}</p>${P.vi(sum.keyVi)}`);
    }, (f) => (f === 0 ? "" : f <= list.length ? list[f - 1].word : `${sum.cue} ${sum.reply}`));
  }

  /* ---------- lesson 3: Tom’s morning and the song ---------- */
  function tomsday(P, ch) {
    const S = ch.L.schedule;
    S.rows.forEach((r, i) => {
      const q = `What time does ${S.who} ${r.base}?`, a = `He ${r.do} at ${r.time}.`;
      P.add(ch, "check", `Tom: ${r.base}`, 2, (ctx) => slide("day", `<figure class="pv-pic is-photo pv-day-pic"><img src="${r.image}" alt=""><img class="pv-day-clock" src="${r.clock}" alt="Clock"></figure>`,
        `${P.kicker(`Tom’s morning ${i + 1} / ${S.rows.length}`, "Buổi sáng của Tom")}<p class="pv-ask">${P.esc(q)}</p>
         ${ctx.f ? `<p class="pv-big is-long${ctx.fresh ? " is-new" : ""}">${P.esc(a)}</p>` : P.vi("Nhìn đồng hồ rồi trả lời nhé!")}`), (f) => (f ? a : q));
    });
  }
  function song(P, ch) {
    const S = ch.L.song, full = (l) => l.line.replace("___", l.answer);
    S.lines.forEach((l, i) => {
      const pair = i % 2 ? [l.answer, l.other] : [l.other, l.answer];
      P.add(ch, "story", `Song line ${i + 1}`, 2, (ctx) => slide("song", P.pic(l.image), `${P.kicker(`${S.title} ${i + 1} / ${S.lines.length}`, "Bài hát")}
        <p class="pv-song-line">${ctx.f ? P.esc(P.nice(full(l))) : P.esc(P.nice(l.line)).replace("___", "<i class=\"pv-gap\"></i>")}</p>
        ${ctx.f ? "" : `<div class="pv-choose">${pair.map((o) => `<button type="button" class="pv-opt" data-choose data-ok="${o === l.answer ? 1 : 0}">${P.esc(o)}</button>`).join("")}</div>${P.vi("Chọn từ rồi hát cả dòng!")}`}`),
      (f) => (f ? full(l) : ""));
    });
    P.add(ch, "story", "Sing it all", 1, () => `<article class="pv-slide pv-sing"><p class="pv-ask">Now sing the whole song!</p>${P.vi("Cả lớp cùng hát!")}
      <ol>${S.lines.map((l) => `<li><img src="${l.image}" alt=""><span>${P.esc(P.nice(full(l)))}</span></li>`).join("")}</ol><p class="pv-source">${P.esc(S.source)}</p></article>`,
    () => S.lines.map(full).join(" "));
  }

  /* ---------- lesson 4: oy and oi, the chant ---------- */
  function sounds(P, ch) {
    const L = ch.L;
    L.sounds.forEach(([a, b, spell, word], i) => {
      const w = L.words.find((x) => x.word === word);
      P.add(ch, "check", `oy or oi: ${word}`, 2, (ctx) => slide("sound", P.pic(w.image), `${P.kicker(`oy or oi? ${i + 1} / ${L.sounds.length}`, "oy hay oi?")}
        <p class="pv-sound-word">${P.esc(a)}<i class="pv-gap">${ctx.f ? P.esc(spell) : ""}</i>${P.esc(b)}</p>
        ${ctx.f ? P.vi(w.vi, "pv-vi pv-vi-big") : `<div class="pv-choose">${["oy", "oi"].map((o) => `<button type="button" class="pv-opt" data-choose data-ok="${o === spell ? 1 : 0}">${o}</button>`).join("")}</div>`}`),
      (f) => word);
    });
  }
  function chant(P, ch) {
    const T = ch.L.chant;
    P.add(ch, "story", "Chant", T.lines.length + 1, (ctx) => slide("chant", P.pic(T.image), `${P.kicker(T.title, "Bài vè")}
      <ol class="pv-chant">${T.lines.map((t, i) => `<li class="${i === ctx.f - 1 ? "is-now" : ""}">${P.esc(P.nice(t))}</li>`).join("")}</ol>
      <p class="pv-source">${P.esc(T.source)}</p>`), (f) => (f ? T.lines[f - 1] : ""));
  }

  /* ---------- lesson 5: Ellie’s diary ---------- */
  function reading(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Ellie’s diary ${i + 1}`, 2, (ctx) => slide("read", P.pic(p.image), `${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, "Đọc hiểu")}
        <p class="pv-read-en">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi, "pv-vi pv-read-vi") : ""}`), (f) => (f ? "" : p.en));
    });
    P.add(ch, "story", "The whole diary", 1, () => `<article class="pv-slide pv-allread"><p class="pv-ask">Read it all again.</p>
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

  /* ---------- lesson 6: listening and capital letters ---------- */
  function listening(P, ch) {
    const N = ch.L.listening;
    P.add(ch, "story", "Listening", 2, (ctx) => `<article class="pv-slide pv-listening">
      ${P.kicker("Listen and number", "Nghe và đánh số")}<p class="pv-ask">Listen. Which comes first?</p>${P.vi("Nghe nhé: hình nào đến trước? Chạm theo thứ tự.")}
      <ol data-next="1">${N.pics.map((p) => `<li><button type="button" data-num="${p.at}"${ctx.f ? " class=\"is-done\"" : ""}><img src="${p.image}" alt="${P.esc(p.label)}"><b>${p.letter}</b><i>${ctx.f ? p.at : ""}</i></button></li>`).join("")}</ol></article>`,
    (f) => (f ? "" : N.script.join(" ")));
    P.add(ch, "story", "Ellie’s words", N.script.length, (ctx) => `<article class="pv-slide pv-script">${P.kicker(N.title, "Lời nghe")}
      <ol>${N.script.map((t, i) => (i <= ctx.f ? `<li class="${i === ctx.f && ctx.fresh ? "is-new" : ""}">${P.esc(P.nice(t))}</li>` : "")).join("")}</ol><p class="pv-source">${P.esc(N.source)}</p></article>`,
    (f) => N.script[f]);
  }
  function writing(P, ch) {
    const W = ch.L.writing, cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    W.items.forEach((it, i) => {
      const done = it.words.map((w, k) => (it.caps.includes(k) ? cap(w) : w)).join(" ");
      P.add(ch, "check", `Capital letters ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-caps">
        ${P.kicker(`Capital letters ${i + 1} / ${W.items.length}`, "Viết hoa")}<p class="pv-ask">Which words need a capital letter?</p>${P.vi(W.noteVi)}
        <p class="pv-cap-line">${it.words.map((w, k) => `<button type="button" class="pv-word-btn${ctx.f && it.caps.includes(k) ? " is-right" : ""}" data-cap="${it.caps.includes(k) ? 1 : 0}">${P.esc(P.nice(ctx.f && it.caps.includes(k) ? cap(w) : w))}</button>`).join(" ")}</p></article>`,
      (f) => (f ? done : ""));
    });
  }

  /* ---------- the evening muster (big review) ---------- */
  function reviewmap(P, ch) {
    const list = P.CHAPTERS.filter((c) => !c.big);
    P.add(ch, "recap", "Our day", list.length + 1, (ctx) => `<article class="pv-slide pv-map6"><p class="pv-ask">Our day at the station</p>${P.vi("Một ngày ở trang trại")}
      <ol>${list.map((c, i) => `<li class="${i < ctx.f ? "is-on" : ""}${i === ctx.f - 1 && ctx.fresh ? " is-new" : ""}"><img src="${c.stop}" alt=""><b>${P.esc(c.L.time)}</b><span>${P.esc(P.nice(c.title))}</span></li>`).join("")}</ol></article>`,
    (f) => (f ? list[f - 1].title : ""));
  }
  function muster(P, ch) {
    const items = P.K.data.collect.items;
    P.add(ch, "check", "Bring the sheep home", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k], home = k + (open ? 1 : 0);
      return `<article class="pv-slide pv-muster"><figure class="pv-pic is-photo"><img src="${w.image}" alt=""></figure>
        <div class="pv-text">${P.kicker(`Sheep ${k + 1} / ${items.length}`, "Đưa cừu về")}<p class="pv-ask">What is it?</p>${P.vi("Đây là gì?")}
          ${open ? `<p class="pv-big is-long${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(w.word))}</p>` : ""}
          <ol class="pv-flock" aria-label="${home} sheep home">${items.map((_, i) => `<li class="${i < home ? "is-home" : ""}">${i < home ? "<img src=\"assets/img/sheep.webp\" alt=\"\">" : ""}</li>`).join("")}</ol></div></article>`;
    }, (f) => (f % 2 ? items[Math.floor(f / 2)].word : ""));
  }

  /* one tap handler for the unit’s own slides: the class chooses, a wrong choice goes grey */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.choose != null) { t.classList.add(t.dataset.ok === "1" ? "is-right" : "is-out"); return; }
    if (t.dataset.cap != null) { if (t.dataset.cap === "1") { t.classList.add("is-right"); t.textContent = t.textContent.charAt(0).toUpperCase() + t.textContent.slice(1); } else t.classList.add("is-out"); return; }
    if (t.dataset.num != null) {
      const list = t.closest("[data-next]"), want = Number(list.dataset.next);
      if (Number(t.dataset.num) === want) { t.classList.add("is-done"); t.querySelector("i").textContent = want; list.dataset.next = want + 1; }
      else { t.classList.add("is-out"); setTimeout(() => t.classList.remove("is-out"), 900); }
    }
  });

  document.documentElement.classList.add("pv-big-pics");
  window.PeaPresent.start({
    chapter: "Time", chapterVi: "Buổi",
    big: "Evening muster", bigVi: "Ôn tập cuối ngày",
    immersive: true,   /* big pictures: see .pv-big-pics in present.css */
    covers: {          /* every lesson opens on one full-screen picture with an exciting title ("opening" below) */
      1: { image: "assets/img/time-1.webp", title: "Five o’clock?! Jim is up!", titleVi: "Năm giờ á?! Jim dậy rồi!" },
      2: { image: "assets/img/time-2.webp", title: "Does Jim ever sleep late?", titleVi: "Jim có bao giờ dậy muộn không?" },
      3: { image: "assets/img/time-3.webp", title: "Tick tock! What time is it?", titleVi: "Tích tắc! Mấy giờ rồi?" },
      4: { image: "assets/img/time-4.webp", title: "A coin in the soil!", titleVi: "Một đồng xu trong đất!" },
      5: { image: "assets/img/time-5.webp", title: "School … on a sheep farm?", titleVi: "Đi học … ở trang trại cừu à?" },
      6: { image: "assets/img/time-6.webp", title: "Is it bedtime yet?", titleVi: "Đến giờ đi ngủ chưa nhỉ?" },
      big: { image: "assets/img/night.webp", title: "Bring the sheep home!", titleVi: "Đưa đàn cừu về nhà!" },
    },
    calm: true,
    tints: ["dawn", "morning", "late", "noon", "after", "sunset"],
    bigTint: "night",
    icons: { cross: icon("cross"), check: icon("check"), star: icon("star"), ear: icon("ear"), hand: icon("hand"), box: icon("box") },
    asks: {
      1: ["What do you do in the morning?", "Buổi sáng bạn làm gì?"],
      2: ["What does Jim do?", "Jim làm gì?"],
      3: ["What time is it?", "Mấy giờ rồi?"],
      4: ["What’s this? oy or oi?", "Đây là gì? oy hay oi?"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["What does Ellie do?", "Ellie làm gì?"],
    },
    teams: [["Kangaroos", "Đội Chuột Túi"], ["Koalas", "Đội Gấu Koala"]],
    flow: {
      1: ["opening", "plan", "words:act", "story", "structure", "grammar:quick", "match", "flash", "wrap"],
      2: ["opening", "plan", "board", "structure", "grammar", "order", "yesno", "mystery", "wrap"],
      3: ["opening", "plan", "words:reveal", "tomsday", "structure", "grammar:table", "song", "spin", "wrap"],
      4: ["opening", "plan", "words:listen", "sounds", "chant", "structure", "grammar:quick", "odd", "guess:pick", "wrap"],
      5: ["opening", "plan", "reading", "words:zoom", "structure", "grammar:table", "truefalse", "order", "teams", "wrap"],
      6: ["opening", "plan", "listening", "words:spell", "structure", "grammar", "chat", "writing", "peek", "wrap"],
      big: ["opening", "reviewmap", "muster", "recap", "spin", "teams", "checks", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { gram: "flip" },
      3: { word: "flip", pattern: "flip" },
      5: { word: "stack" },
      6: { word: "flip", gram: "stack" },
    },
    kinds: {
      opening(P, ch) { opening(P, ch); },
      plan(P, ch) { plan(P, ch); },
      wrap(P, ch) { wrap(P, ch); },
      tomsday(P, ch) { tomsday(P, ch); },
      song(P, ch) { song(P, ch); },
      sounds(P, ch) { sounds(P, ch); },
      chant(P, ch) { chant(P, ch); },
      reading(P, ch) { reading(P, ch); },
      truefalse(P, ch) { truefalse(P, ch); },
      listening(P, ch) { listening(P, ch); },
      writing(P, ch) { writing(P, ch); },
      reviewmap(P, ch) { reviewmap(P, ch); },
      muster(P, ch) { muster(P, ch); },
    },
    end: "All the sheep are home. Good night, station!", endVi: "Đàn cừu đã về hết. Chúc trạm ngủ ngon!",
    home: "Sunrise Station",
  });
})();
