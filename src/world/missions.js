import * as THREE from 'three';
import { LAYOUT } from './roads.js';

const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
export const arabicNum = (n) => String(Math.round(n)).split('').map((c) => AR[+c] ?? c).join('');

function signTexture(text, bg, fg) {
  const W = 256, H = 128;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.strokeStyle = fg; x.lineWidth = 7; x.strokeRect(7, 7, W - 14, H - 14);
  x.fillStyle = fg;
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl';
  x.font = '700 66px Cairo, sans-serif';
  x.fillText(text, W / 2, H / 2 + 3);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// راكب واقف مستني
function rider() {
  const g = new THREE.Group();
  const M = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.92 });
  const add = (w, h, d, x, y, z, c) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c));
    m.position.set(x, y, z);
    m.castShadow = true;
    g.add(m);
    return m;
  };
  add(0.42, 0.6, 0.24, 0, 1.18, 0, 0x9c4a3a);
  add(0.36, 0.44, 0.22, 0, 0.62, 0, 0x2b3644);
  add(0.15, 0.42, 0.17, -0.1, 0.22, 0, 0x222b36);
  add(0.15, 0.42, 0.17, 0.1, 0.22, 0, 0x222b36);
  add(0.11, 0.4, 0.13, -0.27, 1.18, 0, 0x9c4a3a);
  add(0.11, 0.4, 0.13, 0.27, 1.18, 0, 0x9c4a3a);
  add(0.19, 0.21, 0.19, 0, 1.58, 0, 0xc98d5c);
  add(0.21, 0.08, 0.21, 0, 1.71, 0, 0x241a15);
  return g;
}

function ring(color, r = 2.4) {
  const m = new THREE.Mesh(
    new THREE.TorusGeometry(r, 0.14, 8, 28),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 }),
  );
  m.rotation.x = -Math.PI / 2;
  return m;
}

function pin(color) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.0, 4), new THREE.MeshBasicMaterial({ color }));
  body.rotation.x = Math.PI;
  body.position.y = 3.2;
  g.add(body);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), new THREE.MeshBasicMaterial({ color }));
  dot.position.y = 3.9;
  g.add(dot);
  return g;
}

export function createTaxiMission(scene, opts = {}) {
  const state = {
    money: 0,
    phase: 'pickup', // pickup | drop | idle
    target: new THREE.Vector3(),
    distance: 0,
    trips: 0,
    onMessage: null,
  };

  const pickupRing = ring(0xffd166);
  const dropRing = ring(0x2ee06a);
  pickupRing.visible = false;
  dropRing.visible = false;
  scene.add(pickupRing);
  scene.add(dropRing);

  const pickupPin = pin(0xffd166);
  const dropPin = pin(0x2ee06a);
  pickupPin.visible = false;
  dropPin.visible = false;
  scene.add(pickupPin);
  scene.add(dropPin);

  const pax = rider();
  pax.visible = false;
  scene.add(pax);

  const say = (t) => { if (state.onMessage) state.onMessage(t); };

  const nearRoad = (baseX, baseZ, minR, maxR) => {
    // نقطة على حافة طريق قريب
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = minR + Math.random() * (maxR - minR);
      const x = baseX + Math.cos(a) * r;
      const z = baseZ + Math.sin(a) * r;
      let bestAx = LAYOUT.aveX[0], bd = 1e9;
      for (const ax of LAYOUT.aveX) {
        const d = Math.abs(x - ax);
        if (d < bd) { bd = d; bestAx = ax; }
      }
      if (bd < 40) return new THREE.Vector3(bestAx + (Math.random() < 0.5 ? -1 : 1) * 7.5, 0, z);
      let bestSz = LAYOUT.stZ[0]; bd = 1e9;
      for (const sz of LAYOUT.stZ) {
        const d = Math.abs(z - sz);
        if (d < bd) { bd = d; bestSz = sz; }
      }
      if (bd < 30) return new THREE.Vector3(x, 0, bestSz + (Math.random() < 0.5 ? -1 : 1) * 5.5);
    }
    return new THREE.Vector3(baseX + 7.5, 0, baseZ + 40);
  };

  let lastBase = null;
  const startPickup = (carPos) => {
    state.phase = 'pickup';
    const p = nearRoad(carPos.x, carPos.z, 55, 130);
    state.target.copy(p);
    pickupRing.position.set(p.x, 0.07, p.z);
    pickupPin.position.set(p.x, 0, p.z);
    pax.position.set(p.x + 1.6, 0, p.z + 1.2);
    pickupRing.visible = pickupPin.visible = pax.visible = true;
    dropRing.visible = dropPin.visible = false;
    say('تاكسي إسكندرية — راكب مستني على بعد ' + arabicNum(carPos.distanceTo(p)) + ' متر');
  };

  const startDrop = (carPos) => {
    state.phase = 'drop';
    const p = nearRoad(carPos.x, carPos.z, 140, 260);
    state.target.copy(p);
    dropRing.position.set(p.x, 0.07, p.z);
    dropPin.position.set(p.x, 0, p.z);
    dropRing.visible = dropPin.visible = true;
    pickupRing.visible = pickupPin.visible = pax.visible = false;
    state.distance = carPos.distanceTo(p);
    say('الراكب ركب — ودّيه على بعد ' + arabicNum(state.distance) + ' متر');
  };

  let t = 0;
  return {
    state,
    get money() { return state.money; },
    get phase() { return state.phase; },
    set onMessage(fn) { state.onMessage = fn; },
    start(carPos) { startPickup(carPos); },
    update(dt, carPos, speedKmh = 0) {
      t += dt;
      const k = 1 + Math.sin(t * 3) * 0.06;
      if (pickupRing.visible) { pickupRing.scale.setScalar(k); pickupPin.position.y = 0.4 + Math.sin(t * 2.2) * 0.25; }
      if (dropRing.visible) { dropRing.scale.setScalar(k); dropPin.position.y = 0.4 + Math.sin(t * 2.2) * 0.25; }
      if (pax.visible) pax.position.y = Math.sin(t * 2) * 0.03;

      if (state.phase === 'pickup') {
        if (carPos.distanceTo(state.target) < 5.5 && speedKmh < 8) startDrop(carPos);
      } else if (state.phase === 'drop') {
        if (carPos.distanceTo(state.target) < 6.5 && speedKmh < 8) {
          const pay = 20 + Math.round(state.distance / 18) * 5;
          state.money += pay;
          state.trips++;
          dropRing.visible = dropPin.visible = false;
          state.phase = 'idle';
          say('وصلت — ' + arabicNum(pay) + ' ج.م في الجيب');
          lastBase = carPos.clone();
          setTimeout(() => { if (state.phase === 'idle') startPickup(lastBase || carPos); }, 3500);
        }
      }
    },
  };
}
