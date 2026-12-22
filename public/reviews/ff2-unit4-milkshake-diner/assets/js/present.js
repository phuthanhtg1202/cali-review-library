/* Rosy’s Milkshake Diner, Family and Friends 2 Unit 4: presentation mode. The slideshow is ../_kit/present-kit.js;
   it builds every slide from assets/js/unit.js. Each lesson is one song on the diner's jukebox, and each song plays its own way.
   A1 Picnic food          the picnic story first, its six pictures put back in order, hear each food before you see it, quick lines, odd one out, a flash game
   B2 Do you have…?        all six phrases on one board, the question built block by block, the diner tray, ask and answer, mystery boxes
   C3 Count to one hundred spell the numbers, the -ty rule as a pattern table, the counting song, put the song lines in order, spin the wheel
   D4 gr br fr             a spotlight peek, the words zoom out of a close-up, the blend rule first, the chant (find the blends, two teams), yes or no, guess the word
   E5 A banana pizza?!     the pizza story first, what does the shop have?, act the words out, the rule, ask and answer, say it from the Vietnamese, what’s missing
   F6 At the fruit stall   half the fruit out of the blur, match, the rest heard first, the rule as a table, ? or ., write your order, the diner tray, two teams
   The big sundae          the order pad (every song on one slide), one review slide per song, the diner tray, spin, two teams,
                           mixed questions, then the sundae checklist ticks every song
   Every song opens on a full-screen picture with an exciting title and today's menu (four picture quarters),
   ends with its own review, and every picture-led slide shows its picture full height beside the words (immersive). */
(() => {
  /* the unit's own slide: the diner tray. A friend's tray holds three foods; does he / she have this one? */
  const WHO = [["Tim", "he", "Bạn ấy"], ["Rosy", "she", "Bạn ấy"], ["Billy", "he", "Em ấy"]];
  function tray(P, ch) {
    const pool = (ch.big ? P.CHAPTERS.filter((c) => !c.big).flatMap((c) => P.wordsOf(c)) : P.wordsOf(ch))
      .filter((w) => w.image && !/\s|’/.test(w.word.replace(/^(cheese|banana) /, "")) && !/^(question|period|fruit)/.test(w.word));
    const seen = new Set(), foods = pool.filter((w) => !seen.has(w.word) && seen.add(w.word));
    if (foods.length < 4) return;
    const rounds = [0, 1, 2].map((r) => {
      const mix = P.shuffle(foods), on = mix.slice(0, 3), yes = r % 2 === 0;
      return { who: WHO[r % WHO.length], on, ask: yes ? on[1] : mix[3], yes };
    });
    P.add(ch, "check", "The diner tray", rounds.length * 2, (ctx) => {
      const r = rounds[Math.floor(ctx.f / 2)], open = ctx.f % 2 === 1, [name, pro, proVi] = r.who;
      const q = `Does ${pro} have ${P.nice(r.ask.word)}?`, a = r.yes ? `Yes, ${pro} does.` : `No, ${pro} doesn’t.`;
      /* the food asked about leads the slide (full height when immersive); the tray sits with the question */
      return `<article class="pv-slide pv-tray">
        ${P.pic(r.ask.image)}
        <div class="pv-text">
          <div class="pv-tray-board"><p class="pv-tray-name">${P.esc(name)}’s tray</p>
            <ul class="pv-tray-items">${r.on.map((w) => `<li class="${open && w === r.ask ? "is-hit" : ""}">${P.pic(w.image)}<span>${P.esc(P.nice(w.word))}</span></li>`).join("")}</ul></div>
          <p class="pv-ask">${P.esc(q)}</p>${P.vi(`${proVi} có ${r.ask.vi} không?`)}
          ${open ? `<p class="pv-verdict ${r.yes ? "is-yes" : "is-no"}">${P.esc(a)}</p>` : ""}</div>
      </article>`;
    }, (f) => { const r = rounds[Math.floor(f / 2)], pro = r.who[1]; return f % 2 ? (r.yes ? `Yes, ${pro} does.` : `No, ${pro} doesn’t.`) : `Does ${pro} have ${r.ask.word}?`; });
  }

  /* ---------- the book's own parts and the story checks: a tap answers, a wrong tap goes grey, Next always works ---------- */
  const next = () => window.PeaPresent.show.next();
  const say = (text) => window.PeaKit.say(text, { rate: 0.8 });
  const EAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const hearBtn = (attrs, en, viText) => `<span class="dn-hear"${attrs}>${EAR}<span>${en} <span lang="vi">${viText}</span></span></span>`;
  const task = (P, missed, en, viText) => `<p class="dn-task">${P.esc(missed ? "Not this one. Try again!" : en)}</p>${P.vi(missed ? "Chưa đúng. Thử lại nhé!" : viText)}`;

  /* Song 1: the six story pictures out of order; tap what happened first, next, … then tell the story */
  function storyOrder(P, ch) {
    const list = (ch.L && ch.L.story && ch.L.story.panels) || [];
    if (list.length !== 6) return;
    const shown = [3, 0, 5, 1, 4, 2], M = P.misses();
    const t = P.tap((arg) => { const f = window.PeaPresent.show.pos.f; if (Number(arg) === f) { M.clear(f); next(); } else M.add(f, arg); });
    P.add(ch, "check", "What happened first?", 7, (ctx) => {
      const f = ctx.f, miss = M.of(f);
      return `<article class="pv-slide pv-storyorder">${P.kicker("Story in order", "Xếp lại truyện")}
        <div class="dn-head"><p class="pv-call">${f === 6 ? "Now tell the story!" : miss.size ? "Not yet. Try again!" : f === 0 ? "What happened first?" : f === 5 ? "And then?" : "What happened next?"}</p>
          ${P.vi(f === 6 ? "Bây giờ em kể lại câu chuyện nhé!" : miss.size ? "Chưa phải. Thử lại nhé!" : f === 0 ? "Chuyện gì xảy ra trước?" : "Sau đó thì sao?")}</div>
        <ul class="dn-order" data-hold>${shown.map((k) => `<li class="${k < f ? "is-placed" : miss.has(String(k)) ? "is-miss" : ""}${ctx.fresh && k === f - 1 ? " is-new" : ""}"${k < f || miss.has(String(k)) ? "" : t(k, list[k].alt)}>
          <img src="${P.esc(list[k].image)}" alt="">${k < f ? `<b class="dn-num">${k + 1}</b><span>${P.esc(P.nice(list[k].lines[0][1]))}</span>` : "<span>&nbsp;</span>"}</li>`).join("")}</ul>
      </article>`;
    }, (f) => (f === 0 ? "What happened first?" : f === 6 ? "Now tell the story!" : list[f - 1].lines[0][1]));
  }

  /* Song 5: what does the shop have? Answer from the story, then see the line that says so */
  const SHOP = [
    { q: "Do they have tomatoes?", qVi: "Tiệm có cà chua không?", image: "assets/img/tomatoes.webp", yes: "Yes, they do.", no: "No, they don’t.", right: "no", who: "Cook", line: "We don’t have tomatoes now." },
    { q: "Do they have chicken?", qVi: "Tiệm có thịt gà không?", image: "assets/img/chicken.webp", yes: "Yes, they do.", no: "No, they don’t.", right: "no", who: "Cook", line: "No, we don’t have chicken." },
    { q: "Do they have bananas?", qVi: "Tiệm có chuối không?", image: "assets/img/bananas.webp", yes: "Yes, they do.", no: "No, they don’t.", right: "yes", who: "Cook", line: "Yes, we have lots of bananas." },
    { q: "Does the boy have a banana pizza?", qVi: "Bạn nhỏ có pizza chuối không?", image: "assets/img/pizza-6.webp", yes: "Yes, he does.", no: "No, he doesn’t.", right: "yes", who: "Boy", line: "Look! I have a banana pizza!" },
  ];
  function shop(P, ch) {
    const M = P.misses();
    const t = P.tap((arg) => { const k = Math.floor(window.PeaPresent.show.pos.f / 2); if (arg === SHOP[k].right) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "Remember the story", SHOP.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, r = SHOP[k], miss = M.of(k);
      const b = (v) => `<li class="${open ? (v === r.right ? "is-right" : "is-dim") : miss.has(v) ? "is-miss" : ""}"${open || miss.has(v) ? "" : t(v)}>${P.esc(r[v])}</li>`;
      return `<article class="pv-slide pv-shop">
        ${P.pic(r.image)}
        <div class="pv-text">${P.kicker(`Remember the story ${k + 1} / ${SHOP.length}`, "Nhớ lại truyện")}
          <p class="pv-ask">${P.esc(r.q)}</p>${P.vi(r.qVi)}
          <ul class="dn-choices" data-hold>${b("yes")}${b("no")}</ul>
          ${open ? `<p class="dn-proof${ctx.fresh ? " is-new" : ""}"><b>${P.esc(r.who)}:</b> “${P.esc(r.line)}”</p>` : task(P, miss.size, "Think back to the story.", "Nhớ lại câu chuyện nhé.")}</div>
      </article>`;
    }, (f) => { const r = SHOP[Math.floor(f / 2)]; return f % 2 ? r[r.right] : r.q; });
  }

  /* Song 3: play the song and tap each number when it is sung; then sing verse by verse, the numbers from memory */
  function countSong(P, ch) {
    const G = ch.L && ch.L.song;
    if (!G) return;
    const nums = Array.from({ length: 10 }, (_, k) => String((k + 1) * 10)), heard = new Set();
    const t = P.tap((n) => { if (heard.has(n)) heard.delete(n); else heard.add(n); P.redraw(); });
    P.add(ch, "story", "Listen to the song", 1, () => `<article class="pv-slide pv-song">
        ${P.pic(G.image)}
        <div class="pv-text">${P.kicker("Song", "Bài hát")}
          <p class="pv-big is-long">${P.esc(P.nice(G.title))}</p>
          <p class="dn-task">${heard.size === 10 ? "You heard all ten numbers!" : "Play the song. Tap each number when you hear it."}</p>${P.vi(heard.size === 10 ? "Em đã nghe đủ mười số!" : "Mở bài hát. Chạm vào từng số khi em nghe thấy.")}
          <ul class="dn-records" data-hold>${nums.map((n) => `<li class="${heard.has(n) ? "is-on" : ""}"${t(n)}><b>${n}</b></li>`).join("")}</ul></div>
      </article>`, () => G.title);
    const isNums = (l) => /^[\d, .…]+$/.test(P.nice(l)), V = G.verses;
    const hear = P.tap((k) => say(V[k].join(" ")));
    P.add(ch, "story", "Sing the song", V.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1;
      return `<article class="pv-slide pv-sing">
        ${P.pic(G.image)}
        <div class="pv-text">${P.kicker(`Sing ${k + 1} / ${V.length}`, "Hát")}
          <div class="dn-verse">${V[k].map((l) => (isNums(l) ? `<p class="is-nums${open && ctx.fresh ? " is-new" : ""}">${open ? P.esc(P.nice(l)) : "? ? ?"}</p>` : `<p>${P.esc(P.nice(l))}</p>`)).join("")}</div>
          <p class="dn-task">${open ? "Sing it! Clap on the numbers." : "Which numbers come here?"}</p>${P.vi(open ? "Hát nào! Vỗ tay khi hát đến số." : "Chỗ này là những số nào?")}
          ${open ? hearBtn(hear(k), "Hear it", "Nghe") : ""}</div>
      </article>`;
    }, (f) => (f % 2 ? V[Math.floor(f / 2)].join(" ") : ""));
  }

  /* Song 4: the chant. Find every gr, br and fr word, half the chant at a time; then two teams say it in turns */
  function chant(P, ch) {
    const C = ch.L && ch.L.chant;
    if (!C) return;
    const blend = (w) => (/^(gr|br|fr)/i.exec(w) || [])[1];
    [0, 1].forEach((h) => {
      const lines = C.lines.slice(h * 4, h * 4 + 4).map((l) => P.nice(l).split(" "));
      const all = lines.flatMap((ws, i) => ws.map((w, j) => (blend(w) ? `${i}-${j}` : ""))).filter(Boolean);
      const found = new Set(), wrong = new Set();
      const t = P.tap((id) => { const [i, j] = id.split("-").map(Number); if (blend(lines[i][j])) found.add(id); else { wrong.clear(); wrong.add(id); }
        if (blend(lines[i][j])) wrong.clear();
        if (all.every((x) => found.has(x))) next(); else P.redraw(); });
      const text = lines.map((ws) => ws.join(" ")).join(" "), hear = P.tap(() => say(text));
      P.add(ch, "story", `Find gr, br, fr ${h + 1}`, 2, (ctx) => { const open = ctx.f === 1;
        return `<article class="pv-slide pv-blends">
          ${P.pic(C.image)}
          <div class="pv-text">${P.kicker(`Chant ${h + 1} / 2`, "Bài vè")}
            <p class="dn-task">${open ? `${all.length} words! Read the chant.` : wrong.size ? "No gr, br or fr there. Try again!" : `Tap the words with gr, br and fr. ${found.size} / ${all.length}`}</p>${P.vi(open ? `Có ${all.length} từ! Đọc bài vè nào.` : wrong.size ? "Từ này không có gr, br, fr. Thử lại nhé!" : "Chạm vào các từ có gr, br và fr.")}
            <div class="dn-chant" data-hold>${lines.map((ws, i) => `<p>${ws.map((w, j) => { const id = `${i}-${j}`, b = blend(w), hit = b && (open || found.has(id));
              return `<span class="dn-w${hit ? ` is-${b.toLowerCase()}` : wrong.has(id) ? " is-miss" : ""}"${open || hit ? "" : t(id)}>${hit ? `<b>${P.esc(w.slice(0, 2))}</b>${P.esc(w.slice(2))}` : P.esc(w)}</span>`; }).join(" ")}</p>`).join("")}</div>
            ${hearBtn(hear(0), "Hear it", "Nghe")}</div>
        </article>`; }, () => text);
    });
    const T = P.o.teams;
    P.add(ch, "story", "Say the chant", 5, (ctx) => `<article class="pv-slide pv-saychant">${P.kicker("Chant", "Bài vè")}
        <div class="dn-head"><p class="pv-call">${ctx.f === 0 ? "Say it in two teams!" : P.esc(`${T[(ctx.f - 1) % 2][0]}, your turn!`)}</p>${P.vi(ctx.f === 0 ? "Hai đội đọc nối tiếp nhau nào!" : `Đến lượt ${T[(ctx.f - 1) % 2][1]}!`)}</div>
        <ol class="dn-duet">${[0, 1, 2, 3].map((k) => `<li class="is-t${k % 2}${ctx.f === k + 1 ? " is-now" : ctx.f && ctx.f !== k + 1 ? " is-rest" : ""}"><b>${P.esc(T[k % 2][0])}</b><p>${C.lines.slice(k * 2, k * 2 + 2).map((l) => P.esc(P.nice(l))).join("<br>")}</p></li>`).join("")}</ol>
      </article>`, (f) => (f ? C.lines.slice(f * 2 - 2, f * 2).join(" ") : ""));
  }

  /* Song 6, the writing: a question mark or a period? Then each child orders fruit in their own words */
  const ENDS = [["Do you have apples", "?", "Cô có táo không ạ?", "apples"], ["We like fruit", ".", "Chúng mình thích trái cây.", "fruit-stall"], ["She has an orange", ".", "Bạn ấy có một quả cam.", "oranges"],
    ["Do you like figs", "?", "Bạn có thích quả sung không?", "figs"], ["No, we don’t", ".", "Không, tiệm không có.", "pineapples"]];
  function marks(P, ch) {
    const M = P.misses(), t = P.tap((arg) => { const k = Math.floor(window.PeaPresent.show.pos.f / 2); if (arg === ENDS[k][1]) { M.clear(k); next(); } else M.add(k, arg); });
    P.add(ch, "check", "? or .", ENDS.length * 2, (ctx) => {
      const k = Math.floor(ctx.f / 2), open = ctx.f % 2 === 1, [text, mark, viText, img] = ENDS[k], miss = M.of(k);
      const b = (m, name) => `<li class="${open ? (m === mark ? "is-right" : "is-dim") : miss.has(m) ? "is-miss" : ""}"${open || miss.has(m) ? "" : t(m, name)}><b>${m}</b><span>${name}</span></li>`;
      return `<article class="pv-slide pv-marks">
        ${P.pic(`assets/img/${img}.webp`)}
        <div class="pv-text">${P.kicker(`Finish the sentence ${k + 1} / ${ENDS.length}`, "Kết thúc câu")}
          <p class="dn-line">${P.esc(text.replace(/\S+$/, ""))}<span class="dn-last">${P.esc(/\S+$/.exec(text)[0])}<span class="dn-end${open ? " is-on" : ""}${open && ctx.fresh ? " is-new" : ""}">${open ? mark : ""}</span></span></p>
          ${open ? P.vi(viText) : ""}
          <ul class="dn-marks" data-hold>${b("?", "question mark")}${b(".", "period")}</ul>
          ${open ? `<p class="dn-task">${mark === "?" ? "It asks something: question mark." : "It tells something: period."}</p>${P.vi(mark === "?" ? "Câu hỏi: dùng dấu chấm hỏi." : "Câu kể: dùng dấu chấm.")}` : task(P, miss.size, "How does it end?", "Câu này kết thúc bằng dấu gì?")}</div>
      </article>`;
    }, (f) => ENDS[Math.floor(f / 2)][0]);
  }
  function myOrder(P, ch) {
    const F = ["apples", "pears", "figs", "oranges", "pineapples"], st = { f: 0, yes: true };
    const pick = P.tap((k) => { st.f = Number(k); P.redraw(); }), ans = P.tap((v) => { st.yes = v === "yes"; P.redraw(); });
    P.add(ch, "check", "Write your order", 2, (ctx) => `<article class="pv-slide pv-myorder">
        ${P.pic(`assets/img/${F[st.f]}.webp`)}
        <div class="pv-text">${P.kicker("Write your order", "Viết phiếu gọi món")}
          <p class="dn-task">${ctx.f ? "Now write your own question and answer." : "Pick a fruit. Then pick an answer."}</p>${P.vi(ctx.f ? "Bây giờ em viết câu hỏi và câu trả lời của mình." : "Chọn một loại trái cây, rồi chọn câu trả lời.")}
          <div class="dn-pad"><p>Do you have ${ctx.f ? "<i>____</i>" : `<b>${F[st.f]}</b>`}?</p><p>${ctx.f ? "<i>____</i>, we <i>____</i>." : st.yes ? "Yes, we <b>do</b>." : "No, we <b>don’t</b>."}</p></div>
          <ul class="dn-pick" data-hold>${F.map((w, k) => `<li class="${!ctx.f && st.f === k ? "is-on" : ""}"${ctx.f ? "" : pick(k)}>${w}</li>`).join("")}</ul>
          ${ctx.f ? "" : `<ul class="dn-pick" data-hold><li class="${st.yes ? "is-on" : ""}"${ans("yes")}>Yes</li><li class="${st.yes ? "" : "is-on"}"${ans("no")}>No</li></ul>`}</div>
      </article>`, (f) => (f ? "" : `Do you have ${F[st.f]}? ${st.yes ? "Yes, we do." : "No, we don’t."}`));
  }

  window.PeaPresent.start({
    chapter: "Song", chapterVi: "Bài hát",
    big: "The big sundae", bigVi: "Ly kem khổng lồ",
    calm: true,
    immersive: true,   /* every picture-led slide: the picture full height beside its words, the same picture blurred behind */
    tints: ["cherry", "butter", "mint", "strawberry", "cocoa", "sea"],
    bigTint: "jukebox",
    asks: {
      1: ["What food is it?", "Đây là món gì?"],
      2: ["What do they say?", "Các bạn nói gì?"],
      3: ["What number is it?", "Đây là số mấy?"],
      4: ["What’s this?", "Đây là gì?"],
      5: ["What can you see at the pizza shop?", "Em thấy gì ở tiệm pizza?"],
      6: ["What fruit is it?", "Đây là trái cây gì?"],
    },
    teams: [["Milkshakes", "Đội Sữa Lắc"], ["Pizzas", "Đội Pizza"]],
    /* each song opens on one full-screen picture with an exciting title */
    covers: {
      1: { image: "assets/img/story-6.webp", title: "Oh no! Where’s Billy’s sandwich?", titleVi: "Ôi không! Bánh mì kẹp của Billy đâu rồi?", at: "50% 55%" },
      2: { image: "assets/img/ask-he.webp", title: "Do you have a milkshake?", titleVi: "Bạn có sữa lắc không?", at: "50% 45%" },
      3: { image: "assets/img/song.webp", title: "Let’s count to one hundred!", titleVi: "Mình cùng đếm đến một trăm nào!", at: "50% 55%" },
      4: { image: "assets/img/chant.webp", title: "Catch the frisbee, friends!", titleVi: "Bắt đĩa ném nào, các bạn ơi!", at: "50% 40%" },
      5: { image: "assets/img/pizza-4.webp", title: "Bananas on a pizza?!", titleVi: "Chuối trên bánh pizza á?!", at: "45% 45%" },
      6: { image: "assets/img/fruit-stall.webp", title: "What fruit can we buy?", titleVi: "Mình mua được trái cây gì nhỉ?", at: "50% 45%" },
      big: { image: "assets/img/hero.webp", title: "Time for the big sundae!", titleVi: "Đến giờ làm ly kem khổng lồ!", at: "55% 50%" },
    },
    intro: { title: ["Today’s menu", "Hôm nay mình học gì"],
      names: { tray: ["The diner tray", "Khay đồ ăn"], storyorder: ["Story in order", "Xếp lại truyện"], shop: ["Remember the story", "Nhớ lại truyện"],
        marks: ["? or .", "Dấu ? hay dấu ."], myorder: ["Write your order", "Viết phiếu gọi món"] },
      book: { song: "song", chant: "chant" } },   /* the book's own parts, so today's menu names what the slides hold */
    /* the can-do lines that the unit review ticks, one song at a time */
    goals: {
      1: [["I can name six picnic foods.", "Em gọi tên được sáu món ăn dã ngoại."],
        ["I can ask Where’s Billy? and say Here you are.", "Em hỏi được Where’s Billy? và nói được Here you are."]],
      2: [["I can ask Do you have …? and answer Yes, I do. or No, I don’t.", "Em hỏi được Do you have …? và trả lời Yes, I do. hoặc No, I don’t."],
        ["I can ask Does he have …? and Does she have …?", "Em hỏi được Does he have …? và Does she have …?"]],
      3: [["I can count in tens to one hundred.", "Em đếm được theo chục đến một trăm."],
        ["I can sing Let’s count to one hundred!", "Em hát được bài Let’s count to one hundred!"]],
      4: [["I can say words with gr, br and fr.", "Em đọc được các từ có gr, br và fr."],
        ["I can say the chant Friends together.", "Em đọc được bài vè Friends together."]],
      5: [["I can read the banana pizza story.", "Em đọc được truyện pizza chuối."],
        ["I can order with please: One pizza, please.", "Em gọi món được với please: One pizza, please."]],
      6: [["I can name five fruits at the fruit stall.", "Em gọi tên được năm loại trái cây ở sạp."],
        ["I can end a question with ? and a sentence with a period.", "Em kết thúc câu hỏi bằng dấu ? và câu kể bằng dấu chấm."]],
    },
    review: {
      title: ["Order pad: what we learned", "Phiếu gọi món: chúng mình đã học gì"],
      prompt: ["Name them!", "Gọi tên nào!"],
      cando: ["Scoop by scoop: I can …", "Từng viên kem: em làm được …"],
      done: ["Order up! The sundae is full!", "Ra món! Ly kem đầy rồi!"],
      doneImage: "assets/img/yes-i-do.webp",
    },
    flow: {
      1: ["cover", "intro", "story", "storyorder", "words:listen", "structure", "grammar:quick", "odd", "flash", "lesson-review"],
      2: ["cover", "intro", "board", "structure", "grammar", "tray", "chat", "mystery", "lesson-review"],
      3: ["cover", "intro", "words:spell", "structure", "grammar:table", "song", "order", "spin", "lesson-review"],
      4: ["cover", "intro", "peek", "words:zoom", "structure", "grammar-intro", "grammar-steps", "chant", "yesno", "guess", "lesson-review"],
      5: ["cover", "intro", "story", "shop", "words:act", "structure", "grammar-intro", "chat", "grammar-steps:quick", "recall", "missing", "lesson-review"],
      6: ["cover", "intro", "words-a:reveal", "match", "words-b:listen", "structure", "grammar-intro", "grammar-steps:table", "marks", "myorder", "tray", "teams", "lesson-review"],
      big: ["cover", "review-map", "review", "tray", "spin", "teams", "checks", "cando", "end"],
    },
    layouts: {
      1: { story: "flip", word: "stack" },
      2: { gram: "flip" },
      3: { word: "flip", pattern: "stack" },
      4: { word: "stack", quiz: "flip" },
      5: { word: "flip", story: "flip" },
      6: { word: "stack", gram: "stack" },
    },
    kinds: {
      storyorder(P, ch) { storyOrder(P, ch); }, shop(P, ch) { shop(P, ch); }, song(P, ch) { countSong(P, ch); }, chant(P, ch) { chant(P, ch); },
      marks(P, ch) { marks(P, ch); }, myorder(P, ch) { myOrder(P, ch); },
      tray(P, ch) { tray(P, ch); },   /* a friend's tray of food: does he / she have this one? */
    },
    end: "The sundae is full. Great singing, everyone!", endVi: "Ly kem đầy rồi. Cả lớp hát hay lắm!",
    home: "Rosy’s Milkshake Diner",
    rate: 0.8,
  });
})();
