/* Power-ups for any 3D game: small shiny things that float inside a bubble until a friend takes them. The game says what each
   one is called and does (its own powers.js); the same shapes are photographed once for the buttons (the skill's build-icons.cjs). */
import * as THREE from "three";
const V3 = THREE.Vector3, TAU = Math.PI * 2;
export const plain = (material, more, key = "") => { if (more) { material.onBeforeCompile = more; material.customProgramCacheKey = () => key || String(more); } return material; };

/* one mesh from many painted parts: [geometry, colour, glow 0..1] */
export function join(parts) {
  const all = parts.map(([g, color, glow = 0]) => {
    const f = g.index ? g.toNonIndexed() : g, n = f.attributes.position.count, c = new THREE.Color(color), a = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b, glow], i * 4);
    const o = new THREE.BufferGeometry(); o.setAttribute("position", f.attributes.position); o.setAttribute("normal", f.attributes.normal); o.setAttribute("paint", new THREE.BufferAttribute(a, 4)); return o;
  });
  return THREE.mergeGeometries(all);
}
export const solid = (shape, depth, bevel, seg = 5) => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: seg, curveSegments: 20 }).translate(0, 0, -depth / 2);
export const curve = (from, ...to) => { const s = new THREE.Shape(); s.moveTo(...from); to.forEach((c) => (c.length === 6 ? s.bezierCurveTo(...c) : s.lineTo(...c))); return s; };
export const lathe = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
const star = (R, r) => { const s = new THREE.Shape(); for (let i = 0; i <= 10; i++) { const a = Math.PI / 2 + i * TAU / 10, q = i % 2 ? r : R; s[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q); } return s; };

export const SHAPES = {
  shield: () => {
    const s = (k) => curve([0, 0.30 * k], [0.10 * k, 0.24 * k, 0.18 * k, 0.21 * k, 0.27 * k, 0.21 * k], [0.28 * k, -0.06 * k, 0.17 * k, -0.22 * k, 0, -0.32 * k], [-0.17 * k, -0.22 * k, -0.28 * k, -0.06 * k, -0.27 * k, 0.21 * k], [-0.18 * k, 0.21 * k, -0.10 * k, 0.24 * k, 0, 0.30 * k]);
    return join([[solid(s(1), 0.07, 0.03), "#ffa51c", 0.1], [solid(s(0.76), 0.14, 0.02), "#1f62e6", 0.2], [solid(star(0.125, 0.055), 0.19, 0.014, 2).translate(0, 0.02, 0), "#fff1c4", 0.35]]);
  },
  ice: () => {
    const parts = [[new THREE.OctahedronGeometry(0.09).scale(1, 1, 0.8), "#ffffff", 0.5]], bar = (len, w, x, y, a, arm) => new THREE.CylinderGeometry(w * 0.55, w, len, 6).translate(0, len / 2, 0).rotateZ(a).translate(x, y, 0).rotateZ(arm);
    for (let k = 0; k < 6; k++) { const arm = k * TAU / 6; parts.push([bar(0.34, 0.034, 0, 0, 0, arm), "#6fdcff", 0.35]); for (const [y, l] of [[0.13, 0.11], [0.22, 0.09]]) for (const q of [-1, 1]) parts.push([bar(l, 0.024, 0, y, q * 0.95, arm), "#39b9f5", 0.4]); parts.push([new THREE.OctahedronGeometry(0.04).translate(0, 0.35, 0).rotateZ(arm), "#ffffff", 0.6]); }
    return join(parts);
  },
  rocket: () => {
    const fin = solid(curve([0.10, -0.08], [0.24, -0.12, 0.26, -0.20, 0.25, -0.30], [0.20, -0.24, 0.14, -0.22, 0.09, -0.21]), 0.02, 0.012, 2);
    const parts = [[lathe([[0, -0.2], [0.10, -0.2], [0.145, -0.08], [0.15, 0.04], [0.118, 0.16]]), "#f6f4ee", 0.12], [lathe([[0.122, 0.155], [0.085, 0.25], [0.035, 0.32], [0, 0.345]]), "#ef2f2a", 0.2], [new THREE.TorusGeometry(0.066, 0.022, 10, 24).translate(0, 0.05, 0.145), "#ffb92e", 0.1], [new THREE.SphereGeometry(0.062, 18, 12).scale(1, 1, 0.4).translate(0, 0.05, 0.145), "#3aa6ff", 0.4], [new THREE.CylinderGeometry(0.075, 0.095, 0.05, 20).translate(0, -0.22, 0), "#5a5f70", 0], [lathe([[0, -0.44], [0.05, -0.33], [0.075, -0.27], [0.06, -0.24], [0, -0.24]], 16), "#ff8a14", 1], [lathe([[0, -0.36], [0.03, -0.3], [0.045, -0.262], [0, -0.236]], 14).translate(0, 0, 0.03), "#ffe46a", 1]];
    for (let k = 0; k < 3; k++) parts.push([fin.clone().rotateY(k * TAU / 3 + 0.5), "#ef2f2a", 0.15]);
    return join(parts).rotateZ(-0.6).translate(0, 0.02, 0);
  },
  clue: () => {
    const parts = [[lathe([[0.085, -0.14], [0.10, -0.09], [0.17, 0.0], [0.205, 0.10], [0.185, 0.2], [0.12, 0.275], [0.05, 0.303], [0, 0.306]]), "#ffbf0f", 0.7], [new THREE.CylinderGeometry(0.03, 0.05, 0.05, 14).translate(0, -0.30, 0), "#3b3f4c", 0]];
    for (let k = 0; k < 3; k++) parts.push([new THREE.TorusGeometry(0.078, 0.022, 10, 24).rotateX(Math.PI / 2).translate(0, -0.165 - k * 0.043, 0), "#aeb6c6", 0.05]);
    for (let k = -2; k <= 2; k++) parts.push([new THREE.CapsuleGeometry(0.016, 0.06, 4, 8).translate(0, 0.31, 0).rotateZ(k * 0.85).translate(0, 0.10, 0), "#fff0a0", 1]);
    return join(parts).translate(0, 0.0, 0);
  },
  tank: () => {                                                     // an air bottle
    const parts = [[lathe([[0, -0.31], [0.10, -0.31], [0.145, -0.27], [0.15, -0.2], [0.15, 0.08], [0.125, 0.17], [0.06, 0.21], [0, 0.21]]), "#ffb81f", 0.2], [new THREE.CylinderGeometry(0.152, 0.152, 0.05, 28).translate(0, -0.03, 0), "#1f62e6", 0.2], [new THREE.CylinderGeometry(0.152, 0.152, 0.05, 28).translate(0, -0.18, 0), "#1f62e6", 0.2],
      [new THREE.CylinderGeometry(0.035, 0.045, 0.1, 16).translate(0, 0.25, 0), "#aeb6c6", 0], [new THREE.CylinderGeometry(0.03, 0.03, 0.17, 12).rotateZ(Math.PI / 2).translate(0.07, 0.27, 0), "#aeb6c6", 0], [new THREE.SphereGeometry(0.05, 16, 12).translate(0.165, 0.27, 0), "#ef2f2a", 0.2]];
    for (const [x, y, s] of [[-0.23, 0.12, 0.05], [-0.27, 0.27, 0.035], [0.26, 0.05, 0.04]]) parts.push([new THREE.SphereGeometry(s, 14, 10).translate(x, y, 0.05), "#bdf4ff", 0.8]);
    return join(parts).rotateZ(-0.22);
  },
  fins: () => {                                                     // a pair of flippers
    const blade = () => solid(curve([-0.05, 0.02], [-0.09, 0.14, -0.13, 0.26, -0.11, 0.33], [-0.04, 0.30, 0.04, 0.30, 0.11, 0.33], [0.13, 0.26, 0.09, 0.14, 0.05, 0.02]), 0.025, 0.018, 3), one = (x, a) => [[blade(), "#ff8a1e", 0.3], [solid(curve([-0.02, 0.05], [-0.03, 0.27], [0.03, 0.27], [0.02, 0.05]), 0.07, 0.006, 2), "#ffd36a", 0.3], [new THREE.SphereGeometry(0.085, 20, 14).scale(0.95, 1.25, 0.8).translate(0, -0.04, 0.02), "#20407f", 0.1]].map(([g, c, k]) => [g.rotateZ(a).translate(x, -0.1, 0), c, k]);
    return join([...one(-0.13, 0.28), ...one(0.13, -0.28)]);
  },
  lamp: () => {                                                     // a hand lamp with a strong beam
    const parts = [[lathe([[0, -0.30], [0.06, -0.30], [0.07, -0.26], [0.07, -0.03], [0.14, 0.09], [0.15, 0.13], [0.13, 0.15]]), "#ef2f2a", 0.15], [new THREE.CylinderGeometry(0.125, 0.125, 0.04, 28).translate(0, 0.135, 0), "#fff6b0", 1], [new THREE.CylinderGeometry(0.076, 0.076, 0.03, 24).translate(0, -0.22, 0), "#ffd36a", 0.2], [new THREE.CylinderGeometry(0.076, 0.076, 0.03, 24).translate(0, -0.08, 0), "#ffd36a", 0.2], [new THREE.SphereGeometry(0.022, 10, 8).translate(0, -0.14, 0.07), "#3b3f4c", 0]];
    for (const k of [-1, 0, 1]) parts.push([new THREE.CapsuleGeometry(0.02, 0.10, 4, 8).translate(0, 0.28, 0).rotateZ(k * 0.42), "#fff0a0", 1]);
    return join(parts).translate(0, -0.02, 0).rotateZ(-0.6);
  },
};
Object.assign(SHAPES, {
  lucky: () => {                                                    // a big gold coin with a clover
    const parts = [[new THREE.CylinderGeometry(0.31, 0.31, 0.07, 44).rotateX(Math.PI / 2), "#ffb21f", 0.2], [new THREE.TorusGeometry(0.295, 0.032, 12, 44), "#ffd45a", 0.3], [new THREE.CylinderGeometry(0.235, 0.235, 0.085, 40).rotateX(Math.PI / 2), "#ff9d12", 0.15]];
    const leaf = solid(curve([0, 0], [-0.02, 0.05, -0.115, 0.05, -0.105, 0.125], [-0.098, 0.175, -0.03, 0.175, 0, 0.135], [0.03, 0.175, 0.098, 0.175, 0.105, 0.125], [0.115, 0.05, 0.02, 0.05, 0, 0]), 0.03, 0.012, 3); for (let k = 0; k < 4; k++) parts.push([leaf.clone().rotateZ(k * TAU / 4 + 0.785).translate(0, 0.01, 0.055), "#1fae54", 0.35]);
    parts.push([new THREE.CapsuleGeometry(0.014, 0.12, 4, 8).rotateZ(0.35).translate(0.03, -0.13, 0.055), "#15803d", 0.3]); return join(parts);
  },
  safe: () => {                                                     // a small strong safe
    const slab = (w, h, d, e) => { const s = new THREE.Shape(), a = w / 2 - e, b = h / 2 - e; s.moveTo(-a, -h / 2); s.lineTo(a, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -b); s.lineTo(w / 2, b); s.quadraticCurveTo(w / 2, h / 2, a, h / 2); s.lineTo(-a, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, b); s.lineTo(-w / 2, -b); s.quadraticCurveTo(-w / 2, -h / 2, -a, -h / 2); return solid(s, d, 0.02, 3); };
    const parts = [[slab(0.52, 0.5, 0.26, 0.08).translate(0, 0.02, -0.06), "#2f6fd8", 0.15], [slab(0.40, 0.38, 0.05, 0.05).translate(0, 0.02, 0.12), "#78b0ff", 0.2], [new THREE.CylinderGeometry(0.105, 0.115, 0.05, 32).rotateX(Math.PI / 2).translate(-0.03, 0.02, 0.175), "#ffc43a", 0.3], [new THREE.CylinderGeometry(0.045, 0.05, 0.06, 20).rotateX(Math.PI / 2).translate(-0.03, 0.02, 0.205), "#d98a10", 0.2], [new THREE.CapsuleGeometry(0.018, 0.11, 4, 10).translate(0.15, 0.02, 0.18), "#ffc43a", 0.3]];
    for (let k = 0; k < 3; k++) parts.push([new THREE.CapsuleGeometry(0.014, 0.20, 4, 8).rotateZ(k * TAU / 6).translate(-0.03, 0.02, 0.215), "#ffe08a", 0.35]); for (const x of [-0.17, 0.17]) parts.push([new THREE.CylinderGeometry(0.045, 0.035, 0.06, 14).translate(x, -0.275, -0.04), "#1c2f55", 0]); return join(parts);
  },
  glass: () => join([[new THREE.TorusGeometry(0.185, 0.038, 14, 44).translate(-0.06, 0.09, 0), "#ffb21f", 0.2], [new THREE.SphereGeometry(0.175, 30, 18).scale(1, 1, 0.2).translate(-0.06, 0.09, 0), "#aee8ff", 0.45], [new THREE.CapsuleGeometry(0.022, 0.09, 4, 10).rotateZ(-0.8).translate(-0.12, 0.155, 0.05), "#ffffff", 0.9], [new THREE.CylinderGeometry(0.03, 0.03, 0.09, 14).translate(0, -0.25, 0).rotateZ(0.785).translate(-0.06, 0.09, 0), "#ffd45a", 0.2], [new THREE.CapsuleGeometry(0.05, 0.17, 6, 16).translate(0, -0.40, 0).rotateZ(0.785).translate(-0.06, 0.09, 0), "#a3302a", 0.15]]),
  magnet: () => {                                                   // a horseshoe magnet with a coin on its way
    const bar = (a, b, c, g) => [new THREE.TorusGeometry(0.17, 0.068, 14, 30, Math.PI).translate(0, 0.05, 0), c, g], leg = (x, y, h, c, g) => [new THREE.CylinderGeometry(0.068, 0.068, h, 20).translate(x, y, 0), c, g], parts = [bar(0, 0, "#e8302a", 0.2)];
    for (const x of [-0.17, 0.17]) parts.push(leg(x, 0, 0.12, "#e8302a", 0.2), leg(x, -0.11, 0.11, "#e9eef5", 0.25)); parts.push([new THREE.CylinderGeometry(0.095, 0.095, 0.035, 28).rotateX(Math.PI / 2).translate(0, -0.23, 0.03), "#ffc43a", 0.4]); return join(parts).rotateZ(-0.32).translate(0, 0.03, 0);
  },
});
/* `paint` gives a material the light of the game's own place */
export const powerMaterial = (env, paint = plain) => paint(new THREE.MeshPhysicalMaterial({ roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08, envMap: env, envMapIntensity: 0.9 }), (s) => {
  s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 paint; varying vec4 vPaint;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvPaint = paint;");
  s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vPaint;").replace("#include <color_fragment>", "diffuseColor.rgb = vPaint.rgb;").replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += vPaint.rgb * vPaint.a * 1.25;");
}, "power");
export const powerShape = (kind) => SHAPES[kind]();

/* a soap bubble: only its edge shows. `tint` per copy, so one draw makes them all */
const clock = { value: 0 };                                          // one clock for every bubble
export function bubbleMaterial(strength = 1) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: clock, k: { value: strength } },
    vertexShader: "varying vec3 n, p, c; void main(){ mat4 m = modelViewMatrix;\n#ifdef USE_INSTANCING\nm = m * instanceMatrix;\n#endif\nc = vec3(1.);\n#ifdef USE_INSTANCING_COLOR\nc = instanceColor;\n#endif\nn = mat3(m) * normal; vec4 q = m * vec4(position, 1.); p = q.xyz; gl_Position = projectionMatrix * q; }",
    fragmentShader: "uniform float uTime, k; varying vec3 n, p, c; void main(){ vec3 N = normalize(n); float f = 1. - abs(dot(N, normalize(p))), e = pow(f, 2.6); float shine = smoothstep(.93, .985, dot(N, normalize(vec3(-.5,.62,.6)))) + .5 * smoothstep(.965, .99, dot(N, normalize(vec3(.45,-.5,.74)))); vec3 film = .72 + .28 * cos(6.283 * (f * 1.6 + N.y * .4 + uTime * .06 + vec3(0.,.33,.67))); gl_FragColor = vec4((c * film * (e * 1.7 + .10) + vec3(1.1) * shine) * k, 1.); }" });
}

/* every power-up of one game. `places`: { team, ledge, at, side }, everywhere one could ever be; `use`: the kinds this game can have.
   Luck says what is where (luck.js): `deal(items)` for all, `put` for a surprise. `gone(p)` is true where the danger has already covered it */
export function createPowers(root, { env, places, use, bits, kinds: POWERS, paint, scale = 1 }) {
  const mat = powerMaterial(env, paint), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new V3(), P = new V3(), col = new THREE.Color();
  const mesh = Object.fromEntries(use.map((k) => { const m = new THREE.InstancedMesh(powerShape(k), mat, places.length); m.count = 0; m.castShadow = true; m.frustumCulled = false; root.add(m); return [k, m]; }));
  const bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(0.47, 28, 20), bubbleMaterial(), places.length); bubbles.count = 0; bubbles.setColorAt(0, col); bubbles.frustumCulled = false; bubbles.renderOrder = 3; root.add(bubbles);
  const items = places.map((p) => ({ ...p, kind: null, here: false, size: 0, grow: 0, aside: 0, asideGoal: 0, spark: Math.random() * 2 }));
  let time = 0; const find = (team, ledge) => items.find((p) => p.team === team && p.ledge === ledge);
  const where = (p, to) => to.copy(p.at).add(S.set(p.aside * p.side * 0.78, 0.86 + p.aside * 0.42 + Math.sin(time * 1.9 + p.ledge + p.team) * 0.06, 0.12 + p.aside * 0.25));
  const set = (p, kind, here) => { if (kind && kind !== p.kind) { p.size = p.grow = 0; p.kind = kind; } p.here = !!kind && here; };
  return {
    items,
    /* the whole game's luck; `now`: already there, not popping up */
    deal(all, now = true) { items.forEach((p) => { set(p, all[p.team]?.[p.ledge], true); if (now) p.size = p.here ? 1 : 0; }); },
    /* a surprise: it swells up out of nothing. Gives back where, for the sparkle */
    put(team, ledge, kind) { const p = find(team, ledge); if (!p) return null; p.size = 0; p.grow = 9; set(p, kind, true); where(p, P); const c = POWERS[kind].color; bits.burst(22, (i, r) => { const a = r(0, TAU), v = r(1.2, 3); return { kind: 0, at: P, v: { x: Math.cos(a) * v, y: Math.sin(a) * v, z: r(0, 1) }, life: r(0.6, 1.1), size: r(0.06, 0.14), color: i % 3 ? c : "#ffffff", glow: 2.4, drag: 2.4 }; }); return P.clone(); },
    /* picked up: the bubble pops. Gives back where it was, so the page can send its icon to the team */
    take(team, ledge) { const p = find(team, ledge); if (!p?.here) return null; p.here = false; where(p, P); const c = POWERS[p.kind].color; bits.burst(26, (i, r) => { const a = r(0, TAU), b = r(-1, 1), v = r(2, 4.4), q = Math.sqrt(1 - b * b); return { kind: 0, at: P, v: { x: Math.cos(a) * q * v, y: b * v + 1, z: Math.sin(a) * q * v }, life: r(0.45, 0.9), size: r(0.06, 0.15), color: i % 3 ? c : "#ffffff", glow: 2.6, drag: 2.6, gravity: 2 }; }); return P.clone(); },
    /* this team is out: nothing waits for it any more */
    clear(team) { items.forEach((p) => { if (p.team === team) p.here = false; }); },
    /* after an undo or a new deal for this team: `now` is its { ledge: kind }, and the ledges in `taken` are empty */
    sync(team, taken, now) { items.forEach((p) => { if (p.team === team) set(p, now[p.ledge], !taken.includes(p.ledge)); }); },
    /* a power-up nobody may take now moves aside for the climber on its ledge */
    aside(team, ledge) { items.forEach((p) => { if (p.team === team) p.asideGoal = p.ledge === ledge ? 1 : 0; }); },
    tick(dt, gone = () => false) {
      time += dt; clock.value += dt; use.forEach((k) => { mesh[k].count = 0; }); let n = 0;
      items.forEach((p) => {
        if (!p.kind) return;
        const want = p.here && !gone(p) ? 1 : 0; p.grow += ((want - p.size) * 190 - p.grow * 15) * dt; p.size = Math.max(0, p.size + p.grow * dt); p.aside += (p.asideGoal - p.aside) * Math.min(1, dt * 6);
        if (p.size < 0.02) return;
        const k = p.size * (1 - p.aside * 0.22), m = mesh[p.kind]; where(p, P); E.set(0.08, Math.sin(time * 1.3 + p.team * 0.7 + p.ledge) * 0.75, Math.sin(time * 1.1 + p.ledge) * 0.07);
        m.setMatrixAt(m.count++, M.compose(P, Q.setFromEuler(E), S.setScalar(k * 1.02 * scale))); const w = Math.sin(time * 3 + p.ledge * 2) * 0.025; bubbles.setColorAt(n, col.set(POWERS[p.kind].color)); bubbles.setMatrixAt(n++, M.compose(P, Q.identity(), S.set(k * (1 + w), k * (1 - w), k).multiplyScalar(scale)));
        if (want && dt && (p.spark -= dt) < 0) { p.spark = 0.7 + Math.random(); bits.add({ kind: 0, at: { x: P.x + (Math.random() - 0.5) * 0.7, y: P.y + (Math.random() - 0.5) * 0.7, z: P.z + 0.3 }, v: { x: 0, y: 0.35, z: 0 }, life: 1.1, size: 0.07, color: POWERS[p.kind].color, glow: 1.8 }); }
      });
      use.forEach((k) => { mesh[k].instanceMatrix.needsUpdate = true; }); bubbles.count = n; bubbles.instanceMatrix.needsUpdate = bubbles.instanceColor.needsUpdate = true;
    },
  };
}
