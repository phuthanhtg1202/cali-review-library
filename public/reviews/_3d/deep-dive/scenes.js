/* What a friend can act out under water. The world says where things are; these scenes only move the friend and tell the world
   what to do at the right moment (say). Every scene ends exactly at `home`, the place the rules say. */
import * as THREE from "three";
const V3 = THREE.Vector3, P = (x, y, z) => new V3(x, y, z);

export const scenes = ({ m, S, api, group, goTo, say, leap, swim }) => {
  const mouth = (c) => c.clone().add(P(0, 0.42, 0.75));                                    // just in front of an open clam
  function* settle(home, T = 0.45) { if (group.position.distanceTo(home) > 0.02) yield swim([home], T, { strokes: 1 }); }
  const rest = () => { goTo("stand"); m.idle = true; };
  return {
    /* down to one clam after the other, take what is inside, and stop beside the last one */
    *dive(clams, home, { quick = false } = {}) {
      for (const [n, c] of clams.entries()) {
        goTo("crouch", 1.4); say("gather"); yield quick || n ? 0.12 : 0.26; goTo("fly", 1.6); S.squash.v += 6; say("push"); const p = group.position, q = mouth(c.at), side = p.x > q.x ? 1 : -1, near = p.distanceTo(q) < 1.6;
        yield swim(near ? [P(p.x + side * 0.5, p.y + 0.9, p.z + 0.5), P(p.x - side * 0.3, p.y + 0.7, p.z + 0.5), q] : [P(p.x + side * 0.45, p.y - 0.15, p.z + 0.45), P(q.x + side * 0.7, q.y + 0.75, q.z + 0.35), q], n ? 0.75 : near ? 1.15 : 0.95);
        m.steer = P(0, 1, 0.12); goTo("shock", 1.4); S.lookY.goal = -0.8; say("open", c); yield 0.34; goTo("cheer", 1.3); m.carry = true; say("take", c); yield 0.36; S.squash.v += 5; m.steer = null; m.carry = false;
      }
      goTo("fly", 1.2); yield* settle(home, 0.6); goTo("tada", 1.1); S.squash.v += 3; S.tilt.v += 2; say("happy"); yield 0.7; rest();
    },
    /* the clam was only waiting for this */
    *snap(c, home, last = false) {
      goTo("fly", 1.4); say("push"); const p = group.position, q = mouth(c.at).add(P(0, 0.10, -0.42)), side = p.x > q.x ? 1 : -1;
      yield swim([P(p.x + side * 0.4, p.y - 0.1, p.z + 0.4), P(q.x + side * 0.4, q.y + 0.7, q.z + 0.7), q], 0.75); m.steer = P(0, 1, 0.25); m.held = true;
      goTo("shock", 2); S.squash.v += 7; S.hop.v += 3; say("snap", c); m.wobble = 1; for (let i = 0; i < 7; i++) { S.tilt.v += (i % 2 ? 1 : -1) * 4; S.squash.v += 2; S.footLp.v += i % 2 ? 9 : -9; m.steer.x = (i % 2 ? 1 : -1) * 0.22; if (i % 2) say("shake", c); yield 0.15; }
      say("spit", c); m.wobble = 0; m.held = false; m.steer = null; goTo("dizzy", 1.4); m.roll = side * Math.PI * 2; S.squash.v -= 8;
      if (last) { yield swim([home], 0.5, { strokes: 1 }); m.roll = 0; return; }
      yield swim([P(home.x - side * 0.3, home.y - 0.5, home.z + 0.9), home], 0.85, { strokes: 1 }); m.roll = 0; yield 0.5; goTo("phew"); yield 0.7; rest();
    },
    /* up, up, up, out of the water like a dolphin; the treasure flies into the chest, and back in with a splash */
    *home(surface, home, got) {
      const p = group.position, deep = -p.y, T = 0.75 + Math.sqrt(deep) * 0.32; goTo("crouch", 1.5); say("gather"); yield 0.2; goTo("fly", 1.6); S.squash.v += 7; say("push");
      const pts = []; for (let k = 1; k < Math.max(2, Math.round(deep / 3)); k++) { const f = k / Math.max(2, Math.round(deep / 3)); pts.push(P(p.x + (surface.x - p.x) * f + Math.sin(f * 9) * 0.45, p.y + (surface.y - 1.2 - p.y) * f, 1.2 + Math.cos(f * 9) * 0.45)); }
      yield swim([...pts, P(surface.x, surface.y - 1.1, surface.z)], T, { ease: 0 }); say("burst"); const t = leap(home, { over: 1.55, out: 0.2 }); goTo("fly", 1.5); S.squash.v += 6; yield t * 0.42; goTo(got ? "tada" : "cheer", 1.5); if (got) say("bank"); yield () => !m.flight; say("splash"); goTo("land", 1.4); S.squash.v -= 6; yield 0.3; if (got) { goTo("cheer"); yield 0.8; } rest();
    },
    /* no air: the bubble bursts, cheeks full, arms everywhere... and something is under you. `mouth()` is where its mouth is */
    *eaten_(done) {
      m.idle = false; m.held = true; goTo("shock", 1.8); S.squash.v += 7; say("pop"); yield 0.35; goTo("scared", 1.3); S.lookY.goal = -1; S.nod.goal = 0.4; yield 0.35; m.wobble = 1; m.steer = P(0.1, 1, 0.15); goTo("shock", 1.5); S.lookY.goal = -1; let n = 0;
      yield () => { if (++n % 14 === 0) { S.tilt.v += n % 28 ? 4 : -4; S.squash.v += 2; S.hop.v += 1.4; } group.position.y -= 0.0035; return done(); };
      api.vanish(); say("gone");
    },
    /* the lamp shines into the monster's eyes */
    *saved(home) { m.idle = false; goTo("shock", 1.7); S.squash.v += 5; say("pop"); yield 0.35; goTo("scared", 1.4); S.lookY.goal = -1; yield 0.75; goTo("brave", 1.8); S.armR.goal = -0.35; S.swingR.goal = 1.5; S.elbowR.goal = 0.1; S.lookY.goal = -0.8; S.nod.goal = 0.3; m.carry = true; S.squash.v += 4; say("shine"); yield 1.55; say("dark"); m.carry = false; goTo("phew"); yield 0.6; goTo("tada", 1.1); S.squash.v += 4; yield 0.7; if (group.position.distanceTo(home) > 0.02) yield* settle(home); rest(); },
    /* the winners climb on deck and dance there; `deck()` moves with the boat */
    *deck(deck, n = 0) { yield n * 0.25; goTo("crouch", 1.5); yield 0.2; goTo("fly", 1.6); S.squash.v += 7; const to = deck(); leap(to, { over: 1.1, out: 1.1, turn: 1 }); say("burst"); yield () => !m.flight; m.dry = true; goTo("land", 1.5); S.squash.v -= 8; yield 0.25; goTo("tada", 1.2); say("party"); yield* api.party(false); },
    *back(home) { goTo("fly", 1.3); yield* settle(home, 0.7); rest(); },
    *wave() { goTo("cheer"); for (let i = 0; i < 6; i++) { S.armR.goal = i % 2 ? 1.4 : 0.8; yield 0.2; } rest(); },
  };
};
