/* The Pizza Place, Family and Friends 4 Unit 1: presentation mode. The slideshow is ../_kit/present-kit.js
   (covers, today's plan, immersive pictures, lesson reviews, the unit review and the games come from there);
   this file adds the unit's own slides. Each lesson is one table's order on opening day, and runs its own way:
   1 The restaurant   the people in close-up, take the orders (hear an order, tap the dish), the drinks heard first,
                      the story and the whole story, the structure, quick lines, point to it, mystery boxes
   2 Usually or today act the phrases out, the structure, the grammar block by block, not like usual (the usual picture,
                      then today's), put the lines in order, spin the wheel
   3 How often?       every time word on one board, the song (tap the word cards when you hear them), the song's pattern
                      in our own lines, the structure, the pattern table, think of a girl, yes or no, a flash game
   4 Train and tree   spell the words with gaps, our rhyme line by line, the structure, quick rules, which spelling?,
                      which sound is different?, guess the word
   5 Breakfast        a spotlight peek, the words out of the blur, guess before reading, the four children one by one,
                      the whole page, M U V or E?, the structure, the pattern table, match, what's missing
   6 Our meals        each word with its claps, play the recording and number the pictures, circle the word, the structure,
                      the grammar intro and steps, ask and answer as a chat, write my meals, two teams
   Dinner rush        every lesson on one slide, carry ten dishes to the big table, one review slide per lesson, flash,
                      mixed questions, then the can-do ticks
   Every lesson opens on a full-screen picture with an exciting title and today's plan, and ends with its own review.
   Pictures are blank placeholders for now (ART-PROMPTS.md). */
(() => {
  const U = window.PEA_UNIT;
  const lessonOf = (id) => U.lessons.find((L) => L.id === String(id));

  /* a question with two to four choices: a tap picks one, a wrong one goes grey, Next shows the answer */
  function choices(P, ch, part, label, list, drawQ, speak) {
    const M = P.misses();
    let k0 = 0;
    const t = P.tap((arg) => { const it = list[k0]; if (it.choices[Number(arg)] === it.answer) { M.clear(k0); P.redraw(k0 * 2 + 1); } else M.add(k0, arg); });
    P.add(ch, part, label, list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), shown = ctx.f % 2 === 1, it = list[k];
      k0 = k;
      const opts = `<ul class="pv-choices" data-hold>${it.choices.map((c, j) => {
        const right = c === it.answer, miss = M.of(k).has(String(j));
        return `<li><span class="pv-choice${shown && right ? " is-right" : miss ? " is-miss" : ""}"${shown || miss ? "" : t(j)}>${P.esc(P.nice(c))}</span></li>`;
      }).join("")}</ul>`;
      const body = drawQ(it, k, shown);
      const pic = (body.match(/^\s*<figure[\s\S]*?<\/figure>/) || [""])[0];
      return `<article class="pv-slide pv-pick">${pic}<div class="pv-text">${body.replace(pic, "")}${opts}${M.of(k).size && !shown ? P.vi("Chưa đúng. Thử lại nhé!") : ""}</div></article>`;
    }, (f) => speak(list[Math.floor(f / 2)], f % 2 === 1));
  }

  /* ---------- Lesson 1: take the orders. Hear the order, tap the dish (the unit's own slide) ---------- */
  function orders(P, ch) {
    const W = lessonOf(1).words.filter((w) => / of /.test(w.word));
    const list = (ch.big ? [2, 4, 0] : [3, 0, 2, 1, 4]).map((i) => W[i]).filter(Boolean);
    const M = P.misses();
    let k0 = 0;
    const t = P.tap((arg) => { if (W[Number(arg)] === list[k0]) { M.clear(k0); P.redraw(k0 * 2 + 1); } else M.add(k0, arg); });
    const order = (w) => `Can I have a ${w.word}, please?`;
    P.add(ch, "check", "Take the order", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), shown = ctx.f % 2 === 1, w = list[k];
      k0 = k;
      return `<article class="pv-slide pv-orders">
        <div class="pv-ticket"><p class="pv-ticket-top">Table ${k + 1} <span lang="vi">Bàn ${k + 1}</span></p>
          <p class="pv-ticket-order">${shown ? P.esc(P.nice(order(w))) : "“Can I have …, please?”"}</p>
          ${shown ? P.vi(`Cho tôi ${w.vi} nhé.`) : P.vi("Nghe khách gọi món. Chạm vào món đúng.")}</div>
        <ul class="pv-tray" data-hold>${W.map((x, j) => `<li class="${shown && x === w ? "is-right" : M.of(k).has(String(j)) ? "is-miss" : ""}"${shown || M.of(k).has(String(j)) ? "" : t(j, x.word)}>
          <img src="${P.esc(x.image)}" alt="">${shown && x === w ? `<b>${P.esc(x.word)}</b>` : ""}</li>`).join("")}</ul>
      </article>`;
    }, (f) => { const w = list[Math.floor(f / 2)]; return f % 2 ? `Here you are. A ${w.word}.` : order(w); });
  }

  /* ---------- Lesson 2: not like usual. The usual picture, then today's ---------- */
  function notUsual(P, ch) {
    const B = lessonOf(2).builder, rows = B.rows;
    const pairs = [0, 1, 2].map((i) => [rows[i * 2], rows[i * 2 + 1], B.pickers[0].options[i].label]);
    P.add(ch, "grammar", "Not like usual!", pairs.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), today = ctx.f % 2 === 1, [u, n, who] = pairs[k], r = today ? n : u;
      return `<article class="pv-slide pv-usual${today ? " is-today" : ""}">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`${who}: ${today ? "today" : "usually"}`, today ? "hôm nay" : "thường ngày")}
          <p class="pv-stamp">${today ? "Today!" : "Usually"}</p>
          ${P.chips(r.q)}${P.vi(r.qVi)}
          ${today ? `<p class="pv-was">${P.esc(P.nice(K_sentence(u.q)))}</p>` : ""}</div>
      </article>`;
    }, (f) => { const [u, n] = pairs[Math.floor(f / 2)]; return K_sentence(f % 2 ? n.q : u.q); });
  }
  const K_sentence = (q) => window.PeaKit.sentence(q);

  /* ---------- Lesson 3: the song. Tap a word card each time it is sung, then the pattern in our own lines ---------- */
  function song(P, ch) {
    const S = lessonOf(3).song;
    const count = {};
    const t = P.tap((arg) => { count[arg] = (count[arg] || 0) + 1; P.redraw(); });
    P.add(ch, "story", "Song", 2, (ctx) => `<article class="pv-slide pv-song">
        <h2 class="pv-head">${P.esc(P.nice(S.title))} <span lang="vi">${P.esc(S.titleVi)}</span></h2>
        <p class="pv-song-page">Student Book page ${S.page} · track ${S.track}</p>
        <p class="pv-ask">${ctx.f ? "Sing it again! Tap a card when you hear the word." : "Play the song from the book. Listen for these words."}</p>
        ${P.vi(ctx.f ? "Hát lại nào! Nghe thấy từ nào thì chạm vào thẻ đó." : "Mở bài hát trong sách. Lắng nghe những từ này.")}
        <ul class="pv-cards" data-hold>${S.listenFor.map((w, j) => `<li${t(j, w)}><b>${P.esc(w)}</b><span>${count[j] || 0}</span></li>`).join("")}</ul>
      </article>`, () => "");
    P.add(ch, "story", "Usually … but now", S.pairs.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), two = ctx.f % 2 === 1, [a, b, av, bv] = S.pairs[k];
      return `<article class="pv-slide pv-song pv-songpair">
        ${P.kicker(`Like the song ${k + 1} / ${S.pairs.length}`, "Giống bài hát")}
        <p class="pv-big">${P.esc(P.nice(a))}</p>${P.vi(av)}
        ${two ? `<p class="pv-big is-now">${P.esc(P.nice(b))}</p>${P.vi(bv)}` : `<p class="pv-ask">But now? <span lang="vi">Nhưng bây giờ thì sao?</span></p>`}
      </article>`;
    }, (f) => { const p = S.pairs[Math.floor(f / 2)]; return f % 2 ? `${p[0]} ${p[1]}` : p[0]; });
  }

  /* ---------- Lesson 3: think of a girl. Hear two sentences, tap the girl ---------- */
  function girls(P, ch) {
    const G = lessonOf(3).girls, order = [2, 0, 3, 1].map((i) => G[i]);
    const M = P.misses();
    let k0 = 0;
    const t = P.tap((arg) => { if (G[Number(arg)] === order[k0]) { M.clear(k0); P.redraw(k0 * 2 + 1); } else M.add(k0, arg); });
    P.add(ch, "check", "Think of a girl", order.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), shown = ctx.f % 2 === 1, g = order[k];
      k0 = k;
      return `<article class="pv-slide pv-girls">
        <h2 class="pv-head">${shown ? `It’s ${P.esc(g.name)}!` : "Who is it?"} <span lang="vi">${shown ? `Đó là ${P.esc(g.name)}!` : "Đó là bạn nào?"}</span></h2>
        <p class="pv-said">${P.esc(P.nice(g.en))}</p>${shown ? P.vi(g.vi) : ""}
        <ul class="pv-girl-row" data-hold>${G.map((x, j) => `<li class="${shown && x === g ? "is-right" : M.of(k).has(String(j)) ? "is-miss" : ""}"${shown || M.of(k).has(String(j)) ? "" : t(j, x.name)}>
          <img src="${P.esc(x.image)}" alt=""><b>${P.esc(x.name)}</b><span>${P.esc(x.usual)} · ${P.esc(x.now)}</span></li>`).join("")}</ul>
      </article>`;
    }, (f) => { const g = order[Math.floor(f / 2)]; return f % 2 ? `It’s ${g.name}!` : g.en; });
  }

  /* ---------- Lesson 4: the rhyme, line by line, then the whole rhyme ---------- */
  function rhyme(P, ch) {
    const S = lessonOf(4).chant, n = S.lines.length;
    P.add(ch, "story", "Our rhyme", n + 1, (ctx) => `<article class="pv-slide pv-verse">
        <h2 class="pv-head">${P.esc(S.title)} <span lang="vi">${P.esc(S.titleVi)}</span></h2>
        <ol>${S.lines.map(([en, vi], k) => `<li class="${k === ctx.f ? "is-now" : ""}"><span>${P.esc(P.nice(en))}</span>${k === ctx.f ? P.vi(vi) : ""}</li>`).join("")}</ol>
        ${ctx.f === n ? `<p class="pv-ask">Find the long a and long e words! <span lang="vi">Tìm các từ có a dài và e dài!</span></p>` : ""}</article>`,
    (f) => (f < n ? S.lines[f][0] : S.lines.map((l) => l[0]).join(" ")));
  }
  function spelling(P, ch) {
    const A = ["ai", "ay", "a_e"], E = ["ee", "ea", "ey"];
    const list = [4, 2, 7, 0, 5, 3].map((i) => lessonOf(4).words[i]).map((w) => ({ w, choices: w.long === "a" ? A : E, answer: w.sound }));
    choices(P, ch, "check", "Which spelling?", list,
      (it, k, shown) => `${P.pic(it.w.image)}${P.kicker(`Which spelling? ${k + 1} / ${list.length}`, "Viết bằng vần nào?")}
        <p class="pv-big">${shown ? P.esc(it.w.word) : P.esc(it.w.vi)}</p>`,
      (it, shown) => (shown ? `${it.w.word}. ${it.answer.replace("_", " ")}.` : it.w.word));
  }
  function oddSound(P, ch) {
    const list = lessonOf(4).odd.slice(0, 4).map((o) => ({ ...o, choices: o.words }));
    choices(P, ch, "check", "Which sound is different?", list,
      (it, k, shown) => `<h2 class="pv-head">Which sound is different? ${k + 1} / ${list.length} <span lang="vi">Từ nào có âm khác?</span></h2>
        ${shown ? `<p class="pv-ask">${P.esc(it.answer)}! <span lang="vi">Từ này có âm khác.</span></p>` : `<p class="pv-ask">Say each word. <span lang="vi">Đọc từng từ.</span></p>`}`,
      (it, shown) => (shown ? `${it.answer}.` : it.words.join(". ")));
  }

  /* ---------- Lesson 5: the magazine page ---------- */
  function before(P, ch) {
    const R = lessonOf(5).reading;
    P.add(ch, "story", "Before we read", 2, (ctx) => `<article class="pv-slide pv-before">
        <h2 class="pv-head">${ctx.f ? "Where are they from? What do they eat?" : "What do you eat for breakfast?"} <span lang="vi">${ctx.f ? "Các bạn đến từ đâu? Các bạn ăn gì?" : "Em ăn gì vào bữa sáng?"}</span></h2>
        ${ctx.f ? `<ul class="pv-kids">${R.parts.map((p) => `<li><img src="${p.image}" alt=""><b>${P.esc(p.who)}</b><span>${P.esc(p.from)}</span></li>`).join("")}</ul>`
          : `<ul class="pv-kids is-food">${["noodles", "toast", "beans", "pancake"].map((n) => lessonOf(5).words.find((w) => w.word === n)).map((w) => `<li><img src="${w.image}" alt=""><b>${P.esc(w.word)}</b></li>`).join("")}</ul>`}
      </article>`, (f) => (f ? "Where are they from?" : "What do you eat for breakfast?"));
  }
  function articles(P, ch) {
    const R = lessonOf(5).reading;
    R.parts.forEach((p, k) => {
      P.add(ch, "story", `${p.who}`, 2, (ctx) => `<article class="pv-slide pv-read">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`${R.title} ${k + 1} / ${R.parts.length}`, "Bài đọc")}
            <h2 class="pv-head">${P.esc(p.who)} · ${P.esc(p.from)}</h2><p class="pv-para">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi) : ""}</div></article>`,
      (f) => (f ? "" : p.en));
    });
    P.add(ch, "story", "The whole page", 1, () => `<article class="pv-slide pv-whole">
        <h2 class="pv-head">${P.esc(P.nice(R.title))} <span lang="vi">${P.esc(R.titleVi)}</span></h2>
        <div>${R.parts.map((p) => `<section><h3>${P.esc(p.who)} <small>${P.esc(p.from)}</small></h3><p>${P.esc(P.nice(p.en))}</p></section>`).join("")}</div></article>`,
    () => R.parts.map((p) => p.en).join(" "));
  }
  function letters(P, ch) {
    const R = lessonOf(5).reading, names = Object.fromEntries(R.letters);
    const list = R.who.map((d) => ({ ...d, choices: R.letters.map((l) => l[0]) }));
    choices(P, ch, "check", "M, U, V or E?", list,
      (d, k, shown) => `${P.kicker(`M, U, V or E? ${k + 1} / ${list.length}`, "Viết M, U, V hay E?")}
        <p class="pv-prompt">${P.esc(P.nice(d.line))}</p>${P.vi(d.vi)}
        <p class="pv-key-row">${R.letters.map(([l, c]) => `<span><b>${l}</b> ${P.esc(c)}</span>`).join("")}</p>
        ${shown ? `<p class="pv-proof">“${P.esc(P.nice(d.proof))}” · ${P.esc(names[d.answer])}</p>` : ""}`,
      (d, shown) => (shown ? `${d.answer}. ${names[d.answer]}. ${d.proof}.` : d.line));
  }

  /* ---------- Lesson 6: the recording, the circles, the claps and the writing ---------- */
  function listen(P, ch) {
    const S = lessonOf(6).listening, done = [];
    const t = P.tap((arg) => { const n = S.talks.findIndex((x) => x.pic === arg); if (n === done.length && !done.includes(arg)) { done.push(arg); P.redraw(); } });
    const script = S.talks.map((x) => `${x.speaker}: ${x.en}`).join(" ");
    P.add(ch, "story", "Listen and number", 2, (ctx) => `<article class="pv-slide pv-hear">
        <h2 class="pv-head">${ctx.f ? "Listen again. Tap the pictures in order." : "Listen. Who is eating what?"} <span lang="vi">${ctx.f ? "Nghe lại. Chạm tranh theo thứ tự." : "Nghe nhé. Ai đang ăn gì?"}</span></h2>
        <ul data-hold>${S.pictures.map((p) => { const n = done.indexOf(p.id); return `<li class="${n >= 0 ? "is-right" : ""}"${n >= 0 ? "" : t(p.id, `picture ${p.id}`)}><img src="${p.image}" alt=""><b>${p.id}</b><span class="pv-ordnum">${n >= 0 ? n + 1 : ""}</span></li>`; }).join("")}</ul></article>`,
    () => script);
    P.add(ch, "story", "The order", S.talks.length, (ctx) => `<article class="pv-slide pv-hear pv-heard">
        <h2 class="pv-head">What did they say? <span lang="vi">Các bạn đã nói gì?</span></h2>
        <ol>${S.talks.map((x, k) => `<li class="${k === ctx.f ? "is-now" : ""}"><img src="${S.pictures.find((p) => p.id === x.pic).image}" alt="">
          <div><b>${k + 1} = ${x.pic}</b>${k <= ctx.f ? `<p>${P.esc(x.speaker)}: ${P.esc(P.nice(x.en))}</p>${k === ctx.f ? P.vi(x.vi) : ""}` : ""}</div></li>`).join("")}</ol></article>`,
    (f) => S.talks[f].en);
  }
  function circle(P, ch) {
    const S = lessonOf(6).listening;
    const list = S.talks.map((x) => ({ ...x }));
    choices(P, ch, "check", "Circle the word", list,
      (x, k, shown) => `${P.pic(S.pictures.find((p) => p.id === x.pic).image)}${P.kicker(`Listen again ${k + 1} / ${list.length}`, "Nghe lại và chọn từ")}
        <p class="pv-prompt">${P.esc(x.speaker)}: ${shown ? P.esc(P.nice(x.en)) : "…"}</p>${shown ? P.vi(x.vi) : P.vi("Nghe và chọn từ đúng.")}`,
      (x, shown) => (shown ? x.answer : x.en));
  }
  function claps(P, ch) {
    const S = lessonOf(6).syllables;
    const list = S.slice(0, 6);
    P.add(ch, "words", "Clap and count", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), shown = ctx.f % 2 === 1, [word, parts, n] = list[k];
      const w = U.lessons.flatMap((L) => L.words).find((x) => x.word === word || x.word.startsWith(`${word} `));
      return `<article class="pv-slide pv-claps">
        ${w ? P.pic(w.image) : ""}
        <div class="pv-text">${P.kicker(`Clap and count ${k + 1} / ${list.length}`, "Vỗ tay đếm âm tiết")}
          <p class="pv-big">${P.esc(shown ? parts : word)}</p>
          <ol class="pv-hands" aria-label="${shown ? n : "?"} claps">${Array.from({ length: 4 }, (_, j) => `<li class="${shown && j < n ? "is-on" : ""}"></li>`).join("")}</ol>
          ${shown ? `<p class="pv-ask">${n} ${n === 1 ? "clap" : "claps"}! <span lang="vi">${n} âm tiết</span></p>` : `<p class="pv-ask">Say it and clap! <span lang="vi">Đọc và vỗ tay nào!</span></p>`}</div>
      </article>`;
    }, (f) => { const [word, parts] = list[Math.floor(f / 2)]; return f % 2 ? `${parts.replace(/-/g, ". ")}. ${word}.` : word; });
  }
  function writing(P, ch) {
    const W = lessonOf(6).writing, chosen = {};
    const t = P.tap((arg) => { const [i, j] = arg.split("-").map(Number); chosen[i] = W.frames[i].options[j]; P.redraw(); });
    P.add(ch, "story", "Write: my meals", 2, (ctx) => `<article class="pv-slide pv-write">
        <h2 class="pv-head">${P.esc(W.title)} <span lang="vi">${ctx.f ? "Chép đoạn văn vào vở." : "Chọn từ cho đoạn văn của cả lớp."}</span></h2>
        <ol>${W.frames.map((f, i) => `<li><span>${P.esc(P.nice(f.before))} <b>${P.esc(P.nice(chosen[i] || "______"))}</b>${P.esc(f.after)}</span>
          ${ctx.f ? "" : `<span class="pv-opts" data-hold>${f.options.map((o, j) => `<span class="pv-opt${chosen[i] === o ? " is-on" : ""}"${t(`${i}-${j}`, o)}>${P.esc(P.nice(o))}</span>`).join("")}</span>`}</li>`).join("")}</ol></article>`,
    () => W.frames.map((f, i) => `${f.before} ${chosen[i] || ""}${f.after}`).join(" "));
  }

  /* ---------- the dinner rush: say the dish, carry it to the big table ---------- */
  function rush(P, ch) {
    const items = U.collect.items;
    P.add(ch, "recap", "The dinner rush", items.length + 1, (ctx) => `<article class="pv-slide pv-rush">
        <h2 class="pv-head">${ctx.f === items.length ? "Every dish is served!" : "Say it in English. Serve the dish!"} <span lang="vi">${ctx.f === items.length ? "Món nào cũng đã lên bàn!" : "Nói bằng tiếng Anh rồi mang món ra bàn!"}</span></h2>
        <ol>${items.map((it, k) => (k < ctx.f ? `<li class="is-served"><img src="${it.image}" alt=""><b>${P.esc(it.word)}</b></li>`
          : k === ctx.f ? `<li class="is-next"><img src="${it.image}" alt=""><span lang="vi">${P.esc(it.vi)}</span></li>` : `<li><span class="pv-plate">${k + 1}</span></li>`)).join("")}</ol></article>`,
    (f) => (f === 0 ? "" : f === items.length ? U.collect.cheerAll : items[f - 1].word));
  }

  window.PeaPresent.start({
    chapter: "Table", chapterVi: "Bàn",
    big: "Dinner rush", bigVi: "Giờ cao điểm",
    tints: ["tomato", "basil", "cheese", "oven", "crust", "olive"],
    bigTint: "chalk",
    calm: true,
    immersive: true,
    rate: 0.8,
    asks: {
      1: ["What’s this?", "Đây là gì?"],
      2: ["What are they doing?", "Họ đang làm gì?"],
      3: ["How often?", "Bao lâu một lần?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What’s for breakfast?", "Bữa sáng có gì?"],
      6: ["What’s this?", "Đây là gì?"],
    },
    covers: {
      1: { image: "assets/img/story-4.webp", title: "We’re the first customers?!", titleVi: "Chúng mình là khách đầu tiên ư?!", at: "50% 40%" },
      2: { image: "assets/img/story-2.webp", title: "Green uniforms today? Why?", titleVi: "Hôm nay đồng phục xanh lá? Sao thế?", at: "50% 40%" },
      3: { image: "assets/img/girl-sarah.webp", title: "Always, sometimes or never?", titleVi: "Luôn luôn, thỉnh thoảng hay không bao giờ?", at: "50% 40%" },
      4: { image: "assets/img/train.webp", title: "A cake on a train in the rain!", titleVi: "Bánh ngọt trên tàu hỏa giữa trời mưa!", at: "50% 45%" },
      5: { image: "assets/img/kid-huong.webp", title: "Noodle soup for breakfast?", titleVi: "Bữa sáng ăn phở ư?", at: "50% 40%" },
      6: { image: "assets/img/listen-b.webp", title: "Pancakes on Saturdays!", titleVi: "Thứ Bảy có bánh kếp!", at: "50% 45%" },
      big: { image: "assets/img/rush.webp", title: "The dinner rush is here!", titleVi: "Giờ cao điểm bữa tối đến rồi!", at: "50% 45%" },
    },
    teams: [["Pepperoni", "Đội Xúc xích"], ["Mushroom", "Đội Nấm"]],
    intro: {
      title: ["Today’s order", "Hôm nay mình học gì"],
      names: {
        orders: ["Take the order", "Nhận món"], notusual: ["Not like usual!", "Khác thường ngày!"], girls: ["Think of a girl", "Đoán bạn gái"],
        spelling: ["Which spelling?", "Vần nào?"], oddsound: ["Different sound", "Âm khác"], letters: ["M, U, V or E?", "M, U, V hay E?"],
        circle: ["Circle the word", "Chọn từ"], claps: ["Clap and count", "Vỗ tay đếm"], rush: ["Dinner rush", "Giờ cao điểm"],
      },
      book: { song: "song", rhyme: "chant", before: "reading", articles: "reading", listen: "listen", writing: "writing" },
    },
    goals: {
      1: [["I can name nine restaurant words.", "Em gọi tên được chín từ về nhà hàng."], ["I can order: Can I have a bowl of soup, please?", "Em gọi món được: Can I have a bowl of soup, please?"]],
      2: [["I can say what people usually do.", "Em nói được việc mọi người thường làm."], ["I can say what they are doing today.", "Em nói được việc họ đang làm hôm nay."]],
      3: [["I can say how often with always, usually, sometimes, rarely and never.", "Em nói được mức độ thường xuyên với always, usually, sometimes, rarely, never."], ["I can use now, right now, today and at the moment.", "Em dùng được now, right now, today, at the moment."]],
      4: [["I can read long a words: train, tray, cake.", "Em đọc được từ có a dài: train, tray, cake."], ["I can read long e words: tree, leaves, key.", "Em đọc được từ có e dài: tree, leaves, key."]],
      5: [["I can read about breakfast around the world.", "Em đọc hiểu bài về bữa sáng khắp thế giới."], ["I can say what I usually have for breakfast.", "Em nói được bữa sáng em thường ăn gì."]],
      6: [["I can ask and answer about meals.", "Em hỏi và trả lời được về bữa ăn."], ["I can clap and count syllables.", "Em vỗ tay đếm được âm tiết."]],
    },
    review: {
      title: ["Today’s orders: what we learned", "Các đơn hôm nay: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Kitchen check: I can …", "Kiểm tra cuối ca: em làm được …"],
      done: ["Opening day is a success!", "Ngày khai trương thật thành công!"],
      doneImage: "assets/img/hero.webp",
    },
    flow: {
      1: ["cover", "intro", "words-a:zoom", "orders", "words-b:listen", "story", "story-all", "structure", "grammar:quick", "find", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:act", "structure", "grammar", "notusual", "order", "spin", "lesson-review"],
      3: ["cover", "intro", "board", "song", "structure", "grammar:table", "girls", "yesno", "flash", "lesson-review"],
      4: ["cover", "intro", "words:spell", "rhyme", "structure", "grammar:quick", "spelling", "oddsound", "guess", "lesson-review"],
      5: ["cover", "intro", "peek", "words:reveal", "before", "articles", "letters", "structure", "grammar:table", "match", "missing", "lesson-review"],
      6: ["cover", "intro", "claps", "words", "listen", "circle", "structure", "grammar-intro", "grammar-steps", "chat", "writing", "teams", "lesson-review"],
      big: ["cover", "review-map", "rush", "review", "orders", "flash", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "flip" },
      2: { word: "stack", gram: "flip" },
      3: { board: "flip", pattern: "flip" },
      4: { word: "stack", gram: "stack" },
      5: { word: "flip", pattern: "stack" },
      6: { word: "stack", gram: "flip" },
    },
    kinds: {
      orders(P, ch) { orders(P, ch); },       /* hear a table's order, tap the dish on the tray */
      notusual(P, ch) { notUsual(P, ch); },   /* the usual picture, then today's, with a stamp */
      song(P, ch) { song(P, ch); },           /* the book's song: tap a word card each time it is sung */
      girls(P, ch) { girls(P, ch); },         /* think of a girl: two sentences, tap the girl */
      rhyme(P, ch) { rhyme(P, ch); },         /* our long a and long e rhyme, line by line */
      spelling(P, ch) { spelling(P, ch); },   /* ai, ay or a_e? ee, ea or ey? */
      oddsound(P, ch) { oddSound(P, ch); },   /* which sound is different? */
      before(P, ch) { before(P, ch); },       /* before reading: our breakfast, then the four children */
      articles(P, ch) { articles(P, ch); },   /* the magazine page, one child at a time, then the whole page */
      letters(P, ch) { letters(P, ch); },     /* M, U, V or E? with the words that prove it */
      listen(P, ch) { listen(P, ch); },       /* play the recording, number the pictures */
      circle(P, ch) { circle(P, ch); },       /* listen again, choose the word */
      claps(P, ch) { claps(P, ch); },         /* clap and count the syllables */
      writing(P, ch) { writing(P, ch); },     /* choose the class's sentences about meals */
      rush(P, ch) { rush(P, ch); },           /* the dinner rush: say the dish, serve it */
    },
    end: "Opening day is over. The food here is great!", endVi: "Ngày khai trương đã xong. Đồ ăn ở đây tuyệt lắm!",
    home: "The Pizza Place",
  });
})();
