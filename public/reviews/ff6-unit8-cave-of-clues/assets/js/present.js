/* Cave of Clues, Family and Friends 6 Unit 8: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one chamber of the cave, and each chamber opens in its own way:
   1 The cave in the storm   the first story picture, close-ups of the phrases, the rest of the story, the whole story,
                             the structure, quick lines, first or then?, a flash game
   2 Mystery words           hear the first four words, odd one out, spell the rest, the structure, -able block by block,
                             say it from the Vietnamese, mystery boxes
   3 Which happened first?   the participles out of the dark, the structure, had + V3 block by block, first or then?,
                             put it in order, spin the wheel
   4 Had they …?             every picture on one board, the structure, hadn’t and Had …? as a pattern table, ask and
                             answer, yes or no, guess the word (the teacher picks the letters)
   5 The Nazca Lines         a spotlight peek, the interview (before reading, one answer a slide, the whole text),
                             act the words out, evidence or an idea?, the structure, quick lines, what’s missing
   6 Mystery tours           the first half out of the dark, match, close-ups of the rest, the tour advert (hear it, then
                             answer), the structure, the rule, its steps, two teams
   7 Visit Stonehenge!       hear each word first, the leaflet part by part, your own leaflet, the three-picture story,
                             the structure, the table, odd one out, guess the word
   8 Mysteries of the ancient world  every picture on one board, the song (listen for words, then fill the gaps), act the
                             words out, the structure, the grammar block by block, first or then?, the questions, a flash game
   The ancient chest         every chamber on one slide, one review slide per chamber, first or then?, mystery boxes, mixed
                             questions, two teams, then every symbol on the lid lights and the chest opens
   Every chamber opens on a full-screen picture with an exciting title and today's cave map (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const U = window.PeaKit.data;
  const show = () => window.PeaPresent.show;
  const next = () => show().next();

  /* ---------- the unit's own slide: first or then? Two clue stones; the class taps the thing that happened first ----------
     A wrong tap greys that stone out and the class tries again; a right tap (or Next) puts 1st and 2nd on the stones and
     shows the past perfect sentence. */
  function timeline(P, ch) {
    const list = (U.timelines || {})[ch.big ? "big" : ch.id] || [];
    if (!list.length) return;
    const { esc, nice } = P, M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2), r = list[k], swap = k % 2 === 1;
      const firstAt = swap ? "1" : "0"; if (arg === firstAt) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "First or then?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], swap = k % 2 === 1;
      const cards = [{ en: r.first, img: r.firstImg, first: true }, { en: r.then, img: r.thenImg, first: false }];
      if (swap) cards.reverse();
      return `<article class="pv-slide pv-timeline${open ? " is-open" : ""}">
        <div class="pv-tl-head"><p class="pv-call">${open ? "This happened first!" : "Which happened first?"}</p>${P.vi(open ? "Việc này xảy ra trước!" : "Việc nào xảy ra trước?")}</div>
        <ol class="pv-tl-stones"${open ? "" : " data-hold"}>${cards.map((c, j) => {
          const miss = M.of(k).has(String(j));
          return `<li class="pv-tl-stone${open ? (c.first ? " is-first" : " is-then") : ""}${miss ? " is-miss" : ""}"${open || miss ? "" : t(j, c.en)}>
            <img src="${esc(c.img)}" alt=""><p>${esc(nice(c.en))}</p>${open ? `<b class="pv-tl-tag${ctx.fresh && c.first ? " is-new" : ""}">${c.first ? "1st" : "2nd"}</b>` : ""}</li>`;
        }).join('<li class="pv-tl-gap" aria-hidden="true"></li>')}</ol>
        ${open ? `<p class="pv-tl-line${ctx.fresh ? " is-new" : ""}">${esc(nice(r.line))}</p>${P.vi(r.vi)}` : M.of(k).size ? P.vi("Chưa đúng. Thử lại nhé!") : ""}
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? r.line : `${r.first} ${r.then} Which happened first?`; });
  }

  /* ---------- Lesson 5, the reading: before you read, one answer a slide, then the whole interview ---------- */
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hear = (P, text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="cv-hear" data-cv-say="${P.esc(text)}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-cv-say]"); if (b) window.PeaKit.say(b.dataset.cvSay, { rate: 0.8 }); });

  function interview(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const { esc, nice } = P;
    P.add(ch, "story", "The interview: before you read", 2, (ctx) => `<article class="pv-slide pv-before">
        ${P.pic("assets/img/drawing.webp")}
        <div class="pv-text"><p class="pv-ask">${esc(nice(R.title))}</p>${P.vi(R.titleVi)}
          <p class="cv-say">${esc(nice(R.intro[0]))}</p>
          ${P.at(ctx, 1, `<div class="cv-qs"><p class="cv-say">What will he say? Guess with a friend.</p>${P.vi("Ông ấy sẽ nói gì? Đoán cùng bạn nhé.")}
            <ol>${R.parts.map((p) => `<li>${esc(nice(p.name))}</li>`).join("")}</ol></div>`)}</div>
      </article>`, (f) => (f === 0 ? R.intro[0] : "What will he say? Guess with a friend."));
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `Read: ${p.name}`, 2, (ctx) => `<article class="pv-slide pv-answer pv-read">
          ${P.pic(p.image)}
          <div class="pv-text"><p class="cv-q">Q: ${esc(nice(p.name))}</p>
            <p class="pv-bubble cv-a">A: ${esc(nice(p.en))}</p>
            ${ctx.f ? `<div class="${ctx.fresh ? "is-new" : ""}">${P.vi(p.vi)}</div>` : `<p class="cv-say">Find the answer to the question.</p>${P.vi(p.nameVi)}`}
            ${hear(P, `${p.name} ${p.en}`, "Hear the answer", "Nghe câu trả lời")}</div>
        </article>`, () => `${p.name} ${p.en}`);
    });
    P.add(ch, "story", "The whole interview", 1, () => `<article class="pv-slide pv-whole">
        <p class="pv-ask">${esc(nice(R.title))}</p>
        <ol class="cv-whole">${R.parts.map((p) => `<li><img src="${esc(p.image)}" alt=""><div><p class="cv-q">${esc(nice(p.name))}</p><p>${esc(nice(p.en))}</p></div></li>`).join("")}</ol>
      </article>`, () => R.parts.map((p) => `${p.name} ${p.en}`).join(" "));
  }
  /* evidence or an idea? the class taps We know or Maybe; a wrong tap goes grey */
  function evidence(P, ch) {
    const R = ch.L && ch.L.reading, list = (R && R.facts) || [];
    if (!list.length) return;
    const { esc, nice } = P, M = P.misses(), SIDE = { know: ["We know", "Chắc chắn", "evidence"], maybe: ["Maybe", "Có lẽ", "an idea"] };
    const t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if (arg === list[k].answer) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Evidence or an idea?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k];
      return `<article class="pv-slide pv-evidence">
        <div class="pv-ev-head"><p class="pv-call">${esc(nice(r.en))}</p>${P.vi(r.vi)}</div>
        <ul class="pv-ev-sides"${open ? "" : " data-hold"}>${Object.keys(SIDE).map((s) => { const miss = M.of(k).has(s);
          return `<li class="ev-${s}${open ? (s === r.answer ? " is-right" : " is-out") : ""}${miss ? " is-miss" : ""}"${open || miss ? "" : t(s, SIDE[s][0])}><b>${SIDE[s][0]}</b><span lang="vi">${SIDE[s][1]}</span></li>`; }).join("")}</ul>
        ${open ? `<p class="pv-verdict is-yes${ctx.fresh ? " is-new" : ""}">${r.answer === "know" ? "It’s a fact: there is evidence." : "It’s only an idea: nobody can prove it."}</p>${P.vi(r.answer === "know" ? "Đó là sự thật: có bằng chứng." : "Đó chỉ là phỏng đoán: không ai chứng minh được.")}` : M.of(k).size ? P.vi("Chưa đúng. Đọc lại nhé!") : ""}
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? (r.answer === "know" ? "We know. It's a fact." : "Maybe. It's only an idea.") : `${r.en} Do we know, or is it only an idea?`; });
  }

  /* ---------- Lesson 6, the listening: hear the advert first, then each question; a wrong pick goes grey ---------- */
  function tour(P, ch) {
    const Li = ch.L && ch.L.listening;
    if (!Li) return;
    const { esc, nice } = P, M = P.misses();
    P.add(ch, "story", "Listen: the advert", 1, () => `<article class="pv-slide pv-advert">
        ${P.pic(Li.image)}
        <div class="pv-text"><p class="pv-ask">${esc(nice(Li.title))}</p>${P.vi(Li.titleVi)}
          <p class="cv-say">${esc(Li.listen)}</p>${P.vi(Li.listenVi)}
          ${hear(P, Li.script, "Play the advert", "Nghe quảng cáo")}</div>
      </article>`, () => Li.script);
    const qs = Li.qs || [];
    const t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if (arg === qs[k].answer) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "The advert: questions", qs.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = qs[k];
      return `<article class="pv-slide pv-tourq">
        ${P.pic(Li.image)}
        <div class="pv-text"><p class="pv-ask">${esc(nice(r.q))}</p>${P.vi(r.qVi)}
          <ul class="cv-opts"${open ? "" : " data-hold"}>${r.options.map((o) => { const miss = M.of(k).has(o);
            return `<li class="${open ? (o === r.answer ? "is-right" : "is-out") : ""}${miss ? " is-miss" : ""}"${open || miss ? "" : t(o, o)}>${esc(nice(o))}</li>`; }).join("")}</ul>
          ${open ? "" : hear(P, Li.script, "Hear it again", "Nghe lại")}
          ${!open && M.of(k).size ? P.vi("Chưa đúng. Nghe lại nhé!") : ""}</div>
      </article>`;
    }, (f) => { const r = qs[Math.floor(f / 2)]; return f % 2 ? r.answer : r.q; });
    P.add(ch, "recap", "The tour details", Li.facts.length + 1, (ctx) => `<article class="pv-slide pv-facts">
        <p class="pv-ask">Mystery Tour: the details</p>${P.vi("Mystery Tour: thông tin")}
        <dl class="cv-facts">${Li.facts.map(([k, v, kv, vv], j) => `<div class="${j < ctx.f ? "is-open" : ""}${j === ctx.f - 1 && ctx.fresh ? " is-new" : ""}"><dt>${esc(k)} <span lang="vi">${esc(kv)}</span></dt><dd>${j < ctx.f ? `${esc(nice(v))} <span lang="vi">${esc(vv)}</span>` : "?"}</dd></div>`).join("")}</dl>
      </article>`, (f) => (f ? `${Li.facts[f - 1][0]} ${Li.facts[f - 1][1]}` : "Mystery Tour: the details"));
  }

  /* ---------- Lesson 7, the writing: the leaflet part by part, your own leaflet, the three-picture story ---------- */
  function leaflet(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const { esc, nice } = P, parts = W.leaflet;
    P.add(ch, "story", "The leaflet", parts.length, (ctx) => { const p = parts[ctx.f];
      return `<article class="pv-slide pv-leaflet">
        ${P.pic(p.image)}
        <div class="pv-text"><p class="cv-label">${esc(p.label)} <span lang="vi">${esc(p.labelVi)}</span></p>
          <p class="pv-bubble cv-a">${esc(nice(p.en))}</p>${P.vi(p.vi)}
          <ol class="cv-parts">${parts.map((x, j) => `<li class="${j < ctx.f ? "is-done" : j === ctx.f ? "is-now" : ""}">${esc(x.label)}</li>`).join("")}</ol></div>
      </article>`; }, (f) => parts[f].en);
    /* make your own: a tap picks the place, the history, the opening times and the price; the next step writes it */
    const st = { place: 0, history: 0, open: 0, price: 0 }, Pl = W.plan;
    const t = P.tap((arg) => { const [key, i] = String(arg).split(":"); st[key] = Number(i); P.redraw(); });
    const mine = () => [`Visit ${Pl.place[st.place][0]}!`, `It is thought that people made it ${Pl.history[st.history][0]}.`, `Open every day from ${Pl.open[st.open][0]}`, `Tickets cost ${Pl.price[st.price][0]}.`];
    P.add(ch, "check", "Your own leaflet", 2, (ctx) => `<article class="pv-slide pv-mine">
        <div class="cv-mine-pic"><img src="${esc(Pl.place[st.place][2])}" alt=""></div>
        <div class="pv-text"><p class="pv-ask">Make your own leaflet!</p>${P.vi("Tự làm tờ rơi nào!")}
          ${["place", "history", "open", "price"].map((key) => `<div class="cv-pick" data-hold>${Pl[key].map(([en], i) => `<span class="cv-key${st[key] === i ? " is-on" : ""}"${t(`${key}:${i}`, en)}>${esc(nice(en))}</span>`).join("")}</div>`).join("")}
          ${P.at(ctx, 1, `<div class="cv-mine-text">${mine().map((s) => `<p>${esc(nice(s))}</p>`).join("")}</div>`)}</div>
      </article>`, (f) => (f ? mine().join(" ") : "Make your own leaflet!"));
    const S = W.story;
    P.add(ch, "check", "A story from three pictures", S.model.length + 1, (ctx) => `<article class="pv-slide pv-three">
        <p class="pv-ask">${esc(S.title)}</p>${P.vi(S.titleVi)}
        <ol class="cv-three">${S.images.map((src, i) => `<li><img src="${esc(src)}" alt=""><b>${["First,", "Then,", "At last,"][i]}</b>${i < ctx.f ? `<p class="${i === ctx.f - 1 && ctx.fresh ? "is-new" : ""}">${esc(nice(S.model[i][0]))}</p>` : ""}</li>`).join("")}</ol>
        <p class="cv-useful">Useful words: ${S.useful.map((u) => `<b>${esc(u)}</b>`).join(" · ")}</p>
      </article>`, (f) => (f ? S.model[f - 1][0] : `${S.title}. Tell the story.`));
  }

  /* ---------- Lesson 8, the song: tap the words when you hear them, then fill each gap ---------- */
  function song(P, ch) {
    const S = ch.L && ch.L.song;
    if (!S) return;
    const { esc, nice } = P, heardW = new Set();
    const t = P.tap((arg) => { if (heardW.has(arg)) heardW.delete(arg); else heardW.add(arg); P.redraw(); });
    P.add(ch, "story", "Song", 1, () => `<article class="pv-slide pv-song">
        ${P.pic("assets/img/song.webp")}
        <div class="pv-text"><p class="pv-big is-long">${esc(nice(S.title))}</p>${P.vi(S.titleVi, "pv-vi pv-vi-big")}
          <p class="cv-say">Student Book page ${esc(S.page)}. Listen and sing. Tap each word when you hear it.</p>${P.vi(`Sách trang ${S.page}. Nghe, hát và chạm vào từ khi em nghe thấy.`)}
          <div class="cv-pick is-big" data-hold>${S.listenFor.map((w) => `<span class="cv-key${heardW.has(w) ? " is-on" : ""}"${t(w, w)}>${esc(w)}</span>`).join("")}</div>
          ${hear(P, S.lines.map((l) => l.line.replace("___", l.answer || "")).join(" "), "Hear our song lines", "Nghe lời bài hát")}</div>
      </article>`, () => S.title);
    const gaps = S.lines.filter((l) => l.answer), bank = gaps.map((l) => l.answer), M = P.misses();
    const opts = gaps.map((l, k) => { const other = bank[(k + 2) % bank.length]; return k % 2 ? [other, l.answer] : [l.answer, other]; });
    const g = P.tap((arg) => { const k = Math.floor(show().pos.f / 2); if (arg === gaps[k].answer) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Song: the missing words", gaps.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, l = gaps[k];
      return `<article class="pv-slide pv-gap">
        ${P.pic(l.image)}
        <div class="pv-text"><p class="pv-bubble cv-a">${open ? esc(nice(l.line)).replace("___", `<mark class="${ctx.fresh ? "is-new" : ""}">${esc(l.answer)}</mark>`) : esc(nice(l.line)).replace("___", '<span class="cv-gap">_____</span>')}</p>
          ${open ? "" : `<ul class="cv-opts" data-hold>${opts[k].map((o) => { const miss = M.of(k).has(o); return `<li class="${miss ? "is-miss" : ""}"${miss ? "" : g(o, o)}>${esc(o)}</li>`; }).join("")}</ul>`}
          ${!open && M.of(k).size ? P.vi("Chưa đúng. Thử lại nhé!") : ""}</div>
      </article>`;
    }, (f) => { const l = gaps[Math.floor(f / 2)]; return f % 2 ? l.line.replace("___", l.answer) : l.line.replace("___", "blank"); });
  }

  window.PeaPresent.start({
    chapter: "Chamber", chapterVi: "Gian hang",
    big: "The ancient chest", bigVi: "Chiếc rương cổ",
    calm: true,                                  /* fades only: nothing springs, pulses or flashes */
    immersive: true,                             /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    tints: ["torch", "moss", "clay", "lake", "sand", "cave", "chalk", "ember"],
    bigTint: "deep",
    rate: 0.8,
    asks: {
      1: ["What do the friends say?", "Các bạn nói gì?"],
      2: ["What’s the word?", "Từ này là gì?"],
      3: ["find → found. What’s the past participle?", "Phân từ quá khứ là gì?"],
      4: ["Had they …?", "Họ đã … chưa?"],
      5: ["What can you see in the desert?", "Em thấy gì trên sa mạc?"],
      6: ["What’s the word?", "Từ này là gì?"],
      7: ["What’s on the leaflet?", "Tờ rơi có gì?"],
      8: ["Which mystery is it?", "Đây là điều bí ẩn nào?"],
    },
    /* each chamber opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-4.webp", title: "Look out! The cave wall is coming down!", titleVi: "Coi chừng! Vách hang đang sập!", at: "50% 40%" },
      2: { image: "assets/img/artifact.webp", title: "What is this strange old thing?", titleVi: "Vật cổ lạ lùng này là gì?", at: "50% 45%" },
      3: { image: "assets/img/left.webp", title: "Oh no! The train had already left!", titleVi: "Ôi không! Tàu chạy mất rồi!", at: "50% 45%" },
      4: { image: "assets/img/pyramids.webp", title: "Had they invented trucks? No way!", titleVi: "Họ đã có xe tải chưa? Chưa đâu!", at: "50% 45%" },
      5: { image: "assets/img/drawing.webp", title: "Who drew a giant monkey in the desert?", titleVi: "Ai đã vẽ con khỉ khổng lồ trên sa mạc?", at: "50% 45%" },
      6: { image: "assets/img/tour-ad.webp", title: "Fly over a mystery!", titleVi: "Bay ngang một điều bí ẩn!", at: "50% 45%" },
      7: { image: "assets/img/stonehenge.webp", title: "Who built this circle of stones?", titleVi: "Ai đã xây vòng tròn đá này?", at: "50% 45%" },
      8: { image: "assets/img/song.webp", title: "Sing about ancient mysteries!", titleVi: "Hát về những bí ẩn cổ xưa!", at: "50% 45%" },
      big: { image: "assets/img/chest-closed.webp", title: "Can we open the ancient chest?", titleVi: "Mình có mở được chiếc rương cổ không?", at: "50% 50%" },
    },
    intro: { title: ["Today’s cave map", "Hôm nay mình học gì"],
      names: { timeline: ["First or then?", "Việc nào trước?"], interview: ["The interview", "Bài phỏng vấn"], evidence: ["Evidence or an idea?", "Bằng chứng hay phỏng đoán?"],
        tour: ["The tour advert", "Quảng cáo tour"], leaflet: ["The leaflet", "Tờ rơi du lịch"], song: ["The song", "Bài hát"] },
      book: { interview: "reading", tour: "listen", leaflet: "writing", song: "song" } },
    /* the can-do lines that the unit review ticks, one chamber at a time */
    goals: {
      1: [["I can tell the story of the cave and the treasure chest.", "Em kể được câu chuyện về hang động và rương báu vật."],
        ["I can say Let’s …, Look out! and It looks like …", "Em nói được Let’s …, Look out! và It looks like …"]],
      2: [["I can name eight mystery words.", "Em gọi tên được tám từ về điều bí ẩn."],
        ["I can make adjectives with -able: comfortable, usable.", "Em tạo được tính từ với -able: comfortable, usable."]],
      3: [["I can say which thing happened first with had + past participle.", "Em nói được việc nào xảy ra trước với had + V3."],
        ["I can join two past things with when, after and before.", "Em nối được hai việc trong quá khứ với when, after, before."]],
      4: [["I can say hadn’t and ask Had …?", "Em nói được hadn’t và hỏi Had …?"],
        ["I can answer Yes, I had. or No, I hadn’t.", "Em trả lời được Yes, I had. hoặc No, I hadn’t."]],
      5: [["I can read an interview about the Nazca Lines.", "Em đọc được bài phỏng vấn về các đường Nazca."],
        ["I can tell a fact from an idea.", "Em phân biệt được sự thật và phỏng đoán."]],
      6: [["I can listen for the details of a tour advert.", "Em nghe được thông tin trong quảng cáo tour."],
        ["I can say why something is mysterious.", "Em nói được vì sao một điều gì đó bí ẩn."]],
      7: [["I can read and write a tourist leaflet.", "Em đọc và viết được một tờ rơi du lịch."],
        ["I can tell a story with First, Then and At last.", "Em kể được chuyện với First, Then và At last."]],
      8: [["I can sing Mysteries of the ancient world.", "Em hát được bài Mysteries of the ancient world."],
        ["I can use had, hadn’t and -able in one unit quiz.", "Em dùng được had, hadn’t và -able trong bài đố cả bài."]],
    },
    review: {
      title: ["The cave map: what we learned", "Bản đồ hang: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Symbols on the lid: I can …", "Ký hiệu trên nắp rương: em làm được …"],
      done: ["The ancient chest is open!", "Chiếc rương cổ đã mở!"],
      doneImage: "assets/img/chest-open.webp",
    },
    teams: [["Torches", "Đội Đèn pin"], ["Ropes", "Đội Dây thừng"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:zoom", "story-b", "story-all", "structure", "grammar:quick", "timeline", "flash", "lesson-review"],
      2: ["cover", "intro", "words-a:listen", "odd", "words-b:spell", "structure", "grammar", "recall", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:reveal", "structure", "grammar", "timeline", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "board", "structure", "grammar:table", "chat", "yesno", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "peek", "interview", "words:act", "evidence", "structure", "grammar:quick", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:reveal", "match", "words-b:zoom", "tour", "structure", "grammar-intro", "grammar-steps", "teams", "lesson-review"],
      7: ["cover", "intro", "words:listen", "leaflet", "structure", "grammar:table", "odd", "guess", "lesson-review"],
      8: ["cover", "intro", "board", "song", "words:act", "structure", "grammar", "timeline", "checks", "flash", "lesson-review"],
      big: ["cover", "review-map", "review", "timeline", "mystery", "checks", "teams", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", gram: "stack" },
      3: { word: "stack", gram: "flip" },
      4: { pattern: "flip", quiz: "stack" },
      5: { word: "flip", gram: "stack" },
      6: { word: "stack", quiz: "flip" },
      7: { word: "flip", pattern: "stack" },
      8: { word: "stack", gram: "flip" },
    },
    kinds: {
      timeline(P, ch) { timeline(P, ch); },     /* which happened first? two clue stones, tap the earlier one */
      interview(P, ch) { interview(P, ch); },   /* the Nazca interview, one answer at a time */
      evidence(P, ch) { evidence(P, ch); },     /* evidence or only an idea? */
      tour(P, ch) { tour(P, ch); },             /* the mystery tour advert */
      leaflet(P, ch) { leaflet(P, ch); },       /* plan the Stonehenge leaflet together */
      song(P, ch) { song(P, ch); },             /* the song, line by line */
    },
    end: "The chest is open, and every clue is solved. Great work, explorers!", endVi: "Rương đã mở và mọi manh mối đã được giải. Các nhà thám hiểm giỏi lắm!",
    home: "Cave of Clues",
  });
})();
