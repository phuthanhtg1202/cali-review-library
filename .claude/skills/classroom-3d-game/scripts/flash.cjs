/* Can this game flash? Measures the light of the picture 15 times a second through its loudest moments. The rule (WCAG 2.3.1): no
   more than three flashes in any second over a quarter of the picture; a flash is a cell getting 10% lighter and then darker again,
   or the other way round. We stop at two, one under the rule. Two is not blinking: a big thing swimming past, or the camera going
   through the waves, also makes a place lighter and darker. "Biggest step" is the light of the whole picture from one look to the
   next: it must stay under 0.1, so the screen as a whole never flashes.
   node flash.cjs <repo-root> <game> '<choices as JSON>' "seconds: javascript" "seconds: javascript" ...     (the same words as film.cjs)
   Every place is the average of all its pixels (halved step by step), or moving patterns would count as flashes. To see that the check
   itself works, put `window.STROBE = 1` in a step: it adds a real strobe light and must say TOO MUCH.
   node flash.cjs . deep-dive '{"players":1}' "2: begin()" "4: right()" */
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright"), T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp" };
const [root, game, set, ...steps] = process.argv.slice(2), pub = path.join(path.resolve(root), "public");
http.createServer((q, r) => { const f = path.join(pub, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!f.startsWith(pub) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": T[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(0, "127.0.0.1", async function () {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 640, height: 360 } }); p.on("pageerror", (e) => { console.log("ERROR", e.message); process.exit(1); });
  await p.goto(`http://127.0.0.1:${this.address().port}/reviews/_3d/${game}/index.html?quality=2`); await p.waitForFunction(() => window.__game, null, { timeout: 30000 });
  const out = await p.evaluate(async ([set, steps]) => {
    const G = window.G = __game, c = document.querySelector("canvas"), k = document.createElement("canvas"), W = 26, H = 27, half = [2, 4, 6].map((n) => { const k = document.createElement("canvas"); k.width = Math.round(c.width / n); k.height = Math.round(c.height / n); return { k, x: k.getContext("2d") }; }); k.width = 48; k.height = H; const x = k.getContext("2d", { willReadFrequently: true }), out = [];
    G.stage.loop(false); Object.assign(G.opts, set); G.act("menu"); window.go = (t, dt = 1 / 30) => G.stage.advance(t, dt); window.begin = () => { G.act("start"); G.skipIntro(); go(0.05); go(0.1); }; window.right = () => G.game.answer(G.game.state.q.answer); window.wrong = () => G.game.answer(G.game.state.q.options.find((o) => o !== G.game.state.q.answer));
    for (const step of steps) {
      const [, sec, js] = step.match(/^\s*([\d.]+)\s*:([\s\S]*)$/); (0, eval)(`(()=>{${js}\n})()`); const cells = Array.from({ length: W * H }, () => ({ low: 9, high: -9, dir: 0, turns: [] })), mean = [];
      for (let i = 0; i < sec * 15; i++) {
        G.stage.advance(1 / 15, 1 / 30); G.stage.draw(); let from = c; for (const s of half) { s.x.drawImage(from, 0, 0, s.k.width, s.k.height); from = s.k; } x.drawImage(from, 0, 0, 48, H); if (window.STROBE && i % 4 < 2) { x.fillStyle = "rgba(255,255,255,.35)"; x.fillRect(0, 0, 48, H); } const d = x.getImageData(0, 0, W, H).data; let sum = 0;
        cells.forEach((q, n) => { const l = [0, 1, 2].reduce((a, j) => a + [0.2126, 0.7152, 0.0722][j] * (d[n * 4 + j] / 255) ** 2.2, 0); sum += l; q.low = Math.min(q.low, l); q.high = Math.max(q.high, l); if (q.dir <= 0 && l - q.low >= 0.1) { q.turns.push(i); q.dir = 1; q.high = q.low = l; } else if (q.dir >= 0 && q.high - l >= 0.1) { q.turns.push(i); q.dir = -1; q.high = q.low = l; } }); mean.push(sum / cells.length);
      }
      let worst = 0, area = 0, when = 0; for (let at = 0; at < sec * 15; at++) { const pairs = cells.map((q) => Math.floor(q.turns.filter((t) => t >= at && t < at + 15).length / 2)).sort((a, b) => b - a), quarter = pairs[Math.floor(cells.length / 4)]; if (quarter > worst) { worst = quarter; when = at / 15; } area = Math.max(area, pairs.filter((n) => n >= 2).length / cells.length); }
      out.push({ step: js.trim().slice(0, 60), flashes: worst, when: +when.toFixed(1), light: mean.map((m) => Math.round(m * 100)).join(" "), area: +area.toFixed(2), jump: +Math.max(...mean.map((m, i) => (i ? Math.abs(m - mean[i - 1]) : 0))).toFixed(3) });
    }
    return out;
  }, [JSON.parse(set || "{}"), steps]);
  let bad = 0; for (const o of out) { const no = o.flashes > 2 || o.jump >= 0.1; bad += no; console.log(`${no ? "TOO MUCH" : "ok      "} ${o.flashes} flashes a second over a quarter of the picture (from ${o.when} s); two or more on ${Math.round(o.area * 100)}% of it; biggest step ${o.jump}   ${o.step}`); if (no || process.env.LIGHT) console.log("   light of the picture, 15 a second: " + o.light); }
  console.log(`${process.uptime().toFixed(0)} s`); process.exit(bad ? 1 : 0);
});
