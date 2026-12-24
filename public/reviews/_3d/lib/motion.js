/* Movement that decides nothing by chance: tweens, a jump arc, a soft camera, a small shake. */
import * as THREE from "three";

export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const ease = {
  out: (t) => 1 - (1 - t) ** 3,
  inOut: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  back: (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,       // goes a little past, then settles
};

export function createMotion() {
  const running = new Set();
  /* run draw(0..1) for `seconds`; resolves true at the end, false if it was cancelled */
  function tween(seconds, draw, curve = ease.out) {
    return new Promise((done) => running.add({ t: 0, seconds: Math.max(seconds, 1e-4), draw, curve, done }));
  }
  return {
    tween,
    tick(dt) {
      for (const j of [...running]) {
        if (!running.has(j)) continue;
        j.t = Math.min(1, j.t + dt / j.seconds);
        j.draw(j.curve(j.t));
        if (j.t === 1) { running.delete(j); j.done(true); }
      }
    },
    /* crouch, fly in an arc, land with a squash: always ends exactly on `to` */
    async hop(body, to, { height = 1.4, seconds = 0.55 } = {}) {
      if (still()) { body.position.copy(to); return true; }
      if (!(await tween(0.1, (k) => body.scale.set(1 + 0.18 * k, 1 - 0.22 * k, 1 + 0.18 * k)))) return false;
      const from = body.position.clone();
      if (!(await tween(seconds, (k) => {
        body.position.lerpVectors(from, to, k);
        body.position.y += Math.sin(Math.PI * k) * height;
        body.scale.set(1 - 0.1 * Math.sin(Math.PI * k), 1 + 0.16 * Math.sin(Math.PI * k), 1 - 0.1 * Math.sin(Math.PI * k));
      }, ease.inOut))) return false;
      return tween(0.22, (k) => { const s = 0.22 * (1 - k); body.scale.set(1 + s, 1 - s, 1 + s); });
    },
    cancel() { const all = [...running]; running.clear(); all.forEach((j) => j.done(false)); },
  };
}

/* the camera: a soft follow, small shakes, a breath of handheld sway, a push of the lens, and staged shots.
   options: ease = how fast it follows, sway = handheld movement (0 = none) */
export function createCameraRig(camera, { ease: rate = 3, sway = 0 } = {}) {
  const speed = { rate, max: Infinity }, step = new THREE.Vector3(), glide = (v, to, k, most) => { step.subVectors(to, v).multiplyScalar(k); const l = step.length(); if (l > most) step.multiplyScalar(most / l); v.add(step); }, fov = camera.fov;   // speed.max, in units a second: racing past light and dark things is flicker
  const place = camera.position.clone(), look = new THREE.Vector3(), at = new THREE.Vector3(), aimAt = new THREE.Vector3();
  let shake = 0, time = 0, shot = null, lens = 0, push = 0;
  return {
    place, look, speed, at,
    /* Fit every point into the part of the screen no panel covers. free = { top, bottom, left, right } in pixels.
       Slides the picture (view offset) so its middle is the middle of the free part, then stands far enough back. */
    frame(points, free, canvas, { from = new THREE.Vector3(0, 0.35, 1), pad = 0.5, side = pad, min = 0 } = {}) {
      const W = canvas.clientWidth, H = canvas.clientHeight, left = free.left ?? 0, right = Math.max(free.right ?? W, left + 80);
      const top = Math.min(free.top ?? 0, H - 80), bottom = Math.max(free.bottom ?? H, top + 80);
      const box = new THREE.Box3().setFromPoints(points), size = box.getSize(new THREE.Vector3()), tan = Math.tan(THREE.MathUtils.degToRad(fov / 2));
      const far = Math.max((size.y / 2 + pad) / (tan * (bottom - top) / H), (size.x / 2 + side) / (tan * (right - left) / H), min) + size.z / 2 + pad;
      camera.setViewOffset(W, H, Math.round(W / 2 - (left + right) / 2), Math.round(H / 2 - (top + bottom) / 2), W, H);
      box.getCenter(look); place.copy(from).normalize().multiplyScalar(far).add(look);
    },
    bump(amount = 0.4) { if (!still()) shake = Math.min(0.7, shake + amount); },
    /* the lens widens (+) or tightens (-) by some degrees and comes back */
    kick(degrees) { if (!still()) push += degrees * 6; },
    /* a staged picture: go there now (cut) or glide there, then return to following */
    shot(from, to, seconds, { cut = false, rate: r = 2 } = {}) { if (still()) return; shot = { from: from.clone(), to: to.clone(), left: seconds, rate: r }; if (cut) { camera.position.copy(from); at.copy(to); } },
    get staged() { return !!shot; }, release() { shot = null; },
    snap() { shot = null; shake = lens = push = 0; camera.fov = fov; camera.updateProjectionMatrix(); camera.position.copy(place); at.copy(look); camera.lookAt(at); },
    tick(dt) {
      time += dt; shake = Math.max(0, shake - dt * 1.3);
      if (shot && (shot.left -= dt) <= 0) shot = null;
      const k = 1 - Math.exp(-(shot?.rate ?? speed.rate) * dt), s = shake * shake, far = camera.position.distanceTo(at) * 0.011, w = still() ? 0 : sway * far;
      glide(camera.position, shot?.from ?? place, k, speed.max * dt); glide(at, shot?.to ?? look, k, speed.max * dt);
      push += (-lens * 60 - push * 11) * dt; lens += push * dt;
      if (Math.abs(lens) > 0.01 || camera.fov !== fov) { camera.fov = Math.abs(lens) > 0.01 ? fov + lens : fov; camera.updateProjectionMatrix(); }
      aimAt.set(at.x + s * Math.sin(time * 37) * 0.6 + w * (Math.sin(time * 0.53) + Math.sin(time * 1.1) * 0.4), at.y + s * Math.sin(time * 29) * 0.6 + w * (Math.sin(time * 0.41 + 2) + Math.sin(time * 0.97) * 0.4), at.z);
      camera.lookAt(aimAt); if (w) camera.rotateZ(Math.sin(time * 0.37) * 0.006 * sway + s * Math.sin(time * 31) * 0.02);
    },
  };
}
