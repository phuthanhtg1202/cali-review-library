/* {{TITLE}}: this unit's own design.
   A bare starting point that already keeps every principle (references/principles.md) and the PeaPage contract
   (references/kit.md). Replace the markup and the look completely with this unit's concept; keep the data-pea
   landmarks, the bilingual text and window.PeaPage. Content comes from window.PEA_UNIT through window.PeaKit. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice } = K;
  const $ = (s) => document.querySelector(s);
  const vi = (t) => (t ? ` <span lang="vi">${esc(t)}</span>` : "");
  const VIEWS = [...K.lessons.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  let current = VIEWS[0];

  const blocks = (src) => K.blocks(src, (b, text) => (b.mark ? `<span class="mark">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`));

  function renderLanding() {
    const H = U.hero || {};
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt || "")}">
      <div class="landing-text"><h1>${esc(U.meta.title)}</h1><p>${esc(nice(H.line || ""))}${vi(H.lineVi)}</p>
      <button class="go" type="button" data-go="${VIEWS[0]}">${esc(H.start || "Start")}</button></div>`;
  }
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")
      : p.tiles ? `<p class="tiles">${p.tiles.map((t) => `<button type="button" data-tile="${esc(t)}">${esc(nice(t))}</button>`).join("")}</p>`
      : `<input type="text" aria-label="Your answer" data-type>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img src="${q.image}" alt="">` : ""}<p>${esc(nice(q.prompt))}</p>${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<div class="answers">${body}</div><p class="feedback" aria-live="polite"></p></div>`;
  }
  /* the arrows under the general structure: numbered, this → that, why in Vietnamese. Draw them your unit's way. */
  const arrows = (rows) => (rows && rows.length ? `<ol class="arrows">${rows.map(([a, b, why], k) => `<li><span class="a-n">${k + 1}</span> <span class="a-from">${esc(nice(a))}</span> <span aria-label="becomes">→</span> <b>${esc(nice(b))}</b> <span lang="vi">${esc(why || "")}</span></li>`).join("")}</ol>` : "");
  function renderLesson(L) {
    const steps = Array.isArray(L.grammar) ? L.grammar : L.grammar?.steps || [];
    return `<section data-pea="lesson" aria-labelledby="h-${L.id}"><h2 id="h-${L.id}">${esc(nice(L.title))}${vi(L.titleVi)}</h2>
      <section data-pea="vocab"><h3>Words${vi("Từ vựng")}</h3><ul class="words">${L.words.map((w) => `<li><button type="button" data-say="${esc(w.say || w.word)}"><img src="${w.image}" alt=""><b>${esc(nice(w.word))}</b>${vi(w.vi)}</button></li>`).join("")}</ul></section>
      <section data-pea="grammar"><h3>${L.grammar?.kind === "talk" ? "Useful language" : "Grammar"}${vi(L.grammar?.kind === "talk" ? "Mẫu câu" : "Ngữ pháp")}</h3>
        <ol class="steps">${steps.map((s, i) => `<li><img src="${(s.images || [s.image])[0]}" alt=""><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4><p class="gen">General structure${vi("Cấu trúc chung")}</p><p class="formula">${esc(nice(s.formula || ""))}</p>${arrows(s.arrows)}<p>${esc(nice(s.en || ""))}${vi(s.vi)}</p>
          ${(s.examples || []).map(([en, v]) => `<p><button type="button" data-say="${esc(en)}">${esc(nice(en))}</button>${vi(v)}</p>`).join("")}
          ${K.slides.of(L.id).length ? `<button type="button" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step${vi("Xem từng bước")}</button>` : ""}</li>`).join("")}</ol>
        ${L.builder ? `<p class="model">${blocks(L.builder.rows[0].q)} ${L.builder.rows[0].a ? blocks(L.builder.rows[0].a) : ""}</p>` : ""}</section>
      ${L.story ? `<section data-pea="story"><h3>${esc(nice(L.story.title || "Story"))}</h3>${L.story.panels.map((p) => `<figure><img src="${p.image}" alt="${esc(p.alt || "")}"><figcaption>${p.lines.map(([who, en, v]) => `<p><b>${esc(who)}:</b> <button type="button" data-say="${esc(en)}">${esc(nice(en))}</button>${vi(v)}</p>`).join("")}</figcaption></figure>`).join("")}</section>` : ""}
      <section data-pea="practice"><h3>Your turn${vi("Đến lượt em")}</h3>${K.questions({ lesson: L.id, modes: ["mc", "tf"], count: 3 }).map(question).join("")}</section></section>`;
  }
  function renderReview() {
    const items = (U.collect?.items || K.words().filter((w) => w.image)).slice(0, 10);
    return `<section data-pea="review"><h2>Big review${vi("Ôn tập")}</h2><ul class="words">${items.map((w) => `<li><img src="${w.image}" alt=""><b>${esc(nice(w.word))}</b>${vi(w.vi)}</li>`).join("")}</ul></section>`;
  }
  const renderBank = () => `<section data-pea="bank"><h2>Question bank${vi("Ngân hàng câu hỏi")}</h2>${K.questions().map(question).join("")}</section>`;
  const renderGames = () => `<section data-pea="games"><h2>Review games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;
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
    $("#nav").innerHTML = VIEWS.map((v) => `<button type="button" data-go="${v}"${v === current ? ' aria-current="page"' : ""}>${esc(v === "review" ? "Review" : v === "bank" ? "Questions" : v === "games" ? "Games" : nice(K.lesson(v.slice(7)).title))}</button>`).join("");
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: U.theme?.colors?.deep, accent: U.theme?.colors?.accent1 } });
    if (scroll) $("#page").focus({ preventScroll: true });
  }

  /* grammar slides: the kit runs them, this draws them. Replace this bare frame with the unit's own idea
     (references/concepts.md has ideas; Zoo and Dino draw theirs very differently). */
  const line = (src, sl = {}) => `<p class="sl-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? esc(b.mark)
    : `<span class="blk b-${b.parts[0].role}${b.old ? " old" : ""}${b.hot ? " hot" : ""}">${b.parts.map((p) => esc(nice(p.text))).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []);
    return `<div class="sl"><button type="button" data-deck="close" aria-label="Close">×</button>
      ${pics.map((p) => `<img src="${p}" alt="">`).join("")}
      ${sl.top ? `<p>${esc(nice(sl.top))}</p>` : ""}
      ${sl.pair ? `<p class="sl-line">${esc(nice(sl.pair[0]))} = ${esc(nice(sl.pair[1]))}</p>` : ""}
      ${sl.bad ? `<p><s>${esc(nice(sl.bad))}</s></p>` : ""}
      ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
      ${sl.hot ? `<p><b>${esc(nice(sl.piece))}</b> = ${vi(sl.means)}</p>` : ""}
      ${sl.ask ? `${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi)}` : `<button type="button" data-deck="reveal">Show the answer${vi("Xem đáp án")}</button>`}` : ""}
      ${!sl.hot ? vi(sl.vi) : ""}
      <p class="sl-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back</button><button type="button" data-deck="say">Listen</button><span>${v.at + 1} / ${v.total}</span><button type="button" data-deck="next">${v.last ? "Done" : "Next"}</button></p></div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide });

  document.addEventListener("click", (e) => {
    const sb = e.target.closest("[data-slides]");
    if (sb) { deck.open(sb.dataset.slides, { step: sb.dataset.step, from: sb }); return; }
    const go = e.target.closest("[data-go]");
    if (go) { show(go.dataset.go); $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); return; }
    const a = e.target.closest("[data-answer]");
    if (a) {
      const box = a.closest("[data-q]"), q = K.questions().find((x) => x.id === box.dataset.q), ok = K.judge(q, a.dataset.answer);
      box.querySelector(".feedback").textContent = ok ? "Yes! Well done." : (q.hint || "Try again.");
      if (ok) K.say(K.spoken(q));
    }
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
