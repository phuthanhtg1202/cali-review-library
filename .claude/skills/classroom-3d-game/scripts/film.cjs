/* A film strip of a game: the clock stands still, each step runs, then a picture is taken; all pictures land in one sheet.
   This is how movement is judged without watching a video: 6 to 12 steps of 0.1 to 0.3 seconds show whether a jump really springs.
   node film.cjs <repo-root> <game> <out.png> <width> <height> <quality 0-3> '<choices as JSON>' "step" "step" ...
     --cols=4   pictures in a row      --crop=0.55   keep only this part of the width (the world without the card)
   In a step you can use: G (window.__game), go(seconds), begin(), right(), wrong(), and any JavaScript.
   node film.cjs . lava-climb /tmp/jump.png 1280 720 1 '{"players":1}' "begin()" "right(); go(.2)" "go(.2)" "go(.2)" --cols=2 */
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".woff2": "font/woff2" };
const flag = (n, d) => { const a = process.argv.find((x) => x.startsWith(`--${n}=`)); return a ? +a.split("=")[1] : d; }, [root, game, out, w, h, quality, set, ...steps] = process.argv.slice(2).filter((x) => !x.startsWith("--"));
const pub = path.join(path.resolve(root), "public"), crop = flag("crop", 1), cols = flag("cols", Math.min(4, Math.ceil(Math.sqrt(steps.length))));
const server = http.createServer((q, r) => { const f = path.join(pub, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!f.startsWith(pub) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": T[path.extname(f)] || "text/plain" }); fs.createReadStream(f).pipe(r); });
server.listen(0, "127.0.0.1", async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +w, height: +h } }), seen = new Set(), W = Math.round(w * crop);
  p.on("pageerror", (e) => console.log("ERROR", e.stack.slice(0, 700))); p.on("console", (m) => { const t = m.text().slice(0, 1500); if (!/GPU stall|favicon|404/.test(t) && !seen.has(t)) { seen.add(t); console.log(t); } });
  await p.goto(`http://127.0.0.1:${server.address().port}/reviews/_3d/${game}/index.html?quality=${quality}`); await p.waitForFunction(() => window.__game, null, { timeout: 25000 });
  await p.evaluate((s) => {
    const G = window.G = __game; G.stage.loop(false); Object.assign(G.opts, s); G.act("menu"); window.go = (t, dt = 1 / 30) => G.stage.advance(t, dt);
    window.begin = () => { G.act("start"); G.skipIntro(); go(0.05); go(1); }; window.right = () => { const g = G.game; g.answer(g.state.q.answer); }; window.wrong = () => { const g = G.game; g.answer(g.state.q.options.find((o) => o !== g.state.q.answer)); };
  }, JSON.parse(set || "{}"));
  const shots = [];
  for (const [i, step] of steps.entries()) {
    await p.evaluate(async (j) => { await eval(`(async()=>{${j}\n})()`); }, step).catch((e) => console.log(`step ${i}: ${e.message.slice(0, 300)}`));
    await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => { G.stage.draw(); r(); }))); shots.push((await p.screenshot({ clip: { x: 0, y: 0, width: W, height: +h } })).toString("base64"));
  }
  const info = await p.evaluate(() => JSON.stringify(G.stage.info())), rows = Math.ceil(shots.length / cols), sheet = await b.newPage({ viewport: { width: W * cols, height: h * rows } });
  await sheet.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${W}px)">${shots.map((s) => `<img src="data:image/png;base64,${s}" style="display:block">`).join("")}`); await sheet.waitForFunction(() => [...document.images].every((i) => i.complete));
  await sheet.screenshot({ path: out }); console.log(info, `${out} ${W * cols}x${h * rows}`, Math.round(process.uptime()), "s"); await b.close(); process.exit(0);
});
