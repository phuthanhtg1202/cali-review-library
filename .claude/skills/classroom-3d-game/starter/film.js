/* The film look: the scene is drawn with its true brightness (lava is far brighter than white), bright things glow, hot air
   ripples, and the result is toned like a film. `mood` 0..1 pulls the picture towards danger: warmer, darker at the edges.
   Everything changes slowly; nothing here can flash. */
import * as THREE from "three";

const VERT = `varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const pass = (frag, uniforms, blend) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: `varying vec2 v; ${frag}`, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...(blend ? { blending: THREE.AdditiveBlending, transparent: true } : {}) });

export function createFilm(renderer, { levels = 5 } = {}) {
  const half = { type: THREE.HalfFloatType, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter };
  const scene = new THREE.WebGLRenderTarget(4, 4, { ...half, samples: 4 }), chain = Array.from({ length: levels }, () => new THREE.WebGLRenderTarget(4, 4, { ...half, depthBuffer: false }));
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), world = new THREE.Scene(); quad.frustumCulled = false; world.add(quad);
  const px = { value: new THREE.Vector2() }, src = { value: null };
  const bright = pass(`uniform sampler2D s; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++){ vec2 o = vec2(i % 2, i / 2) * 2. - 1.; vec3 t = min(texture2D(s, v + o * px).rgb, vec3(24.)); c += t / (1. + max(t.r, max(t.g, t.b))) ; } c *= .25; c = c / max(1. - max(c.r, max(c.g, c.b)), .05); float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(.95, 2.1, l), 1.); }`, { s: src, px });
  const down = pass(`uniform sampler2D s; uniform vec2 px; void main(){ vec3 c = texture2D(s, v).rgb * 4.; for (int i = 0; i < 4; i++){ vec2 o = vec2(i % 2, i / 2) * 2. - 1.; c += texture2D(s, v + o * px).rgb; } gl_FragColor = vec4(c / 8., 1.); }`, { s: src, px });
  const up = pass(`uniform sampler2D s; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++){ vec2 o = vec2(i % 2, i / 2) * 2. - 1.; c += texture2D(s, v + o * px).rgb * 2.; } c += texture2D(s, v + vec2(2.,0.) * px).rgb + texture2D(s, v - vec2(2.,0.) * px).rgb + texture2D(s, v + vec2(0.,2.) * px).rgb + texture2D(s, v - vec2(0.,2.) * px).rgb; gl_FragColor = vec4(c / 12. * .85, 1.); }`, { s: src, px }, true);
  const u = { s: { value: scene.texture }, glow: { value: chain[0].texture }, flow: { value: null }, time: { value: 0 }, mood: { value: 0 }, hazeY: { value: -1 }, haze: { value: 0 }, bloom: { value: 0.62 }, exposure: { value: 1.0 }, aspect: { value: 1 } };
  const finish = pass(`uniform sampler2D s, glow, flow; uniform float time, mood, hazeY, haze, bloom, exposure, aspect;
    vec3 aces(vec3 x){ const mat3 a = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777), b = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x = a * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081); return clamp(b * x, 0., 1.); }
    void main(){
      vec2 q = v; float near = haze * exp(-abs(v.y - hazeY) * 5.5) * step(-.3, hazeY);
      if (near > .01) { vec2 n = texture2D(flow, vec2(v.x * aspect, v.y - time * .16) * 1.6).rb - .5; q += n * near * vec2(.010, .014); }
      vec3 c = texture2D(s, q).rgb + texture2D(glow, q).rgb * bloom;
      c *= exposure * mix(vec3(1.), vec3(1.10, .90, .80), mood);
      vec2 e = (v - .5) * vec2(1.05, 1.); c *= 1. - smoothstep(.30, .95, length(e) * (1. + mood * .22)) * (.50 + .25 * mood);
      c = aces(c * 1.12); c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, 1.10);
      c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 200.; gl_FragColor = vec4(c, 1.);
    }`, u);
  const run = (mat, to, from, clear = true) => { quad.material = mat; if (from) { src.value = from.texture; px.value.set(0.5 / from.width, 0.5 / from.height); } renderer.setRenderTarget(to); renderer.autoClear = clear; renderer.render(world, flat); };
  return {
    u, scene,
    size(w, h, samples) { if (scene.samples !== samples) { scene.samples = samples; scene.dispose(); } scene.setSize(w, h); chain.forEach((c, i) => c.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); u.aspect.value = w / h; },
    draw(world3d, camera) {
      renderer.autoClear = true; renderer.setRenderTarget(scene); renderer.render(world3d, camera);
      const calls = renderer.info.render.calls, triangles = renderer.info.render.triangles;
      run(bright, chain[0], scene); for (let i = 1; i < chain.length; i++) run(down, chain[i], chain[i - 1]);
      for (let i = chain.length - 1; i > 0; i--) run(up, chain[i - 1], chain[i], false);
      run(finish, null, null); renderer.autoClear = true;
      return { calls, triangles };
    },
    dispose() { scene.dispose(); chain.forEach((c) => c.dispose()); [bright, down, up, finish, quad.geometry].forEach((x) => x.dispose()); },
  };
}
