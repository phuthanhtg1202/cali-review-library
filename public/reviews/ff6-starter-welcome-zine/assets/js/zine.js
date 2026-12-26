/* Welcome Back Zine, Family and Friends 6 Starter: this unit's own design.
   The club's home-made zine, printed in two riso inks on the school photocopier. Each lesson is one spread:
   words are cut-outs that get a marker circle once heard, grammar is a numbered how-to comic strip, practice sits in
   a "cut here" quiz box, and the big review is the back cover, which fills with stickers. The grammar slides come out
   of the photocopier one copy at a time, with a row of staples for progress.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage is the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, cls = "") => (t ? ` <span lang="vi"${cls ? ` class="${cls}"` : ""}>${esc(t)}</span>` : "");
  const VIEWS = [...K.lessons.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.collect || {};
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const sayBtn = (text, label = "Listen", labelVi = "Nghe") => `<button type="button" class="say" data-say="${esc(K.plain(text))}" aria-label="${esc(label)}: ${esc(nice(text))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg><span class="say-t">${esc(label)}${vi(labelVi)}</span></button>`;
  const heard = () => K.store.ticked("heard");
  /* a formula in cut-paper chips: " + " splits chips, " → " joins question and answer, a line break starts a new rule */
  const formula = (src) => `<div class="formula">${String(src || "").split("\n").map((rule) => `<p class="f-rule">${rule.split(" → ").map((side) => side.split(" + ").map((c) => `<span class="chip">${esc(nice(c))}</span>`).join('<span class="plus" aria-hidden="true">+</span>')).join('<span class="then" aria-label="then">→</span>')}</p>`).join("")}</div>`;
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n" aria-hidden="true">${k + 1}</span><span class="a-from">${esc(nice(a))}</span><svg class="a-arrow" viewBox="0 0 40 16" role="img" aria-label="becomes"><path d="M2 9c8-5 20 4 34-1M30 3l6 5-7 4"/></svg><b class="a-to">${esc(nice(b))}</b>${vi(why, "a-why")}</li>`).join("")}</ol>` : "");
  const pageLabel = (v) => {
    if (v === "review") return ["Back cover", "Bìa sau"];
    if (v === "bank") return ["Quiz pages", "Trang câu đố"];
    if (v === "games") return ["Fun pages", "Trang trò chơi"];
    const L = K.lesson(v.slice(7));
    return [nice(L.title), L.titleVi];
  };

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero || {}, [a, b] = U.meta.titleWords || [U.meta.title, ""];
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt || "")}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-ink" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)}</p>
        <h1><span>${esc(a)}</span> <span class="h-2">${esc(b)}</span></h1>
        <p class="landing-line">${esc(nice(H.line || ""))}${vi(H.lineVi)}</p>
        <button class="go" type="button" data-go="${VIEWS[0]}">${esc(H.start || "Start")} <span aria-hidden="true">→</span></button>
      </div>`;
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    let body;
    if (p.choices) body = `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`;
    else if (p.tiles) body = `<p class="built" aria-live="polite"></p><div class="answers tiles">${p.tiles.map((t, i) => `<button type="button" data-tile="${i}">${esc(nice(t))}</button>`).join("")}</div>
      <p class="q-tools"><button type="button" data-check>Check${vi("Kiểm tra")}</button><button type="button" data-clear>Start again${vi("Làm lại")}</button></p>`;
    else body = `<p class="q-type"><input type="text" autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" data-check>Check${vi("Kiểm tra")}</button></p>`;
    const done = K.store.ticked("practice").has(q.id);
    return `<div class="q${done ? " is-done" : ""}" data-q="${esc(q.id)}" data-tries="0">
      ${q.image ? `<img class="q-pic" src="${q.image}" alt="" loading="lazy">` : ""}
      <div class="q-in"><p class="q-prompt">${esc(nice(q.prompt))}</p>${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}${body}
      <p class="feedback" aria-live="polite"></p></div></div>`;
  }

  /* ---------- a lesson spread ---------- */
  function renderLesson(L) {
    const steps = Array.isArray(L.grammar) ? L.grammar : L.grammar?.steps || [];
    const h = heard(), got = L.words.filter((w) => h.has(w.word)).length;
    const num = K.lessons.indexOf(L) + 1;
    const hasSlides = K.slides.of(L.id).length > 0;
    return `<section class="spread" data-pea="lesson" aria-labelledby="h-${L.id}">
      <header class="spread-head"><p class="page-no">Page ${num}<span lang="vi"> · Trang ${num}</span></p>
        <h2 id="h-${L.id}">${esc(nice(L.title))}${vi(L.titleVi)}</h2>
        <p class="spread-sub">${esc(nice(L.sub || ""))}${vi(L.subVi)}</p></header>

      <section class="cutouts" data-pea="vocab" aria-labelledby="v-${L.id}">
        <h3 id="v-${L.id}"><span class="tag">Cut-outs</span> Words${vi("Từ vựng")}</h3>
        <p class="heard-count" aria-live="polite">Heard <b>${got}</b> of ${L.words.length}${vi(`Đã nghe ${got}/${L.words.length}`)}</p>
        <ul class="words">${L.words.map((w, i) => `<li class="cut${h.has(w.word) ? " is-heard" : ""}" style="--tilt:${[-2, 1.5, -1, 2, -1.5, 1, -2.5, 1.8][i % 8]}deg">
          <button type="button" data-word="${esc(w.word)}" data-say="${esc(K.plain(w.say || w.word))}">
            <img src="${w.image}" alt="" loading="lazy"><b>${esc(nice(w.word))}</b>${vi(w.vi)}
            ${w.model ? `<small class="model">${esc(nice(w.model))}</small>` : ""}
            <svg class="circle" viewBox="0 0 120 60" aria-hidden="true"><path d="M8 34C6 14 46 4 78 7s38 20 30 34-56 16-80 8C14 44 8 40 10 30"/></svg>
            <span class="sr">${h.has(w.word) ? "heard" : ""}</span></button></li>`).join("")}</ul>
      </section>

      ${L.story ? `<section class="strip" data-pea="story" aria-labelledby="s-${L.id}"><h3 id="s-${L.id}"><span class="tag">Comic</span> ${esc(nice(L.story.title || "Story"))}${vi(L.story.titleVi)}</h3>
        <ol class="panels">${L.story.panels.map((p, k) => `<li><figure><span class="pn" aria-hidden="true">${k + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy">
          <figcaption>${p.lines.map(([who, en, v]) => `<p class="bubble${(L.story.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b> ${esc(nice(en))} ${sayBtn(en)}${vi(v)}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol></section>` : ""}

      <section class="howto" data-pea="grammar" aria-labelledby="g-${L.id}">
        <h3 id="g-${L.id}"><span class="tag">How-to</span> ${esc(nice(L.grammar?.title || "Grammar"))}${vi(L.grammar?.titleVi || "Ngữ pháp")}</h3>
        <ol class="frames">${steps.map((s, i) => `<li class="frame">
          <p class="frame-no"><span aria-hidden="true">${i + 1}</span> ${esc(nice((s.step || "").split(" · ")[1] || `Step ${i + 1}`))}</p>
          <img src="${(s.images || [s.image])[0]}" alt="" loading="lazy">
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>${formula(s.formula)}${arrows(s.arrows)}
          <p class="rule">${esc(nice(s.en || ""))}${vi(s.vi)}</p>
          <ul class="examples">${(s.examples || []).map(([en, v]) => `<li>${sayBtn(en)} <span>${esc(nice(en))}</span>${vi(v)}</li>`).join("")}</ul>
          ${hasSlides ? `<button type="button" class="copy-btn" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step${vi("Xem từng bước")}</button>` : ""}</li>`).join("")}</ol>
        ${L.oops ? `<div class="oops"><p class="oops-head">${L.oops.wrong ? "Watch out!" : "Remember"}${vi(L.oops.wrong ? "Chú ý!" : "Ghi nhớ")}</p>
          ${L.oops.wrong ? `<p class="oops-wrong"><s>${esc(nice(L.oops.wrong))}</s></p>` : ""}<p class="oops-right">${esc(nice(L.oops.right))} ${sayBtn(L.oops.right)}</p>
          <p>${esc(nice(L.oops.tip || ""))}${vi(L.oops.tipVi)}</p></div>` : ""}
      </section>

      <section class="quizbox" data-pea="practice" aria-labelledby="p-${L.id}">
        <h3 id="p-${L.id}"><span class="scissors" aria-hidden="true">✂</span> Your turn${vi("Đến lượt em")}</h3>
        ${K.questions({ lesson: L.id, modes: ["mc", "tf"], count: 4 }).map(question).join("")}
      </section>
      <p class="turn"><button type="button" class="go" data-go="${num < K.lessons.length ? VIEWS[num] : "review"}">${num < K.lessons.length ? `Turn the page${vi("Lật trang")}` : `To the back cover${vi("Đến bìa sau")}`} <span aria-hidden="true">→</span></button></p>
    </section>`;
  }

  /* ---------- the back cover: summary, story, sticker challenge ---------- */
  const items = (C.items || K.words().filter((w) => w.image).slice(0, 12));
  let poolCache = null;
  const pool = () => {
    if (!poolCache) { const skip = new Set(U.final?.skip || []); poolCache = K.interleave(K.questions({ modes: ["mc", "tf"], shuffle: false }).filter((x) => !skip.has(x.id))); }
    return poolCache;
  };
  const stickers = () => K.store.get("stickers", 0);
  function challenge() {
    const n = Math.min(stickers(), items.length), all = n >= items.length;
    const q = all ? null : pool()[K.store.get("rq", 0) % pool().length];
    const board = K.fill(C.board || "{n} of {total}", { n, total: items.length });
    return `<div class="backcover" id="backcover">
      <ul class="slots" aria-label="${esc(board)}">${items.map((w, i) => `<li class="${i < n ? "is-on" : ""}" style="--tilt:${[-6, 4, -3, 7, -5, 3][i % 6]}deg">${i < n ? `<img src="${w.image}" alt=""><b>${esc(nice(w.word))}</b>` : `<span aria-hidden="true">${i + 1}</span>`}</li>`).join("")}</ul>
      <p class="board" aria-live="polite">${esc(board)}${vi(K.fill(C.boardVi || "", { n, total: items.length }))}</p>
      ${all ? `<div class="printed"><p class="big-cheer">${esc(C.finish || "Done!")}</p><p>${esc(nice(C.all || ""))}${vi(C.allVi)}</p><button type="button" data-again>${esc(C.again || "Again")}${vi(C.againVi)}</button></div>`
        : `<p class="how">${esc(nice(C.how || ""))}</p><div class="r-q" data-final="1">${question(q)}</div>`}
    </div>`;
  }
  function renderReview() {
    const F = U.final || {};
    return `<section class="spread review" data-pea="review" aria-labelledby="h-review">
      <header class="spread-head"><p class="page-no">Back cover<span lang="vi"> · Bìa sau</span></p>
        <h2 id="h-review">The whole zine${vi("Cả cuốn tạp chí")}</h2><p class="spread-sub">${esc(nice(F.intro || ""))}${vi(F.introVi)}</p></header>
      <ol class="recap">${(F.summary || []).map((s, i) => `<li><p class="page-no">Page ${i + 1}</p><h3>${esc(nice(s.lesson))}${vi(s.lessonVi)}</h3>
        <p class="cue">${sayBtn(s.cue)} ${esc(nice(s.cue))}${vi(s.cueVi)}</p>${s.reply ? `<p class="reply">${sayBtn(s.reply)} ${esc(nice(s.reply))}${vi(s.replyVi)}</p>` : ""}
        <p class="key">${esc(nice(s.key || ""))}${vi(s.keyVi)}</p></li>`).join("")}</ol>
      ${(F.stories || []).map((st) => `<section class="replay"><h3>${esc(nice(st.title))}${vi(st.titleVi)}</h3>${st.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b> ${esc(nice(en))} ${sayBtn(en)}${vi(v)}</p>`).join("")}</section>`).join("")}
      <h3 class="bc-title">Stick it on the back cover${vi("Dán lên bìa sau")}</h3>
      ${challenge()}
    </section>`;
  }

  /* ---------- quiz pages and fun pages ---------- */
  function renderBank() {
    const pick = K.store.get("bankLesson", "all");
    const list = K.questions({ shuffle: false }).filter((q) => pick === "all" || q.lesson === pick);
    return `<section class="spread bank" data-pea="bank" aria-labelledby="h-bank">
      <header class="spread-head bank-head"><h2 id="h-bank">Quiz pages${vi("Trang câu đố")}</h2>
        <label class="pick">Show${vi("Xem")} <select id="bankPick"><option value="all"${pick === "all" ? " selected" : ""}>All pages</option>${K.lessons.map((L, i) => `<option value="${esc(L.id)}"${pick === L.id ? " selected" : ""}>Page ${i + 1}: ${esc(nice(L.title))}</option>`).join("")}</select></label></header>
      <p class="bank-count">${list.length} questions${vi(`${list.length} câu hỏi`)}</p>
      <div class="bank-list">${list.map(question).join("")}</div></section>`;
  }
  const renderGames = () => `<section class="spread games" data-pea="games" aria-labelledby="h-games"><header class="spread-head"><h2 id="h-games">Fun pages${vi("Trang trò chơi")}</h2></header><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(view.replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  function renderNav() {
    return `<p class="staples" aria-hidden="true"><i></i><i></i></p><ol class="pages">${VIEWS.map((v, i) => {
      const [en, v2] = pageLabel(v), L = v.startsWith("lesson-") ? K.lesson(v.slice(7)) : null;
      return `<li><button type="button" class="pg${L ? "" : " pg-extra"}" data-go="${v}"${v === current ? ' aria-current="page"' : ""}>
        ${L ? `<img src="${L.stop || L.words[0].image}" alt=""><span class="pg-no">${i + 1}</span>` : `<span class="pg-no pg-icon" aria-hidden="true">${v === "review" ? "★" : v === "bank" ? "?" : "♪"}</span>`}
        <span class="pg-t">${esc(en)}${vi(v2)}</span></button></li>`;
    }).join("")}</ol>`;
  }
  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    const col = U.theme.colors;
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: col.deep, ink: col.ink, paper: col.paper, card: "#fffdf6", accent: col.accent1, cool: col.accent2, display: "'Sedgwick Ave Display', cursive", read: "'Be Vietnam Pro', sans-serif" } });
    if (current === "bank") { const sel = $("#bankPick"); if (sel && sel.addEventListener) sel.addEventListener("change", (e) => { K.store.set("bankLesson", e.target.value); show("bank", { scroll: false }); }); }
    K.store.set("view", current);
    if (scroll) $("#page").focus({ preventScroll: true });
  }

  /* ---------- grammar slides: copies out of the photocopier ---------- */
  const line = (src, sl = {}) => `<p class="sl-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mark">${esc(b.mark)}</span>`
    : `<span class="blk b-${b.parts[0].role}${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []);
    return `<div class="copier"><div class="copier-top"><p class="copier-name">Copy ${v.at + 1} of ${v.total}<span lang="vi"> · Bản ${v.at + 1}/${v.total}</span></p>
        <button type="button" class="x" data-deck="close" aria-label="Close">×</button></div>
      <div class="copy${pics.length ? "" : " no-pic"}">
        ${pics.length ? `<div class="copy-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="copy-words">
          ${sl.top ? `<p class="copy-top">${esc(nice(sl.top))}</p>` : ""}
          ${sl.pair ? `<p class="sl-line pair"><span class="blk">${esc(nice(sl.pair[0]))}</span> <span class="mark">${esc(sl.mark || "=")}</span> <span class="blk b-key">${esc(nice(sl.pair[1]))}</span></p>` : ""}
          ${sl.bad ? `<p class="bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
          ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
          ${sl.hot ? `<p class="piece"><b>${esc(nice(sl.piece))}</b> =${vi(sl.means)}</p>` : ""}
          ${sl.ask ? `<p class="your-turn">Your turn!${vi("Đến lượt em!")}</p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi)}` : `<button type="button" class="reveal" data-deck="reveal">Show the answer${vi("Xem đáp án")}</button>`}` : ""}
          ${!sl.hot && sl.vi ? `<p class="copy-vi">${vi(sl.vi)}</p>` : ""}
        </div></div>
      <ol class="staple-row" aria-label="Copies">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Copy ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i < v.at ? "is-past" : ""}"></button></li>`).join("")}</ol>
      <p class="copier-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>← Back${vi("Lùi")}</button>
        <button type="button" data-deck="say">Listen${vi("Nghe")}</button>
        <button type="button" class="next" data-deck="next">${v.last ? "Done" : "Next copy"}${vi(v.last ? "Xong" : "Bản tiếp")} →</button></p></div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Grammar step by step" });

  /* ---------- answering ---------- */
  const refreshCover = (ms) => setTimeout(() => { const bc = $("#backcover"); if (bc) bc.outerHTML = challenge(); }, K.still() ? 300 : ms);
  function feedback(box, ok, q) {
    const fb = $(".feedback", box), tries = Number(box.dataset.tries) + (ok ? 0 : 1);
    box.dataset.tries = String(tries);
    if (ok) {
      box.classList.add("is-done"); fb.innerHTML = `Yes! Well done.${vi("Đúng rồi! Giỏi lắm.")}`;
      K.say(K.spoken(q)); K.store.tick("practice", q.id);
      if (box.closest("[data-final]")) {
        K.store.set("stickers", stickers() + 1); K.store.set("rq", K.store.get("rq", 0) + 1);
        const w = items[Math.min(stickers(), items.length) - 1];
        fb.innerHTML = `${esc(K.fill(C.got || "", { word: nice(w.word), vi: w.vi }))}${vi(K.fill(C.gotVi || "", { word: nice(w.word), vi: w.vi }))}`;
        refreshCover(1300);
      }
      box.querySelectorAll("button[data-answer], button[data-tile], [data-check], input").forEach((b) => { b.disabled = true; });
    } else if (tries < 2) fb.innerHTML = `${esc(nice(q.hint || "Not quite. Try again."))}${vi("Thử lại nhé.")}`;
    else {
      fb.innerHTML = `The answer: <b>${esc(nice(q.answer))}</b>${vi("Đây là đáp án đúng.")}`;
      if (box.closest("[data-final]")) { K.store.set("rq", K.store.get("rq", 0) + 1); refreshCover(2200); }
    }
  }
  const qOf = (box) => K.questions({ shuffle: false }).find((x) => x.id === box.dataset.q);

  document.addEventListener("click", (e) => {
    const sb = e.target.closest("[data-slides]");
    if (sb) { deck.open(sb.dataset.slides, { step: sb.dataset.step, from: sb }); return; }
    const go = e.target.closest("[data-go]");
    if (go) { show(go.dataset.go); $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); return; }
    const word = e.target.closest("[data-word]");
    if (word) {
      K.store.tick("heard", word.dataset.word);
      word.closest(".cut").classList.add("is-heard"); $(".sr", word).textContent = "heard";
      const sec = word.closest(".cutouts"), L = K.lesson(current.slice(7));
      if (sec && L) { const got = L.words.filter((w) => heard().has(w.word)).length; $(".heard-count", sec).innerHTML = `Heard <b>${got}</b> of ${L.words.length}${vi(`Đã nghe ${got}/${L.words.length}`)}`; }
      return;
    }
    const a = e.target.closest("[data-answer]");
    if (a) {
      const box = a.closest("[data-q]"), q = qOf(box), ok = K.judge(q, a.dataset.answer);
      if (ok) a.classList.add("is-right"); else { a.classList.add("is-wrong"); a.disabled = true; }
      feedback(box, ok, q); return;
    }
    const t = e.target.closest("[data-tile]");
    if (t) { const box = t.closest("[data-q]"), out = $(".built", box); t.disabled = true; t.classList.add("is-used"); out.dataset.words = [out.dataset.words || "", t.textContent].filter(Boolean).join(" "); out.textContent = out.dataset.words; return; }
    const clear = e.target.closest("[data-clear]");
    if (clear) { const box = clear.closest("[data-q]"), out = $(".built", box); out.dataset.words = ""; out.textContent = ""; box.querySelectorAll("[data-tile]").forEach((b) => { b.disabled = false; b.classList.remove("is-used"); }); return; }
    const chk = e.target.closest("[data-check]");
    if (chk) {
      const box = chk.closest("[data-q]"), q = qOf(box), input = $("input", box), out = $(".built", box);
      const given = input ? input.value : (out.dataset.words || "");
      if (!given.trim()) return;
      feedback(box, K.judge(q, given), q); return;
    }
    if (e.target.closest("[data-again]")) { K.store.set("stickers", 0); K.store.set("rq", 0); refreshCover(0); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches(".q-type input")) e.target.closest("[data-q]").querySelector("[data-check]").click(); });

  const viBtn = $("#viToggle");
  const setVi = (on) => { document.body.classList.toggle("no-vi", !on); viBtn.setAttribute("aria-pressed", String(on)); K.store.set("vi", on); };
  viBtn.addEventListener("click", () => setVi(viBtn.getAttribute("aria-pressed") !== "true"));
  setVi(K.store.get("vi", true));
  K.wireSpeech(document);
  $("#landing").innerHTML = renderLanding();
  const saved = K.store.get("view", "");
  show(VIEWS.includes(saved) ? saved : VIEWS[0], { scroll: false });

  window.PeaPage = { views: () => ["landing", ...VIEWS], render, question, show, deck };
})();
