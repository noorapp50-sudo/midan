import * as THREE from 'three';

/**
 * إيدين السواق على الطارة عند ٩ و٣، بيتلفّوا مع الطارة، والإيد اليمين
 * بتنزل على الفتيس وترجع لما الغيار يتغيّر.
 * مكان الإيد بيتحسب كل فريم من مصفوفة الطارة نفسها، والدراع بيمتد ناحية
 * السواق (عكس اتجاه العربية) فمهما لفّيت الطارة الإيد بتفضل ماسكة صح.
 */

const SKIN = 0xb98b63;

function makeHand(side, skinMat, sleeveMat) {
  const g = new THREE.Group();

  // كفّ مقفول على الطارة
  const fist = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), skinMat);
  fist.scale.set(1.0, 0.85, 1.1);
  g.add(fist);

  // صوابع قصيرة حوالين الحلقة
  for (let i = 0; i < 4; i++) {
    const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.0095, 0.026, 3, 6), skinMat);
    f.position.set(-0.020 + i * 0.013, 0.004, -0.030);
    f.rotation.x = Math.PI / 2;
    g.add(f);
  }

  // رسغ + دراع + كمّ، كلهم بيمتدوا ناحية السواق (+Z)
  const wrist = new THREE.Mesh(new THREE.CapsuleGeometry(0.030, 0.07, 4, 8), skinMat);
  wrist.position.set(0.004 * side, -0.012, 0.055);
  wrist.rotation.x = Math.PI / 2;
  g.add(wrist);

  const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.043, 0.24, 4, 8), sleeveMat);
  arm.position.set(0.014 * side, -0.028, 0.215);
  arm.rotation.x = Math.PI / 2;
  arm.rotation.z = side * 0.10;
  g.add(arm);

  return g;
}

export function buildHands(car, inner, parts) {
  const wheel = parts.wheelMesh || parts.steeringWheel;
  if (!wheel) return null;

  let gear = null;
  inner.traverse((o) => { if (!gear && o.name === 'gear') gear = o; });

  // نص قطر الطارة في وحدات العالم، من الچيومتري نفسه
  wheel.updateWorldMatrix(true, false);
  const ws = new THREE.Vector3();
  wheel.getWorldScale(ws);
  let rad = 0.165;
  let found = 0;
  wheel.traverse((o) => {
    if (o.isMesh && o.geometry) {
      if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
      rad = Math.max(found, o.geometry.boundingSphere.radius * Math.max(ws.x, ws.y, ws.z));
      found = rad;
    }
  });
  const rimR = rad * 0.9;

  const skinMat = new THREE.MeshStandardMaterial({ color: SKIN, roughness: 0.78 });
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x2b3440, roughness: 0.9 });

  const left = makeHand(-1, skinMat, sleeveMat);
  const right = makeHand(1, skinMat, sleeveMat);
  inner.add(left);
  inner.add(right);

  const inv = new THREE.Matrix4();
  const rim = new THREE.Vector3();
  const handPos = new THREE.Vector3();
  const lookAt = new THREE.Vector3();
  const toDriver = new THREE.Vector3();
  const gearPos = new THREE.Vector3();
  let lastGear = car.gear;
  let dip = 0;
  let dipTarget = 0;
  let dipHold = 0;

  return {
    update(dt) {
      inner.updateWorldMatrix(true, false);
      inv.copy(inner.matrixWorld).invert();
      wheel.updateWorldMatrix(true, false);
      const wm = wheel.matrixWorld;

      // ناحية السواق = عكس اتجاه العربية، لفوق شوية
      toDriver.set(-Math.sin(car.yaw), 0.10, -Math.cos(car.yaw)).normalize();

      const place = (hand, side) => {
        rim.set(side * rimR, 0, 0).applyMatrix4(wm);
        handPos.copy(rim).addScaledVector(toDriver, 0.045);
        hand.position.copy(handPos).applyMatrix4(inv);
        lookAt.copy(handPos).add(toDriver).applyMatrix4(inv);
        hand.lookAt(lookAt);
      };
      place(left, -1);
      place(right, 1);

      if (car.gear !== lastGear) {
        lastGear = car.gear;
        if (gear) { dipTarget = 1; dipHold = 0.22; }
      }
      if (dipHold > 0) dipHold -= dt; else dipTarget = 0;
      dip += (dipTarget - dip) * Math.min(1, dt * 10);

      if (dip > 0.01 && gear) {
        gear.updateWorldMatrix(true, false);
        gearPos.setFromMatrixPosition(gear.matrixWorld).addScaledVector(toDriver, 0.05).applyMatrix4(inv);
        right.position.lerp(gearPos, dip);
      }
    },
  };
}
