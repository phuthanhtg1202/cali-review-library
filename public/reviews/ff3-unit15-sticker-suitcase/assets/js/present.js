/* Sticker Suitcase, Family and Friends 3 Unit 15: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one sticker on the suitcase, and each one opens its own way.
   1 Vacation things       close-ups, yes or no, the rest heard first, the story, its pictures put back in order,
                           the phrases in quick lines, spin the wheel
   2 Vacation plans        all the activities on one board, the three grammar steps, the structure, then block by block,
                           ask and answer, mystery boxes, the questions
   3 Pack your bag         act the words out, the structure as a pattern table, open three suitcases, the song, what’s missing
   4 The oo sound          spell the words, the structure, quick lines, hear and point, the chant, guess the word
   5 Email from Barcelona  the words out of the blur, the email (guess, read, when?), block-by-block grammar, a flash game
   6 Harry’s week          listen first and pick each day, the words, a spotlight peek, the pattern table, the week out loud,
                           start or end, write an email, put it in order
   Big suitcase            every lesson on one slide, one review per lesson, open the suitcases again, spin, two teams,
                           mixed questions, then the can-do list */
(() => {
  const U = window.PEA_UNIT;
  const img = (name) => `assets/img/${name}.webp`;
  const show = () => window.PeaPresent.show;
  const say = (text) => window.PeaKit.say(window.PeaKit.plain(text), { rate: 0.8 });
  const L = (id) => U.lessons.find((x) => x.id === id);
  const ic = (name) => `<img class="pv-ic" src="${img(`icon-${name}`)}" alt="">`;
  const hearBtn = (attrs, label = "Hear it", vi = "Nghe") => `<span class="ss-hear"${attrs}>${ic("speak")}<span>${label} <span lang="vi">${vi}</span></span></span>`;
  const TRY = ["Not this one. Try again!", "Chưa đúng. Thử lại nhé!"];
  const task = (P, missed, en, vi) => `<p class="ss-task">${P.esc(missed ? TRY[0] : en)}</p>${P.vi(missed ? TRY[1] : vi)}`;

  /* ---------- Sticker 1: the story pictures, mixed up; tap them back into order ---------- */
  function storyOrder(P, ch) {
    const panels = ch.L.story.panels, n = panels.length;
    const places = P.shuffle(panels.map((_, i) => i)), wrong = new Set();
    const t = P.tap((arg) => { const k = Number(arg); if (k === show().pos.f) { wrong.clear(); show().next(); } else { wrong.add(k); P.redraw(); } });
    P.add(ch, "story", "Tell the story", n + 1, (ctx) => `<article class="pv-slide pv-storyorder no-pic">
        ${P.kicker("Tell the story", "Kể lại truyện")}
        <p class="ss-task">${P.esc(ctx.f >= n ? "Now tell the story!" : wrong.size ? TRY[0] : ctx.f === 0 ? "What happens first? Tap the picture." : "What happens next?")}</p>
        ${P.vi(ctx.f >= n ? "Cả lớp kể lại truyện nào!" : wrong.size ? TRY[1] : ctx.f === 0 ? "Chuyện gì xảy ra đầu tiên? Chạm vào tranh." : "Tiếp theo là gì?")}
        <ul class="ss-frames" data-hold>${places.map((k) => `<li class="${k < ctx.f ? "is-done" : wrong.has(k) ? "is-miss" : ""}${k === ctx.f - 1 && ctx.fresh ? " is-new" : ""}"${k < ctx.f ? "" : t(k)}>
          <img src="${P.esc(panels[k].image)}" alt="">${k < ctx.f ? `<b>${k + 1}</b>` : ""}</li>`).join("")}</ul>
      </article>`, (f) => (f > 0 ? panels[f - 1].lines[0][1] : ""));
  }

  /* ---------- Sticker 3 and the big review: open a suitcase, one thing at a time ---------- */
  function packing(P, ch) {
    const lesson = L("3"), bags = ch.big ? [lesson.bags[1], lesson.bags[0]] : lesson.bags;
    bags.forEach((b) => {
      const things = b.items.map((name) => [...lesson.words, ...L("1").words].find((w) => w.word === name));
      const order = [0, 1, 2], line = `${b.name}’s going to take ${b.say}.`;
      const t = P.tap((arg) => { if (P.bring(order, Number(arg), show().pos.f)) show().next(); });
      P.add(ch, "check", `${b.name}’s suitcase`, 5, (ctx) => {
        const shut = ctx.f === 0;
        return `<article class="pv-slide pv-packing no-pic">
          ${P.kicker("Open the suitcase", "Mở va li")}
          <div class="ss-owner"><img src="${P.esc(b.child)}" alt=""><p class="pv-ask">What’s ${P.esc(b.name)} going to take?</p>${P.vi(`${b.name} sẽ mang gì?`)}</div>
          <div class="ss-case${shut ? " is-shut" : ""}">
            <img class="ss-case-bg" src="${img(shut ? "suitcase-closed" : "suitcase-open")}" alt="">
            ${shut ? "" : `<ul class="ss-things" data-hold>${[0, 1, 2].map((k) => { const at = order.indexOf(k), open = at < ctx.f; return `<li class="${open ? "is-open" : ""}${open && at === ctx.f - 1 && ctx.fresh ? " is-new" : ""}"${open ? "" : t(k, `Thing ${k + 1}`)}>
              ${open ? `<img src="${P.esc(things[k].image)}" alt=""><span>${P.esc(P.nice(things[k].word))}</span>` : `<img class="ss-tag" src="${img("sticker-quiz")}" alt=""><b>${k + 1}</b>`}</li>`; }).join("")}</ul>`}
          </div>
          ${ctx.f === 4 ? `<p class="ss-answer${ctx.fresh ? " is-new" : ""}">${P.esc(P.nice(line))}</p>${P.vi(`${b.name} sẽ mang ${b.vi}.`)}`
            : `<p class="ss-task">${P.esc(shut ? "Guess first! What’s inside?" : "Say what you see: a … or some …")}</p>`}
        </article>`;
      }, (f) => (f === 4 ? line : f > 0 ? things[order[f - 1]].word : `What’s ${b.name} going to take?`));
    });
  }

  /* ---------- Sticker 3: the song, two lines at a time, then the whole song ---------- */
  function song(P, ch) {
    const S = ch.L.song;
    P.add(ch, "story", `Song: ${S.title}`, 1, () => `<article class="pv-slide pv-song">
        ${P.pic(img("suitcase"))}<div class="pv-text">${P.kicker(`Song · Student Book page ${S.page}`, "Bài hát trong sách")}
          <p class="pv-call">${P.esc(P.nice(S.title))}</p>${P.vi(S.titleVi)}
          <p class="ss-task">Listen to the song in the book. Stand up when you hear:</p>
          <p class="pv-line">${S.listenFor.map((w) => `<span class="pv-chip b-key">${P.esc(w)}</span>`).join("")}</p>
          <p class="ss-small" lang="vi">${P.esc(S.noteVi)}</p></div></article>`, () => S.title);
    const bank = S.lines.map((l) => l.answer);
    for (let v = 0; v < S.lines.length; v += 2) {
      const pair = S.lines.slice(v, v + 2);
      const opts = pair.map((l, i) => P.shuffle([l.answer, bank[(v + i + 3) % bank.length]]));
      const missed = new Set();
      const t = P.tap((arg) => { const f = show().pos.f, [j, w] = String(arg).split("|"); if (+j !== f) return; if (w === pair[f].answer) { missed.clear(); show().next(); } else { missed.add(`${f}|${w}`); P.redraw(); } });
      P.add(ch, "story", `Song lines ${v + 1}–${v + 2}`, 3, (ctx) => `<article class="pv-slide pv-songgap">
          ${P.pic(pair[Math.min(ctx.f, 1)].image)}<div class="pv-text">${P.kicker(`Practice song ${v / 2 + 1} / ${S.lines.length / 2}`, "Điền từ vào bài hát")}
          <ol class="ss-lines">${pair.map((l, i) => { const open = i < ctx.f; return `<li class="${i === ctx.f ? "is-now" : ""}">
            <p>${open ? P.esc(P.nice(l.line.replace("___", l.answer))) : P.esc(P.nice(l.line)).replace("___", '<span class="ss-gap">_____</span>')}</p>${open ? P.vi(l.vi) : ""}
            ${i === ctx.f ? `<ul class="ss-opts" data-hold>${opts[i].map((w) => (missed.has(`${i}|${w}`) ? `<li class="is-miss">${P.esc(w)}</li>` : `<li${t(`${i}|${w}`)}>${P.esc(w)}</li>`)).join("")}</ul>` : ""}</li>`; }).join("")}</ol>
          ${ctx.f === 2 ? `<p class="ss-task">Sing the two lines!</p>${P.vi("Hát hai câu này nào!")}` : ""}</div></article>`,
        (f) => (f > 0 ? pair[f - 1].line.replace("___", pair[f - 1].answer) : ""));
    }
    P.add(ch, "story", "Sing it all", 1, () => `<article class="pv-slide pv-songall no-pic">
        ${P.kicker("Sing it all", "Hát cả bài")}
        <ol class="ss-whole">${S.lines.map((l) => `<li><img src="${P.esc(l.image)}" alt=""><span>${P.esc(P.nice(l.line.replace("___", l.answer)))}</span></li>`).join("")}</ol>
        <p class="ss-small">${P.esc(S.source)}</p></article>`, () => S.lines.map((l) => l.line.replace("___", l.answer)).join(" "));
  }

  /* ---------- Sticker 4: hear a word, point to its picture ---------- */
  function sounds(P, ch) {
    const list = ch.words, order = P.shuffle(list.map((_, i) => i)), missed = new Set();
    const t = P.tap((arg) => {
      const k = Math.floor(show().pos.f / 2);
      if (arg === "hear") { say(list[order[k]].word); return; }
      if (Number(arg) === order[k]) { missed.clear(); show().next(); } else { missed.add(Number(arg)); P.redraw(); }
    });
    P.add(ch, "check", "Hear and point", order.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = list[order[k]];
      return `<article class="pv-slide pv-sounds no-pic">${P.kicker(`Hear and point ${k + 1} / ${order.length}`, "Nghe và chỉ")}
        ${open ? `<p class="ss-word${ctx.fresh ? " is-new" : ""}">${P.esc(w.word).replace("oo", "<mark>oo</mark>")}</p>${P.vi(w.vi)}` : `${hearBtn(t("hear"), "Hear the word", "Nghe từ")}${task(P, missed.size, "Which picture is it?", "Đó là hình nào?")}`}
        <ul class="ss-pics" data-hold>${list.map((x, i) => `<li class="${open ? (i === order[k] ? "is-right" : "is-dim") : missed.has(i) ? "is-miss" : ""}"${open || missed.has(i) ? "" : t(i, `Picture ${i + 1}`)}><img src="${P.esc(x.image)}" alt=""></li>`).join("")}</ul>
      </article>`;
    }, (f) => list[order[Math.floor(f / 2)]].word);
  }

  /* ---------- Sticker 4: the chant, tap every word with oo ---------- */
  function chant(P, ch) {
    const T = ch.L.chant, set = new Set(T.words), isOo = (w) => set.has(w.toLowerCase().replace(/[^a-z]/g, ""));
    for (let v = 0; v < T.lines.length; v += 3) {
      const pair = T.lines.slice(v, v + 3), hits = new Set(), no = new Set();
      const ids = pair.flatMap(([en], i) => en.split(" ").map((w, j) => ({ id: `${i}-${j}`, oo: isOo(w) })));
      const total = ids.filter((x) => x.oo).length;
      const t = P.tap((id) => { const x = ids.find((y) => y.id === id); (x.oo ? hits : no).add(id); say(pair[+id.split("-")[0]][0].split(" ")[+id.split("-")[1]]); P.redraw(); });
      P.add(ch, "story", `Chant ${v / 3 + 1}`, 2, (ctx) => `<article class="pv-slide pv-chant">
          ${P.pic(T.image)}<div class="pv-text">${P.kicker(`Chant: ${T.title}`, T.titleVi)}
          <ol class="ss-chant">${pair.map(([en, vi], i) => `<li><p>${en.split(" ").map((w, j) => { const id = `${i}-${j}`, lit = isOo(w) && (ctx.f === 1 || hits.has(id));
            return `<span class="ss-cw${lit ? " is-oo" : no.has(id) ? " is-miss" : ""}"${lit || no.has(id) ? "" : t(id)}>${P.esc(w)}</span>`; }).join(" ")}</p>${ctx.f === 1 ? P.vi(vi) : ""}</li>`).join("")}</ol>
          <p class="ss-task">${ctx.f === 1 ? "Say the chant and clap on every oo word!" : `Tap the oo words: ${[...hits].length} of ${total}`}</p>${P.vi(ctx.f === 1 ? "Đọc chant và vỗ tay ở mỗi từ có oo!" : "Chạm vào các từ có oo.")}</div></article>`,
        (f) => (f === 1 ? pair.map((l) => l[0]).join(" ") : ""));
    }
  }

  /* ---------- Sticker 5: the email. Guess, read part by part, see it whole, then answer When? ---------- */
  function mail(P, ch) {
    const R = ch.L.reading;
    const IDEAS = [["aquarium", "visit an aquarium", true], ["seafood", "eat seafood", true], ["ride-bike", "ride a bike", false], ["castle", "visit a castle", true], ["watch-tv", "watch TV", false], ["amusement-park", "go to an amusement park", true]];
    const picked = new Set();
    const g = P.tap((k) => { const n = Number(k); if (picked.has(n)) picked.delete(n); else picked.add(n); P.redraw(); });
    P.add(ch, "story", "Before reading", 1, () => `<article class="pv-slide pv-guesses no-pic">
        ${P.kicker("Before reading", "Trước khi đọc")}
        <p class="pv-call">What is Bruno going to do on vacation?</p>${P.vi("Đoán xem Bruno định làm gì. Chạm vào tranh em chọn.")}
        <ul class="ss-ideas" data-hold>${IDEAS.map(([pic, en], k) => `<li class="${picked.has(k) ? "is-picked" : ""}"${g(k)}><img src="${img(pic)}" alt=""><span>${P.esc(en)}</span></li>`).join("")}</ul></article>`, () => "What is Bruno going to do on vacation?");
    R.paras.forEach((p, k) => {
      const t = P.tap(() => say(p.en));
      P.add(ch, "story", `Email part ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-mailpart">
          ${P.pic(p.image)}<div class="pv-text">${P.kicker(`Bruno’s email ${k + 1} / ${R.paras.length}`, "Thư của Bruno")}
          <p class="ss-para">${P.esc(P.nice(p.en))}</p>${ctx.f === 1 ? P.vi(p.vi) : ""}${hearBtn(t(""))}</div></article>`, (f) => (f === 0 ? p.en : ""));
    });
    P.add(ch, "story", "The whole email", 1, () => `<article class="pv-slide pv-mailall no-pic">
        ${P.kicker(`To: ${R.to} · From: ${R.from}`, "Cả bức thư")}
        <div class="ss-letter">${R.paras.map((p) => `<p>${P.esc(P.nice(p.en))}</p>`).join("")}</div>
        <p class="ss-small">${P.esc(R.source)}</p></article>`, () => R.paras.map((p) => p.en).join(" "));
    const WHEN = [["aquarium", "visit an aquarium", "This afternoon", 1], ["seafood", "eat seafood", "Later", 2], ["castle", "visit a castle", "Tomorrow", 3], ["next-week", "be home", "Next week", 5]];
    const TIMES = ["This afternoon", "Later", "Tomorrow", "Next week"], missed = new Set();
    const w = P.tap((time) => { const k = Math.floor(show().pos.f / 2); if (time === WHEN[k][2]) { missed.clear(); show().next(); } else { missed.add(time); P.redraw(); } });
    P.add(ch, "check", "When is he going to?", WHEN.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [pic, en, time, para] = WHEN[k];
      return `<article class="pv-slide pv-when">${P.pic(img(pic))}<div class="pv-text">${P.kicker(`When? ${k + 1} / ${WHEN.length}`, "Khi nào?")}
        <p class="pv-ask">When is Bruno going to ${P.esc(en)}?</p>
        <ul class="ss-opts" data-hold>${TIMES.map((x) => `<li class="${open ? (x === time ? "is-right" : "is-dim") : missed.has(x) ? "is-miss" : ""}"${open || missed.has(x) ? "" : w(x)}>${x}</li>`).join("")}</ul>
        ${open ? `<p class="ss-proof${ctx.fresh ? " is-new" : ""}">“${P.esc(P.nice(R.paras[para].en))}”</p>` : task(P, missed.size, "Find the time words in the email.", "Tìm từ chỉ thời gian trong thư.")}</div></article>`;
    }, (f) => { const x = WHEN[Math.floor(f / 2)]; return f % 2 ? `${x[2]}.` : `When is Bruno going to ${x[1]}?`; });
  }

  /* ---------- Sticker 6: listen first, pick each day, then read along ---------- */
  function radio(P, ch) {
    const N = ch.L.listening, week = ch.L.week, whole = N.lines.map((l) => l[1]).join(" ");
    const play = P.tap(() => say(whole));
    P.add(ch, "story", "Listen", 1, () => `<article class="pv-slide pv-radio">
        ${P.pic(N.image)}<div class="pv-text">${P.kicker("Listening · Student Book page 125", "Bài nghe")}
        <p class="pv-call">What is Harry going to do next week?</p>${P.vi("Harry định làm gì vào tuần sau?")}
        ${hearBtn(play(""), "Play Harry’s talk", "Nghe Harry")}
        <p class="ss-small" lang="vi">${P.esc(N.noteVi)}</p></div></article>`, () => whole);
    const picks = week.map(([, , right]) => P.shuffle([right, ...P.shuffle(week.map((x) => x[2]).filter((x) => x !== right)).slice(0, 2)]));
    const wordOf = (name) => ch.L.words.find((x) => x.image === img(name)).word;
    const missed = new Set();
    const t = P.tap((arg) => {
      const k = Math.floor(show().pos.f / 2);
      if (arg === "again") { say(whole); return; }
      if (arg === week[k][2]) { missed.clear(); show().next(); } else { missed.add(arg); P.redraw(); }
    });
    P.add(ch, "check", "Which day?", week.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [day, dayVi, right] = week[k];
      return `<article class="pv-slide pv-days no-pic">${P.kicker(`Which picture? ${k + 1} / ${week.length}`, "Chọn hình đúng")}
        <p class="pv-ask">On ${day}, Harry’s going to …</p>${P.vi(`${dayVi}, Harry sẽ …`)}
        <ul class="ss-ideas is-three" data-hold>${picks[k].map((name) => `<li class="${open ? (name === right ? "is-right" : "is-dim") : missed.has(name) ? "is-miss" : ""}"${open || missed.has(name) ? "" : t(name)}><img src="${img(name)}" alt="">${open && name === right ? `<span>${P.esc(wordOf(name))}</span>` : ""}</li>`).join("")}</ul>
        ${open ? `<p class="ss-answer${ctx.fresh ? " is-new" : ""}">He’s going to ${P.esc(wordOf(right).replace("my", "his"))}.</p>` : `${hearBtn(t("again"), "Listen again", "Nghe lại")}${missed.size ? P.vi(TRY[1]) : ""}`}
      </article>`;
    }, (f) => { const [day, , right] = week[Math.floor(f / 2)]; return f % 2 ? `On ${day}, he’s going to ${wordOf(right).replace("my", "his")}.` : ""; });
    P.add(ch, "story", "Read along", 1, () => `<article class="pv-slide pv-script no-pic">
        ${P.kicker("Read along", "Đọc theo")}
        <ol class="ss-script">${N.lines.map(([who, en]) => `<li class="${who === "Harry" ? "is-harry" : ""}"><b>${P.esc(who)}</b> ${P.esc(P.nice(en))}</li>`).join("")}</ol>
        <p class="ss-small">${P.esc(N.source)}</p></article>`, () => whole);
  }

  /* ---------- Sticker 6: the week out loud ---------- */
  function planner(P, ch) {
    const week = ch.L.week, wordOf = (name) => ch.L.words.find((x) => x.image === img(name)).word;
    P.add(ch, "check", "Your week", week.length + 2, (ctx) => `<article class="pv-slide pv-planner no-pic">
        ${P.kicker("Ask your friend", "Hỏi bạn")}
        <p class="pv-ask">${P.esc(ctx.f === 0 ? "What are you going to do next week?" : ctx.f <= week.length ? `What are you going to do on ${week[ctx.f - 1][0]}?` : "Your turn! Tell your friend about your week.")}</p>
        ${P.vi(ctx.f === 0 ? "Tuần sau bạn định làm gì?" : ctx.f <= week.length ? `${week[ctx.f - 1][1]} bạn định làm gì?` : "Đến lượt em! Kể cho bạn nghe tuần của em.")}
        <ol class="ss-week">${week.map(([day, , name], i) => `<li class="${i === ctx.f - 1 ? "is-now" : ""}"><b>${day}</b><img src="${img(name)}" alt=""><span>${P.esc(wordOf(name))}</span></li>`).join("")}</ol>
        ${ctx.f >= 1 && ctx.f <= week.length ? `<p class="ss-answer${ctx.fresh ? " is-new" : ""}">I’m going to ${P.esc(wordOf(week[ctx.f - 1][2]))}.</p>` : `<p class="ss-answer">I’m going to …</p>`}
      </article>`, (f) => (f >= 1 && f <= week.length ? `What are you going to do on ${week[f - 1][0]}? I’m going to ${wordOf(week[f - 1][2])}.` : "What are you going to do next week?"));
  }

  /* ---------- Sticker 6: start or end of a message, then write one together ---------- */
  function writing(P, ch) {
    const W = ch.L.writing;
    const list = P.shuffle(W.items).slice(0, 6), missed = new Set();
    const t = P.tap((x) => { const k = Math.floor(show().pos.f / 2); if (x === list[k][1]) { missed.clear(); show().next(); } else { missed.add(x); P.redraw(); } });
    P.add(ch, "check", "Start or end?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [text, ans] = list[k];
      return `<article class="pv-slide pv-startend">${P.pic(W.image)}<div class="pv-text">${P.kicker(`Start or end? ${k + 1} / ${list.length}`, "Đầu thư hay cuối thư?")}
        <p class="pv-call">${P.esc(text)}</p>
        <ul class="ss-opts is-big" data-hold>${[["S", "Start", "Đầu thư"], ["E", "End", "Cuối thư"]].map(([x, en, vi]) => `<li class="${open ? (x === ans ? "is-right" : "is-dim") : missed.has(x) ? "is-miss" : ""}"${open || missed.has(x) ? "" : t(x)}>${en} <span lang="vi">${vi}</span></li>`).join("")}</ul>
        ${missed.size && !open ? P.vi(TRY[1]) : ""}</div></article>`;
    }, (f) => list[Math.floor(f / 2)][0]);
    const sel = [0, 0, 0, 0], sets = [W.starts, W.openers, W.plans.map((x) => x[0]), W.ends];
    const names = [["Start", "Lời chào"], ["Say hello", "Hỏi thăm"], ["Your plan", "Kế hoạch"], ["End", "Kết thúc"]];
    const c = P.tap((arg) => { const [i, j] = String(arg).split("|").map(Number); sel[i] = j; P.redraw(); });
    P.add(ch, "grammar", "Write an email", 2, (ctx) => `<article class="pv-slide pv-write">
        ${P.pic(img(W.plans[sel[2]][1]))}<div class="pv-text">${P.kicker(ctx.f ? "Now you write" : "Write an email together", ctx.f ? "Đến lượt em viết" : "Cùng viết một bức thư")}
        <div class="ss-email">${ctx.f ? `<p>______ ,</p><p>______ ?</p><p>This weekend I’m going to ______ .</p><p>______ .</p>` : sel.map((j, i) => `<p>${P.esc(P.nice(sets[i][j]))}</p>`).join("")}</div>
        ${ctx.f ? `<p class="ss-task">Write it in your notebook. Sign your name.</p>${P.vi("Viết vào vở và ký tên em.")}`
          : `<div class="ss-choose" data-hold>${sets.map((set, i) => `<p><b>${names[i][0]}</b>${set.map((x, j) => `<span class="${sel[i] === j ? "is-on" : ""}"${c(`${i}|${j}`)}>${P.esc(P.nice(i === 2 ? x.replace("This weekend I’m going to ", "").replace(/\.$/, "") : x))}</span>`).join("")}</p>`).join("")}</div>`}
        </div></article>`, (f) => (f ? "" : sel.map((j, i) => sets[i][j]).join(" ")));
  }

  const cover = (name, title, titleVi, at = "50% 45%") => ({ image: img(name), title, titleVi, at });
  const ICONS = {};
  ["check", "cross", "star", "ear", "hand", "box", "words", "story", "grammar", "song", "reading", "listen", "writing", "goals", "play", "passage", "close"].forEach((k) => { ICONS[k] = img(`icon-${k}`); });

  window.PeaPresent.start({
    chapter: "Sticker", chapterVi: "Nhãn dán",
    big: "The big suitcase", bigVi: "Chiếc va li lớn",
    tints: ["sun", "sea", "mint", "violet", "plum", "leaf"],
    bigTint: "leather",
    icons: ICONS,
    calm: true,
    immersive: true,
    asks: {
      1: ["What do you take on vacation?", "Đi nghỉ em mang gì?"],
      2: ["What are they going to do?", "Các bạn định làm gì?"],
      3: ["What’s it for? Show me!", "Nó dùng làm gì? Làm động tác nào!"],
      4: ["Can you spell it?", "Em đánh vần được không?"],
      5: ["What can you see?", "Em nhìn thấy gì?"],
      6: ["What is Harry going to do?", "Harry định làm gì?"],
    },
    covers: {
      1: cover("cover-1", "Is that suitcase too heavy?", "Va li đó có nặng quá không?"),
      2: cover("cover-2", "What are you going to do at the beach?", "Ra biển bạn sẽ làm gì?"),
      3: cover("cover-3", "What’s inside Emma’s bag?", "Trong túi của Emma có gì?"),
      4: cover("cover-4", "A cook, a book and a hood!", "Đầu bếp, quyển sách và mũ trùm!"),
      5: cover("cover-5", "You’ve got mail from Barcelona!", "Có thư từ Barcelona!"),
      6: cover("cover-6", "Harry has a busy week!", "Harry có một tuần bận rộn!"),
      big: cover("cover-big", "Cover the suitcase in stickers!", "Dán kín va li nào!"),
    },
    intro: { title: ["Today’s plan", "Hôm nay mình học gì"],
      names: { storyorder: ["Tell the story", "Kể lại truyện"], packing: ["Open the suitcase", "Mở va li"], sounds: ["Hear and point", "Nghe và chỉ"], planner: ["Your week", "Tuần của em"] },
      book: { song: "song", chant: "chant", mail: "reading", radio: "listen", writing: "writing" } },
    goals: {
      1: [["I can name eight things for a vacation.", "Em gọi tên được tám món đồ đi nghỉ."], ["I can say “I can’t wait!”", "Em nói được “I can’t wait!”"]],
      2: [["I can say my plans with going to.", "Em nói được kế hoạch với going to."], ["I can ask “Are you going to …?”", "Em hỏi được “Are you going to …?”"]],
      3: [["I can say what someone is going to take.", "Em nói được ai đó sẽ mang gì."], ["I can sing the packing song.", "Em hát được bài xếp va li."]],
      4: [["I can read book, wool, wood, hood and cook.", "Em đọc được book, wool, wood, hood, cook."]],
      5: [["I can read an email about vacation plans.", "Em đọc hiểu được thư kể kế hoạch đi nghỉ."], ["I can say when: tonight, tomorrow, next week.", "Em nói được thời gian: tối nay, ngày mai, tuần sau."]],
      6: [["I can listen for someone’s plans.", "Em nghe được kế hoạch của người khác."], ["I can start and end an email.", "Em mở đầu và kết thúc được một bức thư."]],
    },
    review: { title: ["Our vacation", "Kỳ nghỉ của chúng mình"], prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Look what you can do!", "Xem em làm được gì này!"], done: ["The suitcase is covered. Have a great vacation!", "Va li kín nhãn rồi. Chúc kỳ nghỉ vui vẻ!"], doneImage: img("bon-voyage") },
    teams: [["Suns", "Đội Mặt Trời"], ["Waves", "Đội Sóng Biển"]],
    flow: {
      1: ["cover", "intro", "words-a:zoom", "yesno", "words-b:listen", "story", "storyorder", "structure", "grammar:quick", "spin", "lesson-review"],
      2: ["cover", "intro", "board", "grammar-intro", "structure", "grammar-steps", "chat", "mystery", "checks", "lesson-review"],
      3: ["cover", "intro", "words:act", "structure", "grammar:table", "packing", "song", "missing", "lesson-review"],
      4: ["cover", "intro", "words:spell", "structure", "grammar:quick", "sounds", "chant", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "words:reveal", "mail", "structure", "grammar", "flash", "lesson-review"],
      6: ["cover", "intro", "radio", "words", "peek", "structure", "grammar:table", "planner", "writing", "order", "lesson-review"],
      big: ["cover", "review-map", "review", "packing", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", yesno: "flip" },
      2: { gram: "flip", quiz: "flip" },
      3: { word: "stack", pattern: "flip" },
      4: { word: "flip", gram: "stack" },
      5: { word: "stack", gram: "flip" },
      6: { word: "flip", quiz: "stack" },
    },
    kinds: {
      storyorder(P, ch) { storyOrder(P, ch); },
      packing(P, ch) { packing(P, ch); },     /* this unit's own slide: open a child's suitcase */
      song(P, ch) { song(P, ch); },
      sounds(P, ch) { sounds(P, ch); },
      chant(P, ch) { chant(P, ch); },
      mail(P, ch) { mail(P, ch); },
      radio(P, ch) { radio(P, ch); },
      planner(P, ch) { planner(P, ch); },
      writing(P, ch) { writing(P, ch); },
    },
    end: "Great work! Have a great vacation!", endVi: "Các em giỏi lắm! Chúc kỳ nghỉ vui vẻ!",
    home: "Sticker Suitcase",
  });
})();
