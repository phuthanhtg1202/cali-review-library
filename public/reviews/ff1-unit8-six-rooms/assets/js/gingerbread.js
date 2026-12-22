/* Six Rooms: this unit's own design (Family and Friends 1 Unit 8 "Where's Grandma?").
   The page is a tiny gingerbread house on the kitchen table. The menu is the house front: three iced windows upstairs and
   three downstairs, one per lesson, each window frame dotted with sugar beads that turn pink as its words are heard, and a
   candy gate, a cookie jar and a play yard below. Words are round iced cookies that get a gumdrop once heard; grammar is
   piped onto biscuit tiles; story panels sit in arched windows. The signature is hide and seek in the house (someone hides,
   the child taps a room: Is she in the …? No, she isn't. … Yes, she is!). The big review lays twelve candy stepping stones
   across the yard, one per right answer, until Grandma is found.
   Content comes from window.PEA_UNIT through window.PeaKit; window.PeaPage keeps the contract the checks use. */
(() => {
  const K = window.PeaKit, U = K.data, { esc, nice, store } = K;
  const $ = (s, r = document) => r.querySelector(s);
  const vi = (t, tag = "span") => (t ? ` <${tag} lang="vi">${esc(nice(t))}</${tag}>` : "");
  const pic = (name) => (String(name).includes("/") ? name : `assets/img/${name}.webp`);
  const base = (src) => String(src || "").replace(/^.*\/|\.webp$/g, "");
  const LESSONS = K.lessons, VIEWS = [...LESSONS.map((L) => `lesson-${L.id}`), "review", "bank", "games"];
  const C = U.theme.colors;
  const FLAVOURS = ["pink", "mint", "lemon", "berry", "blue", "ginger"];
  const flavour = (i) => FLAVOURS[i % FLAVOURS.length];
  let current = VIEWS[0];

  /* ---------- small pieces ---------- */
  const EAR = '<svg class="ear" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v6h4l5 4V5L9 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>';
  const DROP = '<svg class="gumdrop" viewBox="0 0 40 34" aria-hidden="true"><path d="M4 30C4 14 11 4 20 4s16 10 16 26z"/><path class="gd-shine" d="M12 18c1-5 4-8 7-9"/></svg>';
  const listen = (en, viText = "", cls = "say") => `<button type="button" class="${cls}" data-say="${esc(K.plain(en))}">${EAR}<span>${esc(nice(en))}${vi(viText)}</span></button>`;
  const blocks = (src) => `<span class="blocks">${K.blocks(src, (b, text) => (b.mark ? `<span class="mk">${esc(nice(text))}</span>`
    : `<span class="blk">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`))}</span>`;
  /* the general structure: candy pieces joined by +, a question → answer arrow between the halves */
  const formula1 = (src) => `<p class="formula">${String(src || "").split(/\s+(→)\s+/).map((part) => (part === "→" ? '<span class="then" aria-hidden="true">→</span>'
    : part.split(/\s+\+\s+/).map((c) => `<span class="fchip">${esc(nice(c.trim()))}</span>`).join('<span class="plus" aria-hidden="true">+</span>'))).join("")}</p>`;
  /* the numbered arrows: from → to, the reason in Vietnamese; a fix is drawn ✗ then ✓ */
  const arrows = (list, fix = []) => (list && list.length ? `<ol class="arrows">${list.map(([from, to, why], n) => {
    const bad = fix.includes(n);
    return `<li class="arrow${bad ? " is-fix" : ""}"><span class="a-no" aria-hidden="true">${n + 1}</span><p class="arrow-row">${bad ? `<span class="a-from"><span class="a-mark" aria-hidden="true">✗</span><s>${esc(nice(from))}</s></span>` : `<span class="a-from">${esc(nice(from))}</span>`}
      <span class="a-to-mark" aria-label="becomes">→</span><span class="a-to">${bad ? '<span class="a-mark" aria-hidden="true">✓</span>' : ""}${esc(nice(to))}</span></p>
      <p class="arrow-why" lang="vi">${esc(nice(why))}</p></li>`;
  }).join("")}</ol>` : "");
  /* a biscuit tile: every block of a lesson is baked on one */
  const tile = (cls, land, title, titleVi, body, extra = "") => `<section class="tile ${cls}"${land ? ` data-pea="${land}"` : ""}${extra}><h3 class="tile-h"><span>${esc(nice(title))}</span>${vi(titleVi)}</h3>${body}</section>`;

  /* ---------- landing ---------- */
  function renderLanding() {
    const H = U.hero;
    return `<img class="landing-pic" src="${H.image}" alt="${esc(H.alt)}" style="object-position:${H.focus || "50% 50%"}">
      <div class="landing-shade" aria-hidden="true"></div>
      <div class="landing-text">
        <p class="landing-course">${esc(U.meta.course)} <span lang="vi">Cali Book 1, Bài 8</span></p>
        <h1 class="landing-title">${U.meta.titleWords.map((t) => `<span>${esc(nice(t))}</span>`).join(" ")}</h1>
        <p class="landing-line">${esc(nice(H.line))}${vi(H.lineVi)}</p>
        <button class="landing-go" type="button" data-go="lesson-1">${esc(H.start)} <span lang="vi">${esc(H.startVi || "")}</span></button>
      </div>`;
  }

  /* ---------- the house front: three windows upstairs, three downstairs, then the gate, the jar and the yard ---------- */
  function heardIn(L) { const h = store.ticked("heard"); return L.words.filter((w) => h.has(`${L.id}:${w.word}`)).length; }
  function windowBtn(L, i) {
    const n = heardIn(L), all = L.words.length;
    return `<li><button type="button" class="win f-${flavour(i)}${n >= all ? " is-done" : ""}" data-go="lesson-${L.id}"${current === `lesson-${L.id}` ? ' aria-current="page"' : ""}
      aria-label="Room ${esc(L.id)}: ${esc(nice(L.title))}, ${n} of ${all} words heard">
      <span class="win-glass"><img src="${L.stop}" alt=""></span>
      <span class="win-beads" aria-hidden="true">${L.words.map((_, k) => `<i class="${k < n ? "is-on" : ""}"></i>`).join("")}</span>
      <span class="win-no" aria-hidden="true">${esc(L.id)}</span><span class="win-name" aria-hidden="true">${esc(nice(L.title))}</span></button></li>`;
  }
  function renderNav() {
    const up = LESSONS.slice(3), down = LESSONS.slice(0, 3);
    const extra = [["review", "Candy path", "Con đường kẹo", "gate"], ["bank", "Cookie jar", "Hũ bánh quy", "jar"], ["games", "Play yard", "Sân chơi", "yard"]]
      .map(([v, t, tv, k]) => `<li><button type="button" class="yard-btn is-${k}" data-go="${v}"${current === v ? ' aria-current="page"' : ""}><span>${t}</span><span lang="vi">${tv}</span></button></li>`).join("");
    return `<div class="house-front">
        <div class="roof" aria-hidden="true"><span class="chimney"></span></div>
        <div class="walls">
          <p class="floor-label">Upstairs <span lang="vi">Tầng trên</span></p>
          <ol class="floor" aria-label="Upstairs rooms" start="4">${up.map((L, i) => windowBtn(L, i + 3)).join("")}</ol>
          <p class="floor-label">Downstairs <span lang="vi">Tầng dưới</span></p>
          <ol class="floor" aria-label="Downstairs rooms">${down.map((L, i) => windowBtn(L, i)).join("")}</ol>
        </div>
      </div><ol class="yard-row" aria-label="More">${extra}</ol>`;
  }

  /* ---------- words: round iced cookies, a gumdrop once heard ---------- */
  function cookie(w, L, i) {
    const key = `${L.id}:${w.word}`, heard = store.ticked("heard").has(key);
    return `<li class="cookie f-${flavour(i)}${heard ? " is-heard" : ""}">
      <button type="button" class="cookie-in" data-word="${esc(key)}" data-say="${esc(K.plain(w.say || w.word))}" aria-label="${esc(nice(w.word))}: tap to hear it">
        <span class="cookie-pic"><img src="${w.image}" alt="" loading="lazy"></span>${DROP}
        <span class="cookie-word">${esc(nice(w.word))}</span><span class="cookie-vi" lang="vi">${esc(w.vi)}</span>
      </button>
      ${w.model ? `<button type="button" class="cookie-line" data-say="${esc(K.plain(w.model))}">${EAR}<span>${esc(nice(w.model))}${vi(w.modelVi)}</span></button>` : ""}
    </li>`;
  }
  function vocab(L) {
    return tile("words", "vocab", "The cookie tray", "Khay bánh quy từ mới",
      `<p class="how">Tap a cookie to hear the word. A heard word gets a gumdrop.${vi("Chạm vào bánh quy để nghe từ. Từ đã nghe sẽ có một viên kẹo dẻo.")}</p>
       <p class="got" aria-live="polite"><b data-got="${esc(L.id)}">${heardIn(L)}</b> of ${L.words.length} words heard <span lang="vi">từ đã nghe</span></p>
       <ul class="cookies" style="--cols:${L.cols || 3}">${L.words.map((w, i) => cookie(w, L, i)).join("")}</ul>`);
  }

  /* ---------- grammar: piped onto biscuit tiles ---------- */
  function piped(L) {
    const G = L.grammar, talk = G.kind === "talk";
    return tile("piped", "grammar", G.title || (talk ? "Useful language" : "Grammar"), G.titleVi || (talk ? "Mẫu câu" : "Ngữ pháp"),
      `<ol class="pipe-row">${G.steps.map((s, i) => `<li class="pipe">
          <p class="pipe-step"><span class="pipe-no" aria-hidden="true">${i + 1}</span>${esc(nice(String(s.step || "").split(" · ").slice(1, 2).join("")))}</p>
          <div class="pipe-pics n-${(s.images || [s.image]).length}">${(s.images || [s.image]).map((p) => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>
          <h4>${esc(nice(s.title))}${vi(s.titleVi)}</h4>
          <p class="gs-label">General structure <span lang="vi">Cấu trúc chung</span></p>${String(s.formula || "").split("\n").map(formula1).join("")}${arrows(s.arrows, s.fix)}
          <p class="pipe-why">${esc(nice(s.en))}${vi(s.vi)}</p>
          <div class="pipe-ex">${(s.examples || []).map(([en, v]) => listen(en, v)).join("")}</div>
          <button type="button" class="pipe-go" data-slides="${esc(L.id)}" data-step="${i + 1}">Step by step <span lang="vi">Xem từng bước</span></button></li>`).join("")}</ol>`);
  }

  /* ---------- story: panels in arched windows ---------- */
  function storyBlock(st) {
    return tile("story", "story", st.title || "Story", st.titleVi || "Truyện",
      `<ol class="story-row">${st.panels.map((p, i) => `<li class="arch"><figure><span class="arch-no" aria-hidden="true">${i + 1}</span><img src="${p.image}" alt="${esc(p.alt || "")}" loading="lazy"><figcaption>
        ${p.lines.map(([who, en, v]) => `<p class="bubble${(st.right || []).includes(who) ? " is-right" : ""}"><b>${esc(who)}</b>${listen(en, v, "say say-line")}</p>`).join("")}</figcaption></figure></li>`).join("")}</ol>
       ${st.source ? `<p class="source">${esc(st.source)}</p>` : ""}`);
  }

  /* ---------- who's where? (builder, Lesson 2): pick a person and a room ---------- */
  const picks = {};
  function whosWhere(L) {
    const B = L.builder, p = picks[L.id] || (picks[L.id] = B.pickers.map(() => 0)), r = K.row(B, p) || B.rows[0];
    const who = B.pickers[0].options[p[0]];
    return tile("maker", "", "Who’s where?", "Ai ở đâu?",
      `<p class="how">${esc(B.how)}${vi(B.howVi)}</p>
       <div class="mk-pick" role="group" aria-label="${esc(B.pickers[0].label)}"><p class="pick-label">${esc(B.pickers[0].label)}${vi(B.pickers[0].labelVi)}</p>
         <div class="pick-people">${B.pickers[0].options.map((o, j) => `<button type="button" class="pick-person" data-pick="0" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[0] === j}"><img src="${o.image}" alt=""><span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>
       <div class="mk-pick" role="group" aria-label="${esc(B.pickers[1].label)}"><p class="pick-label">${esc(B.pickers[1].label)}${vi(B.pickers[1].labelVi)}</p>
         <div class="pick-rooms">${B.pickers[1].options.map((o, j) => `<button type="button" class="pick-room" data-pick="1" data-opt="${j}" data-lesson="${esc(L.id)}" aria-pressed="${p[1] === j}"><img src="${o.image}" alt=""><span>${esc(nice(o.label))}</span></button>`).join("")}</div></div>
       <div class="mk-stage">
         <div class="mk-room"><img src="${r.image}" alt=""><span class="mk-who"><img src="${who.image}" alt=""></span></div>
         <div class="mk-lines">
           <button type="button" class="mk-line" data-say="${esc(K.plain(K.sentence(r.q)))}"><span class="line-lab">${esc(B.askLabel)}${vi(B.askLabelVi)}</span>${blocks(r.q)}${vi(r.qVi, "small")}</button>
           <button type="button" class="mk-line is-a" data-say="${esc(K.plain(K.sentence(r.a)))}"><span class="line-lab">${esc(B.answerLabel)}${vi(B.answerLabelVi)}</span>${blocks(r.a)}${vi(r.aVi, "small")}</button>
         </div></div>
       <p class="legend">${B.legend.map(([k, t]) => `<span class="blk"><span class="r-${k}">${esc(nice(t))}</span></span>`).join("")}</p>`, ` data-maker="${esc(L.id)}"`);
  }

  /* ---------- the signature: hide and seek in the gingerbread house (Lesson 2) ---------- */
  const ROOMS = LESSONS[0].words.map((w) => ({ word: w.word, vi: w.vi, image: w.image, key: base(w.image) }));
  const AREA = { kitchen: "kit", "living-room": "liv", "dining-room": "din", bedroom: "bed", bathroom: "bath", yard: "yard" };
  const seekState = store.get("seek", { round: 0, tried: [] });
  const pron = (p) => ({ she: ["Is", "she", "is", "isn’t", "She’s"], he: ["Is", "he", "is", "isn’t", "He’s"], they: ["Are", "they", "are", "aren’t", "They’re"] }[p]);
  const whoPic = (name) => ({ Grandma: "she", Grandpa: "he", Dad: "dad", "Tim and Billy": "they" }[name] || "where");
  const whereQ = (name) => (name === "Tim and Billy" ? "Where are Tim and Billy?" : `Where’s ${name}?`);
  const NAME_VI = { Grandma: "Bà", Grandpa: "Ông", Dad: "Bố", "Tim and Billy": "Các bạn ấy" };
  function seek(S) {
    const k = seekState.round % S.rounds.length, [name, p, room] = S.rounds[k], [Q, pr, yes, no, fnd] = pron(p);
    const tried = seekState.tried, done = tried.includes(room), hidden = ROOMS.find((r) => r.key === room);
    const last = tried[tried.length - 1], lastRoom = ROOMS.find((r) => r.key === last);
    const say = !last ? whereQ(name) : done ? `Yes, ${pr} ${yes}! ${fnd} in the ${hidden.word}.` : `${Q} ${pr} in the ${lastRoom.word}? No, ${pr} ${no}.`;
    const sayVi = !last ? `${NAME_VI[name]} đâu rồi?` : done ? `Đúng rồi! ${NAME_VI[name]} ở ${hidden.vi}.` : `${NAME_VI[name]} không ở ${lastRoom.vi}. Hỏi phòng khác nhé!`;
    return tile("seek", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <div class="seek-head"><img class="seek-who" src="${pic(whoPic(name))}" alt=""><div><p class="seek-q">${esc(nice(whereQ(name)))}</p>
         <p class="seek-say" aria-live="polite">${esc(nice(say))}${vi(sayVi, "small")}</p></div></div>
       <div class="seek-house${done ? " is-found" : ""}"><span class="seek-roof" aria-hidden="true"></span>
         ${ROOMS.map((r) => { const t = tried.includes(r.key), hit = t && r.key === room;
           return `<button type="button" class="seek-room a-${AREA[r.key] || "kit"}${t ? (hit ? " is-hit" : " is-miss") : ""}" data-seek="${esc(r.key)}"${done || t ? " disabled" : ""}
             aria-label="${esc(nice(`${Q} ${pr} in the ${r.word}?`))}"><img src="${r.image}" alt=""><span class="seek-name">${esc(nice(r.word))}</span>
             ${hit ? `<span class="seek-found"><img src="${pic(whoPic(name))}" alt=""></span>` : ""}
             ${t && !hit ? `<span class="seek-no">No, ${esc(pr)} ${esc(nice(no))}.</span>` : ""}</button>`; }).join("")}
       </div>
       <p class="seek-foot">${done ? `<b>${esc(nice(`Yes, ${pr} ${yes}! ${fnd} in the ${hidden.word}.`))}</b> <button type="button" class="link-btn" data-seek-next>Next round <span lang="vi">Ván tiếp</span></button>`
         : `${esc(nice(`${Q} ${pr} in the …?`))} <span lang="vi">Chạm vào một phòng để hỏi.</span>`}</p>`, " data-seek-board");
  }

  /* ---------- the song card (Lesson 3): the book's song by its title and words ---------- */
  const songHeard = new Set(store.get("song", []));
  function song(S) {
    return tile("song", "", `Song: ${S.title}`, `Bài hát: ${S.titleVi}`,
      `<div class="song-card"><img src="${S.image}" alt="" loading="lazy"><div>
        <p class="song-page">Student Book page ${esc(S.page)} <span lang="vi">Sách học sinh trang ${esc(S.page)}</span></p>
        <p class="how">${esc(S.note)}${vi(S.noteVi)}</p>
        <div class="song-words" role="group" aria-label="Words in the song">${S.listenFor.map((w) => `<button type="button" class="song-word${songHeard.has(w) ? " is-on" : ""}" data-song-word="${esc(w)}" aria-pressed="${songHeard.has(w)}">${esc(nice(w))}</button>`).join("")}</div>
        <p class="got">${songHeard.size} of ${S.listenFor.length} heard <span lang="vi">từ đã nghe thấy</span>${songHeard.size ? ` <button type="button" class="link-btn" data-song-reset>Again <span lang="vi">Làm lại</span></button>` : ""}</p></div></div>`, " data-song-board");
  }
  /* a chant: its lines to hear; in Lesson 4 the words with sh are tapped */
  const found = new Set(store.get("found", []));
  function chant(T, L) {
    const sound = L.id === "4" ? "sh" : "";
    const hit = (word) => sound && new RegExp(sound, "i").test(word);
    const total = sound ? T.lines.reduce((n, [l]) => n + l.split(" ").filter(hit).length, 0) : 0;
    return tile("chant", "", `Chant: ${T.title}`, `Bài vè: ${T.titleVi}`,
      `<div class="chant-in"><img src="${T.image}" alt="" loading="lazy"><div>
        ${listen(T.lines.map(([l]) => l).join(" "), "Nghe cả bài vè", "say say-verse")}
        ${T.find ? `<p class="how">${esc(T.find)}${vi(T.findVi)}</p>` : ""}
        <ol class="chant-lines">${T.lines.map(([en, v], li) => `<li>${sound ? en.split(" ").map((word, wi) => {
          const bare = word.replace(/[^A-Za-z’]/g, ""), id = `${L.id}:${li}:${wi}`;
          return hit(bare) ? `<button type="button" class="snd-word${found.has(id) ? " is-found" : ""}" data-snd="${id}" data-say="${esc(bare.replace(/’.*$/, ""))}">${esc(word).replace(/(sh)/i, '<span class="snd">$1</span>')}</button>` : `<span>${esc(word)}</span>`;
        }).join(" ") : listen(en, "", "say say-chant")}${vi(v, "small")}</li>`).join("")}</ol>
        ${sound ? `<p class="got" aria-live="polite">${[...found].filter((x) => x.startsWith(`${L.id}:`)).length} of ${total} ${sound} words found <span lang="vi">từ có ${sound} đã tìm</span></p>` : ""}
        ${T.note ? `<p class="source">${esc(T.note)}${vi(T.noteVi)}</p>` : ""}</div></div>`, ` data-chant="${esc(L.id)}"`);
  }

  /* ---------- two candy jars to sort into (Lesson 4: where is sh?) ---------- */
  const sortAt = {}, sortDone = store.get("sorted", {});
  function sorter(S, L) {
    const id = L.id, done = sortDone[id] || {}, at = sortAt[id];
    const all = S.items.every((_, i) => done[i] != null);
    return tile("sorter", "", S.title, S.titleVi,
      `<p class="how">${esc(S.how)}${vi(S.howVi)}</p>
       <ul class="sort-items">${S.items.map(([word, im], i) => (done[i] != null ? "" : `<li><button type="button" class="sort-item${at === i ? " is-on" : ""}" data-sort-item="${i}" data-sorter="${esc(id)}" aria-pressed="${at === i}"><img src="${pic(im)}" alt=""><b>${esc(nice(word))}</b></button></li>`)).join("")}</ul>
       <div class="jars">${S.bins.map(([b, bv], k) => `<button type="button" class="jar" data-sort-bin="${k}" data-sorter="${esc(id)}"${at == null ? " disabled" : ""}><span class="jar-lid" aria-hidden="true"></span><span class="jar-name">${esc(nice(b))}${vi(bv)}</span>
         <span class="jar-in">${S.items.map(([word, im], i) => (done[i] === k ? `<span class="jar-word"><img src="${pic(im)}" alt="">${esc(nice(word)).replace(/(sh)/i, '<b class="snd">$1</b>')}</span>` : "")).join("")}</span></button>`).join("")}</div>
       <p class="feedback" aria-live="polite">${all ? `All sorted!${vi("Xếp xong rồi!")} <button type="button" class="link-btn" data-sort-reset="${esc(id)}">Again <span lang="vi">Làm lại</span></button>` : ""}</p>`, ` data-sort-board="${esc(id)}"`);
  }

  /* ---------- Andy's webpage (Lesson 5): a biscuit tablet with five parts, then is it on the page? ---------- */
  function webpage(R) {
    return tile("webpage", "", R.title, R.titleVi,
      `<div class="tablet"><div class="tablet-bar" aria-hidden="true"><i></i><i></i><i></i><span class="tablet-url"></span></div>
        <ol class="web-parts">${R.parts.map((p, i) => `<li class="web-part${i === 0 ? " is-head" : ""}"><img src="${p.image}" alt="" loading="lazy"><div>
          <h4>${esc(nice(p.head))}</h4>${listen(p.en, p.vi, "say say-para")}</div></li>`).join("")}</ol></div>
       <p class="source">${esc(R.source)}</p>`);
  }
  const webChecks = store.get("webChecks", {});
  function webCheck(R) {
    return tile("webcheck", "", "Is it on the webpage?", "Trang web có nói vậy không?",
      `<p class="how">Read again. Tap Yes or No, then see the words that show it.${vi("Đọc lại. Chọn Yes hoặc No, rồi xem câu chứng minh.")}</p>
       <ol class="wc-list">${R.checks.map((c, i) => { const got = webChecks[i], right = got != null && got === c.answer;
         return `<li class="wc${right ? " is-right" : got != null ? " is-wrong" : ""}"><p class="wc-line">${esc(nice(c.line))}${vi(c.vi)}</p>
           <div class="wc-btns">${[true, false].map((v) => `<button type="button" data-wc="${i}" data-v="${v}" aria-pressed="${got === v}"${right ? " disabled" : ""}>${v ? "Yes" : "No"}</button>`).join("")}</div>
           ${right ? `<p class="wc-proof">Andy says: <mark>${esc(nice(c.proof))}</mark></p>` : got != null ? `<p class="wc-proof">Read again.${vi("Đọc lại nhé.")}</p>` : ""}</li>`; }).join("")}</ol>`, " data-wc-board");
  }

  /* ---------- Lesson 6: listen (upstairs or downstairs?), the vowels, write about my home ---------- */
  const heardRoom = store.get("rooms", {});
  function listenUp(F, L) {
    return tile("listen", "", F.title, F.titleVi,
      `${F.image ? `<img class="listen-scene" src="${F.image}" alt="" loading="lazy">` : ""}<p class="how">${esc(F.how)}${vi(F.howVi)}</p>
       <ol class="floor-items">${F.items.map(([word, im, where, line, lineVi], i) => {
         const id = `${L.id}:${i}`, got = heardRoom[id], right = got === where;
         return `<li class="fi${right ? " is-right" : got ? " is-wrong" : ""}"><button type="button" class="fi-hear" data-say="${esc(K.plain(line))}" aria-label="Room ${i + 1}: listen"><img src="${pic(im)}" alt=""><span>${EAR}${i + 1}</span></button>
           <div class="fi-choose" role="group" aria-label="Upstairs or downstairs?">${["upstairs", "downstairs"].map((v) => `<button type="button" data-room="${esc(id)}" data-where="${v}" aria-pressed="${got === v}"${right ? " disabled" : ""}>${v === "upstairs" ? "↑ upstairs" : "↓ downstairs"}</button>`).join("")}</div>
           ${right ? `<p class="fi-say">${esc(nice(`The ${word} is ${where}.`))}${vi(lineVi, "small")}</p>` : got ? `<p class="fi-say">Listen again.${vi("Nghe lại nhé.")}</p>` : ""}</li>`;
       }).join("")}</ol>${F.note ? `<p class="source">${esc(F.note)}${vi(F.noteVi)}</p>` : ""}`, " data-listen-board");
  }
  const vowelHit = store.get("vowels", {});
  const isVowel = (c) => /[aeiou]/i.test(c);
  function vowels(V) {
    return tile("vowels", "", V.title, V.titleVi,
      `<p class="how">${esc(V.how)}${vi(V.howVi)}</p>
       <ol class="vw-list">${V.words.map(([word, im], i) => { const got = vowelHit[i] || [], need = [...word].filter(isVowel).length, ok = [...word].every((c, k) => !isVowel(c) || got.includes(k));
         return `<li class="vw${ok ? " is-done" : ""}"><img src="${pic(im)}" alt=""><div class="vw-letters">${[...word].map((c, k) => `<button type="button" class="vw-l${got.includes(k) ? " is-vowel" : ""}${(vowelHit[`x${i}`] || []).includes(k) ? " is-not" : ""}" data-vw="${i}" data-k="${k}"${ok || got.includes(k) ? " disabled" : ""}>${esc(c)}</button>`).join("")}</div>
           <p class="vw-count">${ok ? `${need} ${need === 1 ? "vowel" : "vowels"}: ${esc([...word].filter(isVowel).join(", "))}${vi(`${need} nguyên âm`, "small")}` : `${got.length} of ${need}`}</p></li>`; }).join("")}</ol>
       <p class="got"><button type="button" class="link-btn" data-vw-reset>Again <span lang="vi">Làm lại</span></button></p>`, " data-vw-board");
  }
  const writePick = store.get("write", [0, 0]);
  function writing(W) {
    const [r, pl] = writePick, room = W.rooms[r], place = W.places[pl];
    const line = `My ${room[0]} is ${place[0]}.`;
    return tile("writing", "", W.title, W.titleVi,
      `<div class="write-in"><img src="${W.image}" alt="" loading="lazy"><div>
        <p class="how">${esc(W.how)}${vi(W.howVi)}</p>
        <div class="write-pick" role="group" aria-label="Room">${W.rooms.map(([w, v, im], j) => `<button type="button" data-write="0" data-opt="${j}" aria-pressed="${r === j}"><img src="${pic(im)}" alt=""><span>${esc(w)}</span></button>`).join("")}</div>
        <div class="write-pick is-place" role="group" aria-label="Upstairs or downstairs">${W.places.map(([w, v], j) => `<button type="button" data-write="1" data-opt="${j}" aria-pressed="${pl === j}">${esc(w)}${vi(v, "small")}</button>`).join("")}</div>
        <button type="button" class="write-line" data-say="${esc(line)}"><span class="cap">M</span>${esc(line.slice(1, -1))}<span class="stop">.</span></button>
        <p class="write-vi" lang="vi">${esc(`${room[1][0].toUpperCase()}${room[1].slice(1)} nhà mình ${place[1]}.`)}</p>
        <p class="write-tip">Capital letter <b>M</b> · full stop <b>.</b> <span lang="vi">Chữ hoa đầu câu · dấu chấm cuối câu</span></p>
        <div class="write-lines" aria-hidden="true"><i></i><i></i></div></div></div>`, " data-write-board");
  }
  function speak(S) {
    return tile("speak", "", "Ask and answer", "Hỏi và trả lời",
      `<p class="how">Point to a room in the picture. Your friend asks, you answer.${vi("Chỉ vào một phòng trong tranh. Bạn hỏi, em trả lời.")}</p>
       <div class="speak-pair">${listen(S.cue, S.cueVi, "say say-cue")}${listen(S.reply, S.replyVi, "say say-reply")}</div>`);
  }

  /* ---------- questions ---------- */
  function question(q) {
    const p = K.prepare(q);
    const body = p.choices ? `<div class="answers">${p.choices.map((c) => `<button type="button" data-answer="${esc(c)}">${esc(nice(c))}</button>`).join("")}</div>`
      : p.tiles ? `<div class="built" aria-label="Your sentence"></div><div class="tiles-row">${p.tiles.map((t) => `<button type="button" data-tile>${esc(nice(t))}</button>`).join("")}</div><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button>`
      : `<div class="typed"><input type="text" data-type autocomplete="off" spellcheck="false" aria-label="Your answer"><button type="button" class="check" data-check>Check <span lang="vi">Kiểm tra</span></button></div>`;
    return `<div class="q" data-q="${esc(q.id)}">${q.image ? `<img class="q-pic" src="${q.image}" alt="">` : ""}
      <div class="q-body">${q.passage ? `<blockquote>${esc(nice(q.passage))}</blockquote>` : ""}<p class="q-prompt">${esc(nice(q.prompt))}</p>${body}<p class="feedback" aria-live="polite"></p></div></div>`;
  }
  const byId = {}; K.questions({ shuffle: false }).forEach((q) => { byId[q.id] = q; });
  const practiceList = {}, practiceAt = {};
  function practiceOf(L) { return practiceList[L.id] || (practiceList[L.id] = K.questions({ lesson: L.id, modes: ["mc", "tf"], shuffle: false })); }
  function practice(L) {
    const list = practiceOf(L), i = practiceAt[L.id] || 0;
    return tile("quiz", "practice", "Taste test", "Nếm thử: câu hỏi nhanh",
      `<p class="quiz-count">Question ${i + 1} of ${list.length} <span lang="vi">Câu ${i + 1}/${list.length}</span><span class="quiz-beads" aria-hidden="true">${list.map((q, k) => `<i class="${store.ticked("done").has(q.id) ? "is-done" : ""}${k === i ? " is-now" : ""}"></i>`).join("")}</span></p>
       <div class="card" data-flow="practice" data-lesson="${esc(L.id)}">${question(list[i])}</div>`);
  }
  function oops(o) {
    return tile("oops", "", o.wrong ? "Spot the mistake" : "Remember", o.wrong ? "Tìm lỗi sai" : "Ghi nhớ",
      `<div class="oops-card">${o.wrong ? `<p class="oops-wrong"><s>${esc(nice(o.wrong))}</s></p>` : ""}${listen(o.right, o.rightVi || "", "say oops-right")}<p class="oops-tip">${esc(nice(o.tip))}${vi(o.tipVi)}</p></div>`);
  }

  function renderLesson(L) {
    const n = LESSONS.indexOf(L), next = VIEWS[n + 1];
    return `<section class="lesson f-${flavour(n)}" data-pea="lesson" aria-labelledby="h-${esc(L.id)}">
      <header class="plaque"><span class="plaque-no" aria-hidden="true">${DROP}<b>${esc(L.id)}</b></span><div>
          <p class="plaque-meta">Room ${esc(L.id)} · ${n >= 3 ? "upstairs" : "downstairs"} · Student Book page ${esc(L.page)} <span lang="vi">Phòng ${esc(L.id)} · ${n >= 3 ? "tầng trên" : "tầng dưới"} · Sách học sinh trang ${esc(L.page)}</span></p>
          <h2 id="h-${esc(L.id)}">${esc(nice(L.title))}${vi(L.titleVi)}</h2><p class="plaque-sub">${esc(nice(L.sub))}${vi(L.subVi)}</p></div></header>
      <div class="tiles">
      ${L.story ? storyBlock(L.story) : ""}${vocab(L)}${L.reading ? webpage(L.reading) : ""}${L.reading ? webCheck(L.reading) : ""}
      ${L.listen ? listenUp(L.listen, L) : ""}${L.song ? song(L.song) : ""}${L.chant ? chant(L.chant, L) : ""}
      ${piped(L)}${L.seek ? seek(L.seek) : ""}${L.builder ? whosWhere(L) : ""}${L.sort ? sorter(L.sort, L) : ""}
      ${L.vowels ? vowels(L.vowels) : ""}${L.writing ? writing(L.writing) : ""}${L.speak ? speak(L.speak) : ""}${L.oops ? oops(L.oops) : ""}${practice(L)}
      </div>
      <p class="next-room"><button type="button" data-go="${next}">${next === "review" ? "Out to the candy path" : `Next room: ${esc(nice(LESSONS[n + 1].title))}`} <span lang="vi">${next === "review" ? "Ra con đường kẹo" : "Phòng tiếp theo"}</span></button></p>
    </section>`;
  }

  /* ---------- the candy path (the big review): twelve stones across the yard to Grandma ---------- */
  const COL = U.collect, ITEMS = COL.items;
  const POOL = K.interleave(K.questions({ modes: ["mc", "tf", "blank"], shuffle: false }));
  const laid = () => store.ticked("path");
  function pathQ() { return POOL[store.get("pathAt", 0) % POOL.length]; }
  let cheer = false;
  const stoneShut = (i) => `<span class="stone-blank" aria-hidden="true">${i + 1}</span><span class="sr">Stone ${i + 1}, not laid yet</span>`;
  const stoneOpen = (w) => `<img src="${w.image}" alt=""><span class="stone-word">${esc(nice(w.word))}</span>`;
  function path() {
    const f = laid(), full = f.size >= ITEMS.length;
    return `<div class="path-box${full ? " is-full" : ""}${full && cheer ? " is-cheer" : ""}" id="path">
      <div class="path-ends"><figure class="path-start"><img src="${U.guide.image}" alt="${esc(U.guide.alt)}"><figcaption>${esc(nice(U.guide.hello))}${vi(U.guide.helloVi)}</figcaption></figure>
        <figure class="path-end${full ? " is-found" : ""}">${full ? `<img src="${LESSONS[0].story.panels[4].image}" alt="Grandma and Grandpa in the yard">` : '<span class="path-hidden" aria-hidden="true">?</span>'}
          <figcaption>${full ? `${esc(nice("There she is! She’s in the yard!"))}${vi("Bà kia rồi! Bà ở ngoài sân!")}` : `${esc(nice("Where’s Grandma?"))}${vi("Bà đâu rồi?")}`}</figcaption></figure></div>
      <ol class="stones">${ITEMS.map((w, i) => `<li class="stone f-${flavour(i)}${f.has(String(i)) ? " is-laid" : ""}">${f.has(String(i)) ? stoneOpen(w) : stoneShut(i)}</li>`).join("")}</ol>
      <p class="path-count" aria-live="polite">${esc(K.fill(COL.board, { n: f.size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: f.size, total: ITEMS.length }))}</p>
      ${full ? `<div class="path-done"><p>${esc(nice(COL.all))}${vi(COL.allVi)}</p><button type="button" data-path-reset>${esc(COL.again)} <span lang="vi">${esc(COL.againVi)}</span></button></div>`
        : `<div class="card path-q" data-flow="path"><p class="how">${esc(COL.how)}</p>${question(pathQ())}</div>`}</div>`;
  }
  function renderReview() {
    const F = U.final;
    return `<section class="review" data-pea="review" aria-labelledby="h-review">
      <header class="plaque is-yard"><span class="plaque-no" aria-hidden="true">${DROP}<b>★</b></span><div><h2 id="h-review">Candy path${vi("Con đường kẹo")}</h2><p class="plaque-sub">${esc(nice(F.intro))}${vi(F.introVi)}</p></div></header>
      ${tile("path-tile", "", "Lay the candy stones", "Đặt những viên kẹo", path())}
      ${tile("recap", "", "One line from every room", "Mỗi phòng một câu", `<ol class="recap-row">${F.summary.map((s, i) => `<li class="recap-card f-${flavour(i)}"><h4><span class="recap-no">${i + 1}</span> ${esc(nice(s.lesson))}${vi(s.lessonVi)}</h4>
        ${listen(s.cue, s.cueVi, "say say-cue")}${listen(s.reply, s.replyVi, "say say-reply")}<p class="recap-key">${esc(nice(s.key))}${vi(s.keyVi)}</p></li>`).join("")}</ol>`)}
      <details class="tile again"><summary>Read the story again <span lang="vi">Đọc lại truyện</span></summary>${storyBlock(LESSONS[0].story)}</details>
    </section>`;
  }

  /* ---------- the cookie jar (question bank) ---------- */
  function renderBank() {
    const f = store.get("bankFilter", "all"), list = K.questions({ shuffle: false }).filter((q) => f === "all" || q.lesson === f);
    return `<section class="bank" data-pea="bank" aria-labelledby="h-bank"><div class="bank-bar"><h2 id="h-bank">Cookie jar${vi("Hũ bánh quy câu hỏi")}</h2>
      <label>Room <span lang="vi">Phòng</span> <select id="bankFilter">${[["all", "All rooms"], ...LESSONS.map((L) => [L.id, `Room ${L.id}: ${nice(L.title)}`]), ["mix", "Mixed"]]
        .map(([v, t]) => `<option value="${v}"${v === f ? " selected" : ""}>${esc(t)} (${v === "all" ? K.questions({ shuffle: false }).length : K.questions({ lesson: v, shuffle: false }).length})</option>`).join("")}</select></label></div>
      <ol class="bank-list">${list.map((q) => `<li class="card">${question(q)}</li>`).join("")}</ol></section>`;
  }
  const renderGames = () => `<section class="games" data-pea="games" aria-labelledby="h-games"><h2 id="h-games">Play yard${vi("Sân chơi ôn tập")}</h2><div id="gamesHost"></div></section>`;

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
    cheer = false;
    $("#page").innerHTML = render(current);
    $("#nav").innerHTML = renderNav();
    if (current === "games") K.games.mount($("#gamesHost"), { colors: { deep: C.deep, ink: C.ink, paper: C.paper, card: "#ffffff", accent: C.accent1, accentEdge: "#e48aac", cool: C.accent4, good: "#2e7d5b", bad: "#b3261e", wood: C.accent2, display: "Pacifico", read: "Nunito" } });
    if (scroll) { $("#nav").scrollIntoView({ behavior: K.still() ? "auto" : "smooth" }); $("#page").focus({ preventScroll: true }); }
    try { if (typeof history !== "undefined" && history.replaceState) history.replaceState(null, "", `#${current}`); } catch (e) { /* file: pages */ }
  }

  /* ---------- the oven-window deck (grammar slides): a slide behind the oven door, gumdrops for progress ---------- */
  const line = (src, sl = {}) => `<p class="d-line">${K.slides.marked(src, sl.hot ? { from: sl.from, hot: true } : {}).map((b) => (b.mark ? `<span class="mk">${esc(nice(b.mark))}</span>`
    : `<span class="blk${b.old ? " is-old" : ""}${b.hot ? " is-hot" : ""}">${b.parts.map((p) => `<span class="r-${p.role}">${esc(nice(p.text))}</span>`).join("")}</span>`)).join(" ")}</p>`;
  function drawSlide(v) {
    const sl = v.slide, pics = sl.images || (sl.image ? [sl.image] : []), L = v.L || {}, c = flavour(Math.max(0, LESSONS.indexOf(L)));
    return `<div class="oven f-${c}" data-dir="${v.dir || ""}">
      <header class="oven-top"><p>Room ${esc(L.id || "")}: ${esc(nice(L.title || ""))}</p><button type="button" class="oven-x" data-deck="close" aria-label="Close">×</button></header>
      <article class="oven-glass${pics.length ? "" : " no-pic"}" aria-live="polite">
        ${pics.length ? `<div class="oven-pics n-${pics.length}">${pics.map((p) => `<img src="${p}" alt="">`).join("")}</div>` : ""}
        <div class="oven-text">${sl.top ? `<p class="oven-head">${esc(nice(sl.top))}</p>` : ""}
        ${sl.pair ? `<p class="d-pair"><span>${esc(nice(sl.pair[0]))}</span><b aria-hidden="true">${esc(sl.mark || "=")}</b><span>${esc(nice(sl.pair[1]))}</span></p>` : ""}
        ${sl.bad ? `<p class="d-bad"><s>${esc(nice(sl.bad))}</s></p>` : ""}
        ${sl.line ? line(sl.line, sl.slot === "line" ? sl : {}) : ""}${sl.line2 ? line(sl.line2, sl.slot === "line2" ? sl : {}) : ""}
        ${sl.hot ? `<p class="d-piece"><b>${esc(nice(sl.piece))}</b> = <span lang="vi">${esc(sl.means || "")}</span></p>` : ""}
        ${sl.ask ? `<div class="d-ask">${line(sl.ask.q)}${v.shown ? `${line(sl.ask.a)}${vi(sl.aVi, "p")}` : `<button type="button" class="d-reveal" data-deck="reveal">Show the answer <span lang="vi">Xem đáp án</span></button>`}</div>` : ""}
        ${!sl.hot && !sl.ask ? vi(sl.vi, "p") : sl.ask && !v.shown ? vi(sl.vi, "p") : ""}</div>
      </article>
      <nav class="oven-nav"><button type="button" data-deck="back"${v.first ? " disabled" : ""}>Back <span lang="vi">Lùi</span></button>
        <button type="button" class="oven-say" data-deck="say">Listen <span lang="vi">Nghe</span></button>
        <button type="button" class="oven-next" data-deck="next">${v.last ? "Done" : "Next"} <span lang="vi">${v.last ? "Xong" : "Tiếp"}</span></button></nav>
      <ol class="drops" aria-label="Slide ${v.at + 1} of ${v.total}">${Array.from({ length: v.total }, (_, i) => `<li><button type="button" data-deck="go" data-i="${i}" aria-label="Slide ${i + 1}"${i === v.at ? ' aria-current="step"' : ""} class="${i <= v.at ? "is-on" : ""}"></button></li>`).join("")}</ol>
    </div>`;
  }
  const deck = K.slides.deck({ el: $("#slides"), draw: drawSlide, label: "Oven-window slides" });

  /* ---------- answering ---------- */
  function autoSay(text) { if (store.get("auto", false)) K.say(text); }
  function given(box, el) {
    if (el && el.dataset.answer != null) return el.dataset.answer;
    const built = box.querySelector(".built");
    if (built) return [...built.querySelectorAll("button")].map((b) => b.textContent);
    const inp = box.querySelector("[data-type]"); return inp ? inp.value : "";
  }
  function answer(qbox, el) {
    if (!qbox || qbox.dataset.done) return;
    const q = byId[qbox.dataset.q], fb = qbox.querySelector(".feedback"), g = given(qbox, el);
    if (!g || (Array.isArray(g) ? !g.length : !String(g).trim())) { fb.innerHTML = `Try an answer first.${vi("Em hãy trả lời trước nhé.")}`; return; }
    const ok = K.judge(q, g), tries = Number(qbox.dataset.tries || 0) + 1;
    qbox.dataset.tries = tries;
    if (el && el.dataset.answer != null) { el.dataset.state = ok ? "right" : "wrong"; if (!ok) el.disabled = true; }
    if (!ok && tries < 2) { fb.innerHTML = `Not yet. ${esc(nice(q.hint || "Look again."))}${vi("Thử lại nhé!")}`; return; }
    qbox.dataset.done = ok ? "right" : "shown";
    qbox.querySelectorAll("button, input").forEach((b) => { if (b.dataset.answer != null && K.judge(q, b.dataset.answer)) b.dataset.state = "right"; b.disabled = true; });
    autoSay(K.spoken(q));
    const flow = qbox.closest("[data-flow]"), kind = flow && flow.dataset.flow;
    let msg = ok ? `Yes! ${esc(nice(q.answer))}${vi("Đúng rồi!")}` : `The answer is: <b>${esc(nice(q.answer))}</b>${vi("Đáp án đúng ở trên.")}`;
    if (ok) store.tick("done", q.id);
    if (kind === "path") {
      if (ok) {
        const f = laid(), k = ITEMS.findIndex((_, i) => !f.has(String(i)));
        if (k >= 0) {
          store.tick("path", String(k)); msg = `${esc(K.fill(COL.got, { word: nice(ITEMS[k].word) }))}${vi(K.fill(COL.gotVi, { vi: ITEMS[k].vi }))}`;
          if (laid().size >= ITEMS.length) { cheer = true; $("#path").outerHTML = path(); return; }
          const st = document.querySelectorAll(".stone")[k];
          if (st) { st.classList.add("is-laid", "just-laid"); st.innerHTML = stoneOpen(ITEMS[k]); }
          const cnt = $(".path-count"); if (cnt) cnt.innerHTML = `${esc(K.fill(COL.board, { n: laid().size, total: ITEMS.length }))}${vi(K.fill(COL.boardVi, { n: laid().size, total: ITEMS.length }))}`;
        }
      }
      store.set("pathAt", store.get("pathAt", 0) + 1);
      msg += ` <button type="button" class="go-on" data-path-next>${ok ? "Next question" : "Try another"} <span lang="vi">Câu tiếp</span></button>`;
    } else if (kind === "practice") {
      const L = K.lesson(flow.dataset.lesson), n = practiceOf(L).length, at = practiceAt[L.id] || 0;
      msg += ` <button type="button" class="go-on" data-practice="${esc(L.id)}">${at + 1 < n ? "Next question" : "Start again"} <span lang="vi">${at + 1 < n ? "Câu tiếp" : "Làm lại"}</span></button>`;
    }
    fb.innerHTML = msg;
  }
  function hear(btn) {
    const key = btn.dataset.word, li = btn.closest(".cookie");
    if (store.ticked("heard").has(key)) return;
    store.tick("heard", key); li.classList.add("is-heard", "just-set");
    const L = K.lesson(key.split(":")[0]), got = $(`[data-got="${L.id}"]`); if (got) got.textContent = heardIn(L);
    $("#nav").innerHTML = renderNav();
  }
  const reboard = (sel, html) => { const el = $(sel); if (el) el.outerHTML = html; };
  const lessonWith = (k) => LESSONS.find((x) => x[k]);
  const refocus = (sel) => { const b = $(sel); if (b) b.focus(); };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a"); if (!t) return;
    const d = t.dataset;
    if (d.slides) { deck.open(d.slides, { step: d.step, from: t }); return; }
    if (d.go) { show(d.go); return; }
    if (d.word) { hear(t); return; }
    if (d.pick != null) { picks[d.lesson][+d.pick] = +d.opt; reboard("[data-maker]", whosWhere(K.lesson(d.lesson))); refocus(`[data-maker] [data-pick="${d.pick}"][data-opt="${d.opt}"]`); return; }
    if (d.seek) {
      const S = lessonWith("seek").seek, k = seekState.round % S.rounds.length, [, p, room] = S.rounds[k], [Q, pr, yes, no, fnd] = pron(p);
      if (!seekState.tried.includes(d.seek)) seekState.tried.push(d.seek);
      store.set("seek", seekState);
      const r = ROOMS.find((x) => x.key === d.seek);
      K.say(d.seek === room ? `${Q} ${pr} in the ${r.word}? Yes, ${pr} ${yes}! ${fnd} in the ${r.word}.` : `${Q} ${pr} in the ${r.word}? No, ${pr} ${no}.`);
      reboard("[data-seek-board]", seek(S)); return;
    }
    if (d.seekNext != null) { seekState.round += 1; seekState.tried = []; store.set("seek", seekState); reboard("[data-seek-board]", seek(lessonWith("seek").seek)); refocus(".seek-room"); return; }
    if (d.answer != null || d.check != null) { answer(t.closest(".q"), t); return; }
    if (d.tile != null) { const qb = t.closest(".q"); if (qb.dataset.done) return; (t.parentNode.classList.contains("built") ? qb.querySelector(".tiles-row") : qb.querySelector(".built")).appendChild(t); return; }
    if (d.practice) { const L = K.lesson(d.practice), n = practiceOf(L).length; practiceAt[L.id] = ((practiceAt[L.id] || 0) + 1) % n; t.closest(".quiz").outerHTML = practice(L); return; }
    if (d.pathNext != null || d.pathReset != null) { if (d.pathReset != null) { store.set("path", []); store.set("pathAt", 0); } cheer = false; $("#path").outerHTML = path(); return; }
    if (d.songWord) { if (songHeard.has(d.songWord)) songHeard.delete(d.songWord); else songHeard.add(d.songWord); store.set("song", [...songHeard]); reboard("[data-song-board]", song(lessonWith("song").song)); refocus(`[data-song-word="${d.songWord}"]`); return; }
    if (d.songReset != null) { songHeard.clear(); store.set("song", []); reboard("[data-song-board]", song(lessonWith("song").song)); return; }
    if (d.snd) { found.add(d.snd); store.set("found", [...found]); const L = K.lesson(d.snd.split(":")[0]); reboard(`[data-chant="${L.id}"]`, chant(L.chant, L)); refocus(`[data-snd="${d.snd}"]`); return; }
    if (d.sortItem != null) { sortAt[d.sorter] = +d.sortItem; const L = K.lesson(d.sorter); reboard(`[data-sort-board="${d.sorter}"]`, sorter(L.sort, L)); return; }
    if (d.sortBin != null) {
      const L = K.lesson(d.sorter), S = L.sort, i = sortAt[d.sorter];
      if (i == null) return;
      if (S.items[i][2] === +d.sortBin) {
        const done = sortDone[d.sorter] || (sortDone[d.sorter] = {}); done[i] = +d.sortBin; store.set("sorted", sortDone); sortAt[d.sorter] = null;
        autoSay(S.items[i][0]); reboard(`[data-sort-board="${d.sorter}"]`, sorter(S, L));
      } else { const fb = t.closest(".sorter").querySelector(".feedback"); fb.innerHTML = `Not that one. Say the word again.${vi("Chưa đúng. Đọc lại từ đó nhé.")}`; }
      return;
    }
    if (d.sortReset) { sortDone[d.sortReset] = {}; store.set("sorted", sortDone); sortAt[d.sortReset] = null; const L = K.lesson(d.sortReset); reboard(`[data-sort-board="${d.sortReset}"]`, sorter(L.sort, L)); return; }
    if (d.wc != null) { webChecks[d.wc] = d.v === "true"; store.set("webChecks", webChecks); const R = lessonWith("reading").reading, c = R.checks[+d.wc]; if (webChecks[d.wc] === c.answer) autoSay(c.proof); reboard("[data-wc-board]", webCheck(R)); return; }
    if (d.room) {
      heardRoom[d.room] = d.where; store.set("rooms", heardRoom);
      const L = K.lesson(d.room.split(":")[0]), it = L.listen.items[+d.room.split(":")[1]];
      if (d.where === it[2]) autoSay(`The ${it[0]} is ${it[2]}.`);
      reboard("[data-listen-board]", listenUp(L.listen, L)); return;
    }
    if (d.vw != null) {
      const V = lessonWith("vowels").vowels, word = V.words[+d.vw][0], k = +d.k;
      const key = isVowel(word[k]) ? d.vw : `x${d.vw}`, list = vowelHit[key] || (vowelHit[key] = []);
      if (!list.includes(k)) list.push(k);
      store.set("vowels", vowelHit); if (isVowel(word[k])) K.say(word[k]);
      reboard("[data-vw-board]", vowels(V)); return;
    }
    if (d.vwReset != null) { Object.keys(vowelHit).forEach((k) => delete vowelHit[k]); store.set("vowels", {}); reboard("[data-vw-board]", vowels(lessonWith("vowels").vowels)); return; }
    if (d.write != null) { writePick[+d.write] = +d.opt; store.set("write", writePick); reboard("[data-write-board]", writing(lessonWith("writing").writing)); refocus(`[data-write="${d.write}"][data-opt="${d.opt}"]`); }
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
