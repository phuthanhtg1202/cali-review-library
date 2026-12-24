/* Sparks, embers, drops of lava, dust, smoke confetti and air bubbles: one pool, one draw. Glowing bits add light; dust and smoke cover. */
import * as THREE from "three";
const V3 = THREE.Vector3;

export function createParticles(scene, { max = 420, flow = null, light = null, chunk = "" } = {}) {
  const geo = new THREE.InstancedBufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); geo.setIndex([0, 1, 2, 0, 2, 3]); geo.instanceCount = 0;
  const attr = (n, size) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * size), size); a.setUsage(THREE.DynamicDrawUsage); geo.setAttribute(n, a); return a; };
  const at = attr("at", 4), tint = attr("tint", 4), move = attr("move", 4), kind = attr("kind", 2);          // place + size, colour + strength, velocity + spin, kind + age
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { flow: { value: flow }, ...(light || {}) },
    vertexShader: `attribute vec4 at, tint, move; attribute vec2 kind; varying vec2 p; varying vec4 c; varying vec2 k; varying vec3 vP; varying float seed;
      void main(){ p = position.xy; c = tint; k = kind; seed = move.w; vec4 m = viewMatrix * vec4(at.xyz, 1.); vec2 q = position.xy * at.w;
        if (kind.x < 1.5) { vec2 d = (viewMatrix * vec4(move.xyz, 0.)).xy; float l = length(d); if (l > .3) { d /= l; q = d * q.y * (1. + min(l * .16, 4.)) + vec2(d.y, -d.x) * q.x * .8; } }
        else if (kind.x < 3.5) { float a = move.w + kind.y * (kind.x > 2.5 ? 7. : .6), s = sin(a), o = cos(a); if (kind.x > 2.5) q.x *= .25 + .75 * abs(cos(kind.y * 9. + move.w)); q = mat2(o, s, -s, o) * q; }
        m.xy += q; vP = -m.xyz; gl_Position = projectionMatrix * m; }`,
    fragmentShader: `uniform sampler2D flow; varying vec2 p; varying vec4 c; varying vec2 k; varying vec3 vP; varying float seed; ${chunk}
      void main(){ float r = length(p);
        if (k.x < .5) { float g = pow(max(0., 1. - r), 2.2); gl_FragColor = vec4(c.rgb * g * c.a, 0.); }                                   // 0 spark, ember: only light
        else if (k.x < 1.5) { float g = smoothstep(1., .5, r); if (g < .02) discard; gl_FragColor = vec4(c.rgb * (.35 + 1.6 * (1. - r)) * g * c.a, g * c.a); } // 1 drop of lava
        else if (k.x < 2.5) { float n = texture2D(flow, p * .22 + seed + k.y * .02).r * .75 + texture2D(flow, p * .5 - seed).b * .35; float g = smoothstep(1., .15, r + (n - .55) * 1.1) * c.a; if (g < .004) discard;
          vec3 col = c.rgb * (.55 + .7 * n + .25 * p.y); ${chunk ? "col += c.rgb * lavaLight(worldY(vP), normalize(vec3(p * .7, .6)));" : ""} gl_FragColor = vec4(col * g, g); }                                 // 2 dust, smoke
        else if (k.x > 3.5) { if (r > 1.) discard; float rim = smoothstep(.55, .95, r) * smoothstep(1., .93, r), hi = smoothstep(.30, .12, length(p - vec2(-.38, .42))); gl_FragColor = vec4((c.rgb * (rim * .9 + .10) + vec3(1.2) * hi) * c.a, (rim * .35 + .05 + hi * .6) * c.a); } // 4 air bubble
        else { if (max(abs(p.x), abs(p.y) * 1.6) > .95) discard; gl_FragColor = vec4(c.rgb * (.75 + .45 * abs(cos(k.y * 9. + seed))) * c.a, c.a); }                // 3 confetti
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.renderOrder = 5; scene.add(mesh);
  const live = [], r = (a, b) => a + Math.random() * (b - a), col = new THREE.Color();
  return {
    mesh, live,
    /* o: kind, at, v, life, size, grow, color, glow (brightness), gravity, drag, fade */
    add(o) { if (live.length >= max) live.shift(); const c = col.set(o.color ?? "#fff"), g = o.glow ?? 1; live.push({ k: o.kind ?? 0, p: new V3().copy(o.at), v: new V3().copy(o.v ?? { x: 0, y: 0, z: 0 }), t: 0, life: o.life ?? 1, s: o.size ?? 0.1, grow: o.grow ?? 0, r: c.r * g, g: c.g * g, b: c.b * g, a: o.alpha ?? 1, fall: o.gravity ?? 0, drag: o.drag ?? 0, spin: Math.random() * 9, sway: o.sway ?? 0, floor: o.floor ?? null, hit: o.hit }); },
    burst(n, make) { for (let i = 0; i < n; i++) this.add(make(i, r)); },
    reset() { live.length = 0; geo.instanceCount = 0; },
    tick(dt) {
      let n = 0;
      for (let i = live.length - 1; i >= 0; i--) {
        const q = live[i]; q.t += dt; q.v.y -= q.fall * dt; q.v.multiplyScalar(Math.exp(-q.drag * dt)); q.p.addScaledVector(q.v, dt); if (q.sway) q.p.x += Math.sin(q.t * 3 + q.spin) * q.sway * dt;
        if (q.floor !== null && q.p.y < q.floor.value && q.v.y < 0) { q.hit?.(q.p); q.t = q.life; }
        if (q.t >= q.life) live.splice(i, 1);
      }
      for (const q of live) {                                     // each bit fades in and out; nothing blinks
        const k = q.t / q.life, a = q.a * Math.min(1, k * 8) * (q.k === 1 || q.k >= 3 ? Math.min(1, (1 - k) * 5) : (1 - k) * (q.k === 2 ? 1 : 1.2));
        at.array.set([q.p.x, q.p.y, q.p.z, q.s + q.grow * q.t], n * 4); tint.array.set([q.r, q.g, q.b, a], n * 4); move.array.set([q.v.x, q.v.y, q.v.z, q.spin], n * 4); kind.array.set([q.k, q.t], n * 2); n++;
      }
      geo.instanceCount = n; if (n) for (const x of [at, tint, move, kind]) { x.clearUpdateRanges(); x.addUpdateRange(0, n * x.itemSize); x.needsUpdate = true; }
    },
  };
}
