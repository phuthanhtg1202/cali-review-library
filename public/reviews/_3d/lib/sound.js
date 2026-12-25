/* Sounds made in the browser: no files, no licences. Off until someone turns them on (the library's rule). */
export function createSound() {
  let ctx = null, out = null, on = false, hiss = null, bed = null;
  function wake() {                                               // only works from a click or a key
    if (!ctx) {
      ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = 0.6;
      const soft = ctx.createDynamicsCompressor(); out.connect(soft).connect(ctx.destination);
      hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") ctx.resume();
  }
  function note(freq, { at = 0, len = 0.15, type = "triangle", gain = 0.25, slide = 0, via = 0 } = {}) {
    if (!on || !ctx) return;
    const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (via) o.frequency.exponentialRampToValueAtTime(via, t + len * 0.35);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.02);
  }
  /* wind, thuds, splashes and rumbles are filtered noise */
  function air(from, to, { at = 0, len = 0.4, gain = 0.3, q = 1, type = "bandpass", attack = 0.02 } = {}) {
    if (!on || !ctx) return;
    const t = ctx.currentTime + at, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = hiss; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + len + 0.05);
  }
  return {
    get on() { return on; },
    set(value) { on = !!value; if (on) wake(); if (out) out.gain.value = on ? 0.6 : 0; if (!on) this.rumbleBed(0); },
    right() { [523, 659, 784, 1047].forEach((f, i) => note(f, { at: i * 0.07, len: 0.22 })); },
    wrong() { note(233, { len: 0.28, slide: 175, gain: 0.16 }); note(175, { at: 0.2, len: 0.45, slide: 110, gain: 0.16 }); },
    gather() { note(180, { len: 0.26, slide: 95, type: "sine", gain: 0.2 }); },
    jump(big = false) { note(170, { len: big ? 0.55 : 0.34, via: 520, slide: big ? 1100 : 760, type: "sine", gain: 0.3 }); note(172, { len: 0.3, via: 260, slide: 540, type: "triangle", gain: 0.12 }); air(500, big ? 2600 : 1700, { len: big ? 0.8 : 0.45, gain: 0.14, attack: 0.08 }); },
    land(power = 1) { note(130, { len: 0.2, slide: 48, type: "sine", gain: 0.42 * power }); air(420, 90, { len: 0.22, gain: 0.32 * power, type: "lowpass" }); note(300, { at: 0.07, len: 0.16, slide: 420, type: "sine", gain: 0.08 }); },
    crumble() { for (let i = 0; i < 7; i++) air(900 - i * 80, 240, { at: i * 0.055 + Math.random() * 0.03, len: 0.13, gain: 0.26, q: 2 }); note(70, { len: 0.5, slide: 38, type: "sine", gain: 0.35 }); },
    shatter() { for (let i = 0; i < 12; i++) air(1500 - i * 95, 200, { at: i * 0.04 + Math.random() * 0.03, len: 0.16, gain: 0.34, q: 1.6 }); note(88, { len: 0.7, slide: 30, type: "sine", gain: 0.5 }); air(300, 60, { len: 0.8, gain: 0.45, type: "lowpass" }); },
    power() { [784, 988, 1319, 1568].forEach((f, i) => note(f, { at: i * 0.055, len: 0.28, type: "sine", gain: 0.2 })); },
    pop() { note(420, { len: 0.16, slide: 1250, type: "sine", gain: 0.22 }); [1319, 1760].forEach((f, i) => note(f, { at: 0.12 + i * 0.07, len: 0.22, type: "sine", gain: 0.12 })); },
    freeze() { [2093, 1760, 1397, 1047].forEach((f, i) => note(f, { at: i * 0.06, len: 0.5, type: "sine", gain: 0.12 })); air(6000, 900, { len: 1.1, gain: 0.2, q: 0.8 }); },
    rocket() { air(200, 2400, { len: 0.9, gain: 0.4, q: 0.7, attack: 0.1 }); note(110, { len: 0.8, slide: 420, type: "triangle", gain: 0.2 }); },
    shield() { note(660, { len: 0.5, slide: 990, type: "sine", gain: 0.25 }); note(1320, { at: 0.05, len: 0.6, type: "sine", gain: 0.12 }); },
    splash() { air(260, 1300, { len: 0.5, gain: 0.3, type: "lowpass" }); note(90, { len: 0.4, slide: 40, type: "sine", gain: 0.3 }); },
    glub() { [150, 210, 175].forEach((f, i) => note(f, { at: i * 0.09, len: 0.12, slide: f * 1.9, type: "sine", gain: 0.32 })); },
    sizzle() { air(5200, 3000, { len: 0.9, gain: 0.16, q: 0.6 }); note(420, { len: 0.5, via: 1200, slide: 1500, type: "sine", gain: 0.2 }); },
    rumble(power = 1) { air(110, 50, { len: 1.8, gain: 0.7 * power, type: "lowpass", attack: 0.35 }); note(46, { len: 1.6, slide: 34, type: "sine", gain: 0.35 * power }); },
    heart() { note(62, { len: 0.16, slide: 42, type: "sine", gain: 0.4 }); note(56, { at: 0.2, len: 0.18, slide: 38, type: "sine", gain: 0.3 }); },
    /* the volcano's voice under everything: 0 silent, 1 loud */
    rumbleBed(level) {
      if (!ctx || (!on && !bed)) return;
      if (!bed) { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); bed = ctx.createGain(); s.buffer = hiss; s.loop = true; f.type = "lowpass"; f.frequency.value = 95; bed.gain.value = 0; s.connect(f).connect(bed).connect(out); s.start(); }
      bed.gain.setTargetAtTime(level * 0.55, ctx.currentTime, 0.5);
    },
    /* the sea */
    bubbles(n = 6) { for (let i = 0; i < n; i++) { const f = 260 + Math.random() * 520; note(f, { at: i * 0.055 + Math.random() * 0.04, len: 0.09, slide: f * 2.1, type: "sine", gain: 0.13 }); } },
    swim() { air(300, 900, { len: 0.5, gain: 0.12, type: "lowpass", attack: 0.12 }); this.bubbles(3); },
    creak() { note(120, { len: 0.35, via: 170, slide: 230, type: "triangle", gain: 0.14 }); this.bubbles(4); },
    clack() { air(1800, 300, { len: 0.12, gain: 0.5, q: 1.2 }); note(150, { len: 0.25, slide: 55, type: "sine", gain: 0.5 }); this.bubbles(9); },
    coins(n = 6) { for (let i = 0; i < Math.min(n, 16); i++) { const f = [1568, 1760, 2093, 2349][i % 4]; note(f, { at: 0.3 + i * 0.06, len: 0.16, type: "sine", gain: 0.13 }); note(f * 1.5, { at: 0.3 + i * 0.06, len: 0.1, type: "sine", gain: 0.05 }); } },
    roar() { note(70, { len: 1.5, via: 125, slide: 45, type: "sawtooth", gain: 0.16 }); air(160, 420, { len: 1.5, gain: 0.5, type: "lowpass", attack: 0.4 }); },
    chomp() { note(110, { len: 0.3, slide: 36, type: "sine", gain: 0.6 }); air(900, 120, { len: 0.25, gain: 0.5, type: "lowpass" }); },
    gulp() { note(220, { len: 0.28, via: 300, slide: 70, type: "sine", gain: 0.45 }); },
    burp() { for (let i = 0; i < 9; i++) note(88 - i * 2 + Math.random() * 12, { at: i * 0.06, len: 0.09, type: "sawtooth", gain: 0.13 }); this.bubbles(12); },
    /* the museum */
    cloth(up = true) { air(up ? 500 : 1500, up ? 2600 : 300, { len: 0.7, gain: 0.26, q: 0.7, attack: 0.12 }); air(900, 200, { at: 0.35, len: 0.5, gain: 0.12, type: "lowpass" }); },
    gavel() { for (const at of [0, 0.17]) { note(330, { at, len: 0.09, slide: 160, type: "square", gain: 0.14 }); note(120, { at, len: 0.22, slide: 60, type: "sine", gain: 0.5 }); air(1900, 400, { at, len: 0.06, gain: 0.4 }); } },
    shine() { [1047, 1319, 1568, 2093, 2637].forEach((f, i) => note(f, { at: i * 0.075, len: 0.7, type: "sine", gain: 0.12 })); },
    melt() { note(330, { len: 1.5, slide: 72, type: "triangle", gain: 0.2 }); [0.35, 0.62, 0.8, 1.05, 1.2].forEach((at) => note(500 + Math.random() * 300, { at, len: 0.1, slide: 1300, type: "sine", gain: 0.14 })); },
    giggle() { [620, 740, 660, 790, 700, 880].forEach((f, i) => note(f, { at: i * 0.105, len: 0.09, slide: f * 1.2, type: "triangle", gain: 0.12 })); },
    brush() { for (let i = 0; i < 3; i++) air(2400, 1300, { at: i * 0.16, len: 0.13, gain: 0.1, q: 0.8 }); },
    drums(sec = 1) { const n = Math.round(sec * 16); for (let i = 0; i < n; i++) { const k = i / n; note(96, { at: i / 16, len: 0.07, slide: 70, type: "sine", gain: 0.10 + 0.22 * k }); air(500, 250, { at: i / 16, len: 0.05, gain: 0.05 + 0.12 * k, type: "lowpass" }); } },
    tick() { note(880, { len: 0.05, type: "sine", gain: 0.12 }); },
    win() { [392, 523, 659, 784].forEach((f, i) => { note(f, { at: i * 0.14, len: 0.4 }); note(f * 1.5, { at: i * 0.14, len: 0.4, gain: 0.1 }); }); [523, 659, 784, 1047].forEach((f) => note(f, { at: 0.6, len: 1.3, gain: 0.16 })); },
  };
}
