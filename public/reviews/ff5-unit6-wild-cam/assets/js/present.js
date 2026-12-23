/* Wild Cam, Family and Friends 5 Unit 6: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one camera on the strap, and each camera shoots its own way.
   1 Lights, camera, monkey!   the rushes panel by panel, the whole story on one slide, hear each phrase before seeing it,
                               the structure, quick lines, yes or no, mystery boxes
   2 Around the park           close-ups of the eight places, odd one out, the structure, the -er / -or words as a pattern
                               table, say it from the Vietnamese, spin the wheel
   3 Our plans for the day     act half the plans, THE SHOOT PLANNER (pick who and what, say the plan), spell the rest,
                               the structure, the grammar block by block, put it in order, guess the word
   4 What’s going to happen?   CAMERA TRAP (the sign, the class predicts, the next photo), the words, the structure, the rule
                               before its steps as a table, point to it, a flash game
   5 Meet the pandas!          the words out of the blur, THE READING (guess first, one note at a time with one thing to find,
                               the whole text, what does the zoo do?), the structure, quick lines, what’s missing
   6 Animal fact files         every word on one board, THE LISTENING (hear a friend, fill the fact file), the structure, the
                               rule, ask and answer, the steps, match, two teams
   7 Save the tiger            the structure first, the rule, spell half the words, THE WRITING (find each topic sentence,
                               the whole article, your own paragraph), hear the rest, quick steps, guess the word (teacher picks)
   8 Crazy about wildlife!     close-ups, THE SONG, which place in the park?, hear the rest, the structure, the grammar,
                               the lesson’s questions, a spotlight peek
   Darkroom                    every camera on one slide, one review slide per camera, camera trap again, two teams, mixed
                               questions, then the can-do list develops every photo
   Every lesson opens on a full-screen picture with an exciting title and today's plan, ends with its own review, and every
   picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const U = window.PEA_UNIT;
  const show = () => window.PeaPresent.show;
  const next = () => show().next();
  const step = () => show().pos.f;
  const say = (text) => window.PeaKit.say(window.PeaKit.plain(text), { rate: 0.78 });
  const img = (name) => `assets/img/${name}.webp`;
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hearBtn = (attrs, en = "Hear it", viText = "Nghe") => `<span class="wc-hear"${attrs}>${EAR}<span>${en} <span lang="vi">${viText}</span></span></span>`;
  const task = (P, en, viText) => `<p class="wc-task">${P.esc(en)}</p>${P.vi(viText)}`;
  const lessonWith = (key) => U.lessons.find((L) => L[key]);

  /* ---------- the unit's own slide: the camera trap. The sign, the class says what's going to happen, the next photo ---------- */
  function nextframe(P, ch) {
    const L = lessonWith("frames"); if (!L) return;
    const list = ch.big ? P.shuffle(L.frames).slice(0, 3) : L.frames;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 3); if (arg === list[k].word) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "words", "Camera trap", list.length * 3, (ctx) => {
      const k = Math.floor(ctx.f / 3), s = ctx.f % 3, f = list[k], miss = M.of(k);
      const stamp = `CAM 4 · 06:${String(10 + k * 3).padStart(2, "0")} · ${s < 2 ? "1" : "2"}`;
      return `<article class="pv-slide pv-trap${s === 2 ? " is-after" : ""}">
        ${P.pic(s === 2 ? f.after : f.before)}
        <div class="pv-text">${P.kicker(`Camera trap ${k + 1} / ${list.length}`, "Bẫy máy ảnh")}
          <p class="wc-stamp">${stamp}</p>
          <p class="wc-clue">${P.esc(P.nice(f.clue))}</p>${P.vi(f.clueVi)}
          ${s === 0 ? `<p class="pv-ask">What’s going to happen?</p>${P.vi("Điều gì sắp xảy ra?")}
            <ul class="wc-choices" data-hold>${f.options.map((o) => `<li class="${miss.has(o) ? "is-miss" : ""}"${miss.has(o) ? "" : t(o)}>It’s going to ${P.esc(o)}</li>`).join("")}</ul>
            ${miss.size ? task(P, "Not this one. Look again!", "Chưa đúng. Nhìn lại nhé!") : ""}`
          : `<p class="wc-pred">${P.esc(P.nice(f.line))}</p>${P.vi(f.lineVi)}
            ${s === 2 ? task(P, "The next photo: you were right!", "Ảnh tiếp theo: các em đoán đúng rồi!") : task(P, "Say it together. Now the next photo…", "Cả lớp nói to. Giờ xem ảnh tiếp theo…")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 3)]; return f % 3 === 0 ? `${r.clue} What’s going to happen?` : r.line; });
  }

  /* ---------- Lesson 3: the shoot planner. Pick who and what; the class says the plan ---------- */
  function planner(P, ch) {
    const B = ch.L && ch.L.builder; if (!B) return;
    const st = { who: 0, plan: 0 };
    const who = P.tap((k) => { st.who = Number(k); P.redraw(); });
    const plan = P.tap((k) => { st.plan = Number(k); P.redraw(); });
    const row = () => window.PeaKit.row(B, [st.who, st.plan]) || B.rows[0];
    P.add(ch, "grammar", "Plan the shoot", 4, (ctx) => {
      const r = row(), shown = ctx.f % 2 === 1;
      if (ctx.fresh && ctx.f === 2) { st.who = (st.who + 1) % B.pickers[0].options.length; st.plan = (st.plan + 2) % B.pickers[1].options.length; }
      const r2 = row();
      return `<article class="pv-slide pv-planner">
        ${P.pic(r2.image)}
        <div class="pv-text">${P.kicker(`Plan the shoot ${ctx.f < 2 ? 1 : 2} / 2`, "Lên kế hoạch quay")}
          <ul class="wc-pick" data-hold>${B.pickers[0].options.map((o, k) => `<li class="${st.who === k ? "is-on" : ""}"${who(k, o.label)}>${P.esc(o.label)}</li>`).join("")}</ul>
          <ul class="wc-pick is-plan" data-hold>${B.pickers[1].options.map((o, k) => `<li class="${st.plan === k ? "is-on" : ""}"${plan(k, o.label)}>${P.esc(o.label)}</li>`).join("")}</ul>
          <p class="pv-line">${P.chips(r.q)}</p>${P.vi(r.qVi)}
          ${shown ? `<p class="pv-line wc-answer">${P.chips(r.a)}</p>${P.vi(r.aVi)}` : task(P, "Pick who and what. Who can say the plan?", "Chọn ai và làm gì. Bạn nào nói được kế hoạch?")}</div>
      </article>`;
    }, (f) => { const r = row(); return f % 2 ? `${window.PeaKit.sentence(r.q)} ${window.PeaKit.sentence(r.a)}` : window.PeaKit.sentence(r.q); });
  }

  /* ---------- Lesson 5: the reading. Guess first, one note at a time, the whole text, then what the zoo does ---------- */
  const GUESSES = [["about two hundred", "khoảng hai trăm"], ["fewer than two thousand", "chưa tới hai nghìn"], ["about two hundred thousand", "khoảng hai trăm nghìn"]];
  function pandaGuess(P, ch) {
    if (!(ch.L && ch.L.reading)) return;
    let mine = -1;
    const t = P.tap((k) => { mine = Number(k); P.redraw(); });
    P.add(ch, "story", "Guess first", 1, () => `<article class="pv-slide pv-guessfirst">
        ${P.pic(img("wild-panda"))}
        <div class="pv-text">${P.kicker("Before we read", "Trước khi đọc")}
          <p class="pv-ask">How many giant pandas live in the wild?</p>${P.vi("Ngoài tự nhiên còn bao nhiêu con gấu trúc lớn? Cả lớp đoán nhé.")}
          <ul class="wc-choices" data-hold>${GUESSES.map(([en, v], k) => `<li class="${mine === k ? "is-on" : ""}"${t(k, en)}>${P.esc(en)}<span lang="vi">${P.esc(v)}</span></li>`).join("")}</ul>
          ${task(P, "We’ll find out in the text!", "Mình sẽ tìm câu trả lời trong bài đọc!")}</div>
      </article>`, () => "How many giant pandas live in the wild?");
  }
  function pandaRead(P, ch) {
    const R = ch.L && ch.L.reading; if (!R) return;
    R.paras.forEach((p, k) => {
      const hear = P.tap(() => say(p.en));
      P.add(ch, "story", `Note ${k + 1}`, 3, (ctx) => {
        const text = P.esc(P.nice(p.en));
        const lit = ctx.f === 2 ? text.replace(P.esc(P.nice(p.key)), `<mark>${P.esc(P.nice(p.key))}</mark>`) : text;
        return `<article class="pv-slide pv-read">
          ${P.pic(p.image)}
          <div class="pv-text">${P.kicker(`Meet the pandas! ${k + 1} / ${R.paras.length}`, "Bài đọc")}
            <p class="wc-find">Find: ${P.esc(P.nice(p.find))}</p>${P.vi(p.findVi)}
            ${ctx.f ? `<p class="wc-para">${lit}</p>${ctx.f === 2 ? P.vi(p.vi) : ""}${hearBtn(hear(0))}` : task(P, "Listen and find the answer.", "Nghe và tìm câu trả lời.")}</div>
        </article>`;
      }, (f) => (f === 1 ? p.en : f === 0 ? p.find : p.key));
    });
  }
  function pandaText(P, ch) {
    const R = ch.L && ch.L.reading; if (!R) return;
    const all = R.paras.map((p) => p.en).join(" "), hear = P.tap(() => say(all));
    P.add(ch, "story", "The whole text", 1, () => `<article class="pv-slide pv-wholetext">${P.kicker("The whole text", "Cả bài đọc")}
        <div class="wc-sheet"><p class="wc-sheet-title">${P.esc(P.nice(R.title))}</p>${R.paras.map((p) => `<p>${P.esc(P.nice(p.en))}</p>`).join("")}${hearBtn(hear(0))}</div>
      </article>`, () => R.title);
  }
  function pandaHelp(P, ch) {
    const R = ch.L && ch.L.reading; if (!R) return;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if ((arg === "yes") === R.help[k][3]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "What does the zoo do?", R.help.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [en, v, pic, yes, proof] = R.help[k], miss = M.of(k);
      const b = (val, text) => `<li class="${open ? ((val === "yes") === yes ? "is-right" : "is-dim") : miss.has(val) ? "is-miss" : ""}"${open || miss.has(val) ? "" : t(val)}>${text}</li>`;
      return `<article class="pv-slide pv-readcheck">
        ${P.pic(pic)}
        <div class="pv-text">${P.kicker(`What does the zoo do? ${k + 1} / ${R.help.length}`, "Sở thú làm gì?")}
          <p class="pv-ask">${P.esc(P.nice(en))}</p>${P.vi(v)}
          <ul class="wc-choices is-yn" data-hold>${b("yes", "Yes, it does")}${b("no", "No, it doesn’t")}</ul>
          ${open ? (yes ? `<p class="wc-proof">“${P.esc(P.nice(proof))}”</p>` : task(P, "The text doesn’t say that.", "Bài đọc không nói điều đó.")) : task(P, miss.size ? "Look back at the text. Try again!" : "Is it in the text?", miss.size ? "Nhớ lại bài đọc rồi thử lại nhé." : "Bài đọc có nói điều này không?")}</div>
      </article>`;
    }, (f) => { const r = R.help[Math.floor(f / 2)]; return f % 2 ? r[4] || r[0] : r[0]; });
  }

  /* ---------- Lesson 6: the listening. Hear a friend first, then fill the fact file ---------- */
  function factFile(P, ch) {
    const Li = ch.L && ch.L.listening; if (!Li) return;
    const HAB = ["rainforest", "grassland", "ocean"], FOOD = ["fruit", "meat", "jellyfish"];
    Li.files.forEach((f, k) => {
      const all = f.lines.map(([en]) => en).join(" "), hear = P.tap(() => say(all));
      const M = P.misses();
      const t = P.tap((arg) => { const s = step(), key = s === 1 ? "habitat" : "food"; if (arg === f[key]) { M.clear(s); next(); } else M.add(s, arg); });
      P.add(ch, "story", `Fact file: ${f.animal}`, 4, (ctx) => {
        const s = ctx.f, miss = M.of(s);
        const opts = (list) => `<ul class="wc-choices" data-hold>${list.map((o) => `<li class="${miss.has(o) ? "is-miss" : ""}"${miss.has(o) ? "" : t(o)}>${P.esc(o)}</li>`).join("")}</ul>`;
        const row = (label, labelVi, val, on) => `<div class="wc-row${on ? " is-on" : ""}"><b>${label}</b> <span lang="vi">${labelVi}</span><span class="wc-val">${on ? P.esc(val) : "…"}</span></div>`;
        return `<article class="pv-slide pv-file">
          ${P.pic(f.image)}
          <div class="pv-text">${P.kicker(`Fact file ${k + 1} / ${Li.files.length}`, "Hồ sơ động vật")}
            <p class="wc-who">${P.esc(f.who)}: ${P.esc(f.animal)}</p>
            ${s === 0 ? `${task(P, `Listen to ${f.who}. Where does the ${f.animal} live? What does it eat?`, `Nghe ${f.who} nói. Con vật sống ở đâu? Ăn gì?`)}${hearBtn(hear(0), "Play it", "Phát")}` : ""}
            <div class="wc-file">${row("Habitat", "Nơi sống", f.habitat, s >= 2)}${row("Food", "Thức ăn", f.food, s >= 3)}
              ${s >= 3 ? `<div class="wc-row is-on"><b>In danger because</b><span class="wc-val">${P.esc(P.nice(f.danger))}</span>${P.vi(f.dangerVi)}</div>` : ""}</div>
            ${s === 1 ? opts(HAB) : s === 2 ? opts(FOOD) : ""}
            ${s === 3 ? `<div class="wc-transcript">${f.lines.map(([en, v]) => `<p>${P.esc(P.nice(en))}</p>${P.vi(v)}`).join("")}</div>` : ""}</div>
        </article>`;
      }, (s) => (s === 0 ? all : s === 1 ? "Where does it live?" : s === 2 ? "What does it eat?" : f.danger));
    });
  }

  /* ---------- Lesson 7: the writing. Find each topic sentence, read the article, then make your own paragraph ---------- */
  function topicFind(P, ch) {
    const Wr = ch.L && ch.L.writing; if (!Wr) return;
    const ORDER = [[0, 1, 2], [1, 0, 2], [1, 2, 0]];
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === "0") { M.clear(k); next(); } else M.add(k, arg); });
    Wr.paras.length && P.add(ch, "story", "Find the topic sentence", Wr.paras.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, p = Wr.paras[k], miss = M.of(k);
      const sents = [[p.topic, p.topicVi], ...p.details];
      return `<article class="pv-slide pv-topic">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`Paragraph ${k + 1} / ${Wr.paras.length}`, "Đoạn văn")}
          <p class="pv-ask">Which is the topic sentence?</p>${P.vi("Câu nào là câu chủ đề (ý chính)?")}
          <ul class="wc-sents" data-hold>${ORDER[k % 3].map((j) => { const [en, v] = sents[j], cls = open ? (j === 0 ? "is-right" : "is-dim") : miss.has(String(j)) ? "is-miss" : "";
            return `<li class="${cls}"${open || miss.has(String(j)) ? "" : t(j)}>${P.esc(P.nice(en))}${open ? `<span lang="vi">${P.esc(v)}</span>` : ""}${open && j === 0 ? '<b class="wc-tag">topic sentence</b>' : ""}</li>`; }).join("")}</ul>
          ${open ? task(P, "The other two sentences are details.", "Hai câu còn lại là chi tiết.") : miss.size ? task(P, "That’s a detail. Try again!", "Đó là chi tiết. Thử lại nhé!") : ""}</div>
      </article>`;
    }, (f) => { const p = Wr.paras[Math.floor(f / 2)]; return f % 2 ? p.topic : "Which is the topic sentence?"; });
  }
  function articleAll(P, ch) {
    const Wr = ch.L && ch.L.writing; if (!Wr) return;
    const all = Wr.paras.map((p) => [p.topic, ...p.details.map(([en]) => en)].join(" ")).join(" "), hear = P.tap(() => say(all));
    P.add(ch, "story", "The whole article", 1, () => `<article class="pv-slide pv-wholetext pv-article">${P.kicker("The whole article", "Cả bài viết")}
        <div class="wc-sheet"><p class="wc-sheet-title">${P.esc(P.nice(Wr.title))}</p>${Wr.paras.map((p) => `<p><mark>${P.esc(P.nice(p.topic))}</mark> ${p.details.map(([en]) => P.esc(P.nice(en))).join(" ")}</p>`).join("")}${hearBtn(hear(0))}</div>
      </article>`, () => Wr.title);
  }
  function myPara(P, ch) {
    const Wr = ch.L && ch.L.writing; if (!Wr) return;
    const pick = P.tap((k) => P.redraw(Number(k) * 2));
    P.add(ch, "check", "My paragraph", Wr.plan.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, p = Wr.plan[k];
      return `<article class="pv-slide pv-mypara">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`My paragraph ${k + 1} / ${Wr.plan.length}`, "Đoạn văn của em")}
          <ul class="wc-pick" data-hold>${Wr.plan.map((x, j) => `<li class="${j === k ? "is-on" : ""}"${pick(j, x.animal)}>${P.esc(x.animal)}</li>`).join("")}</ul>
          <p class="wc-myline is-topic">${P.esc(P.nice(p.topic))}</p>${P.vi(p.topicVi)}
          ${open ? p.details.map(([en, v]) => `<p class="wc-myline">${P.esc(P.nice(en))}</p>${P.vi(v)}`).join("") + task(P, "Write it in your notebook. Add one more detail!", "Chép vào vở. Thêm một chi tiết nữa nhé!")
            : task(P, "That’s the topic sentence. What details can we add?", "Đây là câu chủ đề. Mình thêm chi tiết gì nhỉ?")}</div>
      </article>`;
    }, (f) => { const p = Wr.plan[Math.floor(f / 2)]; return f % 2 ? p.details.map(([en]) => en).join(" ") : p.topic; });
  }

  /* ---------- Lesson 8: the song card, then which place in the park ---------- */
  function songCard(P, ch) {
    const G = ch.L && ch.L.song; if (!G) return;
    const heard = new Set(), t = P.tap((k) => { if (heard.has(k)) heard.delete(k); else heard.add(k); P.redraw(); });
    P.add(ch, "story", "The song", 2, (ctx) => `<article class="pv-slide pv-song">
        ${P.pic(ch.L.stop)}
        <div class="pv-text">${P.kicker(`Song · Student Book page ${G.page}`, "Bài hát")}
          <p class="pv-call">${P.esc(P.nice(G.title))}</p>${P.vi(G.titleVi)}
          <p class="wc-task">${P.esc(P.nice(G.note))}</p>${P.vi(G.noteVi)}
          <ul class="wc-pick is-big" data-hold>${G.listenFor.map((w, k) => `<li class="${heard.has(String(k)) ? "is-on" : ""}"${t(k, w)}>${P.esc(w)}</li>`).join("")}</ul>
          ${ctx.f ? task(P, "Sing it again, all together!", "Hát lại cả lớp nào!") : ""}</div>
      </article>`, () => G.title);
  }
  function homes(P, ch) {
    const L = ch.L; if (!(L && L.homes)) return;
    const places = [...new Set(L.homes.map(([, p]) => p))];
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(step() / 2); if (arg === L.homes[k][1]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Which place in the park?", L.homes.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [a, home] = L.homes[k], miss = M.of(k);
      return `<article class="pv-slide pv-homes">
        ${P.pic(L.words[k].image)}
        <div class="pv-text">${P.kicker(`Which place? ${k + 1} / ${L.homes.length}`, "Ở đâu trong công viên?")}
          <p class="pv-ask">Where does the ${P.esc(a)} live?</p>${P.vi(`${L.words[k].vi} sống ở đâu?`)}
          <ul class="wc-choices is-places" data-hold>${places.map((p) => `<li class="${open ? (p === home ? "is-right" : "is-dim") : miss.has(p) ? "is-miss" : ""}"${open || miss.has(p) ? "" : t(p)}>${P.esc(p)}</li>`).join("")}</ul>
          ${open ? `<p class="wc-pred">The ${P.esc(a)} lives in the ${P.esc(home)}.</p>` : ""}</div>
      </article>`;
    }, (f) => { const [a, home] = L.homes[Math.floor(f / 2)]; return f % 2 ? `The ${a} lives in the ${home}.` : `Where does the ${a} live?`; });
  }

  window.PeaPresent.start({
    chapter: "Camera", chapterVi: "Máy ảnh",
    big: "Darkroom", bigVi: "Phòng tối",
    tints: ["sun", "rust", "sky", "plum", "leaf", "amber", "clay", "lake"],
    bigTint: "dark",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    asks: {
      1: ["What do they say?", "Các bạn nói gì?"],
      2: ["Which place is it?", "Đây là nơi nào?"],
      3: ["What are you going to do?", "Em định làm gì?"],
      4: ["What’s going to happen?", "Điều gì sắp xảy ra?"],
      5: ["What’s this word?", "Từ này là gì?"],
      6: ["Where does it live?", "Nó sống ở đâu?"],
      7: ["What’s this word?", "Từ này là gì?"],
      8: ["Which animal is it?", "Con vật nào đây?"],
    },
    covers: {
      1: { image: img("story-4"), title: "Hey! Where’s my sandwich?!", titleVi: "Ơ! Bánh mì của tôi đâu rồi?!", at: "50% 45%" },
      2: { image: img("aviary"), title: "Where do the parrots live?", titleVi: "Những chú vẹt sống ở đâu?", at: "50% 40%" },
      3: { image: img("take-photos"), title: "What are you going to shoot today?", titleVi: "Hôm nay em định chụp gì?", at: "50% 40%" },
      4: { image: img("egg"), title: "Crack! What’s going to happen?", titleVi: "Rắc! Điều gì sắp xảy ra?", at: "50% 50%" },
      5: { image: img("cub"), title: "A panda as small as a banana?!", titleVi: "Gấu trúc nhỏ bằng quả chuối á?!", at: "50% 50%" },
      6: { image: img("orangutan"), title: "Who lives in the rainforest?", titleVi: "Ai sống trong rừng mưa?", at: "50% 40%" },
      7: { image: img("tiger"), title: "Can we save the tiger?", titleVi: "Chúng ta cứu được loài hổ không?", at: "50% 40%" },
      8: { image: img("song"), title: "Are you crazy about wildlife?", titleVi: "Em có mê thế giới hoang dã không?", at: "50% 45%" },
      big: { image: img("hero"), title: "Into the darkroom: develop every photo!", titleVi: "Vào phòng tối: rửa hết các tấm ảnh!", at: "55% 50%" },
    },
    intro: { title: ["Today’s shoot", "Hôm nay mình chụp gì"],
      names: { nextframe: ["Camera trap", "Bẫy máy ảnh"], planner: ["Plan the shoot", "Lên kế hoạch quay"], pandaguess: ["Guess first", "Đoán trước"],
        pandaread: ["Meet the pandas!", "Bài đọc gấu trúc"], pandatext: ["The whole text", "Cả bài đọc"], pandahelp: ["What does the zoo do?", "Sở thú làm gì?"],
        factfile: ["Animal fact files", "Hồ sơ động vật"], topicfind: ["Find the topic sentence", "Tìm câu chủ đề"], articleall: ["The whole article", "Cả bài viết"],
        mypara: ["My paragraph", "Đoạn văn của em"], songcard: ["The song", "Bài hát"], homes: ["Which place?", "Ở đâu?"] },
      words: ["nextframe"],
      book: { pandaread: "reading", factfile: "listen", topicfind: "writing", songcard: "song" } },
    goals: {
      1: [["I can follow the story at the wildlife park.", "Em hiểu được câu chuyện ở công viên."], ["I can say a plan with We’re going to …", "Em nói được kế hoạch với We’re going to …"]],
      2: [["I can name eight places in a wildlife park.", "Em gọi tên được tám nơi trong công viên."], ["I can make people words with -er and -or.", "Em tạo được từ chỉ người với -er và -or."]],
      3: [["I can say what I’m going to do.", "Em nói được mình sẽ làm gì."], ["I can ask Are you going to …?", "Em hỏi được Are you going to …?"]],
      4: [["I can say what’s going to happen when I see a sign.", "Em nói được điều sắp xảy ra khi thấy dấu hiệu."]],
      5: [["I can read about pandas and find facts.", "Em đọc hiểu bài về gấu trúc và tìm được thông tin."]],
      6: [["I can fill in a fact file by listening.", "Em nghe và điền được hồ sơ động vật."], ["I can talk about my favorite animal.", "Em nói được về con vật em thích."]],
      7: [["I can find a topic sentence and add details.", "Em tìm được câu chủ đề và thêm chi tiết."]],
      8: [["I can put each animal in its place in the park.", "Em xếp được mỗi con vật vào đúng chỗ."], ["I can tell a plan from a prediction.", "Em phân biệt được kế hoạch và dự đoán."]],
    },
    review: {
      title: ["Contact sheet: what we shot", "Tờ ảnh thử: chúng mình đã chụp gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Photographer’s badge: I can …", "Huy hiệu nhiếp ảnh gia: em làm được …"],
      done: ["Every photo is developed! Badge earned!", "Rửa xong hết ảnh rồi! Em được huy hiệu!"],
      doneImage: img("photo-wall"),
    },
    teams: [["Lens team", "Đội Ống kính"], ["Flash team", "Đội Đèn flash"]],
    flow: {
      1: ["cover", "intro", "story", "story-all", "words:listen", "structure", "grammar:quick", "yesno", "mystery", "lesson-review"],
      2: ["cover", "intro", "words:zoom", "odd", "structure", "grammar:table", "recall", "spin", "lesson-review"],
      3: ["cover", "intro", "words-a:act", "planner", "words-b:spell", "structure", "grammar", "order", "guess", "lesson-review"],
      4: ["cover", "intro", "nextframe", "words", "structure", "grammar-intro", "grammar-steps:table", "find", "flash", "lesson-review"],
      5: ["cover", "intro", "words:reveal", "pandaguess", "pandaread", "pandatext", "pandahelp", "structure", "grammar:quick", "missing", "lesson-review"],
      6: ["cover", "intro", "board", "factfile", "structure", "grammar-intro", "chat", "grammar-steps", "match", "teams", "lesson-review"],
      7: ["cover", "intro", "structure", "grammar-intro", "words-a:spell", "topicfind", "articleall", "mypara", "words-b:listen", "grammar-steps:quick", "guess:pick", "lesson-review"],
      8: ["cover", "intro", "words-a:zoom", "songcard", "homes", "words-b:act", "structure", "grammar", "checks", "peek", "lesson-review"],
      big: ["cover", "review-map", "review", "nextframe", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { word: "flip", pattern: "stack" },
      3: { word: "stack", gram: "flip" },
      4: { word: "flip", pattern: "flip" },
      5: { word: "stack", quiz: "flip" },
      6: { word: "flip", gram: "stack" },
      7: { word: "stack", gram: "stack" },
      8: { word: "flip", gram: "flip" },
    },
    kinds: {
      nextframe(P, ch) { nextframe(P, ch); },   /* the camera trap: the sign, the prediction, the next photo */
      planner(P, ch) { planner(P, ch); },
      pandaguess(P, ch) { pandaGuess(P, ch); }, pandaread(P, ch) { pandaRead(P, ch); }, pandatext(P, ch) { pandaText(P, ch); }, pandahelp(P, ch) { pandaHelp(P, ch); },
      factfile(P, ch) { factFile(P, ch); },
      topicfind(P, ch) { topicFind(P, ch); }, articleall(P, ch) { articleAll(P, ch); }, mypara(P, ch) { myPara(P, ch); },
      songcard(P, ch) { songCard(P, ch); }, homes(P, ch) { homes(P, ch); },
    },
    end: "Great shots, photographers!", endVi: "Các nhiếp ảnh gia chụp đẹp lắm!",
    home: "Wild Cam",
  });
})();
