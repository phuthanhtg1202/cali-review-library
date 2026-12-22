/* Sakura Classroom, Family and Friends 2 Unit 1: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a locker, and each one opens in its own way:
   1 New things at school       act the words out, the board of slips, a flash game, the story, quick lines, mystery boxes
   2 This, that, these, those   words come out of the blur, the structure, block by block, the near-and-far floor, ask in the room, the wheel
   3 What's in the classroom?   listen first, the chant (tap a gap to bring the word back), what's missing, the grammar, match
   4 Alphabet sounds            tap the first letter, words out of a close-up, the grammar, guess the word
   5 Hana's classroom           half the words, the reading, what is in her classroom?, the rest, which is written well?, order, yes or no
   6 How many?                  spell it, the grammar, tap how many, write about our classroom, two teams
   7 Finding things             the story, act it out, the rules as a table, look for the lost thing, peek
   Pack the school bag          every locker on one slide, one review slide each, what goes in the bag?, two teams,
                                mixed questions, then every can-do line gets its tick
   Every locker opens on a full-screen picture and a four-picture plan, ends with its own review, and the pictures
   stand at full height on a paper panel beside the words (immersive). Every game answers to a tap. */
(() => {
  const K = window.PeaKit, U = K.data;
  const show = () => window.PeaPresent.show;
  const PETAL = "M0 0C-6.2-3.4-6-10.2-2-10.4L0-8.6L2-10.4C6-10.2 6.2-3.4 0 0Z";
  const flower = (cls) => `<svg class="${cls}" viewBox="-12 -12 24 24" aria-hidden="true">${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a})" d="${PETAL}"/>`).join("")}<circle r="2.2"/></svg>`;
  const art = (name) => `assets/img/${name}.webp`;

  /* a question and its answer are two steps: a right tap moves on, a wrong one goes grey so the class tries again */
  function choosing(P, rightOf) {
    const M = P.misses();
    const t = P.tap((v) => { const k = Math.floor(show().pos.f / 2); if (v === rightOf(k)) { M.clear(k); show().next(); } else M.add(k, v); });
    return (k, open, list, cls = "") => `<ul class="sk-pick ${cls}" data-hold>${list.map(([v, label]) => {
      const right = v === rightOf(k), miss = M.of(k).has(v);
      return `<li class="${open ? (right ? "is-right" : "is-dim") : miss ? "is-miss" : ""}"${open || miss ? "" : t(v)}>${label}</li>`;
    }).join("")}</ul>${open || !M.of(k).size ? "" : `<p class="sk-again">Not this one. Try again!</p>${P.vi("Chưa đúng. Thử lại nhé!")}`}`;
  }

  /* the signature: something near or far on the classroom floor, one or many; which word starts the sentence? */
  function floorSlides(P, ch) {
    const rows = ch.L.builder.rows;
    const list = [[0, 0, 0], [2, 0, 1], [0, 1, 0], [3, 1, 1], [1, 0, 1], [4, 1, 0]].map((p) => rows.find((r) => r.pick.join() === p.join())).filter(Boolean);
    const word = (r) => (r.far ? (r.many ? "Those" : "That") : r.many ? "These" : "This");
    const pick = choosing(P, (k) => word(list[k]));
    P.add(ch, "check", "Near or far?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
      return `<article class="pv-slide pv-floor-slide">${P.kicker(`Near or far? ${k + 1} / ${list.length}`, "Gần hay xa?")}
        <div class="pv-floor${r.far ? " is-far" : " is-near"}${r.many ? " is-many" : ""}"><span class="pv-zone z-far">far</span><span class="pv-zone z-near">near</span>
          <div class="pv-things">${Array.from({ length: r.many ? 3 : 1 }, () => `<img src="${r.image}" alt="">`).join("")}</div></div>
        <div class="pv-text">${P.chips(r.q)}${P.vi(r.qVi)}
          ${pick(k, open, ["This", "That", "These", "Those"].map((w) => [w, w]))}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}">${P.chips(r.a)}${P.vi(r.aVi)}</div>` : ""}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return K.sentence(f % 2 ? r.a : r.q); });
  }

  /* the chant on a hanging scroll: a line a step, then the key words hide; tap a gap to bring its word back */
  function chantSlides(P, ch) {
    const S = ch.L.chant, n = S.lines.length, back = new Set();
    const t = P.tap((key) => { if (back.has(key)) back.delete(key); else back.add(key); P.redraw(); });
    const gaps = (text, i, hide) => P.esc(P.nice(text)).replace(/(poster|picture|Drawers|cabinet|CD player|classroom)/g, (w) => (hide
      ? `<span class="pv-hide-word${back.has(`${i}${w}`) ? " is-back" : ""}"${t(`${i}${w}`, "Show the word")}>${w}</span>` : `<b>${w}</b>`));
    P.add(ch, "words", "Chant", n + 2, (ctx) => {
      const all = ctx.f >= n, hide = ctx.f === n + 1, upto = all ? n : ctx.f + 1;
      const pic = S.lines[Math.min(ctx.f, n - 1)][2];
      return `<article class="pv-slide pv-chant${hide ? " is-quiet" : ""}">
        ${P.pic(all ? S.image : art(pic))}
        <div class="pv-text">${P.kicker(hide ? "Sing it without looking" : S.title, hide ? "Đọc khi từ bị giấu" : S.titleVi)}
          <ol class="pv-scroll" data-hold>${S.lines.map(([en, v], i) => (i < upto ? `<li class="${!all && i === ctx.f ? "is-now" : ""}"><span>${gaps(en, i, hide)}</span>${P.vi(v)}</li>` : "")).join("")}</ol></div></article>`;
    }, (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }

  /* first sounds: a picture and three letters; which one does the word start with? */
  function soundSlides(P, ch) {
    const list = ch.L.sounds.list, letters = list.map((x) => x[0]);
    const trio = list.map((x, k) => { const s = [letters[k], letters[(k + 2) % letters.length], letters[(k + 5) % letters.length]]; return [...s.slice(k % 3), ...s.slice(0, k % 3)]; });
    const pick = choosing(P, (k) => list[k][0]);
    P.add(ch, "words", "First sounds", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [letter, word, img] = list[k];
      return `<article class="pv-slide pv-sound">
        ${P.pic(art(img))}
        <div class="pv-text">${P.kicker(`First sound ${k + 1} / ${list.length}`, "Âm đầu tiên")}
          <p class="pv-ask">Which letter does it start with?</p>${P.vi("Bắt đầu bằng chữ nào?")}
          ${pick(k, open, trio[k].map((c) => [c, c]), "is-letters")}
          ${open ? `<p class="pv-big${ctx.fresh ? " is-new" : ""}">${P.esc(letter)}, ${P.esc(letter)}, ${P.esc(word)}!</p>` : ""}</div></article>`;
    }, (f) => { const [letter, word] = list[Math.floor(f / 2)]; return f % 2 ? `${letter}. ${letter}. ${word}.` : word; });
  }

  /* the reading, a part at a time with its picture, then all of it on one page */
  function readingSlides(P, ch) {
    const R = ch.L.reading;
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-page">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${R.title} ${i + 1} / ${R.paras.length}`, R.titleVi)}
          <p class="pv-para">${P.esc(P.nice(p.en))}</p>${P.at(ctx, 1, P.vi(p.vi, "pv-vi pv-vi-big"))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-readall">${P.kicker("The whole text", "Cả bài đọc")}
        <p class="pv-call">${P.esc(P.nice(R.title))}</p>
        <ol class="sk-text">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol></article>`,
      () => R.paras.map((p) => p.en).join(" "));
  }

  /* after reading: what is in Hana's classroom? A tap brings a thing into the room, with the sentence that says so */
  const HERE = [["teacher", "a teacher", 1, "Our teacher is Ms. Sato."], ["bed", "a bed", -1], ["windows", "two windows", 2, "There are two windows and one door."],
    ["lion", "a lion", -1], ["computer", "a computer", 2, "We have a new computer and a new CD player."], ["sofa", "a sofa", -1],
    ["posters", "posters", 3, "Look at our posters!"], ["teddy", "a teddy bear", -1], ["girls", "three girls", 1, "In my group there are three girls and two boys."]];
  function roomSlides(P, ch) {
    const yes = HERE.map((x, k) => k).filter((k) => HERE[k][2] >= 0), order = [...yes], out = new Set();
    const t = P.tap((v) => { const k = Number(v); if (HERE[k][2] < 0) { out.add(k); P.redraw(); } else if (P.bring(order, k, show().pos.f)) show().next(); });
    P.add(ch, "check", "In Hana’s classroom?", order.length + 1, (ctx) => {
      const seen = order.slice(0, ctx.f), last = ctx.f ? HERE[order[ctx.f - 1]] : null;
      return `<article class="pv-slide pv-hana">${P.kicker("In Hana’s classroom?", "Lớp Hana có gì?")}
        <div class="sk-head"><p class="pv-call">${last ? `“${P.esc(last[3])}”` : "What is in Hana’s classroom?"}</p>${P.vi(last ? "Câu trong bài nói vậy." : "Trong lớp Hana có gì? Chạm vào hình.")}</div>
        <ul class="sk-things" data-hold>${HERE.map(([img, label, para], k) => { const on = seen.includes(k), no = out.has(k) || (ctx.f === order.length && para < 0);
          return `<li class="${on ? "is-in" : no ? "is-out" : ""}"${on || no ? "" : t(k)}><img src="${art(img)}" alt=""><span>${P.esc(label)}</span></li>`; }).join("")}</ul></article>`;
    }, (f) => (f ? HERE[order[f - 1]][3] : "What is in Hana’s classroom?"));
  }

  /* capital letters and full stops: three ways to write it, one is right */
  const WRITTEN = [["My classroom is big.", ["my classroom is big.", "My Classroom is big"]], ["Our teacher is Ms. Sato.", ["Our teacher is ms. sato.", "our teacher is Ms. Sato"]],
    ["Hana is in my class.", ["hana is in my class.", "Hana is in my class"]], ["We have a new computer.", ["we have a new computer", "We have a new Computer."]]];
  function capsSlides(P, ch) {
    const sets = WRITTEN.map(([right, wrong], k) => { const s = [right, ...wrong]; return [...s.slice(k % 3 + 1), ...s.slice(0, k % 3 + 1)]; });
    const pick = choosing(P, (k) => WRITTEN[k][0]);
    P.add(ch, "check", "Which is written well?", WRITTEN.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1;
      return `<article class="pv-slide pv-written">${P.kicker(`Which is written well? ${k + 1} / ${WRITTEN.length}`, "Câu nào viết đúng?")}
        <div class="sk-head"><p class="pv-call">Which one is written well?</p>${P.vi("Câu nào viết đúng? Nhớ chữ hoa và dấu chấm.")}</div>
        ${pick(k, open, sets[k].map((s) => [s, P.esc(s)]), "is-lines")}
        ${open ? `<p class="sk-why${ctx.fresh ? " is-new" : ""}">A big letter for the first word and for names. A full stop at the end.</p>${P.vi("Viết hoa chữ đầu câu và tên riêng. Cuối câu có dấu chấm.")}` : ""}</article>`;
    }, (f) => (f % 2 ? WRITTEN[Math.floor(f / 2)][0] : "Which one is written well?"));
  }

  /* how many: count, tap the number, then the sentence */
  function countSlides(P, ch) {
    const want = ["coat hooks", "computers", "windows", "girls", "pencil cases"];
    const rows = want.map((n) => ch.L.builder.rows.find((r) => r.q.includes(`[plain:${n}]`))).filter(Boolean);
    const pick = choosing(P, (k) => String(rows[k].count));
    P.add(ch, "check", "How many?", rows.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rows[k];
      return `<article class="pv-slide pv-count-slide">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`Count ${k + 1} / ${rows.length}`, "Đếm nào")}${P.chips(r.q)}${P.vi(r.qVi)}
          ${pick(k, open, ["2", "3", "4", "5"].map((v) => [v, v]), "is-letters")}
          ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}">${P.chips(r.a)}${P.vi(r.aVi)}</div>` : ""}</div></article>`;
    }, (f) => { const r = rows[Math.floor(f / 2)]; return K.sentence(f % 2 ? r.a : r.q); });
  }

  /* writing: choose the words together, then write the same lines with blanks */
  function writingSlides(P, ch) {
    const W = ch.L.writing, st = W.lines.map(() => 0);
    const t = P.tap((a) => { const [i, j] = a.split("|").map(Number); st[i] = j; P.redraw(); });
    const said = () => W.lines.map((l, i) => l.en.replace("___", l.options[st[i]])).join(" ");
    P.add(ch, "check", "Write about your classroom", 2, (ctx) => `<article class="pv-slide pv-writing">${P.kicker(W.title, W.titleVi)}
        <div class="sk-head"><p class="pv-call">${ctx.f ? "Now write yours!" : "Tap the words. Read your writing."}</p>${P.vi(ctx.f ? "Bây giờ em viết vào vở." : "Chạm để chọn từ rồi đọc to.")}</div>
        <ol class="sk-note" data-hold>${W.lines.map((l, i) => { const [a, b] = l.en.split("___"); return `<li><p>${P.esc(P.nice(a))}${ctx.f ? '<i class="sk-blank"></i>' : `<b>${P.esc(l.options[st[i]])}</b>`}${P.esc(P.nice(b))}</p>
          ${ctx.f ? "" : `<ul class="sk-pick is-small">${l.options.map((o, j) => `<li class="${st[i] === j ? "is-on" : ""}"${t(`${i}|${j}`)}>${P.esc(o)}</li>`).join("")}</ul>`}</li>`; }).join("")}</ol></article>`,
      (f) => (f ? "" : said()));
  }

  /* lost and found: I can't find it. Tap a place to look */
  const PLACES = ["under the bed", "on the shelf", "in the cabinet"];
  function findSlides(P, ch) {
    const B = ch.L.builder;
    const list = [[0, 0], [1, 1], [3, 2], [2, 0], [0, 1]].map((p) => ({ p, r: B.rows.find((x) => x.pick.join() === p.join()) })).filter((x) => x.r);
    const pick = choosing(P, (k) => String(list[k].p[1]));
    P.add(ch, "check", "Look for it", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, { p, r } = list[k];
      const lost = B.pickers[0].options[p[0]].image;
      return `<article class="pv-slide pv-find">${P.kicker(`Look for it ${k + 1} / ${list.length}`, "Tìm đồ")}
        <div class="sk-head">${P.chips(r.q)}${P.vi(r.qVi)}<img class="sk-lost" src="${lost}" alt=""></div>
        ${pick(k, open, PLACES.map((label, j) => [String(j), `<span class="sk-place at-${j}"><img src="${B.pickers[1].options[j].image}" alt="">${open && j === p[1] ? `<img class="sk-found" src="${lost}" alt="">` : ""}</span><span>${label}</span>`]), "is-places")}
        ${open ? `<div class="pv-answer${ctx.fresh ? " is-new" : ""}">${P.chips(r.a)}${P.vi(r.aVi)}</div>` : ""}</article>`;
    }, (f) => { const { r } = list[Math.floor(f / 2)]; return K.sentence(f % 2 ? r.a : r.q); });
  }

  /* the big review: what goes into Hana's school bag? A close-up and three names */
  function bagSlides(P, ch) {
    const items = U.collect.items;
    const names = items.map((w, k) => { const s = [w, items[(k + 3) % items.length], items[(k + 7) % items.length]].map((x) => String(P.nice(x.word))); return [...s.slice(k % 3), ...s.slice(0, k % 3)]; });
    const pick = choosing(P, (k) => String(P.nice(items[k].word)));
    P.add(ch, "check", "School bag", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k];
      return `<article class="pv-slide pv-bag">${P.kicker(`Pack the bag ${k + 1} / ${items.length}`, "Xếp cặp")}
        <figure class="pv-bag-pic${open ? " is-open" : ""}" style="--x:${30 + ((k * 37) % 40)}%;--y:${30 + ((k * 53) % 40)}%"><img src="${w.image}" alt=""></figure>
        <div class="pv-text"><p class="pv-ask">What’s this?</p>${P.vi(open ? w.vi : "Đây là gì?")}
          ${pick(k, open, names[k].map((s) => [s, P.esc(s)]))}
          <ol class="pv-packed" aria-label="In the bag">${items.map((x, i) => `<li class="${i < k || (i === k && open) ? "is-in" : ""}">${i < k || (i === k && open) ? `<img src="${x.image}" alt="">` : flower("pv-bud")}</li>`).join("")}</ol></div></article>`;
    }, (f) => (f % 2 ? items[Math.floor(f / 2)].word : ""));
  }

  window.PeaPresent.start({
    chapter: "Locker", chapterVi: "Tủ",
    big: "Pack the school bag", bigVi: "Xếp cặp đi học",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height on a paper panel beside its words */
    tints: ["sakura", "leaf", "indigo", "pencil", "plum", "wood", "sky"],
    bigTint: "ume",
    teams: [["Team Sakura", "Đội Hoa Anh Đào"], ["Team Fuji", "Đội Phú Sĩ"]],
    asks: { 1: ["What’s this?", "Đây là gì?"], 2: ["Near or far?", "Gần hay xa?"], 3: ["What’s this?", "Đây là gì?"], 4: ["What’s this?", "Đây là gì?"],
      5: ["Who or what?", "Ai hay cái gì?"], 6: ["How many?", "Mấy cái?"], 7: ["What’s this?", "Đây là gì?"] },
    scene: ["Look and ask", "Nhìn và hỏi"],
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "Wow! Everything is new!", titleVi: "Ồ! Cái gì cũng mới!", at: "78% 40%" },
      2: { image: "assets/img/cover-2.webp", title: "Is it here, or over there?", titleVi: "Ở đây hay ở đằng kia?", at: "78% 40%" },
      3: { image: "assets/img/cover-3.webp", title: "What’s on the classroom wall?", titleVi: "Trên tường lớp có gì nhỉ?", at: "78% 40%" },
      4: { image: "assets/img/cover-4.webp", title: "Shh! A lion is under the table!", titleVi: "Suỵt! Có sư tử dưới gầm bàn!", at: "78% 40%" },
      5: { image: "assets/img/cover-5.webp", title: "Come and meet Class 2A!", titleVi: "Vào làm quen lớp 2A nào!", at: "78% 40%" },
      6: { image: "assets/img/cover-6.webp", title: "Can you count them all?", titleVi: "Em đếm hết được không?", at: "78% 40%" },
      7: { image: "assets/img/cover-7.webp", title: "Oh no! Where is it?", titleVi: "Ôi không! Nó đâu rồi?", at: "78% 40%" },
      big: { image: "assets/img/cover-big.webp", title: "Ding dong! Pack your bag!", titleVi: "Reng reng! Xếp cặp thôi!", at: "78% 40%" },
    },
    intro: {
      title: ["Today’s plan", "Hôm nay mình học gì"],
      names: { nearfar: ["Near or far?", "Gần hay xa?"], sounds: ["First sounds", "Âm đầu"], room: ["Hana’s classroom", "Lớp của Hana"],
        caps: ["Write it well", "Viết cho đúng"], count: ["How many?", "Đếm nào"], findit: ["Look for it", "Tìm đồ"] },
      book: { chant: "chant", reading: "reading", writing: "writing" },
    },
    goals: {
      1: [["I can name six new things at school.", "Em gọi tên được sáu đồ mới ở trường."], ["I can say It’s a new … and They’re new …", "Em nói được It’s a new … và They’re new …"]],
      2: [["I can use this and that, these and those.", "Em dùng được this, that, these, those."], ["I can ask What’s this? and What are those?", "Em hỏi được What’s this? và What are those?"]],
      3: [["I can say what is in the classroom.", "Em nói được trong lớp có gì."], ["I can say the chant Look and see.", "Em đọc được bài vè Look and see."]],
      4: [["I can hear the first sound: p, l, d, g, a, s.", "Em nghe được âm đầu: p, l, d, g, a, s."], ["I can ask Is this a …?", "Em hỏi được Is this a …?"]],
      5: [["I can read about Hana’s classroom.", "Em đọc được bài về lớp của Hana."], ["I can write with big letters and full stops.", "Em viết được chữ hoa và dấu chấm."]],
      6: [["I can ask How many … are there?", "Em hỏi được How many … are there?"], ["I can write about my classroom.", "Em viết được về lớp mình."]],
      7: [["I can say I can’t find my …", "Em nói được I can’t find my …"], ["I can help: Look under, on or in.", "Em chỉ chỗ được: Look under, on, in."]],
    },
    review: {
      title: ["Seven lockers, all open!", "Bảy tủ đã mở hết!"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["My blossom chart: I can …", "Bảng hoa của em: em làm được …"],
      done: ["A flower for everyone!", "Mỗi bạn một bông hoa!"],
      doneImage: "assets/img/girl-case.webp",
    },
    kinds: {
      nearfar(P, ch) { floorSlides(P, ch); },
      chant(P, ch) { chantSlides(P, ch); },
      sounds(P, ch) { soundSlides(P, ch); },
      reading(P, ch) { readingSlides(P, ch); },
      room(P, ch) { roomSlides(P, ch); },
      caps(P, ch) { capsSlides(P, ch); },
      count(P, ch) { countSlides(P, ch); },
      writing(P, ch) { writingSlides(P, ch); },
      findit(P, ch) { findSlides(P, ch); },
      bag(P, ch) { bagSlides(P, ch); },
    },
    flow: {
      1: ["cover", "intro", "words:act", "board", "flash", "story", "structure", "grammar:quick", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:reveal", "structure", "grammar", "nearfar", "scene", "spin", "lesson-review"],
      3: ["cover", "intro", "words:listen", "chant", "missing", "structure", "grammar", "match", "lesson-review"],
      4: ["cover", "intro", "sounds", "words:zoom", "structure", "grammar", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "words-a", "reading", "room", "words-b", "structure", "grammar", "caps", "order", "yesno", "lesson-review"],
      6: ["cover", "intro", "words:spell", "structure", "grammar", "count", "writing", "teams", "lesson-review"],
      7: ["cover", "intro", "story", "words:act", "structure", "grammar:table", "findit", "peek", "lesson-review"],
      big: ["cover", "review-map", "review", "bag", "teams", "checks", "cando", "end"],
    },
    layouts: { default: { word: "flip" }, 1: { word: "stack" }, 3: { word: "flip", gram: "flip" }, 5: { word: "stack" }, 6: { word: "plain" } },
    end: "Every flower is open. Great work, everyone!", endVi: "Hoa đã nở hết. Các em làm tốt lắm!",
    home: "Sakura Classroom",
  });
})();
