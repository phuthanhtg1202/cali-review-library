/* Club Computer: this unit's own design.
   The club has won a new computer. The child logs on, and each lesson opens as an app window on the desktop:
   the taskbar along the top holds one app per lesson (its download bar fills as the words are heard), words are
   files in a folder that download when heard, grammar runs in a console window, practice comes as a pop-up quiz,
   and the big review restores twelve corrupted files until the screen says System restored.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const TONES = ["cyan", "violet", "mint", "blue"];
  const tone = (i) => TONES[i % TONES.length];
  const TAG = { start: "mint", end: "violet", web: "cyan", mail: "blue", thing: "cyan", action: "violet", place: "mint", story: "blue", person: "violet", time: "mint", doc: "blue" };
  let current = VIEWS[0];

  /* ---------- icons (simple line drawings, one per app) ---------- */
  const svg = (d, cls = "ico") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICONS = {
    story: '<rect x="3" y="4" width="8" height="7" rx="1.5"/><rect x="13" y="4" width="8" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/>',
    verbs: '<path d="M6 3l12 9-5.5 1.2L15 19l-2.4 1-2.5-5.6L6 18z"/>',
    future: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
    repair: '<path d="M14.5 4.5a4 4 0 0 0-4.8 5.3L4 15.5 8.5 20l5.7-5.7a4 4 0 0 0 5.3-4.8l-2.6 2.6-2.8-.7-.7-2.8z"/>',
    facts: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    survey: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    report: '<path d="M6 2h9l5 5v15H6z"/><path d="M15 2v5h5M9 12h8M9 16h8"/>',
    chant: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    review: '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/>',
    bank: '<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    games: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r="1"/><circle cx="18" cy="13.8" r="1"/>',
    ear: '<path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
    file: '<path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5"/>',
    done: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    warn: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  };
  const icon = (k, cls) => svg(ICONS[k] || ICONS.file, cls);
  const appOf = (L) => L.app || "story";

  /* ---------- small pieces ---------- */
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${icon("ear")}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* a window: title bar (icon, name, path) and a body */
  const pane = (cls, land, title, titleVi, body, { path = "", ico = "file", extra = "" } = {}) => `<section class="pane ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}>
    <header class="pane-bar">${icon(ico, "ico pane-ico")}<h3>${esc(nice(title))}${vi(titleVi)}</h3>${path ? `<span class="pane-path" aria-hidden="true">${esc(path)}</span>` : ""}</header>
    <div class="pane-body">${body}</div></section>`;
  const bar = (frac, label = "") => `<span class="dl"${label ? ` role="img" aria-label="${esc(label)}"` : ' aria-hidden="true"'}><span style="width:${Math.round(Math.max(0, Math.min(1, frac)) * 100)}%"></span></span>`;

  /* ---------- landing: the log-on screen ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="logon">
        ${U.guide ? `<img class="logon-face" src="${U.guide.image}" alt="">` : ""}
        <p class="logon-course">${esc(U.meta.course)}</p>
        <h1 class="logon-title">${U.meta.titleWords.map((t) => `<span>${esc(t)}</span>`).join(" ")}</h1>
        <p class="logon-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <p class="logon-pass" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></p>
        <button class="logon-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">Đăng nhập</span></button>
      </div>`;
  }

  /* ---------- the taskbar ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const apps = LESSONS.map((L, i) => {
      const n = heardIn(L), frac = n / L.words.length;
      return `<li><button type="button" class="app t-${tone(i)}${frac >= 1 ? " is-full" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
        aria-label="App ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} files downloaded">
        <span class="app-tile">${icon(appOf(L))}<b aria-hidden="true">${esc(L.id)}</b></span>
        <span class="app-name" aria-hidden="true">${esc(nice(L.title))}</span>${bar(frac)}</button></li>`;
    }).join("");
    const extra = [["review", "Restore", "Khôi phục"], ["bank", "Files", "Kho câu hỏi"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-sys"><button type="button" class="app is-sys" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span class="app-tile">${icon(v)}</span><span class="app-name">${t} <span lang="vi">${tv}</span></span></button></li>`).join("");
    return `<ol class="taskbar" aria-label="Apps">${apps}${extra}</ol>`;
  }

  /* ---------- the files folder (words) ---------- */
  function fileCard(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key), c = TAG[w.tag] || tone(i);
    return `<li class="file f-${c}${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="file-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="file-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="file-name">${esc(nice(w.word))}</span><span class="file-vi" lang="vi">${esc(w.vi)}</span>
        <span class="file-state">${heard ? `${icon("done")}<span>Downloaded</span>` : `<span>Tap to download</span>`}${bar(heard ? 1 : 0)}</span>
      </button>
      ${w.model ? `<button type="button" class="file-line" data-say="${esc(K.plain(w.model))}">${icon("ear")}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk", n = heardIn(L);
    return pane("folder", "vocab", talk ? "Phrases folder" : "Words folder", talk ? "Thư mục mẫu câu" : "Thư mục từ vựng",
      `<p class="how">Tap a file to hear it. Each file you hear is downloaded.${vi("Chạm vào tệp để nghe. Mỗi tệp đã nghe sẽ được tải xuống.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${n}</b> of ${L.words.length} files downloaded <span lang="vi">tệp đã tải</span>${bar(n / L.words.length)}</p>
       <ul class="files" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => fileCard(w, L, i)).join("")}</ul>`, { path: `C:/club/app${L.id}/words`, ico: "bank" });
  }

  /* ---------- the console (grammar) ---------- */
  function consoleBlock(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return pane("console", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="runs">${G.steps.map((s, i) => `<li class="run">
          <div class="run-text"><p class="run-no"><span aria-hidden="true">&gt;</span> step ${i + 1}</p><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            <p class="gen">General structure <span lang="vi">Cấu trúc chung</span></p>${formula(s.formula)}
            ${s.arrows && s.arrows.length ? `<ol class="arrows">${s.arrows.map(([a, b, why], k) => `<li><span class="arr-no" aria-hidden="true">${k + 1}</span><span class="arr-from">${esc(nice(a))}</span><span class="arr-to" aria-hidden="true">→</span><span class="arr-new">${esc(nice(b))}</span><span class="arr-why" lang="vi">${esc(nice(why))}</span></li>`).join("")}</ol>` : ""}
            <p class="run-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="run-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
            <button type="button" class="run-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Run it step by step <span lang="vi">Chạy từng bước</span></button></div>
          <div class="run-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></li>`).join("")}</ol>`, { path: "console", ico: appOf(L) });
  }

  /* ---------- the sentence maker (builder) ---------- */
  const picks = {};
  function maker(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    const labels = [[B.askLabel || "Ask", B.askLabelVi || "Hỏi"], [B.answerLabel || "Answer", B.answerLabelVi || "Đáp"]];
    return pane("maker", "", "Sentence maker", "Máy ghép câu",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="maker-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="maker-out"><img src="${pic}" alt="">
         <div class="maker-lines">${[[r.q, r.qVi], [r.a, r.aVi]].map(([s, v], k) => (s ? `<p class="maker-who">${esc(labels[k][0])}${vi(labels[k][1])}</p><button type="button" class="maker-line" data-say="${esc(K.plain(K.sentence(s)))}">${blocks(s)}${vi(v)}</button>` : "")).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, { ico: "verbs", extra: ` data-maker="${esc(L.id)}"` });
  }

  /* ---------- story, website, survey, report, chant, quiz ---------- */
  function storyBlock(st) {
    return pane("comic", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="frames">${st.panels.map((p, i) => `<li class="frame"><figure><span class="frame-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="msg${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       ${st.note ? `<p class="source">${esc(st.note)}${vi(st.noteVi)}</p>` : ""}`, { path: "story.player", ico: "story" });
  }
  const factOpen = new Set();
  function website(R) {
    return pane("site", "", R.title, R.titleVi,
      `<div class="browser"><p class="url" aria-hidden="true"><span></span>funfacts / computers</p>
        <ol class="site-cards">${R.paras.map((p, i) => `<li class="site-card t-${tone(i)}"><img src="${p.image}" alt="" loading="lazy"><div><h4>${esc(nice(p.head))}${vi(p.headVi)}</h4>${listen(p.en, p.vi, "say say-para")}</div></li>`).join("")}</ol></div>
       <h4 class="sub-h">Fact finder <span lang="vi">Tìm thông tin</span></h4>
       <p class="how">Read the question, say the answer, then tap to check.${vi("Đọc câu hỏi, nói câu trả lời, rồi chạm để kiểm tra.")}</p>
       <ol class="fact-list">${R.facts.map(([q, qv, a, av], i) => {
         const open = factOpen.has(i);
         return `<li><p class="fact-q">${esc(nice(q))}${vi(qv)}</p>${open ? listen(a, av, "say fact-a") : `<button type="button" class="fact-open" data-fact="${i}">Show the answer <span lang="vi">Xem đáp án</span></button>`}</li>`;
       }).join("")}</ol>
       <p class="source">${esc(R.note)}${vi(R.noteVi)}</p>`, { path: "browser", ico: "facts" });
  }
  const cellOpen = new Set();
  function survey(N) {
    const T = N.table;
    return pane("survey", "", N.title, N.titleVi,
      `<div class="chat-card"><img src="${N.image}" alt="" loading="lazy"><ol class="chat">${N.lines.map(([who, en, v]) => `<li class="msg${who === "Libby" ? "" : " is-right"}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</li>`).join("")}</ol></div>
       <h4 class="sub-h">Fill in Libby’s table <span lang="vi">Điền bảng của Libby</span></h4>
       <p class="how">Listen to the talk. Say the answer, then tap a cell to check.${vi("Nghe đoạn hội thoại. Nói đáp án, rồi chạm vào ô để kiểm tra.")}</p>
       <div class="sheet-scroll"><table class="sheet"><thead><tr><th scope="col"><span class="sr">Activity</span></th>${T.people.map((p) => `<th scope="col">${esc(p)}</th>`).join("")}</tr></thead>
       <tbody>${T.rows.map(([act, actVi, cells], r) => `<tr><th scope="row">${esc(act)}${vi(actVi)}</th>${cells.map((c, k) => {
         const id = `${r}:${k}`, open = cellOpen.has(id);
         return `<td><button type="button" class="cell${open ? " is-open" : ""}" data-cell="${id}" data-say="${esc(c === "—" ? `${T.people[k]}: not in the talk` : `${T.people[k]}: ${c}`)}" aria-label="${esc(`${T.people[k]}, ${act}`)}">${open ? esc(c) : "?"}</button></td>`;
       }).join("")}</tr>`).join("")}</tbody></table></div>
       <p class="source">${esc(N.note)}${vi(N.noteVi)}</p>`, { path: "survey.sheet", ico: "survey" });
  }
  const headPick = {};
  function report(R) {
    const heads = R.sections.map((s) => s.heading);
    return pane("doc", "", R.title, R.titleVi,
      `<div class="paper"><img class="paper-pic" src="${R.image}" alt="" loading="lazy">
        <p class="paper-tag">Introduction <span lang="vi">Mở đầu</span></p>${listen(R.intro[0], R.intro[1], "say say-para")}
        <p class="how">Choose the question heading for each part.${vi("Chọn câu hỏi làm tiêu đề cho từng phần.")}</p>
        <ol class="doc-parts">${R.sections.map((s, i) => {
          const got = headPick[i] === s.heading, miss = headPick[i] && !got;
          const opts = heads.map((h, k) => heads[(k + i + 1) % heads.length]);
          return `<li class="doc-part"><img src="${s.image}" alt="" loading="lazy"><div>
            ${got ? `<h4 class="doc-head">${esc(nice(s.heading))}${vi(s.headingVi)}</h4>`
              : `<p class="doc-slot">Heading? <span lang="vi">Tiêu đề?</span></p><div class="doc-opts">${opts.map((h) => `<button type="button" data-head="${i}" data-pick-head="${esc(h)}"${headPick[i] === h ? ' data-state="wrong" disabled' : ""}>${esc(nice(h))}</button>`).join("")}</div>
                 <p class="feedback" aria-live="polite">${miss ? `Not that one. What does this part answer?${vi("Chưa đúng. Phần này trả lời câu hỏi nào?")}` : ""}</p>`}
            ${listen(s.en, s.vi, "say say-para")}</div></li>`;
        }).join("")}</ol></div>
       <p class="source">${esc(R.note)}${vi(R.noteVi)}</p>`, { path: "report.doc", ico: "report" });
  }
  function chant(S) {
    const bank = [...new Set(S.lines.map((l) => l.answer.toLowerCase()))], done = store.get("chant", {});
    const all = Object.keys(done).length >= S.lines.length;
    return pane("player", "", `Chant: ${S.title}`, `Bài vè: ${S.titleVi}`,
      `<p class="how">Choose the word for each line, then say the chant together.${vi("Chọn từ đúng cho mỗi dòng, rồi cùng đọc bài vè.")}</p>
       <ol class="tracks">${S.lines.map((l, i) => {
         const opts = K.shuffle([l.answer.toLowerCase(), ...K.sample(bank.filter((b) => b !== l.answer.toLowerCase()), 2)]);
         const full = l.line.replace("___", l.answer), ok = done[i];
         return `<li class="track${ok ? " is-done" : ""}" data-track="${i}"><span class="track-no" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><img src="${l.image}" alt="">
           <p class="track-text">${ok ? esc(nice(full)) : esc(nice(l.line)).replace("___", '<span class="gap">_____</span>')}</p>
           <div class="track-opts">${ok ? listen(full, "", "say say-sing") : opts.map((o) => `<button type="button" data-chant="${esc(o)}">${esc(o)}</button>`).join("")}</div></li>`;
       }).join("")}${S.last ? `<li class="track is-last"><span class="track-no" aria-hidden="true">${String(S.lines.length + 1).padStart(2, "0")}</span><p class="track-text">${esc(nice(S.last))}</p><div class="track-opts">${listen(S.last, "", "say say-sing")}</div></li>` : ""}</ol>
       ${all ? `<p class="chant-all">${listen([...S.lines.map((l) => l.line.replace("___", l.answer)), S.last || ""].join(" "), "Nghe cả bài vè", "say")}</p>` : ""}
       <p class="source">${esc(S.note)}${vi(S.noteVi)}</p>`, { path: "chant.playlist", ico: "chant" });
  }
  function quiz(Q) {
    return pane("quiz", "", Q.title, Q.titleVi,
      `<p class="how">Say your answer first, then open the file to check.${vi("Nói câu trả lời trước, rồi mở tệp để kiểm tra.")}</p>
       <ol class="quiz-list">${Q.items.map(([q, a], i) => `<li><details><summary><span class="quiz-no" aria-hidden="true">${i + 1}</span>${esc(nice(q))}</summary>${listen(a, "", "say say-quiz")}</details></li>`).join("")}</ol>`, { path: "quiz.txt", ico: "report" });
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return pane("popup", "practice", "Pop-up quiz", "Câu hỏi bật lên",
      `<p class="pop-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="pop-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="pop-card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`, { ico: "warn" });
  }
  function oops(o) {
    return pane("error", "", "Error found!", "Phát hiện lỗi!",
      `<div class="error-card">${icon("warn", "ico err-ico")}<div><p class="err-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say err-right")}<p class="err-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div></div>`, { ico: "warn" });
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="window w-${tone(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="win-bar"><span class="win-app">${icon(appOf(L))}</span>
        <div class="win-title"><h2 id="h-${esc(L.id)}"><span class="win-no">App ${esc(L.id)}</span> ${esc(nice(L.title))}${vi(L.titleVi)}</h2>
          <p class="win-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div>
        ${L.page ? `<p class="win-page">Student Book p. ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</header>
      <div class="win-body">
        ${L.story ? storyBlock(L.story) : ""}${L.reading ? website(L.reading) : ""}
        ${vocab(L)}${L.listening ? survey(L.listening) : ""}${L.report ? report(L.report) : ""}${L.chant ? chant(L.chant) : ""}${L.quiz ? quiz(L.quiz) : ""}
        ${consoleBlock(L)}${L.builder ? maker(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
        <p class="next-app"><button type="button" data-go="${next}">${next === "review" ? "Open Restore" : `Open app ${LESSONS[n + 1].id}: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Mở phần Khôi phục" : `Mở ứng dụng ${LESSONS[n + 1].id}`}</span></button></p>
      </div>
    </section>`;
  }

  /* ---------- Restore (the big review) ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const fixed = () => store.ticked("restore");
  function restoreQ() { return POOL[store.get("restoreAt", 0) % POOL.length]; }
  function restore() {
    const f = fixed(), full = f.size >= ITEMS.length;
    return `<div class="restore${full ? " is-full" : ""}" id="restore">
      <div class="restore-screen">
        <p class="restore-status" aria-live="polite">${full ? `${icon("done")} ${esc(COL.all)}${vi(COL.allVi)}` : `${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}`}</p>
        ${bar(f.size / ITEMS.length, `${f.size} of ${ITEMS.length}`)}
        <ol class="restore-files">${ITEMS.map((w, i) => {
          const on = f.has(String(i)), c = TAG[w.tag] || tone(i);
          return `<li class="rf f-${c}${on ? " is-on" : ""}"><span class="rf-pic"><img src="${w.image}" alt=""></span><span class="rf-name">${on ? esc(nice(w.word)) : `<span aria-hidden="true">file_${String(i + 1).padStart(2, "0")}.err</span><span class="sr">File ${i + 1}, not restored yet</span>`}</span></li>`;
        }).join("")}</ol></div>
      <div class="restore-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <p class="guide-say">${full ? `${esc(COL.finish)}` : `${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}`}</p></div>
      ${full ? `<div class="restore-done"><button type="button" data-restore-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="pop-card restore-q" data-flow="restore"><p class="how">${esc(COL.how)}</p>${question(restoreQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="window w-sys" data-pea="review" aria-labelledby="h-review">
      <header class="win-bar"><span class="win-app">${icon("review")}</span><div class="win-title"><h2 id="h-review">System restore${vi("Khôi phục hệ thống")}</h2><p class="win-sub">${esc(F.intro)}${vi(F.introVi)}</p></div></header>
      <div class="win-body">
        ${pane("restore-pane", "", "Restore the files", "Khôi phục các tệp", restore(), { path: "C:/club/restore", ico: "review" })}
        ${pane("recent", "", "Recent files: one line from every app", "Tệp gần đây: mỗi ứng dụng một câu", `<ol class="recent-list">${F.summary.map((s, i) => `<li class="recent-card t-${tone(i)}"><h4><span class="recent-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
          ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recent-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`, { ico: "bank" })}
        <details class="pane again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
      </div></section>`;
  }

  /* ---------- Files (the question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="window w-sys bank" data-pea="bank" aria-labelledby="h-bank">
      <header class="win-bar"><span class="win-app">${icon("bank")}</span><div class="win-title"><h2 id="h-bank">Question files${vi("Kho câu hỏi")}</h2></div>
        <label class="bank-filter">Show <span lang="vi">Hiện</span> <select id="bankFilter">${[["all", "All apps"], ...LESSONS.map((L) => [L.id, `App ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
          .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></header>
      <ol class="bank-list">${list.map((q) => `<li class="pop-card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="window w-sys games" data-pea="games" aria-labelledby="h-games"><header class="win-bar"><span class="win-app">${icon("games")}</span><div class="win-title"><h2 id="h-games">Games${vi("Trò chơi ôn tập")}</h2></div></header><div class="win-body"><div id="gamesHost"></div></div></section>`;

  function render(view) {
    if (view === "landing") return renderLanding();
    if (view === "review") return renderReview();
    if (view === "bank") return renderBank();
    if (view === "games") return renderGames();
    const L = K.lesson(String(view).replace("lesson-", ""));
    return L ? renderLesson(L) : "";
  }
  function show(view, { scroll = true } = {}) {
    K.quiet();
    current = VIEWS.includes(view) ? view : VIEWS[0];
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#1e9fb5", cool: C.accent2, good: "#2f9e5b", bad: "#c4344f", display: "Chakra Petch", read: "Mulish" } });
    /* bring the open app into view along the taskbar only: never scroll the page itself */
    const cur = $("#nav [aria-current]"), rail = $("#nav .taskbar"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the console deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = tone(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="deck d-${c}" data-dir="${v.dir || ""}">
      <header class="deck-bar">${icon(appOf(L))}<p>App ${esc(L.id || "")}: ${esc(nice(L.title || ""))} <span aria-hidden="true">· console</span></p><button type="button" class="deck-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="deck-sheet${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="deck-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="deck-text">${sl.top ? `<p class="deck-head"><span aria-hidden="true">&gt;</span> ${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">=</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad">${icon("warn")}<s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-your">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="deck-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="deck-say" data-deck="say">${icon("ear")} Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="deck-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="deck-load" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Console" });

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
    if (kind === "restore") {
      if (ok) {
        const f = fixed(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("restore", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (fixed().size >= ITEMS.length) { $("#restore").outerHTML = restore(); return; }
          const li = document.querySelectorAll(".rf")[k];
          if (li) { li.classList.add("is-on", "just-on"); li.querySelector(".rf-name").textContent = nice(ITEMS[k].word); }
          const st = $(".restore-status"), n = fixed().size;
          if (st) st.innerHTML = `${esc(K.fill(COL.board, { n, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n, total: ITEMS.length }))}`;
          const dl = $(".restore-screen .dl span"); if (dl) dl.style.width = `${Math.round((n / ITEMS.length) * 100)}%`;
        }
      }
      store.set("restoreAt", store.get("restoreAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-restore-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".file");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-on");
    const st = li.querySelector(".file-state"); if (st) st.innerHTML = `${icon("done")}<span>Downloaded</span>${bar(1)}`;
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`);
    if (got) { got.textContent = heardIn(L); const d = got.parentNode.querySelector(".dl span"); if (d) d.style.width = `${Math.round((heardIn(L) / L.words.length) * 100)}%`; }
    $("#nav").innerHTML = renderNav();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-maker]").outerHTML = maker(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".popup").outerHTML = practice(L); return; }
    if (d.restoreNext != null || d.restoreReset != null) { if (d.restoreReset != null) { store.set("restore", []); store.set("restoreAt", 0); } $("#restore").outerHTML = restore(); return; }
    if (d.fact != null) { factOpen.add(+d.fact); const R = LESSONS.find((L) => L.reading).reading; t.closest(".site").outerHTML = website(R); return; }
    if (d.cell) { cellOpen.add(d.cell); const N = LESSONS.find((L) => L.listening).listening; t.closest(".survey").outerHTML = survey(N); const b = $(`[data-cell="${d.cell}"]`); if (b) b.focus(); return; }
    if (d.pickHead != null) {
      const R = LESSONS.find((L) => L.report).report, i = +d.head; headPick[i] = d.pickHead;
      if (d.pickHead === R.sections[i].heading) autoSay(K.plain(d.pickHead));
      t.closest(".doc").outerHTML = report(R); return;
    }
    if (d.chant != null) {
      const li = t.closest("[data-track]"), i = +li.dataset.track, S = LESSONS.find((L) => L.chant).chant, l = S.lines[i];
      if (d.chant === l.answer.toLowerCase()) { const done = store.get("chant", {}); done[i] = true; store.set("chant", done); autoSay(K.plain(l.line.replace("___", l.answer))); t.closest(".player").outerHTML = chant(S); }
      else { t.dataset.state = "wrong"; t.disabled = true; }
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-type]")) answer(e.target.closest(".q")); });
  document.addEventListener("change", (e) => { if (e.target.id === "bankFilter") { store.set("bankFilter", e.target.value); $("#page").innerHTML = renderBank(); } });

  /* reading aloud on its own (after an answer) starts off; every listen button still speaks when tapped */
  const autoBtn = $("#autoToggle");
  const setAuto = (on) => { autoBtn.setAttribute("aria-pressed", String(on)); store.set("auto", on); if (!on) K.quiet(); };
  autoBtn.addEventListener("click", () => setAuto(autoBtn.getAttribute("aria-pressed") !== "true"));
  setAuto(store.get("auto", false));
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
