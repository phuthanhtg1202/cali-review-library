/* Sakura Classroom, Family and Friends 2 Unit 1: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a locker, and each one opens in its own way:
   1 New things at school    act the words out, the board of slips, odd one out, the story, quick grammar, mystery boxes
   2 This, that, these, those  blurred words appear, structure, grammar, the near-and-far floor, ask in the room, the wheel
   3 What's in the classroom?  listen first, the chant (then with words hidden), what's missing, grammar, match
   4 Alphabet sounds         first sounds letter by letter, close-ups, grammar, guess the word (the teacher picks letters)
   5 Hana's classroom        words, the reading page by page, structure, grammar, word order, yes or no
   6 How many?               spell it, grammar, count the things, two teams
   7 Finding things          the story, act it out, grammar as a table, find the lost things, peek
   The big review packs Hana's school bag. */
(() => {
  const K = window.PeaKit, U = K.data;
  const lesson = (id) => K.lesson(id);
  const PETAL = "M0 0C-6.2-3.4-6-10.2-2-10.4L0-8.6L2-10.4C6-10.2 6.2-3.4 0 0Z";
  const flower = (cls) => `<svg class="${cls}" viewBox="-12 -12 24 24" aria-hidden="true">${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="${PETAL}"/>`).join("")}<circle r="2.2"/></svg>`;

  /* the signature: something near or far on the classroom floor, one or many; the class says the sentence */
  function floorSlides(P, ch) {
    const rows = ch.L.builder.rows;
    const want = [[0, 0, 0], [2, 0, 1], [0, 1, 0], [3, 1, 1], [1, 0, 1], [4, 1, 0]];
    const list = want.map((p) => rows.find((r) => r.pick.join() === p.join())).filter(Boolean);
    P.add(ch, "check", "Near or far?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
      return `<article class="pv-slide pv-floor-slide">${P.kicker(`Near or far? ${k + 1} / ${list.length}`, "Gần hay xa?")}
        <div class="pv-floor${r.far ? " is-far" : " is-near"}${r.many ? " is-many" : ""}"><span class="pv-zone z-far">far</span><span class="pv-zone z-near">near</span>
          <div class="pv-things">${Array.from({ length: r.many ? 3 : 1 }, () => `<img src="${r.image}" alt="">`).join("")}</div></div>
        <div class="pv-text">${P.chips(r.q)}${P.vi(r.qVi)}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}">${P.chips(r.a)}${P.vi(r.aVi)}</div>` : ""}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return K.sentence(f % 2 ? r.a : r.q); });
  }

  /* the chant on a hanging scroll: one line a step, then the whole chant with its key words hidden */
  function chantSlides(P, ch) {
    const S = ch.L.chant, n = S.lines.length;
    const gap = (t) => P.esc(P.nice(t)).replace(/(poster|picture|Drawers|cabinet|CD player|classroom)/g, '<span class="pv-hide-word">$1</span>');
    P.add(ch, "words", "Chant", n + 2, (ctx) => {
      const all = ctx.f >= n, hide = ctx.f === n + 1, upto = all ? n : ctx.f + 1;
      const pic = S.lines[Math.min(ctx.f, n - 1)][2];
      return `<article class="pv-slide pv-chant${hide ? " is-quiet" : ""}">${P.kicker(hide ? "Sing it without looking" : S.title, hide ? "Đọc khi từ bị giấu" : S.titleVi)}
        <figure class="pv-pic is-fit"><img src="${all ? S.image : `assets/img/${pic}.webp`}" alt=""></figure>
        <ol class="pv-scroll">${S.lines.map(([en, v], i) => (i < upto ? `<li class="${!all && i === ctx.f ? "is-now" : ""}"><span>${gap(en)}</span>${P.vi(v)}</li>` : "")).join("")}</ol></article>`;
    }, (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }

  /* first sounds: the big letter, then the thing that starts with it */
  function soundSlides(P, ch) {
    const list = ch.L.sounds.list;
    P.add(ch, "words", "First sounds", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [letter, word, pic] = list[k];
      return `<article class="pv-slide pv-sound">${P.kicker(`First sound ${k + 1} / ${list.length}`, "Âm đầu tiên")}
        <p class="pv-letter-big">${P.esc(letter)}</p>
        ${open ? `<div class="pv-text${ctx.fresh ? " is-new" : ""}"><figure class="pv-pic is-fit"><img src="assets/img/${pic}.webp" alt=""></figure><p class="pv-big">${P.esc(word)}</p></div>`
          : `<div class="pv-text"><p class="pv-ask">Which thing starts with it?</p>${P.vi("Cái gì bắt đầu bằng âm này?")}</div>`}</article>`;
    }, (f) => { const [letter, word] = list[Math.floor(f / 2)]; return f % 2 ? `${letter}. ${word}.` : `${letter}. ${letter}.`; });
  }

  /* the reading, a page at a time, each with its picture */
  function readingSlides(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-page">${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
        <figure class="pv-pic is-fit"><img src="${p.image}" alt=""></figure>
        <div class="pv-text"><p class="pv-para">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, P.vi(p.vi, "pv-vi pv-vi-big"))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
  }

  /* how many: count together, then the sentence */
  function countSlides(P, ch) {
    const rows = ch.L.builder.rows.filter((r) => ["coat hooks", "computers", "windows", "girls", "pencil cases"].some((n) => r.q.includes(n))).slice(0, 5);
    P.add(ch, "check", "Count", rows.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rows[k];
      return `<article class="pv-slide pv-count-slide">${P.kicker(`Count ${k + 1} / ${rows.length}`, "Đếm nào")}
        <figure class="pv-pic is-fit"><img src="${r.image}" alt=""></figure>
        <div class="pv-text">${P.chips(r.q)}${P.vi(r.qVi)}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}"><p class="pv-number">${r.count}</p>${P.chips(r.a)}${P.vi(r.aVi)}</div>` : ""}</div></article>`;
    }, (f) => { const r = rows[Math.floor(f / 2)]; return K.sentence(f % 2 ? r.a : r.q); });
  }

  /* lost and found in the bedroom: say you can't find it, then where to look */
  function findSlides(P, ch) {
    const B = ch.L.builder;
    const list = [[0, 0], [1, 1], [3, 2], [2, 0], [0, 2]].map((p) => ({ p, r: B.rows.find((x) => x.pick.join() === p.join()) })).filter((x) => x.r);
    P.add(ch, "check", "Find it", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, { p, r } = list[k];
      const lost = B.pickers[0].options[p[0]].image, place = B.pickers[1].options[p[1]].image;
      return `<article class="pv-slide pv-find">${P.kicker(`Find it ${k + 1} / ${list.length}`, "Tìm đồ")}
        <div class="pv-find-stage at-${p[1]}${open ? " is-open" : ""}"><img class="pv-place" src="${open ? place : lost}" alt="">${open ? `<img class="pv-lost" src="${lost}" alt="">` : ""}</div>
        <div class="pv-text">${P.chips(r.q)}${P.vi(r.qVi)}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}">${P.chips(r.a)}${P.vi(r.aVi)}</div>` : `<p class="pv-ask">Where should I look?</p>${P.vi("Tìm ở đâu nhỉ?")}`}</div></article>`;
    }, (f) => { const { r } = list[Math.floor(f / 2)]; return K.sentence(f % 2 ? r.a : r.q); });
  }

  /* the big review: what goes into Hana's school bag? a peek, then the thing and its name */
  function bagSlides(P, ch) {
    const items = U.collect.items;
    P.add(ch, "check", "School bag", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k];
      return `<article class="pv-slide pv-bag">${P.kicker(`Pack the bag ${k + 1} / ${items.length}`, "Xếp cặp")}
        <figure class="pv-bag-pic${open ? " is-open" : ""}" style="--x:${30 + ((k * 37) % 40)}%;--y:${30 + ((k * 53) % 40)}%"><img src="${w.image}" alt=""></figure>
        <div class="pv-text">${open ? `<p class="pv-big${P.sizeOf(w.word)}${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(w.word))}</p>${P.vi(w.vi, "pv-vi pv-vi-big")}` : `<p class="pv-ask">What’s this?</p>${P.vi("Đây là gì?")}`}
          <ol class="pv-packed" aria-label="In the bag">${items.map((x, i) => `<li class="${i < k || (i === k && open) ? "is-in" : ""}">${i < k || (i === k && open) ? `<img src="${x.image}" alt="">` : flower("pv-bud")}</li>`).join("")}</ol></div></article>`;
    }, (f) => (f % 2 ? items[Math.floor(f / 2)].word : ""));
  }

  window.PeaPresent.start({
    chapter: "Locker", chapterVi: "Tủ",
    big: "Pack the school bag", bigVi: "Xếp cặp đi học",
    calm: true,
    tints: ["sakura", "leaf", "indigo", "pencil", "plum", "wood", "sky"],
    bigTint: "ume",
    teams: [["Team Sakura", "Đội Hoa Anh Đào"], ["Team Fuji", "Đội Phú Sĩ"]],
    asks: { 1: ["What’s this?", "Đây là gì?"], 2: ["Near or far?", "Gần hay xa?"], 3: ["What’s this?", "Đây là gì?"], 4: ["What’s this?", "Đây là gì?"],
      5: ["Who or what?", "Ai hay cái gì?"], 6: ["How many?", "Mấy cái?"], 7: ["What’s this?", "Đây là gì?"] },
    scene: ["Look and ask", "Nhìn và hỏi"],
    kinds: {
      nearfar(P, ch) { floorSlides(P, ch); },
      chant(P, ch) { chantSlides(P, ch); },
      sounds(P, ch) { soundSlides(P, ch); },
      reading(P, ch) { readingSlides(P, ch); },
      count(P, ch) { countSlides(P, ch); },
      findit(P, ch) { findSlides(P, ch); },
      bag(P, ch) { bagSlides(P, ch); },
    },
    flow: {
      1: ["cover", "words:act", "board", "flash", "story", "structure", "grammar:quick", "mystery"],
      2: ["cover", "words:reveal", "structure", "grammar", "nearfar", "scene", "spin"],
      3: ["cover", "words:listen", "chant", "missing", "structure", "grammar", "match"],
      4: ["cover", "sounds", "words:zoom", "structure", "grammar", "guess:pick"],
      5: ["cover", "words-a", "reading", "words-b", "structure", "grammar", "order", "yesno"],
      6: ["cover", "words:spell", "structure", "grammar", "count", "teams"],
      7: ["cover", "story", "words:act", "structure", "grammar:table", "findit", "peek"],
      big: ["cover", "recap", "bag", "checks", "end"],
    },
    layouts: { default: { word: "flip" }, 1: { word: "stack" }, 3: { word: "flip", gram: "flip" }, 5: { word: "stack" }, 6: { word: "plain" } },
    end: "Great work, everyone!", endVi: "Các em làm tốt lắm!",
    home: "Sakura Classroom",
  });
})();
