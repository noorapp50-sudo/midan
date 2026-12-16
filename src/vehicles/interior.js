import * as THREE from 'three';

function gaugeFaceTexture() {
  const W = 1024, H = 512;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');

  // dark dash panel
  x.fillStyle = '#17181a';
  x.fillRect(0, 0, W, H);

  const dial = (cx, cy, r, maxVal, step, label, unit, redFrom) => {
    // face
    const g = x.createRadialGradient(cx, cy - r * 0.3, r * 0.1, cx, cy, r);
    g.addColorStop(0, '#24262a');
    g.addColorStop(1, '#101113');
    x.fillStyle = g;
    x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    x.strokeStyle = '#3a3d42'; x.lineWidth = 6; x.stroke();

    const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
    // ticks
    for (let v = 0; v <= maxVal; v += step) {
      const t = v / maxVal;
      const a = a0 + (a1 - a0) * t;
      const big = Math.round(v) % (step * 2) === 0;
      x.strokeStyle = redFrom != null && v >= redFrom ? '#d8443a' : '#e8e6df';
      x.lineWidth = big ? 5 : 2.5;
      x.beginPath();
      x.moveTo(cx + Math.cos(a) * r * (big ? 0.78 : 0.85), cy + Math.sin(a) * r * (big ? 0.78 : 0.85));
      x.lineTo(cx + Math.cos(a) * r * 0.94, cy + Math.sin(a) * r * 0.94);
      x.stroke();
      if (big) {
        x.fillStyle = '#e8e6df';
        x.font = '600 34px Cairo, sans-serif';
        x.textAlign = 'center';
        x.textBaseline = 'middle';
        x.fillText(String(Math.round(v)), cx + Math.cos(a) * r * 0.63, cy + Math.sin(a) * r * 0.63);
      }
    }
    x.fillStyle = '#9aa0a6';
    x.font = '600 26px Cairo, sans-serif';
    x.textAlign = 'center';
    x.fillText(label, cx, cy + r * 0.45);
    x.fillStyle = '#6f757b';
    x.font = '500 20px Cairo, sans-serif';
    x.fillText(unit, cx, cy + r * 0.62);
  };

  dial(300, 256, 200, 140, 10, 'السرعة', 'كم/س', 110);
  dial(724, 256, 200, 8, 1, 'الأر بي إم', 'x1000', 6);

  // small fuel + temp
  dial(300, 256 + 0, 0, 0, 1, '', '', null); // no-op placeholder to keep layout
  const small = (cx, cy, r, label, color) => {
    x.fillStyle = '#101113';
    x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    x.strokeStyle = '#3a3d42'; x.lineWidth = 4; x.stroke();
    x.strokeStyle = color; x.lineWidth = 6;
    x.beginPath(); x.arc(cx, cy, r * 0.8, Math.PI * 0.8, Math.PI * 1.4); x.stroke();
    x.fillStyle = '#9aa0a6'; x.font = '600 22px Cairo, sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(label, cx, cy + r * 0.5);
  };
  small(60, 60, 42, 'بنزين', '#4ea3d8');
  small(964, 60, 42, 'حرارة', '#d8843a');

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function needleMesh(len, color) {
  const g = new THREE.BoxGeometry(len, 0.018, 0.008);
  g.translate(len / 2, 0, 0);
  const m = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.35, roughness: 0.4 });
  return new THREE.Mesh(g, m);
}

/**
 * Builds a code-made cabin for models that don't ship one:
 * dashboard panel, gauge cluster with moving needles, steering wheel that turns,
 * and a pair of hands on the rim.
 */
export function buildInterior(car) {
  const g = new THREE.Group();
  g.name = 'interior';

  const dashMat = new THREE.MeshStandardMaterial({ color: 0x1e2023, roughness: 0.85 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x2b2d31, roughness: 0.7, metalness: 0.2 });


  // ---- gauge cluster ----
  const faceMat = new THREE.MeshBasicMaterial({ map: gaugeFaceTexture() });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.17), faceMat);
  face.position.set(0.36, 0.90, 0.86);
  face.rotation.y = Math.PI;     // face the driver (looking back along -Z)
  face.rotation.z = 0;
  g.add(face);


  // needles (rotate around Z, in front of the face)
  const speedNeedle = needleMesh(0.072, 0xd8443a);
  speedNeedle.position.set(0.36 + 0.05, 0.90, 0.855);
  speedNeedle.rotation.y = Math.PI;
  g.add(speedNeedle);

  const rpmNeedle = needleMesh(0.072, 0xe8e6df);
  rpmNeedle.position.set(0.36 - 0.05, 0.90, 0.855);
  rpmNeedle.rotation.y = Math.PI;
  g.add(rpmNeedle);

  // ---- steering wheel ----
  const wheel = new THREE.Group();
  wheel.position.set(0.36, 0.80, 0.94);
  wheel.rotation.x = -0.42;   // column tilt
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x141518, roughness: 0.55 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.019, 10, 32), rimMat);
  wheel.add(rim);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.035, 12), trimMat);
  hub.rotation.x = Math.PI / 2;
  wheel.add(hub);
  for (const a of [0, Math.PI, -Math.PI / 2]) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.018, 0.014), trimMat);
    spoke.position.set(Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0);
    spoke.rotation.z = a;
    wheel.add(spoke);
  }
  // horn ring detail
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.006, 6, 20), new THREE.MeshStandardMaterial({ color: 0x8a8f94, metalness: 0.15, roughness: 0.35 }));
  ring.position.z = 0.012;
  wheel.add(ring);
  g.add(wheel);

  // ---- hands on the rim ----
  const skin = new THREE.MeshStandardMaterial({ color: 0xb07b52, roughness: 0.75 });
  const sleeve = new THREE.MeshStandardMaterial({ color: 0x2f3a46, roughness: 0.9 });
  const hands = [];
  for (const side of [-1, 1]) {
    const hand = new THREE.Group();
    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), skin);
    fist.scale.set(1, 0.85, 1.15);
    hand.add(fist);
    const wrist = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.10, 4, 8), skin);
    wrist.position.set(side * 0.055, -0.06, -0.03);
    wrist.rotation.z = side * 0.5;
    hand.add(wrist);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.28, 4, 8), sleeve);
    arm.position.set(side * 0.11, -0.22, -0.10);
    arm.rotation.z = side * 0.35;
    arm.rotation.x = -0.25;
    hand.add(arm);
    // place on the rim at ~9 and 3 o'clock
    hand.position.set(side * 0.165, 0.02, 0);
    hand.rotation.z = side * 0.1;
    wheel.add(hand);
    hands.push(hand);
  }

  // ---- gear lever between the seats ----
  const leverBase = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.06, 10), dashMat);
  leverBase.position.set(0.18, 0.58, 0.55);
  g.add(leverBase);
  const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.26, 8), trimMat);
  lever.position.set(0.18, 0.71, 0.55);
  lever.rotation.x = 0.22;
  g.add(lever);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), new THREE.MeshStandardMaterial({ color: 0x111214, roughness: 0.5 }));
  knob.position.set(0.18, 0.84, 0.58);
  g.add(knob);

  // ---- rear-view mirror ----
  const mirrorArm = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.12), trimMat);
  mirrorArm.position.set(0.36, 1.36, 0.5);
  g.add(mirrorArm);
  const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.05, 0.016), new THREE.MeshStandardMaterial({ color: 0x9fb0bc, roughness: 0.18, metalness: 0.12 }));
  mirror.position.set(0.36, 1.33, 0.5);
  g.add(mirror);

  const cabinLight = new THREE.PointLight(0xffe3b8, 1.5, 3.2, 2);
  cabinLight.position.set(0.36, 1.24, 0.75);
  g.add(cabinLight);

  // attach to the car body so it rolls/pitches with it
  car.inner.add(g);

  let needleSpeed = 0, needleRpm = 0;
  return {
    group: g,
    update(carState, dt) {
      wheel.rotation.z = -carState.steer * 5.4;
      const spd = Math.min(1, carState.speedKmh / 140);
      const rpm = Math.min(1, carState.rpm);
      needleSpeed += (spd - needleSpeed) * Math.min(1, dt * 12);
      needleRpm += (rpm - needleRpm) * Math.min(1, dt * 14);
      speedNeedle.rotation.z = Math.PI * 0.75 + needleSpeed * Math.PI * 1.5;
      rpmNeedle.rotation.z = Math.PI * 0.75 + needleRpm * Math.PI * 1.5;
    },
  };
}
