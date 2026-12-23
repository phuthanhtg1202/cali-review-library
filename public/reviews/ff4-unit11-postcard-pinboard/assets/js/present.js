/* Postcard Pinboard, Family and Friends 4 Unit 11: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one postcard on Grandma Rosa's board; each runs its own way.
   1 Places               the first postcard of the story, the places out of the blur, the rest of the story, the whole story,
                          every place on one board, the structure, quick lines, odd one out, mystery boxes
   2 Have you ever …?     pin it or not (has she been there? the class asks, the postcard answers), hear each question first,
                          the structure, the grammar block by block, ask and answer as a chat, yes or no, spin the wheel
   3 I’ve never …         the song card (tap never and one day soon when you hear them), act the words out, the structure,
                          the V3 rule as a pattern table, put the lines in order, a flash game
   4 ea and e             spell the words with gaps, hear a word and pick ea or e, the chant with its spellings marked,
                          the structure, the rule as a pattern table, match, guess the word
   5 Everest Expeditions  the account: what do you need on a mountain? then one part a slide and the whole account,
                          the words in extreme close-up, the structure, quick lines, the bank questions, what's missing
   6 Interview an explorer  the interview (hear Nora, has she done it?), the words one by one, the structure, the grammar
                          block by block, the blog entry from notes, say it from the Vietnamese, two teams
   World board            every postcard on one slide, one review slide per lesson, pin it or not, spin, two teams,
                          mixed questions, then the trip check ticks every lesson
   Every lesson opens on a full-screen picture with an exciting title and today's plan (four picture quarters), ends with
   its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  const S = {};
  const show = () => window.PeaPresent.show;
  const state = (id, init = {}) => S[id] || (S[id] = Object.assign({ miss: [] }, init));
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hear = (P, text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="pp-hear" data-pp-say="${P.esc(P.K.plain(text))}">${EAR}<span>${P.esc(label)} <span lang="vi">${P.esc(labelVi)}</span></span></button>`;
  document.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-pp-say]") : null;
    if (b) window.PeaKit.say(b.dataset.ppSay, { rate: 0.8 });
  });
  /* the text with one part marked */
  const marked = (P, text, part) => { const t = P.nice(text), p = P.nice(part || ""), k = p ? t.toLowerCase().indexOf(p.toLowerCase()) : -1;
    return k < 0 ? P.esc(t) : `${P.esc(t.slice(0, k))}<mark>${P.esc(t.slice(k, k + p.length))}</mark>${P.esc(t.slice(k + p.length))}`; };

  /* ---------- the unit's own slide: pin it or not ----------
     A person and a postcard of a place. The class asks “Has Grandma ever been to a desert?”; a tap on Yes or No answers;
     a wrong tap goes grey. On the next step the postcard is pinned (yes) or turned back (no), with the answer to say. */
  function pinit(P, ch) {
    const D = P.K.data, people = D.people || [], places = D.places || [];
    if (!people.length || !places.length) return;
    const B = (D.lessons.find((L) => L.builder && L.id === "2") || {}).builder;
    if (!B) return;
    const pickRows = ch.big ? [[1, 0], [2, 1], [0, 3]] : [[1, 2], [2, 3], [1, 0], [0, 1]];
    const list = pickRows.map((p) => ({ row: P.K.row(B, p), who: people[p[0]], place: places[p[1]] })).filter((r) => r.row);
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2), r = list[k]; if ((arg === "yes") === (r.row.tag === "yes")) { M.clear(k); show().next(); } else M.add(k, arg); });
    P.add(ch, "check", "Pin it or not?", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], yes = r.row.tag === "yes", miss = M.of(k);
      const q = P.K.sentence(r.row.q), a = P.K.sentence(r.row.a);
      return `<article class="pv-slide pv-pinit${open ? (yes ? " is-pinned" : " is-back") : ""}">
        ${P.pic(r.place.image)}
        <div class="pv-text">${P.kicker(`Pin it or not? ${k + 1} / ${list.length}`, "Ghim hay không?")}
          <div class="pp-who"><img src="${P.esc(r.who.image)}" alt=""><span>${P.esc(P.nice(r.who.label))}</span></div>
          <p class="pv-ask">${P.esc(P.nice(q))}</p>${P.vi(r.row.qVi)}
          ${open ? `<p class="pp-stamp${ctx.fresh ? " is-new" : ""}${yes ? "" : " is-no"}">${yes ? "Pinned!" : "Not yet"}</p><p class="pv-bubble">${P.esc(P.nice(a))}</p>${P.vi(r.row.aVi)}`
            : `<div class="pp-yn" data-hold>${[["yes", "Yes", "Rồi"], ["no", "No", "Chưa"]].map(([v, en, tv]) => `<span class="pp-choice${miss.has(v) ? " is-miss" : ""}"${miss.has(v) ? "" : t(v, en)}>${en} <span lang="vi">${tv}</span></span>`).join("")}</div>
              <p class="pp-say">${miss.size ? "Not this one. Try again!" : "Ask the question. Then tap Yes or No."}</p>${P.vi(miss.size ? "Chưa đúng. Thử lại nhé!" : "Hỏi câu hỏi, rồi chạm Có hoặc Chưa.")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return P.K.sentence(f % 2 ? r.row.a : r.row.q); });
  }

  /* ---------- the book's own parts ---------- */
  /* Lesson 3: the song card. The words and the music are in the book; the class taps each word when it is sung. */
  function song(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const { esc, nice } = P;
    const t = P.tap((arg) => { const st = state("song"); st[arg] = !st[arg]; P.redraw(); });
    P.add(ch, "story", "Song", 1, () => { const st = state("song");
      return `<article class="pv-slide pv-song">
        ${P.pic("assets/img/cover-3.webp")}
        <div class="pv-text">${P.kicker("Song", "Bài hát")}
          <p class="pv-big is-long">${esc(nice(G.title))}</p>${P.vi(G.titleVi, "pv-vi pv-vi-big")}
          <p class="pp-say">Student Book page ${esc(G.page)}. Listen and sing. Tap a word when you hear it.</p>${P.vi(`Mở sách trang ${G.page}. Nghe và hát. Chạm vào từ khi em nghe thấy.`)}
          <div class="pp-words" data-hold>${G.listenFor.map((w, i) => `<span class="pp-word${st[`w${i}`] ? " is-on" : ""}"${t(`w${i}`, w)} aria-pressed="${!!st[`w${i}`]}">${esc(nice(w))}</span>`).join("")}</div></div>
      </article>`; }, () => G.title);
  }
  /* Lesson 4: hear the word, pick its spelling; then the chant with ea and e marked */
  function sounds(P, ch) {
    const L = ch.L;
    if (!L || !L.chant) return;
    const { esc } = P;
    const items = ["head", "tent", "heavy", "help", "bread", "present"].map((x) => L.words.find((w) => w.word === x)).filter(Boolean);
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2), w = items[k]; if (arg === w.tag) { M.clear(k); show().next(); } else M.add(k, arg); });
    P.add(ch, "check", "ea or e?", items.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, w = items[k], miss = M.of(k);
      const at = w.word.indexOf(w.tag === "ea" ? "ea" : "e"), a = w.word.slice(0, at), b = w.word.slice(at + w.tag.length);
      return `<article class="pv-slide pv-sounds">
        ${P.pic(w.image)}
        <div class="pv-text">${P.kicker(`ea or e? ${k + 1} / ${items.length}`, "ea hay e?")}
          <p class="pv-big is-mid pp-spell">${esc(a)}${open ? `<mark class="${ctx.fresh ? "is-new" : ""}">${esc(w.tag)}</mark>` : `<span class="pp-hole" aria-label="blank"></span>`}${esc(b)}</p>
          ${open ? P.vi(w.vi, "pv-vi pv-vi-big") : `<div class="pp-yn" data-hold>${["ea", "e"].map((v) => `<span class="pp-choice${miss.has(v) ? " is-miss" : ""}"${miss.has(v) ? "" : t(v, v)}>${v}</span>`).join("")}</div>
            <p class="pp-say">${miss.size ? "Not this one. Try again!" : "Which spelling?"}</p>${P.vi(miss.size ? "Chưa đúng. Thử lại nhé!" : "Viết bằng chữ nào?")}`}
          ${hear(P, w.word, "Hear the word", "Nghe từ")}</div>
      </article>`;
    }, (f) => items[Math.floor(f / 2)].word);
  }
  const markSounds = (html) => html.replace(/ea/g, "<mark>ea</mark>").replace(/\b(t)(e)(nt)\b|\b(h)(e)(lp)\b|\b(pr)(e)(sent)\b|\b(sp)(e)(nd)\b/gi, (m, ...g) => { const p = g.slice(0, 12).filter((x) => x !== undefined); return `${p[0]}<mark>${p[1]}</mark>${p[2]}`; });
  function chant(P, ch) {
    const C = ch.L && ch.L.chant;
    if (!C) return;
    const { esc, nice } = P;
    P.add(ch, "story", "Chant", 2, (ctx) => `<article class="pv-slide pv-chant">
        ${P.pic("assets/img/cover-4.webp")}
        <div class="pv-text">${P.kicker("Say the chant", "Đọc bài vè")}
          <p class="pv-bubble pp-chant">${ctx.f ? markSounds(esc(nice(C.en))) : esc(nice(C.en))}</p>
          ${ctx.f ? P.vi(C.vi) : `<p class="pp-say">Say it slowly, then fast. Find ea and e.</p>${P.vi("Đọc chậm, rồi đọc nhanh. Tìm ea và e.")}`}
          ${hear(P, C.en)}</div>
      </article>`, () => C.en);
  }
  /* Lesson 5: the account. Before reading, the topic and four things to guess; then one part a slide (English, then the
     Vietnamese with the key words marked); then the whole account on one slide. */
  function account(P, ch) {
    const R = ch.L && ch.L.reading;
    if (!R) return;
    const { esc, nice } = P;
    const kit = [["rope", "assets/img/rope.webp", true], ["swimsuit", "assets/img/ever-ocean.webp", false], ["tent", "assets/img/tent.webp", true], ["heavy coat", "assets/img/read-3.webp", true]];
    const t = P.tap((arg) => { const st = state("kit"); st[arg] = true; P.redraw(); });
    P.add(ch, "story", "Before you read", 2, (ctx) => { const st = state("kit");
      return `<article class="pv-slide pv-topic">
        <div class="pv-text pp-wide">${P.kicker("Before you read", "Trước khi đọc")}
          <p class="pv-ask">${esc(nice(R.topic))}</p>${P.vi(R.topicVi)}
          <ul class="pp-kit" data-hold>${kit.map(([w, img, need], i) => `<li class="${st[i] || ctx.f ? (need ? "is-yes" : "is-no") : ""}"${t(String(i), w)}><img src="${img}" alt=""><b>${esc(w)}</b>${st[i] || ctx.f ? `<span class="pp-tick">${need ? "✓" : "✗"}</span>` : ""}</li>`).join("")}</ul>
          <p class="pp-say">${ctx.f ? "Now read Anna’s account and check." : "Tap the things you need. Then read."}</p>${P.vi(ctx.f ? "Giờ đọc bài kể của Anna để kiểm tra." : "Chạm vào những thứ em cần. Rồi đọc nhé.")}</div>
      </article>`; }, (f) => (f ? "Now read Anna’s account." : R.topic));
    R.paras.forEach((p, i) => {
      P.add(ch, "story", `Read ${i + 1}: ${p.head}`, 2, (ctx) => `<article class="pv-slide pv-read">
        ${P.pic(p.image)}
        <div class="pv-text">${P.kicker(`${R.title} · ${i + 1} / ${R.paras.length}`, p.headVi)}
          <p class="pv-bubble pp-para">${ctx.f ? marked(P, p.en, p.find) : esc(nice(p.en))}</p>
          ${ctx.f ? P.vi(p.vi) : ""}${hear(P, p.en)}</div>
      </article>`, () => p.en);
    });
    P.add(ch, "story", "The whole account", 1, () => `<article class="pv-slide pv-account">
        <div class="pv-text pp-wide">${P.kicker(`${R.title}: the whole account`, "Cả bài kể")}
          <ol class="pp-parts">${R.paras.map((p) => `<li><img src="${p.image}" alt=""><p>${esc(nice(p.en))}</p></li>`).join("")}</ol>
          <p class="pp-source">${esc(R.source)}</p></div>
      </article>`, () => R.paras.map((p) => p.en).join(" "));
  }
  /* Lesson 6: the interview. Hear Nora; has she done it? The class taps Yes or No; then her answer is shown. */
  function interview(P, ch) {
    const list = ch.L && ch.L.listen;
    if (!list) return;
    const { esc, nice } = P;
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(show().pos.f / 2), r = list[k]; if ((arg === "yes") === r.yes) { M.clear(k); show().next(); } else M.add(k, arg); });
    P.add(ch, "check", "Interview", list.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = list[k], miss = M.of(k);
      return `<article class="pv-slide pv-iv">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`Interview ${k + 1} / ${list.length}`, "Phỏng vấn")}
          <p class="pv-ask">${esc(nice(r.q))}</p>${P.vi(r.qVi)}
          ${hear(P, `${r.q} ${r.a}`, "Hear Nora", "Nghe cô Nora")}
          ${open ? `<p class="pv-bubble${ctx.fresh ? " is-new" : ""}">${esc(nice(r.a))}</p>${P.vi(r.aVi)}`
            : `<div class="pp-yn" data-hold>${[["yes", "Yes, she has.", "Rồi"], ["no", "No, she hasn’t.", "Chưa"]].map(([v, en, tv]) => `<span class="pp-choice${miss.has(v) ? " is-miss" : ""}"${miss.has(v) ? "" : t(v, en)}>${esc(nice(en))} <span lang="vi">${tv}</span></span>`).join("")}</div>
              <p class="pp-say">${miss.size ? "Not this one. Listen again!" : "Listen. Has she done it?"}</p>${P.vi(miss.size ? "Chưa đúng. Nghe lại nhé!" : "Nghe nhé. Cô ấy đã làm chưa?")}`}</div>
      </article>`;
    }, (f) => { const r = list[Math.floor(f / 2)]; return f % 2 ? r.a : `${r.q} ${r.a}`; });
  }
  /* Lesson 6: the blog entry. The class picks a topic sentence and the details; the next step writes the paragraph. */
  function blog(P, ch) {
    const W = ch.L && ch.L.writing;
    if (!W) return;
    const { esc, nice } = P;
    const keys = ["topics", "been", "likes", "never"], labels = { topics: ["Topic sentence", "Câu chủ đề"], been: ["I’ve been to …", "Mình đã đến …"], likes: ["One more detail", "Thêm chi tiết"], never: ["I’ve never been to …", "Mình chưa bao giờ đến …"] };
    const t = P.tap((arg) => { const [k, v] = arg.split(":"); state("blog", { topics: 0, been: 0, likes: 0, never: 0 })[k] = Number(v); P.redraw(); });
    const text = (st) => `${W.topics[st.topics]} I’ve been to ${W.been[st.been]}. ${W.likes[st.likes]} I’ve never been to ${W.never[st.never]}, but one day soon!`;
    P.add(ch, "check", "Write a blog entry", 2, (ctx) => { const st = state("blog", { topics: 0, been: 0, likes: 0, never: 0 });
      return `<article class="pv-slide pv-blog">
        <div class="pv-text pp-wide">${P.kicker(W.title, W.titleVi)}
          ${ctx.f ? `<p class="pp-blog${ctx.fresh ? " is-new" : ""}"><mark>${esc(nice(W.topics[st.topics]))}</mark> ${esc(nice(text(st).slice(W.topics[st.topics].length + 1)))}</p>
              <p class="pp-say">The topic sentence comes first. Copy the blog entry.</p>${P.vi("Câu chủ đề đứng đầu. Chép bài blog vào vở nhé.")}`
            : `<div class="pp-notes" data-hold>${keys.map((k) => `<div class="pp-note"><p>${esc(nice(labels[k][0]))} <span lang="vi">${labels[k][1]}</span></p>
                <div class="pp-opts">${W[k].map((x, i) => `<span class="pp-opt${st[k] === i ? " is-on" : ""}"${t(`${k}:${i}`, x)}>${esc(nice(x))}</span>`).join("")}</div></div>`).join("")}</div>
              <p class="pp-say">Pick one from each row. Then press Next.</p>${P.vi("Chọn một ý ở mỗi hàng, rồi bấm Tiếp.")}`}</div>
      </article>`; }, (f) => (f ? text(state("blog", { topics: 0, been: 0, likes: 0, never: 0 })) : ""));
  }

  window.PeaPresent.start({
    chapter: "Postcard", chapterVi: "Bưu thiếp",
    big: "World board", bigVi: "Bảng thế giới",
    tints: ["marigold", "brick", "sea", "postal", "plum", "moss"],
    bigTint: "slate",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    rate: 0.8,
    asks: {
      1: ["What’s this place?", "Đây là nơi nào?"],
      2: ["Have you ever …?", "Em đã bao giờ …?"],
      3: ["Have you ever done it?", "Em đã bao giờ làm việc này chưa?"],
      4: ["What’s this? ea or e?", "Đây là gì? ea hay e?"],
      5: ["What’s this?", "Đây là gì?"],
      6: ["What’s this?", "Đây là gì?"],
    },
    /* each lesson opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/cover-1.webp", title: "What’s in Grandma’s suitcase?!", titleVi: "Trong vali của bà có gì thế?!", at: "55% 45%" },
      2: { image: "assets/img/cover-2.webp", title: "Have you ever been to an island?", titleVi: "Em đã bao giờ ra đảo chưa?", at: "55% 50%" },
      3: { image: "assets/img/cover-3.webp", title: "A camel? Never, ever!", titleVi: "Lạc đà ư? Chưa bao giờ!", at: "55% 45%" },
      4: { image: "assets/img/cover-4.webp", title: "Help! It’s so heavy!", titleVi: "Cứu với! Nặng quá!", at: "55% 50%" },
      5: { image: "assets/img/cover-5.webp", title: "To the top of the world!", titleVi: "Lên đỉnh của thế giới!", at: "50% 40%" },
      6: { image: "assets/img/cover-6.webp", title: "Meet a real explorer!", titleVi: "Gặp một nhà thám hiểm thật!", at: "55% 50%" },
      big: { image: "assets/img/pinboard.webp", title: "Fill the board with postcards!", titleVi: "Ghim đầy bảng bưu thiếp nào!", at: "50% 45%" },
    },
    intro: { title: ["Today’s postcard", "Hôm nay mình học gì"],
      names: { pinit: ["Pin it or not?", "Ghim hay không?"], sounds: ["ea or e?", "ea hay e?"] },
      book: { song: "song", chant: "chant", account: "reading", interview: "listen", blog: "writing" } },
    /* the can-do lines that the unit review ticks, one lesson at a time */
    goals: {
      1: [["I can name ten places: town, ocean, volcano, desert …", "Em gọi tên được mười địa điểm: town, ocean, volcano, desert …"],
        ["I can say It’s a village in the rainforest.", "Em nói được It’s a village in the rainforest."]],
      2: [["I can ask Have you ever been to …?", "Em hỏi được Have you ever been to …?"],
        ["I can answer Yes, I have. / No, I haven’t.", "Em trả lời được Yes, I have. / No, I haven’t."]],
      3: [["I can say I’ve never climbed a mountain.", "Em nói được I’ve never climbed a mountain."],
        ["I know some V3 words: been, seen, swum, eaten.", "Em biết một số từ V3: been, seen, swum, eaten."]],
      4: [["I can read and say words with ea and e.", "Em đọc được các từ có ea và e."],
        ["I can spell bread, head, tent and help.", "Em viết đúng bread, head, tent và help."]],
      5: [["I can follow an account with First, Then and After.", "Em theo dõi được bài kể với First, Then và After."],
        ["I can say what Pemba has done: He has climbed Everest six times.", "Em nói được Pemba đã làm gì: He has climbed Everest six times."]],
      6: [["I can interview an explorer with Have you ever …?", "Em phỏng vấn được nhà thám hiểm với Have you ever …?"],
        ["I can write a blog entry with a topic sentence.", "Em viết được bài blog có câu chủ đề."]],
    },
    review: {
      title: ["The world board: what we learned", "Bảng thế giới: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Trip check: I can …", "Kiểm tra chuyến đi: em làm được …"],
      done: ["What a trip!", "Một chuyến đi tuyệt vời!"],
      doneImage: "assets/img/hero.webp",
    },
    teams: [["Pushpins", "Đội Ghim"], ["Postmarks", "Đội Dấu bưu điện"]],
    flow: {
      1: ["cover", "intro", "story-a", "words:reveal", "story-b", "story-all", "board", "structure", "grammar:quick", "odd", "mystery", "lesson-review"],
      2: ["cover", "intro", "pinit", "words:listen", "structure", "grammar", "chat", "yesno", "spin", "lesson-review"],
      3: ["cover", "intro", "song", "words:act", "structure", "grammar:table", "order", "flash", "lesson-review"],
      4: ["cover", "intro", "words:spell", "sounds", "chant", "structure", "grammar:table", "match", "guess", "lesson-review"],
      5: ["cover", "intro", "account", "words:zoom", "structure", "grammar:quick", "checks", "missing", "lesson-review"],
      6: ["cover", "intro", "interview", "words", "structure", "grammar", "blog", "recall", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "pinit", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { word: "flip", story: "flip" },
      2: { word: "stack", gram: "flip" },
      3: { word: "flip", pattern: "flip" },
      4: { word: "stack" },
      5: { word: "flip", quiz: "flip" },
      6: { word: "stack", gram: "stack" },
    },
    kinds: {
      pinit(P, ch) { pinit(P, ch); },         /* the unit's own slide: has she been there? pin the postcard or turn it back */
      song(P, ch) { song(P, ch); },
      sounds(P, ch) { sounds(P, ch); },
      chant(P, ch) { chant(P, ch); },
      account(P, ch) { account(P, ch); },
      interview(P, ch) { interview(P, ch); },
      blog(P, ch) { blog(P, ch); },
    },
    end: "The board is full. You’ve been everywhere!", endVi: "Bảng đã đầy. Em đã đi khắp nơi rồi!",
    home: "Postcard Pinboard",
  });
})();
