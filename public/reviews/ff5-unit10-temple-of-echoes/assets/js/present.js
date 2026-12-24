/* Temple of Echoes, Family and Friends 5 Unit 10: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one trench of Dr. Mai’s dig, and each trench is dug its own way.
   1 Behind the stone door  the dig diary prints part by part, the whole story, the phrases out of the blur, WHAT WAS IT FOR?
                            (a find: what did people do with it?), the structure, quick lines, open the dig squares
   2 Finds at the dig       close-ups of each find, THE -FUL STAMP (a noun, then stamp -ful on it), the structure,
                            the grammar as a pattern table, odd one out, a flash game
   3 Someone, anything      the structure first, the rule, spell the words, THE WORD GRID (some / any / every / no +
                            one / thing / where, the teacher taps a square), the steps, which word fits?, yes or no, the wheel
   4 The echo hall          hear each word before seeing it, the structure, the grammar block by block, THE ECHO (say it,
                            pick the tag, the hall echoes it back), ask and answer, guess the word (the teacher picks letters)
   5 The Heavenly Horse     act the words out, THE READING as five museum labels, the whole text, FIND THE NUMBER,
                            the structure, the grammar as a pattern table, match
   6 At the museum          THE LISTENING (Ms. Hoa’s tour), THE TIMELINE (tap the places oldest first), every word on one
                            board, the structure, the grammar, THE TICKET DESK (ask, then hear the answer), point to it
   7 A visit to the Colosseum  THE WRITING: Kate’s diary part by part, spell the words, THE CHISEL (a plain sentence gets
                            its details), your own diary page, the structure, quick lines, say it in English, two teams
   8 Everything changes     THE SONG (tap the words you hear), THEN OR NOW?, hear half the words first, act the rest,
                            the structure, the rule before its steps, the echo again, put it in order, what’s missing
   The temple door          every trench on one slide, one review slide per trench, the echo, a flash game, mixed questions,
                            the can-do list, then the door swings open
   Every trench opens on a full-screen picture with an exciting title and today’s plan (four picture quarters), ends with its own
   review, and every picture-led slide shows its picture full height beside the words (immersive). The teacher’s tap decides in
   every game: a tapped answer is the class’s answer, a wrong one goes grey and the class tries again; Next still plays in order. */
(() => {
  const K = window.PeaKit, U = window.PEA_UNIT;
  const img = (name) => `assets/img/${name}.webp`;
  const L = (id) => U.lessons.find((x) => x.id === id);
  const next = () => window.PeaPresent.show.next();
  const step = () => window.PeaPresent.show.pos.f;
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  /* a Hear button: reads its text aloud (the stage ignores clicks on buttons, so it never moves the show on) */
  const hear = (P, text, label = "Hear it", labelVi = "Nghe") => `<button type="button" class="te-hear" data-te-say="${P.esc(K.plain(text))}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-te-say]"); if (b) K.say(b.dataset.teSay, { rate: 0.8 }); });
  const task = (P, en, viText) => `<p class="te-task">${P.esc(en)}</p>${P.vi(viText)}`;
  const choice = (P, t, open, right, miss, value, text) => `<li class="${open ? (value === right ? "is-right" : "is-dim") : miss.has(value) ? "is-miss" : ""}"${open || miss.has(value) ? "" : t(value)}>${text}</li>`;
  /* a two-step question: the class picks (a wrong pick goes grey), then the answer opens */
  function pickRounds(P, ch, label, rounds, draw, speak) {
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === rounds[k].answer) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", label, rounds.length * 2, (ctx) => { const k = Math.floor(ctx.f / 2); return draw(rounds[k], k, ctx.f % 2 === 1, M.of(k), t); },
      (f) => speak(rounds[Math.floor(f / 2)], f % 2 === 1));
  }

  /* ---------- Trench A1: what was it for? a find, and what people did with it ---------- */
  const FINDS = [
    { pic: "story-2", find: "a very old pot", answer: "They cooked rice in it.", options: ["They cooked rice in it.", "They wore it.", "They danced on it."], vi: "Họ nấu cơm trong đó." },
    { pic: "story-3", find: "a bracelet with blue stones", answer: "Someone wore it.", options: ["Someone cooked in it.", "Someone wore it.", "Someone slept on it."], vi: "Ai đó đã đeo nó." },
    { pic: "story-4", find: "a carving of dancers", answer: "Maybe they danced at festivals.", options: ["Maybe they danced at festivals.", "Maybe they cooked rice.", "Maybe they played soccer."], vi: "Có lẽ họ đã nhảy múa trong lễ hội." },
    { pic: "story-5", find: "a big locked door", answer: "There’s something behind it!", options: ["There’s nothing here.", "There’s something behind it!", "It’s a pot."], vi: "Có thứ gì đó phía sau nó!" },
  ];
  function whatFor(P, ch) {
    pickRounds(P, ch, "What was it for?", FINDS, (r, k, open, miss, t) => `<article class="pv-slide te-whatfor">
        ${P.pic(img(r.pic))}
        <div class="pv-text">${P.kicker(`What was it for? ${k + 1} / ${FINDS.length}`, "Dùng để làm gì?")}
          <p class="te-find"><span>Find ${k + 1}</span> ${P.esc(P.nice(r.find))}</p>
          ${task(P, "What did people do with it long ago?", "Người xưa đã làm gì với nó?")}
          <ul class="te-choices" data-hold>${r.options.map((x) => choice(P, t, open, r.answer, miss, x, P.esc(P.nice(x)))).join("")}</ul>
          ${open ? P.vi(r.vi) : miss.size ? task(P, "Not this one. Look again!", "Chưa đúng. Nhìn lại nhé!") : ""}</div>
      </article>`, (r, open) => (open ? r.answer : `${r.find}. What did people do with it?`));
  }

  /* ---------- Trench B1: the -ful stamp ---------- */
  const FUL = [
    { noun: "color", adj: "colorful", vi: "nhiều màu sắc", pic: "colorful", line: "The carving is colorful." },
    { noun: "use", adj: "useful", vi: "có ích", pic: "useful", line: "A brush is useful at a dig." },
    { noun: "beauty", adj: "beautiful", vi: "đẹp", pic: "jewelry", line: "The jewelry is beautiful.", note: "y → i" },
    { noun: "care", adj: "careful", vi: "cẩn thận", pic: "careful", line: "Be careful! The pot is very old." },
  ];
  function fulStamp(P, ch) {
    FUL.forEach((x, k) => {
      P.add(ch, "words", `-ful ${k + 1}`, 2, (ctx) => `<article class="pv-slide te-ful">
          ${P.pic(img(x.pic))}
          <div class="pv-text">${P.kicker(`The -ful stamp ${k + 1} / ${FUL.length}`, "Con dấu -ful")}
            <p class="te-stamp"><span class="te-noun">${P.esc(ctx.f ? x.adj.replace(/ful$/, "") : x.noun)}</span>${ctx.f ? '<span class="te-ful-mark">ful</span>' : '<span class="te-ful-wait">+ ful ?</span>'}</p>
            ${ctx.f ? `${x.note ? `<p class="te-note">${P.esc(x.note)}</p>` : ""}<p class="te-line">${P.esc(P.nice(x.line))}</p>${P.vi(x.vi)}` : task(P, "Add -ful. What’s the new word?", "Thêm -ful. Từ mới là gì?")}</div>
        </article>`, (f) => (f ? `${x.adj}. ${x.line}` : `${x.noun} plus ful?`));
    });
  }

  /* ---------- Trench C1 and the door: the word grid ---------- */
  function wordGrid(P, ch) {
    const B = L("3").builder, open = new Set();
    const t = P.tap((arg) => { open.add(arg); P.redraw(); const [i, j] = arg.split(",").map(Number); const r = K.row(B, [i, j]); K.say(K.plain(K.sentence(r.a)), { rate: 0.8 }); });
    P.add(ch, "words", "The word grid", 1, () => `<article class="pv-slide te-grid">
        <div class="te-head"><p class="pv-call">some · any · every · no</p>${task(P, "Tap a square. Make the word and say a sentence with it.", "Chạm vào một ô. Ghép từ và nói một câu với từ đó.")}</div>
        <table class="te-ptable" data-hold><thead><tr><th></th>${B.pickers[1].options.map((o) => `<th>-${P.esc(o.label)}</th>`).join("")}</tr></thead>
        <tbody>${B.pickers[0].options.map((a, i) => `<tr><th>${P.esc(a.label)}-</th>${B.pickers[1].options.map((b, j) => { const key = `${i},${j}`, r = K.row(B, [i, j]);
          return open.has(key) ? `<td class="is-open"><b>${P.esc(K.sentence(r.q))}</b><span>${P.esc(P.nice(K.sentence(r.a)))}</span></td>` : `<td${t(key, `${a.label} plus ${b.label}`)}><span class="te-q">?</span></td>`; }).join("")}</tr>`).join("")}</tbody></table>
      </article>`, () => "some, any, every, no");
  }
  const PICK = [
    { line: "Look! There’s ___ shiny in the sand!", answer: "something", options: ["something", "anything", "nothing"], pic: "something", vi: "Nhìn kìa! Có thứ gì đó lấp lánh trong cát!" },
    { line: "It’s so dark. I can’t see ___.", answer: "anything", options: ["something", "anything", "everything"], pic: "anything", vi: "Tối quá. Mình không thấy gì cả." },
    { line: "___ is smiling. What a great find!", answer: "Everyone", options: ["Everyone", "Nobody", "Anyone"], pic: "everyone", vi: "Mọi người đều đang cười. Phát hiện tuyệt quá!" },
    { line: "We opened the box. There was ___ in it.", answer: "nothing", options: ["anything", "nothing", "someone"], pic: "nothing", vi: "Chúng mình mở hộp. Trong đó không có gì." },
  ];
  function pickWord(P, ch) {
    pickRounds(P, ch, "Which word fits?", PICK, (r, k, open, miss, t) => `<article class="pv-slide te-pick">
        ${P.pic(img(r.pic))}
        <div class="pv-text">${P.kicker(`Which word fits? ${k + 1} / ${PICK.length}`, "Từ nào phù hợp?")}
          <p class="te-gap">${P.esc(P.nice(open ? r.line.replace("___", r.answer) : r.line))}</p>
          <ul class="te-choices" data-hold>${r.options.map((x) => choice(P, t, open, r.answer, miss, x, P.esc(x))).join("")}</ul>
          ${open ? P.vi(r.vi) : miss.size ? task(P, "Not this one. Try again!", "Chưa đúng. Thử lại nhé!") : ""}</div>
      </article>`, (r, open) => (open ? r.line.replace("___", r.answer) : r.line.replace("___", "blank")));
  }

  /* ---------- the unit's own slide: the echo (say it, pick the tag, the hall echoes it back) ---------- */
  const ECHO = [
    { line: "This block is heavy,", answer: "isn’t it?", options: ["isn’t it?", "is it?", "doesn’t it?"], pic: "heavy", vi: "Khối đá này nặng nhỉ?" },
    { line: "The steps are narrow,", answer: "aren’t they?", options: ["isn’t it?", "aren’t they?", "are they?"], pic: "narrow", vi: "Bậc thang hẹp nhỉ?" },
    { line: "The pot isn’t new,", answer: "is it?", options: ["is it?", "isn’t it?", "does it?"], pic: "broken", vi: "Cái nồi không mới, phải không?" },
    { line: "People lived here long ago,", answer: "didn’t they?", options: ["weren’t they?", "didn’t they?", "did they?"], pic: "story-1", vi: "Người xưa đã sống ở đây, phải không?" },
    { line: "You can hear the echo,", answer: "can’t you?", options: ["can you?", "don’t you?", "can’t you?"], pic: "echo-hall", vi: "Bạn nghe thấy tiếng vang, phải không?" },
  ];
  const ECHO_BIG = [
    { line: "The temple is ancient,", answer: "isn’t it?", options: ["is it?", "isn’t it?", "aren’t they?"], pic: "ancient", vi: "Ngôi đền rất cổ xưa nhỉ?" },
    { line: "The horse was made of bronze,", answer: "wasn’t it?", options: ["wasn’t it?", "was it?", "isn’t it?"], pic: "heavenly-horse", vi: "Con ngựa được làm bằng đồng, phải không?" },
    { line: "The museum doesn’t open at seven,", answer: "does it?", options: ["doesn’t it?", "does it?", "is it?"], pic: "museum", vi: "Bảo tàng không mở cửa lúc bảy giờ, phải không?" },
  ];
  function echo(P, ch) {
    const list = ch.big ? ECHO_BIG : ch.L && ch.L.id === "8" ? [ECHO_BIG[0], ECHO[2], ECHO[3]] : ECHO;
    pickRounds(P, ch, "The echo", list, (r, k, open, miss, t) => `<article class="pv-slide te-echo">
        ${P.pic(img(r.pic))}
        <div class="pv-text">${P.kicker(`The echo ${k + 1} / ${list.length}`, "Tiếng vang")}
          <p class="te-say">${P.esc(P.nice(r.line))} <b class="te-tag${open ? " is-set" : ""}">${open ? P.esc(P.nice(r.answer)) : "…?"}</b></p>
          ${open ? `<p class="te-rings" aria-hidden="true"><span>${P.esc(P.nice(r.answer))}</span><span>${P.esc(P.nice(r.answer))}</span><span>${P.esc(P.nice(r.answer))}</span></p>${P.vi(r.vi)}`
            : `<ul class="te-choices is-tags" data-hold>${r.options.map((x) => choice(P, t, open, r.answer, miss, x, P.esc(P.nice(x)))).join("")}</ul>
               ${task(P, miss.size ? "The hall stays quiet. Try another tag!" : "Which tag does the hall echo back?", miss.size ? "Sảnh im lặng. Thử câu hỏi đuôi khác!" : "Sảnh vang lại câu hỏi đuôi nào?")}`}</div>
      </article>`, (r, open) => (open ? `${r.line} ${r.answer} ${r.answer} ${r.answer}` : `${r.line} …`));
  }

  /* ---------- Trench A2, the reading: five museum labels, the whole text, then find the number ---------- */
  function labels(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    R.paras.forEach((p, k) => {
      P.add(ch, "story", `Label ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read te-label">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`The Heavenly Horse ${k + 1} / ${R.paras.length}`, "Bài đọc")}
            <div class="te-card"><p class="te-card-no">Label ${k + 1}</p><p class="te-para">${P.esc(P.nice(p.en))}</p></div>${ctx.f ? P.vi(p.vi) : ""}
            ${hear(P, p.en)}</div>
        </article>`, (f) => (f ? "" : p.en));
    });
    const all = R.paras.map((p) => p.en).join(" ");
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide te-whole">
        <div class="te-sheet"><p class="te-sheet-title">${P.esc(P.nice(R.title))}</p>${R.paras.map((p, i) => `<p><b>${i + 1}</b> ${P.esc(P.nice(p.en))}</p>`).join("")}${hear(P, all, "Hear it all", "Nghe cả bài")}</div>
      </article>`, () => R.title);
  }
  const NUMS = [
    { q: "When did the farmers find the tomb?", answer: "1969", options: ["1969", "1869", "2019"], proof: "In 1969, some farmers in China were digging under the ground.", say: "nineteen sixty-nine", pic: "tomb" },
    { q: "How old was the tomb?", answer: "about 2,000 years", options: ["about 200 years", "about 2,000 years", "about 20 years"], proof: "It was about two thousand years old!", pic: "tomb" },
    { q: "How many hooves touch the swallow?", answer: "one", options: ["one", "two", "four"], proof: "Only one hoof is touching something.", pic: "hoof" },
    { q: "How tall is the bronze horse?", answer: "about 35 cm", options: ["about 35 cm", "about 35 m", "about 3 cm"], proof: "It is only about thirty-five centimeters tall.", pic: "heavenly-horse" },
  ];
  function numbers(P, ch) {
    pickRounds(P, ch, "Find the number", NUMS, (r, k, open, miss, t) => `<article class="pv-slide te-num">
        ${P.pic(img(r.pic))}
        <div class="pv-text">${P.kicker(`Find the number ${k + 1} / ${NUMS.length}`, "Tìm con số")}
          <p class="te-clue">${P.esc(P.nice(r.q))}</p>
          <ul class="te-choices is-nums" data-hold>${r.options.map((x) => choice(P, t, open, r.answer, miss, x, P.esc(x))).join("")}</ul>
          ${open ? `<p class="te-proof">“${P.esc(P.nice(r.proof))}”</p>` : task(P, miss.size ? "Look back at the labels. Try again!" : "Find the number in the text.", miss.size ? "Đọc lại các nhãn rồi thử lại nhé." : "Tìm con số trong bài đọc.")}</div>
      </article>`, (r, open) => (open ? r.proof : r.q));
  }

  /* ---------- Trench B2, the listening: Ms. Hoa’s tour, then the timeline, then the ticket desk ---------- */
  function guideListen(P, ch) {
    const Li = ch.L && ch.L.listening;
    if (!Li) return;
    const all = Li.lines.map(([, en]) => en).join(" ");
    P.add(ch, "story", "Listen to Ms. Hoa", 1, () => `<article class="pv-slide te-guide">
        ${P.pic(Li.image)}
        <div class="pv-text">${P.kicker("Listening", "Bài nghe")}
          <p class="pv-call">${P.esc(P.nice(Li.title))}</p>
          ${task(P, "Listen to the museum guide. Which four places does she talk about?", "Nghe cô hướng dẫn viên. Cô nói về bốn công trình nào?")}
          ${hear(P, all, "Play the tour", "Nghe bài giới thiệu")}</div>
      </article>`, () => "");
  }
  function timeline(P, ch) {
    const Li = (ch.L && ch.L.listening) || L("6").listening, S = Li.sites;
    const order = S.map((_, k) => k), shown = S.map((_, k) => (k + 2) % S.length);
    let miss = new Set();
    /* the places are listed oldest first, so the right place for step f is place f */
    const t = P.tap((arg) => { const k = Number(arg); if (k === step()) { miss = new Set(); next(); } else { miss.add(k); P.redraw(); } });
    P.add(ch, "check", "The timeline", S.length + 1, (ctx) => {
      const placed = order.slice(0, ctx.f);
      return `<article class="pv-slide te-time">
        <div class="te-head"><p class="pv-call">Oldest → newest</p>${ctx.f < S.length ? task(P, miss.size ? "Not that one. Which is older?" : `Which place is number ${ctx.f + 1}? Tap it.`, miss.size ? "Chưa đúng. Công trình nào cổ hơn?" : `Công trình số ${ctx.f + 1} là gì? Chạm vào nhé.`) : task(P, "The Great Pyramid is the oldest!", "Đại Kim tự tháp là công trình cổ nhất!")}</div>
        <ol class="te-line-up">${S.map((_, n) => { const s = placed[n] != null ? S[placed[n]] : null;
          return `<li class="${s ? "is-set" : ""}"><span class="te-n">${n + 1}</span>${s ? `<img src="${P.esc(s.image)}" alt=""><b>${P.esc(P.nice(s.name))}</b><span>${P.esc(s.age)}</span>` : "<i>?</i>"}</li>`; }).join("")}</ol>
        ${ctx.f < S.length ? `<ul class="te-sites" data-hold>${shown.filter((k) => !placed.includes(k)).map((k) => `<li class="${miss.has(k) ? "is-miss" : ""}"${miss.has(k) ? "" : t(k, S[k].name)}><img src="${P.esc(S[k].image)}" alt=""><b>${P.esc(P.nice(S[k].name))}</b></li>`).join("")}</ul>` : ""}
      </article>`;
    }, (f) => (f && f <= S.length ? `${S[order[f - 1]].name}. ${Li.lines[S[order[f - 1]].line][1]}` : "Put the places in order, oldest first."));
  }
  function deskQA(P, ch) {
    const D = ch.L && ch.L.desk;
    if (!D) return;
    D.forEach((d, k) => {
      P.add(ch, "check", `Ticket desk ${k + 1}`, 2, (ctx) => `<article class="pv-slide te-desk">
          ${P.pic(d.image)}
          <div class="pv-text">${P.kicker(`At the ticket desk ${k + 1} / ${D.length}`, "Ở quầy vé")}
            <div class="te-ticket"><p class="te-q">${P.esc(P.nice(d.q))}</p>${P.vi(d.qVi)}</div>
            ${ctx.f ? `<div class="te-ticket is-answer"><p class="te-a">${P.esc(P.nice(d.a))}</p>${P.vi(d.aVi)}</div>` : task(P, "Ask the question. What does the museum say?", "Em hỏi câu hỏi. Bảo tàng trả lời thế nào?")}</div>
        </article>`, (f) => (f ? d.a : d.q));
    });
  }

  /* ---------- Trench C2, the writing: Kate’s diary, the chisel, your own page ---------- */
  function diary(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    W.text.forEach((p, k) => {
      P.add(ch, "story", `Kate’s diary ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read te-diary">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Kate’s diary ${k + 1} / ${W.text.length}`, "Nhật ký của Kate")}
            <div class="te-page"><p class="te-para">${P.esc(P.nice(p.en))}</p></div>${ctx.f ? P.vi(p.vi) : ""}
            ${hear(P, p.en)}</div>
        </article>`, (f) => (f ? "" : p.en));
    });
  }
  function chisel(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    W.details.forEach((d, k) => {
      P.add(ch, "check", `Chisel ${k + 1}`, 3, (ctx) => `<article class="pv-slide te-chisel">
          ${P.pic(d.image)}
          <div class="pv-text">${P.kicker(`Add the details ${k + 1} / ${W.details.length}`, "Thêm chi tiết")}
            <p class="te-plain${ctx.f === 2 ? " is-gone" : ""}">${P.esc(P.nice(d.plain))}</p>
            ${ctx.f === 0 ? task(P, d.how, d.howVi) : ""}
            ${ctx.f >= 1 ? `<p class="te-adds">${d.add.map((a) => `<span>${P.esc(P.nice(a))}</span>`).join("")}</p>` : ""}
            ${ctx.f === 2 ? `<p class="te-full">${P.esc(P.nice(d.full))}</p>${P.vi(d.vi)}` : ""}</div>
        </article>`, (f) => (f === 2 ? d.full : f === 1 ? d.add.join(" ") : d.plain));
    });
    P.add(ch, "check", "Your diary page", 1, () => `<article class="pv-slide te-pad">
        <div class="te-head"><p class="pv-call">Write about a visit to an old place.</p>${P.vi("Viết về một chuyến thăm một nơi cổ xưa.")}</div>
        <div class="te-sheet is-pad"><p>Last ______, I visited ______.</p><p>It’s a ______, ______ building.</p><p>It’s about ______ years old.</p><p>It was the most ______ day!</p></div>
      </article>`, () => "Write about a visit to an old place.");
  }

  /* ---------- Trench D2: the song, and then or now? ---------- */
  const SONG_PICS = { everything: "change", change: "change", ancient: "ancient", past: "past", future: "future", build: "build" };
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const heard = new Set();
    const t = P.tap((k) => { if (heard.has(k)) heard.delete(k); else heard.add(k); P.redraw(); });
    P.add(ch, "story", "Listen to the song", 2, (ctx) => `<article class="pv-slide te-song">
        <div class="te-head"><p class="pv-call">${P.esc(P.nice(G.title))} <span class="te-page-no">Student Book page ${G.page}</span></p>
          ${ctx.f ? task(P, "Sing it again, all together!", "Cả lớp hát lại nhé!") : task(P, "Play the song. Tap the words you hear.", "Mở bài hát. Chạm vào từ em nghe thấy.")}</div>
        <ul class="te-words" data-hold>${G.listenFor.map((w, k) => `<li class="${heard.has(String(k)) ? "is-on" : ""}"${t(k, w)}><img src="${img(SONG_PICS[w] || "song")}" alt=""><b>${P.esc(P.nice(w))}</b></li>`).join("")}</ul>
      </article>`, () => G.title);
  }
  function thenNow(P, ch) {
    const T = (ch.L && ch.L.thenNow) || L("8").thenNow;
    const rounds = T.flatMap((x, k) => (k % 2 ? [{ pic: x.nowImg, name: x.now, nameVi: x.nowVi, answer: "now", line: x.line }, { pic: x.thenImg, name: x.then, nameVi: x.thenVi, answer: "then", line: x.line }]
      : [{ pic: x.thenImg, name: x.then, nameVi: x.thenVi, answer: "then", line: x.line }, { pic: x.nowImg, name: x.now, nameVi: x.nowVi, answer: "now", line: x.line }]));
    pickRounds(P, ch, "Then or now?", rounds, (r, k, open, miss, t) => `<article class="pv-slide te-then">
        ${P.pic(r.pic)}
        <div class="pv-text">${P.kicker(`Then or now? ${k + 1} / ${rounds.length}`, "Xưa hay nay?")}
          <p class="te-clue">${P.esc(P.nice(r.name))}</p>${P.vi(r.nameVi)}
          <ul class="te-choices is-then" data-hold>${choice(P, t, open, r.answer, miss, "then", "Long ago <span lang=\"vi\">Ngày xưa</span>")}${choice(P, t, open, r.answer, miss, "now", "Now <span lang=\"vi\">Bây giờ</span>")}</ul>
          ${open ? `<p class="te-proof">${P.esc(P.nice(r.line))}</p>` : task(P, "Long ago or now?", "Ngày xưa hay bây giờ?")}</div>
      </article>`, (r, open) => (open ? r.line : `${r.name}. Long ago or now?`));
  }

  window.PeaPresent.start({
    chapter: "Trench", chapterVi: "Hố",
    big: "The temple door", bigVi: "Cửa đền",
    tints: ["jade", "apricot", "madder", "lapis", "teal", "ochre", "rose", "slate"],
    bigTint: "key",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.78,
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["What did they find?", "Các bạn tìm thấy gì?"],
      3: ["Which word is it?", "Đó là từ nào?"],
      4: ["What is it like?", "Nó như thế nào?"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["What can you see at the museum?", "Em thấy gì ở bảo tàng?"],
      7: ["What’s this?", "Đây là gì?"],
      8: ["What’s the word?", "Đó là từ gì?"],
    },
    teams: [["Diggers", "Đội Đào"], ["Brushers", "Đội Chổi"]],
    /* every trench opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: img("story-5"), title: "A locked stone door… what’s behind it?", titleVi: "Một cánh cửa đá bị khóa… phía sau có gì?", at: "50% 45%" },
      2: { image: img("ruins"), title: "What’s hiding in the ruins?", titleVi: "Có gì ẩn trong tàn tích?", at: "50% 45%" },
      3: { image: img("someone"), title: "Someone is behind the column!", titleVi: "Có ai đó sau cây cột!", at: "50% 40%" },
      4: { image: img("echo-hall"), title: "Hello… hello… hello? Who’s answering?", titleVi: "Xin chào… chào… chào? Ai đang trả lời?", at: "50% 45%" },
      5: { image: img("heavenly-horse"), title: "A horse that stands on a bird?!", titleVi: "Một con ngựa đứng trên con chim?!", at: "50% 45%" },
      6: { image: img("museum-hall"), title: "Four wonders, thousands of years old!", titleVi: "Bốn kỳ quan, hàng nghìn năm tuổi!", at: "50% 45%" },
      7: { image: img("colosseum"), title: "Fifty thousand people in one building?!", titleVi: "Năm mươi nghìn người trong một công trình?!", at: "50% 45%" },
      8: { image: img("change"), title: "Oil lamps, carts… what changed?", titleVi: "Đèn dầu, xe ngựa… điều gì đã thay đổi?", at: "50% 45%" },
      big: { image: img("temple-door"), title: "Ten glyphs. One door. Can we open it?", titleVi: "Mười ký hiệu. Một cánh cửa. Mình mở được không?", at: "50% 45%" },
    },
    intro: {
      title: ["Today’s dig plan", "Kế hoạch khai quật hôm nay"],
      names: { whatfor: ["What was it for?", "Dùng để làm gì?"], fulstamp: ["The -ful stamp", "Con dấu -ful"], wordgrid: ["The word grid", "Bảng ghép từ"],
        pickword: ["Which word fits?", "Từ nào phù hợp?"], echo: ["The echo", "Tiếng vang"], numbers: ["Find the number", "Tìm con số"],
        timeline: ["The timeline", "Dòng thời gian"], deskqa: ["At the ticket desk", "Ở quầy vé"], chisel: ["Add the details", "Thêm chi tiết"], thennow: ["Then or now?", "Xưa hay nay?"] },
      words: ["fulstamp", "wordgrid"],
      book: { labels: "reading", guidelisten: "listen", diary: "writing", song: "song" },   /* the book's own parts, so today's plan names what the slides hold */
    },
    /* the can-do lines that the unit review ticks, one trench at a time */
    goals: {
      1: [["I can follow the story at the dig.", "Em hiểu được câu chuyện ở khu khai quật."], ["I can guess how people lived from old finds.", "Em đoán được người xưa sống thế nào từ đồ cổ."]],
      2: [["I can name eight archaeology words.", "Em gọi tên được tám từ về khảo cổ."], ["I can make words with -ful.", "Em tạo được từ với đuôi -ful."]],
      3: [["I can use someone, anything, everyone and nothing.", "Em dùng được someone, anything, everyone, nothing."]],
      4: [["I can add a question tag.", "Em thêm được câu hỏi đuôi."], ["I can answer Yes, it is or No, it isn’t.", "Em trả lời được Yes, it is hoặc No, it isn’t."]],
      5: [["I can read about the Heavenly Horse.", "Em đọc hiểu được bài về Thiên mã."], ["I can say It was made of bronze.", "Em nói được It was made of bronze."]],
      6: [["I can say how old a place is and where it is.", "Em nói được công trình bao nhiêu tuổi và ở đâu."], ["I can ask questions at a museum.", "Em hỏi được các câu hỏi ở bảo tàng."]],
      7: [["I can add interesting details to my writing.", "Em thêm được chi tiết thú vị vào bài viết."]],
      8: [["I can sing Everything changes.", "Em hát được bài Everything changes."], ["I can talk about long ago and now.", "Em nói được về ngày xưa và bây giờ."]],
    },
    review: {
      title: ["The dig report: what we found", "Báo cáo khai quật: chúng mình đã tìm được gì"],
      prompt: ["Name the finds!", "Gọi tên hiện vật nào!"],
      cando: ["Field notes: I can …", "Sổ ghi chép: em làm được …"],
      done: ["The temple door is open! The echo is awake!", "Cửa đền đã mở! Tiếng vang đã thức dậy!"],
      doneImage: img("story-6"),
    },
    flow: {
      1: ["cover", "intro", "story-a", "story-b", "story-all", "words:reveal", "whatfor", "structure", "grammar:quick", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:zoom", "fulstamp", "structure", "grammar:table", "odd", "flash", "lesson-review"],
      3: ["cover", "intro", "structure", "grammar-intro", "words:spell", "wordgrid", "grammar-steps", "pickword", "yesno", "spin", "lesson-review"],
      4: ["cover", "intro", "words:listen", "structure", "grammar", "echo", "chat", "guess:pick", "lesson-review"],
      5: ["cover", "intro", "words:act", "labels", "numbers", "structure", "grammar:table", "match", "lesson-review"],
      6: ["cover", "intro", "guidelisten", "timeline", "board", "structure", "grammar", "deskqa", "find", "lesson-review"],
      7: ["cover", "intro", "diary", "words:spell", "chisel", "structure", "grammar:quick", "recall", "teams", "lesson-review"],
      8: ["cover", "intro", "song", "thennow", "words-a:listen", "words-b:act", "structure", "grammar-intro", "grammar-steps", "echo", "order", "missing", "lesson-review"],
      big: ["cover", "review-map", "review", "echo", "flash", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "flip" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip", quiz: "stack" },
      5: { word: "stack", pattern: "flip" },
      6: { word: "flip", gram: "stack" },
      7: { word: "flip", gram: "flip" },
      8: { word: "stack", gram: "stack" },
    },
    kinds: {
      whatfor(P, ch) { whatFor(P, ch); },          /* Trench A1: a find, and what people did with it long ago */
      fulstamp(P, ch) { fulStamp(P, ch); },        /* Trench B1: stamp -ful on a noun */
      wordgrid(P, ch) { wordGrid(P, ch); }, pickword(P, ch) { pickWord(P, ch); },   /* Trench C1: some / any / every / no */
      echo(P, ch) { echo(P, ch); },                /* the unit's own slide: the hall echoes the sentence back with its tag */
      labels(P, ch) { labels(P, ch); }, numbers(P, ch) { numbers(P, ch); },         /* Trench A2: the reading as museum labels */
      guidelisten(P, ch) { guideListen(P, ch); }, timeline(P, ch) { timeline(P, ch); }, deskqa(P, ch) { deskQA(P, ch); },  /* Trench B2 */
      diary(P, ch) { diary(P, ch); }, chisel(P, ch) { chisel(P, ch); },             /* Trench C2: the writing */
      song(P, ch) { song(P, ch); }, thennow(P, ch) { thenNow(P, ch); },             /* Trench D2 */
    },
    end: "The door is open. Well done, archaeologists!", endVi: "Cửa đã mở. Các nhà khảo cổ giỏi lắm!",
    home: "Temple of Echoes",
  });
})();
