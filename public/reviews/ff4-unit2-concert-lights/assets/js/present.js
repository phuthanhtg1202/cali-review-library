/* Concert Lights, Family and Friends 4 Unit 2: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one act of the garden concert; each act runs its own way.
   1 The concert        the first photo of Amy's album, the words come out of the dark as the lights go up, the rest of the
                        album, the whole story, the structure, quick lines, odd one out, mystery boxes
   2 We had a concert   all the sentences on one board, the dark stage (tap a player, the spotlight comes on, say who played
                        what), the structure, the grammar block by block, sentences in order, two teams
   3 Last week          hear each time word before seeing it, Lucy's calendar (tap a day: when was it?), the structure,
                        the grammar as a pattern table, the song, yes or no, spin the wheel
   4 Long i, o and u    spell the words with gaps, the structure, the rule as a pattern table, the night chant with its
                        sounds marked, match, guess the word
   5 Music in the park  a spotlight peek, close-ups of the words, the poem verse by verse and whole, the poem questions,
                        the structure, quick lines, the bank questions, what's missing
   6 Can she play …?    act the words out, listen and pick (before any question about it), true or false, the structure,
                        the grammar block by block, ask and answer, double or not (-ing), a flash game
   Finale               the program (every act on one slide), one review slide per act, the dark stage, spin, two teams,
                        mixed questions, then every act is ticked and the stage is lit
   Every act opens on a full-screen picture with an exciting title and today's plan, ends with its own review, and every
   picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const show = () => window.PeaPresent.show;
  const next = () => show().next();
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hear = (P, text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="cl-hear" data-cl-say="${P.esc(P.K.plain(text))}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-cl-say]");
    if (b) { e.stopPropagation(); window.PeaKit.say(b.dataset.clSay, { rate: 0.8 }); }
  }, true);
  /* the text with some of its words marked */
  const marked = (P, text, parts) => {
    let out = P.esc(P.nice(text));
    (parts || []).filter(Boolean).forEach((p) => { const k = P.esc(P.nice(p)); out = out.replace(new RegExp(`(${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "i"), "<mark>$1</mark>"); });
    return out;
  };

  /* ---------- the unit's own slide: the dark stage ----------
     Four players stand in the dark. A tap on one switches on its spotlight, and the class says who played what
     (simple past); Next lights the next one. In the finale the same stage comes back. */
  const PLAYERS = [
    { who: "Mom", vi: "Mẹ", thing: "the piano", thingVi: "đàn piano", image: "assets/img/mom-piano.webp" },
    { who: "Amy", vi: "Amy", thing: "the violin", thingVi: "đàn vi-ô-lông", image: "assets/img/violin.webp" },
    { who: "Leo", vi: "Leo", thing: "the drums", thingVi: "trống", image: "assets/img/drums.webp" },
    { who: "Tom", vi: "Tom", thing: "the trumpet", thingVi: "kèn trumpet", image: "assets/img/tom-trumpet.webp" },
  ];
  function spotlight(P, ch) {
    const order = PLAYERS.map((_, i) => i), n = PLAYERS.length;
    const t = P.tap((arg) => { const f = show().pos.f, k = Number(arg); if (order.indexOf(k) < f) return; P.bring(order, k, f); next(); });
    const say = (p) => `${p.who} played ${p.thing}.`;
    P.add(ch, "check", "The dark stage", n + 1, (ctx) => {
      const lit = order.slice(0, ctx.f), last = lit[lit.length - 1], p = PLAYERS[last];
      return `<article class="pv-slide pv-darkstage">
        <div class="pv-text">
          <ul class="cl-stage" data-hold>${PLAYERS.map((x, k) => { const on = lit.includes(k);
            return `<li class="cl-player${on ? " is-on" : ""}${k === last && ctx.fresh ? " is-new" : ""}"${on ? "" : t(k, `Light up ${x.who}`)}><span class="cl-beam" aria-hidden="true"></span>
              <img src="${P.esc(x.image)}" alt=""><b>${P.esc(x.who)}</b></li>`; }).join("")}</ul>
          ${ctx.f === 0 ? `<p class="pv-ask">Who played what? Tap a player to switch on the light.</p>${P.vi("Ai đã chơi nhạc cụ gì? Chạm vào một bạn để bật đèn.")}`
            : `<p class="pv-ask cl-said">${P.esc(P.nice(say(p)))}</p>${P.vi(`${p.vi} đã chơi ${p.thingVi}.`)}`}</div>
      </article>`;
    }, (f) => (f === 0 ? "Who played what?" : say(PLAYERS[order[f - 1]])));
  }

  /* ---------- Lesson 3: Lucy's calendar. Tap a day with a note, then say when it was ---------- */
  function calendar(P, ch) {
    const Cl = ch.L && ch.L.calendar;
    if (!Cl) return;
    const ev = Cl.events, order = ev.map((_, i) => i), n = ev.length;
    const t = P.tap((arg) => { const f = show().pos.f, k = Number(arg), at = Math.floor(f / 2); if (order.indexOf(k) < at) return; P.bring(order, k, at); P.redraw(at * 2 + 1); });
    P.add(ch, "check", "Lucy’s calendar", n * 2 + 1, (ctx) => {
      if (ctx.f === n * 2) return `<article class="pv-slide pv-calwhole">${P.pic("assets/img/lucy-calendar.webp")}
          <div class="pv-text"><p class="pv-ask">Now tell a friend about Lucy’s month.</p>${P.vi("Giờ kể cho bạn nghe về tháng của Lucy.")}
          <ul class="cl-whens">${ev.map((e) => `<li><b>${P.esc(e.when)}</b> ${P.esc(P.nice(e.name))}</li>`).join("")}</ul></div></article>`;
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, e = ev[order[k]];
      const cells = [];
      for (let d = 1; d <= Cl.days; d++) {
        const j = ev.findIndex((x) => x.day === d), done = j >= 0 && order.indexOf(j) < k;
        cells.push(j >= 0 ? `<li class="cl-day has-ev${j === order[k] ? " is-now" : ""}${done ? " is-done" : ""}"${t(j, `Day ${d}`)}><b>${d}</b><span>${P.esc(P.nice(ev[j].name))}</span></li>`
          : `<li class="cl-day${d === Cl.today ? " is-today" : ""}"><b>${d}</b>${d === Cl.today ? "<span>Today</span>" : ""}</li>`);
      }
      return `<article class="pv-slide pv-calendar">
        <div class="cl-cal" data-hold><p class="cl-month">${P.esc(Cl.month)}</p><ol class="cl-grid">${cells.join("")}</ol></div>
        <div class="pv-text">${open ? `<img class="cl-evpic" src="${P.esc(e.image)}" alt="">` : ""}
          <p class="pv-ask">${open ? `<mark>${P.esc(P.nice(e.when))}</mark>` : `Today is the ${Cl.today}st. When was “${P.esc(P.nice(e.name))}”?`}</p>
          ${open ? `<p class="cl-line">${P.esc(P.nice(e.en))}</p>${P.vi(e.vi)}` : P.vi(`Hôm nay là ngày ${Cl.today}. “${e.nameVi}” là khi nào?`)}</div>
      </article>`;
    }, (f) => (f === n * 2 ? "Now tell a friend about Lucy’s month." : f % 2 ? ev[order[Math.floor(f / 2)]].en : `When was ${ev[order[Math.floor(f / 2)]].name}?`));
  }

  /* ---------- the book's parts ---------- */
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const on = new Set(), t = P.tap((arg) => { if (on.has(arg)) on.delete(arg); else on.add(arg); P.redraw(); });
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-song">
        ${P.pic(G.image)}
        <div class="pv-text"><p class="pv-big is-long">${P.esc(P.nice(G.title))}</p>${P.vi(G.titleVi, "pv-vi pv-vi-big")}
          <p class="cl-say">${P.esc(P.nice(G.note))}</p>${P.vi(G.noteVi)}
          <ul class="cl-taps" data-hold>${G.listenFor.map((w, i) => `<li class="${on.has(String(i)) ? "is-on" : ""}"${t(i, w)}>${P.esc(P.nice(w))}</li>`).join("")}</ul></div>
      </article>`, () => G.title);
  }
  function chant(P, ch) {
    const C = ch.L && ch.L.chant;
    if (!C) return;
    const lit = (s) => P.esc(P.nice(s)).replace(new RegExp(`\\b(${C.marks.join("|")})\\b`, "g"), "<mark>$1</mark>");
    P.add(ch, "story", "The night chant", 2, (ctx) => `<article class="pv-slide pv-chant">
        ${P.pic(C.image)}
        <div class="pv-text"><p class="pv-bubble cl-chant">${ctx.f ? lit(C.en) : P.esc(P.nice(C.en))}</p>
          ${ctx.f ? P.vi(C.vi) : `<p class="cl-say">Say it slowly. Then say it fast. Find long i, long o and long u.</p>${P.vi("Đọc chậm, rồi đọc nhanh. Tìm âm i dài, o dài và u dài.")}`}
          ${hear(P, C.en)}</div>
      </article>`, () => C.en);
  }
  function poem(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    P.add(ch, "story", "The poem: before you read", 2, (ctx) => `<article class="pv-slide pv-topic">
        ${P.pic(R.image)}
        <div class="pv-text"><p class="pv-ask">${P.esc(P.nice(R.topic))}</p>${P.vi(R.topicVi)}
          ${P.at(ctx, 1, `<ul class="cl-ideas"><li>music</li><li>food</li><li>lights</li><li>sounds</li></ul>`)}</div>
      </article>`, () => R.topic);
    R.paras.forEach((p) => {
      P.add(ch, "story", `Read: ${p.name}`, 2, (ctx) => `<article class="pv-slide pv-verse">
          ${P.pic(p.image)}
          <div class="pv-text"><p class="cl-verse-no">${P.esc(p.name)} / ${R.paras.length}</p>
            <p class="pv-bubble cl-verse">${ctx.f ? marked(P, p.en, [p.key]) : P.esc(P.nice(p.en))}</p>
            ${ctx.f ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.vi(p.vi)}</div>` : `<p class="cl-say">What can you see? What can you hear?</p>${P.vi("Em thấy gì? Em nghe gì?")}`}
            ${hear(P, p.en, "Hear the verse", "Nghe khổ thơ")}</div>
        </article>`, () => p.en);
    });
    P.add(ch, "story", "The whole poem", 1, () => `<article class="pv-slide pv-poem pv-read">
        <p class="cl-poem-title">${P.esc(P.nice(R.title))}</p>
        <ol class="cl-poem">${R.paras.map((p) => `<li><img src="${P.esc(p.image)}" alt=""><p>${P.esc(P.nice(p.en))}</p></li>`).join("")}</ol>
      </article>`, () => R.paras.map((p) => p.en).join(" "));
  }
  function poemqa(P, ch) {
    const R = ch.L && ch.L.reading, list = (R && R.match) || [];
    if (!list.length) return;
    const answers = list.map((m) => m.a);
    const M = P.misses(), t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if (arg === list[k].a) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Questions about the poem", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, m = list[k], miss = M.of(k);
      const others = answers.filter((a) => a !== m.a), opts = [others[k % others.length], m.a, others[(k + 2) % others.length]];
      return `<article class="pv-slide pv-poemqa">${P.kicker(`The poem ${k + 1} / ${list.length}`, "Câu hỏi bài thơ")}
        <p class="pv-ask">${P.esc(P.nice(m.q))}</p>${P.vi(m.vi)}
        <ul class="cl-opts" data-hold>${opts.map((a) => `<li class="${open ? (a === m.a ? "is-right" : "is-off") : miss.has(a) ? "is-miss" : ""}"${open || miss.has(a) ? "" : t(a, a)}>${P.esc(P.nice(a))}</li>`).join("")}</ul>
        ${open ? P.vi(m.aVi) : miss.size ? `<p class="cl-say">Not this one. Look at the poem again!</p>${P.vi("Chưa đúng. Đọc lại bài thơ nhé!")}` : ""}
      </article>`;
    }, (f) => { const m = list[Math.floor(f / 2)]; return f % 2 ? m.a : m.q; });
  }
  function radio(P, ch) {
    const Ls = ch.L && ch.L.listening;
    if (!Ls) return;
    const parts = Ls.parts, pics = [...parts.slice(2), ...parts.slice(0, 2)];
    const M = P.misses(), t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if (arg === parts[k].pick) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Listen and pick", parts.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = parts[k], miss = M.of(k);
      return `<article class="pv-slide pv-radio">${P.kicker(`Listen ${k + 1} / ${parts.length}`, "Nghe")}
        <div class="cl-radio-head"><p class="pv-ask">Listen. Which picture is it?</p>${P.vi("Nghe. Đó là bức tranh nào?")}${hear(P, r.en, `Play part ${k + 1}`, `Nghe đoạn ${k + 1}`)}</div>
        <ul class="cl-cards" data-hold>${pics.map((x) => `<li class="${open ? (x.pick === r.pick ? "is-right" : "is-off") : miss.has(x.pick) ? "is-miss" : ""}"${open || miss.has(x.pick) ? "" : t(x.pick, x.pick)}><img src="${P.esc(x.image)}" alt=""></li>`).join("")}</ul>
        ${open ? `<p class="pv-bubble cl-said${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(r.en))}</p>${P.vi(r.vi)}` : miss.size ? `<p class="cl-say">Not this one. Listen again!</p>${P.vi("Chưa đúng. Nghe lại nhé!")}` : ""}
      </article>`;
    }, (f) => parts[Math.floor(f / 2)].en);
    const checks = Ls.checks;
    const M2 = P.misses(), t2 = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if ((arg === "t") === checks[k].answer) { M2.clear(k); next(); } else M2.add(k, arg); });
    P.add(ch, "check", "True or false?", checks.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, c = checks[k], miss = M2.of(k);
      return `<article class="pv-slide pv-tf">${P.kicker(`True or false? ${k + 1} / ${checks.length}`, "Đúng hay sai?")}
        <p class="pv-call">${P.esc(P.nice(c.line))}</p>${P.vi(c.vi)}
        <ul class="cl-opts is-two" data-hold>${[["t", "True", "Đúng"], ["f", "False", "Sai"]].map(([v, en, vv]) => { const right = (v === "t") === c.answer;
          return `<li class="${open ? (right ? "is-right" : "is-off") : miss.has(v) ? "is-miss" : ""}"${open || miss.has(v) ? "" : t2(v, en)}>${en} <span lang="vi">${vv}</span></li>`; }).join("")}</ul>
        ${open && c.fix ? `<p class="cl-fix">${P.esc(P.nice(c.fix))}</p>` : ""}
      </article>`;
    }, (f) => { const c = checks[Math.floor(f / 2)]; return f % 2 ? `${c.answer ? "True" : "False"}. ${c.fix || ""}` : c.line; });
  }
  function ingsort(P, ch) {
    const Wr = ch.L && ch.L.writing;
    if (!Wr) return;
    const V = Wr.verbs;
    const M = P.misses(), t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if ((arg === "d") === V[k].double) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Double it or not?", V.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, v = V[k], miss = M.of(k);
      return `<article class="pv-slide pv-ing">${P.kicker(`Spelling ${k + 1} / ${V.length}`, "Chính tả")}
        <p class="cl-rule">${P.esc(P.nice(Wr.rule))}</p>
        <p class="pv-big cl-verb">${P.esc(v.base)} + ing</p>
        ${open ? `<p class="pv-big cl-ing${ctx.fresh ? " is-new" : ""}">${P.esc(v.ing)}</p><p class="cl-why">${P.esc(v.why)}</p>${P.vi(v.whyVi)}`
          : `<ul class="cl-opts is-two" data-hold>${[["d", "Double the last letter", "Gấp đôi chữ cuối"], ["p", "Just add -ing", "Chỉ thêm -ing"]].map(([x, en, vv]) => `<li class="${miss.has(x) ? "is-miss" : ""}"${miss.has(x) ? "" : t(x, en)}>${en} <span lang="vi">${vv}</span></li>`).join("")}</ul>`}
      </article>`;
    }, (f) => { const v = V[Math.floor(f / 2)]; return f % 2 ? v.ing : `${v.base} plus i n g`; });
    P.add(ch, "check", "Write it", 2, (ctx) => `<article class="pv-slide pv-write">${P.kicker("Write", "Viết")}
        <p class="pv-call">${P.esc(P.nice(Wr.frame))}</p>${P.vi(Wr.frameVi)}
        ${P.at(ctx, 1, `<div class="cl-model"><p class="pv-bubble">${marked(P, Wr.model, ["clapping", "tapping"])}</p>${P.vi(Wr.modelVi)}<p class="cl-say">Now write your own two sentences.</p>${P.vi("Giờ viết hai câu của em nhé.")}</div>`)}
      </article>`, (f) => (f ? Wr.model : Wr.frame));
  }

  window.PeaPresent.start({
    chapter: "Act", chapterVi: "Tiết mục",
    big: "Finale", bigVi: "Màn kết",
    tints: ["gold", "plum", "coral", "teal", "rose", "sky"],
    bigTint: "stage",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["What happened at the concert?", "Ở buổi hòa nhạc đã có chuyện gì?"],
      3: ["When was it?", "Chuyện đó xảy ra khi nào?"],
      4: ["Long i, long o or long u?", "i dài, o dài hay u dài?"],
      5: ["What can you see at the concert?", "Ở buổi hòa nhạc em thấy gì?"],
      6: ["Do you like it? Can you play it?", "Em có thích không? Em có biết chơi không?"],
    },
    /* each act opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-3.webp", title: "Is that a little guitar?!", titleVi: "Đó là cây ghi-ta nhỏ à?!", at: "50% 40%" },
      2: { image: "assets/img/audience-clapped.webp", title: "Who made the audience cheer?", titleVi: "Ai làm khán giả reo hò thế?", at: "50% 45%" },
      3: { image: "assets/img/lucy-calendar.webp", title: "What a busy month for Lucy!", titleVi: "Tháng này Lucy bận rộn quá!", at: "50% 45%" },
      4: { image: "assets/img/night-poem.webp", title: "What’s that cry in the night sky?", titleVi: "Tiếng kêu gì trên bầu trời đêm vậy?", at: "50% 40%" },
      5: { image: "assets/img/fireworks.webp", title: "Fireworks at a concert?!", titleVi: "Pháo hoa ở buổi hòa nhạc ư?!", at: "50% 40%" },
      6: { image: "assets/img/festival.webp", title: "Who can play the drums?", titleVi: "Ai biết chơi trống nào?", at: "50% 45%" },
      big: { image: "assets/img/finale-stage.webp", title: "Lights up for the finale!", titleVi: "Bật đèn cho màn kết nào!", at: "50% 45%" },
    },
    intro: { title: ["Tonight’s program", "Hôm nay mình học gì"],
      names: { spotlight: ["The dark stage", "Sân khấu tối"], calendar: ["Lucy’s calendar", "Lịch của Lucy"], poemqa: ["Questions about the poem", "Câu hỏi bài thơ"] },
      book: { song: "song", chant: "chant", poem: "reading", radio: "listen", ingsort: "writing" } },
    /* the can-do lines that the unit review ticks, one act at a time */
    goals: {
      1: [["I can name ten concert words.", "Em gọi tên được mười từ về buổi hòa nhạc."],
        ["I can say It isn’t a guitar. It’s a violin!", "Em nói được It isn’t a guitar. It’s a violin!"]],
      2: [["I can use had, was and were for the past.", "Em dùng được had, was và were để nói về quá khứ."],
        ["I can add -ed: played, clapped, tried.", "Em thêm được -ed: played, clapped, tried."]],
      3: [["I can say yesterday, last week and two weeks ago.", "Em nói được yesterday, last week và two weeks ago."],
        ["I can say when something happened.", "Em nói được chuyện đã xảy ra khi nào."]],
      4: [["I can hear long i, long o and long u.", "Em nghe ra âm i dài, o dài và u dài."],
        ["I can spell light, boat and blue.", "Em viết đúng light, boat và blue."]],
      5: [["I can read a poem about a concert.", "Em đọc được bài thơ về buổi hòa nhạc."],
        ["I can say the cymbals clang and the drums bang.", "Em nói được the cymbals clang và the drums bang."]],
      6: [["I can ask Can she play …? and Does she like …?", "Em hỏi được Can she play …? và Does she like …?"],
        ["I can spell clapping and stopping.", "Em viết đúng clapping và stopping."]],
    },
    review: {
      title: ["Tonight’s program: what we learned", "Chương trình tối nay: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Light check: I can …", "Kiểm tra đèn: em làm được …"],
      done: ["The whole stage is lit!", "Cả sân khấu đã sáng đèn!"],
      doneImage: "assets/img/hero.webp",
    },
    teams: [["Drums", "Đội Trống"], ["Violins", "Đội Vi-ô-lông"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:reveal", "story-b", "story-all", "structure", "grammar:quick", "odd", "mystery", "lesson-review"],
      2: ["cover", "intro", "board", "spotlight", "structure", "grammar", "order", "teams", "lesson-review"],
      3: ["cover", "intro", "words:listen", "calendar", "structure", "grammar:table", "song", "yesno", "spin", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "grammar:table", "chant", "match", "guess", "lesson-review"],
      5: ["cover", "intro", "peek", "words:zoom", "poem", "poemqa", "structure", "grammar:quick", "checks", "missing", "lesson-review"],
      6: ["cover", "intro", "words:act", "radio", "structure", "grammar", "chat", "ingsort", "flash", "lesson-review"],
      big: ["cover", "review-map", "review", "spotlight", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "stack", story: "flip" },
      2: { gram: "flip" },
      3: { word: "flip", pattern: "flip" },
      4: { word: "stack" },
      5: { word: "flip", quiz: "flip" },
      6: { word: "stack", gram: "stack" },
    },
    kinds: {
      spotlight(P, ch) { spotlight(P, ch); },   /* the unit's own slide: the dark stage, a spotlight per player */
      calendar(P, ch) { calendar(P, ch); },
      song(P, ch) { song(P, ch); },
      chant(P, ch) { chant(P, ch); },
      poem(P, ch) { poem(P, ch); },
      poemqa(P, ch) { poemqa(P, ch); },
      radio(P, ch) { radio(P, ch); },
      ingsort(P, ch) { ingsort(P, ch); },
    },
    end: "Every spotlight is on. Great concert, everyone!", endVi: "Mọi đèn đã sáng. Buổi hòa nhạc tuyệt lắm, các em!",
    home: "Concert Lights",
  });
})();
