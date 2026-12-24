/* The Gulper: a very big, very hungry deep-sea fish. It waits in the dark below whoever is running out of air. First you see
   only its lamp and its eyes; when the air is gone it comes up with its mouth open. Every part is a spring, like the friends. */
import * as THREE from "three";
import { Spring, eyeball } from "../lib/friends.js";
import { still } from "../lib/motion.js";
import { wet, clay, sea } from "./shading.js";
const V3 = THREE.Vector3, clamp = THREE.MathUtils.clamp, TAU = Math.PI * 2;

export function createGulper(gltf) {
  const group = new THREE.Group(), fish = gltf.scene, part = {}, meta = fish.userData; group.add(fish); fish.traverse((o) => { if (o.isMesh) part[o.name] = o; });
  const bend = { value: 0 }, mats = [];
  const wave = (offset) => (s) => { s.uniforms.uBend = bend; s.vertexShader = s.vertexShader.replace("uniform float uTime;", "uniform float uTime, uBend; ").replace("#include <begin_vertex>", `#include <begin_vertex>\n{ float z = position.z + ${offset}, k = max(0., -.4 - z); transformed.x += sin(uBend + z * .85) * k * k * .055; }`); };
  const skin = clay({ rough: 0.5, glow: 1.6, extra: wave("0."), key: "gulper" }), soft = clay({ rough: 0.55, glow: 2.4, key: "gulper-part" }), tailMat = clay({ rough: 0.55, extra: wave("-2.9"), key: "gulper-tail", side: THREE.DoubleSide }); mats.push(skin, soft, tailMat);
  for (const [k, m] of Object.entries(part)) { m.material = k === "body" ? skin : k === "tail" ? tailMat : soft; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.rotation.order = "YXZ"; }
  part.tail.rotation.set(0, 0, 0);
  /* eyes */
  const pupil = { value: 1 }, eyeMat = eyeball(Object.assign(new THREE.Color(meta.eye.iris), { pupil }), wet), ballGeo = new THREE.SphereGeometry(1, 32, 24), lidGeo = new THREE.SphereGeometry(1.08, 28, 14, 0, TAU, 0, Math.PI / 2), lidMat = wet(new THREE.MeshStandardMaterial({ color: "#2b1d6b", roughness: 0.5, side: THREE.DoubleSide }), null, "plain"); eyeMat.emissive = new THREE.Color("#ffb300"); eyeMat.emissiveIntensity = 0; mats.push(eyeMat, lidMat);
  const eyes = [-1, 1].map((side) => { const s = new THREE.Group(), e = meta.eye; s.position.set(side * e.x, e.y, e.z); s.rotation.set(-0.05, side * 0.28, 0); s.scale.setScalar(e.r); const ball = new THREE.Mesh(ballGeo, eyeMat), up = new THREE.Mesh(lidGeo, lidMat), low = new THREE.Mesh(lidGeo, lidMat); ball.frustumCulled = up.frustumCulled = low.frustumCulled = false; s.add(ball, up, low); part.body.add(s); return { side, s, ball, up, low }; });
  const S = { jaw: new Spring(0, 2.6, 0.45), yaw: new Spring(0, 0.8, 0.7), pitch: new Spring(0, 0.9, 0.7), roll: new Spring(0, 0.8, 0.6), puff: new Spring(0, 2.6, 0.3), lure: new Spring(0, 1.1, 0.18), lureX: new Spring(0, 1.3, 0.2), lid: new Spring(0.35, 4, 0.8), under: new Spring(0.2, 4, 0.8), angry: new Spring(0.6, 3, 0.8), lookX: new Spring(0, 4, 0.8), lookY: new Spring(0, 4, 0.8), wide: new Spring(1, 4, 0.5), shade: new Spring(1, 0.8, 1), lamp: new Spring(0, 1.2, 0.9) };
  const at = new V3(0, -60, 0), goal = new V3(0, -60, 0), vel = new V3(), tmp = new V3(), was = new V3(), bulb = new V3(); let script = null, wait = 0, time = 0, pull = 1.1, swim = 1, blink = 3, listeners = {}, mode = "away", feeding = false, preys = [];
  const say = (k, more) => listeners[k]?.(more), set = (o) => { for (const k in o) S[k].goal = o[k]; };
  group.visible = false;

  const api = {
    group, S, at, bulb, on(k, f) { listeners[k] = f; return api; }, get busy() { return !!script; }, get mode() { return mode; }, get mouth() { return tmp.set(0, 0.2, 1.3).applyQuaternion(fish.quaternion).multiplyScalar(group.scale.x).add(at); },
    get mats() { return mats; },
    /* wait below a diver, nearer when there is less air; `near` 0 far .. 1 very close; null: go away */
    lurk(p, near = 0, wall = 0) {
      if (script) return;
      if (!p) { if (mode !== "away") { mode = "away"; goal.set(at.x + 3, at.y - 16, -3); pull = 0.5; set({ shade: 1, lamp: 0, jaw: 0.05 }); } return; }
      if (mode === "away") { at.set(p.x + 5, p.y - 13, 0.5); vel.set(0, 0, 0); S.shade.x = 1; } mode = "lurk"; group.visible = true; pull = 0.75;
      goal.set(p.x + Math.sin(time * 0.5) * 1.1 * (1 - near * 0.6), p.y - 7.6 + near * 2.9, 0.3 + wall); set({ shade: 0.90 - near * 0.42, lamp: 0.7 + near * 0.6, pitch: -0.42 - near * 0.2, yaw: Math.sin(time * 0.4) * 0.35, jaw: 0.08 + near * 0.16 + Math.sin(time * 1.7) * 0.05, lid: 0.30 - near * 0.12, angry: 0.8, lookY: 0.7, lookX: 0, puff: 0 });
    },
    play(scene) { if (mode === "away") group.visible = false; script = scene; wait = 0; const n = script.next(); if (n.done) script = null; else wait = n.value; mode = "act"; group.visible = true; }, gone() { script = null; feeding = false; mode = "away"; group.visible = false; at.set(0, -60, 0); goal.copy(at); vel.set(0, 0, 0); for (const k in S) S[k].v = 0; S.shade.set(1); S.lamp.set(0); S.jaw.set(0.05); S.puff.set(0); },
    /* up from the dark, mouth open, SNAP; one diver after the other; then chew, swallow, a very big burp, and down again.
       a prey is { at(): where it is, shut(): the mouth has closed on it } */
    feed(prey) { if (feeding) { preys.push(prey); return; } preys = [prey]; feeding = true; api.play(api.eat()); }, get feeding() { return feeding; },
    *eat() {
      const p = preys[0].at(); if (at.y > p.y - 3.5 || at.y < p.y - 12 || !group.visible) { at.set(p.x + 1.5, p.y - 9, 1.2); vel.set(0, 0, 0); }
      set({ shade: 0, lamp: 1.5, pitch: -1.02, yaw: 0, roll: 0.10, jaw: 0.25, lid: 0.02, under: 0.1, angry: 1, wide: 1.1, lookX: 0, lookY: 0.9, puff: 0 }); say("rise"); pull = 1.5; goal.set(p.x, p.y - 4.6, 1.1); yield 0.75;
      for (let n = 0; n < preys.length; n++) {
        const prey = preys[n]; S.jaw.f = 2.6; set({ jaw: 1.18, wide: 0.7, pitch: -1.12, lid: 0.02, puff: 0.04 }); if (!n) say("open"); pull = 2.3; const T0 = time; yield () => { const q = prey.at(); goal.set(q.x, q.y - 0.75, q.z - 0.55); return at.distanceTo(goal) < 0.42 || time - T0 > 2.2; };
        S.jaw.f = 6; S.jaw.goal = -0.02; S.pitch.goal = -0.5; S.puff.v = 6; say("snap"); yield 0.11; S.jaw.v = 0; say("shut"); prey.shut(); yield preys.length > n + 1 ? 0.3 : 0.02;
      }
      S.jaw.f = 2.6; goal.y -= 0.5; pull = 1.6; set({ pitch: -0.12, lid: 0.95, under: 0.7, angry: -0.3, puff: 0.26, roll: 0 }); yield 0.7;
      for (let i = 0; i < 4; i++) { S.jaw.goal = i % 2 ? 0 : 0.2; S.puff.goal = i % 2 ? 0.26 : 0.10; S.roll.goal = i % 2 ? 0.08 : -0.08; say("chew"); yield 0.24; }
      set({ lid: 0.3, under: 0.3, angry: -0.5, lookY: 0, jaw: 0, puff: 0.32, wide: 1 }); say("gulp"); yield 0.35; set({ puff: 0 }); S.puff.v = -5; yield 0.45; set({ puff: 0.16, jaw: 0.02, wide: 1.15 }); yield 0.35;
      set({ jaw: 0.62, puff: -0.05, lid: 0.55 }); say("burp"); yield 0.7; feeding = false; set({ jaw: 0.05, lid: 0.7, under: 0.7, angry: -0.6 }); yield 0.55; set({ pitch: 0.7, yaw: 1.0, lid: 0.3, shade: 1, lamp: 0 }); pull = 0.8; goal.set(at.x + 5, at.y - 15, -1.5); say("leave"); yield 1.7; mode = "away";
    },
    /* the lamp: it comes, gets the light in its eyes, and runs away */
    *flee(prey) {
      const p = prey(); if (!group.visible || at.y < p.y - 11) { at.set(p.x + 1.5, p.y - 9, 1.2); vel.set(0, 0, 0); }
      set({ shade: 0, lamp: 1.2, pitch: -0.95, yaw: 0, jaw: 1.0, lid: 0, angry: 1, lookY: 0.9 }); say("rise"); pull = 1.8; goal.set(p.x + 0.2, p.y - 3.9, 1.1); yield 1.15; say("light");
      set({ lid: 1, under: 1, jaw: 0.5, angry: -1, roll: 0.5, pitch: 0.1, yaw: 0.9 }); S.puff.v = 5; S.roll.v = 7; goal.y -= 0.7; pull = 2.6; yield 0.4; S.roll.v = -9; yield 0.35; S.roll.v = 8; yield 0.3; set({ lid: 0.1, yaw: 1.5, pitch: 0.8, jaw: 0.2, shade: 1, lamp: 0 }); goal.set(p.x + 9, p.y - 15, -1.5); pull = 1.4; yield 1.5; mode = "away";
    },
    tick(real) { if (!group.visible) { sea.lamps.value[4].w = 0; return; } time += real; for (let left = Math.min(real, 0.1); left > 1e-5;) { const dt = Math.min(left, 1 / 90); left -= dt; step(dt); } draw(); if (mode === "away" && at.distanceTo(goal) < 2) group.visible = false; },
  };
  function step(dt) {
    if (script && (typeof wait === "function" ? wait() : (wait -= dt) <= 0)) { const n = script.next(); if (n.done) script = null; else wait = n.value; }
    was.copy(vel); const w = pull * 2.4; vel.x += ((goal.x - at.x) * w * w - 1.7 * w * vel.x) * dt; vel.y += ((goal.y - at.y) * w * w - 1.7 * w * vel.y) * dt; vel.z += ((goal.z - at.z) * w * w - 1.7 * w * vel.z) * dt; vel.clampLength(0, 15); at.addScaledVector(vel, dt);
    S.lure.v += (vel.y - was.y) * -0.35 + Math.sin(time * 1.3) * dt * 1.4; S.lureX.v += (vel.x - was.x) * -0.3 + Math.sin(time * 0.9) * dt;
    swim += dt * (2.2 + Math.min(6, vel.length()) * 1.3); if ((blink -= dt) <= 0) { blink = 2 + Math.random() * 4; if (!script) S.lid.x = 1; }
    for (const k in S) S[k].tick(dt);
  }
  function draw() {
    const x = (k) => S[k].x, calm = still() ? 0 : 1; group.position.copy(at); fish.rotation.set(x("pitch"), x("yaw") + Math.sin(swim * 0.5) * 0.04 * calm, x("roll"), "YXZ"); fish.position.y = Math.sin(time * 1.1) * 0.12 * calm;
    const p = clamp(x("puff"), -0.12, 0.4); part.body.scale.set(1 + p, 1 + p * 0.55, 1 + p * 0.1); part.jaw.rotation.x = clamp(x("jaw"), -0.03, 1.35); bend.value = -swim;
    part.lure.rotation.set(clamp(x("lure"), -0.5, 0.5), 0, clamp(x("lureX"), -0.5, 0.5)); part.finL.rotation.set(0, Math.sin(swim) * 0.35, Math.sin(swim + 0.6) * 0.25); part.finR.rotation.set(0, -Math.sin(swim) * 0.35, -Math.sin(swim + 0.6) * 0.25);
    const lid = clamp(x("lid"), 0, 1), under = clamp(x("under"), 0, 1); eyes.forEach((e) => { e.s.scale.setScalar(meta.eye.r * (0.9 + 0.12 * x("wide"))); e.ball.rotation.set(-x("lookY") * 0.3, x("lookX") * 0.4 - e.side * 0.16, 0); e.up.rotation.set(-0.86 + lid * 2.1, 0, e.side * x("angry") * 0.42, "ZXY"); e.low.rotation.set(Math.PI + 0.75 - under * 0.7, 0, 0); }); pupil.value = 0.9 * x("wide");
    const s = clamp(x("shade"), 0, 1); mats.forEach((m) => { m.userData.shade.value = m === eyeMat ? s * 0.55 : s; }); eyeMat.emissiveIntensity = 0.10 + s * 0.45;
    group.updateMatrixWorld(true); part.bulb.getWorldPosition(bulb); bulb.y -= 0.2; const l = Math.max(0, x("lamp")); sea.lamps.value[4].set(bulb.x, bulb.y, bulb.z + 0.4, l * 2.2 * group.scale.x);
  }
  for (const k in S) if (!["lid", "under", "angry", "wide", "shade"].includes(k)) S[k].set(S[k].goal);
  return api;
}
