/* What a friend can act out here. Each scene is a generator: it sets goals for the springs (goTo a pose, kick S.squash.v), then
   yields the seconds to wait, or a test to wait for. `say` tells game.js, which adds sound, dust and camera. Tools: ../lib/friends.js */
export const scenes = ({ m, S, api, group, goTo, say, leap, flightTime }) => ({
  *hop(to) {
    goTo("crouch", 1.3); say("gather"); yield 0.27;                                                        // gather
    goTo("fly", 2.2); S.squash.v += 7; leap(to, { over: 0.95, out: 0.6 }); say("takeoff"); yield flightTime(0.62); goTo("float", 1.1); yield () => !m.flight;   // launch, air
    goTo("land", 1.6); S.squash.v -= 7; say("land"); yield 0.15; goTo("cheer", 1); yield 0.75; goTo("stand"); m.idle = true;   // landing, joy
  },
  *slip(home) { goTo("shock", 1.5); S.squash.v += 4; m.wobble = 1; yield 0.7; m.wobble = 0; goTo("sad"); yield 0.8; api.place(home); },
  /* TODO: the danger must visibly do what it looks like. Here it only closes over the friend */
  *caught() { goTo("shock", 1.8); S.squash.v += 7; yield 0.5; m.wobble = 1; leap(group.position.clone().setY(group.position.y - 2.4), { over: 0.25, out: 0 }); yield () => !m.flight; api.vanish(); say("gone"); },
});
