/* Inside the volcano: pillars of black rock, ledges that dip when someone lands, a floor of lava that heaves and spits,
   smoke and light from the opening, and at the top grass, sky and a flag. Everything is made here in code from three small
   pictures (rock, bumps, flow) and the four sculpted climbers. */
import * as THREE from "three";
import { clear } from "../lib/stage.js";
import { still } from "../lib/motion.js";
import { createParticles } from "../lib/particles.js";
import { createFriend, friendFile, FRIENDS } from "../lib/friends.js";
import { scenes } from "./scenes.js";
import { createPowers, bubbleMaterial } from "../lib/powers.js";
import { POWERS } from "./powers.js";
import { COLORS } from "../lib/shell.js";
import { itemAt } from "./rules.js";
import { air, volcanic, HEAD } from "./shading.js";

export const STEP = 2.2, LANE = 2.55;
const R = 11.5, V3 = THREE.Vector3, TAU = Math.PI * 2;
const wallZ = (x) => R - Math.sqrt(R * R - x * x);
const noise = (a, b = 0) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
const smooth = (a, b, x) => { const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lump = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = smooth(0, 1, x - i), g = smooth(0, 1, y - j); return THREE.MathUtils.lerp(THREE.MathUtils.lerp(noise(i, j), noise(i + 1, j), f), THREE.MathUtils.lerp(noise(i, j + 1), noise(i + 1, j + 1), f), g); };

/* the pictures and the four friends are loaded once and used in every game */
let kit = null;
export async function loadKit(renderer) {
  if (kit) return kit;
  const T = new THREE.TextureLoader(), G = new THREE.GLTFLoader();
  const [rock, bumps, flow, ...friends] = await Promise.all([...["rock", "bumps", "flow"].map((n) => T.loadAsync(new URL(`../art/${n}.webp`, import.meta.url).href)), ...FRIENDS.map((n) => G.loadAsync(friendFile(n)))]);
  rock.colorSpace = THREE.SRGBColorSpace;
  for (const t of [rock, bumps, flow]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.keep = true; t.anisotropy = 4; }
  /* what shiny things reflect: blue light from the opening above, fire below */
  const room = new THREE.Scene(); room.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: "varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: "varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = mix(vec3(.10,.07,.10), vec3(1.7,2.1,2.9), smoothstep(.55,.95,y)); c = mix(c, vec3(2.6,.62,.10), smoothstep(-.15,-.8,y)); gl_FragColor = vec4(c, 1.); }" })));
  const p = new THREE.PMREMGenerator(renderer), env = p.fromScene(room, 0.03).texture; env.keep = true; p.dispose(); clear(room);
  const climbers = friends.map((g, i) => { g.model = g.scene; const c = createFriend(g, { seed: i + 1, paint: volcanic, scenes }); c.group.traverse((o) => { if (o.geometry) o.geometry.keep = true; if (o.material) o.material.keep = true; }); return c; });
  return (kit = { rock, bumps, flow, env, climbers });
}

/* rock: the picture for colour, the bumps for light, and fire in the cracks where the lava is near */
function rockMaterial({ glow = 1, side = THREE.FrontSide, moss = 0 } = {}) {
  return volcanic(new THREE.MeshStandardMaterial({ map: kit.rock, normalMap: kit.bumps, vertexColors: true, roughness: 0.93, envMapIntensity: 0.35, side, normalScale: new THREE.Vector2(1.15, 1.15) }), (s) => {
    s.uniforms.uGlow = { value: glow }; s.uniforms.uMoss = { value: moss };
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uGlow, uMoss;")
      .replace("#include <normal_fragment_maps>", "vec3 bump = texture2D(normalMap, vNormalMapUv).xyz; { vec2 b = (bump.xy * 2. - 1.) * normalScale; normal = normalize(tbn * vec3(b, 1.)); }")
      .replace("#include <emissivemap_fragment>", `{ float h = worldY(vViewPosition) - uLavaY, c = bump.z, near = exp(-max(h, 0.) * .85), beat = .8 + .2 * sin(uTime * .9 + h * 1.4 + vMapUv.x * 5.);
        diffuseColor.rgb *= mix(1., .55, near); totalEmissiveRadiance += (mix(vec3(2.6,.40,.03), vec3(.10,.75,1.5), uCold) * pow(c, 3.) * near * 1.9 + mix(vec3(1.,.12,.01), vec3(.05,.22,.45), uCold) * near * near * .16) * uHeat * beat * uGlow; }`);
  }, "rock");
}

/* one six-sided pillar with a worn edge; pushes its corners into `out` */
function pillar(out, cx, cz, r, top, len, seed, tone) {
  const turn = 0.05 * (noise(seed, 3) - 0.5), ring = (rr, y, j = 0) => Array.from({ length: 6 }, (_, k) => { const a = (k + 0.5) * TAU / 6 + turn; return [cx + Math.cos(a) * rr * (1 + j * (noise(seed, k) - 0.5)), y + j * (noise(k, seed) - 0.5) * 0.7, cz + Math.sin(a) * rr * (1 + j * (noise(seed + 9, k) - 0.5))]; });
  const rows = [ring(r * 0.88, top), ring(r, top - r * 0.13), ring(r * 0.985, top - len * 0.6, 0.05), ring(r * 0.93, top - len, 0.25)], off = noise(seed, 8) * 3;
  const tri = (a, b, c, up, shade) => { for (const p of [a, b, c]) { out.pos.push(...p); out.uv.push(...(up ? [p[0] / 2.6 + off, p[2] / 2.6 + off] : [(Math.atan2(p[2] - cz, p[0] - cx) * r) / 2.6 + off, p[1] / 2.6 + off])); const k = shade * (up ? 1.18 : 1 - 0.5 * Math.min(1, Math.max(0, (top - p[1]) / len))) * tone; out.col.push(k, k * 0.98, k * 0.96); } };
  for (let k = 0; k < 6; k++) { const n = (k + 1) % 6; tri([cx, top + 0.005, cz], rows[0][n], rows[0][k], true, 1.1); for (let q = 0; q < 3; q++) { tri(rows[q][k], rows[q][n], rows[q + 1][k], q === 0, 1); tri(rows[q][n], rows[q + 1][n], rows[q + 1][k], q === 0, 1); } tri([cx, top - len - 0.12, cz], rows[3][k], rows[3][n], false, 0.6); }
}
const solid = (out) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(out.pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(out.uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(out.col, 3)); g.computeVertexNormals(); return g; };

function ledgeShape(seed) {
  const out = { pos: [], uv: [], col: [] }, r = 0.37, cols = []; let n = 0;
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    const x = (i + (j & 1) * 0.5) * r * 1.732, z = j * r * 1.5, d = Math.hypot(x / 1.12, (z + 0.05) / 1.02); n++;
    if (d > 1 + noise(seed, n) * 0.12) continue;
    const edge = smooth(0.55, 1, d), back = smooth(0.7, -1, z);
    const top = -edge * (0.03 + noise(seed + 2, n) * 0.22 * (z > 0.3 || Math.abs(x) > 0.7 ? 1 : 0)), len = 0.32 + back * 0.75 + noise(seed + 5, n) * 0.42;
    cols.push({ x, z, top, len, r }); pillar(out, x, z, r, top, len, seed * 40 + n, 0.86 + noise(n, seed) * 0.28);
  }
  const g = solid(out); g.userData.cols = cols; return g;             // the pillars it is made of, for when it breaks
}

function wallShape(top) {
  /* half a crater of broken pillars; its two ends open outwards like a canyon, so the camera never sees an edge */
  const W = 0.98, cols = 60, fine = 27, pos = [], uv = [], col = [], rows = Math.ceil((top + 22) / 0.8), c = new THREE.Color(), low = new THREE.Color("#7a5a52"), high = new THREE.Color("#c9bcc0");
  const place = (s, y, push) => { const a = s / R, cap = 1.95, e = Math.max(0, Math.abs(a) - cap), aa = Math.sign(a) * Math.min(Math.abs(a), cap), rr = R + push; return [Math.sin(aa) * rr + Math.sign(a) * e * R * 0.98, y, R - Math.cos(aa) * rr + e * R * 0.2]; };
  const out = (cx, y) => { const k = Math.floor((y + noise(cx, 1) * 5) / (2.2 + noise(cx, 2) * 3.4)), rough = smooth(0.52, 0.72, lump(cx * 0.13 + 7, y * 0.12)); return { push: 1.5 * (lump(cx * 0.21, y * 0.09) - 0.45) + (noise(cx, k) - 0.35) * 0.95 * (1 - rough * 0.6) + 0.25, rough, k }; };
  const rim = (cx) => top - 0.75 - noise(cx, 77) * 0.5 + (Math.abs(cx * W) > 7 ? noise(cx, 5) * -1.2 : 0);
  const quad = (A, B, C, D, ua, ub, ya, yb, k) => { for (const [p, u, y] of [[A, ua, ya], [B, ub, ya], [C, ua, yb], [B, ub, ya], [D, ub, yb], [C, ua, yb]]) { pos.push(...p); uv.push(u / 3.1, y / 3.1); const h = THREE.MathUtils.clamp(y / top, 0, 1); c.copy(low).lerp(high, h).multiplyScalar(k * 1.35); col.push(c.r, c.g, c.b); } };
  for (let i = -cols; i < cols; i++) {
    const s = i * W, lid = rim(i), near = Math.abs(i + 0.5) < fine, side = near ? [0, 0.27, 0.73, 1] : [0, 1], deep = near ? [0.3, 0, 0, 0.3] : [0, 0.3];
    for (let j = 0; j < rows; j++) {
      const y0 = -14 + j * 0.8, y1 = Math.min(lid, y0 + 0.8); if (y0 >= lid) break;
      const a = out(i, y0 + 0.3), b = out(i, y0 + 1.2), nx = out(i + 1, y0 + 0.3);
      const J = (u, y) => (lump((s + u) * 1.4, y * 1.4) - 0.5) * (0.12 + a.rough * 0.75);
      for (let q = 0; q < side.length - 1; q++) { const u0 = side[q] * W, u1 = side[q + 1] * W, P = (u, d, y) => place(s + u, y, a.push + d + J(u, y)); quad(P(u0, deep[q], y0), P(u1, deep[q + 1], y0), P(u0, deep[q], y1), P(u1, deep[q + 1], y1), s + u0 + a.k * 0.7, s + u1 + a.k * 0.7, y0, y1, (q === 1 ? 1 : 0.8) * (0.86 + noise(i, a.k) * 0.28)); }
      const P0 = place(s + W, y0, a.push + 0.3 + J(W, y0)), P1 = place(s + W, y1, a.push + 0.3 + J(W, y1)), jj = (y) => (lump((s + W) * 1.4, y * 1.4) - 0.5) * (0.12 + nx.rough * 0.75), Q0 = place(s + W, y0, nx.push + 0.3 + jj(y0)), Q1 = place(s + W, y1, nx.push + 0.3 + jj(y1));
      quad(P0, Q0, P1, Q1, s, s + nx.push - a.push, y0, y1, 0.55);
      if (b.k !== a.k || y1 === lid) { const np = y1 === lid ? a.push + 3 : b.push, A = place(s, y1, a.push + J(0, y1)), B = place(s + W, y1, a.push + J(W, y1)), C = place(s, y1, np + 0.1), D = place(s + W, y1, np + 0.1); quad(A, B, C, D, s, s + W, y1, y1 + np - a.push, np > a.push ? 1.35 : 0.45); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}

/* the meadow around the opening: a rounded grassy lip, then hills far away */
const lipZ = (x) => wallZ(Math.min(Math.abs(x), 9)) + 2.35 - smooth(3, 9, Math.abs(x)) * 2.2 + (lump(x * 0.9 + 4, 2) - 0.5) * 0.35;
const hill = (x, back) => (lump(x * 0.11 + 3, back * 0.12) - 0.4) * 0.9 * smooth(1.5, 8, back) + smooth(9, 26, back) * (lump(x * 0.10 + 2, back * 0.09) - 0.55) * 4 + smooth(30, 80, back) * (Math.abs(lump(x * 0.06 + 9, back * 0.05) - 0.5) * -30 + 11 + lump(x * 0.3, back * 0.2) * 3) + (lump(x * 0.8, back * 0.8) - 0.5) * 0.1 * smooth(0.5, 2.5, back);
function meadowShape(top) {
  const prof = [[9, -1.3], [2.6, -1.0], [0.9, -0.56], [0.2, -0.36], [0, -0.2], [0.1, -0.06], [0.4, 0]]; for (let b = 1; b < 90; b *= 1.13) prof.push([b, 0]);
  const xs = Array.from({ length: 141 }, (_, i) => { const t = i / 70 - 1; return Math.sign(t) * (Math.abs(t) * 12 + Math.abs(t) ** 4 * 80); }), pos = [], col = [], idx = [], c = new THREE.Color(), n = xs.length;
  prof.forEach(([b, y], j) => xs.forEach((x) => { const w = (lump(x * 1.3, j * 0.7) - 0.5) * 0.28 * (j < 7 && j > 0 ? 1 : 0); pos.push(x, top + y + (y === 0 ? hill(x, b) : w * 0.5), lipZ(x) - b + w); const far = smooth(12, 50, b); c.set(j < 3 ? "#5a463e" : j < 4 ? "#6b5a34" : "#5c9a34").lerp(new THREE.Color("#3f7f3a"), lump(x * 0.6, b * 0.6) * 0.7).lerp(new THREE.Color(lump(x * 0.5, b * 0.4) > 0.55 ? "#8aa3b8" : "#5f86a6"), j > 6 ? far * 0.9 : 0); if (j < 4) c.multiplyScalar(0.7); col.push(c.r, c.g, c.b); }));
  for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; idx.push(a, a + 1, a + n, a + 1, a + n + 1, a + n); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

export function createWorld(stage, { height, players, who = 0 }) {
  const root = new THREE.Group(), top = height * STEP, { scene, sun } = stage, quiet = still();
  scene.add(root); scene.environment = kit.env; scene.environmentIntensity = 0.5; air.topY.value = top;
  const lane = (i) => (i - (players - 1) / 2) * LANE;
  const spot = (i, step) => {
    if (step >= height) { const x = lane(i) * 0.86; return new V3(x, top + 0.02, lipZ(x) - 1.0); }
    const x = lane(i) + (players === 1 ? 1.0 : 0.3) * (step % 2 ? 1 : -1);
    return new V3(x, step * STEP, wallZ(x) + 1.3);
  };

  /* light: sun falling through the opening, cool light from behind so everyone has a bright edge */
  sun.color.set("#ffe9c4"); sun.intensity = 4.2; const S = sun.shadow.camera; S.left = -11; S.right = 11; S.top = 11; S.bottom = -11; S.near = 1; S.far = 50; S.updateProjectionMatrix();
  const back = new THREE.DirectionalLight("#86b4ff", 2.4), sky = new THREE.HemisphereLight("#a9c0f5", "#4a2018", 1.5); back.position.set(5, 9, -7); root.add(back, back.target, sky);

  const wall = new THREE.Mesh(wallShape(top), rockMaterial({ side: THREE.DoubleSide })); wall.receiveShadow = true; root.add(wall);
  const behind = new THREE.Mesh(new THREE.CylinderGeometry(R + 3.4, R + 3.4, top + 20, 40, 1, true, Math.PI * 0.5, Math.PI), new THREE.MeshBasicMaterial({ color: "#0d0608", side: THREE.DoubleSide, fog: false })); behind.position.set(0, top - 1.05 - (top + 20) / 2, R); root.add(behind);
  const meadow = new THREE.Mesh(meadowShape(top), volcanic(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, envMapIntensity: 0.25, side: THREE.DoubleSide }), null, "plain")); meadow.receiveShadow = meadow.castShadow = true; root.add(meadow);

  /* ledges: each one can dip, shake, fall and grow back */
  const kinds = [1, 2, 3, 4].map(ledgeShape), rockMat = rockMaterial({ glow: 0.8 }), ledges = [], meshes = kinds.map((g) => new THREE.InstancedMesh(g, rockMat, Math.ceil(players * height / 4) + 1)), used = [0, 0, 0, 0];
  for (let i = 0; i < players; i++) for (let k = 0; k < height; k++) { const v = (i * height + k) % 4; ledges.push({ i, k, mesh: meshes[v], cols: kinds[v].userData.cols, n: used[v]++, at: spot(i, k), turn: (noise(i, k) - 0.5) * 0.7 + (noise(k, i) > 0.5 ? 0 : 0), size: (players > 1 ? 0.84 : 0.98) + noise(k, i + 4) * 0.08, y: 0, vy: 0, rx: 0, vx: 0, rz: 0, vz: 0, slide: 0, state: "still" }); }
  meshes.forEach((m, v) => { m.count = used[v]; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; root.add(m); });
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new V3(), O = new V3();
  function setLedge(l) { E.set(l.rx, l.turn, l.rz, "YXZ"); M.compose(P.copy(l.at).add(O.set(0, l.y, -l.slide)), Q.setFromEuler(E), O.setScalar(l.size)); l.mesh.setMatrixAt(l.n, M); l.mesh.instanceMatrix.needsUpdate = true; }
  ledges.forEach(setLedge);
  const ledgeAt = (i, k) => ledges[i * height + k];

  /* grass on the rim and, more and more, on the ledges near the sky; small flowers */
  const blade = new THREE.BufferGeometry(); blade.setAttribute("position", new THREE.Float32BufferAttribute([-0.028, 0, 0, 0.028, 0, 0, -0.02, 0.5, 0, 0.02, 0.5, 0, 0, 1, 0], 3)); blade.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 0.35, 0, 1, 0.35, 0, 1, 0.35, 0, 1, 0.35, 0, 1, 0.35], 3)); blade.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
  const grassMat = volcanic(new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTime; varying float vUp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvUp = position.y; { vec4 o = instanceMatrix * vec4(0.,0.,0.,1.); float w = sin(uTime * 1.7 + o.x * 1.3 + o.z) * .5 + sin(uTime * 3.1 + o.x * 3.) * .2; transformed.x += position.y * position.y * w * .35; transformed.z += position.y * position.y * .3; }"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vUp;").replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb *= .35 + .95 * vUp;"); }, "grass");
  const tufts = [], tone = new THREE.Color();
  for (let n = 0; n < 2600; n++) { const x = (noise(n, 1) - 0.5) * 26, b = 0.02 + noise(n, 2) ** 2 * 7; tufts.push([x, top + hill(x, b) - 0.02, lipZ(x) - b - 0.08, 0.16 + noise(n, 3) * 0.26]); }
  for (let n = 0; n < 700; n++) { const x = (noise(n, 41) - 0.5) * 24; tufts.push([x, top - 0.12 - noise(n, 42) * 0.08, lipZ(x) + 0.03, 0.18 + noise(n, 43) * 0.4, null, 2.5]); }
  ledges.forEach((l) => { const g = smooth(0.45, 1, l.k / height); for (let n = 0; n < g * 46; n++) { const a = noise(n, l.n + 5) * TAU, r = 0.62 + noise(l.k, n) * 0.36; tufts.push([l.at.x + Math.cos(a) * r, l.at.y - 0.1, l.at.z + Math.sin(a) * r * 0.9, 0.1 + noise(n, l.k) * 0.17, l]); } });
  const grass = new THREE.InstancedMesh(blade, grassMat, tufts.length); const tuftMatrix = (t, n) => M.compose(P.set(t[0], t[1], t[2]), Q.setFromEuler(E.set(t[5] ?? 0, (noise(n, 6) - 0.5) * 1.6, 0)), O.set(1.2, t[3], 1));
  tufts.forEach((t, n) => { grass.setMatrixAt(n, tuftMatrix(t, n)); grass.setColorAt(n, tone.set("#6fbf2f").lerp(new THREE.Color("#d4e157"), noise(n, 7) * 0.55).lerp(new THREE.Color("#2f7d32"), noise(n, 8) * 0.4)); }); grass.frustumCulled = false; grass.receiveShadow = true; root.add(grass);
  const petal = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), volcanic(new THREE.MeshLambertMaterial(), null, "plain"), 90); for (let n = 0; n < 90; n++) { const x = (noise(n, 11) - 0.5) * 17, b = 0.15 + noise(n, 12) * 5; petal.setMatrixAt(n, M.compose(P.set(x, top + hill(x, b) + 0.2 + noise(n, 13) * 0.12, lipZ(x) - b), Q.identity(), O.set(0.075, 0.045, 0.075))); petal.setColorAt(n, tone.set(["#ffffff", "#ffd54a", "#ff7eb0", "#b48bff"][n % 4])); } root.add(petal);

  /* round trees on the hills */
  const leaf = (() => { const p = [], n = [], c = [], d = new V3(), u = new V3(), v = new V3(), q = new V3();
    for (let i = 0; i < 230; i++) { const y = 1 - 2 * (i + 0.5) / 230, a = i * 2.39996, r = Math.sqrt(1 - y * y), k = 0.80 + noise(i, 31) * 0.3; d.set(Math.cos(a) * r, y, Math.sin(a) * r); u.set(noise(i, 1) - 0.5, noise(i, 2) - 0.5, noise(i, 3) - 0.5).cross(d).normalize(); v.crossVectors(d, u).addScaledVector(d, noise(i, 4) * 0.9).normalize(); const s = 0.17 + noise(i, 5) * 0.1, light = 0.62 + 0.5 * noise(i, 6);
      for (const [x, z] of [[-1, 0], [0, -0.6], [1, 0], [-1, 0], [1, 0], [0, 0.6]]) { q.copy(d).multiplyScalar(k).addScaledVector(u, x * s).addScaledVector(v, z * s); p.push(q.x, q.y, q.z); n.push(d.x, d.y, d.z); c.push(light, light, light); } }
    const core = new THREE.IcosahedronGeometry(0.8, 2).attributes.position; for (let i = 0; i < core.count; i++) { d.fromBufferAttribute(core, i); p.push(d.x, d.y, d.z); d.normalize(); n.push(d.x, d.y, d.z); c.push(0.4, 0.4, 0.4); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); return g; })();
  const trees = new THREE.InstancedMesh(leaf, volcanic(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), (s) => { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;"); }, "leaf"), 150), trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.16, 1, 7), volcanic(new THREE.MeshLambertMaterial({ color: "#6a4630" }), null, "plain"), 50);
  for (let n = 0; n < 50; n++) { const x = (noise(n, 21) - 0.5) * 70, b = 7 + noise(n, 22) * 26, y = top + hill(x, b), z = lipZ(x) - b, s = 0.8 + noise(n, 23) * 0.9; trunks.setMatrixAt(n, M.compose(P.set(x, y + 0.4 * s, z), Q.identity(), O.set(s, s * 1.2, s))); for (let q = 0; q < 3; q++) { trees.setMatrixAt(n * 3 + q, M.compose(P.set(x + (noise(n, q) - 0.5) * s * 1.1, y + s * (1.35 + q * 0.42), z + (noise(q, n) - 0.5) * s * 0.7), Q.setFromEuler(E.set(0, n + q, 0)), O.setScalar(s * (0.95 - q * 0.2)))); trees.setColorAt(n * 3 + q, tone.set("#3f8f34").lerp(new THREE.Color(noise(n, 24) > 0.7 ? "#e8a33a" : "#7cc04a"), noise(n, 25 + q) * 0.7)); } }
  trees.frustumCulled = trunks.frustumCulled = false; root.add(trees, trunks);

  /* flag: cloth that moves like cloth */
  const poleX = Math.max(2.5, players * LANE / 2 + 0.35), pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 3.6, 12), volcanic(new THREE.MeshStandardMaterial({ color: "#e9dcc2", roughness: 0.5 }), null, "plain")), knob = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), volcanic(new THREE.MeshStandardMaterial({ color: "#ffc53a", metalness: 0.8, roughness: 0.25 }), null, "plain"));
  pole.position.set(poleX, top + 1.75, lipZ(poleX) - 1.15); knob.position.copy(pole.position).add(new V3(0, 1.85, 0)); pole.castShadow = true;
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.15, 26, 12).translate(-0.95, 0, 0), volcanic(new THREE.MeshStandardMaterial({ color: "#ff4a26", side: THREE.DoubleSide, roughness: 0.75 }), (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTime;\nfloat wave(vec2 p){ return sin(p.x * 3.4 + uTime * 4.2) * .13 + sin(p.x * 6.3 + p.y * 2.2 + uTime * 6.) * .05; }").replace("#include <beginnormal_vertex>", "vec3 objectNormal; { float d = -position.x, e = .02; objectNormal = normalize(vec3((wave(position.xy + vec2(e,0.)) - wave(position.xy)) / -e * min(1., d), 0., 1.)); }").replace("#include <begin_vertex>", "vec3 transformed = position; { float d = -position.x; transformed.z += wave(position.xy) * min(1., d * 1.2); transformed.y -= d * d * .07; }"); s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>"); }, "cloth"));
  cloth.position.copy(pole.position).add(new V3(-0.04, 1.08, 0)); cloth.castShadow = true; root.add(pole, knob, cloth);

  /* the sky behind it all */
  const heaven = new THREE.Mesh(new THREE.SphereGeometry(170, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { flow: { value: kit.flow }, uTime: air.time }, vertexShader: "varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `uniform sampler2D flow; uniform float uTime; varying vec3 d; void main(){ vec3 n = normalize(d); float y = n.y; vec3 c = mix(vec3(.98,.80,.62), vec3(.36,.62,.95), smoothstep(-.02,.22,y)); c = mix(c, vec3(.12,.32,.75), smoothstep(.15,.8,y));
      vec2 p = vec2(atan(n.x, -n.z) * 1.1, y * 2.6) ; float a = texture2D(flow, p * .55 + vec2(uTime * .003, 0.)).r, b = texture2D(flow, p * 1.4 + vec2(uTime * .005, .3)).r, m = smoothstep(.50, .74, a * .72 + b * .36) * smoothstep(-.02,.1,y) * smoothstep(.9,.35,y); float lit = smoothstep(.2, .8, texture2D(flow, p * .55 + vec2(uTime * .003, .035)).r); c = mix(c, mix(vec3(1.5,1.42,1.34), vec3(.80,.76,.86), lit * .8), m * .92);
      vec3 s = normalize(vec3(-.50,.42,-.76)); float k = max(dot(n, s), 0.); c += vec3(1.,.72,.42) * (pow(k, 900.) * 9. + pow(k, 22.) * .45); c = mix(c, vec3(.035,.016,.014), smoothstep(-.03, -.09, y)); gl_FragColor = vec4(c * 1.12, 1.); }` })); heaven.position.y = top - 6; heaven.renderOrder = -5; root.add(heaven);

  /* lava: thick, heavy, bright under a dark skin that tears */
  const rings = Array.from({ length: 5 }, () => new THREE.Vector4(0, 0, 99, 0)); let ringAt = 0;
  const flowTime = { value: 0 };                                       // the lava has its own clock: ice stops it
  const lavaMat = new THREE.ShaderMaterial({
    uniforms: { flow: { value: kit.flow }, rings: { value: rings }, uLavaY: air.lavaY, uCold: air.cold, uTime: flowTime, uHeat: air.heat, uTopY: air.topY, uFogHot: air.fogHot, uFogCool: air.fogCool, uFogNear: air.fogNear, uFogFar: air.fogFar },
    vertexShader: `uniform float uTime, uHeat, uCold; uniform vec4 rings[5]; varying vec3 w; varying float lift; varying vec3 vP;
      float swell(vec2 p){ float h = (sin(p.x * .55 + uTime * .7) + sin(p.y * .7 - uTime * .55 + p.x * .3) + sin((p.x + p.y) * 1.25 + uTime * 1.1) * .4) * .10 * (.5 + uHeat * .5); for (int i = 0; i < 5; i++){ float d = distance(p, rings[i].xy), t = rings[i].z; h += rings[i].w * exp(-t * 1.5) * exp(-abs(d - t * 3.2) * 1.1) * cos((d - t * 3.2) * 3.6); } return h; }
      void main(){ vec4 q = modelMatrix * vec4(position, 1.); lift = swell(q.xz) * (1. - .75 * uCold); q.y += lift; w = q.xyz; vec4 m = viewMatrix * q; vP = -m.xyz; gl_Position = projectionMatrix * m; }`,
    fragmentShader: `uniform sampler2D flow; varying vec3 w; varying float lift; varying vec3 vP; ${HEAD}
      void main(){ vec2 p = w.xz * .085; float t = uTime * .011; vec2 d1 = texture2D(flow, p * .6 + vec2(t, -t * .7)).rb - .5; vec2 q = p + d1 * .16 + vec2(t * 1.3, t * .4);
        vec3 A = texture2D(flow, q).rgb, B = texture2D(flow, q * 2.3 - vec2(t * 1.1, -t * .8)).rgb; float plate = A.g * .72 + B.g * .42, cloud = A.r * .65 + B.r * .35;
        float crust = smoothstep(.09, .27, plate - (cloud - .5) * .38 - lift * .5 - (uHeat - 1.) * .13);
        float hot = 1. - crust; vec3 fire = mix(vec3(.95,.07,.004), vec3(2.1,.34,.015), hot); fire = mix(fire, vec3(2.4,.60,.04), smoothstep(.80, 1.15, hot + (cloud - .5) * .5));
        vec3 skin = mix(vec3(.050,.022,.020), vec3(.17,.045,.025), B.b) * (.4 + 1.1 * A.b); skin += vec3(.85,.07,.004) * smoothstep(.62, .12, plate) * .55; skin += vec3(.05,.06,.09) * smoothstep(.45,.8,B.b);
        vec3 c = mix(fire, skin, crust * .93) * (.80 + .14 * uHeat); float edge = length(vec2(w.x, w.z - 11.5)); c += vec3(2.2,.40,.03) * smoothstep(9.8, 11.6, edge) * step(w.z, 14.) * .5;
        if (uCold > .003) { float vein = smoothstep(.30, .0, plate), frost = smoothstep(.42, .75, B.b * .6 + A.r * .5); vec3 ice = mix(vec3(.030,.085,.15), vec3(.11,.27,.40), A.b) + vec3(.10,.95,1.7) * vein * .85 + vec3(.55,.75,.85) * frost * .55; float reach = smoothstep(0., 1., uCold * 1.7 - cloud * .7); c = mix(c, ice, reach); }
        float d = length(vP); c = mix(c, mix(uFogHot, vec3(.03,.10,.20), uCold) * 1.9, .75 * smoothstep(uFogNear * .8, uFogFar * 1.1, d)); gl_FragColor = vec4(c, 1.); }`,
  });
  const lava = new THREE.Mesh(new THREE.PlaneGeometry(90, 60, 130, 100).rotateX(-Math.PI / 2), lavaMat); lava.position.z = 26; lava.frustumCulled = false; root.add(lava);
  const ICE = new THREE.Color("#4fb8ff");
  const lamp = new THREE.PointLight("#ff6a1c", 60, 16, 1.7); root.add(lamp);

  /* slow bubbles that swell and burst */
  const bubbles = Array.from({ length: 7 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 10, 0, TAU, 0, Math.PI / 2), lavaMat); m.visible = false; m.userData = { t: -i * 0.9, life: 1 }; root.add(m); return m; });

  /* shafts of sun through the smoke */
  const shaft = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { flow: { value: kit.flow }, uTime: air.time }, vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: "uniform sampler2D flow; uniform float uTime; varying vec2 v; void main(){ float e = smoothstep(0.,.35,v.x) * smoothstep(1.,.65,v.x), n = texture2D(flow, vec2(v.x * .35 + uTime * .006, v.y * .12 - uTime * .004)).r; gl_FragColor = vec4(vec3(1.,.90,.72) * e * smoothstep(0.,.75,v.y) * smoothstep(1.,.93,v.y) * n * n * .34, 1.); }" });
  for (const [x, z, w, a] of [[-4.6, 4, 3.4, -0.30], [-1.2, 2.4, 2.2, -0.24], [3.4, 3.4, 4.2, -0.27], [6.4, 6, 2.4, -0.2]]) { const len = top + 9, m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), shaft); m.position.set(x + 2, top - len / 2 + 1, z); m.rotation.z = a; m.renderOrder = 4; root.add(m); }

  /* sparks, dust, smoke; and tumbling stones that splash */
  const bits = createParticles(root, { max: 520, flow: kit.flow, light: lavaMat.uniforms, chunk: HEAD });
  const ROCKS = 190;
  const stoneGeo = (() => { const o = { pos: [], uv: [], col: [] }; pillar(o, 0, 0, 0.5, 0.4, 0.8, 5, 1.1); return solid(o); })(), stones = new THREE.InstancedMesh(stoneGeo, rockMat, ROCKS); stones.castShadow = true; stones.frustumCulled = false; root.add(stones);
  const rubble = Array.from({ length: ROCKS }, () => ({ on: false, p: new V3(), v: new V3(), r: new THREE.Euler(), w: new V3(), s: 0, form: new V3(1, 1, 1), wait: 0, big: false })); let rubbleAt = 0; const zero = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < ROCKS; i++) stones.setMatrixAt(i, zero);
  const lavaTop = { get value() { return seen; } };
  function drops(x, z, power, y = seen) { bits.burst(Math.round(7 + power * 9), (i, r) => { const a = r(0, TAU), s = r(0.5, 1.9) * power; return { kind: 1, at: { x, y: y + 0.1, z }, v: { x: Math.cos(a) * s, y: r(3, 6.5) * Math.sqrt(power), z: Math.sin(a) * s }, life: 1.8, size: r(0.05, 0.13), color: i % 3 ? "#ff4a0c" : "#ff9a2c", glow: 2.6, gravity: 12, floor: lavaTop }; }); }
  function splash(x, z, power = 1, y = seen) { rings[ringAt = (ringAt + 1) % 5].set(x, z, 0, 0.34 * power); drops(x, z, power, y); fx.onSplash?.(power); }
  function throwRock(p, n, { power = 3, up = 1, size = 0.3 } = {}) { for (let i = 0; i < n; i++) { const q = rubble[rubbleAt = (rubbleAt + 1) % ROCKS]; q.on = true; q.big = false; q.wait = 0; q.form.set(1, 1, 1); q.p.set(p.x + (Math.random() - 0.5) * 1.3, p.y - Math.random() * 0.4, p.z + (Math.random() - 0.2) * 0.8); q.v.set((Math.random() - 0.5) * power, Math.random() * power * up, 0.5 + Math.random() * power * 0.7); q.r.set(Math.random() * 6, Math.random() * 6, 0); q.w.set(Math.random() * 9 - 4, Math.random() * 9 - 4, Math.random() * 9 - 4); q.s = size * (0.4 + Math.random() * 0.9); } }
  /* the ledge comes apart into its own pillars: the front goes first, the rest follows within a third of a second */
  function shatter(l) {
    const c = Math.cos(l.turn), s = Math.sin(l.turn), k = l.size;
    l.cols.forEach((o, n) => {
      const q = rubble[rubbleAt = (rubbleAt + 1) % ROCKS], x = (o.x * c + o.z * s) * k, z = (-o.x * s + o.z * c) * k, out = Math.hypot(o.x, o.z);
      q.on = true; q.big = true; q.s = 0.42; q.form.set(o.r / 0.5 * k, o.len / 0.8 * k, o.r / 0.5 * k); q.p.set(l.at.x + x, l.at.y + (o.top - o.len / 2) * k, l.at.z + z); q.r.set(0, l.turn, 0);
      q.wait = Math.max(0, 0.30 - (z + 0.9) * 0.15) * (0.5 + Math.random() * 0.7); q.v.set(x * (1.2 + Math.random() * 1.6), 0.6 + Math.random() * 2.2 - out * 0.4, 1.1 + z * 1.2 + Math.random() * 1.5); q.w.set((Math.random() - 0.3) * 6, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 7);
    });
    throwRock(l.at, 9, { power: 4, size: 0.2 }); dust(l.at, 2); hideTufts(l, true);
  }
  function hideTufts(l, hide) { if (l.bare === hide || (!l.bare && !hide)) return; l.bare = hide; tufts.forEach((t, n) => { if (t[4] === l) grass.setMatrixAt(n, hide ? zero : tuftMatrix(t, n)); }); grass.instanceMatrix.needsUpdate = true; }
  function dust(p, power = 1, color = "#a68e80") { bits.burst(Math.round(9 * power), (i, r) => { const a = r(0, TAU), s = r(0.8, 2.6) * power; return { kind: 2, at: { x: p.x + Math.cos(a) * 0.35, y: p.y + 0.1, z: p.z + Math.sin(a) * 0.35 + 0.2 }, v: { x: Math.cos(a) * s, y: r(0.2, 0.9), z: Math.sin(a) * s * 0.7 + 0.3 }, life: r(0.6, 1.1), size: r(0.16, 0.3), grow: 0.75, color, alpha: 0.42, drag: 3 }; }); }
  /* a fountain that climbs, leans over and falls back: heat rises over a second and dies slowly */
  const jets = [];
  function erupt(power = 1, xs = [-6.3, 6.1]) { heatGoal = Math.max(heatGoal, 1.2 + power * 0.35); calm = 1.4; for (const x of xs) jets.push({ x: x + (Math.random() - 0.5), z: 3.4 + Math.random() * 2.5, t: 0, life: 1.3 + power * 0.7, power }); rings[ringAt = (ringAt + 1) % 5].set(xs[0], 5, 0, 0.4 * power); }

  const friends = players === 1 ? [kit.climbers[who]] : kit.climbers.slice(0, players); friends.forEach((k, i) => { k.place(spot(i, 0)); k.danger = 0; root.add(k.group); });
  let level = -1.8 * STEP, seen = null, time = 0, heatGoal = 1, calm = 0, ember = 0, fume = 0, tremor = 0;
  const powerList = []; for (let i = 0; i < players; i++) for (let k = 1; k < height; k++) { const kind = itemAt(k, players === 1); if (kind) powerList.push({ team: i, ledge: k, kind, at: spot(i, k), side: Math.sign(spot(i, k).x - lane(i)) || 1 }); }
  const powers = createPowers(root, { env: kit.env, list: powerList, bits, kinds: POWERS, paint: volcanic });
  const guardGeo = new THREE.SphereGeometry(1.02, 32, 22), guards = friends.map(() => { const m = new THREE.Mesh(guardGeo, bubbleMaterial(0)); m.visible = false; m.renderOrder = 4; root.add(m); return { m, on: false, glow: 0, size: 0 }; });
  /* a wave of lava that climbs over one ledge: a thick mound, flat on top, one for each climber */
  const moundGeo = (() => { const pts = []; for (let k = 0; k <= 26; k++) { const r = k / 26 * 1.95; pts.push(new THREE.Vector2(Math.max(0.0001, r), 1 - smooth(0.95, 1.95, r) + Math.cos(Math.min(1, r / 1.1) * Math.PI) * 0.03)); } return new THREE.LatheGeometry(pts.reverse(), 44); })();
  const mounds = friends.map(() => { const m = new THREE.Mesh(moundGeo, lavaMat); m.visible = false; m.frustumCulled = false; root.add(m); return { m, on: false, y: 0, amp: 0, v: 0 }; });
  const surface = (i) => (seen ?? level) + mounds[i].amp;
  let dim = 0, coldGoal = 0; air.cold.value = 0;
  const fx = {
    root, spot, height, lava, top, bits, climbers: friends, splash, dust, throwRock, erupt, lipZ,
    onSplash: null,
    setLava(steps, now = false) { level = steps * STEP - 0.25; if (now || seen === null) seen = level; },
    lavaY: () => seen, loose: () => rubble.filter((q) => q.on).length,
    set detail(d) { kit.climbers.forEach((c) => c.setShells(Math.round(5 + d * 13))); grass.count = Math.round(tufts.length * (0.4 + 0.6 * d)); },
    /* someone lands: the ledge gives, then springs back */
    press(i, k, power = 8) { if (k >= height) { dust(spot(i, k), 1.1, "#8fae62"); return; } const l = ledgeAt(i, k); l.vy -= power * 0.30; l.vx += power * 0.07; l.vz += (Math.random() - 0.5) * power * 0.07; l.state = "live"; dust(l.at, Math.min(1.6, power / 8)); throwRock(l.at, 3, { power: 1.6, up: 0.4, size: 0.12 }); },
    crack(i, k) { if (k >= height) return; const l = ledgeAt(i, k); l.vx += 1.6; l.vz += (Math.random() < 0.5 ? -1 : 1) * 2.4; l.vy -= 1.5; l.shake = 0.9; l.state = "live"; throwRock(O.copy(l.at).add({ x: 0, y: -0.35, z: 0.7 }), 13, { power: 2.6, up: 0.6, size: 0.3 }); dust(l.at, 1.3); },
    /* the ledge falls into the lava and, a little later, a new one slides out of the wall */
    /* wrong: the ledge bursts, and after a moment a new one slides out of the wall. `quick`: just in time to land on */
    shatter(i, k, quick = false) { if (k >= height || quiet) return; const l = ledgeAt(i, k); if (["gone", "grow"].includes(l.state)) return; shatter(l); l.state = "gone"; l.wait = quick ? 0.42 : 1.5; l.rush = quick; },
    steady(i, k) { const l = ledges[i * height + k]; if (l && k < height && ["gone", "grow"].includes(l.state) && !l.rush) { l.state = "still"; l.y = l.rx = l.rz = l.slide = 0; hideTufts(l, false); setLedge(l); } },
    /* the lava reaches for climber i: the wave rises `rise` above that ledge; `null` lets it fall back */
    engulf(i, at, rise) { const w = mounds[i]; if (rise === null) { w.on = false; return; } if (!w.on && w.amp < 0.02) { w.amp = 0; w.v = 0; } w.on = true; w.y = at.y + rise; w.m.position.set(at.x, 0, at.z + 0.1); },
    surface,
    /* swallowed: the lava closes with a heavy splash, a puff of smoke and a ring of sparks */
    gulp(i, p) { const y = surface(i); splash(p.x, p.z + 0.3, 2.2, y); bits.burst(16, (n, r) => { const a = n / 16 * TAU; return { kind: 2, at: { x: p.x + Math.cos(a) * 0.3, y: y + 0.2, z: p.z + 0.4 + Math.sin(a) * 0.3 }, v: { x: Math.cos(a) * 1.5, y: 1.1 + r(0, 0.6), z: Math.sin(a) * 1.2 }, life: r(1.2, 2), size: 0.3, grow: 0.7, color: "#5a4c50", alpha: 0.4, drag: 1.3 }; }); },
    powers, pop: (i, k) => powers.take(i, k),
    /* the shield: a big bubble around the climber; `hit` lights it up, and `off` pops it */
    shield(i, state) { const b = guards[i]; if (state === "off" && b.on) { b.glow = 2.4; const g = friends[i].group.position; bits.burst(34, (n, r) => { const a = r(0, TAU), y = r(-0.8, 0.9); return { kind: 0, at: { x: g.x + Math.cos(a) * 0.9, y: g.y + 0.75 + y, z: g.z + Math.sin(a) * 0.9 }, v: { x: Math.cos(a) * 3, y: y * 3, z: Math.sin(a) * 3 }, life: r(0.5, 1), size: r(0.07, 0.17), color: n % 3 ? "#6ab4ff" : "#ffffff", glow: 2.4, drag: 2 }; }); } b.on = state === "on"; },
    set cold(v) { coldGoal = v ? 1 : 0; if (quiet) air.cold.value = coldGoal; },
    rocketTrail(p) {                                                      // a flame under the feet, sparks, then a white tail that starts where the flame ends
      for (let n = 0; n < 4; n++) bits.add({ kind: 1, at: { x: p.x + (Math.random() - 0.5) * 0.2, y: p.y - 0.05 - n * 0.07, z: p.z + 0.15 }, v: { x: (Math.random() - 0.5) * 1.1, y: -5 - Math.random() * 3, z: 0.3 }, life: 0.13 + Math.random() * 0.13, size: 0.2 - n * 0.025, color: n < 2 ? "#ffd34a" : "#ff6a14", glow: 1.7, alpha: 0.9 });
      bits.add({ kind: 0, at: p, v: { x: (Math.random() - 0.5) * 3, y: -4 - Math.random() * 3, z: 1 }, life: 0.7, size: 0.16, color: "#ffb52e", glow: 5, gravity: 5 });
      if (Math.random() < 0.6) bits.add({ kind: 2, at: { x: p.x, y: p.y - 1.3, z: p.z - 0.2 }, v: { x: (Math.random() - 0.5) * 0.9, y: -0.8, z: 0 }, life: 1.1, size: 0.18, grow: 0.8, color: "#d8cfc8", alpha: 0.32, drag: 1.4 });
    },
    confetti(p) { bits.burst(70, (i, r) => ({ kind: 3, at: { x: p.x + r(-3, 3), y: p.y + r(2.6, 5), z: p.z + r(-0.5, 2) }, v: { x: r(-1, 1), y: r(-0.5, 2.4), z: r(-0.4, 0.8) }, life: r(3, 5), size: r(0.06, 0.11), color: [...COLORS, "#ffffff", "#ff7eb0"][i % 6], gravity: 1.5, drag: 0.8, sway: 0.9 })); },
    smokeTrail(p) { bits.add({ kind: 2, at: p, v: { x: (Math.random() - 0.5) * 0.5, y: -0.4, z: 0 }, life: 0.9, size: 0.17, grow: 0.7, color: "#4a4040", alpha: 0.55, drag: 1 }); bits.add({ kind: 0, at: p, v: { x: Math.random() - 0.5, y: -1.5, z: 0.4 }, life: 0.5, size: 0.14, color: "#ff8a20", glow: 4, gravity: 3 }); },
    tick(dt) {
      time += dt; if (seen === null) seen = level; seen += (level - seen) * (1 - Math.exp(-2.6 * dt));
      calm = Math.max(0, calm - dt); if (!calm) heatGoal += (1 - heatGoal) * (1 - Math.exp(-0.9 * dt)); air.heat.value += (heatGoal - air.heat.value) * (1 - Math.exp(-2.2 * dt));
      air.lavaY.value = seen; if (!quiet) { air.time.value = time; flowTime.value += dt * (1 - air.cold.value); }
      { const c = air.cold; c.value += Math.sign(coldGoal - c.value) * Math.min(Math.abs(coldGoal - c.value), dt / 0.9); lamp.color.set("#ff6a1c").lerp(ICE, c.value); } lava.position.y = seen; lamp.position.set(Math.sin(time * 0.4) * 2, seen + 1.6, 4.4); { const near = Math.max(0, ...friends.map((k) => (k.gone ? 0 : 1 - Math.max(0, k.group.position.y - seen) / 2.6))); dim += (near - dim) * (1 - Math.exp(-3 * dt)); lamp.intensity = 52 * air.heat.value * (1 - 0.82 * dim); }        // close to the lava its own glow is enough: more would wash the faces out
      for (const r of rings) r.z += dt;
      mounds.forEach((w, i) => {
        const goal = w.on ? Math.max(0.05, w.y - seen) : 0; w.v += ((goal - w.amp) * 26 - w.v * 8.5) * dt; w.amp = Math.max(0, w.amp + w.v * dt); w.m.visible = w.amp > 0.03; if (!w.m.visible) return;
        const p = w.m.position; p.y = seen - 0.12; w.m.scale.set(1 + Math.sin(time * 3.1 + i) * 0.04, w.amp + 0.12, 1 + Math.cos(time * 2.7 + i) * 0.04); w.m.rotation.set(Math.sin(time * 2.3) * 0.03, 0, Math.cos(time * 1.9 + i) * 0.04);
        if (w.on && !quiet && Math.random() < dt * 9) drops(p.x + (Math.random() - 0.5) * 2, p.z + 0.4 + Math.random(), 0.3, seen + w.amp * 0.9);
      });
      ledges.forEach((l) => {
        if (l.state === "still") return;
        if (l.state === "gone") { if ((l.wait -= dt) <= 0) { l.state = "grow"; l.y = l.rx = l.rz = 0; l.slide = 2.4; hideTufts(l, false); } else { l.slide = 9; setLedge(l); } return; }
        if (l.state === "grow") { l.slide = Math.max(0, l.slide - dt * (0.5 + l.slide * 2.6) * (l.rush ? 3.2 : 1)); if (l.slide === 0) { l.state = "still"; l.rush = false; dust(l.at, 0.7); } setLedge(l); return; }
        if (l.shake > 0) { l.shake -= dt; l.vz += Math.sin(time * 47) * dt * 26; }
        l.vy += (-l.y * 190 - l.vy * 8.5) * dt; l.vx += (-l.rx * 170 - l.vx * 8) * dt; l.vz += (-l.rz * 170 - l.vz * 7) * dt; l.y += l.vy * dt; l.rx += l.vx * dt; l.rz += l.vz * dt;
        if (Math.abs(l.y) + Math.abs(l.vy) + Math.abs(l.rx) + Math.abs(l.vz) < 0.004 && !(l.shake > 0)) { l.state = "still"; l.y = l.vy = l.rx = l.vx = l.rz = l.vz = 0; } setLedge(l);
      });
      let any = false; rubble.forEach((q, i) => { if (!q.on) return; any = true; if (q.wait > 0) { q.wait -= dt; stones.setMatrixAt(i, M.compose(O.copy(q.p).add(E.set(Math.sin(time * 70 + i) * 0.012, 0, 0)), Q.setFromEuler(q.r), q.form)); return; } q.v.y -= 13 * dt; q.p.addScaledVector(q.v, dt); q.r.x += q.w.x * dt; q.r.y += q.w.y * dt; const wz = wallZ(Math.max(-11, Math.min(11, q.p.x))) + 0.2; if (q.p.z < wz) { q.p.z = wz; q.v.z = Math.abs(q.v.z) * 0.4; } if (q.p.y < seen - 0.15) { q.on = false; if (q.big ? Math.random() < 0.3 : q.s > 0.12) { if (air.cold.value < 0.5) splash(q.p.x, q.p.z, Math.min(0.7, q.s * 1.6)); } stones.setMatrixAt(i, zero); return; } stones.setMatrixAt(i, M.compose(q.p, Q.setFromEuler(q.r), q.big ? q.form : O.setScalar(q.s))); }); if (any || stones.dirty) stones.instanceMatrix.needsUpdate = true; stones.dirty = any;
      if (!quiet) {
        if (air.cold.value > 0.4) { if ((ember -= dt) <= 0) { ember = 0.05; bits.add({ kind: 0, at: { x: (Math.random() - 0.5) * 18, y: seen + 0.1, z: 1.5 + Math.random() * 8 }, v: { x: (Math.random() - 0.5) * 0.5, y: 0.5 + Math.random(), z: 0 }, life: 2 + Math.random() * 2, size: 0.05 + Math.random() * 0.06, color: Math.random() < 0.5 ? "#bdf0ff" : "#ffffff", glow: 1.8, sway: 0.8, drag: 0.3 }); } }
        else if ((ember -= dt) <= 0) { ember = 0.055 / air.heat.value; bits.add({ kind: 0, at: { x: (Math.random() - 0.5) * 19, y: seen + 0.2, z: 1.5 + Math.random() * 9 }, v: { x: (Math.random() - 0.5) * 0.8, y: 1.2 + Math.random() * 1.9, z: 0 }, life: 3 + Math.random() * 3, size: 0.045 + Math.random() * 0.06, color: Math.random() < 0.5 ? "#ff7a1c" : "#ffb347", glow: 6, sway: 1.1, drag: 0.12 }); }
        if ((fume -= dt) <= 0) { fume = 0.42; const x = (Math.random() - 0.5) * 20; bits.add({ kind: 2, at: { x, y: seen + 0.3, z: Math.abs(x) > 5 ? 3 + Math.random() * 6 : 1 }, v: { x: 0.2, y: 0.9 + Math.random() * 0.6, z: 0 }, life: 6, size: 0.8, grow: 0.55, color: "#4d3f44", alpha: 0.16 }); }
        for (let i = jets.length - 1; i >= 0; i--) { const j = jets[i]; j.t += dt; const f = Math.sin(Math.min(1, j.t / j.life) * Math.PI); for (let n = 0; n < 3; n++) if (Math.random() < f * dt * 60) bits.add({ kind: 1, at: { x: j.x + (Math.random() - 0.5) * 0.7, y: seen, z: j.z }, v: { x: (Math.random() - 0.5) * 3, y: (5 + Math.random() * 7) * Math.sqrt(j.power) * (0.5 + f * 0.6), z: (Math.random() - 0.3) * 2 }, life: 2.4, size: 0.07 + Math.random() * 0.2, color: Math.random() < 0.4 ? "#ffa030" : "#ff4a0a", glow: 5, gravity: 10, floor: lavaTop }); if (Math.random() < dt * 9) rings[ringAt = (ringAt + 1) % 5].set(j.x, j.z, 0, 0.12); if (j.t > j.life) jets.splice(i, 1); }
        bubbles.forEach((b) => { const u = b.userData; if ((u.t += dt * air.heat.value * (1 - air.cold.value)) < 0) return; if (!b.visible) { b.visible = true; u.life = 1.1 + Math.random() * 1.3; u.r = 0.25 + Math.random() * 0.55; b.position.set((Math.random() - 0.5) * 17, seen, 3.4 + Math.random() * 7); } const k = u.t / u.life; if (k >= 1) { b.visible = false; u.t = -0.4 - Math.random() * 3; rings[ringAt = (ringAt + 1) % 5].set(b.position.x, b.position.z, 0, 0.12); drops(b.position.x, b.position.z, u.r * 0.7); return; } b.position.y = seen - 0.05; b.scale.set(u.r * (0.4 + 0.6 * k), u.r * Math.pow(k, 0.7) * 0.85, u.r * (0.4 + 0.6 * k)); });
      }
      trees.visible = trunks.visible = petal.visible = stage.camera.position.y > top - 9;             // deep in the crater nobody can see the forest
      bits.tick(dt); friends.forEach((k) => k.tick(dt)); powers.tick(dt, (p) => p.at.y <= seen - 0.2);
      guards.forEach((b, i) => { b.size += ((b.on ? 1 : 0) - b.size) * Math.min(1, dt * (b.on ? 7 : 5)); b.glow += (1 - b.glow) * Math.min(1, dt * 3); b.m.visible = b.size > 0.02; if (!b.m.visible) return; const g = friends[i].group.position, w = Math.sin(time * 2.6 + i) * 0.02; b.m.position.set(g.x, g.y + 0.72, g.z); b.m.scale.set(1 + w, 1 - w, 1).multiplyScalar(b.on ? b.size : 1.25 - b.size * 0.25); b.m.material.uniforms.k.value = 0.62 * b.size * b.glow; });
      const y = stage.focus?.y ?? 0; sun.target.position.set(0, y, 1.5); sun.position.set(-5.5, y + 19, 12); back.target.position.set(0, y, 0); back.position.set(6, y + 9, -7);
    },
    dispose() { friends.forEach((k) => root.remove(k.group)); scene.remove(root); clear(root); },
  };
  return fx;
}
