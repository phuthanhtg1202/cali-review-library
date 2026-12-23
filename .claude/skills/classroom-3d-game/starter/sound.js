/* Sounds made in the browser: no files, no licences. Off until someone turns them on (the library's rule). */
export function createSound() {
  let ctx = null, out = null, on = false;
  function wake() {                                               // only works from a click or a key
    if (!ctx) { ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = 0.6; out.connect(ctx.destination); }
    if (ctx.state === "suspended") ctx.resume();
  }
  function note(freq, { at = 0, len = 0.15, type = "triangle", gain = 0.25, slide = 0 } = {}) {
    if (!on || !ctx) return;
    const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.02);
  }
  return {
    get on() { return on; },
    set(value) { on = !!value; if (on) wake(); if (out) out.gain.value = on ? 0.6 : 0; },
    right() { [523, 659, 784].forEach((f, i) => note(f, { at: i * 0.08 })); },
    wrong() { note(220, { len: 0.3, slide: 150, gain: 0.18 }); },
    jump() { note(260, { len: 0.18, slide: 620, type: "sine" }); },
    crumble() { [90, 70, 110].forEach((f, i) => note(f, { at: i * 0.05, len: 0.12, type: "sawtooth", gain: 0.12 })); },
    tick() { note(880, { len: 0.05, type: "sine", gain: 0.12 }); },
    win() { [523, 659, 784, 1047].forEach((f, i) => note(f, { at: i * 0.13, len: 0.3 })); },
  };
}
