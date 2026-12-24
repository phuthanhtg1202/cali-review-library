/* The place, in boxes: a stair of blocks for each team, a flag, and dark water that rises. TODO: sculpt it (references/art.md).
   Everything the rules say has ONE exact place: spot(team, step). Friends always end there. */
import * as THREE from "three";
import { clear } from "../lib/stage.js";
import { createFriend, friendFile, FRIENDS } from "../lib/friends.js";
import { createParticles } from "../lib/particles.js";
import { scenes } from "./scenes.js";
export const RISE = 1.1, BACK = 1.5, LANE = 2.4;
let kit = null;
export async function loadKit(renderer) {
  if (kit) return kit;
  const G = new THREE.GLTFLoader(), all = await Promise.all(FRIENDS.map((n) => G.loadAsync(friendFile(n))));
  const friends = all.map((g, i) => { g.model = g.scene; const c = createFriend(g, { seed: i + 1, scenes }); c.group.traverse((o) => { if (o.geometry) o.geometry.keep = true; if (o.material) o.material.keep = true; }); return c; });
  /* what shiny things reflect: a bright sky over a warm ground. `keep`: shared by every game, so clear() leaves it alone */
  const room = new THREE.Scene(), p = new THREE.PMREMGenerator(renderer); room.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: "varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: "varying vec3 d; void main(){ gl_FragColor = vec4(mix(vec3(.5,.42,.34), vec3(1.5,1.9,2.4), smoothstep(-.2, .8, normalize(d).y)), 1.); }" })));
  const env = p.fromScene(room, 0.03).texture; env.keep = true; p.dispose(); clear(room);
  return (kit = { friends, env });
}
export function createWorld(stage, { length, players, who }) {
  const root = new THREE.Group(), friends = (players === 1 ? [who] : [0, 1, 2, 3].slice(0, players)).map((n) => kit.friends[n]); stage.scene.add(root);
  /* one warm sun with shadows, a cool light from behind, sky and ground */
  const { scene, sun } = stage, back = new THREE.DirectionalLight("#a8d4ff", 2.2); scene.environment = kit.env; scene.environmentIntensity = 0.7; sun.color.set("#fff0d0"); sun.intensity = 4.2; const C = sun.shadow.camera; C.left = -11; C.right = 11; C.top = 11; C.bottom = -11; C.near = 1; C.far = 50; C.updateProjectionMatrix(); root.add(back, back.target, new THREE.HemisphereLight("#d8efff", "#8a7a68", 1.6));
  const spot = (i, n) => new THREE.Vector3((i - (players - 1) / 2) * LANE, n * RISE, -n * BACK);
  const blocks = new THREE.InstancedMesh(new THREE.BoxGeometry(1.7, 3, BACK), new THREE.MeshStandardMaterial({ color: "#a9b8c2", roughness: 0.9 }), players * (length + 1)), M = new THREE.Matrix4(); blocks.frustumCulled = false; blocks.receiveShadow = true;
  for (let i = 0; i < players; i++) for (let n = 0; n <= length; n++) { const p = spot(i, n); blocks.setMatrixAt(i * (length + 1) + n, M.makeTranslation(p.x, p.y - 1.5, p.z)); blocks.setColorAt(i * (length + 1) + n, new THREE.Color(n === length ? "#ffd76a" : n % 2 ? "#c4d2db" : "#a9b8c2")); }
  const water = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: "#2f86b5", roughness: 0.3 })); water.rotation.x = -Math.PI / 2; root.add(blocks, water);
  const bits = createParticles(root); friends.forEach((k, i) => { root.add(k.group); k.danger = 0; k.place(spot(i, 0)); });
  return {
    friends, spot, bits, detail: 1,
    setDanger(n) { water.position.y = n * RISE; },
    dust(p) { bits.burst(10, (i, r) => ({ kind: 2, at: p, v: { x: r(-1.6, 1.6), y: r(0.4, 1.4), z: r(-0.4, 1.2) }, life: r(0.4, 0.8), size: r(0.1, 0.26), color: "#e6eef2", glow: 0.4 })); },
    tick(dt) { friends.forEach((k) => k.tick(dt)); bits.tick(dt); const f = stage.focus ?? root.position; sun.target.position.copy(f); sun.position.set(f.x - 5.5, f.y + 18, f.z + 11); back.target.position.copy(f); back.position.set(f.x + 6, f.y + 8, f.z - 6); },
    dispose() { friends.forEach((k) => k.group.removeFromParent()); clear(root); root.removeFromParent(); },
  };
}
