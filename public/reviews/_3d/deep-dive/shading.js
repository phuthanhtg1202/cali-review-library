/* The light of the sea, shared by everything in it. Water eats red light first, so things turn blue and then dark on the way
   down; near the top the waves throw moving nets of light; and in the deep only lamps, bubbles and glowing skin are left. */
import * as THREE from "three";

export const sea = {
  time: { value: 0 }, flow: { value: null }, evening: { value: 0 },           // evening: 0 midday .. 1 sunset, the clock of the whole game
  near: { value: 14 }, thick: { value: 26 },                                  // where the water starts to hide things, and how thick it is
  lamps: { value: Array.from({ length: 5 }, () => new THREE.Vector4(0, 0, 0, 0)) },   // four divers and the monster's lure: place + strength
  tints: { value: Array.from({ length: 5 }, () => new THREE.Color("#bfefff")) },
};
export const WATER = `
uniform float uTime, uEvening, uNear, uThick; uniform sampler2D uFlow; uniform vec4 uLamps[5]; uniform vec3 uTints[5];
vec3 worldAt(vec3 view){ return cameraPosition - (vec4(view, 0.) * viewMatrix).xyz; }
vec3 waterColor(float y){ float d = clamp(-y / 23., 0., 1.); vec3 top = mix(vec3(.055,.46,.62), vec3(.34,.22,.36), uEvening * .75);
  vec3 c = mix(top, vec3(.012,.135,.36), smoothstep(0., .42, d)); return mix(c, vec3(.006,.022,.085), smoothstep(.35, 1., d)); }
vec3 sunAt(float y){ float d = max(-y, 0.); return exp(-d * vec3(.115,.052,.036)); }
float net(vec2 p){ float a = texture2D(uFlow, p * .11 + uTime * vec2(.012,.009)).r, b = texture2D(uFlow, p * .13 + vec2(.37,.11) - uTime * vec2(.010,.013)).r; return pow(max(0., 1. - abs(a - b) * 5.5), 6.); }
vec3 lampLight(vec3 w, vec3 n){ vec3 c = vec3(0.); for (int i = 0; i < 5; i++){ if (uLamps[i].w < .01) continue; vec3 l = uLamps[i].xyz - w; float d = dot(l, l); c += uTints[i] * uLamps[i].w * (.35 + .65 * max(0., dot(n, l * inversesqrt(d + .01)))) / (1. + d * .55); } return c; }
vec3 inWater(vec3 c, vec3 w, float dist){ float under = smoothstep(.1, -.1, w.y); vec3 fog = waterColor(w.y); float f = (1. - exp(-max(dist - uNear, 0.) / uThick)) * under; return mix(c, fog, f); }
`;
/* give any three.js material the light of the sea. `more` can change the shader further; mat.userData.shade darkens one thing (0 seen, 1 only a shadow) */
export function wet(material, more, key = "") {
  const shade = (material.userData.shade ??= { value: 0 });
  material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uTime: sea.time, uFlow: sea.flow, uEvening: sea.evening, uNear: sea.near, uThick: sea.thick, uLamps: sea.lamps, uTints: sea.tints, uShade: shade });
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\n${WATER}\nuniform float uShade;`)
      .replace("#include <opaque_fragment>", `{ vec3 w = worldAt(vViewPosition), up = (viewMatrix * vec4(0.,1.,0.,0.)).xyz, wn = (vec4(normal, 0.) * viewMatrix).xyz; float under = smoothstep(.15, -.15, w.y);
        vec3 glow = totalEmissiveRadiance, light = outgoingLight - glow; light *= mix(vec3(1.), sunAt(w.y) * 1.05, under); light += diffuseColor.rgb * net(w.xz * 1.3 + w.y * .35) * vec3(.75,.95,1.) * exp(w.y * .13) * (.25 + .75 * max(0., wn.y)) * 1.5 * under * (1. - .5 * uEvening);
        light += diffuseColor.rgb * (waterColor(w.y) * .55 * under + lampLight(w, wn)); outgoingLight = light + glow; outgoingLight = mix(outgoingLight, waterColor(w.y) * .55 + glow * .7, uShade); }\n#include <opaque_fragment>`)
      .replace("#include <fog_fragment>", "gl_FragColor.rgb = inWater(gl_FragColor.rgb, worldAt(vViewPosition), length(vViewPosition));");
    more?.(s);
  };
  material.customProgramCacheKey = () => "wet-" + (key || String(more));
  return material;
}
/* sculpted things: colour in the corners, soft shadow and shine in uv, glow in the colour's alpha */
export function clay({ rough = 0.75, glow = 1, sway = "", tinted = false, extra = null, side = THREE.FrontSide, key = "" } = {}) {
  return wet(new THREE.MeshStandardMaterial({ roughness: rough, vertexColors: true, envMapIntensity: 0.4, side }), (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vAo; varying float vGlow; varying vec3 vRest; uniform float uTime;").replace("#include <begin_vertex>", `#include <begin_vertex>\nvAo = uv; vGlow = color.a; vRest = position; ${sway}`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vAo; varying float vGlow; varying vec3 vRest;").replace("#include <color_fragment>", `diffuseColor = vec4(diffuse * vColor.rgb * mix(.25, 1., vAo.x), 1.);`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(roughness, .2, vAo.y);").replace("#include <emissivemap_fragment>", `totalEmissiveRadiance += vColor.rgb * vGlow * ${glow.toFixed(2)};`);
    extra?.(s);
  }, "clay" + key + sway.length + glow + (tinted ? "t" : ""));
}
