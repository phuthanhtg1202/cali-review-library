/* Octopus Swap Shop, Family and Friends 3 Unit 3: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each cubby opens in its own way (words, grammar, practice, game):
   1 Turn it on      the story first, devices in close-up, the power switches (tap a device), the rest out of the blur,
                     quick grammar, yes or no, guess the word (the teacher picks the letters)
   2 Whose is it?    all the words on one board, whose thing is it? (my, your, our, their), grammar built block by block,
                     ask and answer, two teams
   3 Can you help?   act the requests out, the patterns as tables, the book's song, more requests, make a sentence,
                     mystery boxes
   4 Star sounds     hear each word first, hear and pick the spelling, the ar pattern, the star chant, peek
   5 My collection   words out of the blur, the class project read card by card, who is it?, quick grammar, match,
                     odd one out, a flash game
   6 Shop interview  the radio (listen and pick), question words, punctuation marks, write my collection, spell the marks,
                     say it in English, what's missing
   Return desk       every cubby, whose thing?, two teams, mixed questions, the can-do list and the badge
   The unit's own kinds: power, swap, song, sounds, chant, reading, radio, punct, writing; today's plan, the lesson
   reviews, the unit review and the can-do list are the kit's. Every picture and icon is a file (ART-PROMPTS.md); nothing is drawn in code. */
(() => {
  const U = window.PEA_UNIT, K = window.PeaKit;
  const img = (n) => `assets/img/${n}.webp`;
  const icon = (n, cls = "") => `<img class="ic${cls ? ` ${cls}` : ""}" src="${img(`ic-${n}`)}" alt="">`;
  const E = (s) => K.esc(K.nice(s));

  /* the can-do lines: the last slide of each lesson and the Return desk tick them */
  const CAN = {
    1: [["I can name six devices.", "Em gọi tên được sáu thiết bị."], ["I can say turn on and turn off.", "Em nói được bật và tắt."]],
    2: [["I can say my, your, our and their.", "Em nói được của mình, của bạn, của chúng mình, của họ."], ["I can ask Can I …?", "Em xin phép được bằng Can I …?"]],
    3: [["I can ask for help with Can you …?", "Em nhờ giúp được bằng Can you …?"], ["I ask before I use things.", "Em hỏi trước khi dùng đồ."]],
    4: [["I can read ar words.", "Em đọc được từ có âm ar."]],
    5: [["I can read about collections.", "Em đọc được bài về bộ sưu tập."], ["I can say what I collect.", "Em nói được em sưu tầm gì."]],
    6: [["I can ask What do you collect?", "Em hỏi được bạn sưu tầm gì."], ["I can use , . and ?", "Em dùng đúng dấu , . và ?"]],
  };

  /* ---------- small state for the tappable slides ---------- */
  const tapped = {};                                        /* id -> Set of values tapped */
  const set = (id) => tapped[id] || (tapped[id] = new Set());
  const opts = (id, list, answer, open, cls = "") => `<div class="pv-pick ${cls}" data-pick-set="${id}">${list.map((o) => {
    const hit = set(id).has(o) || (open && o === answer);
    return `<button type="button" data-pick="${E(o)}" data-ok="${o === answer ? 1 : 0}" class="${hit ? (o === answer ? "is-right" : "is-wrong") : ""}">${E(o)}</button>`;
  }).join("")}</div>`;
  const toggle = (id, key, html, cls = "") => `<button type="button" class="${cls}${set(id).has(key) ? " is-on" : ""}" data-toggle="${id}" data-key="${E(key)}">${html}</button>`;
  document.addEventListener("click", (e) => {
    const p = e.target.closest && e.target.closest("[data-pick]");
    if (p) { const box = p.closest("[data-pick-set]"); set(box.dataset.pickSet).add(p.dataset.pick); p.classList.add(p.dataset.ok === "1" ? "is-right" : "is-wrong"); return; }
    const t = e.target.closest && e.target.closest("[data-toggle]");
    if (t) { const s = set(t.dataset.toggle), k = t.dataset.key; if (s.has(k)) s.delete(k); else s.add(k); t.classList.toggle("is-on", s.has(k)); }
  });
  const head = (P, en, viText, call, callVi, fresh) => `<div class="pv-check-head">${P.kicker(en, viText)}<p class="pv-call${fresh ? " is-new" : ""}">${E(call)}</p>${P.vi(callVi)}</div>`;
  const lessonsOf = (P) => P.CHAPTERS.filter((c) => !c.big);

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-cw]");
    if (!b) return;
    set("arwords").add(b.dataset.cw); b.classList.add(b.dataset.ok === "1" ? "is-hit" : "is-miss");
  });

  const cover = (n, title, titleVi) => ({ image: img(`cover-${n}`), title, titleVi, at: "50% 45%" });

  window.PeaPresent.start({
    chapter: "Cubby", chapterVi: "Ngăn",
    big: "Return desk", bigVi: "Quầy trả đồ",
    tints: ["t1", "t2", "t3", "t4", "t5", "t6"],
    bigTint: "desk",
    calm: true,
    immersive: true,
    icons: {
      cross: icon("cross", "ki"), check: icon("check", "ki"), star: icon("star", "ki"), ear: icon("ear", "ki"), hand: icon("hand", "ki"), box: icon("box", "ki"),
      passage: icon("book"), "plan-words": icon("words"), "plan-story": icon("story"), "plan-grammar": icon("steps"), "plan-song": icon("song"),
      "plan-reading": icon("book"), "plan-listen": icon("listen"), "plan-writing": icon("write"), "plan-goals": icon("check"), "plan-play": icon("games"),
    },
    covers: {
      1: cover(1, "Who pressed the button?", "Ai bấm nút thế?"),
      2: cover(2, "Hey, that’s my camera!", "Này, máy ảnh của mình mà!"),
      3: cover(3, "Help! The box is too heavy!", "Giúp với! Cái hộp nặng quá!"),
      4: cover(4, "A shark in a car?!", "Cá mập ngồi ô tô á?!"),
      5: cover(5, "Fifty stickers?!", "Năm mươi hình dán ư?!"),
      6: cover(6, "Breaking news at the Swap Shop!", "Tin nóng ở cửa hàng!"),
      big: { image: img("cover-big"), title: "Who borrowed what?", titleVi: "Ai đã mượn gì?", at: "50% 45%" },
    },
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["Whose is it?", "Của ai?"],
      3: ["What do they ask?", "Các bạn nhờ gì?"],
      4: ["Say the ar sound!", "Đọc âm ar!"],
      5: ["What do they collect?", "Các bạn sưu tầm gì?"],
      6: ["What’s the word?", "Từ này là gì?"],
    },
    teams: [["Octopus", "Đội Bạch Tuộc"], ["Shells", "Đội Vỏ Sò"]],
    /* today's plan (the kit's four picture quarters) lists the lesson's parts from the flow below */
    intro: {
      title: ["Today’s plan", "Hôm nay mình học gì"],
      names: {
        power: ["Power switches", "Công tắc"], swap: ["Whose is it?", "Của ai?"], sounds: ["Hear and spell", "Nghe và đánh vần"],
        punct: ["Which mark?", "Dấu nào?"], peek: ["Peek", "Nhìn hé"],
      },
      book: { song: "song", chant: "chant", reading: "reading", radio: "listen", writing: "writing" },
    },
    goals: CAN,
    review: {
      title: ["Return desk: what we learned", "Quầy trả đồ: mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["I can …", "Em làm được …"],
      done: ["Great shopkeeping! The shop is open!", "Giỏi lắm! Cửa hàng mở cửa rồi!"],
      doneImage: img("badge"),
    },
    flow: {
      1: ["cover", "intro", "story", "words-a:zoom", "power", "words-b:reveal", "structure", "grammar:quick", "yesno", "guess:pick", "lesson-review"],
      2: ["cover", "intro", "goals", "board", "swap", "structure", "grammar", "chat", "teams", "lesson-review"],
      3: ["cover", "intro", "words-a:act", "structure", "grammar:table", "song", "words-b", "order", "mystery", "lesson-review"],
      4: ["cover", "intro", "words:listen", "sounds", "structure", "grammar", "chant", "peek", "lesson-review"],
      5: ["cover", "intro", "words:reveal", "reading", "structure", "grammar:quick", "match", "odd", "flash", "lesson-review"],
      6: ["cover", "intro", "radio", "words-a", "structure", "grammar", "punct", "writing", "words-b:spell", "recall", "missing", "lesson-review"],
      big: ["cover", "review-map", "review", "power", "swap", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip" },
      2: { gram: "flip" },
      3: { word: "flip" },
      5: { quiz: "flip" },
      6: { gram: "flip" },
    },
    kinds: {
      /* lesson 1 and the big review: six devices wait on the shelf; a tap switches one on */
      power(P, ch) {
        const words = lessonsOf(P).find((c) => c.id === "1").words.slice(0, 6);
        const id = `power-${ch.id}`;
        P.add(ch, "check", "Power switches", words.length + 1, (ctx) => `<article class="pv-slide pv-power">
            ${head(P, "Power switches", "Công tắc", "Turn on the …!", "Chọn một món rồi bật lên")}
            <ol class="power-row">${words.map((w, k) => {
              const on = set(id).has(w.word) || k < ctx.f;
              return `<li>${toggle(id, w.word, `<img class="dev" src="${w.image}" alt=""><span class="sw"><img class="off" src="${img("ic-power-off")}" alt=""><img class="on" src="${img("ic-power-on")}" alt=""></span><b>${E(w.word)}</b>`, `dev-btn${on ? " is-on" : ""}`)}</li>`;
            }).join("")}</ol></article>`, (f) => (f ? `Turn on ${words[f - 1].word.replace(/^an? /, "the ")}.` : ""));
      },
      /* whose thing is it? the class picks my, your, our or their */
      swap(P, ch) {
        const R = [
          { pic: "my-mp3", say: "I’m Mia. This is ___ MP3 player.", vi: "Mình là Mia. Đây là máy MP3 của mình.", a: "my" },
          { pic: "your-camera", say: "Ben, is this ___ camera?", vi: "Ben ơi, đây là máy ảnh của bạn à?", a: "your" },
          { pic: "our-computer", say: "We are Mia and Ben. This is ___ computer.", vi: "Bọn mình là Mia và Ben. Đây là máy tính của bọn mình.", a: "our" },
          { pic: "their-tv", say: "Look at Leo and Zoe. That is ___ TV.", vi: "Nhìn Leo và Zoe kìa. Kia là ti vi của họ.", a: "their" },
        ];
        const list = ch.big ? [R[3], R[2]] : R;
        P.add(ch, "check", "Whose is it?", list.length * 2, (ctx) => {
          const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
          return `<article class="pv-slide pv-swap">${P.pic(img(r.pic))}
            <div class="pv-text">${P.kicker(`Whose is it? ${k + 1} / ${list.length}`, "Của ai đấy?")}
              <p class="pv-prompt">${E(r.say).replace("___", open ? `<span class="pv-fill">${E(r.a)}</span>` : `<span class="pv-gap" aria-label="blank"></span>`)}</p>
              ${opts(`swap-${ch.id}-${k}`, ["my", "your", "our", "their"], r.a, open)}
              ${open ? P.vi(r.vi) : ""}</div></article>`;
        }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? r.say.replace("___", r.a) : ""; });
      },
      /* lesson 3: the book's song (page 26): tap each phrase when it is heard */
      song(P, ch) {
        const S = ch.L.song;
        P.add(ch, "story", "The song, page 26", 1, () => `<article class="pv-slide pv-song">
            ${head(P, "Song", "Bài hát", `Student Book page ${S.page}`, `Sách học sinh trang ${S.page}`)}
            <p class="pv-ask">Listen and tap the phrases you hear.</p>${P.vi("Nghe bài hát và chạm vào cụm từ em nghe thấy.")}
            <ul class="song-chips">${S.listenFor.map((t) => `<li>${toggle("song", t, `${icon("ear")}<span>${E(t)}</span>`, "song-chip")}</li>`).join("")}</ul></article>`);
      },
      /* lesson 4: hear a word, pick its spelling */
      sounds(P, ch) {
        const R = [["car", ["car", "cat", "cup"], "c"], ["star", ["stop", "star", "stir"], "st"], ["park", ["pork", "pack", "park"], "p"], ["shark", ["shark", "shack", "shirt"], "sh"], ["scarf", ["scar", "scarf", "soft"], "sc"]];
        P.add(ch, "check", "Hear and spell", R.length * 2, (ctx) => {
          const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [w, list] = R[k];
          const pic = ch.words.find((x) => x.word === w).image;
          return `<article class="pv-slide pv-sounds">
            ${head(P, `Hear and spell ${k + 1} / ${R.length}`, "Nghe và chọn", "Which word do you hear?", "Em nghe thấy từ nào?")}
            <div class="sound-row">${open ? `<img class="sound-pic" src="${pic}" alt="">` : `<span class="sound-ear">${icon("ear")}</span>`}
            ${opts(`sounds-${k}`, list, w, open, "is-big")}</div></article>`;
        }, (f) => R[Math.floor(f / 2)][0]);
      },
      /* lesson 4: the chant line by line, then all of it with the ar words to tap */
      chant(P, ch) {
        const S = ch.L.chant;
        S.lines.forEach(([en, viText], i) => P.add(ch, "story", `Chant line ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-chant no-pic"><div class="pv-text">
            ${P.kicker(`Chant ${i + 1} / ${S.lines.length}`, "Bài vè")}<p class="pv-big is-long">${E(en).replace(/(\w*ar\w*)/gi, '<em>$1</em>')}</p>
            ${ctx.f ? P.vi(viText, "pv-vi pv-vi-big") : ""}</div></article>`, () => en));
        P.add(ch, "story", "Tap the ar words", 1, () => `<article class="pv-slide pv-chant-all">
            ${head(P, "Chant", "Bài vè", "Tap every word with ar!", "Chạm vào mọi từ có âm ar")}
            <ol>${S.lines.map(([en], i) => `<li>${en.split(" ").map((t, j) => `<button type="button" class="cw${set("arwords").has(`${i}-${j}`) ? (/ar/i.test(t) ? " is-hit" : " is-miss") : ""}" data-cw="${i}-${j}" data-ok="${/ar/i.test(t) ? 1 : 0}">${E(t)}</button>`).join(" ")}</li>`).join("")}</ol></article>`,
        () => S.lines.map((l) => l[0]).join(" "));
      },
      /* lesson 5: the class project, taught card by card, then "who is it?" */
      reading(P, ch) {
        const R = ch.L.reading;
        P.add(ch, "story", "Before reading", 1, () => `<article class="pv-slide pv-before">
            ${head(P, "Reading", "Bài đọc", "What do the children collect? Guess!", "Đoán xem các bạn sưu tầm gì")}
            <ul class="idea-row">${R.ideas.map(([t, p]) => `<li>${toggle("ideas", t, `<img src="${p}" alt=""><b>${E(t)}</b>`, "idea")}</li>`).join("")}</ul></article>`);
        R.paras.forEach((p, i) => P.add(ch, "story", `Card ${i + 1}: ${p.who}`, 2, (ctx) => `<article class="pv-slide pv-read">
            ${P.pic(p.image)}
            <div class="pv-text">${P.kicker(`Card ${i + 1} / ${R.paras.length}`, "Đọc")}<p class="read-who">${E(p.who)}</p>
              <p class="read-en">${E(p.en)}</p>${ctx.f ? P.vi(p.vi, "pv-vi pv-vi-big") : ""}</div></article>`, () => p.en));
        P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-whole">
            ${P.kicker(R.title, R.titleVi)}
            <ol>${R.paras.map((p) => `<li><b>${E(p.who)}</b><p>${E(p.en)}</p></li>`).join("")}</ol>
            <p class="pv-vi">${E(R.source)}</p></article>`, () => R.paras.map((p) => p.en).join(" "));
        const names = R.paras.map((p) => p.who).filter((n) => !n.includes(" and "));
        R.who.forEach((q, i) => P.add(ch, "check", `Who is it? ${i + 1}`, 2, (ctx) => `<article class="pv-slide pv-who-q no-pic"><div class="pv-text">
            ${P.kicker(`Who is it? ${i + 1} / ${R.who.length}`, "Đó là ai?")}<p class="pv-prompt">${E(q.line)}</p>${P.vi(q.vi)}
            ${opts(`who-${i}`, names, q.answer, ctx.f === 1)}
            ${ctx.f ? `<p class="proof">${icon("check")}“${E(q.proof)}”</p>` : ""}</div></article>`, (f) => (f ? `${q.answer}. ${q.proof}` : q.line)));
      },
      /* lesson 6: the radio. Listen first, then pick the picture */
      radio(P, ch) {
        const N = ch.L.listening;
        P.add(ch, "story", "Listen and pick", N.clips.length * 2, (ctx) => {
          const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, c = N.clips[k], id = `radio-${k}`;
          return `<article class="pv-slide pv-radio">
            ${head(P, `Listening ${k + 1} / ${N.clips.length}`, "Nghe", "What does the child collect?", "Bạn ấy sưu tầm gì?")}
            <button type="button" class="radio-play" data-say="${E(c.say)}">${icon("listen")}<span>Play again</span></button>
            <div class="radio-opts" data-pick-set="${id}">${c.options.map((o) => `<button type="button" data-pick="${o}" data-ok="${o === c.answer ? 1 : 0}" class="${set(id).has(o) || (open && o === c.answer) ? (o === c.answer ? "is-right" : "is-wrong") : ""}"><img src="${img(o)}" alt=""><b>${o}</b></button>`).join("")}</div>
            ${open ? `<p class="radio-text">${E(c.say)}${P.vi(c.vi)}</p>` : ""}</article>`;
        }, (f) => N.clips[Math.floor(f / 2)].say);
      },
      /* lesson 6: which mark? */
      punct(P, ch) {
        const W = ch.L.writing;
        P.add(ch, "check", "Which mark?", W.marks.length * 2, (ctx) => {
          const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, m = W.marks[k], id = `mark-${k}`;
          return `<article class="pv-slide pv-punct no-pic"><div class="pv-text">
            ${P.kicker(`Which mark? ${k + 1} / ${W.marks.length}`, "Dấu nào?")}
            <p class="punct-line">${E(m.text)}<span class="pv-gap">${open ? m.mark : ""}</span>${m.after ? ` ${E(m.after)}` : ""}</p>
            ${opts(id, [",", ".", "?"], m.mark, open, "is-big")}
            ${open ? P.vi(m.vi, "pv-vi pv-vi-big") : ""}</div></article>`;
        }, (f) => (f % 2 ? "" : W.marks[Math.floor(f / 2)].text));
      },
      /* lesson 6: notes, then the sentences of "My collection" */
      writing(P, ch) {
        const W = ch.L.writing, C = W.choices;
        const pick = () => { const chosen = [...set("w-thing")].pop(); return { thing: C.thing.find((x) => x[0] === chosen) || C.thing[0], count: C.count[1], color: C.color[1] }; };
        P.add(ch, "story", "Write: notes", 1, () => `<article class="pv-slide pv-notes">
            ${head(P, "Writing", "Viết", "My collection: make your notes", "Bộ sưu tập của em: ghi chú")}
            <ul class="idea-row">${C.thing.map(([t, tv]) => `<li>${toggle("w-thing", t, `<img src="${img(t)}" alt=""><b>${E(t)}</b><span lang="vi">${E(tv)}</span>`, "idea")}</li>`).join("")}</ul></article>`);
        P.add(ch, "story", "Write: sentences", W.model.length + 1, (ctx) => {
          const v = pick();
          const vals = { thing: v.thing[0], count: v.count[0], color: v.color[0] };
          return `<article class="pv-slide pv-write">${P.pic(img(v.thing[0]))}
            <div class="pv-text">${P.kicker("Writing", "Viết")}
              <ol class="write-lines">${W.model.map((s, k) => (k < ctx.f || ctx.f === W.model.length ? `<li class="${k === ctx.f - 1 && ctx.fresh ? "is-new" : ""}">${E(K.fill(s, vals))}</li>` : `<li class="is-blank">${E(s).replace(/\{\w+\}/g, '<span class="pv-gap"></span>')}</li>`)).join("")}</ol>
              <p class="pv-ask">Now you write yours!</p>${P.vi("Bây giờ em viết bài của mình nhé!")}</div></article>`;
        }, (f) => { const v = pick(); return f ? K.fill(W.model[f - 1], { thing: v.thing[0], count: v.count[0], color: v.color[0] }) : ""; });
      },
    },
    end: "Everything is back. The shop is open!", endVi: "Trả hết đồ rồi. Cửa hàng mở cửa!",
    home: "Octopus Swap Shop",
  });
})();
