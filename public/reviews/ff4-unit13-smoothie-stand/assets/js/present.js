/* The Smoothie Stand, Family and Friends 4 Unit 13: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is an order at Aunt Sue's stand; each order runs its own way.
   1 Making smoothies   hear each word before seeing it, the story (first scene, the rest, the whole story), what goes in
                        the smoothie?, the structure, quick lines, put the lines in order, mystery boxes
   2 Help me! Help him! every pronoun on one counter board, the structure, the grammar block by block, ask and answer,
                        say it from the Vietnamese, spin the wheel
   3 The boy who …      who or that? first, the phrases in extreme close-up, the structure, the rule as a pattern table,
                        the song, yes or no, guess the phrase
   4 -el and -il        read the two texts aloud and find the endings, then spell the words with gaps, the structure,
                        the rule as a pattern table, sort the cups (-el or -il?), match, what's missing
   5 Child Heroes       the reading first (before you read, one part at a time, the whole text), a spotlight peek,
                        the words out of the blur, who did it?, the structure, the grammar block by block, the bank questions, a flash game
   6 People who help    act the jobs out, listen and pick how they help (before any question about it), the structure,
                        quick lines, the interview, point to it, two teams
   Big blend            the order log (every lesson on one slide), one review slide per order, who or that?, mystery
                        boxes, what goes in the smoothie?, two teams, mixed questions, then the stand check
   Every order opens on a full-screen picture with an exciting title and today's menu (four picture quarters), ends with
   its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  /* ---------- slides the class answers on ----------
     A tap picks: a wrong pick goes grey and the class tries again, a right pick moves on. Next always shows the answer
     too. What was picked lives in S, so going back a slide keeps it. */
  const S = {};
  const show = () => window.PeaPresent.show;
  const state = (id, init = {}) => S[id] || (S[id] = Object.assign({ miss: [] }, init));
  function redraw(f) {
    const pos = show().pos;
    show().go(pos.i, f == null ? pos.f : f);
    const a = document.querySelector("#pvStage .pv-slide");
    if (a) a.classList.remove("enter-fwd", "enter-back");
  }
  const choice = (P, id, value, right, cls, html, label) => { const st = state(id), miss = st.miss.includes(value);
    return `<button type="button" class="${cls}${miss ? " is-miss" : ""}" data-ss="${P.esc(id)}" data-v="${P.esc(value)}"${right ? " data-ok" : ""}${miss ? " disabled" : ""}${label ? ` aria-label="${P.esc(label)}"` : ""}>${html}</button>`; };
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hear = (P, text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="ss-hear" data-ss-say="${P.esc(text)}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  const marked = (P, text, part) => { const t = P.nice(text), k = part ? t.toLowerCase().indexOf(P.nice(part).toLowerCase()) : -1;
    return k < 0 ? P.esc(t) : `${P.esc(t.slice(0, k))}<mark>${P.esc(t.slice(k, k + P.nice(part).length))}</mark>${P.esc(t.slice(k + P.nice(part).length))}`; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest ? e.target : null;
    const sayBtn = t && t.closest("[data-ss-say]");
    if (sayBtn) { window.PeaKit.say(sayBtn.dataset.ssSay, { rate: 0.8 }); return; }
    const pick = t && t.closest("[data-ss]");
    if (pick) {
      const st = state(pick.dataset.ss);
      if (pick.hasAttribute("data-ok")) { st.miss = []; show().next(); return; }
      st.miss.push(pick.dataset.v); redraw(); return;
    }
    const set = t && t.closest("[data-ss-set]");
    if (set) { const [id, key, v] = set.dataset.ssSet.split("|"); state(id)[key] = Number(v); redraw(set.dataset.f == null ? 0 : Number(set.dataset.f)); }
  });

  /* ---------- the unit's own slide: what goes in the smoothie? ---------- */
  function blender(P, ch) {
    const all = P.K.data.blender || [];
    const list = ch.big ? [all[1], all[4], all[3], all[2]].filter(Boolean) : all;
    if (!list.length) return;
    const { esc, nice } = P;
    P.add(ch, "check", "In the blender?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], id = `blend-${ch.big ? "b" : "l"}-${k}`, st = state(id);
      const many = /s$/.test(r.word), yes = many ? "Yes, they go in!" : "Yes, it goes in!", no = many ? "No, they don’t!" : "No, it doesn’t!";
      return `<article class="pv-slide pv-blender">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`What goes in the smoothie? ${k + 1} / ${list.length}`, "Cái gì cho vào sinh tố?")}
          <p class="pv-ask">${esc(nice(`${/s$/.test(r.word) ? "Do" : "Does"} ${r.word} go in the smoothie?`))}</p>${P.vi(`${r.vi[0].toUpperCase()}${r.vi.slice(1)} có cho vào sinh tố không?`)}
          ${open ? `<p class="ss-answer${r.goes ? " is-yes" : " is-no"}${ctx.fresh ? " is-new" : ""}">${esc(nice(answerOf(r))).replace(/\b(it|them)\b/, "<mark>$1</mark>")}</p>`
            : `<div class="ss-two">${choice(P, id, "yes", r.goes, "ss-big is-yes", esc(yes))}${choice(P, id, "no", !r.goes, "ss-big is-no", esc(no))}</div>
               <p class="ss-say">${st.miss.length ? "Not this time. Look again!" : "Tap the class’s answer."}</p>${P.vi(st.miss.length ? "Chưa đúng. Nhìn lại nhé!" : "Chạm vào câu trả lời của cả lớp.")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? P.K.plain(answerOf(r)) : `${/s$/.test(r.word) ? "Do" : "Does"} ${r.word} go in the smoothie?`; });
  }
  /* the answer says it for one thing and them for many (strawberries, lentils) */
  const answerOf = (r) => { const pr = /s$/.test(r.word) ? "them" : "it"; return r.goes ? `Yes! Put ${pr} in the blender.` : `No! Don’t put ${pr} in the blender!`; };

  /* ---------- the unit's own slide 2: who or that? a person or a thing ---------- */
  function whothat(P, ch) {
    const all = P.K.data.whothat || [];
    const list = ch.big ? all.slice(4, 8) : all.slice(0, 6);
    if (!list.length) return;
    const { esc, nice } = P;
    P.add(ch, "check", "who or that?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], id = `wt-${ch.big ? "b" : "l"}-${k}`, st = state(id);
      return `<article class="pv-slide pv-whothat">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`A person or a thing? ${k + 1} / ${list.length}`, "Người hay vật?")}
          <p class="pv-big is-mid ss-gap">This is ${esc(nice(r.thing))} ${open ? `<mark class="${ctx.fresh ? "is-new" : ""}">${esc(r.answer)}</mark>` : `<span class="ss-hole" aria-label="blank"></span>`} ${esc(nice(r.rest))}.</p>
          ${open ? P.vi(`Đây là ${r.vi}.`, "pv-vi pv-vi-big") : `<div class="ss-two">${["who", "that"].map((x) => choice(P, id, x, x === r.answer, `ss-big is-${x}`, `<b>${x}</b><span>${x === "who" ? "a person" : "a thing"} <span lang="vi">${x === "who" ? "người" : "vật"}</span></span>`)).join("")}</div>
            <p class="ss-say">${st.miss.length ? "Not this one. Is it a person or a thing?" : "who or that? Shout it, then tap!"}</p>${P.vi(st.miss.length ? "Chưa đúng. Đó là người hay vật?" : "who hay that? Hô to rồi chạm nhé!")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? `This is ${r.thing} ${r.answer} ${r.rest}.` : `This is ${r.thing}, blank, ${r.rest}. Who or that?`; });
  }

  /* ---------- Lesson 3: the song card (the words and the music are in the book) ---------- */
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const { esc, nice } = P;
    P.add(ch, "story", "Song", 1, () => { const st = state("song");
      return `<article class="pv-slide pv-song">
        ${P.pic("assets/img/song.webp")}
        <div class="pv-text">${P.kicker("Song", "Bài hát")}
          <p class="pv-big is-long">${esc(nice(G.title))}</p>${P.vi(G.titleVi, "pv-vi pv-vi-big")}
          <p class="ss-say">Student Book page ${esc(G.page)}. Sing along. Tap each word when you hear it.</p>${P.vi(`Mở sách trang ${G.page}. Hát theo và chạm vào từ khi em nghe thấy.`)}
          <div class="ss-pick">${G.listenFor.map((w, i) => `<button type="button" data-ss-set="song|w${i}|${st[`w${i}`] ? 0 : 1}" aria-pressed="${!!st[`w${i}`]}">${esc(nice(w))}</button>`).join("")}</div></div>
      </article>`; }, () => G.title);
  }

  /* ---------- Lesson 4: the two texts read aloud, then the sound cups ---------- */
  function readaloud(P, ch) {
    const T = ch.L && ch.L.texts;
    if (!T) return;
    const { esc, nice } = P;
    const mark = (s) => esc(nice(s)).replace(/\b(\w+?)(el|il)(s?)\b/g, "$1<mark>$2</mark>$3");
    T.forEach((t, k) => {
      P.add(ch, "story", `Read aloud: ${t.title}`, 2, (ctx) => `<article class="pv-slide pv-readaloud pv-read">
          ${P.pic(t.image)}
          <div class="pv-text">${P.kicker(`Read it aloud ${k + 1} / ${T.length}`, "Đọc to")}
            <p class="ss-title">${esc(nice(t.title))}</p>
            <p class="pv-bubble ss-text">${ctx.f ? mark(t.en) : esc(nice(t.en))}</p>
            ${ctx.f ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.vi(t.vi)}</div>` : `<p class="ss-say">Read it together. Which words end in -el or -il?</p>${P.vi("Cả lớp cùng đọc. Từ nào có đuôi -el hoặc -il?")}`}
            ${hear(P, t.en)}</div>
        </article>`, () => t.en);
    });
  }
  function soundsort(P, ch) {
    const C = ch.L && ch.L.sorter;
    if (!C) return;
    const { esc } = P, n = C.items.length;
    P.add(ch, "check", "Sound cups", n * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = C.items[k], id = `sort-${k}`, st = state(id);
      const [a, b] = it.word.split(it.answer);
      return `<article class="pv-slide pv-sort">
        ${P.pic(it.image)}
        <div class="pv-text">${P.kicker(`Sound cups ${k + 1} / ${n}`, "Cốc âm thanh")}
          <p class="pv-big is-mid ss-word">${esc(a)}${open ? `<mark class="${ctx.fresh ? "is-new" : ""}">${esc(it.answer)}</mark>` : `<span class="ss-hole" aria-label="blank"></span>`}${esc(b)}</p>
          ${open ? P.vi(it.vi, "pv-vi pv-vi-big") : `<div class="ss-two">${C.options.map((x) => choice(P, id, x, x === it.answer, "ss-cup", `<b>-${esc(x)}</b>`)).join("")}</div>
            <p class="ss-say">${st.miss.length ? "Not this cup. Try again!" : "Which cup? -el or -il?"}</p>${P.vi(st.miss.length ? "Chưa đúng. Thử lại nhé!" : "Cốc nào? -el hay -il?")}`}
          ${hear(P, it.word, "Hear the word", "Nghe từ")}</div>
      </article>`;
    }, (f) => C.items[Math.floor(f / 2)].word);
  }

  /* ---------- Lesson 5: the reading, then who did it? ---------- */
  function heroes(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const { esc, nice } = P;
    P.add(ch, "story", "Child Heroes: before you read", 2, (ctx) => `<article class="pv-slide pv-topic">
        ${P.pic("assets/img/word-hero.webp")}
        <div class="pv-text">${P.kicker("Before you read", "Trước khi đọc")}
          <p class="pv-ask">${esc(nice(R.topic))}</p>${P.vi(R.topicVi)}
          ${P.at(ctx, 1, `<div class="ss-ideas-box"><p class="ss-say">A hero … Which ideas are true? Tell a friend.</p>${P.vi("Một người anh hùng … Ý nào đúng? Nói với bạn nhé.")}
            <ul class="ss-ideas">${R.ideas.map(([en, im]) => `<li><img src="${esc(im)}" alt=""><span>${esc(nice(en))}</span></li>`).join("")}</ul></div>`)}</div>
      </article>`, (f) => (f === 0 ? R.topic : "A hero. Which ideas are true? Tell a friend."));
    R.paras.forEach((p, k) => {
      P.add(ch, "story", `Read: ${p.who} ${k % 2 + 1}`, 2, (ctx) => { const open = ctx.f === 1;
        return `<article class="pv-slide pv-post pv-read">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Child Heroes ${k + 1} / ${R.paras.length}`, "Những em nhỏ anh hùng")}
            <p class="ss-who"><b>${esc(p.who)}</b></p>
            <p class="pv-bubble ss-text">${open ? marked(P, p.en, p.key) : esc(nice(p.en))}</p>
            ${open ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.vi(p.vi)}</div>` : `<p class="pv-ask ss-q">What happened?</p>${P.vi("Chuyện gì đã xảy ra?")}`}
            ${hear(P, p.en, `Hear it`, `Nghe`)}</div>
        </article>`; }, () => p.en);
    });
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-wholetext">${P.kicker(R.title, R.titleVi)}
        <ol class="ss-paras">${R.paras.map((p) => `<li><img src="${esc(p.image)}" alt=""><div><p class="ss-name"><b>${esc(p.who)}</b></p><p>${esc(nice(p.en))}</p></div></li>`).join("")}</ol>
        <p class="ss-source">${esc(R.source)}</p>
      </article>`, () => R.paras.map((p) => p.en).join(" "));
  }
  function herocheck(P, ch) {
    const R = ch.L && ch.L.reading, list = (R && R.who) || [];
    if (!list.length) return;
    const { esc, nice } = P;
    const faces = [["Lin Hao", "assets/img/read-lin-2.webp"], ["Emilee", "assets/img/read-emilee-2.webp"]];
    P.add(ch, "check", "Who did it?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], id = `hero-${k}`, st = state(id);
      const p = R.paras.find((x) => x.who === r.answer && x.en.toLowerCase().includes(r.proof.toLowerCase())) || R.paras.find((x) => x.who === r.answer);
      return `<article class="pv-slide pv-herocheck">${P.kicker(`Who did it? ${k + 1} / ${list.length}`, "Ai đã làm điều đó?")}
        <div class="ss-head"><p class="pv-call">${esc(nice(r.line))}</p>${P.vi(r.vi)}</div>
        <ul class="ss-faces">${faces.map(([who, im]) => `<li>${open ? `<span class="ss-face${who === r.answer ? " is-right" : " is-off"}"><img src="${esc(im)}" alt=""><b>${esc(who)}</b></span>`
          : choice(P, id, who, who === r.answer, "ss-face", `<img src="${esc(im)}" alt=""><b>${esc(who)}</b>`)}</li>`).join("")}</ul>
        ${open ? `<p class="ss-proof${ctx.fresh ? " is-new" : ""}"><b>${esc(p.who)}:</b> ${marked(P, p.en, r.proof)}</p>`
          : `<p class="ss-hint">${st.miss.length ? `Not ${esc(st.miss[st.miss.length - 1])}. Read the text again.` : "Who did it? Find the words that show it."} <span lang="vi">${st.miss.length ? "Chưa đúng. Đọc lại bài nhé." : "Ai đã làm? Tìm câu chứng minh."}</span></p>`}
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? `${r.answer}. ${r.proof}.` : r.line; });
  }

  /* ---------- Lesson 6: listen and pick how they help; then the interview ---------- */
  function helpers(P, ch) {
    const list = ch.L && ch.L.listen, all = (ch.L && ch.L.listenOptions) || [];
    if (!list) return;
    const { esc, nice } = P, opts = [...all.slice(2), ...all.slice(0, 2)];   /* so the first answer is not the first picture */
    P.add(ch, "check", "Listen", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], id = `help-${k}`, st = state(id);
      return `<article class="pv-slide pv-helpers">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`Listen ${k + 1} / ${list.length}`, "Nghe")}
          <p class="pv-ask">How does ${esc(r.who)} help?</p>${P.vi(`${r.vi} giúp đỡ như thế nào?`)}
          ${hear(P, r.line, `Hear ${r.who}`, `Nghe ${r.vi}`)}
          <ul class="ss-cards">${opts.map((x) => { const right = x.word === r.help, html = `<img src="${esc(x.image)}" alt=""><b>${esc(nice(x.word))}</b>`;
            return `<li>${open ? `<span class="ss-card${right ? " is-right" : " is-off"}">${html}</span>` : choice(P, id, x.word, right, "ss-card", html)}</li>`; }).join("")}</ul>
          ${open ? `<p class="pv-bubble ss-line-said${ctx.fresh ? " is-new" : ""}">${esc(nice(r.line))}</p>${P.vi(r.lineVi)}`
            : `<p class="ss-say">${st.miss.length ? "Not this one. Listen again!" : "Listen, then pick a picture."}</p>${P.vi(st.miss.length ? "Chưa đúng. Nghe lại nhé!" : "Nghe rồi chọn một bức tranh.")}`}</div>
      </article>`;
    }, (f) => list[Math.floor(f / 2)].line);
  }
  function interview(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const { esc, nice } = P, id = "interview", init = { job: 0, because: 0 };
    const pick = (st, key, list, label) => `<div class="ss-pick" role="group" aria-label="${label}">${list.map((x, i) => `<button type="button" data-ss-set="${id}|${key}|${i}" aria-pressed="${st[key] === i}">${esc(nice(x))}</button>`).join("")}</div>`;
    const lines = (st) => { const J = W.jobs[st.job];
      return [["What do you do?", `I’m ${J.a}.`], ["Do you wear a uniform?", J.uniform ? "Yes, I do." : "No, I don’t."], ["Who do you help?", `I help ${J.help}.`], ["Do you like your job?", `Yes! I like my job because ${W.because[st.because]}.`]]; };
    P.add(ch, "check", "Interview", 2, (ctx) => { const st = state(id, init), J = W.jobs[st.job], L4 = lines(st);
      return `<article class="pv-slide pv-interview">
        ${P.pic(J.image)}
        <div class="pv-text">${P.kicker(W.title, W.titleVi)}
          ${pick(st, "job", W.jobs.map((j) => j.job), "Job")}${pick(st, "because", W.because, "because")}
          <ol class="ss-iv">${L4.map(([q, a], i) => `<li><p class="ss-iv-q">${esc(nice(q))}</p>${ctx.f || i === 0 ? `<p class="ss-iv-a">${esc(nice(a)).replace("because", "<mark>because</mark>")}</p>` : `<p class="ss-iv-a is-gap">…</p>`}</li>`).join("")}</ol>
          ${ctx.f ? `<p class="ss-say">Copy the interview into your notebook.</p>${P.vi("Chép bài phỏng vấn vào vở nhé.")}` : `<p class="ss-say">Ask and answer in pairs. Then write it.</p>${P.vi("Hỏi và trả lời theo cặp. Rồi viết lại.")}`}</div>
      </article>`; }, (f) => lines(state(id, init)).map(([q, a]) => `${q} ${a}`).join(" "));
  }

  window.PeaPresent.start({
    chapter: "Order", chapterVi: "Đơn",
    big: "Big blend", bigVi: "Xay sinh tố lớn",
    tints: ["mango", "berry", "kiwi", "grape", "peach", "lime"],
    bigTint: "deep",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["Which word?", "Từ nào?"],
      3: ["Who or what is it?", "Đó là ai hay cái gì?"],
      4: ["What’s this? -el or -il?", "Đây là gì? Đuôi -el hay -il?"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["Who is this?", "Đây là ai?"],
    },
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "Oh no! Where’s the lid?", titleVi: "Ôi không! Cái nắp đâu rồi?", at: "50% 45%" },
      2: { image: "assets/img/cover-2.webp", title: "Who wants a smoothie?", titleVi: "Ai muốn một ly sinh tố?", at: "50% 45%" },
      3: { image: "assets/img/cover-3.webp", title: "Who forgot the lid?", titleVi: "Ai đã quên đậy nắp?", at: "50% 45%" },
      4: { image: "assets/img/cover-4.webp", title: "A camel with a towel?!", titleVi: "Lạc đà vắt khăn tắm?!", at: "50% 45%" },
      5: { image: "assets/img/cover-5.webp", title: "Brave kids to the rescue!", titleVi: "Những em nhỏ dũng cảm ra tay!", at: "50% 40%" },
      6: { image: "assets/img/cover-6.webp", title: "Who helps us every day?", titleVi: "Ai giúp chúng ta mỗi ngày?", at: "50% 45%" },
      big: { image: "assets/img/cover-big.webp", title: "Lid on? Let’s blend!", titleVi: "Đậy nắp chưa? Xay nào!", at: "50% 50%" },
    },
    intro: { title: ["Today’s menu", "Hôm nay mình học gì"],
      names: { blender: ["What goes in?", "Cho gì vào?"], whothat: ["who or that?", "who hay that?"], soundsort: ["Sound cups", "Cốc âm thanh"], herocheck: ["Who did it?", "Ai đã làm?"] },
      book: { song: "song", readaloud: "reading", heroes: "reading", helpers: "listen", interview: "writing" } },
    goals: {
      1: [["I can name ten things for making a smoothie.", "Em gọi tên được mười thứ để làm sinh tố."],
        ["I can ask Can you help me, please?", "Em nhờ giúp được bằng Can you help me, please?"]],
      2: [["I can use me, you, him, her, it, us and them after a verb.", "Em dùng được me, you, him, her, it, us, them sau động từ."],
        ["I can say Give her a smoothie. Chop them.", "Em nói được Give her a smoothie. Chop them."]],
      3: [["I can join two ideas with who for people and that for things.", "Em nối được hai ý bằng who cho người và that cho vật."],
        ["I can sing This is the boy …", "Em hát được bài This is the boy …"]],
      4: [["I can read and spell words that end in -el and -il.", "Em đọc và viết được các từ có đuôi -el và -il."],
        ["I can read a short text aloud.", "Em đọc to được một đoạn văn ngắn."]],
      5: [["I can read two true stories about child heroes.", "Em đọc được hai câu chuyện có thật về những em nhỏ anh hùng."],
        ["I can say what they did: He carried them. She woke them up.", "Em kể được các bạn ấy đã làm gì: He carried them. She woke them up."]],
      6: [["I can ask Does she wear a uniform? and answer.", "Em hỏi và trả lời được Does she wear a uniform?"],
        ["I can write an interview with a helper.", "Em viết được một bài phỏng vấn người giúp đỡ."]],
    },
    review: {
      title: ["Order log: what we learned", "Sổ đơn hàng: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Stand check: I can …", "Kiểm tra quầy: em làm được …"],
      done: ["Smoothies for everyone!", "Sinh tố cho tất cả mọi người!"],
      doneImage: "assets/img/big-blend.webp",
    },
    teams: [["Mangoes", "Đội Xoài"], ["Strawberries", "Đội Dâu"]],
    flow: {
      1: ["cover", "intro", "words:listen", "story-a", "story-b", "story-all", "blender", "structure", "grammar:quick", "order", "mystery", "lesson-review"],
      2: ["cover", "intro", "board", "structure", "grammar", "chat", "recall", "spin", "lesson-review"],
      3: ["cover", "intro", "whothat", "words:zoom", "structure", "grammar:table", "song", "yesno", "guess", "lesson-review"],
      4: ["cover", "intro", "readaloud", "words:spell", "structure", "grammar:table", "soundsort", "match", "missing", "lesson-review"],
      5: ["cover", "intro", "heroes", "peek", "words:reveal", "herocheck", "structure", "grammar", "checks", "flash", "lesson-review"],
      6: ["cover", "intro", "words:act", "helpers", "structure", "grammar:quick", "interview", "find", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "whothat", "mystery", "blender", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { board: "flip", gram: "stack", chat: "flip" },
      3: { word: "flip", pattern: "stack" },
      4: { word: "stack", match: "flip" },
      5: { word: "flip", gram: "flip", quiz: "stack" },
      6: { word: "flip", quiz: "flip" },
    },
    kinds: {
      blender(P, ch) { return blender(P, ch); },       /* the unit's own: what goes in the smoothie? */
      whothat(P, ch) { return whothat(P, ch); },       /* the unit's own: who or that? */
      song(P, ch) { return song(P, ch); },             /* the song card */
      readaloud(P, ch) { return readaloud(P, ch); },   /* the phonics texts */
      soundsort(P, ch) { return soundsort(P, ch); },   /* the -el and -il sound cups */
      heroes(P, ch) { return heroes(P, ch); },         /* the reading: before, one part at a time, the whole text */
      herocheck(P, ch) { return herocheck(P, ch); },   /* who did it? */
      helpers(P, ch) { return helpers(P, ch); },       /* the listening */
      interview(P, ch) { return interview(P, ch); },   /* the writing */
    },
    end: "The lid is on, the smoothies are ready. Thank you, helpers!", endVi: "Nắp đã đậy, sinh tố đã xong. Cảm ơn các bạn nhỏ giúp việc!",
    home: "The Smoothie Stand",
  });
})();
