/* The Pantry Pyramid, Family and Friends 5 Unit 8: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one jar on the pantry pyramid, and each jar opens its own way.
   1 Food for Jim          the first postcard of the story, hear each word before seeing it, the rest of the story, the whole story,
                           the structure, quick lines, say it from the Vietnamese, open the mystery jars
   2 What’s in our food?   half the words in close-up, EVERY DAY OR ONLY SOMETIMES? (the unit's own sorting slide), the rest out of
                           the blur, the structure, the get phrases as a pattern table, match, a flash game
   3 If you eat it…        the structure first, the rule, act the results out, the steps, THE IF CARD (guess what will happen, then
                           the result turns over), put it in order, spin the wheel
   4 What will you do if…? every plan on one board, the structure, the questions built block by block, ask and answer, yes or no,
                           two teams
   5 The healthy eating pyramid   spell the words, THE READING (guess the bottom level, the poster level by level, the whole
                           poster, which level is it?), the structure, a pattern table, odd one out, guess the word
   6 Kitchen disasters     each word plainly, THE LISTENING (hear each cook first, pick the mistake, then see it and say it with so;
                           then ask a partner), the structure, quick lines, point to it, what’s missing
   7 Pizza problems        close-ups, THE WRITING (the story part by part, the steps in order, reaction or reflection?, your own
                           ending), the structure, the grammar block by block, quick questions, a spotlight peek
   8 Start eating healthily  every habit on one board, THE SONG (tap the habits you hear, then sing), the structure, quick lines,
                           odd one out, open the mystery jars
   Jim’s tray              the whole unit on one slide, one review slide per jar, the if card, every day or only sometimes?,
                           mystery jars, mixed questions, the can-do list
   Every jar opens on a full-screen picture with an exciting title and today's plan, ends with its own review, and every
   picture-led slide shows its picture full height beside the words (immersive). The teacher's tap decides in every game:
   a tapped jar or tier is the class's answer, a wrong one goes grey, and Next still plays each slide in order. */
(() => {
  const U = window.PEA_UNIT;
  const img = (name) => `assets/img/${name}.webp`;
  const next = () => window.PeaPresent.show.next();
  const step = () => window.PeaPresent.show.pos.f;
  const say = (text) => window.PeaKit.say(text, { rate: 0.78 });
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hearBtn = (attrs, en = "Hear it", v = "Nghe") => `<span class="pp-hear"${attrs}>${EAR}<span>${en} <span lang="vi">${v}</span></span></span>`;
  const task = (P, en, viText) => `<p class="pp-task">${P.esc(en)}</p>${P.vi(viText)}`;
  const lessonWith = (key) => U.lessons.find((L) => L[key]);

  /* ---------- the unit's own slide: every day or only sometimes? (two pantry jars) ---------- */
  const SORT = {
    lesson: [["health food", "thực phẩm tốt cho sức khỏe", "health-food", "day"], ["junk food", "đồ ăn vặt không tốt", "junk-food", "some"],
      ["homemade bread", "bánh mì tự làm", "homemade", "day"], ["sugar", "đường", "sugar", "some"],
      ["dairy products", "sản phẩm từ sữa", "dairy-products", "day"], ["prepared food", "thực phẩm chế biến sẵn", "prepared-food", "some"]],
    big: [["vegetables", "rau củ", "vegetables", "day"], ["fats and oils", "chất béo và dầu", "fats-oils", "some"], ["water", "nước", "water", "day"],
      ["additives", "chất phụ gia", "additives", "some"]],
  };
  const BINS = { day: ["Every day", "Mỗi ngày", "Eat it every day.", "Ăn mỗi ngày."], some: ["Only sometimes", "Thỉnh thoảng thôi", "Only have it sometimes.", "Chỉ thỉnh thoảng thôi."] };
  function sortJars(P, ch) {
    const list = ch.big ? SORT.big : SORT.lesson, M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === list[k][3]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Every day or only sometimes?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, v, pic, bin] = list[k], miss = M.of(k);
      const jar = (b) => `<li class="pp-bin is-${b}${open ? (b === bin ? " is-right" : " is-dim") : miss.has(b) ? " is-miss" : ""}"${open || miss.has(b) ? "" : t(b, BINS[b][0])}>
          <span class="pp-bin-jar" aria-hidden="true"></span><b>${BINS[b][0]}</b><span lang="vi">${BINS[b][1]}</span></li>`;
      return `<article class="pv-slide pv-sortjar">
        ${P.pic(img(pic))}
        <div class="pv-text">${P.kicker(`Every day or only sometimes? ${k + 1} / ${list.length}`, "Mỗi ngày hay thỉnh thoảng?")}
          <p class="pp-food">${P.esc(P.nice(en))}</p>${P.vi(v)}
          <ul class="pp-bins" data-hold>${jar("day")}${jar("some")}</ul>
          ${open ? `<p class="pp-proof">${P.esc(BINS[bin][2])}</p>${P.vi(BINS[bin][3])}` : task(P, miss.size ? "Not that jar. Try again!" : "Which jar does it go in?", miss.size ? "Chưa đúng hũ. Thử lại nhé!" : "Nó vào hũ nào?")}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? `${r[0]}. ${BINS[r[3]][2]}` : `${r[0]}. Every day, or only sometimes?`; });
  }

  /* ---------- Jar 3: the if card. The class guesses what will happen; then the result half turns over ---------- */
  const IF_ROWS = { lesson: [[2, 0], [1, 2], [0, 1], [1, 3]], big: [[2, 4], [0, 5]] };
  function ifCard(P, ch) {
    const L = lessonWith("builder");
    if (!L) return;
    const B = L.builder, rows = (ch.big ? IF_ROWS.big : IF_ROWS.lesson).map((p) => B.rows.find((r) => r.pick[0] === p[0] && r.pick[1] === p[1])).filter(Boolean);
    const results = B.rows.filter((r) => r.pick[0] === 1).map((r) => ({ a: r.a.replace(/^\[who:you\|be:’ll\] /, ""), image: r.image }));
    const choicesOf = (r, k) => {
      const right = results.find((x) => x.image === r.image);
      const others = results.filter((x) => x !== right);
      const two = [others[(k * 2 + 1) % others.length], others[(k * 2 + 3) % others.length]];
      return [right, ...two].sort((x, y) => (x.image < y.image ? -1 : 1));
    };
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === rows[k].image) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "grammar", "The if card", rows.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = rows[k], miss = M.of(k);
      const sentence = P.K.sentence(`${r.q} ${r.a}`);
      if (!open) {
        return `<article class="pv-slide pv-ifcard">${P.kicker(`The if card ${k + 1} / ${rows.length}`, "Thẻ if")}
          <div class="pp-iftop"><span class="pp-iftag">If …</span><p class="pp-ifline">${P.esc(P.nice(P.K.sentence(r.q)))}</p>${P.vi(r.qVi)}</div>
          <p class="pp-task">What will happen? <span lang="vi">Điều gì sẽ xảy ra?</span></p>
          <ul class="pp-ifpicks" data-hold>${choicesOf(r, k).map((c) => `<li class="${miss.has(c.image) ? "is-miss" : ""}"${miss.has(c.image) ? "" : t(c.image, P.K.sentence(c.a))}><img src="${P.esc(c.image)}" alt=""><b>${P.esc(P.nice(P.K.sentence(c.a)))}</b></li>`).join("")}</ul>
        </article>`;
      }
      return `<article class="pv-slide pv-ifopen">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`The if card ${k + 1} / ${rows.length}`, "Thẻ if")}
          <p class="pp-ifline is-small">${P.esc(P.nice(P.K.sentence(r.q)))}</p>
          <p class="pp-ifwill"><span class="pp-iftag">will</span>${P.esc(P.nice(P.K.sentence(r.a)))}</p>${P.vi(`${r.qVi.replace(/…$/, "")}${r.aVi}`)}
        </div></article>`;
    }, (f) => { const r = rows[Math.floor(f / 2)]; return f % 2 ? P.K.sentence(`${r.q} ${r.a}`) : `${P.K.sentence(r.q)} What will happen?`; });
  }

  /* ---------- Jar 5, the reading: guess the bottom level, the poster level by level, the whole poster, which level? ---------- */
  const TIERS = [["Top", "Đỉnh"], ["Level 3", "Tầng 3"], ["Level 2", "Tầng 2"], ["Bottom", "Đáy"]];
  const GUESS = [["vegetables and fruit", "rau và trái cây", "vegetables"], ["bread, rice and pasta", "bánh mì, cơm và mì ống", "grains"],
    ["fish, eggs and cheese", "cá, trứng và phô mai", "protein"], ["oil, butter and sugar", "dầu, bơ và đường", "fats-oils"]];
  const WHICH = [["Bread, rice and pasta", "Bánh mì, cơm và mì ống", "grains", 2, "Level 2: grains. Bread, rice and pasta give you energy."],
    ["Carrots and apples", "Cà rốt và táo", "vegetables", 3, "At the bottom: vegetables and fruit. This is the biggest level."],
    ["Butter and sugar", "Bơ và đường", "fats-oils", 0, "At the top: fats, oils and sugar. Eat only a little from it."],
    ["Fish, eggs and milk", "Cá, trứng và sữa", "protein", 1, "Level 3: protein and dairy. Eat some every day."]];
  const tierRows = (P, at, extra = () => "") => `<ol class="pp-tiers">${TIERS.map(([en, v], i) => `<li class="pp-tier t-${i}${i === at ? " is-here" : ""}"${extra(i)}><b>${en}</b><span lang="vi">${v}</span></li>`).join("")}</ol>`;
  function pyramid(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    /* before reading: what is at the bottom? the class taps its guess */
    let guess = -1;
    const g = P.tap((k) => { guess = Number(k) === guess ? -1 : Number(k); P.redraw(); });
    P.add(ch, "story", "Guess first", 1, () => `<article class="pv-slide pv-pyguess">${P.kicker("Before we read", "Trước khi đọc")}
        <div class="pp-head"><p class="pv-call">The bottom of the pyramid is the biggest level. What is on it?</p>${P.vi("Tầng đáy của tháp là tầng lớn nhất. Trên đó có gì? Chạm vào điều cả lớp đoán.")}</div>
        <ul class="pp-cards" data-hold>${GUESS.map(([en, v, pic], k) => `<li class="${guess === k ? "is-on" : ""}"${g(k, en)}><img src="${img(pic)}" alt=""><b>${P.esc(en)}</b><span lang="vi">${P.esc(v)}</span></li>`).join("")}</ul>
      </article>`, () => "The bottom of the pyramid is the biggest level. What is on it?");
    /* the poster, one part at a time */
    R.paras.forEach((p, k) => {
      const hear = P.tap(() => say(p.en));
      P.add(ch, "story", `Reading ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`The poster ${k + 1} / ${R.paras.length}`, "Áp phích")}
            <p class="pp-level">${P.esc(p.level)} <span lang="vi">${P.esc(p.levelVi)}</span></p>
            <p class="pp-para">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi) : ""}
            ${hearBtn(hear(0))}</div>
        </article>`, (f) => (f ? "" : p.en));
    });
    /* the whole poster */
    const all = R.paras.map((p) => p.en).join(" "), hearAll = P.tap(() => say(all));
    P.add(ch, "story", "The whole poster", 1, () => `<article class="pv-slide pv-pywhole">${P.kicker("The whole poster", "Cả tấm áp phích")}
        <div class="pp-poster"><p class="pp-poster-title">${P.esc(P.nice(R.title))}</p>
          <ol class="pp-tiers is-text">${R.paras.slice(0, 4).map((p, i) => `<li class="pp-tier t-${i}"><b>${P.esc(p.level)}</b><span>${P.esc(P.nice(p.en.replace(/^[^:]+:\s*/, "")))}</span></li>`).join("")}</ol>
          <p class="pp-labels">${P.esc(P.nice(R.paras[4].en))}</p>${hearBtn(hearAll(0), "Hear it all", "Nghe cả bài")}</div>
      </article>`, () => R.title);
    /* which level is it? the class taps a tier; the open step shows the sentence that proves it */
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (Number(arg) === WHICH[k][3]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Which level?", WHICH.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, v, pic, level, proof] = WHICH[k], miss = M.of(k);
      return `<article class="pv-slide pv-pywhich">
        ${P.pic(img(pic))}
        <div class="pv-text">${P.kicker(`Which level? ${k + 1} / ${WHICH.length}`, "Tầng nào?")}
          <p class="pp-food">${P.esc(en)}</p>${P.vi(v)}
          <div data-hold>${tierRows(P, open ? level : -1, (i) => (open ? (i === level ? "" : ' data-dim="1"') : miss.has(String(i)) ? ' data-miss="1"' : t(i, TIERS[i][0])))}</div>
          ${open ? `<p class="pp-proof">“${P.esc(P.nice(proof))}”</p>` : task(P, miss.size ? "Look at the poster again. Try again!" : "Tap the level.", miss.size ? "Xem lại áp phích rồi thử lại nhé!" : "Chạm vào tầng đúng.")}</div>
      </article>`;
    }, (f) => { const r = WHICH[Math.floor(f / 2)]; return f % 2 ? r[4] : `${r[0]}. Which level?`; });
  }

  /* ---------- Jar 6, the listening: hear each cook first, pick the mistake, then see it and say it with so ---------- */
  function kitchen(P, ch) {
    const D = ch.L && ch.L.listening;
    if (!D) return;
    D.clips.forEach((c, k) => {
      const hear = P.tap(() => say(c.en)), M = P.misses();
      const t = P.tap((arg) => { if (arg === c.mistake) { M.clear(k); next(); } else M.add(k, arg); });
      P.add(ch, "story", `Clip ${k + 1}: ${c.who}`, 3, (ctx) => {
        const miss = M.of(k);
        if (ctx.f < 2) {
          return `<article class="pv-slide pv-clip">${P.kicker(`Kitchen disaster ${k + 1} / ${D.clips.length}`, "Thảm họa nhà bếp")}
            <div class="pp-radio"><span class="pp-radio-ear" aria-hidden="true">${EAR}</span>
              <p class="pv-call">Listen to ${P.esc(c.who)}.</p>${P.vi(`Nghe ${c.who} kể.`)}${hearBtn(hear(0), `Play clip ${k + 1}`, "Nghe đoạn")}</div>
            ${ctx.f === 1 ? `<p class="pp-task">What went wrong? <span lang="vi">Chuyện gì không ổn?</span></p>
              <ul class="pp-opts" data-hold>${c.options.map((o) => `<li class="${miss.has(o) ? "is-miss" : ""}"${miss.has(o) ? "" : t(o, o)}>${P.esc(P.nice(o))}</li>`).join("")}</ul>` : task(P, "Listen first. No pictures yet!", "Nghe trước đã. Chưa có hình đâu!")}
          </article>`;
        }
        return `<article class="pv-slide pv-clipopen">
          ${P.pic(c.image)}
          <div class="pv-text">${P.kicker(`Kitchen disaster ${k + 1} / ${D.clips.length}`, "Thảm họa nhà bếp")}
            <p class="pp-mistake">${P.esc(P.nice(c.mistake))}</p>
            <p class="pp-sum">${P.esc(P.nice(c.sum))}</p>${P.vi(c.sumVi)}${hearBtn(hear(0), "Hear it again", "Nghe lại")}</div>
        </article>`;
      }, (f) => (f === 0 ? c.en : f === 2 ? c.sum : "What went wrong?"));
    });
    /* then the class talks about its own meals */
    const QS = [["What do you usually have for breakfast?", "Bạn thường ăn gì vào bữa sáng?", "I usually have …", "snack"], ["How often do you eat snacks?", "Bạn ăn vặt bao lâu một lần?", "Once a day. / Twice a day. / Never.", "fruit-salad"]];
    P.add(ch, "check", "Ask a partner", QS.length, (ctx) => {
      const [q, v, a, pic] = QS[ctx.f];
      return `<article class="pv-slide pv-askpair">
        ${P.pic(img(pic))}
        <div class="pv-text">${P.kicker("Ask a partner", "Hỏi bạn bên cạnh")}
          <p class="pp-q">${P.esc(P.nice(q))}</p>${P.vi(v)}<p class="pp-a">${P.esc(P.nice(a))}</p>
          ${task(P, "Ask your partner. Then tell the class.", "Hỏi bạn bên cạnh, rồi kể cho cả lớp.")}</div>
      </article>`;
    }, (f) => QS[f][0]);
  }

  /* ---------- Jar 7, the writing: the story part by part, the steps in order, reaction or reflection?, your ending ---------- */
  const STEPS = ["First, I made the dough.", "Then I put on tomato sauce and cheese.", "After that, I put it in the oven.", "Finally, the smoke alarm went off!"];
  const STEP_MIX = [2, 0, 3, 1];
  function pizza(P, ch) {
    const Wr = ch.L && ch.L.writing;
    if (!Wr) return;
    Wr.paras.forEach((p, k) => {
      const hear = P.tap(() => say(p.en));
      P.add(ch, "story", `Pizza problems ${k + 1}`, 2, (ctx) => `<article class="pv-slide pv-read">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Pizza problems ${k + 1} / ${Wr.paras.length}`, "Rắc rối với bánh pizza")}
            <p class="pp-para">${P.esc(P.nice(p.en))}</p>${ctx.f ? P.vi(p.vi) : ""}${hearBtn(hear(0))}</div>
        </article>`, (f) => (f ? "" : p.en));
    });
    /* the four steps, mixed up: a tap on the right next step puts it in place */
    const M = P.misses();
    const t = P.tap((arg) => { const n = step(); if (Number(arg) === n) { M.clear(n); next(); } else M.add(n, arg); });
    P.add(ch, "check", "Steps in order", STEPS.length + 1, (ctx) => {
      const n = ctx.f, miss = M.of(n);
      return `<article class="pv-slide pv-steps">${P.kicker("Put the steps in order", "Sắp xếp các bước")}
        <ol class="pp-placed">${STEPS.map((s, i) => `<li class="${i < n ? "is-on" : ""}">${i < n ? P.esc(P.nice(s)) : `<span class="pp-gap">${i + 1}</span>`}</li>`).join("")}</ol>
        ${n < STEPS.length ? `<ul class="pp-opts is-cards" data-hold>${STEP_MIX.filter((i) => i >= n).map((i) => `<li class="${miss.has(String(i)) ? "is-miss" : ""}"${miss.has(String(i)) ? "" : t(i, STEPS[i])}>${P.esc(P.nice(STEPS[i]))}</li>`).join("")}</ul>
          ${task(P, miss.size ? "Not yet. Which word comes next: First, Then, After that or Finally?" : "Which step comes next?", miss.size ? "Chưa đúng. Từ nào đến tiếp theo?" : "Bước nào đến tiếp theo?")}`
          : `<p class="pp-proof">First → Then → After that → Finally</p>${P.vi("Đầu tiên → Sau đó → Tiếp theo → Cuối cùng")}`}
      </article>`;
    }, (f) => (f ? STEPS[f - 1] : "Which step comes first?"));
    /* reaction or reflection? */
    const ENDS = [[Wr.reactions[0], "reaction"], [Wr.reflections[0], "reflection"], [Wr.reactions[1], "reaction"], [Wr.reflections[2], "reflection"], [Wr.reactions[2], "reaction"], [Wr.reflections[1], "reflection"]];
    const M2 = P.misses();
    const t2 = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === ENDS[k][1]) { M2.clear(k); next(); } else M2.add(k, arg); });
    P.add(ch, "check", "Reaction or reflection?", ENDS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [[en, v], kind] = ENDS[k], miss = M2.of(k);
      const b = (x, label, lv) => `<li class="${open ? (x === kind ? "is-right" : "is-dim") : miss.has(x) ? "is-miss" : ""}"${open || miss.has(x) ? "" : t2(x, label)}><b>${label}</b><span lang="vi">${lv}</span></li>`;
      return `<article class="pv-slide pv-rr">${P.kicker(`Reaction or reflection? ${k + 1} / ${ENDS.length}`, "Cảm xúc hay suy nghĩ?")}
        <p class="pp-endline">${P.esc(P.nice(en))}</p>${P.vi(v)}
        <ul class="pp-two" data-hold>${b("reaction", "Reaction", "Cảm xúc: em thấy thế nào")}${b("reflection", "Reflection", "Suy nghĩ: lần sau sẽ làm gì")}</ul>
      </article>`;
    }, (f) => ENDS[Math.floor(f / 2)][0][0]);
    /* the class's own ending: pick one of each, then write it */
    const st = { r: 0, f: 0 };
    const pr = P.tap((k) => { st.r = Number(k); P.redraw(); });
    const pf = P.tap((k) => { st.f = Number(k); P.redraw(); });
    P.add(ch, "check", "Write your ending", 2, (ctx) => `<article class="pv-slide pv-myend">${P.kicker("Your ending", "Kết bài của em")}
        ${ctx.f ? `<div class="pp-pad"><p>I felt <i>__________</i>!</p><p>Next time I’ll <i>__________</i>.</p></div>${task(P, "Now write your own ending about a cooking day.", "Bây giờ em viết kết bài của mình về một ngày nấu ăn.")}`
          : `<div class="pp-pad"><p><b>${P.esc(P.nice(Wr.reactions[st.r][0]))}</b> <b class="is-f">${P.esc(P.nice(Wr.reflections[st.f][0]))}</b></p></div>
          <ul class="pp-pick" data-hold>${Wr.reactions.map(([en], k) => `<li class="${st.r === k ? "is-on" : ""}"${pr(k, en)}>${P.esc(P.nice(en))}</li>`).join("")}</ul>
          <ul class="pp-pick is-f" data-hold>${Wr.reflections.map(([en], k) => `<li class="${st.f === k ? "is-on" : ""}"${pf(k, en)}>${P.esc(P.nice(en))}</li>`).join("")}</ul>`}
      </article>`, (f) => (f ? "" : `${Wr.reactions[st.r][0]} ${Wr.reflections[st.f][0]}`));
  }

  /* ---------- Jar 8, the song: its words are in the book, so the class taps each habit it hears, then sings ---------- */
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const words = (ch.words || []).filter((w) => !w.extra), heard = new Set();
    const t = P.tap((k) => { if (heard.has(k)) heard.delete(k); else heard.add(k); P.redraw(); });
    P.add(ch, "story", "Listen to the song", 2, (ctx) => `<article class="pv-slide pv-song">${P.kicker(`Song · Student Book page ${G.page}`, "Bài hát")}
        <div class="pp-head"><p class="pv-call">${P.esc(P.nice(G.title))}</p>
          ${ctx.f ? task(P, "Listen again. Sing along and do the actions!", "Nghe lại. Hát theo và làm động tác nhé!") : task(P, "Play the song. Tap each habit you hear.", "Mở bài hát. Chạm vào thói quen em nghe thấy.")}</div>
        <ul class="pp-cards is-words" data-hold>${words.map((w, k) => `<li class="${heard.has(String(k)) ? "is-on" : ""}"${t(k, w.word)}><img src="${P.esc(w.image)}" alt=""><b>${P.esc(P.nice(w.word))}</b></li>`).join("")}</ul>
      </article>`, () => G.title);
  }

  window.PeaPresent.start({
    chapter: "Jar", chapterVi: "Hũ",
    big: "Jim’s tray", bigVi: "Khay của Jim",
    tints: ["apricot", "plum", "pea", "radish", "tomato", "honey", "herb", "berry"],
    bigTint: "deep",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    asks: {
      1: ["What can you see?", "Em nhìn thấy gì?"],
      2: ["What’s in our food?", "Trong đồ ăn có gì?"],
      3: ["What will happen?", "Điều gì sẽ xảy ra?"],
      4: ["What will you do?", "Em sẽ làm gì?"],
      5: ["Which food is it?", "Đây là nhóm thực phẩm nào?"],
      6: ["What’s in the kitchen?", "Trong bếp có gì?"],
      7: ["What do we need for pizza?", "Làm pizza cần gì?"],
      8: ["What’s a healthy habit?", "Thói quen lành mạnh là gì?"],
    },
    teams: [["Carrots", "Đội Cà Rốt"], ["Tomatoes", "Đội Cà Chua"]],
    /* each jar opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: img("story-4"), title: "Jim can’t play on Saturday?!", titleVi: "Jim không được đá bóng thứ Bảy sao?!", at: "55% 40%" },
      2: { image: img("cover-2"), title: "What’s really in your snack?", titleVi: "Trong món ăn vặt thật ra có gì?", at: "55% 40%" },
      3: { image: img("cover-3"), title: "Too much candy? Ouch!", titleVi: "Ăn nhiều kẹo quá? Ối đau!", at: "55% 40%" },
      4: { image: img("cover-4"), title: "Rain on picnic day! Now what?", titleVi: "Mưa đúng ngày dã ngoại! Giờ sao đây?", at: "55% 40%" },
      5: { image: img("cover-5"), title: "A pyramid made of food?!", titleVi: "Một kim tự tháp làm bằng đồ ăn?!", at: "55% 40%" },
      6: { image: img("cover-6"), title: "Smoke in the kitchen!", titleVi: "Khói mù mịt trong bếp!", at: "55% 40%" },
      7: { image: img("cover-7"), title: "Beep! Beep! Is the pizza OK?", titleVi: "Bíp! Bíp! Bánh pizza có ổn không?", at: "55% 40%" },
      8: { image: img("cover-8"), title: "Ready to eat healthily?", titleVi: "Sẵn sàng ăn uống lành mạnh chưa?", at: "55% 40%" },
      big: { image: img("hero"), title: "Fill Jim’s tray!", titleVi: "Lấp đầy khay cho Jim nào!", at: "60% 50%" },
    },
    intro: { title: ["What’s in today’s jar?", "Hôm nay trong hũ có gì"],
      names: { sortjars: ["Every day or only sometimes?", "Mỗi ngày hay thỉnh thoảng?"], ifcard: ["The if card", "Thẻ if"] },
      book: { pyramid: "reading", kitchen: "listen", pizza: "writing", song: "song" } },   /* the book's own parts, so today's plan names what the slides hold */
    /* the can-do lines that the unit review ticks, one jar at a time */
    goals: {
      1: [["I can follow the story of the visit to Jim.", "Em hiểu được câu chuyện đi thăm Jim."], ["I can say Let’s … and Why don’t we …?", "Em nói được Let’s … và Why don’t we …?"]],
      2: [["I can name eight food words.", "Em gọi tên được tám từ về đồ ăn."], ["I can use get up, get on, get off and get along with.", "Em dùng được get up, get on, get off và get along with."]],
      3: [["I can say what will happen with if and will.", "Em nói được điều sẽ xảy ra với if và will."]],
      4: [["I can ask What will you do if …?", "Em hỏi được What will you do if …?"], ["I can answer Yes, I will or No, I won’t.", "Em trả lời được Yes, I will hoặc No, I won’t."]],
      5: [["I can read the healthy eating pyramid.", "Em đọc hiểu được tháp dinh dưỡng."], ["I can use lots of, some, a little and a few.", "Em dùng được lots of, some, a little và a few."]],
      6: [["I can say what went wrong in the kitchen.", "Em kể được chuyện gì không ổn trong bếp."], ["I can ask How often do you …?", "Em hỏi được How often do you …?"]],
      7: [["I can write the steps of a story in order.", "Em viết được các bước câu chuyện theo thứ tự."], ["I can finish a story with a reaction or a reflection.", "Em viết được kết bài bằng cảm xúc hoặc suy nghĩ."]],
      8: [["I can sing Start eating healthily.", "Em hát được bài Start eating healthily."], ["I can say a new healthy habit.", "Em nói được một thói quen lành mạnh mới."]],
    },
    review: {
      title: ["The pantry list: what we learned", "Danh sách tủ bếp: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Cook’s badge: I can …", "Huy hiệu đầu bếp: em làm được …"],
      done: ["Jim’s tray is full! Badge earned!", "Khay của Jim đầy rồi! Em được huy hiệu!"],
      doneImage: img("tray-full"),
    },
    flow: {
      1: ["cover", "intro", "story-a", "words:listen", "story-b", "story-all", "structure", "grammar:quick", "recall", "mystery", "lesson-review"],
      2: ["cover", "intro", "words-a:zoom", "sortjars", "words-b:reveal", "structure", "grammar:table", "match", "flash", "lesson-review"],
      3: ["cover", "intro", "structure", "grammar-intro", "words:act", "grammar-steps", "ifcard", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "board", "structure", "grammar", "chat", "yesno", "teams", "lesson-review"],
      5: ["cover", "intro", "words:spell", "pyramid", "structure", "grammar:table", "odd", "guess", "lesson-review"],
      6: ["cover", "intro", "words", "kitchen", "structure", "grammar:quick", "find", "missing", "lesson-review"],
      7: ["cover", "intro", "words:zoom", "pizza", "structure", "grammar", "checks", "peek", "lesson-review"],
      8: ["cover", "intro", "board", "song", "structure", "grammar:quick", "odd", "mystery", "lesson-review"],
      big: ["cover", "review-map", "review", "ifcard", "sortjars", "mystery", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "flip" },
      3: { word: "stack", gram: "flip" },
      4: { gram: "stack" },
      5: { word: "flip", pattern: "stack" },
      6: { word: "stack", gram: "flip" },
      7: { word: "flip", gram: "stack" },
      8: { gram: "flip" },
    },
    kinds: {
      sortjars(P, ch) { sortJars(P, ch); },   /* the unit's own slide: every day or only sometimes? two pantry jars */
      ifcard(P, ch) { ifCard(P, ch); },
      pyramid(P, ch) { pyramid(P, ch); }, kitchen(P, ch) { kitchen(P, ch); }, pizza(P, ch) { pizza(P, ch); }, song(P, ch) { song(P, ch); },
    },
    end: "Jim’s tray is full. Great cooking, everyone!", endVi: "Khay của Jim đầy rồi. Cả lớp nấu ăn giỏi lắm!",
    home: "The Pantry Pyramid",
    rate: 0.78,
  });
})();
