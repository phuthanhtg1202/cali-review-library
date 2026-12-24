# Physics and motion

## Which tool
| Need | Use |
|---|---|
| A jump, a climb, a train on rails, rising lava, a meteor's path | tween or plain maths (`motion.js`) |
| "Did it touch?" in a simple game | distance between two points |
| Crumbling rock, coins, falling armour | cannon-es (`debris.js`): 36 KB zipped |
| Many stacked bodies, joints, vehicles | Rapier: stronger, but its package is about 15 MB unpacked. Not needed for the six ideas |

## Rules
- **Results first, movement second.** Rules say "step 4"; the tween ends exactly on step 4. If a child restarts in
  mid-jump, `motion.cancel()` and set the position.
- **Everything uses `dt`**, seconds since the last picture, capped at 0.1. The same speed at 30 and 60 pictures a second.
- **Fixed physics steps:** `world.step(1/60, dt, 3)` and draw `interpolatedPosition`.
- **`THREE.Clock` is retired** (since r183). Use `THREE.Timer`: `update()` once a frame, `connect(document)` so a hidden
  tab does not return as one huge step. Much advice online, some game skills included, still uses Clock.
- **Pools, not new objects.** Make 80 pieces once and reuse them. Remove sleeping bodies from the world.
- A moving `InstancedMesh` needs `frustumCulled = false`, or it vanishes when its first position leaves the screen.

## Movement that feels good
Crouch (0.1 s) → arc (0.5 s) → squash on landing (0.2 s). Heavier things: slower start, bigger landing, small shake.
Speed feels fast when things pass close by, so put posts and rocks near the path rather than raising the speed.
Danger should move steadily and visibly. A sudden jump forward feels like cheating.

## Camera
- One calm camera that children never have to steer. Ease with `1 - exp(-rate * dt)`, not a fixed fraction.
- Keep every team in the free part of the screen with `rig.frame()`; call it when scores, the card or the window change.
- Set `rig.speed.max` (units a second) for long flights: racing past pale shelves and dark gaps flickers like a strobe.
- Moving through tunnels or falling makes some people feel sick on a big screen: keep the horizon level, turn slowly,
  no rolling, shake under half a second. Offer the still version under `prefers-reduced-motion`.
