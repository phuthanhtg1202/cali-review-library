/* What a friend can act out inside the volcano: jump, stumble, fall, burn, be swallowed. Each scene is a generator: it sets
   goals for the springs, then yields the seconds to wait (or a test to wait for). See ../lib/friends.js for the tools. */
import * as THREE from "three";
const clamp = THREE.MathUtils.clamp, tmp = new THREE.Vector3();

export const scenes = ({ m, S, api, group, goTo, say, leap, flightTime }) => ({
  *jump(to, { big = false, quick = false, rocket = false } = {}) {
    goTo("crouch", 1.3); if (big) { S.squash.goal = -0.5; } say("gather", { big });
    if (big) for (let i = 0; i < 7; i++) { S.tilt.v += (i % 2 ? 1 : -1) * 1.5; yield 0.07; } else yield quick ? 0.16 : 0.27;
    goTo("fly", 2.2); S.squash.v += big ? 9 : 7; const T = leap(to, { over: big ? 1.35 : 0.95, out: big ? 2.6 : 1.55, turn: big && !rocket ? 1 : 0, slow: rocket ? 1.25 : 1 });
    say("takeoff", { big });
    yield flightTime(0.62); goTo("float", 1.1); yield flightTime(1.06, true); goTo("fall", 1.3); yield () => !m.flight;
    const hit = clamp(m.impact, 5, 14); goTo("land", 1.6); S.squash.v -= hit * 0.78; S.nod.v += hit * 0.55; S.armL.v -= hit; S.armR.v -= hit; say("land", { power: hit, big });
    yield 0.15; goTo(big ? "tada" : "cheer", 1); S.squash.v += 2.4; yield big ? 1.3 : 0.75; goTo("stand"); m.idle = true;
  },
  /* the ledge cracks: arms like windmills, then a long breath out */
  *stumble() {
    goTo("shock", 1.5); S.squash.v += 4; say("crack"); yield 0.22; m.wobble = 1;
    for (let i = 0; i < 6; i++) { S.tilt.v += (i % 2 ? 1 : -1) * (3.4 - i * 0.35); S.lean.v += (i % 2 ? -1 : 1) * 1.8; yield 0.17; }
    m.wobble = 0; goTo("scared", 1.2); yield 0.45; goTo("phew"); yield 1.0; goTo("sad"); yield 0.7; goTo("stand"); m.idle = true;
  },
  /* the rock bursts and there is no lower one: legs run in the air until a new rock slides in underneath */
  *scramble(to) {
    goTo("shock", 1.6); say("crack"); m.wobble = 1; S.squash.v += 4; yield 0.45; say("break", { quick: true }); goTo("shock", 1.4); leap(to, { over: 1.0, out: 0.25 });
    for (let i = 0; m.flight && i < 9; i++) { S.armL.v += i % 2 ? 9 : -9; S.armR.v += i % 2 ? -9 : 9; S.footLz.v += i % 2 ? 3 : -3; S.footRz.v += i % 2 ? -3 : 3; S.tilt.v += i % 2 ? 1.6 : -1.6; yield 0.1; } yield () => !m.flight;
    m.wobble = 0; goTo("land", 1.6); S.squash.v -= 9; say("land", { power: 11, hard: true }); yield 0.3; goTo("scared", 1.3); yield 0.6; goTo("phew"); yield 1; goTo("stand"); m.idle = true;
  },
  /* the shield holds: a flinch, one eye open, then very proud */
  *saved() { goTo("shock", 1.6); S.squash.v -= 6; say("crack"); yield 0.5; goTo("scared", 1.4); yield 0.4; goTo("tada", 1.2); S.squash.v += 4; yield 1.0; goTo("stand"); m.idle = true; },
  /* the ledge gives way */
  *drop(to, turn = -1) {
    goTo("shock", 1.6); say("crack"); m.wobble = 1; S.squash.v += 3; yield 0.5; say("break", {});
    if (to.distanceTo(group.position) > 0.1) { leap(to, { over: 0.28, out: 1.5, turn }); yield () => !m.flight; }
    m.wobble = 0; goTo("dizzy", 1.4); S.squash.v -= 11; S.nod.v += 5; S.roll.v += 4; say("land", { power: 12, hard: true });
    yield 1.15; S.turn.v += 7; S.roll.v -= 5; yield 0.25; S.turn.v -= 9; yield 0.3; goTo("brave"); yield 0.8; goTo("stand"); m.idle = true;
  },
  /* the lava takes them. `surface()` is the height of the lava here. rising: it climbs over the rock, first the feet, then up to
     the chest. broken: the rock bursts and there is only lava below. falling: already in the air. Then up once more, one last wave, and gone. */
  *swallow(surface, how, spot) {
    const deep = (d, T, bob = 0) => { m.sink = { surface, from: m.sink ? m.sink.d : surface() - group.position.y, d: 0, to: d, T, t: 0, bob }; return () => !m.sink || m.sink.t >= m.sink.T; };
    if (how === "rising") {
      goTo("shock", 1.8); S.squash.v += 6; S.nod.goal = 0.35; S.lookY.goal = -1; say("caught", { rise: 0.3 });
      for (let i = 0; i < 5; i++) { S.hop.v += 2.6; S[i % 2 ? "footLy" : "footRy"].v += 5; S.tilt.v += i % 2 ? 3 : -3; S.squash.v += 2.5; yield 0.15; }     // hot! hot! hot!
      say("caught", { rise: 0.85 }); m.wobble = 1; const feet = group.position.y; let waited = 0; yield () => surface() > feet + 0.62 || (waited += 1 / 90) > 1.2;
    } else {
      goTo("shock", 1.7); if (how === "broken") { say("crack"); m.wobble = 1; S.squash.v += 4; yield 0.5; say("break", {}); }
      const p = group.position; say("caught", { rise: 0.15 }); leap(tmp.set(spot.x, Math.min(p.y - 0.4, surface() - 0.5), spot.z + 0.35).clone(), { over: 0.6, out: 0.9, turn: -1 }); m.wobble = 1; yield () => !m.flight;
      say("splash", { power: 1.9 }); S.squash.v -= 7; yield deep(1.75, 0.3); yield 0.25; say("splash", { power: 0.8 }); S.squash.v += 9; yield deep(0.5, 0.35);
    }
    goTo("shock", 1.6); m.wobble = 1; say("glub"); yield deep(0.78, 0.5, 1); yield deep(0.5, 0.45, 1);                                       // nearly free...
    say("glub"); goTo("scared", 1.3); m.wobble = 1; yield deep(1.02, 0.6, 1); m.wobble = 0; for (const [k, v] of [["armR", 1.6], ["swingR", 0], ["elbowR", 0.05], ["armL", 0.2], ["elbowL", 0.3], ["nod", -0.45], ["lookY", 0.7], ["browTilt", 0.9], ["squash", 0.36], ["open", 0.7]]) S[k].goal = v;
    say("glub"); const down = deep(1.56, 0.9); for (let i = 0; i < 6; i++) { S.handR.v += i % 2 ? 11 : -11; S.armR.v += i % 2 ? 4 : -4; yield 0.16; } yield down;          // only the hand
    say("glub"); yield deep(2.6, 0.55); api.vanish(); say("gone");
  },
  /* hot feet: straight up like a firework, smoke behind */
  *scorch(to) {
    goTo("shock", 2); m.soot = 1; S.squash.v += 9; say("scorch"); leap(to, { over: 1.7, out: 2.1, turn: 2 }); m.wobble = 1; yield () => !m.flight;
    m.wobble = 0; goTo("land", 1.6); S.squash.v -= 12; say("land", { power: 12, hard: true }); yield 0.25; goTo("scared", 1.3);
    for (let i = 0; i < 6; i++) { S.hop.v += 1.2; S.tilt.v += (i % 2 ? 2 : -2); yield 0.15; } goTo("phew"); yield 1; goTo("stand"); m.idle = true;
  },
});
