/* Second Chance Depot, Family and Friends 5 Unit 5: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is a bay at the recycling depot; each bay opens in its own way.
   1 A bird in trouble    the first comic panel, act the phrases out, the rest of the comic, the whole comic, quick lines, ask and answer, what's missing
   2 What goes where?     half the words in close-up, WHICH BIN? (the depot's own game), spell the rest, the re- machine, the pattern table, odd one out, a peek game
   3 In the future        the words come out of the blur, the class votes will or won't, the structure, the grammar built block by block, yes or no, spin the wheel
   4 Our busy week        the fridge calendar day by day, hear each word first, the rule before its table, ask and answer, point to it, guess the word
   5 As good as new       every word on one board, old thing or new thing?, THE READING (guess first, card by card, the whole text, check the guesses), quick lines, recall, a flash game
   6 The Reuse Fair       act half the words, THE LISTENING (hear it, pick the picture, then put the fair in order), hear the rest, quick lines, the interview, two teams
   7 Give your garbage …  the structure first, the rule, spell the words, the steps, THE WRITING (read the poster, then build your own caption), put it in order, mystery boxes
   8 Reuse and recycle    every word on one board, THE SONG, close-ups, make a trash animal step by step, the grammar, match, guess the word
   The sorting line       the whole unit on one slide, one review slide per bay, which bin?, spin, two teams, mixed questions, the can-do list
   Every bay opens on a full-screen picture with an exciting title and today's plan, ends with its own review,
   and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const next = () => window.PeaPresent.show.next();
  const step = () => window.PeaPresent.show.pos.f;
  const say = (text) => window.PeaKit.say(text, { rate: 0.78 });
  const img = (name) => `assets/img/${name}.webp`;
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hearBtn = (attrs) => `<span class="sc-hear"${attrs}>${EAR}<span>Hear it <span lang="vi">Nghe</span></span></span>`;
  const task = (P, en, viText) => `<p class="sc-task">${P.esc(en)}</p>${P.vi(viText)}`;
  const U = () => window.PeaKit.data;
  const binById = (id) => U().bins.find((b) => b.id === id);

  /* ---------- the depot's own game: which bin? The teacher taps the bin the class says; a wrong bin goes grey ---------- */
  function sortit(P, ch) {
    const all = U().sort, list = ch.big ? all.slice(5, 10) : all.slice(0, 5), M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === list[k].bin) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Which bin?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, it = list[k], miss = M.of(k);
      return `<article class="pv-slide sc-sort">
        ${P.pic(it.image)}
        <div class="pv-text">${P.kicker(`Which bin? ${k + 1} / ${list.length}`, "Bỏ vào thùng nào?")}
          <p class="pv-ask">${P.esc(P.nice(it.word))}</p>${P.vi(it.vi)}
          <ul class="sc-bins" data-hold>${U().bins.map((b) => `<li class="b-${b.id}${open ? (b.id === it.bin ? " is-right" : " is-dim") : miss.has(b.id) ? " is-miss" : ""}"${open || miss.has(b.id) ? "" : t(b.id)}><b>${P.esc(b.name)}</b><span lang="vi">${P.esc(b.vi)}</span></li>`).join("")}</ul>
          ${open ? `<p class="sc-life">${P.esc(P.nice(it.life))}</p>${P.vi(it.lifeVi)}` : task(P, miss.size ? "Not that bin. Try again!" : "Which bin does it go in?", miss.size ? "Không phải thùng đó. Thử lại nhé!" : "Nó bỏ vào thùng nào?")}</div>
      </article>`;
    }, (f) => { const it = list[Math.floor(f / 2)]; return f % 2 ? `${it.word}: the ${binById(it.bin).name} bin. ${it.life}` : `Which bin for ${it.word}?`; });
  }

  /* Bay 2: the re- machine. Step 1 the verb alone; step 2 re- goes on; step 3 the sentence */
  function remaker(P, ch) {
    const R = ch.L && ch.L.remake;
    if (!R) return;
    R.forEach((r, k) => {
      P.add(ch, "words", `re- machine: ${r.word}`, 3, (ctx) => `<article class="pv-slide sc-remake">
          ${P.pic(r.image)}
          <div class="pv-text">${P.kicker(`The re- machine ${k + 1} / ${R.length}`, "Máy re-: thêm re- = làm lại")}
            <p class="sc-eq">${ctx.f ? '<span class="sc-re">re</span><span class="sc-op">+</span>' : ""}<span class="sc-base">${P.esc(r.base)}</span>${ctx.f ? `<span class="sc-op">=</span><span class="sc-word">${P.esc(r.word)}</span>` : ""}</p>
            ${ctx.f ? P.vi(r.vi) : task(P, "Put re- in front. What does it mean?", "Thêm re- ở đầu. Từ mới nghĩa là gì?")}
            ${ctx.f === 2 ? `<p class="sc-model">${P.esc(P.nice(r.model))}</p>${P.vi(r.modelVi)}` : ""}</div>
        </article>`, (f) => (f === 0 ? r.base : f === 1 ? `${r.base}. ${r.word}.` : r.model));
    });
  }

  /* Bay 3: will or won't? The class votes with hands; the teacher taps the side with more hands */
  const PREDICT = [
    ["People will live in space.", "Con người sẽ sống trong vũ trụ.", "space-home", "I think people will live in space.", "I don’t think people will live in space."],
    ["We will drive electric cars.", "Chúng ta sẽ lái ô tô điện.", "electric-car", "I think we will drive electric cars.", "I don’t think we will drive electric cars."],
    ["We will use plastic bags.", "Chúng ta sẽ dùng túi nhựa.", "plastic-shopping", "I think we will use plastic bags.", "I don’t think we will use plastic bags. We won’t use them!"],
    ["Robots will clean our houses.", "Rô-bốt sẽ dọn nhà cho chúng ta.", "robot-helper", "I think robots will clean our houses.", "I don’t think robots will clean our houses."],
  ];
  function predict(P, ch) {
    const vote = {};
    const t = P.tap((arg) => { vote[Math.floor(step() / 2)] = arg; P.redraw(); });
    P.add(ch, "check", "Will it happen?", PREDICT.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), [en, viText, pic, yes, no] = PREDICT[k], v = vote[k], open = ctx.f % 2 === 1;
      const think = v === "will" ? yes : v === "wont" ? no : "";
      return `<article class="pv-slide sc-predict">
        ${P.pic(img(pic))}
        <div class="pv-text">${P.kicker(`Will it happen? ${k + 1} / ${PREDICT.length}`, "Điều này sẽ xảy ra chứ?")}
          <p class="pv-ask">${P.esc(P.nice(en))}</p>${P.vi(viText)}
          <ul class="sc-vote" data-hold><li class="${v === "will" ? "is-on" : ""}"${t("will")}>Yes, it will! <span lang="vi">Sẽ xảy ra!</span></li><li class="${v === "wont" ? "is-on" : ""}"${t("wont")}>No, it won’t! <span lang="vi">Không đâu!</span></li></ul>
          ${open ? (think ? `<p class="sc-model">${P.esc(P.nice(think))}</p>` : task(P, "Say: I think … will … or I don’t think … will …", "Nói: I think … will … hoặc I don’t think … will …")) : task(P, "Hands up! Tap the side with more hands.", "Giơ tay! Chạm vào bên có nhiều bạn giơ tay hơn.")}</div>
      </article>`;
    }, (f) => (f % 2 ? "" : PREDICT[Math.floor(f / 2)][0]));
  }

  /* Bay 4: the fridge calendar, one day at a time; the class says the plan before it shows */
  const askFor = (d) => `What ${d.who === "I" ? "am I" : d.who === "We" ? "are we" : `is ${d.who}`} doing on ${d.day}?`;
  function calendar(P, ch) {
    const W = ch.L && ch.L.week;
    if (!W) return;
    P.add(ch, "words", "The club calendar", W.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), d = W[k], open = ctx.f % 2 === 1;
      return `<article class="pv-slide sc-cal">
        ${P.pic(d.image)}
        <div class="pv-text">${P.kicker(`The club calendar · ${d.day}`, `Lịch câu lạc bộ · ${d.dayVi}`)}
          <ol class="sc-week" aria-hidden="true">${W.map((x, i) => `<li class="${i === k ? "is-on" : i < k ? "is-done" : ""}">${P.esc(x.day.slice(0, 3))}</li>`).join("")}</ol>
          <p class="pv-ask">${open ? P.esc(P.nice(d.line)) : P.esc(askFor(d))}</p>
          ${open ? P.vi(d.vi) : task(P, "Look at the picture. Say the plan.", "Nhìn tranh. Nói kế hoạch.")}</div>
      </article>`;
    }, (f) => { const d = W[Math.floor(f / 2)]; return f % 2 ? d.line : askFor(d); });
  }

  /* Bay 5: old into new. Two pictures; the class says the made into sentence before it shows */
  const OLDNEW = [["old-tires", "tire-swing", "Old tires can be made into swings.", "Lốp xe cũ có thể làm thành xích đu."],
    ["plastic-bottles", "fleece-jacket", "Plastic bottles can be made into fleece jackets.", "Chai nhựa có thể làm thành áo khoác nỉ."],
    ["glass-jars", "jar-lamp", "Glass jars can be made into lamps.", "Lọ thủy tinh có thể làm thành đèn."],
    ["old-jeans", "jeans-bag", "Old jeans can be made into bags.", "Quần bò cũ có thể làm thành túi."]];
  function oldnew(P, ch) {
    P.add(ch, "check", "Old into new", OLDNEW.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), [a, b, en, viText] = OLDNEW[k], open = ctx.f % 2 === 1;
      return `<article class="pv-slide sc-oldnew">
        <div class="sc-pair"><figure class="sc-side"><span class="sc-label">OLD</span><img src="${img(a)}" alt=""></figure><span class="sc-arrow" aria-hidden="true">→</span>
          <figure class="sc-side${open ? " is-new" : " is-wait"}"><span class="sc-label is-new">NEW</span>${open ? `<img src="${img(b)}" alt="">` : '<div class="sc-q" aria-hidden="true">?</div>'}</figure></div>
        <div class="sc-under">${P.kicker(`Old into new ${k + 1} / ${OLDNEW.length}`, "Đồ cũ thành đồ mới")}
          ${open ? `<p class="sc-model">${P.esc(P.nice(en))}</p>${P.vi(viText)}` : task(P, "What can it be made into?", "Nó có thể làm thành gì?")}</div>
      </article>`;
    }, (f) => (f % 2 ? OLDNEW[Math.floor(f / 2)][2] : "What can it be made into?"));
  }

  /* Bay 5, the reading: guess first; read it card by card; the whole text; check each guess against its sentence */
  const IDEAS = [
    ["jackets from bottles", "áo khoác từ chai nhựa", "fleece-jacket", true, "Then they make warm fleece jackets from the thread."],
    ["swings from tires", "xích đu từ lốp xe", "tire-swing", true, "In many parks, they are made into swings."],
    ["toys from batteries", "đồ chơi từ pin", "battery", false, "The text doesn’t talk about batteries."],
    ["lamps from glass jars", "đèn từ lọ thủy tinh", "jar-lamp", true, "You can put a small light in a glass jar and make a pretty lamp."],
    ["shoes from newspapers", "giày từ báo cũ", "paper", false, "The text doesn’t talk about shoes."],
    ["bags from old jeans", "túi từ quần bò cũ", "jeans-bag", true, "Old jeans make strong bags."],
  ];
  function readBefore(P, ch) {
    if (!(ch.L && ch.L.reading)) return;
    const mine = new Set();
    const t = P.tap((k) => { if (mine.has(k)) mine.delete(k); else mine.add(k); P.redraw(); });
    P.add(ch, "story", "Guess first", 1, () => `<article class="pv-slide sc-guess">${P.kicker("Before we read", "Trước khi đọc")}
        <div class="sc-head"><p class="pv-call">What can old things become?</p>${P.vi("Đồ cũ có thể thành gì? Chạm vào điều em đoán bài đọc sẽ nói.")}</div>
        <ul class="sc-ideas" data-hold>${IDEAS.map(([en, viText, pic], k) => `<li class="${mine.has(String(k)) ? "is-on" : ""}"${t(k, en)}><img src="${img(pic)}" alt=""><b>${P.esc(en)}</b><span lang="vi">${P.esc(viText)}</span></li>`).join("")}</ul>
      </article>`, () => "What can old things become?");
  }
  function reading(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    R.paras.forEach((p, k) => {
      const hear = P.tap(() => say(p.en));
      P.add(ch, "story", `Reading ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read sc-read">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`${R.title} ${k + 1} / ${R.paras.length}`, "Bài đọc")}
            <p class="sc-para">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi) : ""}
            ${hearBtn(hear(0))}</div>
        </article>`, (f) => (f ? "" : p.en));
    });
    const all = R.paras.map((p) => p.en).join(" "), hear = P.tap(() => say(all));
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide sc-whole">${P.kicker("The whole text", "Cả bài đọc")}
        <div class="sc-sheet"><p class="sc-sheet-title">${P.esc(P.nice(R.title))}</p>${R.paras.map((p) => `<p>${P.esc(P.nice(p.en))}</p>`).join("")}${hearBtn(hear(0))}</div>
      </article>`, () => R.title);
  }
  function readAfter(P, ch) {
    if (!(ch.L && ch.L.reading)) return;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if ((arg === "yes") === IDEAS[k][3]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Were we right?", IDEAS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, viText, pic, yes, proof] = IDEAS[k], miss = M.of(k);
      const b = (v, text) => `<li class="${open ? ((v === "yes") === yes ? "is-right" : "is-dim") : miss.has(v) ? "is-miss" : ""}"${open || miss.has(v) ? "" : t(v)}>${text}</li>`;
      return `<article class="pv-slide sc-check">
        ${P.pic(img(pic))}
        <div class="pv-text">${P.kicker(`Were we right? ${k + 1} / ${IDEAS.length}`, "Mình đoán đúng không?")}
          <p class="pv-ask">Is it in the text: ${P.esc(en)}?</p>${P.vi(`Trong bài có ${viText} không?`)}
          <ul class="sc-choices" data-hold>${b("yes", "Yes")}${b("no", "No")}</ul>
          ${open ? `<p class="sc-proof">${yes ? "“" : ""}${P.esc(P.nice(proof))}${yes ? "”" : ""}</p>` : task(P, miss.size ? "Look back at the text. Try again!" : "Think back to the text.", miss.size ? "Nhớ lại bài đọc rồi thử lại nhé." : "Nhớ lại bài đọc nhé.")}</div>
      </article>`;
    }, (f) => { const r = IDEAS[Math.floor(f / 2)]; return f % 2 ? r[4] : ""; });
  }

  /* Bay 6, the listening: hear one of Kate's lines, pick the picture; then put the fair in order */
  function hearFirst(P, ch) {
    const S = ch.L && ch.L.listen;
    if (!S) return;
    const lines = S.lines.filter((x) => x[3]), ids = S.order.map((o) => o[0]), M = P.misses();
    const shown = [2, 0, 4, 1, 3].map((i) => ids[i]);
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === lines[k][3]) { M.clear(k); next(); } else M.add(k, arg); });
    const hear = P.tap((k) => say(lines[Number(k)][1]));
    P.add(ch, "story", "Listen and pick", lines.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [, en, viText, id] = lines[k], miss = M.of(k);
      return `<article class="pv-slide sc-listen">${P.kicker(`${S.title}: listen ${k + 1} / ${lines.length}`, "Nghe và chọn tranh")}
        <div class="sc-head">${open ? `<p class="sc-para">${P.esc(P.nice(en))}</p>${P.vi(viText)}` : task(P, "Listen to Kate. Which picture is it?", "Nghe Kate nói. Tranh nào đúng?")} ${hearBtn(hear(k))}</div>
        <ul class="sc-pics" data-hold>${shown.map((x) => `<li class="${open ? (x === id ? "is-right" : "is-dim") : miss.has(x) ? "is-miss" : ""}"${open || miss.has(x) ? "" : t(x)}><img src="${S.pics[x]}" alt=""></li>`).join("")}</ul>
      </article>`;
    }, (f) => (f % 2 ? "" : lines[Math.floor(f / 2)][1]));
  }
  function fairOrder(P, ch) {
    const S = ch.L && ch.L.listen;
    if (!S) return;
    const order = [], mixed = [2, 4, 0, 3, 1].map((i) => S.order[i]);
    const t = P.tap((id) => { const want = S.order[order.length][0]; if (id === want) { order.push(id); P.redraw(); if (order.length === S.order.length) next(); } });
    const words = ["First", "Then", "Next", "After that", "Finally"];
    P.add(ch, "check", "Put the fair in order", 2, (ctx) => {
      const done = ctx.f === 1 ? S.order.map((o) => o[0]) : order;
      return `<article class="pv-slide sc-order">${P.kicker("What happened first?", "Việc nào xảy ra trước?")}
        <ol class="sc-row">${done.map((id, i) => { const o = S.order.find((x) => x[0] === id); return `<li><img src="${S.pics[id]}" alt=""><b>${words[i]}</b><span>${P.esc(o[1])}</span></li>`; }).join("")}</ol>
        ${done.length < S.order.length ? `<ul class="sc-pics is-small" data-hold>${mixed.filter(([id]) => !done.includes(id)).map(([id]) => `<li${t(id)}><img src="${S.pics[id]}" alt=""></li>`).join("")}</ul>${task(P, "Tap what happened next.", "Chạm vào việc xảy ra tiếp theo.")}` : P.vi("Đầu tiên, rồi, tiếp theo, sau đó, cuối cùng.")}
      </article>`;
    }, (f) => (f ? S.order.map((o, i) => `${words[i]}, ${o[1]}.`).join(" ") : "What happened first?"));
  }
  function interview(P, ch) {
    const Q = ch.L && ch.L.interview;
    if (!Q) return;
    P.add(ch, "check", "Interview a friend", Q.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), [q, viText, a] = Q[k], open = ctx.f % 2 === 1;
      return `<article class="pv-slide sc-mic">${P.kicker(`Interview ${k + 1} / ${Q.length}`, "Phỏng vấn bạn")}
        <div class="sc-mic-card"><p class="pv-call">${P.esc(P.nice(q))}</p>${P.vi(viText)}
          ${open ? `<p class="sc-model">${P.esc(P.nice(a))}</p>` : task(P, "Ask a friend. Then listen to the answer.", "Hỏi một bạn. Rồi nghe bạn trả lời.")}</div>
      </article>`;
    }, (f) => Q[Math.floor(f / 2)][f % 2 ? 2 : 0]);
  }

  /* Bay 7, the writing: read the poster caption by caption; then the class builds its own caption */
  function poster(P, ch) {
    const PO = ch.L && ch.L.poster;
    if (!PO) return;
    P.add(ch, "story", "Read the poster", PO.panels.length + 1, (ctx) => `<article class="pv-slide sc-poster">${P.kicker(PO.title, PO.titleVi)}
        <ol class="sc-board">${PO.panels.map((x, i) => `<li class="${ctx.f === i + 1 ? "is-here" : ctx.f > i + 1 ? "is-read" : ""}"><img src="${x.image}" alt="">${ctx.f > i ? `<p>${P.esc(P.nice(x.caption))}</p>` : '<p class="sc-blank">…</p>'}</li>`).join("")}</ol>
        ${ctx.f ? P.vi(PO.panels[ctx.f - 1].vi) : task(P, "Look at the pictures. What can we do with old things?", "Nhìn tranh. Chúng ta làm gì được với đồ cũ?")}
      </article>`, (f) => (f ? PO.panels[f - 1].caption : PO.title));
  }
  const HOW = [["Why don’t you", "?"], ["You could", "!"], ["", "!"]];
  function myCaption(P, ch) {
    const PO = ch.L && ch.L.poster;
    if (!PO) return;
    const st = { k: 0, how: 0 };
    const thing = P.tap((k) => { st.k = Number(k); P.redraw(); });
    const how = P.tap((k) => { st.how = Number(k); P.redraw(); });
    const cap = () => { const p = PO.panels[st.k]; return st.how === 2 ? `Don’t throw away your ${p.thing}. ${p.idea.charAt(0).toUpperCase()}${p.idea.slice(1)}!` : `Don’t throw away your ${p.thing}. ${HOW[st.how][0]} ${p.idea}${HOW[st.how][1]}`; };
    P.add(ch, "check", "Your caption", 2, (ctx) => `<article class="pv-slide sc-mycap">
        ${P.pic(PO.panels[st.k].image)}
        <div class="pv-text">${P.kicker("Your caption", "Chú thích của em")}
          ${ctx.f ? `${task(P, "Now write your own caption for your poster.", "Bây giờ em viết chú thích cho áp phích của mình.")}<div class="sc-pad"><p>Don’t throw away your <i>______</i>.</p><p>Why don’t you <i>______</i>?</p></div>`
            : `<p class="sc-model">${P.esc(P.nice(cap()))}</p>
          <ul class="sc-pick" data-hold>${PO.panels.map((x, i) => `<li class="${st.k === i ? "is-on" : ""}"${thing(i)}>${P.esc(x.thing)}</li>`).join("")}</ul>
          <ul class="sc-pick is-how" data-hold>${["Why don’t you …?", "You could …", "Do it!"].map((x, i) => `<li class="${st.how === i ? "is-on" : ""}"${how(i)}>${P.esc(P.nice(x))}</li>`).join("")}</ul>`}</div>
      </article>`, (f) => (f ? "" : cap()));
  }

  /* Bay 8, the song: its words are in the book, so the class listens and taps what it hears, then sings */
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const heard = new Set();
    const t = P.tap((k) => { if (heard.has(k)) heard.delete(k); else heard.add(k); P.redraw(); });
    P.add(ch, "story", "Listen to the song", 2, (ctx) => `<article class="pv-slide sc-song">${P.kicker(`Song · Student Book page ${G.page}`, "Bài hát")}
        <div class="sc-head"><p class="pv-call">♪ ${P.esc(P.nice(G.title))}</p>
          ${ctx.f ? task(P, "Listen again and sing along with the book!", "Nghe lại và hát theo sách nhé!") : task(P, "Play the song. Tap each word when you hear it.", "Mở bài hát. Chạm vào từ khi em nghe thấy.")}</div>
        <ul class="sc-ideas is-words" data-hold>${G.listenFor.map(([wd, pic], k) => `<li class="${heard.has(String(k)) ? "is-on" : ""}"${t(k, wd)}><img src="${pic}" alt=""><b>${P.esc(wd)}</b></li>`).join("")}</ul>
      </article>`, () => G.title);
  }
  /* Bay 8, culture: make a trash animal, one step a slide; the class says the step from the picture first */
  function trashSteps(P, ch) {
    const M = ch.L && ch.L.make;
    if (!M) return;
    M.steps.forEach((s, k) => {
      P.add(ch, "story", `${M.title} ${k + 1}`, 2, (ctx) => `<article class="pv-slide sc-step">
          ${P.pic(s.image)}
          <div class="pv-text">${P.kicker(`${M.title}: step ${k + 1} / ${M.steps.length}`, M.titleVi)}
            ${ctx.f ? `<p class="sc-para">${P.esc(P.nice(s.en))}</p>${P.vi(s.vi)}` : task(P, "What do we do here?", "Ở bước này mình làm gì?")}</div>
        </article>`, (f) => (f ? s.en : ""));
    });
  }

  window.PeaPresent.start({
    chapter: "Bay", chapterVi: "Khu",
    big: "The sorting line", bigVi: "Băng chuyền phân loại",
    tints: ["paper", "plastic", "metal", "glass", "danger", "paper", "plastic", "glass"],
    bigTint: "deep",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    scene: ["Look and say", "Nhìn và nói"],
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["What’s this?", "Đây là gì?"],
      3: ["What will people do?", "Người ta sẽ làm gì?"],
      4: ["What are they doing?", "Họ định làm gì?"],
      5: ["What is it?", "Đây là gì?"],
      6: ["What is it made from?", "Nó làm từ gì?"],
      7: ["What can you do with it?", "Em làm gì được với nó?"],
      8: ["What’s this?", "Đây là gì?"],
    },
    teams: [["Blue bins", "Đội Thùng Xanh"], ["Yellow bins", "Đội Thùng Vàng"]],
    /* each bay opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: img("story-3"), title: "Help! A bird in a bag!", titleVi: "Cứu với! Chú chim mắc trong túi!", at: "50% 45%" },
      2: { image: img("recycling-center"), title: "Where does this go?", titleVi: "Cái này bỏ vào đâu?", at: "50% 50%" },
      3: { image: img("future-city"), title: "What will the world be like?", titleVi: "Thế giới sẽ ra sao?", at: "50% 45%" },
      4: { image: img("calendar"), title: "Seven days, seven plans!", titleVi: "Bảy ngày, bảy kế hoạch!", at: "50% 45%" },
      5: { image: img("fleece-jacket"), title: "A jacket made of bottles?!", titleVi: "Áo khoác làm từ chai nhựa ư?!", at: "50% 45%" },
      6: { image: img("reuse-fair"), title: "A robot made of boxes!", titleVi: "Rô-bốt làm từ hộp giấy!", at: "50% 45%" },
      7: { image: img("bag-kite"), title: "Can a bag fly?", titleVi: "Túi nhựa bay được không?", at: "50% 40%" },
      8: { image: img("trash-animal"), title: "A giraffe from the garbage!", titleVi: "Hươu cao cổ từ đống rác!", at: "50% 45%" },
      big: { image: img("hero"), title: "Start the sorting line!", titleVi: "Chạy băng chuyền phân loại nào!", at: "60% 50%" },
    },
    intro: { title: ["Today at the depot", "Hôm nay ở trạm tái chế"],
      names: { sortit: ["Which bin?", "Thùng nào?"], remaker: ["The re- machine", "Máy re-"], predict: ["Will it happen?", "Có xảy ra không?"], calendar: ["The club calendar", "Lịch câu lạc bộ"],
        oldnew: ["Old into new", "Cũ thành mới"], readbefore: ["Guess first", "Đoán trước"], readafter: ["Were we right?", "Đoán đúng không?"], hearfirst: ["Listen and pick", "Nghe và chọn"],
        fairorder: ["Put it in order", "Sắp xếp thứ tự"], interview: ["Interview a friend", "Phỏng vấn bạn"], poster: ["Read the poster", "Đọc áp phích"], mycaption: ["Your caption", "Chú thích của em"],
        trashsteps: ["Make a trash animal", "Làm con vật từ rác"] },
      book: { reading: "reading", hearfirst: "listen", poster: "writing", song: "song" } },   /* the book's own parts, so today's plan names what the slides hold */
    /* the can-do lines that the unit review ticks, one bay at a time */
    goals: {
      1: [["I can follow the story about the bird.", "Em hiểu câu chuyện về chú chim."], ["I can say Be careful! Don’t pull it.", "Em nói được Be careful! Don’t pull it."]],
      2: [["I can name eight recycling words.", "Em gọi tên được tám từ về tái chế."], ["I can say what re- means.", "Em nói được re- nghĩa là gì."]],
      3: [["I can make predictions with will and won’t.", "Em dự đoán được bằng will và won’t."]],
      4: [["I can talk about plans on a calendar.", "Em nói được về kế hoạch trên lịch."]],
      5: [["I can read about old things that become new.", "Em đọc hiểu bài về đồ cũ thành đồ mới."]],
      6: [["I can put the fair in order.", "Em sắp xếp được các việc ở hội chợ."], ["I can interview a friend about recycling.", "Em phỏng vấn được bạn về tái chế."]],
      7: [["I can make suggestions with Why don’t you …?", "Em đưa ra gợi ý bằng Why don’t you …?"], ["I can write a poster caption.", "Em viết được chú thích áp phích."]],
      8: [["I can sing Reuse and recycle.", "Em hát được bài Reuse and recycle."], ["I can say how to make a trash animal.", "Em nói được cách làm con vật từ rác."]],
    },
    review: {
      title: ["Depot logbook: what we sorted", "Sổ trạm tái chế: chúng mình đã phân loại gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Sorter badge: I can …", "Huy hiệu phân loại: em làm được …"],
      done: ["Everything has a second chance! Badge earned!", "Món nào cũng có cơ hội thứ hai! Em được huy hiệu!"],
      doneImage: img("hero"),
    },
    flow: {
      1: ["cover", "intro", "story-a", "words:act", "story-b", "story-all", "structure", "grammar:quick", "chat", "missing", "lesson-review"],
      2: ["cover", "intro", "words-a:zoom", "sortit", "words-b:spell", "remaker", "structure", "grammar:table", "odd", "peek", "lesson-review"],
      3: ["cover", "intro", "words:reveal", "predict", "structure", "grammar", "yesno", "spin", "lesson-review"],
      4: ["cover", "intro", "calendar", "words:listen", "structure", "grammar-intro", "grammar-steps:table", "chat", "find", "guess", "lesson-review"],
      5: ["cover", "intro", "board", "oldnew", "readbefore", "reading", "readafter", "structure", "grammar:quick", "recall", "flash", "lesson-review"],
      6: ["cover", "intro", "words-a:act", "hearfirst", "fairorder", "words-b:listen", "structure", "grammar:quick", "interview", "teams", "lesson-review"],
      7: ["cover", "intro", "structure", "grammar-intro", "words:spell", "grammar-steps", "poster", "mycaption", "order", "mystery", "lesson-review"],
      8: ["cover", "intro", "board", "song", "words:zoom", "trashsteps", "structure", "grammar", "match", "guess", "lesson-review"],
      big: ["cover", "review-map", "review", "sortit", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "stack" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip", quiz: "flip" },
      5: { word: "stack", gram: "stack" },
      6: { word: "flip", story: "flip" },
      7: { word: "stack", gram: "flip" },
      8: { word: "flip", gram: "stack" },
    },
    kinds: {
      sortit(P, ch) { sortit(P, ch); },   /* the depot's own game: which bin does it go in? */
      remaker(P, ch) { remaker(P, ch); }, predict(P, ch) { predict(P, ch); }, calendar(P, ch) { calendar(P, ch); }, oldnew(P, ch) { oldnew(P, ch); },
      readbefore(P, ch) { readBefore(P, ch); }, reading(P, ch) { reading(P, ch); }, readafter(P, ch) { readAfter(P, ch); },
      hearfirst(P, ch) { hearFirst(P, ch); }, fairorder(P, ch) { fairOrder(P, ch); }, interview(P, ch) { interview(P, ch); },
      poster(P, ch) { poster(P, ch); }, mycaption(P, ch) { myCaption(P, ch); }, song(P, ch) { song(P, ch); }, trashsteps(P, ch) { trashSteps(P, ch); },
    },
    end: "Everything is sorted. Great work, sorters!", endVi: "Mọi thứ đã được phân loại. Các bạn làm tốt lắm!",
    home: "Second Chance Depot",
    rate: 0.78,
  });
})();
