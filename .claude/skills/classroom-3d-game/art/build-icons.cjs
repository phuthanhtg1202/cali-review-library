/* Photographs the power-ups of Lava Climb for the buttons, so the icon and the thing on the ledge are the same.
   node build-icons.cjs <repo-root>   writes public/reviews/_3d/lava-climb/art/power-*.webp */
const http = require("http"), fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const pub = path.join(path.resolve(process.argv[2]), "public"), out = path.join(pub, "reviews/_3d/lava-climb/art"), T = { ".js": "text/javascript", ".html": "text/html" };
const page = `<!doctype html><script type="importmap">{"imports":{"three":"/reviews/_3d/vendor/three.js"}}</script><script type="module">
import * as THREE from "three"; import { POWERS, powerShape, powerMaterial } from "/reviews/_3d/lava-climb/powers.js"; import { air } from "/reviews/_3d/lava-climb/shading.js";
const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }), S = 256; r.setSize(S, S); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 0.62; air.lavaY.value = -40; air.fogNear.value = 900; air.fogFar.value = 1000;
const s = new THREE.Scene(), room = new THREE.Scene(); s.fog = new THREE.Fog("#fff", 900, 1000); room.background = new THREE.Color("#55688c"); const lamp = new THREE.Mesh(new THREE.BoxGeometry(6, 0.2, 3), new THREE.MeshBasicMaterial({ color: new THREE.Color(12, 12, 12) })); lamp.position.set(-2, 5, 3); room.add(lamp);
const env = new THREE.PMREMGenerator(r).fromScene(room, 0.04).texture, sun = new THREE.DirectionalLight("#fff4de", 2.6), rim = new THREE.DirectionalLight("#9cc4ff", 2); sun.position.set(-3, 5, 6); rim.position.set(4, 3, -4); s.add(sun, rim, new THREE.HemisphereLight("#ffffff", "#8a6f80", 0.7));
const c = new THREE.PerspectiveCamera(20, 1, 0.1, 50), mat = powerMaterial(env), shots = {}; window.shots = shots;
for (const k of Object.keys(POWERS)) { const m = new THREE.Mesh(powerShape(k), mat); m.rotation.set(0.12, -0.38, 0); s.add(m); const b = new THREE.Box3().setFromObject(m), o = b.getCenter(new THREE.Vector3()), z = b.getSize(new THREE.Vector3()); c.position.set(o.x, o.y, o.z + Math.max(z.x, z.y) / 2 / Math.tan(Math.PI / 18) * 1.02 + z.z / 2); c.lookAt(o); r.render(s, c); shots[k] = r.domElement.toDataURL("image/webp", 0.92); s.remove(m); }
window.done = 1;</script>`;
const server = http.createServer((q, a) => { if (q.url === "/") { a.writeHead(200, { "content-type": "text/html" }); return a.end(page); } const f = path.join(pub, q.url); if (!f.startsWith(pub) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); } a.writeHead(200, { "content-type": T[path.extname(f)] || "text/plain" }); fs.createReadStream(f).pipe(a); });
server.listen(0, "127.0.0.1", async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on("pageerror", (e) => { console.error(e.message); process.exit(1); }); p.on("console", (m) => m.type() === "error" && !/404/.test(m.text()) && console.log(m.text().slice(0, 900)));
  await p.goto(`http://127.0.0.1:${server.address().port}/`); await p.waitForFunction(() => window.done, null, { timeout: 30000 });
  for (const [k, d] of Object.entries(await p.evaluate(() => window.shots))) { const buf = Buffer.from(d.split(",")[1], "base64"); fs.writeFileSync(path.join(out, `power-${k}.webp`), buf); console.log(k, buf.length); }
  await b.close(); process.exit(0);
});
