/* The review games menu on every unit page: exactly Team Joust, Lava Climb and Deep Dive; the 3D games open on that unit and lead
   back; Team Joust plays to the end. node test-menu.cjs <repo-root> [1of3 | part of a unit's name] [screenshot-folder] */
const http = require("http"), fs = require("fs"), path = require("path"), assert = require("assert"), { chromium } = require("playwright");
const { units } = require("./harness.cjs"), [root = ".", part = "1of1", shots] = process.argv.slice(2), pub = path.join(path.resolve(root), "public"), [k, n] = /^\d+of\d+$/.test(part) ? part.split("of").map(Number) : [1, 1], only = /^\d+of\d+$/.test(part) ? "" : part;
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".glb": "model/gltf-binary", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const page = (u) => (u === "ff6-unit1-art-project" ? "Book-6-Unit-1.html" : `reviews/${u}/index.html`);           // this unit is one file at the top
const server = http.createServer((q, r) => { const f = path.join(pub, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!f.startsWith(pub) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": T[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); });
server.listen(0, "127.0.0.1", async () => {
  const base = `http://127.0.0.1:${server.address().port}/`, b = await chromium.launch(), bad = []; let done = 0;
  for (const u of units(path.resolve(root)).filter((u) => u.includes(only)).filter((_, i) => i % n === k - 1)) {
    const p = await b.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion: "reduce" }), errors = [];
    p.on("pageerror", (e) => errors.push(e.message)); p.setDefaultTimeout(8000);
    try {
      await p.goto(`${base}${page(u)}#games`); const menu = p.locator(".frg .frg-choices"); await menu.waitFor();
      for (const [w, h] of [[1366, 768], [390, 844]]) {
        await p.setViewportSize({ width: w, height: h }); await p.waitForFunction(() => [...document.querySelectorAll(".frg-shot")].every((i) => (i.scrollIntoView({ block: "center" }), i.complete && i.naturalWidth === 640)));
        const m = await p.evaluate(() => { const g = document.createElement('canvas').getContext('2d'), light = (c) => { g.clearRect(0, 0, 1, 1); g.fillStyle = c; g.fillRect(0, 0, 1, 1); const [r, v, b] = [...g.getImageData(0, 0, 1, 1).data].map((x) => (x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * v + 0.0722 * b; }, contrast = (a, z) => { const [x, y] = [light(a), light(z)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
          return ({ games: [...document.querySelectorAll("[data-frg-start]")].map((x) => x.dataset.frgStart).join(), wide: Math.max(...[...document.querySelectorAll('.frg, .frg-banner')].map((e) => e.getBoundingClientRect().right)) - innerWidth,
          cards: [...document.querySelectorAll("[data-frg-start]")].map((x) => { const r = x.getBoundingClientRect(), i = x.querySelector("img").getBoundingClientRect(), s = getComputedStyle(x); return { w: r.width, in: i.left >= r.left && i.right <= r.right + 1, ratio: i.width / i.height, big: i.width / r.width, color: s.color, bg: s.backgroundColor, line: s.textDecorationLine, contrast: Math.min(...[...x.querySelectorAll("strong,small,strong .vi,small .vi")].map((e) => contrast(getComputedStyle(e).color, s.backgroundColor)), contrast(getComputedStyle(x.querySelector(".frg-chip")).color, getComputedStyle(x.querySelector(".frg-chip")).backgroundColor)), cut: [...x.querySelectorAll("strong,small")].some((e) => e.scrollWidth > e.clientWidth + 1) }; }) }); });
        assert.equal(m.games, "joust,lava,deep"); assert(m.wide <= 0, `${w}: the games are ${m.wide}px too wide`);
        for (const c of m.cards) assert(c.w > 180 && c.in && c.big > 0.7 && Math.abs(c.ratio - 8 / 5) < 0.03 && c.contrast >= 4.5 && c.line === "none" && c.color === "rgb(255, 255, 255)" && c.color !== c.bg && !c.cut, `${w}: a card is not right ${JSON.stringify(c)}`);
        if (shots) await p.locator(".frg").screenshot({ path: path.join(shots, `${u}-${w}.png`) });
      }
      await p.setViewportSize({ width: 1366, height: 768 });
      const lesson = await p.locator("[data-frg-scope] option").nth(1).getAttribute("value"), links = () => p.$$eval("a[data-frg-start]", (a) => a.map((x) => x.href.replace(location.origin, "")));
      const want = (more) => ["lava-climb", "deep-dive"].map((g) => `/reviews/_3d/${g}/index.html?unit=${u}${more}`);
      assert.deepEqual(await links(), want("")); await p.selectOption("[data-frg-scope]", lesson); assert.deepEqual(await links(), want(`&lesson=${lesson}`)); await p.selectOption("[data-frg-scope]", "all");
      /* Team Joust: two teams, three questions each, then the results and back to the menu */
      await p.click('[data-frg-start="joust"]'); await p.click('[data-frg-j-per="3"]'); await p.click("[data-frg-j-start]");
      for (let i = 0; i < 6; i++) { await p.locator("[data-frg-j-option]").first().click(); await p.click("[data-frg-j-next]"); }
      await p.locator(".frg-jrank").waitFor(); await p.click("[data-frg-j-back]"); await menu.waitFor();
      /* the 3D game's page is asked for, with this unit; its own tests play it */
      await p.route("**/_3d/**", (r) => r.fulfill({ contentType: "text/html", body: "ok" })); await p.click('a[data-frg-start="lava"]'); await p.waitForURL(`**${want("")[0]}`);
      assert.deepEqual(errors, []); done++;
    } catch (e) { bad.push(u); if (shots) await p.screenshot({ path: path.join(shots, `BAD-${u}.png`) }); console.log(`BAD ${u}: ${e.message.split("\n").slice(0, 3).join(" ").slice(0, 420)}`); }
    await p.close();
  }
  await b.close(); console.log(bad.length ? `FAILED: ${bad.length} units` : `ok  the three review games work on all ${done} unit pages (part ${part})`, Math.round(process.uptime()), "s"); process.exit(bad.length ? 1 : 0);
});
