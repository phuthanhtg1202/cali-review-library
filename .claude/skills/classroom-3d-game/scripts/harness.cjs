/* What every 3D game's test needs: a small server, a browser that moves time itself, and the checks that are the same for all games.
     const { page, st, S, go, begin, answer, shot, ok, finish } = await harness({ game: "deep-dive", root, part, shots });
   Games made with lib/shell.js put { ui, stage, act, draw, game, world, ... } in window.__game. */
const http = require("http"), fs = require("fs"), path = require("path"), assert = require("assert");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".glb": "model/gltf-binary", ".woff2": "font/woff2" };
const WIDE = [[1366, 768], [1280, 720], [1920, 1080], [1024, 768]], SMALL = [[390, 844], [360, 640], [844, 390], [768, 1024]];
const ok = (t) => console.log("ok  " + t);
const asData = (f) => "data:text/javascript;base64," + Buffer.from(fs.readFileSync(f, "utf8").replace(/from "(\.[^"]+)"/g, (_, g) => `from "${asData(path.join(path.dirname(f), g))}"`)).toString("base64");   // with what it imports
const source = (root, f) => import(asData(path.join(root, "public/reviews/_3d", f)));
const units = (root) => fs.readdirSync(path.join(root, "public/reviews")).filter((d) => fs.existsSync(path.join(root, "public/reviews", d, "review-games-data.js"))).sort();
/* "units-2of3" is the second third of the units: long parts are cut into pieces that run at the same time */
const share = (list, part) => { const m = part.match(/-(\d+)of(\d+)$/); return m ? list.filter((_, i) => i % +m[2] === +m[1] - 1) : list; };

/* A game whose cards are not A, B, C, D gives two more things. enter(): run in the page, walks from the first phase to "question".
   dress(s, q, phase): run in the page, puts one question on the card in that phase; cardPhases: the phases the "cards" part looks at */
async function harness({ game, root, part, shots, places, enter, dress, cardPhases = ["question", "reveal"] }) {
  const { chromium } = require("playwright"), pub = path.join(root, "public"), bad = [], problems = [];
  const server = http.createServer((q, r) => {
    const f = path.join(pub, decodeURIComponent(new URL(q.url, "http://x").pathname));
    if (!f.startsWith(pub) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const b = await chromium.launch(), H = { bad, problems, ok, sizes: { wide: WIDE, small: SMALL }[part] };
  const calm = /^(wide|small|units|cards)/.test(part);

  /* a page with the start screen open. `set` = the choices; extra.live lets the real clock run */
  H.page = async (set = {}, size = [800, 450], extra = calm ? { reducedMotion: "reduce" } : {}) => {
    const p = await (await b.newContext({ viewport: { width: size[0], height: size[1] }, ...extra })).newPage();
    p.on("pageerror", (e) => bad.push(e.message)); p.on("requestfailed", (r) => !/ERR_ABORTED/.test(r.failure()?.errorText) && bad.push("failed " + r.url())); p.on("response", (r) => r.status() >= 400 && !/favicon/.test(r.url()) && bad.push(r.status() + " " + r.url()));
    p.on("request", (r) => { if (!/^(http:\/\/127|data:|blob:)/.test(r.url())) bad.push("outside request " + r.url()); });
    p.on("console", (m) => ["error", "warning"].includes(m.type()) && !/GPU stall|favicon|404/.test(m.text()) && bad.push(m.text()));
    await p.goto(`http://127.0.0.1:${server.address().port}/reviews/_3d/${game}/index.html?${set.unit ? `unit=${set.unit}` : ""}&quality=${extra.quality ?? 3}`); await p.waitForFunction(() => window.__game, null, { timeout: 60000 });
    await p.evaluate((s) => { Object.assign(__game.opts, s); __game.act("menu"); }, set);
    if (!extra.live) await p.evaluate(() => __game.stage.loop(false));               // the test moves time itself: the same on every computer, and quick
    return p;
  };
  const st = H.st = (p, f, a) => p.evaluate(f, a);
  H.S = (p) => st(p, () => JSON.parse(JSON.stringify(__game.game.state)));
  H.go = (p, s) => p.evaluate((s) => __game.stage.advance(s, 1 / 30), s);
  H.skip = (p) => st(p, () => { __game.skipIntro(); __game.stage.advance(0.05); });
  H.enter = (p) => enter && st(p, enter);
  H.begin = async (p) => { await p.click("#start"); await H.skip(p); await H.enter(p); await p.waitForFunction(() => __game.game?.state.phase === "question"); if (places) await st(p, (all) => { const n = __game.game.state.teams.length; __game.deal?.(Array.from({ length: n }, () => ({ ...all[n === 1 ? "solo" : "teams"] }))); }, places); };   // power-ups come by luck: a test needs to know where they are
  H.answer = (p, right) => p.evaluate((r) => { const q = __game.game.state.q; document.querySelector(`[data-opt="${q.options.findIndex((o) => (o === q.answer) === r)}"]`).click(); }, right);
  H.shot = async (p, n) => shots && (await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => { __game.stage.draw(); r(); }))), fs.mkdirSync(shots, { recursive: true }), p.screenshot({ path: path.join(shots, n + ".png") }));

  /* the card on this screen: no scrolling, big buttons, readable words, chips that do not cover each other.
     `seen` (run in the page) says whether everyone in the game is in the free part of the picture */
  H.fits = async (p, label, seen = () => true) => {
    const r = await st(p, () => {
      const c = document.getElementById("card"), k = c.getBoundingClientRect();
      return { scroll: c.scrollHeight - c.clientHeight, wide: c.scrollWidth - c.clientWidth, small: [...c.querySelectorAll("button")].filter((x) => x.getBoundingClientRect().height < 43.5).length,
        foot: c.querySelector(".foot")?.childElementCount ? k.bottom - c.querySelector(".foot").getBoundingClientRect().bottom >= -1 : true, font: parseFloat(getComputedStyle(c).fontSize), out: k.left < 0 || k.right > innerWidth || k.bottom > innerHeight,
        clear: [...document.querySelectorAll("#teams .what, #teams .pow b, #teams .pow small")].every((x) => { const a = x.getBoundingClientRect(), b = x.closest(".pow").getBoundingClientRect(); return !a.width || (a.left >= b.left - 1 && a.right <= b.right + 1 && a.top >= b.top - 1 && a.bottom <= b.bottom + 1 && x.scrollWidth <= x.clientWidth + 1); }) && [...document.querySelectorAll("#teams li")].every((x) => { const a = x.getBoundingClientRect(), k2 = k; return a.right <= innerWidth && (a.right <= k2.left + 1 || a.bottom <= k2.top + 1); }) && (() => { const a = document.getElementById("gauge")?.getBoundingClientRect(), b = document.getElementById("teams").getBoundingClientRect(); return !a?.width || a.top - 4 >= b.bottom; })(),
        chips: [...document.querySelectorAll("#teams li")].every((li) => { const r = [...li.querySelectorAll(".pow, .lost, .n > b, .n + * ~ * > *")].map((x) => x.getBoundingClientRect()); return r.every((a, i) => r.every((b, j) => i >= j || Math.min(a.right, b.right) - Math.max(a.left, b.left) < 2 || Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) < 4)); }), bags: [...document.querySelectorAll("#teams li")].map((li) => { const w = li.querySelector(".pow"); if (!w) return true; const b = w.getBoundingClientRect(), L = li.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(li.querySelector(".n b")); const e = g.getBoundingClientRect(), hit = e.width && e.left < b.right - 1 && e.right > b.left + 1 && e.top < b.bottom - 3 && e.bottom > b.top + 3; return b.width === 0 || (b.width >= 43.5 && b.left >= L.left - 1 && b.right <= L.right + 1 && b.bottom <= L.bottom + 1 && !hit); }).every(Boolean) };
    });
    r.seen = await st(p, seen); const phone = Math.min(...label.match(/(\d+)x(\d+)/).slice(1).map(Number)) <= 390;
    const scrollOk = r.scroll <= 1 || (r.foot && /longest/.test(label) && phone);    // the made-up worst card may scroll on a phone, with its buttons in view
    assert(scrollOk && r.font >= 13 && r.wide <= 1 && !r.small && !r.out && r.bags && r.chips && r.clear && r.seen === true, `${label}: ${JSON.stringify(r)}`);
  };
  H.menuFits = async (p, label) => {
    const m = await st(p, () => { const c = document.getElementById("card"), r = c.getBoundingClientRect(); return [c.scrollWidth - c.clientWidth, r.top < 0, r.bottom > innerHeight, r.right > innerWidth]; }); assert.deepEqual(m, [0, false, false, false], `menu ${label}: ${m}`);
    await p.click("#start"); await st(p, () => __game.stage.advance(0.05));
    const i = await st(p, () => { const c = document.getElementById("card"), f = c.querySelector(".foot").getBoundingClientRect(); return [c.scrollHeight - c.clientHeight <= 1 || Math.min(innerWidth, innerHeight) <= 390, f.bottom <= innerHeight]; }); assert.deepEqual(i, [true, true], `opening ${label}`);
    await st(p, () => __game.act("menu"));
  };
  /* every question of the open unit, not one at random; with its real picture if it has one */
  H.everyCard = async (p, phases, label, pictures = true) => {
    for (const phase of phases) {
      const tall = await st(p, async ([phase, pictures, dress]) => {
        const c = document.getElementById("card"), s = __game.game.state, keep = s.q, was = s.phase, bad = [], wear = dress && eval(`(${dress})`); s.phase = phase; s.teams[0].result = phase === "reveal" ? false : null;
        for (const q of __game.questions) {
          s.q = pictures ? q : { ...q, image: "" }; wear?.(s, q, phase); __game.draw();
          if (pictures && q.image && await __game.real(q)) for (let i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 0)); const im = document.getElementById("pic"); if (im.classList.contains("on") && im.complete) { await im.decode().catch(() => {}); await new Promise((r) => setTimeout(r, 0)); break; } }
          const phone = Math.min(innerWidth, innerHeight) <= 390, foot = c.querySelector(".foot").getBoundingClientRect(), yes = c.querySelector(".opt.yes, .hung.truth")?.getBoundingClientRect(), box = c.getBoundingClientRect();
          /* on a phone the marking screen may scroll, but the right answer and the buttons must be in view */
          const okay = phone && phase !== "question" && foot.bottom <= box.bottom + 1 && (phase !== "reveal" || (yes.top >= box.top - 1 && yes.bottom <= foot.top + 1));
          if (c.scrollHeight - c.clientHeight > 1 && !okay) bad.push([c.scrollHeight - c.clientHeight, q.prompt.slice(0, 40), !!q.image, q.passage.length]);
        }
        s.q = keep; s.phase = was; s.teams[0].result = null; __game.draw(); return bad.sort((a, b) => b[0] - a[0]);
      }, [phase, pictures, dress?.toString()]);
      if (tall.length) problems.push(`${phase} ${label}: ${tall.length} too tall, worst ${JSON.stringify(tall.slice(0, 3))}`);
    }
  };
  /* the hardest card in the library: the longest passage and four long answers */
  H.longest = { image: "", passage: "William Trubridge was born in the U.K. He grew up on a boat and arrived in New Zealand when he was five. He trained in Italy, broke a world record in 2007 and dived 100 meters in 2010. Today he teaches free-diving in the Bahamas.", prompt: "True or False: The second conditional is for things that are unreal or unlikely to happen.", kind: "mc", options: ["the cooking demonstration", "red, gold, and green lanterns", "Has she done the pictures yet?", "in the Bahamas"], answer: "in the Bahamas" };

  /* choosing a unit on the start screen, as a teacher does; then `each` for it */
  const choose = async (p, u) => { await st(p, (u) => { __game.act("menu"); const s = document.getElementById("unit"); s.value = u; s.dispatchEvent(new Event("change", { bubbles: true })); }, u); await p.waitForFunction((u) => __game.opts.unit === u && !document.getElementById("start").disabled, u); };
  /* every unit opens, and every lesson in its list starts with one of its own questions */
  H.units = async () => {
    const p = await H.page({}, [640, 480]); let lessons = 0, wait = 0, few = 0;
    for (const u of share(units(root), part)) {
      await choose(p, u); wait += await st(p, () => __game.hidden.size); const all = await st(p, () => [...document.querySelectorAll("#lesson option")].map((o) => o.value)); if (all.length < 2) few++;
      for (const l of all) { await st(p, (v) => { __game.opts.lesson = v; __game.act("start"); }, l); await H.enter(p); const s = await H.S(p); assert(s.phase === "question" && (l === "all" || s.q.lesson === l || s.q.lesson.endsWith(l)), `${u} ${l}`); await st(p, () => { __game.act("menu"); }); lessons++; }
    }
    ok(`${share(units(root), part).length} units open and ${lessons} lesson choices start with their own questions (${few} units have only “All lessons”)`);
  };
  /* every question of every unit fits the card, without its picture (pictures only take room that is left) */
  H.cards = async (sizes = [[1366, 768], [1024, 768], [390, 844]]) => {
    const p = await H.page({ players: 4 }, sizes[0]); let n = 0;
    for (const u of share(units(root), part)) {
      await choose(p, u); await st(p, () => { __game.act("start"); }); await H.enter(p); await p.waitForFunction(() => __game.game?.state.phase === "question");
      for (const [w, h] of sizes) { await p.setViewportSize({ width: w, height: h }); await H.everyCard(p, cardPhases, `${u} ${w}x${h}`, false); } n += await st(p, () => __game.questions.length);
    }
    ok(`${n} questions fit at ${sizes.map((s) => s.join("x")).join(", ")}, with four teams, in every phase looked at: ${cardPhases.join(", ")}`);
  };
  H.leaks = async (p) => {
    const again = () => st(p, () => { __game.act("again"); __game.skipIntro(); __game.stage.advance(0.1); __game.stage.draw(); }).then(() => H.enter(p)), info = () => st(p, () => __game.stage.info()); await again(); const a = await info();
    for (let i = 0; i < 3; i++) { await again(); await p.waitForFunction(() => __game.game.state.phase === "question"); } const z = await info(); assert(z.geometries <= a.geometries && z.textures <= a.textures, JSON.stringify([a, z])); console.log("    drawing cost", JSON.stringify(z));
  };
  H.finish = async () => { assert.deepEqual(problems, []); assert.deepEqual([...new Set(bad)], []); ok("no errors, no missing files, nothing loaded from outside"); await b.close(); server.close(); };
  return H;
}
/* run(parts, name): starts one part and says how long it took */
const run = (parts, part) => (parts[part.replace(/-\d+of\d+$/, "")] || (() => Promise.reject(new Error(`unknown part; choose ${Object.keys(parts).join(", ")}`))))().then(() => { console.log(`    ${process.uptime().toFixed(0)} s`); process.exit(0); }, (e) => { console.error("FAILED", e.stack.split("\n").slice(0, 4).join("\n")); process.exit(1); });
module.exports = { harness, source, units, ok, run };
