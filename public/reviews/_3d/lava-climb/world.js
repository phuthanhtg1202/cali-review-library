/* The volcano, made from simple shapes in code: rock wall, ledges, lava, embers, the rim with its flag, four climbers. */
import * as THREE from "three";
import { clear } from "../lib/stage.js";
import { still } from "../lib/motion.js";

export const STEP = 1.95, LANE = 2.25;
export const COLORS = ["#2f7df0", "#e8413c", "#f7b500", "#33a457"];
const R = 11.5;                                                   // radius of the crater
const wallZ = (x) => R - Math.sqrt(R * R - x * x);                // where the back wall is, straight behind x
/* the same "random" numbers every time, so the volcano never changes shape between games */
const noise = (a, b = 0) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };

export function createWorld(stage, { height, players }) {
  const root = new THREE.Group(), top = height * STEP;
  stage.scene.add(root);
  const flat = (color) => new THREE.MeshLambertMaterial({ color, flatShading: true });
  const lane = (i) => (i - (players - 1) / 2) * LANE;
  const spot = (i, step) => {
    if (step >= height) return new THREE.Vector3(lane(i) * 0.9, top, wallZ(lane(i)) + 1.3);
    const x = lane(i) + (players === 1 ? 0.9 : 0.36) * (step % 2 ? 1 : -1);
    return new THREE.Vector3(x, step * STEP, wallZ(x) + 1.15);
  };

  /* wall: a ring of uneven rock, warm near the lava, cooler near the sky */
  const wall = new THREE.CylinderGeometry(R, R, top + 16, 40, Math.ceil(height * 2) + 10, true);
  wall.translate(0, (top + 16) / 2 - 14.6, 0);
  const p = wall.attributes.position, tone = [], low = new THREE.Color("#5a3138"), mid = new THREE.Color("#54405a"), high = new THREE.Color("#8a7a92"), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.round(Math.atan2(z, x) * 100), k = noise(a, Math.round(y * 10));
    const push = 1 + (k - 0.2) * 0.07;                            // mostly outwards, so the ledges stay clear
    p.setXYZ(i, x * push, y + (y > top + 0.5 ? k * 1.2 : (k - 0.5) * 0.5), z * push);
    const h = THREE.MathUtils.clamp(y / top, 0, 1);
    c.copy(low).lerp(mid, Math.min(1, h * 2)).lerp(high, Math.max(0, h * 2 - 1)).multiplyScalar(0.82 + k * 0.36);
    tone.push(c.r, c.g, c.b);
  }
  wall.setAttribute("color", new THREE.Float32BufferAttribute(tone, 3));
  const wallMesh = new THREE.Mesh(wall, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.BackSide }));
  wallMesh.position.z = R;
  root.add(wallMesh);

  /* more mountain on both sides, for when the camera is far back */
  const sides = new THREE.Mesh(new THREE.PlaneGeometry(400, top + 60), new THREE.MeshBasicMaterial({ color: "#4a3444" }));
  sides.position.set(0, (top + 60) / 2 - 60, 9);
  const left = sides.clone(); left.position.x = -200 - R * 0.93; sides.position.x = 200 + R * 0.93;
  root.add(sides, left);

  /* ledges: one uneven slab each, all drawn in one go */
  const slab = new THREE.CylinderGeometry(0.98, 0.6, 0.36, 7), sp = slab.attributes.position;
  for (let i = 0; i < sp.count; i++) if (sp.getY(i) < 0) { const k = noise(Math.round(sp.getX(i) * 50), Math.round(sp.getZ(i) * 50)); sp.setY(i, sp.getY(i) - k * 0.22); }
  slab.translate(0, -0.18, 0);
  const ledges = new THREE.InstancedMesh(slab, flat("#ffffff"), players * height), m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1.06, 1, 0.98);
  for (let i = 0; i < players; i++) for (let k = 0; k < height; k++) {
    const n = i * height + k;
    ledges.setMatrixAt(n, m.compose(spot(i, k), q.setFromAxisAngle(up, noise(i, k) * 6), one));
    ledges.setColorAt(n, c.set("#b98467").lerp(new THREE.Color("#c3a6a8"), k / height).multiplyScalar(0.9 + noise(k, i) * 0.2));
  }
  root.add(ledges);

  /* the rim: grass, a flag, clouds in the blue */
  const rim = new THREE.Mesh(new THREE.RoundedBoxGeometry(Math.max(7, players * LANE + 3), 0.42, 2.5, 2, 0.18), flat("#6d5566"));
  rim.position.set(0, top - 0.36, 1.0);
  const grass = new THREE.Mesh(new THREE.RoundedBoxGeometry(Math.max(7.2, players * LANE + 3.2), 0.26, 2.7, 2, 0.12), flat("#5cb85a"));
  grass.position.set(0, top - 0.13, 1.0);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.4, 8), flat("#fff3dc"));
  const poleX = Math.max(2.6, (players * LANE) / 2 + 0.7);
  pole.position.set(poleX, top + 1.7, 0.9);
  const cloth = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(-1.7, -0.55), new THREE.Vector2(0, -1.1)]);
  const flag = new THREE.Mesh(new THREE.ShapeGeometry(cloth), new THREE.MeshBasicMaterial({ color: "#ff5a36", side: THREE.DoubleSide }));
  flag.position.set(poleX - 0.05, top + 3.3, 0.9);
  root.add(rim, grass, pole, flag);
  const puff = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshBasicMaterial({ color: "#ffffff", fog: false }), 14);
  for (let i = 0; i < 14; i++) { const g = Math.floor(i / 3.5), s = 0.9 + noise(i, 4) * 1.3; puff.setMatrixAt(i, m.compose(new THREE.Vector3(-15 + g * 10 + (i % 4) * 1.5, top + 8 + noise(g, 9) * 5 + noise(i, 2), -14), q.identity(), new THREE.Vector3(s * 1.3, s * 0.75, s))); }
  root.add(puff);

  /* lava: dark crust drifting over a bright glow; it moves slowly and never flashes */
  const lava = new THREE.Mesh(new THREE.PlaneGeometry(400, 60).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, hot: { value: new THREE.Color("#ffd23f") }, warm: { value: new THREE.Color("#ff6a13") }, crust: { value: new THREE.Color("#b3230f") } },
    vertexShader: `varying vec2 w; void main(){ vec4 p = modelMatrix * vec4(position,1.0); w = p.xz; gl_Position = projectionMatrix * viewMatrix * p; }`,
    fragmentShader: `uniform float t; uniform vec3 hot, warm, crust; varying vec2 w;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      void main(){ vec2 p = w*0.55; float a = n(p + vec2(t*0.10, t*0.06)), b = n(p*2.1 - vec2(t*0.08, -t*0.05) + a*1.6);
        float crack = 1.0 - smoothstep(0.02, 0.20, abs(b - 0.5)); float mass = smoothstep(0.35, 0.75, a);
        vec3 col = mix(warm, crust, mass * 0.75); col = mix(col, hot, crack * 0.85); gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  lava.position.z = 29;
  const glow = new THREE.PointLight("#ff8a3a", 70, 13, 1.7);
  root.add(lava, glow);

  /* embers drifting up from the lava */
  const N = 60, seeds = Array.from({ length: N }, (_, i) => ({ x: (noise(i, 1) - 0.5) * 15, z: 1.5 + noise(i, 2) * 7, off: noise(i, 3) * 9, v: 0.5 + noise(i, 4) * 0.7 }));
  const eg = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  const embers = new THREE.Points(eg, new THREE.PointsMaterial({ color: "#ffb347", size: 0.1, transparent: true, opacity: 0.9 }));
  embers.frustumCulled = false;
  root.add(embers);

  const climbers = Array.from({ length: players }, (_, i) => { const k = makeClimber(i, flat); k.group.position.copy(spot(i, 0)); root.add(k.group); return k; });

  let level = 0, seen = null, time = 0;
  return {
    root, spot, climbers, height, lava,
    /* lava level in steps; the surface eases after it */
    setLava(steps, now = false) { level = steps * STEP - 0.1; if (now || seen === null) seen = level; },
    lavaY: () => seen,
    tick(dt) {
      time += dt;
      seen += (level - seen) * (1 - Math.exp(-4 * dt));
      lava.position.y = seen; glow.position.set(0, seen + 2.2, 5);
      if (!still()) {
        lava.material.uniforms.t.value = time;
        const e = eg.attributes.position;
        seeds.forEach((s, i) => { const y = (s.off + time * s.v) % 9; e.setXYZ(i, s.x + Math.sin(time * 0.7 + i) * 0.3, seen + y, s.z); });
        e.needsUpdate = true;
        flag.rotation.y = Math.sin(time * 1.3) * 0.22;
      } else if (time === dt) seeds.forEach((s, i) => eg.attributes.position.setXYZ(i, s.x, seen + s.off, s.z));
      climbers.forEach((k) => k.tick(dt));
    },
    dispose() { stage.scene.remove(root); clear(root); },
  };
}

/* four friends, told apart by shape as well as colour: round, square, tall, pear with spikes */
function makeClimber(kind, flat) {
  const group = new THREE.Group(), smooth = (color) => new THREE.MeshLambertMaterial({ color });
  const skin = smooth(COLORS[kind]), dark = smooth(new THREE.Color(COLORS[kind]).multiplyScalar(0.62)), white = smooth("#ffffff"), black = smooth("#1d1620");
  const add = (geo, mat, x, y, z, s = [1, 1, 1]) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.scale.set(...s); group.add(o); return o; };
  const ball = new THREE.SphereGeometry(1, 20, 14);
  let face = { y: 0.74, z: 0.42, w: 0.19, r: 0.17 };
  if (kind === 0) { add(ball, skin, 0, 0.6, 0, [0.55, 0.52, 0.5]); for (const x of [-0.34, 0.34]) add(ball, dark, x, 1.05, 0, [0.17, 0.17, 0.12]); }
  if (kind === 1) { add(new THREE.RoundedBoxGeometry(0.98, 0.95, 0.8, 4, 0.18), skin, 0, 0.6, 0); for (const x of [-0.3, 0.3]) add(new THREE.ConeGeometry(0.13, 0.34, 10), dark, x, 1.2, 0); face = { y: 0.74, z: 0.38, w: 0.2, r: 0.17 }; }
  if (kind === 2) { add(new THREE.CapsuleGeometry(0.38, 0.46, 8, 20), skin, 0, 0.7, 0); add(new THREE.ConeGeometry(0.1, 0.3, 10), dark, 0, 1.42, 0); face = { y: 0.92, z: 0.31, w: 0.17, r: 0.16 }; }
  if (kind === 3) {
    const pear = [[0, 0.08], [0.42, 0.12], [0.56, 0.36], [0.47, 0.66], [0.33, 0.95], [0.24, 1.16], [0, 1.27]].map(([x, y]) => new THREE.Vector2(x, y));
    add(new THREE.LatheGeometry(new THREE.SplineCurve(pear).getPoints(18).map((v) => v.setX(Math.max(0, v.x))), 22), skin, 0, 0, 0);
    [[1.36, 0], [1.14, -0.26], [0.84, -0.42]].forEach(([y, z], i) => { const s = add(new THREE.ConeGeometry(0.13, 0.32, 4), dark, 0, y, z); s.rotation.x = -i * 0.55; });
    face = { y: 0.86, z: 0.3, w: 0.16, r: 0.16 };
  }
  for (const s of [-1, 1]) {
    add(ball, white, s * face.w, face.y, face.z, [face.r, face.r * 1.12, 0.1]);
    add(ball, black, s * face.w * 0.92, face.y + 0.01, face.z + 0.075, [face.r * 0.52, face.r * 0.6, 0.05]);
    add(ball, dark, s * 0.24, 0.1, 0.1, [0.19, 0.12, 0.25]);
  }
  const mouth = add(new THREE.TorusGeometry(0.1, 0.026, 8, 14, Math.PI), black, 0, face.y - 0.21, face.z + 0.07); mouth.rotation.z = Math.PI;
  const arms = [-1, 1].map((s) => add(ball, dark, s * 0.55, 0.55, 0.12, [0.12, 0.17, 0.12]));
  const shade = add(new THREE.CircleGeometry(0.5, 20), new THREE.MeshBasicMaterial({ color: "#1d0f14", transparent: true, opacity: 0.35, depthWrite: false }), 0, 0.02, 0.05); shade.rotation.x = -Math.PI / 2;
  const bubble = add(ball, new THREE.MeshLambertMaterial({ color: "#cfefff", transparent: true, opacity: 0.35, depthWrite: false }), 0, 0.75, 0, [1.05, 1.05, 1.05]); bubble.visible = false;
  const clean = skin.color.clone(), soot = new THREE.Color("#4a3a3a");
  let dirty = 0, cheer = 0;
  return {
    group, bubble,
    get happy() { return cheer > 0; },
    soot() { dirty = 3; }, cheer(seconds = 2) { cheer = seconds; },
    reset() { dirty = cheer = 0; bubble.visible = false; group.scale.setScalar(1); },
    tick(dt) {
      dirty = Math.max(0, dirty - dt); cheer = Math.max(0, cheer - dt);
      skin.color.copy(clean).lerp(soot, Math.min(1, dirty));
      const lift = Math.min(1, cheer * 3);
      arms.forEach((a) => { a.position.y = 0.55 + lift * 0.55; });
    },
  };
}
