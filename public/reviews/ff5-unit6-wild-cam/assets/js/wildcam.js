/* Wild Cam: this unit's own design.
   A junior wildlife photographer's kit at Green Hill Wildlife Park. A strap of eight trail cameras is the lesson menu (each
   camera's lens shows its lesson, its counter counts the shots heard and its light turns green when they are all heard),
   words are prints on a contact sheet circled in grease pencil, the story runs as film rushes with timecodes, grammar is the
   photographer's shot list, the builder is the shoot planner on a camera screen, Lesson 4's camera-trap pairs show the sign and
   then what happened, and the big review develops twelve negatives in the darkroom for the Earth Day exhibition.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const TONES = ["sun", "rust", "sky", "plum"];
  const tone = (i) => TONES[i % TONES.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const RING = '<svg class="ring" viewBox="0 0 120 90" aria-hidden="true" preserveAspectRatio="none"><path d="M60 6C28 5 6 22 8 46c2 26 30 40 56 38 30-2 50-20 48-42C110 20 86 4 54 9"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  const formula = (src) => `<p class="formula">${String(src || "").replace(/\n/g, " · ").split(/\s+(→|·)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part === "·" ? '<span class="or" aria-hidden="true">/</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  const arrows = (list) => (list && list.length ? `<div class="arrows"><p class="arrows-h">General structure <span lang="vi">Cấu trúc chung</span></p><ol>${list.map(([a, b, why], i) => `<li>
      <span class="ar-no" aria-hidden="true">${i + 1}</span><span class="ar-from">${esc(nice(a))}</span><span class="ar-to" aria-hidden="true">→</span><span class="ar-into">${esc(nice(b))}</span>
      <span class="ar-why" lang="vi">${esc(why)}</span></li>`).join("")}</ol></div>` : "");
  const section = (cls, land, title, titleVi, body, extra = "") => `<section class="panel ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="panel-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;
  const frameNo = (i) => `${String(i + 1).padStart(2, "0")}A`;

  /* ---------- landing: the hero through a camera viewfinder ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="vf" aria-hidden="true"><i class="vf-c tl"></i><i class="vf-c tr"></i><i class="vf-c bl"></i><i class="vf-c br"></i>
        <span class="vf-rec">REC</span><span class="vf-bat"><b></b></span><span class="vf-stamp">CAM 06 · GREEN HILL</span><span class="vf-focus"></span></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)}</p>
        <h1 class="landing-title">${U.meta.titleWords.map((t, i) => `<span class="${i ? "is-2" : ""}">${esc(t)}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="shutter" type="button" data-go="lesson-1"><span class="shutter-dot" aria-hidden="true"></span><span>${esc(H.start)} <span lang="vi">Bật máy ảnh</span></span></button>
      </div>`;
  }

  /* ---------- the camera strap (navigation) ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function renderNav() {
    const cams = LESSONS.map((L) => {
      const n = heardIn(L), all = n >= L.words.length, here = current === `lesson-${L.id}`;
      return `<li><button type="button" class="cam${all ? " is-full" : ""}" data-go="lesson-${L.id}"${here ? ' aria-current="page"' : ""}
        aria-label="Camera ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${L.words.length} shots heard">
        <span class="cam-body"><span class="cam-led" aria-hidden="true"></span><span class="cam-lens"><img src="${L.stop || L.words[0].image}" alt=""></span>
        <span class="cam-no" aria-hidden="true">CAM ${esc(L.id)}</span><span class="cam-count" aria-hidden="true">${n}/${L.words.length}</span></span>
        <span class="cam-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
    }).join("");
    const extra = [["review", "Darkroom", "Phòng tối"], ["bank", "Camera bag", "Túi máy ảnh"], ["games", "Games", "Trò chơi"]]
      .map(([v, t, tv]) => `<li class="is-extra"><button type="button" class="tag tag-${v}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="strap-wrap"><ol class="strap" aria-label="Lessons">${cams}${extra}</ol></div>`;
  }

  /* ---------- contact sheet (words) ---------- */
  function print(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="print${heard ? " is-heard" : ""}${w.scene ? " is-scene" : ""}">
      <button type="button" class="print-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="print-pic"><img src="${w.image}" alt="" loading="lazy"></span>
        <span class="print-no" aria-hidden="true">${frameNo(i)}</span>
        <span class="print-word">${esc(nice(w.word))}</span><span class="print-vi" lang="vi">${esc(w.vi)}</span>
        ${RING}</button>
      ${w.model ? `<button type="button" class="print-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    const talk = L.grammar && L.grammar.kind === "talk";
    return section("sheet", "vocab", talk ? "Contact sheet: phrases" : "Contact sheet: words", talk ? "Tờ ảnh thử: mẫu câu" : "Tờ ảnh thử: từ vựng",
      `<p class="how">Tap a print to hear it. Every print you hear gets a grease-pencil circle.${vi("Chạm vào ảnh để nghe. Ảnh nào đã nghe sẽ được khoanh tròn.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} prints heard <span lang="vi">ảnh đã nghe</span></p>
       <div class="film"><ul class="print-grid" style="--cols:${L.cols || (L.words.length > 6 ? 4 : 3)}">${L.words.map((w, i) => print(w, L, i)).join("")}</ul></div>`);
  }

  /* ---------- the shot list (grammar) ---------- */
  function shotList(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return section("shots", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="shot-list">${G.steps.map((s, i) => `<li class="shot t-${tone(i)}">
          <p class="slate"><span class="slate-no">SHOT ${i + 1}</span><span class="slate-step">${esc(nice(s.step))}</span></p>
          <div class="shot-row"><div class="shot-body"><h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
            ${talk ? "" : '<p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>'}${formula(s.formula)}${arrows(s.arrows)}
            <p class="shot-why">${esc(nice(s.en))}${vi(s.vi)}</p>
            <div class="shot-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div></div>
            <div class="shot-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div></div>
          <button type="button" class="shot-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- the shoot planner (builder) on a camera screen ---------- */
  const picks = {};
  function planner(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const pic = r.image || (B.pickers.map((pk, i) => (pk.options[p[i]] || {}).image).find(Boolean)) || L.stop;
    return section("planner", "", "Plan the shoot", "Lên kế hoạch quay",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="plan-pick">${B.pickers.map((pk, i) => `<div class="pick-row" role="group" aria-label="${esc(pk.label)}"><p class="pick-label">${esc(pk.label)}${vi(pk.labelVi)}</p>
         <div class="pick-opts">${pk.options.map((o, j) => `<button type="button" class="pick${o.image ? " has-pic" : ""}" data-pick="${i}" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[i] === j}">${o.image ? `<img src="${o.image}" alt="">` : ""}<span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>`).join("")}</div>
       <div class="lcd"><img class="lcd-pic" src="${pic}" alt="">
         <div class="lcd-screen">${[[r.q, r.qVi, B.askLabel || "Ask"], [r.a, r.aVi, B.answerLabel || "Answer"]].filter(([s]) => s).map(([s, v, who]) => `<button type="button" class="lcd-line" data-say="${esc(K.plain(K.sentence(s)))}"><span class="lcd-who">${esc(who)}</span>${blocks(s)}${vi(v)}</button>`).join("")}</div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-planner="${esc(L.id)}"`);
  }

  /* ---------- the story as film rushes ---------- */
  function rushes(st) {
    return section("rushes", "story", st.title || "Story", st.titleVi || "Truyện",
      `<p class="how">The TV crew’s rushes from the park. Tap a line to hear it.${vi("Những đoạn phim thô đoàn truyền hình quay ở công viên. Chạm vào câu để nghe.")}</p>
       <ol class="reels">${st.panels.map((p, i) => `<li class="reel"><figure><div class="reel-frame"><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy">
         <span class="tc" aria-hidden="true">00:0${i + 1}:${String(12 + i * 7).padStart(2, "0")}</span></div><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="sub${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       <p class="source">We wrote this story for the page; the Student Book story on page 58 has the same topic. <span lang="vi">Câu chuyện do chúng mình viết cho trang ôn tập, cùng chủ đề với truyện trang 58.</span></p>`);
  }

  /* ---------- Lesson 4: the camera-trap pairs (the signature) ---------- */
  const frameState = {};
  function trapPairs(L) {
    return section("traps", "", "Camera trap: what’s going to happen?", "Bẫy máy ảnh: điều gì sắp xảy ra?",
      `<p class="how">Look at the first photo. What’s going to happen? Pick, and the camera shows the next photo.${vi("Nhìn ảnh đầu tiên. Điều gì sắp xảy ra? Chọn đáp án, máy ảnh sẽ cho xem ảnh tiếp theo.")}</p>
       <ol class="trap-list">${L.frames.map((f, i) => {
         const st = frameState[i] || {}, done = st.ok, at = `06:${String(10 + i * 3).padStart(2, "0")}`;
         return `<li class="trap${done ? " is-done" : ""}" data-trap="${i}">
           <div class="trap-pair"><figure class="trap-shot"><img src="${f.before}" alt=""><figcaption><span class="tc">${at} · 1</span></figcaption></figure>
             <figure class="trap-shot is-next${done ? "" : " is-dark"}">${done ? `<img src="${f.after}" alt="">` : '<span class="trap-wait" aria-hidden="true">?</span>'}<figcaption><span class="tc">${at} · 2</span></figcaption></figure></div>
           <div class="trap-side">${listen(f.clue, f.clueVi, "say say-clue")}
             ${done ? listen(f.line, f.lineVi, "say say-pred") : `<p class="trap-ask">It’s going to … <span lang="vi">Nó sắp …</span></p><div class="trap-opts">${f.options.map((o) => `<button type="button" data-trap-pick="${esc(o)}"${(st.miss || []).includes(o) ? ' disabled data-state="wrong"' : ""}>${esc(o)}</button>`).join("")}</div>`}</div></li>`;
       }).join("")}</ol>
       <p class="got">${Object.values(frameState).filter((s) => s.ok).length} of ${L.frames.length} photos checked <span lang="vi">ảnh đã kiểm tra</span>${Object.keys(frameState).length ? ` <button type="button" class="link-btn" data-trap-reset>Start again <span lang="vi">Làm lại</span></button>` : ""}</p>`, " data-traps");
  }

  /* ---------- Lesson 5: the reading as field notes ---------- */
  const helpPicked = new Set();
  function fieldNotes(R) {
    return section("notes", "", R.title, R.titleVi,
      `<p class="how">Read one note at a time. Find the answer, then open it to check.${vi("Đọc từng ghi chú. Tìm câu trả lời rồi mở ra để kiểm tra.")}</p>
       <ol class="note-list">${R.paras.map((p, i) => `<li class="note"><span class="note-no" aria-hidden="true">${frameNo(i)}</span><img src="${p.image}" alt="" loading="lazy">
         <div>${listen(p.en, p.vi, "say say-para")}<details><summary>${esc(nice(p.find))}${vi(p.findVi)}</summary><p class="note-key">${esc(nice(p.key))}</p></details></div></li>`).join("")}</ol>
       <h4 class="sub-h">What does the zoo do to protect the pandas? <span lang="vi">Sở thú làm gì để bảo vệ gấu trúc?</span></h4>
       <p class="how">Tap every card that the text says. A wrong card goes grey.${vi("Chạm vào những thẻ bài đọc có nói đến. Thẻ sai sẽ chuyển sang màu xám.")}</p>
       <ul class="help-list">${R.help.map(([en, v, pic, ok, proof], i) => {
         const on = helpPicked.has(i);
         return `<li class="help${on ? (ok ? " is-right" : " is-wrong") : ""}"><button type="button" data-help="${i}"${on ? " disabled" : ""}><img src="${pic}" alt=""><span>${esc(nice(en))}${vi(v)}</span></button>
           ${on && ok ? `<p class="proof">“${esc(nice(proof))}”</p>` : ""}</li>`;
       }).join("")}</ul>
       <p class="source">${esc(R.source)} <span lang="vi">${esc(R.sourceVi)}</span></p>`, " data-notes");
  }

  /* ---------- Lesson 6: the listening as fact files ---------- */
  const fileState = {};
  const HABITATS = ["rainforest", "grassland", "ocean"], FOODS = ["fruit", "meat", "jellyfish"];
  function factFiles(Li) {
    return section("files", "", Li.title, Li.titleVi,
      `<p class="how">Listen to each friend, then fill in the fact file.${vi("Nghe từng bạn nói, rồi điền vào hồ sơ.")}</p>
       <ol class="file-list">${Li.files.map((f, i) => {
         const st = fileState[i] || {};
         const row = (key, label, labelVi, opts) => `<div class="file-row"><p class="file-k">${label}${vi(labelVi)}</p>${st[key] ? `<p class="file-v">${esc(f[key])}</p>`
           : `<div class="file-opts">${opts.map((o) => `<button type="button" data-file="${i}" data-file-key="${key}" data-file-val="${esc(o)}"${(st[`${key}Miss`] || []).includes(o) ? ' disabled data-state="wrong"' : ""}>${esc(o)}</button>`).join("")}</div>`}</div>`;
         return `<li class="file"><div class="file-top"><img src="${f.image}" alt=""><div><p class="file-who">${esc(f.who)} <span>· ${esc(f.animal)}</span></p>
             ${f.lines.map(([en, v]) => listen(en, v, "say say-rec")).join("")}</div></div>
           <div class="file-card" data-filecard="${i}">${row("habitat", "Habitat", "Nơi sống", HABITATS)}${row("food", "Food", "Thức ăn", FOODS)}
             <div class="file-row"><p class="file-k">In danger because <span lang="vi">Gặp nguy hiểm vì</span></p>${st.habitat && st.food ? `<p class="file-v">${esc(nice(f.danger))}${vi(f.dangerVi)}</p>` : '<p class="file-wait">…</p>'}</div></div></li>`;
       }).join("")}</ol>
       <p class="source">${esc(Li.source)} <span lang="vi">${esc(Li.sourceVi)}</span></p>`, " data-files");
  }

  /* ---------- Lesson 7: the writing (find the topic sentence, then your own paragraph) ---------- */
  const topicFound = {}; let myAnimal = null;
  function article(Wr) {
    return section("article", "", Wr.title, Wr.titleVi,
      `<p class="how">Each paragraph has one main idea. Tap its topic sentence.${vi("Mỗi đoạn có một ý chính. Chạm vào câu chủ đề của đoạn.")}</p>
       <ol class="para-list">${Wr.paras.map((p, i) => {
         const sents = [[p.topic, p.topicVi], ...p.details];
         const order = i === 1 ? [1, 0, 2] : i === 2 ? [1, 2, 0] : [0, 1, 2];
         const found = topicFound[i] || {};
         return `<li class="para"><img src="${p.image}" alt=""><div class="para-text">${order.map((k) => { const [en, v] = sents[k]; const st = found[k];
           return `<button type="button" class="sent${st === "right" ? " is-topic" : st === "wrong" ? " is-detail" : ""}" data-para="${i}" data-sent="${k}"${st ? " disabled" : ""}><span>${esc(nice(en))}${vi(v)}</span>${st === "right" ? '<b class="sent-tag">topic sentence</b>' : st === "wrong" ? '<b class="sent-tag is-d">detail</b>' : ""}</button>`; }).join("")}</div></li>`;
       }).join("")}</ol>
       <h4 class="sub-h">Your paragraph <span lang="vi">Đoạn văn của em</span></h4>
       <p class="how">Pick an animal. Read your topic sentence and two details, then write them in your notebook.${vi("Chọn một con vật. Đọc câu chủ đề và hai chi tiết, rồi chép vào vở.")}</p>
       <div class="my-pick">${Wr.plan.map((p, i) => `<button type="button" data-my="${i}" aria-pressed="${myAnimal === i}"><img src="${p.image}" alt=""><span>${esc(p.animal)}</span></button>`).join("")}</div>
       ${myAnimal == null ? "" : (() => { const p = Wr.plan[myAnimal]; return `<div class="my-para"><p class="my-label">Topic sentence <span lang="vi">Câu chủ đề</span></p>${listen(p.topic, p.topicVi, "say say-topic")}
         <p class="my-label">Details <span lang="vi">Chi tiết</span></p>${p.details.map(([en, v]) => listen(en, v, "say say-detail")).join("")}</div>`; })()}
       <p class="source">${esc(Wr.source)} <span lang="vi">${esc(Wr.sourceVi)}</span></p>`, " data-article");
  }

  /* ---------- Lesson 8: the song card and where each animal lives ---------- */
  function songCard(S) {
    return section("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><img src="${LESSONS.find((x) => x.song).stop}" alt=""><div><p>${esc(nice(S.note))}${vi(S.noteVi)}</p>
       <p class="song-for">${S.listenFor.map((x) => `<span>${esc(x)}</span>`).join("")}</p>
       <p class="source">Student Book page ${esc(S.page)}: the song’s words and audio are in the book. <span lang="vi">Sách học sinh trang ${esc(S.page)}: lời và bài hát có trong sách.</span></p></div></div>`);
  }
  const homeState = { pick: null, done: {}, miss: [] };
  function homes(L) {
    const places = [...new Set(L.homes.map(([, p]) => p))];
    return section("homes", "", "Which place in the park?", "Con vật nào ở đâu?",
      `<p class="how">Tap an animal, then tap its place.${vi("Chạm vào một con vật, rồi chạm vào nơi nó sống.")}</p>
       <div class="home-grid"><ul class="home-animals">${L.homes.map(([a], i) => `<li><button type="button" data-home-a="${i}" aria-pressed="${homeState.pick === i}"${homeState.done[i] ? " disabled" : ""}><img src="${L.words[i].image}" alt=""><span>${esc(a)}</span>${homeState.done[i] ? `<b>${esc(L.homes[i][1])}</b>` : ""}</button></li>`).join("")}</ul>
       <ul class="home-places">${places.map((p) => `<li><button type="button" data-home-p="${esc(p)}"${homeState.miss.includes(p) ? ' data-state="wrong"' : ""}>${esc(p)}</button></li>`).join("")}</ul></div>
       <p class="got" aria-live="polite">${Object.keys(homeState.done).length} of ${L.homes.length} animals home <span lang="vi">con vật đã về đúng chỗ</span></p>`, " data-homes");
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? (K.passage ? K.passage(q.lesson) : "") || `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return section("test", "practice", "Test shots", "Chụp thử",
      `<p class="test-count">Shot ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="test-dots" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return section("retake", "", "Retake: spot the mistake", "Chụp lại: tìm lỗi sai",
      `<div class="retake-card"><p class="retake-wrong"><s>${esc(nice(o.wrong))}</s></p>${listen(o.right, o.rightVi || "", "say retake-right")}<p class="retake-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson t-${tone(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="roll"><div class="roll-in">
          <p class="roll-kicker">CAM ${esc(L.id)} · Lesson ${esc(L.id)} <span lang="vi">Bài ${esc(L.id)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="roll-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p>
          ${L.page ? `<p class="roll-meta">Student Book page ${esc(L.page)} <span lang="vi">Sách học sinh trang ${esc(L.page)}</span></p>` : ""}</div>
        <img class="roll-pic" src="${L.stop || L.words[0].image}" alt=""></header>
      ${L.story ? rushes(L.story) : ""}${L.song ? songCard(L.song) : ""}
      ${vocab(L)}${L.frames ? trapPairs(L) : ""}${L.reading ? fieldNotes(L.reading) : ""}${L.listening ? factFiles(L.listening) : ""}${L.writing ? article(L.writing) : ""}
      ${shotList(L)}${L.builder ? planner(L) : ""}${L.homes ? homes(L) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      <p class="next-cam"><button type="button" data-go="${next}">${next === "review" ? "Go to the darkroom" : `On to camera ${LESSONS[n + 1].id}`} <span lang="vi">${next === "review" ? "Vào phòng tối" : `Sang máy ảnh ${LESSONS[n + 1].id}`}</span></button></p>
    </section>`;
  }

  /* ---------- the darkroom (big review): twelve negatives develop into the photo wall ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const developed = () => store.ticked("dev");
  const devQ = () => POOL[store.get("devAt", 0) % POOL.length];
  let fresh = -1;
  function darkroom() {
    const d = developed(), full = d.size >= ITEMS.length;
    return `<div class="dark${full ? " is-open" : ""}" id="darkroom">
      <div class="line-wrap"><ol class="neg-line" aria-label="Photos on the drying line">${ITEMS.map((w, i) => {
        const on = d.has(String(i));
        return `<li class="neg${on ? " is-dev" : ""}${i === fresh ? " is-fresh" : ""}"><span class="peg" aria-hidden="true"></span><img src="${w.image}" alt="${on ? esc(w.word) : ""}">
          <span class="neg-cap">${on ? esc(nice(w.word)) : `<span class="sr">Not developed yet</span><span aria-hidden="true">${frameNo(i)}</span>`}</span></li>`;
      }).join("")}</ol></div>
      <div class="dark-desk">${U.guide ? `<img class="guide" src="${U.guide.image}" alt="${esc(U.guide.alt)}">` : ""}
        <div><p class="guide-say">${esc(nice(U.guide ? U.guide.hello : ""))}${vi(U.guide && U.guide.helloVi)}</p>
        <p class="dark-count" aria-live="polite">${esc(K.fill(COL.board, { n: d.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: d.size, total: ITEMS.length }))}</p></div></div>
      ${full ? `<div class="dark-done"><img src="${U.final.stop}" alt="The exhibition wall"><p>${esc(COL.all)}${vi(COL.allVi)}</p><button type="button" data-dev-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card dark-q" data-flow="dev"><p class="how">${esc(COL.how)}</p>${question(devQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="roll is-dark"><div class="roll-in"><p class="roll-kicker">Big review <span lang="vi">Ôn tập cả bài</span></p><h2 id="h-review">The darkroom${vi("Phòng tối rửa ảnh")}</h2><p class="roll-sub">${esc(F.intro)}${vi(F.introVi)}</p></div>
        <img class="roll-pic" src="${F.stop}" alt=""></header>
      ${section("dark-panel", "", "Develop the photos", "Rửa ảnh", darkroom())}
      ${section("recap", "", "One line from every camera", "Mỗi máy ảnh một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card t-${tone(i)}"><h4><span class="recap-no">CAM ${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="panel again"><summary>Watch the rushes again <span lang="vi">Xem lại câu chuyện</span></summary>${rushes(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the camera bag (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Camera bag${vi("Túi máy ảnh: kho câu hỏi")}</h2>
      <label>Camera <span lang="vi">Máy ảnh</span> <select id="bankFilter">${[["all", "All cameras"], ...LESSONS.map((L) => [L.id, `CAM ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Games${vi("Trò chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    fresh = -1;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#fffdf6", accent: C.accent1, accentEdge: "#c99a12", cool: C.accent4, good: C.leaf, bad: C.accent2, wood: C.film, sky: C.accent3, display: "Bai Jamjuree", read: "Lexend" } });
    const cur = $("#nav [aria-current]"), rail = $("#nav .strap-wrap"); const li = cur && cur.parentNode;
    if (li && rail && typeof li.offsetLeft === "number") rail.scrollLeft = li.offsetLeft - ((rail.clientWidth || 0) - (cur.offsetWidth || 0)) / 2;
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the camera screen deck (grammar slides) ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {};
    return `<div class="camback" data-dir="${v.dir || ""}">
      <header class="cb-top"><span class="cb-rec" aria-hidden="true"></span><p>CAM ${esc(L.id || "")} · ${esc(nice(L.title || ""))}</p><button type="button" class="cb-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="cb-screen${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="cb-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="cb-text">${sl.top ? `<p class="cb-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask"><p class="d-ask-h">Your turn <span lang="vi">Đến lượt em</span></p>${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="cb-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="cb-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="cb-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="cb-count" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Camera screen" });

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
    box.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; if (!b.hasAttribute("data-passage")) b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = box.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "dev") {
      if (ok) {
        const d = developed(), k = ITEMS.findIndex((_, i) => !d.has(String(i)));
        if (k >= 0) {
          store.tick("dev", String(k)); fresh = k; msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (developed().size >= ITEMS.length) { store.set("devAt", store.get("devAt", 0) + 1); $("#darkroom").outerHTML = darkroom(); return; }
          const neg = document.querySelectorAll(".neg")[k]; if (neg) neg.classList.add("is-dev", "is-fresh");
        }
      }
      store.set("devAt", store.get("devAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-dev-next>${ok ? "Next negative" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next shot" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".print");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-heard");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const redraw = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; t.closest("[data-planner]").outerHTML = planner(K.lesson(d.lesson)); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const box = t.closest(".q"); if (box.dataset.done) return; (t.parentNode.classList.contains("built") ? box.querySelector(".tiles") : box.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".test").outerHTML = practice(L); return; }
    if (d.devNext != null || d.devReset != null) { if (d.devReset != null) { store.set("dev", []); store.set("devAt", 0); } fresh = -1; $("#darkroom").outerHTML = darkroom(); return; }
    if (d.trapPick) {
      const i = +t.closest("[data-trap]").dataset.trap, L = LESSONS.find((x) => x.frames), F = L.frames[i], st = frameState[i] || (frameState[i] = { miss: [] });
      if (d.trapPick === F.word) { st.ok = true; autoSay(K.plain(F.line)); } else st.miss.push(d.trapPick);
      redraw("[data-traps]", trapPairs(L)); const nx = $(`[data-trap="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.trapReset != null) { Object.keys(frameState).forEach((k) => delete frameState[k]); redraw("[data-traps]", trapPairs(LESSONS.find((x) => x.frames))); return; }
    if (d.help != null) {
      helpPicked.add(+d.help); const L = LESSONS.find((x) => x.reading), H = L.reading.help[+d.help]; if (H[3]) autoSay(K.plain(H[0]));
      redraw("[data-notes]", fieldNotes(L.reading)); return;
    }
    if (d.file != null) {
      const i = +d.file, L = LESSONS.find((x) => x.listening), f = L.listening.files[i], st = fileState[i] || (fileState[i] = {}), key = d.fileKey;
      if (d.fileVal === f[key]) st[key] = true; else (st[`${key}Miss`] = st[`${key}Miss`] || []).push(d.fileVal);
      if (st.habitat && st.food) autoSay(K.plain(f.danger));
      redraw("[data-files]", factFiles(L.listening)); const nx = $(`[data-filecard="${i}"] button`); if (nx) nx.focus(); return;
    }
    if (d.para != null) {
      const i = +d.para, k = +d.sent, found = topicFound[i] || (topicFound[i] = {});
      found[k] = k === 0 ? "right" : "wrong"; const L = LESSONS.find((x) => x.writing);
      if (k === 0) autoSay(K.plain(L.writing.paras[i].topic));
      redraw("[data-article]", article(L.writing)); return;
    }
    if (d.my != null) { myAnimal = +d.my; redraw("[data-article]", article(LESSONS.find((x) => x.writing).writing)); const b = $(`[data-my="${d.my}"]`); if (b) b.focus(); return; }
    if (d.homeA != null) { homeState.pick = +d.homeA; homeState.miss = []; redraw("[data-homes]", homes(LESSONS.find((x) => x.homes))); const b = $(`[data-home-a="${d.homeA}"]`); if (b) b.focus(); return; }
    if (d.homeP != null) {
      const L = LESSONS.find((x) => x.homes); if (homeState.pick == null) return;
      const [a, p] = L.homes[homeState.pick];
      if (p === d.homeP) { homeState.done[homeState.pick] = true; autoSay(`The ${a} lives in the ${p}.`); homeState.pick = null; homeState.miss = []; } else homeState.miss.push(d.homeP);
      redraw("[data-homes]", homes(L));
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
