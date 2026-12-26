/* The Welcome-Back Bus, Family and Friends 2 Starter: this unit's own design.
   The yellow school bus on the first morning back: a route along the top with one bus-stop sign per lesson; the
   little bus parks at the stop you are on. Word cards are bus tickets that get a hole punched once heard, grammar
   sits on the driver's signboard, the step-by-step slides are a bus window with the stops lit along the top, and the
   big review fills twelve seats on the bus before it drives through the school gates.
   Content comes from window.PEA_UNIT through window.PeaKit; keep the data-pea landmarks and window.PeaPage. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t) => (t ? ` <span lang="vi">${esc(t)}</span>` : "");
  const VIEWS = [...K.lessons.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const STOPS = { review: ["School gate", "Cổng trường"], bank: ["Ticket box", "Hộp vé"], games: ["Playground", "Sân chơi"] };
  let current = VIEWS[0];

  /* ---------- small drawings ---------- */
  const BUS = `<svg class="bus-ico" viewBox="0 0 64 36" aria-hidden="true"><rect x="2" y="4" width="58" height="24" rx="7" fill="#ffc21a" stroke="#22262e" stroke-width="2.5"/>
    <rect x="7" y="8" width="10" height="9" rx="2" fill="#bfe6f5" stroke="#22262e" stroke-width="1.8"/><rect x="20" y="8" width="10" height="9" rx="2" fill="#bfe6f5" stroke="#22262e" stroke-width="1.8"/>
    <rect x="33" y="8" width="10" height="9" rx="2" fill="#bfe6f5" stroke="#22262e" stroke-width="1.8"/><rect x="47" y="8" width="9" height="14" rx="2" fill="#bfe6f5" stroke="#22262e" stroke-width="1.8"/>
    <rect x="3" y="20" width="42" height="3" fill="#22262e"/><circle cx="15" cy="29" r="5.5" fill="#22262e"/><circle cx="48" cy="29" r="5.5" fill="#22262e"/><circle cx="15" cy="29" r="2" fill="#ddd"/><circle cx="48" cy="29" r="2" fill="#ddd"/></svg>`;
  const SEAT = `<svg viewBox="0 0 40 44" aria-hidden="true"><rect x="6" y="2" width="28" height="26" rx="6"/><rect x="2" y="26" width="36" height="12" rx="5"/></svg>`;
  const blocks = (src) => K.blocks(src, (b, text) => (b.mark ? `<span class="mark">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`));
  const note = () => (U.meta.note ? `<p class="book-note" role="note"><b>Note</b> ${esc(U.meta.note)}${vi(U.meta.noteVi)}</p>` : "");

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero || {}, G = U.guide || {};
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt || "")}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-road" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)}</p>
        <h1><span>${esc(U.meta.titleWords[0])}</span> <span>${esc(U.meta.titleWords[1])}</span></h1>
        <p class="landing-line">${esc(nice(H.line || ""))}${vi(H.lineVi)}</p>
        <button class="go" type="button" data-go="${VIEWS[0]}">${BUS}<span>${esc(H.start || "Start")}</span></button>
      </div>
      ${G.image ? `<figure class="landing-guide"><img src="${G.image}" alt="${esc(G.alt || "")}"><figcaption><button type="button" data-say="${esc(G.hello)}">${esc(nice(G.hello))}</button>${vi(G.helloVi)}</figcaption></figure>` : ""}`;
  }

  /* ---------- the route (navigation) ---------- */
  function renderNav() {
    const heard = K.store.ticked("heard");
    return `<ol class="route">${VIEWS.map((v) => {
      const L = v.startsWith("lesson-") ? K.lesson(v.slice(7)) : null;
      const done = L ? L.words.filter((w) => heard.has(w.word)).length : 0;
      const name = L ? nice(L.title) : STOPS[v][0], nameVi = L ? L.titleVi : STOPS[v][1];
      return `<li class="stop${L ? "" : " stop-" + v}${v === current ? " is-here" : ""}">
        <button type="button" data-go="${v}"${v === current ? ' aria-current="page"' : ""}>
          <span class="stop-sign" aria-hidden="true">${L ? L.id : v === "review" ? "★" : v === "bank" ? "?" : "▲"}</span>
          ${v === current ? `<span class="stop-bus">${BUS}</span>` : ""}
          <span class="stop-name">${esc(name)}${vi(nameVi)}</span>
          ${L ? `<span class="stop-meter" aria-label="${done} of ${L.words.length} words heard"><i style="width:${Math.round((done / L.words.length) * 100)}%"></i></span>` : ""}
        </button></li>`;
    }).join("")}</ol>`;
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? p.choices.map((c) => `<button type="button" class="opt" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")
      : p.tiles ? `<p class="built" aria-live="polite"></p><p class="tiles">${p.tiles.map((t, i) => `<button type="button" class="tile" data-tile="${i}" data-word="${esc(t)}">${esc(nice(t))}</button>`).join("")}</p><p><button type="button" class="opt" data-undo>Undo${vi("Xóa")}</button></p>`
      : `<label class="typed"><span class="sr">Your answer</span><input type="text" autocomplete="off" spellcheck="false" data-type></label><button type="button" class="opt" data-check>Check${vi("Kiểm tra")}</button>`;
    return `<div class="q ticket-q" data-q="${esc(q.id)}">${q.image ? `<img src="${q.image}" alt="" loading="lazy">` : ""}
      <div class="q-in"><p class="q-prompt">${esc(nice(q.prompt))}</p>${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}
      <div class="answers">${body}</div><p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const qById = (id) => (U.questions || []).find((x) => x.id === id);
  function answered(box, given) {
    const q = qById(box.dataset.q); if (!q || box.classList.contains("is-done")) return false;
    const ok = K.judge(q, given), fb = $(".feedback", box);
    fb.innerHTML = ok ? `Yes! Well done.${vi("Đúng rồi!")}` : `${esc(nice(q.hint || "Try again."))}${vi("Thử lại nhé.")}`;
    box.classList.toggle("is-right", ok); box.classList.toggle("is-wrong", !ok);
    if (ok) { box.classList.add("is-done"); K.say(K.spoken(q)); box.dispatchEvent(new CustomEvent("bus:right", { bubbles: true })); }
    return ok;
  }

  /* ---------- a lesson: one bus stop ---------- */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span><s class="a-from">${esc(nice(a))}</s><span class="a-go" aria-label="becomes">→</span><b class="a-to">${esc(nice(b))}</b><span class="a-why" lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  function ticket(w, heard) {
    return `<li><button type="button" class="ticket${heard.has(w.word) ? " is-punched" : ""}${w.fit ? " is-fit" : ""}" data-say="${esc(w.say || w.word)}" data-hear="${esc(w.word)}">
      <span class="ticket-pic"><img src="${w.image}" alt="" loading="lazy"></span>
      <span class="ticket-txt"><b>${esc(nice(w.word))}</b>${vi(w.vi)}<small>${esc(nice(w.model || ""))}</small></span>
      <span class="ticket-hole" aria-hidden="true"></span></button></li>`;
  }
  function builderRow(L, i) {
    const B = L.builder, r = B.rows.find((x) => x.pick.includes(i)) || B.rows[0];
    return `<p><span class="who-says">${esc(B.askLabel || "Ask")}</span><button type="button" class="line" data-say="${esc(K.sentence(r.q))}">${blocks(r.q)}</button>${vi(r.qVi)}</p>
      <p><span class="who-says">${esc(B.answerLabel || "Answer")}</span><button type="button" class="line" data-say="${esc(K.sentence(r.a))}">${blocks(r.a)}</button>${vi(r.aVi)}</p>`;
  }
  function builder(L) {
    const B = L.builder; if (!B) return "";
    const opts = B.pickers[0].options;
    return `<div class="builder" data-builder="${esc(L.id)}"><h4>${esc(B.how || "Pick one")}${vi(B.howVi)}</h4>
      <div class="pick">${opts.map((o, i) => `<button type="button" class="pick-btn${i === 0 ? " is-on" : ""}" data-pick="${i}"><img src="${o.image}" alt=""><span>${esc(nice(o.label))}</span></button>`).join("")}</div>
      <div class="build-out" aria-live="polite">${builderRow(L, 0)}</div></div>`;
  }
  function nextStop(L) {
    const i = VIEWS.indexOf(`lesson-${L.id}`), next = VIEWS[i + 1];
    const label = next.startsWith("lesson-") ? `Next stop: ${nice(K.lesson(next.slice(7)).title)}` : "Next stop: the school gate";
    return `<p class="next"><button type="button" class="go" data-go="${next}">${BUS}<span>${esc(label)}</span></button></p>`;
  }
  function renderLesson(L) {
    const heard = K.store.ticked("heard"), G = L.grammar || {}, steps = G.steps || [];
    return `<section data-pea="lesson" class="stop-page" aria-labelledby="h-${L.id}">
      <header class="stop-head"><span class="stop-sign big" aria-hidden="true">${esc(L.id)}</span>
        <div><h2 id="h-${L.id}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p>${esc(nice(L.sub || ""))}${vi(L.subVi)}</p></div>
        <img class="stop-pic" src="${L.stop}" alt=""></header>
      ${note()}
      <section data-pea="vocab" class="tickets-sec"><h3>Tickets: the words${vi("Vé xe: từ vựng")}</h3>
        <p class="how">Tap a ticket to hear the word. The driver punches it.${vi("Chạm vào vé để nghe từ. Bác tài sẽ bấm lỗ vé.")}</p>
        <ul class="tickets">${L.words.map((w) => ticket(w, heard)).join("")}</ul></section>
      ${L.story ? `<section data-pea="story" class="story"><h3>${esc(nice(L.story.title || "Story"))}${vi(L.story.titleVi)}</h3>
        <ol class="panels">${L.story.panels.map((p, i) => `<li><figure><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><span class="panel-n">${i + 1}</span>
          <figcaption>${p.lines.map(([who, en, v]) => `<p class="${(L.story.right || []).includes(who) ? "is-right" : ""}"><b>${esc(who)}</b><button type="button" class="line" data-say="${esc(en)}">${esc(nice(en))}</button>${vi(v)}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol></section>` : ""}
      <section data-pea="grammar" class="grammar"><h3>The driver’s signboard: ${esc(nice(G.title || "Grammar"))}${vi(G.titleVi || "Ngữ pháp")}</h3>
        <ol class="boards">${steps.map((s, i) => `<li class="board"><div class="board-pic">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <div class="board-in"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gen">General structure${vi("Cấu trúc chung")}</p>
          <p class="formula">${(s.formula || "").split("\n").map((l) => `<span>${esc(nice(l))}</span>`).join("")}</p>
          ${arrows(s.arrows)}
          <p class="rule">${esc(nice(s.en || ""))}${vi(s.vi)}</p>
          <ul class="examples">${(s.examples || []).map(([en, v]) => `<li><button type="button" class="line" data-say="${esc(en)}">${esc(nice(en))}</button>${vi(v)}</li>`).join("")}</ul>
          ${K.slides.of(L.id).length ? `<button type="button" class="step-btn" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step${vi("Xem từng bước")}</button>` : ""}</div></li>`).join("")}</ol>
        ${builder(L)}
        ${L.oops ? `<aside class="oops"><h4>Oops!${vi("Ối!")}</h4><p><s>${esc(nice(L.oops.wrong))}</s> → <b>${esc(nice(L.oops.right))}</b></p><p>${esc(nice(L.oops.tip))}${vi(L.oops.tipVi)}</p></aside>` : ""}
      </section>
      <section data-pea="practice" class="practice"><h3>Your turn${vi("Đến lượt em")}</h3>
        ${K.questions({ lesson: L.id, modes: ["mc", "tf", "blank", "scramble"], count: 4 }).map(question).join("")}</section>
      ${nextStop(L)}</section>`;
  }

  /* ---------- the big review: fill the bus ---------- */
  const C = U.collect || {};
  function renderReview() {
    const items = C.items || [], got = K.store.get("seats", 0), n = Math.min(got, items.length);
    const qs = K.questions({ withMix: true }).filter((x) => x.mode === "mc" || x.mode === "tf");
    const q = qs.length ? qs[got % qs.length] : null;
    return `<section data-pea="review" class="review"><h2>The school gate: fill the bus${vi("Cổng trường: lấp đầy xe buýt")}</h2>
      ${note()}
      <p class="how">${esc(C.how || "")}${vi(U.final?.introVi)}</p>
      <div class="bus-big${n >= items.length ? " is-full" : ""}">
        <ol class="seats">${items.map((it, i) => `<li class="${i < n ? "is-taken" : ""}">${i < n ? `<img src="${it.image}" alt=""><span>${esc(nice(it.word))}</span>` : SEAT}</li>`).join("")}</ol>
      </div>
      <p class="board-count" aria-live="polite">${esc(K.fill(C.board || "{n}/{total}", { n, total: items.length }))}${vi(K.fill(C.boardVi || "", { n, total: items.length }))}</p>
      ${n >= items.length ? `<p class="all">${esc(C.all || "")}${vi(C.allVi)}</p><button type="button" class="go" data-reset>${esc(C.again || "Again")}${vi(C.againVi)}</button>`
        : q ? `<div class="seat-q">${question(q)}</div>` : ""}
      <section class="summary"><h3>Every stop in one look${vi("Cả bài trong một trang")}</h3>
        <ol>${(U.final?.summary || []).map((s) => `<li><b>${esc(nice(s.lesson))}</b>${vi(s.lessonVi)}<p><button type="button" class="line" data-say="${esc(s.cue)}">${esc(nice(s.cue))}</button> <button type="button" class="line" data-say="${esc(s.reply)}">${esc(nice(s.reply))}</button>${vi(s.replyVi)}</p><p class="key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol></section>
    </section>`;
  }
  const renderBank = () => `<section data-pea="bank" class="bank"><h2>The ticket box: every question${vi("Hộp vé: tất cả câu hỏi")}</h2>
    ${K.lessons.map((L) => `<h3>${esc(nice(L.title))}${vi(L.titleVi)}</h3>${K.questions({ lesson: L.id }).map(question).join("")}`).join("")}
    <h3>Mixed${vi("Tổng hợp")}</h3>${K.questions({ lesson: "mix" }).map(question).join("")}</section>`;
  const renderGames = () => `<section data-pea="games" class="games"><h2>The playground: review games${vi("Sân chơi: trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  function show(view, { scroll = true } = {}) {
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: U.theme.colors.deep, accent: U.theme.colors.accent1, paper: U.theme.colors.paper, ink: U.theme.colors.ink, display: "'Baloo Bhai 2', sans-serif", read: "Prompt, sans-serif" } });
    if (scroll) $("#page").focus({ preventScroll: true });
  }

  /* ---------- grammar slides: a bus window, the stops lit along the top ---------- */
  const line = (src, sl = {}) => `<p class="sl-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? esc(b.mark)
    : `<span class="blk b-${b.parts[0].role}${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => esc(nice(p.text))).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []);
    return `<div class="sl"><div class="sl-stops" aria-hidden="true">${Array.from({ length: v.total }, (_, i) => `<i class="${i < v.at ? "past" : i === v.at ? "now" : ""}"></i>`).join("")}</div>
      <button type="button" class="sl-x" data-deck="close" aria-label="Close">×</button>
      <div class="sl-window">${pics.length ? `<div class="sl-pics">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
      <div class="sl-text">
      ${sl.top ? `<p class="sl-top">${esc(nice(sl.top))}</p>` : ""}
      ${sl.pair ? `<p class="sl-line">${esc(nice(sl.pair[0]))} = ${esc(nice(sl.pair[1]))}</p>` : ""}
      ${sl.bad ? `<p class="sl-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
      ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
      ${sl.hot ? `<p class="sl-means"><b>${esc(nice(sl.piece))}</b> = ${esc(sl.means || "")}</p>` : ""}
      ${sl.ask ? `${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi)}` : `<button type="button" class="opt" data-deck="reveal">Show the answer${vi("Xem đáp án")}</button>`}` : ""}
      ${!sl.hot ? vi(sl.vi) : ""}</div></div>
      <p class="sl-nav"><button type="button" class="opt" data-deck="back"${v.first ? " disabled" : ""}>Back${vi("Lùi")}</button><button type="button" class="opt" data-deck="say">Listen${vi("Nghe")}</button><button type="button" class="opt main" data-deck="next">${v.last ? "Done" : "Next"}${vi(v.last ? "Xong" : "Tiếp")}</button></p></div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Step by step" });

  /* ---------- wiring ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const sb = t.closest("[data-slides]"); if (sb) { deck.open(sb.dataset.slides, { step: sb.dataset.step, from: sb }); return; }
    const go = t.closest("[data-go]"); if (go) { show(go.dataset.go); $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth", block: "start" }); return; }
    const hear = t.closest("[data-hear]");
    if (hear) { K.store.tick("heard", hear.dataset.hear); hear.classList.add("is-punched"); $("#nav").innerHTML = renderNav(); }
    const pick = t.closest("[data-pick]");
    if (pick) { const box = pick.closest("[data-builder]"), L = K.lesson(box.dataset.builder);
      box.querySelectorAll("[data-pick]").forEach((b) => b.classList.toggle("is-on", b === pick)); $(".build-out", box).innerHTML = builderRow(L, +pick.dataset.pick); return; }
    const a = t.closest("[data-answer]"); if (a) { answered(a.closest("[data-q]"), a.dataset.answer); return; }
    const tile = t.closest("[data-tile]");
    if (tile) { const box = tile.closest("[data-q]"), built = $(".built", box); tile.disabled = true;
      const words = [...JSON.parse(built.dataset.words || "[]"), tile.dataset.word];
      built.dataset.words = JSON.stringify(words); built.textContent = words.join(" ");
      if (!box.querySelector("[data-tile]:not(:disabled)")) answered(box, words); return; }
    const undo = t.closest("[data-undo]");
    if (undo) { const box = undo.closest("[data-q]"); if (box.classList.contains("is-done")) return; const built = $(".built", box);
      built.dataset.words = "[]"; built.textContent = ""; box.querySelectorAll("[data-tile]").forEach((b) => { b.disabled = false; }); $(".feedback", box).textContent = ""; return; }
    const chk = t.closest("[data-check]"); if (chk) { const box = chk.closest("[data-q]"); answered(box, $("[data-type]", box).value); return; }
    if (t.closest("[data-reset]")) { K.store.set("seats", 0); show("review"); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) answered(e.target.closest("[data-q]"), e.target.value); });
  document.addEventListener("bus:right", (e) => {
    if (current !== "review" || !e.target.closest(".seat-q")) return;
    K.store.set("seats", K.store.get("seats", 0) + 1);
    setTimeout(() => show("review", { scroll: false }), K.still() ? 300 : 1100);
  });
  const viBtn = $("#viToggle");
  const setVi = (on) => { document.body.classList.toggle("no-vi", !on); viBtn.setAttribute("aria-pressed", String(on)); K.store.set("vi", on); };
  viBtn.addEventListener("click", () => setVi(viBtn.getAttribute("aria-pressed") !== "true"));
  setVi(K.store.get("vi", true));
  K.wireSpeech(document);
  $("#landing").innerHTML = renderLanding();
  show(VIEWS[0], { scroll: false });

  window.PeaPage = { views: () => ["landing", ...VIEWS], render, question, show, deck };
})();
