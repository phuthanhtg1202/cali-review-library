/* Record Quiz Show, Family and Friends 3 Unit 9: this unit's own design.
   A TV quiz studio about world records. Miss Rosa hosts; the child is the contestant. Six rounds (one per lesson)
   sit on a row of buzzers, each with a gold bulb that lights once the round's words are heard. Word cards are quiz
   cards, grammar is on the host's cue cards, the Record Podium builds bigger than / the biggest, and the final
   round lights a 12-bulb scoreboard. Content comes from window.PEA_UNIT through window.PeaKit. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s) => document.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(t)}</${tag}>` : "");
  const VIEWS = [...K.lessons.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const byId = Object.fromEntries(K.questions({ shuffle: false }).map((q) => [q.id, q]));
  const COL = U.collect, ITEMS = COL.items;
  let current = VIEWS[0];
  const picks = {}; const practiceAt = {};

  /* ---------- sentence blocks ---------- */
  const blocks = (src) => K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<button type="button" class="blk" data-say="${esc(K.plain(text))}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</button>`));
  const chips = (formula) => esc(nice(formula || "")).split(" + ").map((c) => `<span class="chip">${c}</span>`).join('<span class="plus">+</span>');
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><span class="a-to" aria-label="becomes">→</span><b>${esc(nice(b))}</b>${vi(why, "em")}</li>`).join("")}</ol>` : "");

  /* ---------- heard words ---------- */
  const wordKey = (L, i) => `${L.id}:${i}`;
  const heard = () => store.ticked("heard");
  const heardIn = (L) => L.words.filter((_, i) => heard().has(wordKey(L, i))).length;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero, G = U.guide, [a, b] = U.meta.titleWords;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-in">
        <p class="landing-course">${esc(U.meta.course)} · The fastest animal in the world</p>
        <h1 class="landing-title"><span>${esc(a)}</span><span class="t2">${esc(b)}</span></h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="buzz-start" type="button" data-go="${VIEWS[0]}"><span class="buzz-cap" aria-hidden="true"></span>${esc(H.start)} <span lang="vi">Bắt đầu vòng 1</span></button>
      </div>
      <figure class="landing-host"><img src="${G.image}" alt="${esc(G.alt)}"><figcaption>${esc(nice(G.hello))}${vi(G.helloVi)}</figcaption></figure>`;
  }

  /* ---------- the buzzer row ---------- */
  function renderNav() {
    const rounds = K.lessons.map((L, i) => {
      const n = heardIn(L), all = n === L.words.length, v = `lesson-${L.id}`;
      return `<li><button type="button" class="buzzer${all ? " is-lit" : ""}" data-go="${v}"${v === current ? ' aria-current="page"' : ""}>
        <span class="bulb" aria-hidden="true"></span><span class="b-cap" aria-hidden="true"></span>
        <span class="b-round">Round ${i + 1}</span><span class="b-name">${esc(nice(L.title))}</span><span class="b-got">${n}/${L.words.length}</span></button></li>`;
    }).join("");
    const extra = [["review", "Final round", "Vòng chung kết"], ["bank", "Question cards", "Thẻ câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, en, viT]) => `<li><button type="button" class="marquee" data-go="${v}"${v === current ? ' aria-current="page"' : ""}>${en}${vi(viT)}</button></li>`).join("");
    return `<ol class="buzzers">${rounds}</ol><ol class="marquees">${extra}</ol>`;
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typein"><input type="text" aria-label="Your answer" data-type autocomplete="off" spellcheck="false"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${K.passage ? K.passage(q.lesson) : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const practiceOf = (L) => K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false });
  function practice(L) {
    const list = practiceOf(L); if (!list.length) return "";
    const at = (practiceAt[L.id] || 0) % list.length, done = list.filter((q) => store.ticked("done").has(q.id)).length;
    return `<section class="practice" data-pea="practice" data-flow="practice" data-lesson="${esc(L.id)}">
      <h3 class="sec-h">Buzzer question ${at + 1} of ${list.length}${vi("Câu hỏi bấm chuông")}</h3>
      <p class="sec-sub">Right so far: ${done} / ${list.length}${vi("Đã đúng")}</p>${question(list[at])}</section>`;
  }

  /* ---------- a round ---------- */
  function cards(L) {
    const cols = L.cols || (L.words.length > 9 ? 5 : L.words.length > 6 ? 4 : 3);
    return `<section class="vocab" data-pea="vocab"><h3 class="sec-h">Quiz cards${vi("Thẻ từ vựng")}</h3>
      <p class="sec-sub">Tap a card to hear it. Its bulb lights once you have heard it: <span data-got="${esc(L.id)}">${heardIn(L)}</span>/${L.words.length}${vi("Chạm thẻ để nghe. Bóng đèn sáng khi em đã nghe.")}</p>
      <ul class="cards" style="--cols:${cols}">${L.words.map((w, i) => {
        const on = heard().has(wordKey(L, i));
        return `<li class="card${on ? " is-heard" : ""}"><button type="button" data-word="${wordKey(L, i)}" data-say="${esc(K.plain(w.say || w.word))}">
          <span class="c-bulb" aria-hidden="true"></span><img src="${w.image}" alt=""><b>${esc(nice(w.word))}</b>${vi(w.vi)}
          ${w.model ? `<small>${esc(nice(w.model))}</small>` : ""}</button></li>`;
      }).join("")}</ul></section>`;
  }
  function episode(S, L) {
    const right = S.right || [];
    const kind = L.id === "5" ? "facts" : /song|chant/i.test(S.title) ? "lyrics" : "episode";
    return `<section class="story ${kind}" data-pea="story"><h3 class="sec-h">${esc(nice(S.title))}${vi(S.titleVi)}</h3>
      <ol class="screens">${S.panels.map((p, i) => `<li class="screen"><div class="tv"><img src="${p.image}" alt="${esc(p.alt || "")}"><span class="tv-n">${i + 1}</span></div>
        <div class="lines">${p.lines.map(([who, en, v]) => `<p class="line${right.includes(who) ? " is-right" : ""}"><span class="who">${esc(who)}</span>
          <button type="button" class="say" data-say="${esc(K.plain(en))}">${esc(nice(en))}</button>${vi(v)}</p>`).join("")}</div></li>`).join("")}</ol></section>`;
  }
  function podium(L) {
    const B = L.builder; if (!B) return "";
    const pk = picks[L.id] || (picks[L.id] = [0, 0]), row = K.row(B, pk), opt = B.pickers[0].options[pk[0]];
    const [g, s, br] = opt.podium || [opt.image, opt.image, opt.image], two = pk[1] === 0;
    return `<section class="podium-wrap" data-maker><h3 class="sec-h">The Record Podium${vi("Bục kỷ lục")}</h3>
      <p class="sec-sub">${esc(B.how)}${vi(B.howVi)}</p>
      <div class="pickers">${B.pickers.map((P, pi) => `<fieldset class="picker"><legend>${esc(P.label)}${vi(P.labelVi)}</legend>
        ${P.options.map((o, oi) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${pi}" data-opt="${oi}" data-lesson="${esc(L.id)}" aria-pressed="${pk[pi] === oi}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</fieldset>`).join("")}</div>
      <div class="stage${two ? " is-two" : " is-win"}">
        <div class="step s2"><img src="${s}" alt=""><span class="medal">2</span></div>
        <div class="step s1"><img src="${g}" alt=""><span class="medal">1</span></div>
        <div class="step s3"><img src="${br}" alt=""><span class="medal">3</span></div>
      </div>
      <div class="said" aria-live="polite"><p class="s-q"><span class="s-lab">${esc(B.askLabel)}${vi(B.askLabelVi)}</span>${blocks(row.q)}${vi(row.qVi)}</p>
        <p class="s-a"><span class="s-lab">${esc(B.answerLabel)}${vi(B.answerLabelVi)}</span>${blocks(row.a)}${vi(row.aVi)}</p></div>
      <ul class="legend">${B.legend.map(([r, t]) => `<li><span class="sw r-${r}"></span>${esc(t)}</li>`).join("")}</ul></section>`;
  }
  function cueCards(L) {
    const G = L.grammar || {}, steps = Array.isArray(G) ? G : G.steps || [], talk = G.kind === "talk";
    const hasSlides = K.slides.of(L.id).length > 0;
    return `<section class="grammar" data-pea="grammar"><h3 class="sec-h">${esc(nice(G.title || (talk ? "Useful language" : "Grammar")))}${vi(G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"))}</h3>
      <ol class="cues" style="--n:${steps.length}">${steps.map((s, i) => {
        const pics = s.images || (s.image ? [s.image] : []);
        return `<li class="cue"><p class="cue-step">${esc(nice(s.step || `Step ${i + 1}`))}</p>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          ${pics.length ? `<div class="cue-pics n${pics.length}">${pics.map((p) => `<img src="${p}" alt=""${s.fit ? ' class="fit"' : ""}>`).join("")}</div>` : ""}
          <p class="gen">General structure${vi("Cấu trúc chung")}</p><p class="formula">${chips(s.formula)}</p>${arrows(s.arrows)}
          <p class="cue-why">${esc(nice(s.en || ""))}${vi(s.vi)}</p>
          <ul class="ex">${(s.examples || []).map(([en, v]) => `<li><button type="button" class="say" data-say="${esc(K.plain(en))}">${esc(nice(en))}</button>${vi(v)}</li>`).join("")}</ul>
          ${hasSlides ? `<button type="button" class="open-deck" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step${vi("Xem từng bước")}</button>` : ""}</li>`;
      }).join("")}</ol></section>`;
  }
  function oops(L) {
    const O = L.oops; if (!O) return "";
    return O.wrong ? `<aside class="oops"><h3>Watch out!${vi("Chú ý!")}</h3><p class="o-wrong"><s>${esc(nice(O.wrong))}</s></p>
      <p class="o-right"><button type="button" class="say" data-say="${esc(K.plain(O.right))}">${esc(nice(O.right))}</button></p><p>${esc(nice(O.tip))}${vi(O.tipVi)}</p></aside>`
      : `<aside class="oops is-remember"><h3>Remember${vi("Ghi nhớ")}</h3><p class="o-right"><button type="button" class="say" data-say="${esc(K.plain(O.right))}">${esc(nice(O.right))}</button>${vi(O.rightVi)}</p><p>${esc(nice(O.tip))}${vi(O.tipVi)}</p></aside>`;
  }
  function renderLesson(L) {
    const i = K.lessons.indexOf(L);
    return `<section class="round" data-pea="lesson" aria-labelledby="h-${L.id}">
      <header class="lower-third"><span class="lt-round">Round ${i + 1}</span><div><h2 id="h-${L.id}">${esc(nice(L.title))}${vi(L.titleVi)}</h2>
        <p>${esc(nice(L.sub || ""))}${vi(L.subVi)}</p></div><span class="lt-page">Student Book p. ${esc(String(L.page || ""))}</span></header>
      ${cards(L)}${L.story ? episode(L.story, L) : ""}${podium(L)}${cueCards(L)}${oops(L)}${practice(L)}
      ${i + 1 < K.lessons.length ? `<p class="next-round"><button type="button" class="buzz-next" data-go="lesson-${K.lessons[i + 1].id}">Next: Round ${i + 2}${vi("Vòng tiếp theo")}</button></p>`
        : `<p class="next-round"><button type="button" class="buzz-next" data-go="review">Go to the final round${vi("Đến vòng chung kết")}</button></p>`}</section>`;
  }

  /* ---------- the final round: a 12-bulb scoreboard ---------- */
  const lit = () => store.ticked("board");
  function finalQuestion() {
    const pool = K.interleave(K.questions({ modes: ["mc", "tf"], shuffle: false }).filter((q) => !(U.final.skip || []).includes(q.id)));
    return pool[store.get("boardAt", 0) % pool.length];
  }
  function scoreboard() {
    const f = lit(), n = f.size, all = n >= ITEMS.length;
    return `<div class="board-wrap" id="board" data-flow="board">
      <div class="board" aria-label="${esc(K.fill(COL.board, { n, total: ITEMS.length }))}">${ITEMS.map((it, k) => {
        const on = f.has(String(k));
        return `<div class="bb${on ? " is-on" : ""}"><span class="bb-glass">${on ? `<img src="${it.image}" alt="">` : `<span aria-hidden="true">?</span>`}</span><span class="bb-word">${on ? esc(nice(it.word)) : "&nbsp;"}</span></div>`;
      }).join("")}</div>
      <p class="board-count" aria-live="polite">${esc(K.fill(COL.board, { n, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n, total: ITEMS.length }))}</p>
      ${all ? `<div class="champion"><p class="ch-big">${esc(COL.finish)}</p><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" class="buzz-next" data-board-reset>${esc(COL.again)}${vi(COL.againVi)}</button></div>`
        : `<p class="sec-sub">${esc(COL.how)}</p>${question(finalQuestion())}`}</div>`;
  }
  function renderReview() {
    const F = U.final, flips = K.words().filter((w) => w.image);
    return `<section class="final" data-pea="review"><header class="lower-third is-final"><span class="lt-round">Final</span><div><h2>The final round${vi("Vòng chung kết")}</h2>
      <p>${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      ${scoreboard()}
      <h3 class="sec-h">Round recap${vi("Ôn lại từng vòng")}</h3>
      <ol class="recap">${F.summary.map((s, i) => `<li><span class="rc-n">Round ${i + 1}</span><h4>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        <p><button type="button" class="say" data-say="${esc(K.plain(s.cue))}">${esc(nice(s.cue))}</button>${vi(s.cueVi)}</p>
        ${s.reply ? `<p class="rc-reply"><button type="button" class="say" data-say="${esc(K.plain(s.reply))}">${esc(nice(s.reply))}</button>${vi(s.replyVi)}</p>` : ""}
        <p class="rc-key">${esc(nice(s.key || ""))}${vi(s.keyVi)}</p></li>`).join("")}</ol>
      <h3 class="sec-h">Flip the quiz cards${vi("Lật thẻ")}</h3>
      <ul class="flips">${flips.map((w) => `<li><button type="button" class="flip" data-flip data-say="${esc(K.plain(w.word))}" aria-pressed="false"><span class="f-front"><img src="${w.image}" alt=""></span><span class="f-back"><b>${esc(nice(w.word))}</b>${vi(w.vi)}</span></button></li>`).join("")}</ul>
      <h3 class="sec-h">The story again${vi("Đọc lại câu chuyện")}</h3>
      ${F.stories.map((S) => `<div class="replay">${S.lines.map(([who, en, v]) => `<p class="line${(S.right || []).includes(who) ? " is-right" : ""}"><span class="who">${esc(who)}</span><button type="button" class="say" data-say="${esc(K.plain(en))}">${esc(nice(en))}</button>${vi(v)}</p>`).join("")}</div>`).join("")}
    </section>`;
  }

  /* ---------- question cards and games ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    const opts = [["all", "All rounds"], ...K.lessons.map((L, i) => [L.id, `Round ${i + 1}: ${nice(L.title)}`]), ["mix", "Mixed"]];
    return `<section class="bank" data-pea="bank"><header class="lower-third"><span class="lt-round">Cards</span><div><h2>Question cards${vi("Thẻ câu hỏi")}</h2><p>${list.length} questions${vi("câu hỏi")}</p></div>
      <label class="filter">Show <span lang="vi">Hiện</span> <select id="bankFilter">${opts.map(([v, t]) => `<option value="${esc(v)}"${v === f ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label></header>
      <div class="bank-list">${list.map(question).join("")}</div></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games"><header class="lower-third"><span class="lt-round">Bonus</span><div><h2>Review games${vi("Trò chơi ôn tập")}</h2><p>Play with every word in the unit.${vi("Chơi với mọi từ trong bài.")}</p></div></header><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(view.replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") {
      const c = U.theme.colors;
      K.games.mount($("#gamesHost"), { colors: { deep: c.deep, ink: c.ink, paper: c.paper, card: "#ffffff", accent: c.accent1, accentEdge: "#c98f00", good: c.accent2, cool: c.accent4, display: "'Paytone One', sans-serif", read: "Mulish, sans-serif" } });
    }
    if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`);
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
  }

  /* ---------- grammar slides: a TV screen with a row of studio bulbs ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(b.mark)}</span>`
    : `<span class="blk${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L;
    return `<div class="tvdeck"><header class="d-top"><p>${esc(nice(L.title))} · Step ${esc(String(sl.step))}</p><button type="button" class="d-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="d-screen">
        ${pics.length ? `<div class="d-pics n${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="d-text">${sl.top ? `<h3 class="d-top-word">${esc(nice(sl.top))}</h3>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><span class="eq">=</span><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-yt">Your turn${vi("Đến lượt em")}</p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="d-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="d-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="d-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="d-bulbs" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Cue cards" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(box, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = box.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = box.querySelector("[data-type]"); return inp ? inp.value : "";
  }
  function answer(box, el) {
    if (!box || box.dataset.done) return;
    const q = byId[box.dataset.q], fb = box.querySelector(".feedback"), g = given(box, el);
    if (!g || (Array.isArray(g) ? !g.length : !String(g).trim())) { fb.innerHTML = `Try an answer first.${vi("Em hãy trả lời trước nhé.")}`; return; }
    const ok = K.judge(q, g), tries = Number(box.dataset.tries || 0) + 1;
    box.dataset.tries = tries;
    if (el && el.dataset.answer != null) { el.dataset.state = ok ? "right" : "wrong"; if (!ok) el.disabled = true; }
    if (!ok && tries < 2) { fb.innerHTML = `Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    box.dataset.done = ok ? "right" : "shown";
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "board") {
      if (ok) {
        const f = lit(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) { store.tick("board", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`; }
        if (lit().size >= ITEMS.length) { store.set("boardAt", store.get("boardAt", 0) + 1); $("#board").outerHTML = scoreboard(); return; }
        const b = document.querySelectorAll(".bb")[k];
        if (b) { b.classList.add("is-on"); b.querySelector(".bb-glass").innerHTML = `<img src="${ITEMS[k].image}" alt="">`; b.querySelector(".bb-word").textContent = nice(ITEMS[k].word); }
        const cnt = $(".board-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: lit().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: lit().size, total: ITEMS.length }))}`;
      }
      store.set("boardAt", store.get("boardAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-board-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".card");
    if (heard().has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = podium(K.lesson(d.lesson)); const b = $(`[data-pick="${d.pick}"][data-opt="${d.opt}"]`); if (b) b.focus(); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".practice").outerHTML = practice(L); return; }
    if (d.boardNext != null || d.boardReset != null) { if (d.boardReset != null) { store.set("board", []); store.set("boardAt", 0); } $("#board").outerHTML = scoreboard(); return; }
    if (d.flip != null) t.setAttribute("aria-pressed", String(t.getAttribute("aria-pressed") !== "true"));
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) answer(e.target.closest(".q")); });
  document.addEventListener("change", (e) => { if (e.target.id === "bankFilter") { store.set("bankFilter", e.target.value); $("#page").innerHTML = renderBank(); } });

  /* reading aloud after an answer starts off; every listen button still speaks when tapped */
  const autoBtn = $("#autoToggle");
  if (autoBtn) {
    const setAuto = (on) => { autoBtn.setAttribute("aria-pressed", String(on)); store.set("auto", on); if (!on) K.quiet(); };
    autoBtn.addEventListener("click", () => setAuto(autoBtn.getAttribute("aria-pressed") !== "true"));
    setAuto(store.get("auto", false));
  }
  const viBtn = $("#viToggle");
  const setVi = (on) => { document.body.classList.toggle("no-vi", !on); viBtn.setAttribute("aria-pressed", String(on)); store.set("vi", on); };
  viBtn.addEventListener("click", () => setVi(viBtn.getAttribute("aria-pressed") !== "true"));
  setVi(store.get("vi", true));
  K.wireSpeech(document);
  $("#landing").innerHTML = renderLanding();
  const first = typeof location !== "undefined" ? decodeURIComponent((location.hash || "").slice(1)) : "";
  show(VIEWS.includes(first) ? first : VIEWS[0], { scroll: VIEWS.includes(first) });

  window.PeaPage = { views: () => ["landing", ...VIEWS], render, question, show, deck };
})();
