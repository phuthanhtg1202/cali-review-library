/* The 3D stage: renderer, camera, light, one loop, and a picture that gets lighter by itself on a slow computer.
   createStage(canvas)                 a simple stage: one sun, one sky light
   createStage(canvas, {film: true})   the rich one: true brightness, glow, real shadows, and four levels of detail */
import * as THREE from "three";
import { createFilm } from "./film.js";

export function webglWorks() {
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
}
/* from beautiful to light: pixels, smooth edges, shadow size, detail (the game decides what detail means, e.g. fur) */
const LEVELS = [
  { ratio: 1.6, samples: 4, shadow: 2048, detail: 1 }, { ratio: 1, samples: 4, shadow: 1024, detail: 0.75 },
  { ratio: 0.85, samples: 0, shadow: 1024, detail: 0.45 }, { ratio: 0.65, samples: 0, shadow: 512, detail: 0.25 },
];

export function createStage(canvas, { sky = "#8fd3ff", fog = [30, 110], fov = 50, film = false, level = 0, onLevel = () => {} } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !film, powerPreference: "high-performance" });
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(sky);
  scene.fog = new THREE.Fog(sky, fog[0], fog[1]);
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200);
  const sun = new THREE.DirectionalLight("#fff3d6", 2.4);
  sun.position.set(6, 12, 8);
  scene.add(sun, sun.target);
  if (!film) scene.add(new THREE.HemisphereLight("#e8f6ff", "#6b5a48", 1.5));
  const reel = film ? createFilm(renderer) : null;
  if (film) {
    renderer.toneMapping = THREE.NoToneMapping; renderer.shadowMap.enabled = sun.castShadow = true;
    renderer.shadowMap.type = THREE.PCFShadowMap; sun.shadow.normalBias = 0.04; sun.shadow.bias = -0.0004; sun.shadow.radius = 3;
  }

  const ratios = [Math.min(devicePixelRatio || 1, 2), 1, 0.75].filter((r, i, a) => i === 0 || r < a[i - 1]), last = (film ? LEVELS : ratios).length - 1;
  let frames = 0, spent = 0, warm = 0, drawn = null, speed = 1, frozen = false;
  level = Math.min(level, last);
  const ratio = () => (film ? Math.min(devicePixelRatio || 1, LEVELS[level].ratio) : ratios[level]);
  function size() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setPixelRatio(ratio());
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (film) {
      const L = LEVELS[level]; reel.size(canvas.width, canvas.height, L.samples);
      if (sun.shadow.mapSize.x !== L.shadow) { sun.shadow.mapSize.set(L.shadow, L.shadow); sun.shadow.map?.dispose(); sun.shadow.map = null; }
      onLevel(level, L);
    }
  }
  const watch = new ResizeObserver(size);
  watch.observe(canvas);
  size();

  const timer = new THREE.Timer();
  timer.connect(document);                                        // a hidden tab does not come back as one huge step
  const jobs = new Set();
  let elapsed = 0;
  function advance(dt) { elapsed += dt * speed; for (const job of jobs) job(dt * speed, elapsed, dt); }
  function draw() { if (reel) drawn = reel.draw(scene, camera); else renderer.render(scene, camera); }
  function frame(now) {
    timer.update(now);
    const raw = timer.getDelta();
    if (!frozen) advance(Math.min(raw, 0.1));
    draw();
    if (raw < 0.5 && ++warm > 20) { frames++; spent += raw; }
    if (frames === 60 || (frames === 15 && spent / frames > 0.06)) {                                          // slower than ~38 pictures a second: draw a lighter picture
      if (spent / frames > 0.026 && level < last) { level = Math.min(last, level + (spent / frames > 0.06 ? 2 : 1)); size(); warm = 0; }
      frames = spent = 0;
    }
  }
  renderer.setAnimationLoop(frame);

  return {
    THREE, renderer, scene, camera, sun, film: reel,
    get level() { return level; }, set level(v) { level = Math.max(0, Math.min(last, v)); size(); },
    /* 1 = normal, 0.4 = slow motion; the third argument of a job is always real time */
    get speed() { return speed; }, set speed(v) { speed = v; },
    onTick(job) { jobs.add(job); return () => jobs.delete(job); },
    /* for tests and pictures: stop the loop's clock and move time by hand */
    freeze(yes = true) { frozen = yes; }, loop(yes) { renderer.setAnimationLoop(yes ? frame : null); }, advance(seconds, dt = 1 / 60) { for (let t = 0; t < seconds - 1e-6; t += dt) advance(dt); }, draw,
    info: () => ({ calls: drawn?.calls ?? renderer.info.render.calls, triangles: drawn?.triangles ?? renderer.info.render.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, pixelRatio: ratio(), level }),
    dispose() { renderer.setAnimationLoop(null); watch.disconnect(); timer.dispose(); clear(scene); reel?.dispose(); renderer.dispose(); },
  };
}

/* take things out of the scene and give their memory back; anything marked `keep` is shared and stays */
export function clear(root) {
  root.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
    if (!o.geometry?.keep) o.geometry?.dispose();
    for (const m of [o.material].flat()) if (m && !m.keep) { for (const v of Object.values(m)) if (v?.isTexture && !v.keep) v.dispose(); m.dispose(); }
  });
  root.clear();
}
