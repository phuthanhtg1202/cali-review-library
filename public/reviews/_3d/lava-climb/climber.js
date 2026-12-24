/* One climber: a sculpted body with fur, living eyes and a face, on a skeleton where every joint is a spring.
   Nobody draws the in-between pictures: a pose only says where each joint WANTS to be, and the springs overshoot, wobble and
   settle. That is where the bounce comes from. Where the climber stands is never left to a spring: jumps are exact arcs. */
import * as THREE from "three";
import { still } from "../lib/motion.js";
import { volcanic, hash3 } from "./shading.js";

const G = 17;                                                     // gravity of this world, in units per second squared
const V3 = THREE.Vector3, clamp = THREE.MathUtils.clamp;
class Spring {
  constructor(x = 0, f = 4, z = 0.45) { Object.assign(this, { x, v: 0, goal: x, f, z }); }   // f: swings per second; z: 1 = no overshoot
  tick(dt) { const w = this.f * 6.2832; this.v += ((this.goal - this.x) * w * w - 2 * this.z * w * this.v) * dt; this.x += this.v * dt; }
  set(x) { this.x = this.goal = x; this.v = 0; }
}
/* every joint that can move, with its own spring: [resting value, swings per second, damping] */
const JOINTS = {
  squash: [0, 3.1, 0.26], lean: [0, 2.6, 0.4], tilt: [0, 2.4, 0.38], twist: [0, 2.6, 0.5], hop: [0, 3.4, 0.5],
  nod: [0, 3, 0.42], turn: [0, 3, 0.55], roll: [0, 2.8, 0.4],
  armL: [-0.25, 3, 0.36], armR: [-0.25, 3, 0.36], swingL: [0, 3, 0.4], swingR: [0, 3, 0.4], elbowL: [0.35, 3.4, 0.4], elbowR: [0.35, 3.4, 0.4], handL: [0, 4, 0.4], handR: [0, 4, 0.4],
  footLx: [0, 4, 0.7], footLy: [0, 4, 0.7], footLz: [0, 4, 0.7], footLp: [0, 4, 0.6], footRx: [0, 4, 0.7], footRy: [0, 4, 0.7], footRz: [0, 4, 0.7], footRp: [0, 4, 0.6],
  lid: [0, 7, 0.7], under: [0, 6, 0.8], brow: [0, 5, 0.6], browTilt: [0, 5, 0.6], smile: [0.55, 5, 0.6], open: [0.05, 5, 0.6], wide: [1, 5, 0.6], pupil: [1, 4, 0.8], lookX: [0, 7, 0.8], lookY: [0, 7, 0.8], eye: [1, 5, 0.4],
};
/* arms: 0 = straight out, negative = down, positive = up. lid: 0 open, 1 shut. */
const POSES = {
  stand: {},
  crouch: { squash: -0.4, lean: 0.34, nod: -0.55, armL: -0.55, armR: -0.55, swingL: 1.15, swingR: 1.15, elbowL: 0.1, elbowR: 0.1, lid: 0.12, brow: -0.25, browTilt: -0.55, smile: 0.15, open: 0.05, lookY: 0.55, wide: 0.85 },
  fly: { squash: 0.3, lean: -0.12, nod: -0.25, armL: 1.25, armR: 1.25, swingL: -0.35, swingR: -0.35, elbowL: 0.05, elbowR: 0.05, footLy: -0.1, footRy: -0.05, footLz: -0.12, footRz: -0.02, footLp: 0.9, footRp: 0.7, brow: 0.5, smile: 0.9, open: 0.75, lookY: 0.4, eye: 1.08 },
  float: { squash: 0.02, lean: 0.1, nod: 0.1, armL: 0.55, armR: 0.55, swingL: -0.5, swingR: -0.5, elbowL: 0.4, elbowR: 0.4, footLy: 0.16, footRy: 0.09, footLz: 0.12, footRz: -0.05, footLp: -0.2, footRp: 0.3, brow: 0.6, smile: 0.9, open: 0.85, lookY: -0.2, eye: 1.1 },
  fall: { squash: 0.16, lean: -0.08, armL: 1.0, armR: 1.0, elbowL: 0.35, elbowR: 0.35, footLy: -0.05, footRy: -0.05, footLp: -0.35, footRp: -0.35, brow: 0.5, smile: 0.5, open: 0.45, lookY: -0.6 },
  land: { squash: -0.3, lean: 0.25, nod: 0.2, armL: -0.1, armR: -0.1, swingL: -0.5, swingR: -0.5, elbowL: 0.3, elbowR: 0.3, lid: 0.45, brow: -0.2, smile: 0.2, open: 0.1, footLx: 0.05, footRx: -0.05 },
  cheer: { squash: 0.08, lean: -0.12, nod: -0.2, armL: 1.15, armR: 1.15, elbowL: 0.35, elbowR: 0.35, lid: 0.05, under: 0.75, brow: 0.55, smile: 1, open: 0.95, wide: 1.1 },
  tada: { squash: 0.1, lean: -0.18, nod: -0.15, armL: 0.75, armR: 0.75, swingL: 0.2, swingR: 0.2, elbowL: 0.05, elbowR: 0.05, under: 0.6, brow: 0.45, smile: 1, open: 0.8, wide: 1.1 },
  scared: { squash: -0.1, lean: -0.12, nod: 0.1, armL: -0.1, armR: -0.1, swingL: -1.1, swingR: -1.1, elbowL: 1.9, elbowR: 1.9, brow: 0.6, browTilt: 0.7, smile: -0.55, open: 0.35, wide: 0.75, pupil: 0.55, eye: 1.14, lookY: -0.8, footLx: -0.05, footRx: 0.05 },
  shock: { squash: 0.14, lean: -0.22, nod: -0.05, armL: 0.7, armR: 0.7, elbowL: 0.6, elbowR: 0.6, brow: 0.9, browTilt: 0.35, smile: -0.35, open: 1, wide: 0.72, pupil: 0.45, eye: 1.2 },
  sad: { squash: -0.12, lean: 0.22, nod: 0.35, armL: -0.95, armR: -0.95, elbowL: 0.05, elbowR: 0.05, lid: 0.32, brow: 0.2, browTilt: 0.8, smile: -0.7, open: 0.05, wide: 0.7, lookY: -0.4 },
  phew: { squash: -0.08, lean: 0.1, nod: 0.05, armL: -0.55, armR: 0.35, swingR: -1.1, elbowR: 2.0, lid: 0.55, brow: 0.3, browTilt: 0.3, smile: 0.35, open: 0.3, wide: 0.6 },
  dizzy: { squash: -0.16, lean: 0.05, tilt: 0.16, roll: 0.25, armL: -0.6, armR: -0.5, lid: 0.5, brow: 0.25, browTilt: 0.4, smile: -0.2, open: 0.4, wide: 0.7, pupil: 0.6 },
  brave: { squash: 0.03, lean: -0.05, nod: -0.32, armL: -0.55, armR: -0.55, swingL: 0.25, swingR: 0.25, elbowL: 1.25, elbowR: 1.25, lid: 0.14, brow: -0.25, browTilt: -0.6, smile: 0.6, open: 0.05, lookY: 0.7 },
};

const eyeGeo = new THREE.SphereGeometry(1, 40, 28), lidGeo = new THREE.SphereGeometry(1.07, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2), browGeo = new THREE.CapsuleGeometry(0.2, 1, 6, 14).rotateZ(Math.PI / 2), noseGeo = new THREE.SphereGeometry(1, 20, 14);
eyeGeo.keep = lidGeo.keep = browGeo.keep = noseGeo.keep = true;

/* the mouth is painted into the skin, so it bends with the face */
const MOUTH = `
uniform vec4 uMouth; uniform vec3 uMouthAt; varying vec3 vRest;          // uMouth: smile, open, wide, - ; uMouthAt: y, half width, on
float mouthTop(float x){ return uMouth.x * (x * x - .45) * .42 + .03; }
vec2 mouthP(){ return vec2(vRest.x / (uMouthAt.y * uMouth.z), (vRest.y - uMouthAt.x) / uMouthAt.y); }
float mouthD(){ vec2 p = mouthP(); if (vRest.z < .1) return 1.; float x = clamp(abs(p.x), 0., 1.), t = mouthTop(x), b = t - (.055 + uMouth.y * .78) * sqrt(max(0., 1. - x * x));
  return max(max(p.y - t, b - p.y), (abs(p.x) - 1.)); }`;

function body(mesh, meta, shells, u) {
  const base = volcanic(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, envMapIntensity: 0.55 }), (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vRest; varying vec2 vAo; varying float vFur;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvRest = position; vAo = uv; vFur = color.a * 1.5;");
    s.vertexShader = s.vertexShader.replace("varying vec3 vRest;", "attribute vec2 uv_; varying vec3 vRest;").replace("vAo = uv;", "vAo = uv_;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec2 vAo; varying float vFur; uniform float uSoot;\n${MOUTH}\n${hash3}`)
      .replace("#include <color_fragment>", `diffuseColor.rgb *= vColor.rgb * mix(.32, 1., vAo.x) * mix(1., .62, clamp(vFur * 2., 0., 1.));
        { vec3 c = floor(vRest * 46.); float scale = hash3(c); diffuseColor.rgb *= mix(1., .86 + .24 * scale, step(vFur, .02) * (1. - vAo.y)); }
        float md = mouthD(); vec2 mp = mouthP(); float inside = smoothstep(.02, -.03, md) * uMouthAt.z, lip = smoothstep(.13, .02, md) * uMouthAt.z;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .42, lip);
        { float t = mouthTop(clamp(abs(mp.x), 0., 1.)), deep = t - mp.y; vec3 m = mix(vec3(.16,.012,.02), vec3(.045,.0,.008), smoothstep(0., .5, deep) * .7);
          float tongue = smoothstep(.10, -.04, length((mp - vec2(0., mouthTop(0.) - uMouth.y * .80 - .02)) / vec2(.60, .34 * uMouth.y + .02)) - .9); m = mix(m, vec3(.78,.12,.13), tongue * step(.15, uMouth.y));
          float teeth = smoothstep(.02, -.01, deep - .17 * min(1., uMouth.y * 2.2)) * smoothstep(.88, .8, abs(mp.x)) * step(.12, uMouth.y); m = mix(m, vec3(.95,.92,.84), teeth);
          diffuseColor.rgb = mix(diffuseColor.rgb, m, inside); }
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.035,.028,.026), uSoot * (.55 + .45 * smoothstep(1.1, .1, vRest.y)));`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(roughness, .28, max(vAo.y, inside * .8));")
      .replace("#include <opaque_fragment>", `{ float rim = pow(1. - max(dot(normal, normalize(vViewPosition)), 0.), 3.); outgoingLight += diffuseColor.rgb * rim * vec3(.5,.62,.9) * .8 * max(0., normal.y * .6 + .5); }\n#include <opaque_fragment>`);
  }, "climber-skin");
  const geo = mesh.geometry; geo.setAttribute("uv_", geo.attributes.uv);
  mesh.material = base; mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
  if (!meta.furry || !shells) return null;

  /* fur: the same body drawn again and again, each time a little bigger, keeping only the dots where a hair passes through */
  const layers = new THREE.InstancedBufferGeometry();
  for (const [k, a] of Object.entries(geo.attributes)) layers.setAttribute(k, a);
  layers.setIndex(geo.index); layers.instanceCount = shells;
  layers.setAttribute("shell", new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: shells }, (_, i) => (i + 1) / shells)), 1));
  const mat = volcanic(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.FrontSide }), (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float shell; attribute vec2 uv_; uniform vec3 uWind; varying vec3 vRest; varying float vShell, vFur, vAo;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvRest = position; vShell = shell; vAo = uv_.x; vFur = color.a * 1.5; transformed += objectNormal * shell * vFur * .076;")
      .replace("#include <skinning_vertex>", "#include <skinning_vertex>\n{ vec3 w = uWind + vec3(0., -.30, 0.); float l = length(w); w *= min(1., .95 / max(l, .01)); transformed += w * shell * shell * vFur * .085; }");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying float vShell, vFur, vAo; uniform float uSoot;\n${MOUTH}\n${hash3}`)
      .replace("#include <color_fragment>", `
        if (vFur < .03) discard;
        if (mouthD() * uMouthAt.z < .10 * uMouthAt.z - .0001) discard;
        mat3 spin = mat3(.80,.36,-.48, -.60,.48,-.64, 0.,.80,.60); vec3 q = spin * vRest;
        vec3 a = q * 92., ca = floor(a), fa = fract(a) - .5; float ha = hash3(ca), hb = hash3(ca + 71.);
        vec3 cl = q * 21.; float clump = hash3(floor(cl)); float cd = length(fract(cl) - .5);
        fa += (vec3(hb, hash3(ca + 13.), ha) - .5) * .35;
        float len = (.55 + .45 * ha) * (1.08 - .5 * cd * (.6 + .6 * clump));
        float r = length(fa) * 1.25; if (vShell > len * (1. - r * r * 1.05)) discard;
        diffuseColor.rgb *= vColor.rgb * mix(.32, 1., vAo) * (.44 + .82 * vShell) * (.84 + .3 * hb) * (.9 + .2 * clump);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.04,.032,.03) * (.6 + vShell), uSoot * (.6 + .4 * smoothstep(1.2, .1, vRest.y)));`)
      .replace("#include <opaque_fragment>", `{ float rim = pow(1. - max(dot(normal, normalize(vViewPosition)), 0.), 2.2); outgoingLight += (diffuseColor.rgb * .9 + .03) * rim * vShell * vec3(.75,.85,1.1) * 1.35 * max(0., dot(normal, (viewMatrix * vec4(0.,1.,0.,0.)).xyz) * .6 + .5); }\n#include <opaque_fragment>`);
  }, "climber-fur");
  const fur = new THREE.SkinnedMesh(layers, mat);
  fur.bind(mesh.skeleton, mesh.bindMatrix); fur.frustumCulled = false; fur.receiveShadow = true;
  mesh.parent.add(fur);
  return fur;
}

function eyeball(iris) {
  return volcanic(new THREE.MeshPhysicalMaterial({ roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 0.7 }), (s) => {
    s.uniforms.uIris = { value: new THREE.Color(iris) }; s.uniforms.uPupil = iris.pupil ?? { value: 1 };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vEye;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvEye = position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vEye; uniform vec3 uIris; uniform float uPupil;\n${hash3}`)
      .replace("#include <color_fragment>", `
        vec3 d = normalize(vEye); float a = acos(clamp(d.z, -1., 1.)), th = atan(d.y, d.x), R = .74, P = .36 * uPupil;
        vec3 white = mix(vec3(.96,.95,.93), vec3(.80,.66,.62), smoothstep(.9, 1.7, a)) * mix(1., .72, smoothstep(.1, .95, d.y));
        float fib = .72 + .30 * sin(th * 23. + sin(th * 9.) * 2.) * .5 + .28 * sin(th * 57.) * .4;
        vec3 ir = uIris * mix(.55, 2.1, smoothstep(P, R, a)) * fib; ir *= mix(1.25, .55, smoothstep(-.5, .5, d.y)); ir = mix(ir, uIris * .10, smoothstep(R - .13, R, a));
        vec3 c = mix(ir, white, smoothstep(R - .025, R + .035, a)); c = mix(vec3(.006), c, smoothstep(P - .03, P + .03, a));
        diffuseColor.rgb = c;`)
      .replace("#include <opaque_fragment>", `{ vec3 n = normal; float h1 = smoothstep(.955, .972, dot(n, normalize(vec3(-.42,.52,.74)))), h2 = smoothstep(.978, .990, dot(n, normalize(vec3(.40,-.34,.85)))); outgoingLight += vec3(1.25) * h1 + vec3(1.,.72,.5) * .28 * h2; }\n#include <opaque_fragment>`);
  }, "climber-eye");
}

export function createClimber(gltf, { shells = 18, seed = 1 } = {}) {
  const group = new THREE.Group(), model = gltf.scene.clone ? gltf.model : gltf.scene, meta = model.userData;
  group.add(model);
  let skin = null; const bone = {};
  model.traverse((o) => { if (o.isSkinnedMesh) skin = o; if (o.isBone) bone[o.name] = o; });
  meta.furry = meta.mouth && meta.nose.r > 0;                       // the green one is smooth like a lizard
  const u = { uMouth: { value: new THREE.Vector4(0.5, 0.1, 1, 0) }, uMouthAt: { value: new V3(meta.mouth.y, meta.mouth.w, 1) }, uWind: { value: new V3() }, uSoot: { value: 0 } };
  const fur = body(skin, meta, shells, u);

  /* face */
  const lidMat = volcanic(new THREE.MeshStandardMaterial({ color: new THREE.Color(meta.skin).multiplyScalar(0.72), roughness: 0.7, side: THREE.DoubleSide, envMapIntensity: 0.4 }), null, "plain");
  const browMat = volcanic(new THREE.MeshStandardMaterial({ color: new THREE.Color(meta.dark).multiplyScalar(0.55), roughness: 0.85, envMapIntensity: 0.3 }), null, "plain");
  const pupil = { value: 1 }, eyeMat = eyeball(Object.assign(new THREE.Color(meta.eye.iris), { pupil }));
  const head = bone.head, at = head.getWorldPosition(new V3()), eyes = [-1, 1].map((side) => {
    const socket = new THREE.Group(), { x, y, z, r } = meta.eye; socket.position.set(side * x - at.x, y - at.y, z - at.z); socket.scale.setScalar(r); socket.rotation.set(-0.06, side * 0.20, 0);
    const ball = new THREE.Mesh(eyeGeo, eyeMat), upper = new THREE.Mesh(lidGeo, lidMat), lower = new THREE.Mesh(lidGeo, lidMat), brow = new THREE.Mesh(browGeo, browMat);
    brow.scale.set(1.05, 0.95, 0.8); ball.castShadow = brow.castShadow = true; upper.receiveShadow = ball.receiveShadow = true;
    socket.add(ball, upper, lower, brow); head.add(socket);
    return { side, socket, ball, upper, lower, brow, r };
  });
  if (meta.nose.r > 0) {
    const nose = new THREE.Mesh(noseGeo, volcanic(new THREE.MeshPhysicalMaterial({ color: meta.nose.c, roughness: 0.3, clearcoat: 0.8, envMapIntensity: 0.8 }), null, "plain"));
    const ray = new THREE.Raycaster(new V3(0, meta.nose.y, 2), new V3(0, 0, -1)); skin.updateMatrixWorld(true); skin.skeleton.update();
    const hit = ray.intersectObject(skin)[0]; nose.position.set(0, meta.nose.y - at.y, (hit ? 2 - hit.distance : 0.4) + meta.nose.r * 0.35 - at.z); nose.scale.set(meta.nose.r * 1.35, meta.nose.r, meta.nose.r); head.add(nose);
  }

  /* springs */
  const S = Object.fromEntries(Object.entries(JOINTS).map(([k, [x, f, z]]) => [k, new Spring(x, f, z)]));
  const soft = {};                                                // ears, tail, tuft: nobody moves them, they follow
  for (const [name, f, z, gain] of [["earL", 3.2, 0.16, 1], ["earR", 3.2, 0.16, 1], ["hornL", 9, 0.5, 0.1], ["hornR", 9, 0.5, 0.1], ["tuft", 2.6, 0.13, 1.5], ["tail1", 2.1, 0.2, 0.8], ["tail2", 2.6, 0.16, 1.2]])
    if (bone[name] && !name.startsWith("horn")) soft[name] = { x: new Spring(0, f, z), z: new Spring(0, f, z), gain };
  const rest = Object.fromEntries(Object.entries(bone).map(([k, b]) => [k, b.position.clone()]));
  let pose = "stand", script = null, wait = 0, flight = null, time = seed * 7.3, blink = 1 + seed, glance = 2, idle = true, danger = 0, spin = new Spring(0, 2, 1), flip = 0, soot = 0, wobble = 0, sink = null, sinking = false, watch = null, impact = 8;
  const was = new V3(), vel = new V3(), wasVel = new V3(), acc = new V3(), wind = new V3(), tmp = new V3(), listeners = {};
  const say = (what, more) => listeners[what]?.(more);

  function goTo(name, stiff = 1) {
    pose = name; const p = POSES[name];
    for (const k in S) { S[k].goal = p[k] ?? JOINTS[k][0]; S[k].f = JOINTS[k][1] * stiff; }
  }
  /* an exact arc: leaves now, arrives at `to` and nowhere else; `out` swings it towards the camera, past the ledges in the way */
  function leap(to, { over = 0.95, out = 1.5, turn = 0, slow = 1 } = {}) {
    const from = group.position.clone(), top = Math.max(from.y, to.y) + over, up = Math.sqrt(2 * (top - from.y) / G), down = Math.sqrt(2 * (top - to.y) / G);
    flight = { from, to: to.clone(), up, down, T: up + down, t: 0, v0: up * G, out, turn, slow };
    return up + down;
  }
  const api = {
    group, bone, S, fur, meta, u,
    on(what, f) { listeners[what] = f; return api; },
    get busy() { return !!script || !!flight; },
    get flying() { return !!flight; }, get scorched() { return !!flight && wobble > 0 && soot > 0.3; },
    /* true from the moment the lava has them until they are gone */
    get sinking() { return sinking; }, taken(scene) { api.play(scene); sinking = true; }, get gone() { return !group.visible; }, vanish() { sinking = false; sink = null; group.visible = false; },
    get landing() { return flight ? flight.to : null; },
    get apex() { return flight ? Math.min(1, flight.t / flight.up) : 0; },
    velocity: vel,
    pose: goTo,
    look(x, y) { watch = x === null ? null : [x, y]; },
    set danger(d) { danger = d; }, get danger() { return danger; },
    /* act out a scene: `scene` is a generator that yields the seconds to wait; a new scene cuts the old one short */
    play(scene, home) { sinking = false; sink = null; wobble = 0; model.rotation.z = 0; group.visible = true; if (still() && home) { api.place(home); return; } script = scene; wait = 0; flight = null; idle = false; flip = 0; model.rotation.set(0, 0, 0); },
    place(to) { script = flight = sink = null; sinking = false; wobble = 0; group.visible = true; idle = true; flip = 0; model.rotation.set(0, 0, 0); group.position.copy(to); was.copy(to); vel.set(0, 0, 0); wasVel.set(0, 0, 0); goTo("stand"); },
    /* fewer layers of fur for a slower computer */
    setShells(n) { if (!fur || fur.geometry.instanceCount === n) return; const a = fur.geometry.attributes.shell; n = Math.min(n, a.count); for (let i = 0; i < n; i++) a.array[i] = (i + 1) / n; a.needsUpdate = true; fur.geometry.instanceCount = n; },
    kick(joint, v) { S[joint].v += v; },
    soot(x = 1) { soot = x; },
    /* ---------- scenes ---------- */
    *jump(to, { big = false, quick = false, rocket = false } = {}) {
      goTo("crouch", 1.3); if (big) { S.squash.goal = -0.5; } say("gather", { big });
      if (big) for (let i = 0; i < 7; i++) { S.tilt.v += (i % 2 ? 1 : -1) * 1.5; yield 0.07; } else yield quick ? 0.16 : 0.27;
      goTo("fly", 2.2); S.squash.v += big ? 9 : 7; const T = leap(to, { over: big ? 1.35 : 0.95, out: big ? 2.6 : 1.55, turn: big && !rocket ? 1 : 0, slow: rocket ? 1.25 : 1 });
      say("takeoff", { big });
      yield flightTime(0.62); goTo("float", 1.1); yield flightTime(1.06, true); goTo("fall", 1.3); yield () => !flight;
      const hit = clamp(impact, 5, 14); goTo("land", 1.6); S.squash.v -= hit * 0.78; S.nod.v += hit * 0.55; S.armL.v -= hit; S.armR.v -= hit; say("land", { power: hit, big });
      yield 0.15; goTo(big ? "tada" : "cheer", 1); S.squash.v += 2.4; yield big ? 1.3 : 0.75; goTo("stand"); idle = true;
    },
    /* the ledge cracks: arms like windmills, then a long breath out */
    *stumble() {
      goTo("shock", 1.5); S.squash.v += 4; say("crack"); yield 0.22; wobble = 1;
      for (let i = 0; i < 6; i++) { S.tilt.v += (i % 2 ? 1 : -1) * (3.4 - i * 0.35); S.lean.v += (i % 2 ? -1 : 1) * 1.8; yield 0.17; }
      wobble = 0; goTo("scared", 1.2); yield 0.45; goTo("phew"); yield 1.0; goTo("sad"); yield 0.7; goTo("stand"); idle = true;
    },
    /* the rock bursts and there is no lower one: legs run in the air until a new rock slides in underneath */
    *scramble(to) {
      goTo("shock", 1.6); say("crack"); wobble = 1; S.squash.v += 4; yield 0.45; say("break", { quick: true }); goTo("shock", 1.4); leap(to, { over: 1.0, out: 0.25 });
      for (let i = 0; flight && i < 9; i++) { S.armL.v += i % 2 ? 9 : -9; S.armR.v += i % 2 ? -9 : 9; S.footLz.v += i % 2 ? 3 : -3; S.footRz.v += i % 2 ? -3 : 3; S.tilt.v += i % 2 ? 1.6 : -1.6; yield 0.1; } yield () => !flight;
      wobble = 0; goTo("land", 1.6); S.squash.v -= 9; say("land", { power: 11, hard: true }); yield 0.3; goTo("scared", 1.3); yield 0.6; goTo("phew"); yield 1; goTo("stand"); idle = true;
    },
    /* the shield holds: a flinch, one eye open, then very proud */
    *saved() { goTo("shock", 1.6); S.squash.v -= 6; say("crack"); yield 0.5; goTo("scared", 1.4); yield 0.4; goTo("tada", 1.2); S.squash.v += 4; yield 1.0; goTo("stand"); idle = true; },
    /* the ledge gives way */
    *drop(to, turn = -1) {
      goTo("shock", 1.6); say("crack"); wobble = 1; S.squash.v += 3; yield 0.5; say("break", {});
      if (to.distanceTo(group.position) > 0.1) { leap(to, { over: 0.28, out: 1.5, turn }); yield () => !flight; }
      wobble = 0; goTo("dizzy", 1.4); S.squash.v -= 11; S.nod.v += 5; S.roll.v += 4; say("land", { power: 12, hard: true });
      yield 1.15; S.turn.v += 7; S.roll.v -= 5; yield 0.25; S.turn.v -= 9; yield 0.3; goTo("brave"); yield 0.8; goTo("stand"); idle = true;
    },
    /* the lava takes them. `surface()` is the height of the lava here. rising: it climbs over the rock, first the feet, then up to
       the chest. broken: the rock bursts and there is only lava below. falling: already in the air. Then up once more, one last wave, and gone. */
    *swallow(surface, how, spot) {
      const deep = (d, T, bob = 0) => { sink = { surface, from: sink ? sink.d : surface() - group.position.y, d: 0, to: d, T, t: 0, bob }; return () => !sink || sink.t >= sink.T; };
      if (how === "rising") {
        goTo("shock", 1.8); S.squash.v += 6; S.nod.goal = 0.35; S.lookY.goal = -1; say("caught", { rise: 0.3 });
        for (let i = 0; i < 5; i++) { S.hop.v += 2.6; S[i % 2 ? "footLy" : "footRy"].v += 5; S.tilt.v += i % 2 ? 3 : -3; S.squash.v += 2.5; yield 0.15; }     // hot! hot! hot!
        say("caught", { rise: 0.85 }); wobble = 1; const feet = group.position.y; let waited = 0; yield () => surface() > feet + 0.62 || (waited += 1 / 90) > 1.2;
      } else {
        goTo("shock", 1.7); if (how === "broken") { say("crack"); wobble = 1; S.squash.v += 4; yield 0.5; say("break", {}); }
        const p = group.position; say("caught", { rise: 0.15 }); leap(tmp.set(spot.x, Math.min(p.y - 0.4, surface() - 0.5), spot.z + 0.35).clone(), { over: 0.6, out: 0.9, turn: -1 }); wobble = 1; yield () => !flight;
        say("splash", { power: 1.9 }); S.squash.v -= 7; yield deep(1.75, 0.3); yield 0.25; say("splash", { power: 0.8 }); S.squash.v += 9; yield deep(0.5, 0.35);
      }
      goTo("shock", 1.6); wobble = 1; say("glub"); yield deep(0.78, 0.5, 1); yield deep(0.5, 0.45, 1);                                       // nearly free...
      say("glub"); goTo("scared", 1.3); wobble = 1; yield deep(1.02, 0.6, 1); wobble = 0; for (const [k, v] of [["armR", 1.6], ["swingR", 0], ["elbowR", 0.05], ["armL", 0.2], ["elbowL", 0.3], ["nod", -0.45], ["lookY", 0.7], ["browTilt", 0.9], ["squash", 0.36], ["open", 0.7]]) S[k].goal = v;
      say("glub"); const down = deep(1.56, 0.9); for (let i = 0; i < 6; i++) { S.handR.v += i % 2 ? 11 : -11; S.armR.v += i % 2 ? 4 : -4; yield 0.16; } yield down;          // only the hand
      say("glub"); yield deep(2.6, 0.55); api.vanish(); say("gone");
    },
    /* hot feet: straight up like a firework, smoke behind */
    *scorch(to) {
      goTo("shock", 2); soot = 1; S.squash.v += 9; say("scorch"); leap(to, { over: 1.7, out: 2.1, turn: 2 }); wobble = 1; yield () => !flight;
      wobble = 0; goTo("land", 1.6); S.squash.v -= 12; say("land", { power: 12, hard: true }); yield 0.25; goTo("scared", 1.3);
      for (let i = 0; i < 6; i++) { S.hop.v += 1.2; S.tilt.v += (i % 2 ? 2 : -2); yield 0.15; } goTo("phew"); yield 1; goTo("stand"); idle = true;
    },
    *party(low = false) {                                                    // low: there is a rock overhead, so to the front of this one, and small hops
      const at = group.position.clone(); if (low) at.z += 0.6;
      for (let i = 0; ; i++) { goTo("crouch", 1.5); yield 0.2; goTo("fly", 2); S.squash.v += 4.4; leap(at.clone(), { over: low ? 0.3 : 0.85 + (i % 3) * 0.2, out: 0, turn: i % 3 === 2 && !low ? 1 : 0 }); say("takeoff", {}); yield () => !flight; goTo("land", 1.6); S.squash.v -= 8; say("land", { power: 7 }); yield 0.14; goTo(i % 2 ? "tada" : "cheer", 1.1); S.tilt.v += i % 2 ? 3 : -3; yield 0.55; }
    },
    *gulp() { goTo("scared", 1.2); yield 1.4; goTo("brave", 1); yield 1.6; goTo("stand"); idle = true; },
    *droop() { goTo("sad"); yield 1e9; },
    *watchUp() { goTo("brave"); S.nod.goal = -0.55; S.brow.goal = 0.5; S.browTilt.goal = 0; S.open.goal = 0.4; yield 2.2; goTo("stand"); idle = true; },
    tick(real) {
      time += real;
      for (let left = Math.min(real, 0.1); left > 1e-5;) { const dt = Math.min(left, 1 / 90); left -= dt; step(dt); }
      draw();
    },
    dispose() { fur?.geometry.dispose(); fur?.material.dispose(); },
  };
  const flightTime = (part, more) => () => !flight || flight.t >= flight.up * (more ? part + 0.12 : part);

  function step(dt) {
    if (script) {
      if (typeof wait === "function" ? wait() : (wait -= dt) <= 0) { const n = script.next(); if (n.done) script = null; else wait = n.value; }
    }
    const p = group.position;
    if (flight) {
      const f = flight, near = 1 - Math.min(1, Math.abs(f.t - f.up) / 0.35);  // time stretches a little at the top of the arc
      f.t = Math.min(f.T, f.t + dt * (1 - 0.35 * near * (f.turn ? 1.3 : 0.7)));
      const k = f.t / f.T; p.lerpVectors(f.from, f.to, k); p.y = f.from.y + f.v0 * f.t - G * f.t * f.t / 2; p.z += Math.sin(Math.PI * k) * f.out;
      if (f.turn) { const e = clamp((k - 0.12) / 0.74, 0, 1); model.rotation.x = -f.turn * Math.PI * 2 * (e * e * (3 - 2 * e)); model.position.set(0, 0.68 - 0.68 * Math.cos(model.rotation.x), -0.68 * Math.sin(model.rotation.x)); }
      if (f.t >= f.T) { impact = Math.abs(f.v0 - G * f.T); p.copy(f.to); flight = null; model.rotation.x = 0; model.position.set(0, 0, 0); }
    }
    if (sink) { const k = sink; k.t = Math.min(k.T, k.t + dt); const e = k.t / k.T; k.d = k.from + (k.to - k.from) * e * e * (3 - 2 * e); p.y = k.surface() - k.d + (k.bob ? Math.sin(time * 7) * 0.035 : 0); if (k.d > 0) model.rotation.z = Math.sin(time * 3.1) * 0.1 * Math.min(1, k.d); }
    vel.copy(p).sub(was).divideScalar(dt); was.copy(p); acc.copy(vel).sub(wasVel).divideScalar(dt).clampLength(0, 120); wasVel.copy(vel);
    if (wobble) { const s = time * 15; S.armL.goal = 0.35 + Math.sin(s) * 1.1; S.armR.goal = 0.35 + Math.sin(s + 2.2) * 1.1; S.swingL.goal = Math.cos(s) * 0.9; S.swingR.goal = Math.cos(s + 2.2) * 0.9; }
    if (idle && !still()) {
      const calm = 1 - danger;
      S.squash.goal = Math.sin(time * 2.1) * 0.022 - 0.1 * danger; S.armL.goal = -0.78 + Math.sin(time * 2.1 + 0.6) * 0.05; S.armR.goal = -0.78 + Math.sin(time * 2.1 + 0.9) * 0.05;
      S.tilt.goal = Math.sin(time * 0.62 + seed) * 0.05 * calm; S.lean.goal = Math.sin(time * 0.47 + seed * 2) * 0.03;
      if (danger > 0.35) { const p2 = POSES.scared; for (const k of ["swingL", "swingR", "elbowL", "elbowR", "armL", "armR", "brow", "browTilt", "smile", "open", "wide", "pupil", "eye"]) S[k].goal = THREE.MathUtils.lerp(POSES.stand[k] ?? JOINTS[k][0], p2[k], danger); S.tilt.v += Math.sin(time * 58) * danger * 26 * dt * 6; }
      else for (const k of ["swingL", "swingR", "elbowL", "elbowR", "brow", "browTilt", "smile", "open", "wide", "pupil", "eye"]) S[k].goal = JOINTS[k][0];
      if ((glance -= dt) <= 0) { glance = 1.4 + Math.random() * 2.6; const r = Math.random(), t = watch && r < 0.5 ? watch : r < 0.3 + danger ? [0, -0.9] : r < 0.55 ? [0, 0.9] : [Math.random() * 1.6 - 0.8, Math.random() * 0.5]; S.lookX.goal = t[0]; S.lookY.goal = t[1]; S.turn.goal = t[0] * 0.5; S.nod.goal = -t[1] * 0.35; }
    }
    if ((blink -= dt) <= 0) { blink = 1.6 + Math.random() * 3.4; S.lid.x = Math.max(S.lid.x, 1.05); S.lid.v = 0; }
    /* what is loose lags behind the body, then swings past it */
    const push = acc.y * 0.0105 + S.squash.v * 0.10, side = acc.x * 0.012 + S.tilt.v * 0.14, fwd = acc.z * 0.008 + S.lean.v * 0.12;
    for (const k in soft) { const e = soft[k], ear = k.startsWith("ear"), s = k === "earR" ? -1 : 1; e.z.goal = clamp((ear ? -s * push * 1.2 : 0) + side, -1, 1) * e.gain; e.x.goal = clamp((k.startsWith("tail") ? push * 1.3 : 0) - fwd - (ear ? 0 : push * 0.4 * (k === "tuft" ? 1 : 0)), -1.1, 1.1) * e.gain; e.x.tick(dt); e.z.tick(dt); }
    for (const k in S) S[k].tick?.(dt);
    wind.lerp(tmp.copy(vel).multiplyScalar(-0.13).add({ x: Math.sin(time * 1.7 + p.y) * 0.08, y: 0.05 + danger * 0.2, z: 0 }), 1 - Math.exp(-9 * dt));
    soot = Math.max(0, soot - dt * 0.16);
  }
  function draw() {
    const s = (k) => S[k].x, q = clamp(s("squash"), -0.52, 0.36), y = 1 + q, w = 1 / Math.sqrt(y);
    bone.hips.scale.set(w, y, w); bone.hips.position.set(0, rest.hips.y * y + s("hop") * 0.1, 0); bone.hips.rotation.set(s("lean") * 0.5, s("twist") + s("turn") * 0.15, s("tilt") * 0.6);
    bone.spine.rotation.set(s("lean") * 0.5, s("turn") * 0.2, s("tilt") * 0.5); bone.head.rotation.set(s("nod"), s("turn") * 0.75, s("roll") + s("tilt") * 0.3);
    for (const [k, d] of [["L", 1], ["R", -1]]) {
      bone[`arm${k}`].rotation.set(0, s(`swing${k}`) * d, (s(`arm${k}`) + 0.32) * d, "YZX"); bone[`fore${k}`].rotation.set(0, -s(`elbow${k}`) * d, s(`elbow${k}`) * 0.25 * d); bone[`hand${k}`].rotation.set(0, 0, (s(`hand${k}`) - S[`arm${k}`].v * 0.03) * d);
      const f = bone[`foot${k}`]; f.position.set(rest[`foot${k}`].x + s(`foot${k}x`) + (w - 1) * 0.12 * d, rest[`foot${k}`].y + s(`foot${k}y`), rest[`foot${k}`].z + s(`foot${k}z`)); f.rotation.set(s(`foot${k}p`), 0.12 * d, 0);
    }
    for (const k in soft) bone[k].rotation.set(soft[k].x.x, 0, soft[k].z.x);
    const lid = clamp(s("lid"), -0.05, 1), under = clamp(s("under"), 0, 1);
    for (const e of eyes) {
      e.socket.scale.setScalar(e.r * s("eye"));
      e.ball.rotation.set(-clamp(s("lookY"), -1, 0.8) * 0.34, clamp(s("lookX"), -1, 1) * 0.42 - e.side * 0.17, 0);
      e.upper.rotation.set(-0.84 + lid * 2.15, 0, e.side * s("browTilt") * -0.22); e.lower.rotation.set(Math.PI + 0.72 - under * 0.62 - lid * 0.25, 0, 0);
      e.brow.position.set(e.side * 0.06, 1.13 + s("brow") * 0.34 - lid * 0.1, 0.62); e.brow.rotation.set(0, e.side * 0.35, e.side * -(0.12 + s("browTilt") * 0.5));
    }
    pupil.value = s("pupil"); u.uMouth.value.set(s("smile"), clamp(s("open"), 0, 1.1), s("wide"), 0); u.uWind.value.copy(wind); u.uSoot.value = Math.min(1, soot * 1.4) * 0.55;
  }
  goTo("stand"); draw();
  return api;
}
