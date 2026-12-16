import * as THREE from 'three';

/**
 * إيدين السواق على الطارة عند ٩ و٣، بيتلفّوا مع الطارة، والإيد اليمين
 * بتنزل على الفتيس وترجع لما الغيار يتغيّر.
 * الإيدين مركّبين على جسم العربية، وكل فريم بنحسب مكانهم من مصفوفة الطارة
 * نفسها، فبيلفّوا معاها من غير أي ربط إضافي.
 */

const RIM = 0.165;      // نص قطر الطارة
const SKIN = 0xb98b63;

function makeHand(side, skinMat, sleeveMat) {
  const g = new THREE.Group();

  const fist = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), skinMat);
  fist.scale.set(1.05, 0.92, 1.15);
  g.add(fist);

  // صوابع مختصرة على حواف الطارة
  for (let i = 0; i < 4; i++) {
    const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.0105, 0.030, 3, 6), skinMat);
    f.position.set(0.006 * side, -0.012 + i * 0.014, 0.036);
    f.rotation.x = Math.PI / 2.1;
    g.add(f);
  }

  const wrist = new THREE.Mesh(new THREE.CapsuleGeometry(0.034, 0.10, 4, 8), skinMat);
  wrist.position.set(0.012 * side, -0.055, -0.045);
  wrist.rotation.set(-0.55, 0, side * 0.22);
  g.add(wrist);

  const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.30, 4, 8), sleeveMat);
  arm.position.set(0.030 * side, -0.20, -0.16);
  arm.rotation.set(-0.95, 0, side * 0.20);
  g.add(arm);

  return g;
}

export function buildHands(car, inner, parts) {
  const wheel = parts.steeringWheel;
  if (!wheel) return null;

  let gear = null;
  inner.traverse((o) => { if (!gear && o.name === 'gear') gear = o; });

  const skinMat = new THREE.MeshStandardMaterial({ color: SKIN, roughness: 0.78 });
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x2b3440, roughness: 0.9 });

  const left = makeHand(-1, skinMat, sleeveMat);
  const right = makeHand(1, skinMat, sleeveMat);
  inner.add(left);
  inner.add(right);

  const inv = new THREE.Matrix4();
  const rim = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const gearPos = new THREE.Vector3();
  let lastGear = car.gear;
  let dip = 0;          // 0 = على الطارة، 1 = على الفتيس
  let dipTarget = 0;
  let dipHold = 0;

  function placeOnRim(hand, side, wheelWorld, wheelQuat) {
    rim.set(side * RIM, 0, 0.025).applyMatrix4(wheelWorld);
    tmp.copy(rim).applyMatrix4(inv);
    hand.position.copy(tmp);
    q.copy(wheelQuat);
    hand.quaternion.copy(q);
  }

  return {
    update(dt) {
      if (!wheel) return;
      inner.updateWorldMatrix(true, false);
      inv.copy(inner.matrixWorld).invert();
      const wm = wheel.matrixWorld;
      const wq = wheel.getWorldQuaternion(new THREE.Quaternion());

      placeOnRim(left, -1, wm, wq);
      placeOnRim(right, 1, wm, wq);

      // لما الغيار يتغيّر الإيد اليمين تنزل على الفتيس وترجع
      if (car.gear !== lastGear) {
        lastGear = car.gear;
        if (gear) { dipTarget = 1; dipHold = 0.18; }
      }
      if (dipHold > 0) dipHold -= dt;
      else dipTarget = 0;
      dip += (dipTarget - dip) * Math.min(1, dt * 9);

      if (dip > 0.01 && gear) {
        gear.updateWorldMatrix(true, false);
        gearPos.setFromMatrixPosition(gear.matrixWorld).applyMatrix4(inv);
        gearPos.y += 0.045;
        right.position.lerp(gearPos, dip);
        right.quaternion.slerp(new THREE.Quaternion(), dip * 0.85);
      }
    },
  };
}
