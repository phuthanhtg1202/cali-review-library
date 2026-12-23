/* Real physics, for show only: crumbling rock, coins, confetti blocks. It never decides who wins.
   One pool of boxes, drawn in one go; the oldest piece is reused when the pool is full. */
import * as THREE from "three";
import * as CANNON from "cannon-es";

export function createDebris(scene, { max = 80, size = 0.22, life = 3.5, gravity = -14, floor = null, color = "#ffffff" } = {}) {
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, gravity, 0) });
  world.allowSleep = true;
  world.defaultContactMaterial.restitution = 0.35;
  world.defaultContactMaterial.friction = 0.5;
  if (floor !== null) {
    const ground = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
    ground.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    ground.position.y = floor;
    world.addBody(ground);
  }
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(size, size, size), new THREE.MeshLambertMaterial({ color }), max);
  mesh.frustumCulled = false;                                     // its bounds are not updated as the pieces move
  const dummy = new THREE.Object3D(), tint = new THREE.Color(), shape = new CANNON.Box(new CANNON.Vec3(size / 2, size / 2, size / 2));
  const pieces = Array.from({ length: max }, (_, i) => {
    dummy.scale.setScalar(0); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); mesh.setColorAt(i, tint.set("#ffffff"));
    return { body: new CANNON.Body({ mass: 0.2, shape, sleepSpeedLimit: 0.3 }), left: 0 };
  });
  scene.add(mesh);
  let at = 0;
  return {
    world, mesh,
    reset() { pieces.forEach((p, i) => { if (p.left > 0) world.removeBody(p.body); p.left = 0; dummy.scale.setScalar(0); dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix); }); mesh.instanceMatrix.needsUpdate = true; },
    active: () => pieces.filter((p) => p.left > 0).length,
    burst(position, { count = 16, power = 4, up = 1, colors = ["#ffffff"] } = {}) {
      for (let n = 0; n < Math.min(count, max); n++) {
        const i = at, p = pieces[i]; at = (at + 1) % max;
        if (p.left <= 0) world.addBody(p.body);
        p.left = life;
        p.body.wakeUp();
        p.body.position.set(position.x + (Math.random() - 0.5), position.y + Math.random() * 0.4, position.z + (Math.random() - 0.5));
        p.body.velocity.set((Math.random() - 0.5) * power, (0.5 + Math.random()) * power * up, (Math.random() - 0.5) * power);
        p.body.angularVelocity.set(Math.random() * 8, Math.random() * 8, Math.random() * 8);
        mesh.setColorAt(i, tint.set(colors[n % colors.length]));
      }
      mesh.instanceColor.needsUpdate = true;
    },
    tick(dt) {
      if (!pieces.some((p) => p.left > 0)) return;
      world.step(1 / 60, dt, 3);                                  // same result at 30 or 60 pictures a second
      pieces.forEach((p, i) => {
        if (p.left <= 0) return;
        p.left -= dt;
        if (p.left <= 0) world.removeBody(p.body);
        dummy.position.copy(p.body.interpolatedPosition);
        dummy.quaternion.copy(p.body.interpolatedQuaternion);
        dummy.scale.setScalar(Math.max(0, Math.min(1, p.left * 2)));
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
