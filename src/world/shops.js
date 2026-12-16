import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* Code-built shop interiors: real depth, shelves, goods, counter, warm light, glass.
   Everything is merged into a handful of draw calls with baked vertex colours. */

const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[(Math.random() * a.length) | 0];

const GOODS = [
  0xd23f3f, 0xe0a83c, 0x3f7f4f, 0xd8d2c4, 0x3f6fbf, 0xb04070,
  0x8a5aa8, 0xe07a3c, 0x4aa0a8, 0xc9c04a, 0xf0e6d2, 0x6a8a4a,
];

const TYPES = {
  grocery: { wall: 0xd8d0bc, floor: 0x9a9488, shelf: 0x9a7448, goods: GOODS, glass: true, rail: false },
  pharmacy: { wall: 0xe4eae4, floor: 0xb8bcb8, shelf: 0xdadad6, goods: [0xf2f2f2, 0x3f9f6f, 0x9fd6c0, 0xd8e8f0, 0x4a8a6a], glass: true, rail: false },
  juice: { wall: 0xe8d4ac, floor: 0xa89878, shelf: 0xc9a86a, goods: [0xe07a1c, 0xf0c020, 0xd23f3f, 0x8ac04a, 0xf0e0a0], glass: true, rail: false },
  clothes: { wall: 0xd8ccd6, floor: 0xa09498, shelf: 0x8a8a92, goods: [0xb04a6a, 0x4a6a9a, 0xd8d2c4, 0x6a8a6a, 0xe0c070, 0x3a3a44], glass: true, rail: true },
  cafe: { wall: 0xd8c4a8, floor: 0x8a6a4a, shelf: 0x6a4a32, goods: [0x8a5a3a, 0xc9a86a, 0x4a3a2a, 0xd8d2c4], glass: false, rail: false },
  bakery: { wall: 0xe2d2b4, floor: 0xa09078, shelf: 0xc9a06a, goods: [0xd8a860, 0xc08a4a, 0xe8c890, 0xa87840], glass: true, rail: false },
};

function pushBox(parts, w, h, d, x, y, z, color, ry = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (ry) g.rotateY(ry);
  g.translate(x, y, z);
  parts.push(g);
}

function pushCyl(parts, r, h, x, y, z, color, seg = 10) {
  const g = new THREE.CylinderGeometry(r, r, h, seg);
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  g.translate(x, y, z);
  parts.push(g);
}

/** one shop, built in local space: back wall on the building face at z=0, glass at z=D, facing +Z */
function oneShop(w, type, parts, lights, pools, glassParts, frames) {
  const T = TYPES[type] || TYPES.grocery;
  const D = 1.15;
  const W = Math.min(w, 7.0);

  // shell: back wall sits against the facade, the rest is a shallow volume on the pavement
  pushBox(parts, W, 0.06, D, 0, 0.03, D / 2, T.floor);
  pushBox(parts, W, 0.06, D, 0, 2.86, D / 2, 0xb8b2a4);
  pushBox(parts, W, 2.86, 0.06, 0, 1.43, 0.03, T.wall);
  pushBox(parts, 0.06, 2.86, D, -W / 2 + 0.03, 1.43, D / 2, T.wall);
  pushBox(parts, 0.06, 2.86, D, W / 2 - 0.03, 1.43, D / 2, T.wall);

  // darker wainscot so the box does not read as a white void
  pushBox(parts, W - 0.12, 0.9, 0.02, 0, 0.45, D - 0.02, 0x8a7f70);
  pushBox(parts, W - 0.12, 0.04, 0.02, 0, 0.9, D - 0.02, 0x5f564c);

  // metal frame around the opening
  pushBox(frames, 0.13, 2.95, 0.13, -W / 2, 1.47, D + 0.02, 0x3a3f44);
  pushBox(frames, 0.13, 2.95, 0.13, W / 2, 1.47, D + 0.02, 0x3a3f44);
  pushBox(frames, W + 0.13, 0.16, 0.16, 0, 2.95, D + 0.02, 0x3a3f44);
  pushBox(frames, W + 0.13, 0.12, 0.16, 0, 0.06, D + 0.02, 0x3a3f44);

  if (T.rail) {
    // clothes shop: rail with hanging garments
    pushBox(parts, W - 0.5, 0.05, 0.05, 0, 2.05, 0.5, 0x8a8a92);
    const n = Math.max(4, Math.floor(W / 0.45));
    for (let i = 0; i < n; i++) {
      const gx = -W / 2 + 0.45 + i * ((W - 0.9) / Math.max(1, n - 1));
      pushBox(parts, rnd(0.22, 0.4), rnd(0.7, 1.0), rnd(0.12, 0.2), gx, 1.5, 0.5, pick(T.goods), rnd(-0.1, 0.1));
    }
    pushBox(parts, Math.min(1.4, W * 0.5), 0.92, 0.42, W * 0.15, 0.46, D - 0.45, 0x8a6a4a);
  } else if (type === 'cafe') {
    for (let i = 0; i < 2; i++) {
      const tx = -W / 2 + 1.0 + i * Math.max(0.9, (W - 2.0));
      pushCyl(parts, 0.32, 0.05, tx, 0.74, 0.6, 0xd8cbb0, 12);
      pushCyl(parts, 0.05, 0.72, tx, 0.36, 0.6, 0x5a5a5a, 8);
      pushBox(parts, 0.34, 0.05, 0.34, tx - 0.5, 0.45, 0.6, 0x6a4a32);
      pushBox(parts, 0.34, 0.05, 0.34, tx + 0.5, 0.45, 0.6, 0x6a4a32);
    }
    pushBox(parts, Math.min(1.6, W * 0.55), 1.0, 0.45, W * 0.18, 0.5, 0.35, 0x6a4a32);
  } else {
    // shelves along the back wall, goods on them
    // dark back panel so the goods read
    pushBox(parts, W - 0.3, 2.2, 0.04, 0, 1.4, 0.1, 0x6a6258);
    const rows = 3;
    for (let r = 0; r < rows; r++) {
      const y = 0.75 + r * 0.62;
      pushBox(parts, W - 0.5, 0.05, 0.34, 0, y, 0.25, T.shelf);
      const n = Math.max(4, Math.floor((W - 0.6) / 0.36));
      for (let i = 0; i < n; i++) {
        if (Math.random() < 0.2) continue;
        const gx = -W / 2 + 0.35 + i * ((W - 0.7) / Math.max(1, n - 1)) + rnd(-0.03, 0.03);
        const gz = 0.22 + rnd(-0.03, 0.05);
        const gcol = pick(T.goods);
        const r = Math.random();
        if (r < 0.5) {
          // علبة: عرض وعمق وارتفاع مختلف لكل واحدة
          const gw = rnd(0.13, 0.24), gd = rnd(0.16, 0.26), gh = rnd(0.16, 0.34);
          pushBox(parts, gw, gh, gd, gx, y + 0.03 + gh / 2, gz, gcol, rnd(-0.14, 0.14));
        } else if (r < 0.8) {
          // علبة صفيح
          const gh = rnd(0.18, 0.3);
          pushCyl(parts, rnd(0.045, 0.07), gh, gx, y + 0.03 + gh / 2, gz, gcol, 8);
        } else {
          // إزازة
          const gh = rnd(0.26, 0.42);
          pushCyl(parts, rnd(0.03, 0.045), gh, gx, y + 0.03 + gh / 2, gz, gcol, 6);
        }
      }
    }
    // counter near the glass
    pushBox(parts, Math.min(1.9, W * 0.55), 0.92, 0.45, W * 0.12, 0.46, D - 0.42, 0x3f5a4a);
    pushBox(parts, Math.min(1.9, W * 0.55) + 0.1, 0.06, 0.52, W * 0.12, 0.95, D - 0.42, 0xdedad0);
    if (type === 'juice' || type === 'grocery') {
      for (let i = 0; i < 3; i++) {
        const cx = -W / 2 + 0.6 + i * 0.62;
        pushBox(parts, 0.5, 0.3, 0.34, cx, 0.16, D - 0.25, 0xa8804a);
        pushBox(parts, 0.44, 0.16, 0.28, cx, 0.38, D - 0.25, pick(T.goods));
      }
    }
  }

  if (type === 'pharmacy') {
    pushBox(parts, 0.12, 0.62, 0.03, 0, 2.1, 0.07, 0x2f9f5f);
    pushBox(parts, 0.62, 0.12, 0.03, 0, 2.1, 0.07, 0x2f9f5f);
  }

  // warm ceiling light + light spilling onto the pavement
  pushBox(lights, W * 0.5, 0.05, 0.2, 0, 2.78, 0.6, 0xfff0cc);
  pushBox(lights, 0.45, 0.14, 0.45, 0, 2.56, 0.6, 0xffe0a8);
  const pool = new THREE.PlaneGeometry(W * 0.8, 1.3);
  pool.rotateX(-Math.PI / 2);
  pool.translate(0, 0.055, D + 0.5);
  pools.push(pool);

  if (T.glass) {
    const gp = new THREE.PlaneGeometry(W - 0.28, 2.55);
    gp.translate(0, 1.4, D + 0.03);
    glassParts.push(gp);
    pushBox(frames, 0.06, 2.55, 0.06, 0, 1.4, D + 0.04, 0x8a9096);
    pushBox(frames, W - 0.28, 0.06, 0.06, 0, 2.68, D + 0.04, 0x8a9096);
    pushBox(frames, W - 0.28, 0.06, 0.06, 0, 0.14, D + 0.04, 0x8a9096);
  }
}

export function buildShops(scene, shops) {
  if (!shops.length) return null;

  // merge per 90 m cell so shop interiors can be shown only near the player
  const CELL = 190;
  const cells = new Map();
  for (const s of shops) {
    const key = Math.floor(s.x / CELL) + ':' + Math.floor(s.z / CELL);
    if (!cells.has(key)) cells.set(key, { x: 0, z: 0, n: 0, parts: [], lights: [], pools: [], glass: [], frames: [] });
    const c = cells.get(key);
    const sub = [], lsub = [], psub = [], gsub = [], fsub = [];
    oneShop(s.w, s.type, sub, lsub, psub, gsub, fsub);
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(s.x, 0, s.z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(0, s.ry, 0)),
      new THREE.Vector3(1, 1, 1),
    );
    const push = (list, dst) => {
      if (!list.length) return;
      const g = mergeGeometries(list, false);
      if (!g) return;
      g.applyMatrix4(m);
      dst.push(g);
    };
    push(sub, c.parts);
    push(lsub, c.lights);
    push(psub, c.pools);
    push(gsub, c.glass);
    push(fsub, c.frames);
    c.x += s.x; c.z += s.z; c.n++;
  }

  const group = new THREE.Group();
  group.name = 'shops';

  const matShell = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.02, side: THREE.DoubleSide });
  const matFrame = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.15 });
  const matLamp = new THREE.MeshBasicMaterial({ vertexColors: true });
  const matGlass = new THREE.MeshStandardMaterial({ color: 0x9fbccc, roughness: 0.06, metalness: 0.2, transparent: true, opacity: 0.13, side: THREE.DoubleSide });
  const matPool = new THREE.MeshBasicMaterial({ color: 0xffe6b8, transparent: true, opacity: 0.18, depthWrite: false });

  const cellList = [];
  for (const [, c] of cells) {
    const cg = new THREE.Group();
    const add = (list, mat, cast) => {
      if (!list.length) return;
      const g = mergeGeometries(list, false);
      if (!g) return;
      const mesh = new THREE.Mesh(g, mat);
      mesh.castShadow = !!cast;
      cg.add(mesh);
    };
    add(c.parts, matShell, false);
    add(c.frames, matFrame, false);
    add(c.lights, matLamp, false);
    add(c.glass, matGlass, false);
    add(c.pools, matPool, false);
    group.add(cg);
    cellList.push({ grp: cg, x: c.x / Math.max(1, c.n), z: c.z / Math.max(1, c.n) });
  }
  scene.add(group);

  // جوه المحلات يتعرض للقريب بس
  group.userData.update = (focus) => {
    if (!focus) return;
    const NEAR = 62;
    for (const c of cellList) {
      const vis = Math.hypot(c.x - focus.x, c.z - focus.z) < NEAR;
      if (c.grp.visible !== vis) c.grp.visible = vis;
    }
  };
  return group;
}
