/* A cast of friends: sculpted bodies with fur or smooth skin, living eyes and a face, on a skeleton where every joint is a spring.
   Nobody draws the in-between pictures: a pose only says where each joint WANTS to be, and the springs overshoot, wobble and
   settle. That is where the bounce comes from. Where a friend stands is never left to a spring: jumps are exact arcs and
   swims are exact curves.
     createFriend(gltf, { paint, scenes, water })   paint: gives a material the light of the game's place: (material, more, key) and it MUST
                                                    run more(shader): that draws the fur and the irises. Leave it out for daylight
                                                    scenes: (tools) => ({ *name() {...} }), the game's own acted scenes
                                                    water: hangs in the water and kicks softly instead of standing */
import * as THREE from "three";
import { still } from "./motion.js";
import { plain } from "./powers.js";
const TAU = Math.PI * 2;

export const FRIENDS = ["blue", "red", "yellow", "green"];
/* the first cast (Lava Climb's); every other game sculpts its own four and gives its own folder: castFiles(new URL("./art/", import.meta.url)) */
export const castFiles = (folder = new URL("../art/", import.meta.url)) => FRIENDS.map((name) => new URL(`${name}.glb`, folder).href);
export const hash3 = `float hash3(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }`;

const G = 17;                                                     // gravity of this world, in units per second squared
const V3 = THREE.Vector3, clamp = THREE.MathUtils.clamp;
export class Spring {
  constructor(x = 0, f = 4, z = 0.45) { Object.assign(this, { x, v: 0, goal: x, f, z }); }   // f: swings per second; z: 1 = no overshoot
  tick(dt) { const w = this.f * 6.2832; this.v += ((this.goal - this.x) * w * w - 2 * this.z * w * this.v) * dt; this.x += this.v * dt; }
  set(x) { this.x = this.goal = x; this.v = 0; }
}
/* every joint that can move, with its own spring: [resting value, swings per second, damping] */
export const JOINTS = {
  squash: [0, 3.1, 0.26], lean: [0, 2.6, 0.4], tilt: [0, 2.4, 0.38], twist: [0, 2.6, 0.5], hop: [0, 3.4, 0.5],
  nod: [0, 3, 0.42], turn: [0, 3, 0.55], roll: [0, 2.8, 0.4],
  armL: [-0.25, 3, 0.36], armR: [-0.25, 3, 0.36], swingL: [0, 3, 0.4], swingR: [0, 3, 0.4], elbowL: [0.35, 3.4, 0.4], elbowR: [0.35, 3.4, 0.4], handL: [0, 4, 0.4], handR: [0, 4, 0.4],
  footLx: [0, 4, 0.7], footLy: [0, 4, 0.7], footLz: [0, 4, 0.7], footLp: [0, 4, 0.6], footRx: [0, 4, 0.7], footRy: [0, 4, 0.7], footRz: [0, 4, 0.7], footRp: [0, 4, 0.6],
  lid: [0, 7, 0.7], under: [0, 6, 0.8], brow: [0, 5, 0.6], browTilt: [0, 5, 0.6], smile: [0.55, 5, 0.6], open: [0.05, 5, 0.6], wide: [1, 5, 0.6], pupil: [1, 4, 0.8], lookX: [0, 7, 0.8], lookY: [0, 7, 0.8], eye: [1, 5, 0.4],
};
/* arms: 0 = straight out, negative = down, positive = up. lid: 0 open, 1 shut. */
export const POSES = {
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

function body(mesh, meta, shells, u, paint) {
  const base = paint(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, envMapIntensity: 0.55 }), (s) => {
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
  }, "friend-skin");
  const geo = mesh.geometry; geo.setAttribute("uv_", geo.attributes.uv);
  mesh.material = base; mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
  if (!meta.furry || !shells) return null;

  /* fur: the same body drawn again and again, each time a little bigger, keeping only the dots where a hair passes through */
  const layers = new THREE.InstancedBufferGeometry();
  for (const [k, a] of Object.entries(geo.attributes)) layers.setAttribute(k, a);
  layers.setIndex(geo.index); layers.instanceCount = shells;
  layers.setAttribute("shell", new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: shells }, (_, i) => (i + 1) / shells)), 1));
  const mat = paint(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.FrontSide }), (s) => {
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
  }, "friend-fur");
  const fur = new THREE.SkinnedMesh(layers, mat);
  fur.bind(mesh.skeleton, mesh.bindMatrix); fur.frustumCulled = false; fur.receiveShadow = true;
  mesh.parent.add(fur);
  return fur;
}

export function eyeball(iris, paint = plain) {
  return paint(new THREE.MeshPhysicalMaterial({ roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 0.7 }), (s) => {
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
  }, "friend-eye");
}

export function createFriend(gltf, { shells = 18, seed = 1, paint = plain, scenes = () => ({}), water = false } = {}) {
  const group = new THREE.Group(), model = gltf.scene.clone ? gltf.model : gltf.scene, meta = model.userData;
  group.add(model);
  let skin = null; const bone = {};
  model.traverse((o) => { if (o.isSkinnedMesh) skin = o; if (o.isBone) bone[o.name] = o; });
  meta.furry = meta.fur ?? meta.nose.r > 0;                        // the green climber is smooth like a lizard; a cast can say it itself
  const u = { uMouth: { value: new THREE.Vector4(0.5, 0.1, 1, 0) }, uMouthAt: { value: new V3(meta.mouth.y, meta.mouth.w, 1) }, uWind: { value: new V3() }, uSoot: { value: 0 } };
  const fur = body(skin, meta, shells, u, paint);

  /* face */
  const lidMat = paint(new THREE.MeshStandardMaterial({ color: new THREE.Color(meta.skin).multiplyScalar(0.72), roughness: 0.7, side: THREE.DoubleSide, envMapIntensity: 0.4 }), null, "plain");
  const browMat = paint(new THREE.MeshStandardMaterial({ color: new THREE.Color(meta.dark).multiplyScalar(0.55), roughness: 0.85, envMapIntensity: 0.3 }), null, "plain");
  const pupil = { value: 1 }, eyeMat = eyeball(Object.assign(new THREE.Color(meta.eye.iris), { pupil }), paint);
  const head = bone.head, at = head.getWorldPosition(new V3()), eyes = [-1, 1].map((side) => {
    const socket = new THREE.Group(), { x, y, z, r } = meta.eye; socket.position.set(side * x - at.x, y - at.y, z - at.z); socket.scale.setScalar(r); socket.rotation.set(-0.06, side * 0.20, 0);
    const ball = new THREE.Mesh(eyeGeo, eyeMat), upper = new THREE.Mesh(lidGeo, lidMat), lower = new THREE.Mesh(lidGeo, lidMat), brow = new THREE.Mesh(browGeo, browMat);
    brow.scale.set(1.05, 0.95, 0.8); ball.castShadow = brow.castShadow = true; upper.receiveShadow = ball.receiveShadow = true;
    socket.add(ball, upper, lower, brow); head.add(socket);
    return { side, socket, ball, upper, lower, brow, r };
  });
  if (meta.nose.r > 0) {
    const nose = new THREE.Mesh(noseGeo, paint(new THREE.MeshPhysicalMaterial({ color: meta.nose.c, roughness: 0.3, clearcoat: 0.8, envMapIntensity: 0.8 }), null, "plain"));
    const ray = new THREE.Raycaster(new V3(0, meta.nose.y, 2), new V3(0, 0, -1)); skin.updateMatrixWorld(true); skin.skeleton.update();
    const hit = ray.intersectObject(skin)[0]; nose.position.set(0, meta.nose.y - at.y, (hit ? 2 - hit.distance : 0.4) + meta.nose.r * 0.35 - at.z); nose.scale.set(meta.nose.r * 1.35, meta.nose.r, meta.nose.r); head.add(nose);
  }

  /* springs */
  const S = Object.fromEntries(Object.entries(JOINTS).map(([k, [x, f, z]]) => [k, new Spring(x, f, z)]));
  const soft = {};                                                // ears, tail, tuft: nobody moves them, they follow
  for (const [name, f, z, gain] of [["earL", 3.2, 0.16, 1], ["earR", 3.2, 0.16, 1], ["hornL", 9, 0.5, 0.1], ["hornR", 9, 0.5, 0.1], ["tuft", 2.6, 0.13, 1.5], ["tail1", 2.1, 0.2, 0.8], ["tail2", 2.6, 0.16, 1.2]])
    if (bone[name] && !name.startsWith("horn")) soft[name] = { x: new Spring(0, f, z), z: new Spring(0, f, z), gain };
  const rest = Object.fromEntries(Object.entries(bone).map(([k, b]) => [k, b.position.clone()]));
  /* what a scene may read and change */
  const m = { wobble: 0, soot: 0, sink: null, sinking: false, idle: true, flight: null, path: null, impact: 8, time: seed * 7.3, bank: new Spring(0, 1.5, 0.75), pitch: new Spring(0, 1.5, 0.75), steer: null };
  let pose = "stand", script = null, wait = 0, blink = 1 + seed, glance = 2, danger = 0, watch = null, stroke = 0;
  const was = new V3(), vel = new V3(), wasVel = new V3(), acc = new V3(), wind = new V3(), tmp = new V3(), listeners = {};
  const say = (what, more) => listeners[what]?.(more);

  function goTo(name, stiff = 1) {
    pose = name; const p = POSES[name];
    for (const k in S) { S[k].goal = p[k] ?? JOINTS[k][0]; S[k].f = JOINTS[k][1] * stiff; }
  }
  /* an exact arc: leaves now, arrives at `to` and nowhere else; `out` swings it towards the camera, past the ledges in the way */
  function leap(to, { over = 0.95, out = 1.5, turn = 0, slow = 1 } = {}) {
    const from = group.position.clone(), top = Math.max(from.y, to.y) + over, up = Math.sqrt(2 * (top - from.y) / G), down = Math.sqrt(2 * (top - to.y) / G);
    m.flight = { from, to: to.clone(), up, down, T: up + down, t: 0, v0: up * G, out, turn, slow };
    return up + down;
  }
  const api = {
    group, bone, S, fur, meta, u,
    on(what, f) { listeners[what] = f; return api; },
    get busy() { return !!script || !!m.flight; },
    get flying() { return !!m.flight || !!m.path; }, get scorched() { return !!m.flight && m.wobble > 0 && m.soot > 0.3; },
    /* true from the moment the lava has them until they are gone */
    get sinking() { return m.sinking; }, taken(scene) { api.play(scene); m.sinking = true; }, get gone() { return !group.visible; }, vanish() { m.sinking = false; m.sink = null; group.visible = false; },
    get landing() { return m.flight ? m.flight.to : null; },
    get apex() { return m.flight ? Math.min(1, m.flight.t / m.flight.up) : 0; },
    velocity: vel,
    pose: goTo,
    look(x, y) { watch = x === null ? null : [x, y]; },
    set danger(d) { danger = d; }, get danger() { return danger; },
    /* act out a scene: `scene` is a generator that yields the seconds to wait; a new scene cuts the old one short */
    play(scene, home) { m.dry = false; m.sinking = false; m.sink = null; m.wobble = 0; model.rotation.z = 0; group.visible = true; if (still() && home) { api.place(home); return; } script = scene; wait = 0; m.flight = m.path = m.steer = null; m.roll = 0; m.held = m.carry = false; m.idle = false; if (!water) model.rotation.set(0, 0, 0); },
    place(to) { m.dry = false; script = m.flight = m.sink = m.path = m.steer = null; m.roll = 0; m.held = m.carry = false; lean.identity(); roll.set(0); m.sinking = false; m.wobble = 0; group.visible = true; m.idle = true; model.rotation.set(0, 0, 0); group.position.copy(to); was.copy(to); vel.set(0, 0, 0); wasVel.set(0, 0, 0); goTo("stand"); },
    /* fewer layers of fur for a slower computer */
    setShells(n) { if (!fur || fur.geometry.instanceCount === n) return; const a = fur.geometry.attributes.shell; n = Math.min(n, a.count); for (let i = 0; i < n; i++) a.array[i] = (i + 1) / n; a.needsUpdate = true; fur.geometry.instanceCount = n; },
    kick(joint, v) { S[joint].v += v; },
    soot(x = 1) { m.soot = x; },
    /* a dance that does not end, a gulp before a brave try, sadness, looking up at the others */
    *party(low = false) {                                                    // low: something is overhead, so to the front and with small hops
      const at = group.position.clone(); if (low) at.z += 0.6;
      for (let i = 0; ; i++) { goTo("crouch", 1.5); yield 0.2; goTo("fly", 2); S.squash.v += 4.4; leap(at.clone(), { over: low ? 0.3 : 0.85 + (i % 3) * 0.2, out: 0, turn: i % 3 === 2 && !low ? 1 : 0 }); say("takeoff", {}); yield () => !m.flight; goTo("land", 1.6); S.squash.v -= 8; say("land", { power: 7 }); yield 0.14; goTo(i % 2 ? "tada" : "cheer", 1.1); S.tilt.v += i % 2 ? 3 : -3; yield 0.55; }
    },
    *gulp() { goTo("scared", 1.2); yield 1.4; goTo("brave", 1); yield 1.6; goTo("stand"); m.idle = true; },
    *droop() { goTo("sad"); yield 1e9; },
    *watchUp() { goTo("brave"); S.nod.goal = -0.55; S.brow.goal = 0.5; S.browTilt.goal = 0; S.open.goal = 0.4; yield 2.2; goTo("stand"); m.idle = true; },
    tick(real) {
      m.time += real;
      for (let left = Math.min(real, 0.1); left > 1e-5;) { const dt = Math.min(left, 1 / 90); left -= dt; step(dt); }
      draw();
    },
    dispose() { fur?.geometry.dispose(); fur?.material.dispose(); },
  };
  /* an exact swim along a smooth line through `points`, in T seconds: slow, fast, slow, with a push at every stroke */
  function swim(points, T, { strokes = Math.max(1, Math.round(T / 0.6)), roll = 0, ease = 1 } = {}) {
    m.path = { line: new THREE.CatmullRomCurve3([group.position.clone(), ...points.map((q) => q.clone())], false, "centripetal"), end: points.at(-1).clone(), T, t: 0, strokes, roll, ease }; m.idle = false;
    return () => !m.path || m.path.t >= m.path.T;
  }
  const flightTime = (part, more) => () => !m.flight || m.flight.t >= m.flight.up * (more ? part + 0.12 : part);

  function step(dt) {
    if (script) {
      if (typeof wait === "function" ? wait() : (wait -= dt) <= 0) { const n = script.next(); if (n.done) script = null; else wait = n.value; }
    }
    const p = group.position;
    if (m.flight) {
      const f = m.flight, near = 1 - Math.min(1, Math.abs(f.t - f.up) / 0.35);  // time stretches a little at the top of the arc
      f.t = Math.min(f.T, f.t + dt * (1 - 0.35 * near * (f.turn ? 1.3 : 0.7)));
      const k = f.t / f.T; p.lerpVectors(f.from, f.to, k); p.y = f.from.y + f.v0 * f.t - G * f.t * f.t / 2; p.z += Math.sin(Math.PI * k) * f.out;
      if (f.turn) { const e = clamp((k - 0.12) / 0.74, 0, 1); model.rotation.x = -f.turn * Math.PI * 2 * (e * e * (3 - 2 * e)); model.position.set(0, 0.68 - 0.68 * Math.cos(model.rotation.x), -0.68 * Math.sin(model.rotation.x)); }
      if (f.t >= f.T) { m.impact = Math.abs(f.v0 - G * f.T); p.copy(f.to); m.flight = null; model.rotation.x = 0; model.position.set(0, 0, 0); }
    }
    if (m.sink) { const k = m.sink; k.t = Math.min(k.T, k.t + dt); const e = k.t / k.T; k.d = k.from + (k.to - k.from) * e * e * (3 - 2 * e); p.y = k.surface() - k.d + (k.bob ? Math.sin(m.time * 7) * 0.035 : 0); if (k.d > 0) model.rotation.z = Math.sin(m.time * 3.1) * 0.1 * Math.min(1, k.d); }
    if (m.path) {
      const f = m.path; f.t = Math.min(f.T, f.t + dt); const x = f.t / f.T, e = f.ease ? x * x * (3 - 2 * x) : x, k = clamp(e - Math.sin(e * f.strokes * TAU) / (f.strokes * TAU) * 0.55 * Math.min(1, x * 5, (1 - x) * 5), 0, 1);
      f.line.getPointAt(k, p); stroke += (f.strokes / f.T) * dt * TAU; if (f.t >= f.T) { p.copy(f.end); m.path = null; }
    }
    vel.copy(p).sub(was).divideScalar(dt); was.copy(p); acc.copy(vel).sub(wasVel).divideScalar(dt).clampLength(0, 120); wasVel.copy(vel);
    if (m.wobble) { const s = m.time * 15; S.armL.goal = 0.35 + Math.sin(s) * 1.1; S.armR.goal = 0.35 + Math.sin(s + 2.2) * 1.1; S.swingL.goal = Math.cos(s) * 0.9; S.swingR.goal = Math.cos(s + 2.2) * 0.9; }
    if (m.idle && !still()) {
      const calm = 1 - danger;
      S.squash.goal = Math.sin(m.time * 2.1) * 0.022 - 0.1 * danger; S.armL.goal = -0.78 + Math.sin(m.time * 2.1 + 0.6) * 0.05; S.armR.goal = -0.78 + Math.sin(m.time * 2.1 + 0.9) * 0.05;
      S.tilt.goal = Math.sin(m.time * 0.62 + seed) * 0.05 * calm; S.lean.goal = Math.sin(m.time * 0.47 + seed * 2) * 0.03;
      if (danger > 0.35) { const p2 = POSES.scared; for (const k of ["swingL", "swingR", "elbowL", "elbowR", "armL", "armR", "brow", "browTilt", "smile", "open", "wide", "pupil", "eye"]) S[k].goal = THREE.MathUtils.lerp(POSES.stand[k] ?? JOINTS[k][0], p2[k], danger); S.tilt.v += Math.sin(m.time * 58) * danger * 26 * dt * 6; }
      else for (const k of ["swingL", "swingR", "elbowL", "elbowR", "brow", "browTilt", "smile", "open", "wide", "pupil", "eye"]) S[k].goal = JOINTS[k][0];
      if ((glance -= dt) <= 0) { glance = 1.4 + Math.random() * 2.6; const r = Math.random(), t = watch && r < 0.5 ? watch : r < 0.3 + danger ? [0, -0.9] : r < 0.55 ? [0, 0.9] : [Math.random() * 1.6 - 0.8, Math.random() * 0.5]; S.lookX.goal = t[0]; S.lookY.goal = t[1]; S.turn.goal = t[0] * 0.5; S.nod.goal = -t[1] * 0.35; }
    }
    if (water && group.visible) float(dt);
    if ((blink -= dt) <= 0) { blink = 1.6 + Math.random() * 3.4; S.lid.x = Math.max(S.lid.x, 1.05); S.lid.v = 0; }
    /* what is loose lags behind the body, then swings past it */
    const push = acc.y * 0.0105 + S.squash.v * 0.10, side = acc.x * 0.012 + S.tilt.v * 0.14, fwd = acc.z * 0.008 + S.lean.v * 0.12;
    for (const k in soft) { const e = soft[k], ear = k.startsWith("ear"), s = k === "earR" ? -1 : 1; e.z.goal = clamp((ear ? -s * push * 1.2 : 0) + side, -1, 1) * e.gain; e.x.goal = clamp((k.startsWith("tail") ? push * 1.3 : 0) - fwd - (ear ? 0 : push * 0.4 * (k === "tuft" ? 1 : 0)), -1.1, 1.1) * e.gain; e.x.tick(dt); e.z.tick(dt); }
    for (const k in S) S[k].tick?.(dt);
    wind.lerp(tmp.copy(vel).multiplyScalar(-0.13).add({ x: Math.sin(m.time * 1.7 + p.y) * 0.08, y: 0.05 + danger * 0.2, z: 0 }), 1 - Math.exp(-9 * dt));
    m.soot = Math.max(0, m.soot - dt * 0.16);
  }
  /* in the water: the head leads where the swim goes, feet kick, arms pull; at rest everything drifts */
  const lean = new THREE.Quaternion(), want = new THREE.Quaternion(), dir = new V3(), UP = new V3(0, 1, 0), spinQ = new THREE.Quaternion(), roll = new Spring(0, 1.7, 0.6);
  function float(dt) {
    const speed = vel.length(), fast = clamp(speed / 2.2, 0, 1), t = m.time * 1.0 + seed * 2, calm = still() ? 0 : 1; if (m.idle) stroke += dt * 3.1 * calm;
    if (m.steer) want.setFromUnitVectors(UP, m.steer); else if (speed > 0.25 && !m.dry) { dir.copy(vel).normalize().lerp(UP, 0.12 + 0.5 * (1 - fast)); dir.z = Math.max(dir.z, 0) * 0.6 + 0.12; want.setFromUnitVectors(UP, dir.normalize()); } else want.identity();
    lean.slerp(want, 1 - Math.exp(-dt * (m.path ? 5.5 : 3.2))); roll.goal = m.roll ?? 0; roll.tick(dt);
    model.quaternion.copy(lean).multiply(spinQ.setFromAxisAngle(UP, roll.x)); if (m.idle) model.rotation.z += Math.sin(t * 0.9) * 0.05 * calm;
    model.position.set(0, 0.7, 0).sub(dir.set(0, 0.7, 0).applyQuaternion(model.quaternion)); model.position.y += (m.held || m.dry ? 0 : Math.sin(t * 1.5) * 0.045 * calm) * (1 - fast); model.position.z += Math.sin(t * 0.7) * 0.03 * calm * (1 - fast);
    const kick = Math.sin(stroke * (m.path ? 2 : 1)), a = m.path ? 1 : 0.42;
    if ((m.path || m.idle) && !m.wobble && !m.dry) {
      S.footLz.goal = kick * 0.13 * a; S.footRz.goal = -kick * 0.13 * a; S.footLp.goal = 0.75 + kick * 0.5 * a; S.footRp.goal = 0.75 - kick * 0.5 * a; S.footLy.goal = -0.05 + kick * 0.05 * a; S.footRy.goal = -0.05 - kick * 0.05 * a;
      const pull = Math.sin(stroke);
      if (m.path && !m.carry) { S.armL.goal = S.armR.goal = 0.35 + pull * 1.0; S.swingL.goal = S.swingR.goal = 0.55 * Math.cos(stroke); S.elbowL.goal = S.elbowR.goal = 0.35 - pull * 0.3; S.squash.goal = pull * 0.09; }
      else if (!m.carry) { S.armL.goal = -0.32 + Math.sin(stroke * 0.5) * 0.2; S.armR.goal = -0.32 + Math.sin(stroke * 0.5 + 0.5) * 0.2; S.swingL.goal = 0.25 + Math.cos(stroke * 0.5) * 0.35; S.swingR.goal = 0.25 + Math.cos(stroke * 0.5 + 0.5) * 0.35; }
    }
  }
  const reach = meta.arm ?? 1, fold = meta.elbow ?? 1;                // short arms or big claws: smaller swings, so the face stays free
  function draw() {
    const s = (k) => S[k].x, q = clamp(s("squash"), -0.52, 0.36), y = 1 + q, w = 1 / Math.sqrt(y);
    bone.hips.scale.set(w, y, w); bone.hips.position.set(0, rest.hips.y * y + s("hop") * 0.1, 0); bone.hips.rotation.set(s("lean") * 0.5, s("twist") + s("turn") * 0.15, s("tilt") * 0.6);
    bone.spine.rotation.set(s("lean") * 0.5, s("turn") * 0.2, s("tilt") * 0.5); bone.head.rotation.set(s("nod"), s("turn") * 0.75, s("roll") + s("tilt") * 0.3);
    for (const [k, d] of [["L", 1], ["R", -1]]) {
      bone[`arm${k}`].rotation.set(0, s(`swing${k}`) * d, (s(`arm${k}`) + 0.32) * d * reach, "YZX"); bone[`fore${k}`].rotation.set(0, -s(`elbow${k}`) * d * fold, s(`elbow${k}`) * 0.25 * d * fold); bone[`hand${k}`].rotation.set(0, 0, (s(`hand${k}`) - S[`arm${k}`].v * 0.03) * d);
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
    pupil.value = s("pupil"); u.uMouth.value.set(s("smile"), clamp(s("open"), 0, 1.1), s("wide"), 0); u.uWind.value.copy(wind); u.uSoot.value = Math.min(1, m.soot * 1.4) * 0.55;
  }
  Object.assign(api, scenes({ m, S, api, group, model, bone, goTo, say, leap, swim, flightTime }));
  goTo("stand"); draw();
  return api;
}
