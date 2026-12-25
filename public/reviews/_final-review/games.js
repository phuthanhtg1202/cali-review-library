(function () {
  "use strict";

  // The three review games. Joust is played on the page; the two 3D games are pages of their own (../_3d/<page>/).
  const GAMES = {
    joust: { name: ["Team Joust", "Đấu thương đồng đội"], who: ["2–6 teams", "2–6 đội"], cover: "cover-joust.webp",
      rule: ["Each team's knight races to the castle. Right answers move you ahead.", "Hiệp sĩ mỗi đội phi về lâu đài. Đúng thì tiến lên."] },
    lava: { name: ["Lava Climb", "Leo núi lửa"], who: ["Alone or 2–4 teams", "Một mình hoặc 2–4 đội"], cover: "cover-lava.webp", page: "lava-climb",
      rule: ["Right answers climb. The lava keeps rising, so do not let it touch you!", "Đúng thì leo lên. Dung nham dâng dần, đừng để nó chạm vào em!"] },
    deep: { name: ["Deep Dive", "Lặn tìm kho báu"], who: ["Alone or 2–4 teams", "Một mình hoặc 2–4 đội"], cover: "cover-deep.webp", page: "deep-dive",
      rule: ["Right answers dive for treasure. Swim home before your air runs out!", "Đúng thì lặn sâu tìm kho báu. Nhớ bơi về trước khi hết khí!"] },
  };
  const TEAM_COLORS = ["#2158b8", "#c4303a", "#19804a", "#b45a05", "#7040b0", "#0c7a89"];
  const TEAM_CRESTS = ["🦁", "🐉", "🦅", "🐺", "🦄", "🐢"];
  // The knights and the castle are the same pictures as the Banner Camp joust in the lessons.
  const ART_BASE = typeof document.currentScript?.src === "string" && document.currentScript.src ? document.currentScript.src : String(location.href);
  const art = (file) => {
    try { return new URL(`../assets/img/${file}`, ART_BASE).href; } catch { return `../assets/img/${file}`; }
  };
  const KNIGHT_IMAGES = [art("knight-player.png"), art("knight-rival.png")];
  const CASTLE_IMAGE = art("castle-goal.png");
  const here = (file) => { try { return new URL(file, ART_BASE).href; } catch { return file; } };
  // The unit is the folder its questions come from; the 3D games read the same file.
  const unitFolder = () => {
    const from = document.querySelector('script[src*="review-games-data.js"]')?.src ?? "";
    return decodeURIComponent((/([^/]+)\/review-games-data\.js/.exec(from) ?? [])[1] ?? "");
  };
  const mounts = new WeakMap();
  const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
  const bilingual = (en, vi) => `${escape(en)} <span class="vi" lang="vi">${escape(vi)}</span>`;


  function pair(clue, answer, image) {
    return { clue, answer, image };
  }

  function gap(prompt, answer, distractors, context = {}) {
    return { prompt, answer, options: [answer, ...distractors], ...context };
  }

  function questionsFrom(bank, ids) {
    return ids.map((entry) => {
      const [id, context] = typeof entry === "string" ? [entry, {}] : entry;
      const item = bank.find((entry) => entry.id === id);
      if (!item || !Array.isArray(item.options) || !item.options.includes(item.answer)
          || item.options.some((option) => typeof option !== "string")) {
        throw new Error(`The review games need a text-choice question: ${id}`);
      }
      return {
        prompt: item.prompt ?? item.question,
        answer: item.answer,
        options: item.options,
        passage: item.passage,
        image: item.image ?? item.art,
        ...context,
      };
    });
  }

  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function fromData(data) {
    const choice = (item) => ({ prompt: item.prompt, answer: item.answer, options: item.options, passage: item.passage, image: item.image });
    return (data?.lessons ?? []).map((lesson) => ({
      id: lesson.id,
      label: lesson.label,
      match: (lesson.match ?? []).map((entry) => pair(entry.clue, entry.answer, entry.image)),
      fill: (lesson.fill ?? []).map(choice),
      trail: (lesson.trail ?? []).map(choice),
    }));
  }

  // Adds the generated questions of a unit to hand-written lessons (matched by lesson number;
  // unit-wide items are spread across the lessons).
  function extend(lessons, data) {
    if (!lessons?.length) return lessons;
    const generated = fromData(data);
    let spread = 0;
    generated.forEach((extra) => {
      const number = Number((String(extra.id).match(/^l(\d+)$/) ?? [])[1]);
      const fixed = number ? lessons[Math.min(number - 1, lessons.length - 1)] : null;
      const place = (item, game) => {
        const target = fixed ?? lessons[spread++ % lessons.length];
        const key = game === "match" ? (entry) => entry.answer : (entry) => `${entry.prompt}|${entry.answer}`;
        if (!target[game].some((entry) => key(entry) === key(item))) target[game].push(item);
      };
      for (const game of ["match", "fill", "trail"]) for (const item of extra[game]) place(item, game);
    });
    return lessons;
  }

  function choicePool(lessons) {
    // a question can be asked only when its answer is one of the choices (some units also have questions to type)
    const playable = (item) => new Set(item.options).size > 1 && item.options.includes(item.answer);
    return interleave(lessons.map((lesson) => shuffle([...lesson.fill, ...lesson.trail].filter(playable)).map((item) => ({ ...item, lesson: lesson.label }))));
  }

  function interleave(pools) {
    return Array.from({ length: Math.max(...pools.map((pool) => pool.length)) }, (_, index) =>
      pools.flatMap((pool) => pool[index] ? [pool[index]] : [])
    ).flat();
  }

  function imageMarkup(image, alt, cls = "") {
    return image ? `<img ${cls ? `class="${cls}" ` : ""}src="${escape(image)}" alt="${escape(alt)}" decoding="async">` : "";
  }

  // A unit can bring its own pictures for the games, as mount(host, lessons, art) or window.PEA_GAME_ART:
  // { knights: [src, …], castle: src, crests: [src, …], star, back }. Without them nothing changes.
  let ART = {};
  const picture = (src, cls) => `<img class="${cls}" src="${escape(src)}" alt="" decoding="async">`;
  const mark = (name, text) => (ART[name] ? picture(ART[name], `frg-art frg-art-${name} frg-ico frg-own-${name}`) : text);
  const backLabel = () => (ART.back ? `${mark("back")} ${bilingual("Choose a game", "Chọn game")}` : bilingual("← Choose a game", "Chọn game"));

  function promptMarkup(item, filled) {
    return escape(item.prompt).replace(/_{2,}/g, () =>
      `<span class="frg-blank" ${filled ? "" : 'role="img" aria-label="blank"'}>${filled ? escape(item.answer) : ""}</span>`);
  }

  /* ---------- Team Joust: a race to the castle, teams answer in turn ---------- */

  function createJoust({ pool, rerender }) {
    const jo = { stage: "setup", teams: 2, perTeam: 5, names: [] };
    const nameOf = (index) => (jo.names[index] ?? "").trim() || `Team ${index + 1}`;
    const color = (index) => TEAM_COLORS[index % TEAM_COLORS.length];
    const crest = (index) => (ART.crests ? picture(ART.crests[index % ART.crests.length], "frg-art frg-art-crest frg-own-crest") : TEAM_CRESTS[index % TEAM_CRESTS.length]);
    const teamStyle = (index) => `style="--team:${color(index)}"`;
    const active = () => jo.sequence[jo.turn];
    const progress = (steps) => Math.min(Math.max(steps, 0) / jo.perTeam, 1);
    const stepsLabel = (steps) => (steps > jo.perTeam ? `${jo.perTeam}${mark("star", "★")}` : String(steps));

    function draw() {
      if (!jo.deck.length) {
        jo.deck = shuffle(pool());
        if (jo.deck.length > 1 && jo.deck.at(-1) === jo.item) jo.deck.unshift(jo.deck.pop());
      }
      return jo.deck.pop();
    }

    function beginTurn() {
      jo.item = draw();
      jo.options = shuffle(jo.item.options);
      jo.answered = false;
      jo.correct = null;
      jo.picked = null;
    }

    function begin() {
      const items = pool();
      if (items.length < 2) { jo.stage = "empty"; return; }
      jo.stage = "play";
      jo.scores = Array.from({ length: jo.teams }, () => 0);
      jo.sequence = Array.from({ length: jo.teams * jo.perTeam }, (_, index) => index % jo.teams);
      jo.turn = 0;
      jo.deck = [];
      jo.item = null;
      jo.sudden = null;
      beginTurn();
    }

    // Every team gets its own knight and lane on the real 3D track (team 1 blue, team 2 red, then green, orange, violet, teal).
    const stage3d = () => !ART.knights && Boolean(window.PeaJoust3D && window.PeaJoust3D.supported());

    function launch3d() {
      if (pool().length < 2) { jo.stage = "empty"; return; }
      jo.deck = [];
      jo.item = null;
      window.PeaJoust3D.play({
        mode: "teams",
        goal: jo.perTeam,
        teams: Array.from({ length: jo.teams }, (_, index) => ({ name: nameOf(index) })),
        next() {
          const item = draw();
          const options = shuffle(item.options);
          return { lesson: item.lesson, passage: item.passage, image: item.image, alt: item.imageAlt ?? "", prompt: item.prompt, options, correct: options.indexOf(item.answer) };
        },
        text: {
          title: bilingual("Team Joust", "Đấu thương đồng đội"),
          intro: bilingual("Pick the shield with the right answer. A right answer sends your knight into the next banner pole. The first team to the castle wins; if nobody gets there, the leader wins.", "Chọn khiên có đáp án đúng. Đúng thì hiệp sĩ của đội lao vào cột cờ tiếp theo. Đội đến lâu đài trước thắng; nếu chưa ai đến thì đội dẫn đầu thắng."),
          start: bilingual("Start joust", "Bắt đầu"),
          results: bilingual("See results", "Xem kết quả"),
          close: bilingual("Close", "Đóng"),
          ready: bilingual("Ready", "Sẵn sàng"),
          turn: (name) => bilingual(`${name}, you are up`, "đến lượt đội bạn"),
          turnHelp: bilingual("Pass the screen to this team, then press Ready.", "Chuyển màn hình cho đội này rồi bấm Sẵn sàng."),
          teamRight: (name) => bilingual(`${name} charges!`, "Hiệp sĩ lao tới!"),
          teamWrong: bilingual("Not this time. Answer shown.", "Chưa đúng. Đã hiện đáp án."),
          sudden: bilingual("Tie! One question each.", "Hòa! Mỗi đội một câu."),
          teamWin: (name) => `${escape(name)} ${bilingual("wins the joust!", "thắng cuộc!")}`,
          teamWinHelp: bilingual("The winning knight rides through the castle gate.", "Hiệp sĩ chiến thắng phi qua cổng lâu đài."),
        },
        onExit(result) {
          if (result.closed) jo.stage = "setup";
          else { jo.scores = result.scores; jo.stage = "result"; }
          rerender?.("[data-frg-heading]");
        },
      });
    }

    const startGame = () => (stage3d() ? launch3d() : begin());

    function finish() {
      if (jo.sudden) {
        const winners = jo.sudden.teams.filter((team) => jo.sudden.right.has(team));
        if (winners.length === 1) { jo.scores[winners[0]]++; jo.sudden = null; jo.stage = "result"; return; }
        const next = winners.length ? winners : jo.sudden.teams;
        jo.sudden = { teams: next, right: new Set() };
        jo.sequence = [...next];
        jo.turn = 0;
        jo.stage = "play";
        beginTurn();
        return;
      }
      jo.stage = "result";
    }

    function leaders() {
      const best = Math.max(...jo.scores);
      return jo.scores.map((score, index) => ({ score, index })).filter((entry) => entry.score === best).map((entry) => entry.index);
    }

    function setup() {
      const flags = Array.from({ length: jo.teams }, (_, index) => `
        <label class="frg-jflag frg-jname-field" ${teamStyle(index)}>
          <span class="frg-crest" aria-hidden="true">${crest(index)}</span>
          <span class="frg-sr">${bilingual("Team name", "Tên đội")} ${index + 1}</span>
          <input type="text" data-frg-j-name="${index}" value="${escape(jo.names[index] ?? "")}" placeholder="Team ${index + 1}" maxlength="24" autocomplete="off">
        </label>`).join("");
      const choice = (attribute, values, current) => values.map((value) =>
        `<button type="button" ${attribute}="${value}" aria-pressed="${value === current}">${value}</button>`).join("");
      return `
        <p class="frg-rule">${bilingual("Every team has a knight. Teams take turns: a right answer gallops your knight one step toward the castle. The knight closest to the castle wins.", "Mỗi đội có một hiệp sĩ. Các đội lần lượt trả lời: đúng thì hiệp sĩ phi thêm một bước tới lâu đài. Hiệp sĩ gần lâu đài nhất sẽ thắng.")}</p>
        <div class="frg-jsetup">
          <div class="frg-jrow"><strong>${bilingual("How many teams?", "Có bao nhiêu đội?")}</strong><div role="group" aria-label="Number of teams">${choice("data-frg-j-teams", [2, 3, 4, 5, 6], jo.teams)}</div></div>
          <div class="frg-jrow"><strong>${bilingual("Steps to the castle (one question each turn)", "Số bước đến lâu đài (mỗi lượt một câu)")}</strong><div role="group" aria-label="Steps to the castle">${choice("data-frg-j-per", [3, 5, 8, 10], jo.perTeam)}</div></div>
          <div class="frg-jrow"><strong>${bilingual("Name your teams", "Đặt tên đội")}</strong><div class="frg-jnames">${flags}</div></div>
          <button type="button" class="frg-jgo" data-frg-j-start>${bilingual("Start the joust", "Bắt đầu đấu thương")}</button>
        </div>`;
    }

    // One lane per team: the knight gallops toward the castle, one step per right answer.
    function lane(index, moving, stumble) {
      const steps = jo.scores[index];
      const now = progress(steps);
      const before = moving ? progress(steps - 1) : now;
      const current = jo.stage === "play" && index === active();
      // Stepping stones mark each step on the road; the one the knight is about to land on lights up after the gallop.
      const lit = moving ? steps - 1 : steps;
      const stones = Array.from({ length: Math.max(jo.perTeam - 1, 0) }, (_, i) => `<i class="${i + 1 <= lit ? "is-passed" : ""}" data-step="${i + 1}" style="--k:${(i + 1) / jo.perTeam}"></i>`).join("");
      const classes = ["frg-lane", current ? "is-active" : "", steps >= jo.perTeam ? "is-home" : "", moving ? "is-galloping" : "", stumble ? "is-stumbling" : ""].filter(Boolean).join(" ");
      return `
        <li class="${classes}" data-move="${moving ? now : ""}" data-steps="${steps}" style="--team:${color(index)};--progress:${before}"${current ? ' aria-current="true"' : ""}>
          <span class="frg-lane-plate">
            <span class="frg-crest" aria-hidden="true">${crest(index)}</span>
            <span class="frg-jteam-name">${escape(nameOf(index))}</span>
            <strong class="frg-jhits"><span class="frg-sr">${bilingual("Steps", "Số bước")}: </span>${Math.min(steps, jo.perTeam)}/${jo.perTeam}${steps > jo.perTeam ? ` ${mark("star", "★")}` : ""}</strong>
          </span>
          <span class="frg-lane-run">
            <span class="frg-lane-path" aria-hidden="true"></span>
            <span class="frg-lane-stones" aria-hidden="true">${stones}</span>
            <span class="frg-lane-castle" aria-hidden="true"><span class="frg-standee"><img src="${escape(ART.castle || CASTLE_IMAGE)}" alt="" decoding="async"></span></span>
            <span class="frg-lane-knight" aria-hidden="true"><span class="frg-standee"><img src="${escape((ART.knights || KNIGHT_IMAGES)[index % (ART.knights || KNIGHT_IMAGES).length])}" alt="" decoding="async"><span class="frg-lane-flag">${crest(index)}</span></span></span>
          </span>
        </li>`;
    }

    function track(movingTeam, stumbleTeam) {
      return `<div class="frg-stage" style="--rows:${jo.scores.length}"><ol class="frg-track" aria-label="Race to the castle">${jo.scores.map((_, index) => lane(index, index === movingTeam, index === stumbleTeam)).join("")}</ol></div>`;
    }

    function play() {
      const item = jo.item;
      const team = active();
      const round = Math.floor(jo.turn / jo.teams) + 1;
      const last = jo.turn + 1 === jo.sequence.length;
      const fullAnswer = /_{3,}/.test(item.prompt) ? item.prompt.replace(/_{3,}/, () => item.answer) : item.answer;
      return `
        <p class="frg-jturn" ${teamStyle(team)}>
          <strong>${escape(nameOf(team))}</strong>
          <span>${bilingual("your turn", "đến lượt bạn")}</span>
          <small>${jo.sudden ? bilingual("Tie-breaker", "Phân định") : `${bilingual("Turn", "Lượt")} ${Math.min(round, jo.perTeam)}/${jo.perTeam}`}</small>
        </p>
        ${track(jo.answered && jo.correct ? team : -1, jo.answered && !jo.correct ? team : -1)}
        ${jo.answered ? `<p class="frg-solution" role="status"><strong>${jo.correct
            ? bilingual(`Yes! ${nameOf(team)} gallops one step closer.`, "Đúng rồi! Hiệp sĩ phi thêm một bước.")
            : bilingual(`Not this time. ${nameOf(team)} holds position.`, "Chưa đúng. Hiệp sĩ đứng yên.")}</strong>
            ${jo.correct ? "" : `${bilingual("Answer", "Đáp án")}: <strong>${escape(fullAnswer)}</strong>`}</p>
          <button type="button" data-frg-j-next>${last ? bilingual("See results", "Xem kết quả") : bilingual("Next team", "Đội tiếp theo")}</button>` : ""}
        <section class="frg-qcard">
          <p class="frg-lesson">${escape(item.lesson ?? "")}</p>
          ${item.passage ? `<blockquote>${escape(item.passage)}</blockquote>` : ""}
          ${imageMarkup(item.image, item.imageAlt ?? "")}
          <h4 class="frg-prompt">${promptMarkup(item, jo.answered)}</h4>
          <div class="frg-options">${jo.options.map((option, index) => `
            <button type="button" data-frg-j-option="${index}" ${jo.answered ? "disabled" : ""}
              class="${jo.answered && option === item.answer ? "frg-correct" : ""}${jo.answered && jo.picked === index && !jo.correct ? " frg-wrong" : ""}">${escape(option)}</button>`).join("")}
          </div>
        </section>`;
    }

    function result() {
      const order = jo.scores.map((score, index) => ({ score, index })).sort((a, b) => b.score - a.score || a.index - b.index);
      const top = leaders();
      const best = Math.max(1, ...jo.scores);
      let place = 0;
      return `
        ${top.length === 1
          ? `<p class="frg-jwinner" ${teamStyle(top[0])}><span class="frg-crest" aria-hidden="true">${crest(top[0])}</span><strong>${escape(nameOf(top[0]))}</strong><span>${bilingual("wins the joust!", "thắng cuộc!")}</span></p>`
          : `<p class="frg-jwinner"><strong>${bilingual("It's a tie!", "Hòa!")}</strong><span>${escape(top.map(nameOf).join(" · "))}</span></p>`}
        ${track(-1, -1)}
        <ol class="frg-jrank">${order.map((entry, row) => {
          if (row && entry.score < order[row - 1].score) place = row;
          return `<li style="--team:${color(entry.index)};--share:${Math.round((entry.score / best) * 100)}%"><span class="frg-jplace"><span class="frg-sr">${bilingual("Place", "Hạng")} </span>${place + 1}</span><span class="frg-crest" aria-hidden="true">${crest(entry.index)}</span><span class="frg-jteam-name">${escape(nameOf(entry.index))}</span><strong class="frg-jhits">${stepsLabel(entry.score)}<span class="frg-sr"> ${bilingual("steps", "bước")}</span></strong></li>`;
        }).join("")}</ol>
        <div class="frg-jactions">
          ${top.length > 1 ? `<button type="button" class="frg-jgo" data-frg-j-tiebreak>${bilingual("Tie-breaker question", "Câu hỏi phân định")}</button>` : ""}
          <button type="button" data-frg-j-again>${bilingual("Play again with new questions", "Chơi lại với câu hỏi mới")}</button>
          <button type="button" data-frg-j-reset>${bilingual("Change teams", "Đổi đội")}</button>
        </div>`;
    }

    function markup() {
      const title = jo.stage === "result" ? bilingual("Results", "Kết quả") : bilingual(...GAMES.joust.name);
      const progressText = jo.stage === "play" ? `${jo.turn + 1}/${jo.sequence.length}` : "";
      return `
        <button type="button" data-frg-j-back>${backLabel()}</button>
        <header class="frg-status"><h3 tabindex="-1" data-frg-heading>${title}</h3><span>${progressText}</span></header>
        ${jo.stage === "setup" ? setup() : jo.stage === "empty" ? `<p>${bilingual("This unit needs more questions for the joust.", "Unit này chưa đủ câu hỏi cho trò đấu thương.")}</p>`
          : jo.stage === "play" ? play() : result()}`;
    }

    // After the markup is in the page, let the knight who just answered gallop from the old spot to the new one.
    function after(root) {
      let moved = false;
      root.querySelectorAll(".frg-lane[data-move]").forEach((node) => {
        if (node.dataset.move === "") return;
        moved = true;
        void node.offsetWidth;
        node.style.setProperty("--progress", node.dataset.move);
        node.querySelectorAll(".frg-lane-stones i").forEach((stone) => {
          if (Number(stone.dataset.step) <= Number(node.dataset.steps)) stone.classList.add("is-passed");
        });
      });
      const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      const target = moved || root.querySelector(".is-stumbling") ? root.querySelector(".frg-stage") : root.querySelector("[data-frg-heading]");
      target?.scrollIntoView({ block: "nearest", behavior: smooth ? "smooth" : "auto" });
    }

    // Returns false when the click is not for the joust, otherwise a selector to focus ("" for none).
    function click(button) {
      const data = button.dataset;
      if ("frgJBack" in data) return "exit";
      if ("frgJTeams" in data) { jo.teams = Number(data.frgJTeams); return "[data-frg-j-teams][aria-pressed='true']"; }
      if ("frgJPer" in data) { jo.perTeam = Number(data.frgJPer); return "[data-frg-j-per][aria-pressed='true']"; }
      if ("frgJStart" in data) { startGame(); return "[data-frg-heading]"; }
      if ("frgJOption" in data && !jo.answered) {
        const choice = jo.options[Number(data.frgJOption)];
        jo.answered = true;
        jo.picked = Number(data.frgJOption);
        jo.correct = choice === jo.item.answer;
        if (jo.correct) jo.scores[active()]++;
        if (jo.sudden && jo.correct) jo.sudden.right.add(active());
        return "[data-frg-j-next]";
      }
      if ("frgJNext" in data) {
        jo.turn++;
        if (jo.turn >= jo.sequence.length) finish(); else beginTurn();
        return "[data-frg-heading]";
      }
      if ("frgJTiebreak" in data) {
        jo.sudden = { teams: leaders(), right: new Set() };
        jo.sequence = [...jo.sudden.teams];
        jo.turn = 0;
        jo.stage = "play";
        beginTurn();
        return "[data-frg-heading]";
      }
      if ("frgJAgain" in data) { startGame(); return "[data-frg-heading]"; }
      if ("frgJReset" in data) { jo.stage = "setup"; return "[data-frg-heading]"; }
      return false;
    }

    return {
      markup, click, after,
      rename(index, value) { jo.names[index] = value; },
      reset() { jo.stage = "setup"; },
    };
  }

  function mount(host, lessons, art) {
    ART = { ...(window.PEA_GAME_ART || {}), ...(art || {}) };
    if (!host) return;
    if (mounts.has(lessons)) {
      host.replaceChildren(mounts.get(lessons));
      return;
    }

    const panel = document.createElement("section");
    panel.className = "frg";
    const card = ([key, game]) => {
      const inside = `
            <img class="frg-shot" src="${escape(here(game.cover))}" width="640" height="480" alt="" decoding="async">
            <strong>${bilingual(...game.name)}</strong>
            <small>${bilingual(...game.rule)}</small>
            <span class="frg-chip">${bilingual(...game.who)}</span>`;
      return game.page
        ? `<a class="frg-banner" data-frg-start="${key}" href="#">${inside}</a>`
        : `<button type="button" class="frg-banner" data-frg-start="${key}">${inside}</button>`;
    };
    panel.innerHTML = `
      <header class="frg-header"><h2>${bilingual("Review Games", "Game ôn tập")}</h2></header>
      <div class="frg-body">
        <label class="frg-scope">${bilingual("Review", "Phạm vi")}
          <select data-frg-scope>
            <option value="all">Whole Unit · Cả Unit</option>
            ${lessons.map((lesson) => `<option value="${escape(lesson.id)}">${escape(lesson.label)}</option>`).join("")}
          </select>
        </label>
        <div class="frg-choices" role="group" aria-label="Review games">
          ${Object.entries(GAMES).map(card).join("")}
        </div>
        <div data-frg-round></div>
      </div>`;
    const gameArea = panel.querySelector("[data-frg-round]");
    const scope = panel.querySelector("[data-frg-scope]");
    const selectedLessons = () => (scope.value === "all" ? lessons : lessons.filter((lesson) => lesson.id === scope.value));
    let joust;

    // The 3D games open on this unit and on the lesson chosen here.
    function link() {
      const query = new URLSearchParams({ unit: unitFolder(), ...(scope.value === "all" ? {} : { lesson: scope.value }) });
      panel.querySelectorAll("a[data-frg-start]").forEach((node) => { node.href = here(`../_3d/${GAMES[node.dataset.frgStart].page}/index.html?${query}`); });
    }

    function render(focus) {
      panel.querySelector(".frg-choices").hidden = Boolean(joust);
      if (!joust) {
        gameArea.replaceChildren();
        return;
      }
      gameArea.innerHTML = joust.markup();
      joust.after(gameArea);
      if (focus) (gameArea.querySelector(focus) ?? gameArea.querySelector("[data-frg-heading]")).focus({ preventScroll: true });
    }

    scope.addEventListener("change", () => {
      link();
      joust?.reset();
      render();
    });

    panel.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button || !panel.contains(button)) return;
      if (joust) {
        const focus = joust.click(button);
        if (focus === "exit") {
          joust = undefined;
          render();
          panel.querySelector('[data-frg-start="joust"]').focus();
        } else if (focus !== false) render(focus || undefined);
      } else if (button.dataset.frgStart === "joust") {
        joust = createJoust({ pool: () => choicePool(selectedLessons()), rerender: (focus) => render(focus) });
        render("[data-frg-heading]");
      }
    });

    panel.addEventListener("input", (event) => {
      const field = event.target.closest?.("[data-frg-j-name]");
      if (field && joust) joust.rename(Number(field.dataset.frgJName), field.value);
    });

    link();
    mounts.set(lessons, panel);
    host.replaceChildren(panel);
  }

  window.PeaFinalReview = { mount, pair, gap, questionsFrom, fromData, extend };

  // The real 3D joust stage loads in the background; Team Joust opens it for two teams as soon as it is there.
  try {
    if (!window.PeaJoust3D && !document.querySelector('script[src*="team-joust-stage"]') && /^https?:|^file:/.test(ART_BASE)) {
      const stage = document.createElement("script");
      stage.src = new URL("team-joust-stage.js", ART_BASE).href;
      stage.async = true;
      document.head.appendChild(stage);
    }
  } catch { /* flat Team Joust still works without it */ }
})();
