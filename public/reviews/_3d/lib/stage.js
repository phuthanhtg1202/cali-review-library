/* The 3D stage: renderer, camera, light, one loop, and a picture that gets lighter by itself on a slow computer. */
import * as THREE from "three";

export function webglWorks() {
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
}

export function createStage(canvas, { sky = "#8fd3ff", fog = [30, 110], fov = 50 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(sky);
  scene.fog = new THREE.Fog(sky, fog[0], fog[1]);
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200);
  const sun = new THREE.DirectionalLight("#fff3d6", 2.4);
  sun.position.set(6, 12, 8);
  scene.add(new THREE.HemisphereLight("#e8f6ff", "#6b5a48", 1.5), sun);

  const ratios = [Math.min(devicePixelRatio || 1, 2), 1, 0.75].filter((r, i, a) => i === 0 || r < a[i - 1]);
  let level = 0, frames = 0, spent = 0;
  function size() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setPixelRatio(ratios[level]);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const watch = new ResizeObserver(size);
  watch.observe(canvas);
  size();

  const timer = new THREE.Timer();
  timer.connect(document);                                        // a hidden tab does not come back as one huge step
  const jobs = new Set();
  function frame(now) {
    timer.update(now);
    const raw = timer.getDelta(), dt = Math.min(raw, 0.1);
    for (const job of jobs) job(dt, timer.getElapsed());
    renderer.render(scene, camera);
    if (raw < 0.5) { frames++; spent += raw; }
    if (frames === 90) {                                          // slower than ~36 pictures a second: draw fewer pixels
      if (spent / frames > 0.028 && level < ratios.length - 1) { level++; size(); }
      frames = spent = 0;
    }
  }
  renderer.setAnimationLoop(frame);

  return {
    THREE, renderer, scene, camera, sun,
    onTick(job) { jobs.add(job); return () => jobs.delete(job); },
    info: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, pixelRatio: ratios[level] }),
    dispose() { renderer.setAnimationLoop(null); watch.disconnect(); timer.dispose(); clear(scene); renderer.dispose(); },
  };
}

/* take things out of the scene and give their memory back */
export function clear(root) {
  root.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
    o.geometry?.dispose();
    for (const m of [o.material].flat()) if (m) { for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose(); }
  });
  root.clear();
}
