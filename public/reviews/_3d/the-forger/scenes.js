/* What the detectives and the fox can act out. Each scene is a generator: it sets goals for the springs (goTo a pose, kick S.squash.v),
   then yields the seconds to wait, or a test to wait for. `say` tells game.js, which adds sound, coins, dust and camera. */
export const poses = {
  /* both hands over the eyes; one more, with a peek that never works */
  hide: { squash: -0.14, lean: 0.12, nod: 0.24, armL: 0.62, armR: 0.62, swingL: -1.25, swingR: -1.25, elbowL: 2.05, elbowR: 2.05, lid: 1, brow: 0.2, browTilt: 0.2, smile: 0.5, open: 0.05, wide: 0.7 },
  think: { squash: -0.04, lean: -0.04, nod: -0.05, roll: 0.16, armL: -0.62, armR: 0.10, swingR: -1.15, elbowR: 2.2, elbowL: 0.5, lid: 0.2, brow: 0.35, browTilt: -0.25, smile: 0.05, open: 0.02, wide: 0.6, lookX: 0.4, lookY: 0.5 },
  peer: { squash: -0.18, lean: 0.42, nod: -0.42, armL: -0.7, armR: -0.7, swingL: 0.9, swingR: 0.9, elbowL: 0.3, elbowR: 0.3, lid: 0.28, brow: -0.1, browTilt: -0.35, smile: 0.1, open: 0.03, lookY: 0.3, pupil: 0.75 },
  hold: { squash: 0.02, lean: -0.05, nod: -0.05, armL: -0.7, armR: 0.62, swingR: -0.25, elbowR: 0.55, elbowL: 0.3, brow: 0.2, browTilt: -0.3, smile: 0.7, open: 0.15 },
  grin: { squash: -0.06, lean: 0.12, nod: 0.12, armL: -0.25, armR: -0.25, swingL: -1.3, swingR: -1.3, elbowL: 1.25, elbowR: 1.25, lid: 0.42, under: 0.5, brow: 0.05, browTilt: -0.7, smile: 1, open: 0.25, wide: 1.1, lookX: -0.4 },
  innocent: { squash: 0.04, lean: -0.1, nod: -0.32, roll: -0.12, armL: -0.85, armR: -0.85, swingL: 0.8, swingR: 0.8, elbowL: 0.7, elbowR: 0.7, brow: 0.75, browTilt: 0.25, smile: 0.15, open: 0.28, wide: 0.42, lookX: 0.8, lookY: 0.8 },
  raise: { squash: 0.12, lean: -0.16, nod: -0.12, armL: -0.5, armR: 1.1, swingR: 0.15, elbowR: 0.7, elbowL: 0.8, lid: 0.1, brow: 0.5, browTilt: -0.4, smile: 0.7, open: 0.4 },
  bang: { squash: -0.24, lean: 0.3, nod: 0.12, armL: -0.4, armR: -0.15, swingR: -0.7, elbowR: 0.2, elbowL: 0.7, lid: 0.3, brow: -0.3, browTilt: -0.6, smile: 0.6, open: 0.75 },
  laugh: { squash: 0.1, lean: -0.26, nod: -0.32, armL: -0.1, armR: -0.1, swingL: -1.1, swingR: -1.1, elbowL: 1.5, elbowR: 1.5, lid: 0.72, under: 0.8, brow: 0.5, smile: 1, open: 1, wide: 1.15 },
  desk: { armL: -0.35, armR: 0.05, swingL: -0.5, swingR: -0.4, elbowL: 0.8, elbowR: 0.9, lid: 0.26, browTilt: -0.35, smile: 0.7 },
};
export const scenes = ({ m, S, api, group, goTo, say, leap, flightTime }) => {
  const rest = () => { goTo("stand"); m.idle = true; };
  function* jump(to, over = 0.7, out = 0) { goTo("crouch", 1.5); say("gather"); yield 0.2; goTo("fly", 2.2); S.squash.v += 6; leap(to, { over, out }); say("takeoff"); yield flightTime(0.62); goTo("float", 1.1); yield () => !m.flight; goTo("land", 1.6); S.squash.v -= 7; say("land"); yield 0.16; }
  return {
    *hopTo(to, then = "stand") { yield* jump(to, 0.8); if (then === "stand") rest(); else goTo(then); },
    *hide() { goTo("shock", 1.4); S.squash.v += 3; yield 0.3; goTo("hide", 1.2); for (let i = 0; ; i++) { yield 1.6 + (i % 3) * 0.5; S.roll.v += i % 2 ? 1.6 : -1.6; S.squash.v += 1; } },
    *peer(wait = 0) { yield wait; goTo("shock", 1.2); S.squash.v += 4; yield 0.4; goTo("peer", 1); for (let i = 0; ; i++) { yield 1.7 + (i % 2) * 0.6; goTo(i % 2 ? "peer" : "think"); S.squash.v += 1.4; } },
    *show(real) { goTo("crouch", 1.6); yield 0.1; goTo("hold", 1.6); S.squash.v += 5; S.armR.v += 6; say("vote", { real }); for (;;) { yield 1.5; S.armR.v += 2.5; S.squash.v += 0.9; } },
    /* behind the cloth: quick strokes, a giggle, a guilty look over the shoulder. The same whatever is painted: nobody may hear the answer */
    *paint() {
      for (let i = 0; ; i++) { goTo("raise", 1.3); S.swingR.goal = 0.5; for (let k = 0; k < 5; k++) { S.armR.goal = k % 2 ? 1.05 : 0.35; S.elbowR.goal = k % 2 ? 0.2 : 0.7; S.squash.v += k % 2 ? 1.8 : -1.8; say("stroke"); yield 0.2; } goTo("grin", 1.2); say("giggle"); for (let k = 0; k < 4; k++) { S.squash.v += 2.2; yield 0.14; } S.lookX.goal = i % 2 ? 0.8 : -0.8; S.turn.goal = i % 2 ? 0.5 : -0.5; yield 0.45; }
    },
    *innocent() { goTo("innocent", 0.9); for (let i = 0; ; i++) { yield 0.9; S.roll.goal = i % 2 ? 0.14 : -0.14; S.squash.v += 1; } },
    /* the bet was right */
    *win(big) { goTo("shock", 1.3); S.eye.goal = 1.15; yield 0.22; const at = group.position.clone(); for (let i = 0; i < (big ? 3 : 2); i++) { yield* jump(at, 0.55 + i * 0.25); goTo(i % 2 ? "tada" : "cheer", 1.2); yield 0.4; } goTo("cheer"); yield 0.9; rest(); },
    /* tricked: the coins jump away, a grab that misses, then a flop */
    *fooled(home) { goTo("shock", 1.7); S.squash.v += 7; yield 0.42; goTo("scared", 1.4); m.wobble = 1; S.lean.goal = 0.4; yield 0.75; m.wobble = 0; goTo("sad", 1.2); S.nod.goal = -0.06; S.squash.v -= 6; say("flop"); yield 1.7; S.roll.v += 2; yield 0.8; rest(); void home; },
    *gloat() { goTo("grin", 1.4); S.squash.v += 4; yield 0.35; goTo("laugh", 1.2); say("giggle"); for (let k = 0; k < 9; k++) { S.squash.v += k % 2 ? 2.6 : -1.6; S.nod.v += 1; yield 0.13; } goTo("tada", 1.1); yield 0.9; rest(); },
    /* the trick was seen through */
    *caught() { goTo("shock", 1.7); S.squash.v += 6; yield 0.5; goTo("sad", 1.1); S.nod.goal = -0.04; S.squash.v -= 3; yield 0.5; goTo("innocent"); yield 1.1; rest(); },
    /* the fox: at the desk, the hammer, a tug at the cloth, and away through the side door */
    *desk() { goTo("desk"); for (let i = 0; ; i++) { yield 2 + (i % 3) * 0.7; S.lookX.goal = [-0.7, 0.2, -0.3][i % 3]; S.turn.goal = S.lookX.goal * 0.5; S.squash.v += 1.2; if (i % 3 === 2) { goTo("grin", 0.9); yield 0.9; goTo("desk"); } } },
    *hammer(hold) { goTo("raise", 1.3); S.squash.v += 4; say("raise"); yield hold; goTo("bang", 2.6); S.squash.v -= 6; yield 0.09; say("bang"); yield 0.5; goTo("desk"); },
    *tug() { goTo("raise", 1.6); S.swingR.goal = -0.6; yield 0.18; S.lean.goal = -0.4; S.tilt.v += 5; S.squash.v += 5; say("tug"); yield 0.5; goTo("grin"); yield 0.8; goTo("desk"); },
    *flee(to) { goTo("shock", 1.8); S.squash.v += 8; yield 0.6; m.wobble = 1; leap(to, { over: 1.3, out: 0.8 }); say("takeoff"); yield () => !m.flight; say("land"); m.wobble = 0; goTo("scared", 1.5); for (let i = 1; i < 6; i++) { leap(group.position.clone().add({ x: 1.1, y: 0, z: 0.1 }), { over: 0.35, out: 0 }); say("takeoff"); yield () => !m.flight; S.squash.v -= 5; } api.vanish(); say("gone"); },
    *foxWins() { for (let i = 0; ; i++) { goTo("laugh", 1.2); say("giggle"); for (let k = 0; k < 8; k++) { S.squash.v += k % 2 ? 2.6 : -1.6; yield 0.14; } goTo("tada", 1.2); S.squash.v += 4; yield 1; } },
  };
};
