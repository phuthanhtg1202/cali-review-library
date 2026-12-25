/* The velvet cloth over the painting: a net of points and threads (Verlet). It only looks good: the rules never ask it anything.
   cover() drops it over the frame, pull(hand) lets it be tugged away. It always ends hanging, or gone. */
import * as THREE from "three";
const NX = 26, NY = 17;
export function createCloth(root, { at, width, height, front, floor = 0 }) {
  const dx = width / (NX - 1), dy = height / (NY - 1), n = NX * NY, p = new Float32Array(n * 3), o = new Float32Array(n * 3), geo = new THREE.PlaneGeometry(1, 1, NX - 1, NY - 1), pos = geo.attributes.position;
  const mat = new THREE.MeshPhysicalMaterial({ color: "#8e1230", roughness: 0.82, side: THREE.DoubleSide, sheen: 1, sheenRoughness: 0.35, sheenColor: new THREE.Color("#ff5a7a"), envMapIntensity: 0.4, transparent: true });
  const gold = geo.attributes.uv; mat.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vCloth;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvCloth = uv;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vCloth;").replace("#include <color_fragment>", "{ float e = min(min(vCloth.x, 1. - vCloth.x) * 1.4, vCloth.y); float band = smoothstep(.030, .036, e) * smoothstep(.074, .068, e) + step(e, .012); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95,.58,.12), clamp(band, 0., 1.)); }"); }; void gold;
  const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.visible = false; root.add(mesh);
  const links = []; const id = (i, j) => j * NX + i; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { if (i + 1 < NX) links.push([id(i, j), id(i + 1, j), dx]); if (j + 1 < NY) links.push([id(i, j), id(i, j + 1), dy]); if (i + 2 < NX) links.push([id(i, j), id(i + 2, j), dx * 2]); if (j + 2 < NY) links.push([id(i, j), id(i, j + 2), dy * 2]); if (i + 1 < NX && j + 1 < NY) links.push([id(i, j), id(i + 1, j + 1), Math.hypot(dx, dy)]); }
  const L = new Float32Array(links.flat()), m = links.length; let mode = "gone", t = 0, rest = 0, hand = null, wind = 0;
  /* folds: the cloth is wider than the frame, so it hangs in waves */
  const hangX = (i) => at.x + (i / (NX - 1) - 0.5) * width * 0.93, fold = (i, j) => Math.sin(i * 1.15) * 0.05 * (0.3 + j / NY);
  function spread(how) { for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const k = id(i, j) * 3; p[k] = hangX(i); if (how === "hang") { p[k + 1] = at.y - j * dy; p[k + 2] = front + 0.07 + fold(i, j); } else { p[k + 1] = at.y + 1.5 + j * dy * 0.42 + Math.sin(i * 0.7) * 0.05; p[k + 2] = front + 0.1 + j * dy * 0.75 + Math.cos(i * 0.9 + j) * 0.04; } } o.set(p); }
  function step(dt) {
    const g = -11 * dt * dt; t += dt;
    for (let i = 0; i < n; i++) { const k = i * 3, a = mode === "off" ? 0.985 : 0.978; for (let c = 0; c < 3; c++) { const v = (p[k + c] - o[k + c]) * a; o[k + c] = p[k + c]; p[k + c] += v; } p[k + 1] += g; p[k + 2] += Math.sin(t * 2.2 + p[k] * 2.1 + p[k + 1]) * wind * dt * dt; }
    for (let r = 0; r < 7; r++) {
      for (let q = 0; q < m; q++) { const a = L[q * 3] * 3, b = L[q * 3 + 1] * 3, d = L[q * 3 + 2], x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6, f = (l - d) / l * 0.5 * (l < d ? 0.25 : 1); p[a] += x * f; p[a + 1] += y * f; p[a + 2] += z * f; p[b] -= x * f; p[b + 1] -= y * f; p[b + 2] -= z * f; }
      if (mode !== "off" || t < 0.42) for (let i = 0; i < NX; i++) { if (mode === "off" && i > NX * (1 - t / 0.42)) continue; const k = i * 3, e = mode === "drop" ? Math.min(1, t / 0.34) : 1; p[k] = hangX(i); p[k + 1] = at.y + 1.5 * (1 - e * e); p[k + 2] = front + 0.06 + fold(i, 0); }
      if (mode === "off" && hand && t < 0.95) { const k = id(NX - 1, 2) * 3, h = hand(t); p[k] = h.x; p[k + 1] = h.y; p[k + 2] = h.z; }
      for (let i = 0; i < n; i++) { const k = i * 3; if (p[k + 2] < front + 0.05 && p[k + 1] > at.y - height * 1.05 && Math.abs(p[k] - at.x) < width / 2 && mode !== "off") p[k + 2] = front + 0.05; if (mode === "off" && t < 0.7 && p[k + 2] < front + 0.05) p[k + 2] = front + 0.05; if (p[k + 1] < floor + 0.03) { p[k + 1] = floor + 0.03; o[k] = p[k]; o[k + 2] = p[k + 2]; } }
    }
  }
  function show() { pos.array.set(p); pos.needsUpdate = true; geo.computeVertexNormals(); }
  return {
    mesh, mat, get covering() { return mode === "drop" || mode === "hang"; }, get gone() { return mode === "gone"; },
    cover(now = false) { mesh.visible = true; mat.opacity = 1; t = rest = 0; mode = now ? "hang" : "drop"; spread(now ? "hang" : "up"); if (now) for (let i = 0; i < 60; i++) step(1 / 60); show(); },
    /* hand(t) says where the pulling hand is, t in seconds */
    pull(to) { if (mode === "gone" || mode === "off") return; mode = "off"; t = 0; hand = to; },
    hide() { mode = "gone"; mesh.visible = false; },
    bump(x, y, v = 0.05) { if (mode !== "hang" && mode !== "drop") return; rest = 0; for (let i = 0; i < n; i++) { const k = i * 3, d = Math.hypot(p[k] - x, p[k + 1] - y); if (d < 0.7) p[k + 2] += v * (1 - d / 0.7); } },
    tick(dt) {
      if (mode === "gone" || !dt) return; wind = mode === "hang" ? 0.5 : 0.2; if (mode === "hang" && (rest += dt) > 2.5) return;
      for (let left = Math.min(dt, 0.05); left > 1e-4; left -= 1 / 60) step(1 / 60); if (mode === "drop" && t > 1.2) { mode = "hang"; rest = 0; }
      if (mode === "off" && t > 1.5) { mat.opacity = Math.max(0, 1 - (t - 1.5) / 0.7); if (t > 2.2) { mode = "gone"; mesh.visible = false; } } show();
    },
  };
}
