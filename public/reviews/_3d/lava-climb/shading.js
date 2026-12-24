/* The light of this volcano, shared by everything in it: an orange glow that comes from the lava below and fades with
   height, and air that is hot near the lava and blue near the sky. No lamp could do it: the lava is a whole floor of light. */
import * as THREE from "three";

export const air = {
  lavaY: { value: -3 }, time: { value: 0 }, heat: { value: 1 },              // heat: how angry the volcano is, 0.7 calm .. 1.8 furious
  topY: { value: 24 }, fogHot: { value: new THREE.Color("#7a1f0c") }, fogCool: { value: new THREE.Color("#5d6f96") }, fogNear: { value: 20 }, fogFar: { value: 90 },
  cold: { value: 0 },                                                         // 1: the lava is frozen, and its light turns blue
};
export const HEAD = `
uniform float uLavaY, uCold, uTime, uHeat, uTopY, uFogNear, uFogFar; uniform vec3 uFogHot, uFogCool;
float worldY(vec3 view){ return cameraPosition.y - dot(view, (viewMatrix * vec4(0.,1.,0.,0.)).xyz); }
vec3 lavaLight(float y, vec3 n){
  float up = dot(n, (viewMatrix * vec4(0.,1.,0.,0.)).xyz), h = max(y - uLavaY, 0.);
  float under = .5 - .5 * up; under = under * under * 1.35 + .07;
  return mix(vec3(1., .30, .055), vec3(.10, .42, .85), uCold) * under * (.7 + .3 * uHeat) * (1.9 * exp(-h * .60) + .50 * exp(-h * .15));
}
vec3 airColor(float y){ return mix(mix(uFogHot, vec3(.04,.12,.24), uCold) * (.6 + .4 * uHeat), uFogCool, smoothstep(0., 1., clamp((y - uLavaY) / max(uTopY - uLavaY, 9.), 0., 1.))); }
`;
/* give any three.js material the volcano's light and air; `more` can change the shader further */
export function volcanic(material, more, key = "") {
  material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uLavaY: air.lavaY, uCold: air.cold, uTime: air.time, uHeat: air.heat, uTopY: air.topY, uFogHot: air.fogHot, uFogCool: air.fogCool, uFogNear: air.fogNear, uFogFar: air.fogFar });
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\n${HEAD}`)
      .replace("#include <opaque_fragment>", `outgoingLight += diffuseColor.rgb * lavaLight(worldY(vViewPosition), normal);\n#include <opaque_fragment>`)
      .replace("#include <fog_fragment>", `{ float d = length(vViewPosition); gl_FragColor.rgb = mix(gl_FragColor.rgb, airColor(worldY(vViewPosition)), .92 * smoothstep(uFogNear, uFogFar, d)); }`);
    more?.(s);
  };
  material.customProgramCacheKey = () => key || String(more);
  return material;
}
export const hash3 = `float hash3(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }`;
