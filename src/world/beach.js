import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LAYOUT } from './roads.js';
import { buildTeaKiosk } from './kiosk.js';

/* كورنيش وشاطئ: شمسيات، كراسي، مراكب، أكشاك، سور بحر */

const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[(Math.random() * a.length) | 0];

const _e = new THREE.Euler();
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3(1, 1, 1);
function mat(x, y, z, ry = 0, sc = 1) {
  _e.set(0, ry, 0); _q.setFromEuler(_e);
  _v.set(x, y, z); _s.set(sc, sc, sc);
  return new THREE.Matrix4().compose(_v, _q, _s);
}

function instanced(geo, material, mats, cast = true) {
  const im = new THREE.InstancedMesh(geo, material, Math.max(1, mats.length));
  im.count = mats.length;
  mats.forEach((m, i) => im.setMatrixAt(i, m));
  im.instanceMatrix.needsUpdate = true;
  im.castShadow = cast;
  im.receiveShadow = true;
  return im;
}

function umbrellaGeo() {
  const parts = [];
  const pole = new THREE.CylinderGeometry(0.045, 0.055, 2.35, 8);
  pole.translate(0, 1.17, 0);
  parts.push(pole);
  // قبة مشدودة مش مثلث مسطح
  const dome = new THREE.SphereGeometry(1.55, 18, 8, 0, Math.PI * 2, 0, Math.PI * 0.47);
  dome.scale(1, 0.66, 1);
  dome.translate(0, 1.98, 0);
  parts.push(dome);
  // ضلوع من القمة للحافة
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rib = new THREE.CylinderGeometry(0.02, 0.02, 1.52, 4);
    rib.rotateZ(Math.PI / 2 - 0.30);
    rib.translate(0.74, 0, 0);
    rib.rotateY(a);
    rib.translate(0, 2.02, 0);
    parts.push(rib);
  }
  // حافة متدلية + رأس
  const skirt = new THREE.CylinderGeometry(1.55, 1.63, 0.13, 18, 1, true);
  skirt.translate(0, 1.94, 0);
  parts.push(skirt);
  const tip = new THREE.SphereGeometry(0.085, 8, 6);
  tip.translate(0, 2.66, 0);
  parts.push(tip);
  return mergeGeometries(parts, false);
}

function sunbedGeo() {
  const parts = [];
  const base = new THREE.BoxGeometry(0.66, 0.09, 1.9);
  base.translate(0, 0.36, 0);
  parts.push(base);
  for (const [dx, dz] of [[-0.26, -0.78], [0.26, -0.78], [-0.26, 0.78], [0.26, 0.78]]) {
    const leg = new THREE.BoxGeometry(0.06, 0.32, 0.06);
    leg.translate(dx, 0.16, dz);
    parts.push(leg);
  }
  const back = new THREE.BoxGeometry(0.66, 0.09, 0.62);
  back.rotateX(-0.7);
  back.translate(0, 0.56, -0.86);
  parts.push(back);
  return mergeGeometries(parts, false);
}

function boatGeo() {
  const parts = [];
  const hull = new THREE.BoxGeometry(1.9, 0.72, 5.2);
  hull.translate(0, 0.36, 0);
  parts.push(hull);
  const bow = new THREE.ConeGeometry(0.95, 1.6, 4);
  bow.rotateX(Math.PI / 2);
  bow.rotateZ(Math.PI / 4);
  bow.translate(0, 0.4, 3.3);
  parts.push(bow);
  const cabin = new THREE.BoxGeometry(1.3, 0.85, 1.7);
  cabin.translate(0, 1.1, -0.5);
  parts.push(cabin);
  const mast = new THREE.CylinderGeometry(0.05, 0.05, 3.2, 5);
  mast.translate(0, 2.4, 1.4);
  parts.push(mast);
  return mergeGeometries(parts, false);
}

function shackGeo() {
  // كشك شط: حيطة بلون + سقف جمالون قش + دكة خشب + شباك وباب
  const walls = [];
  const w = new THREE.BoxGeometry(3.2, 2.25, 2.6);
  w.translate(0, 1.125, 0);
  walls.push(w);
  for (const [px, pz] of [[-1.55, -1.25], [1.55, -1.25], [-1.55, 1.25], [1.55, 1.25]]) {
    const post = new THREE.BoxGeometry(0.14, 2.35, 0.14);
    post.translate(px, 1.17, pz);
    walls.push(post);
  }
  const det = [];
  // دكة خشب
  const deck = new THREE.BoxGeometry(4.1, 0.14, 3.6);
  deck.translate(0, 0.07, 0.25);
  det.push(deck);
  // سقف جمالون
  for (const side of [-1, 1]) {
    const slope = new THREE.BoxGeometry(4.0, 0.12, 1.75);
    slope.rotateX(side * 0.42);
    slope.translate(0, 2.52, side * 0.78);
    det.push(slope);
  }
  const ridge = new THREE.BoxGeometry(4.05, 0.10, 0.16);
  ridge.translate(0, 2.86, 0);
  det.push(ridge);
  // مظلة قدام
  const aw = new THREE.BoxGeometry(3.6, 0.09, 1.3);
  aw.rotateX(0.18);
  aw.translate(0, 2.22, 2.0);
  det.push(aw);
  for (const px of [-1.5, 1.5]) {
    const leg = new THREE.BoxGeometry(0.09, 2.1, 0.09);
    leg.translate(px, 1.05, 2.5);
    det.push(leg);
  }
  // باب وشباك
  const door = new THREE.BoxGeometry(0.95, 1.95, 0.08);
  door.translate(0.7, 0.98, 1.32);
  det.push(door);
  const win = new THREE.BoxGeometry(1.0, 0.8, 0.08);
  win.translate(-0.85, 1.45, 1.32);
  det.push(win);
  return { walls: mergeGeometries(walls, false), details: mergeGeometries(det, false) };
}

export function buildBeach(scene) {
  const L = LAYOUT;
  const group = new THREE.Group();
  group.name = 'beach';

  const seaEdgeZ = L.cornicheZ - L.cornicheW / 2 - 12; // حرف الرصيف
  const sandStart = seaEdgeZ - 6;
  const sandEnd = sandStart - 46;
  const waterline = sandEnd - 4;

  // سور البحر: حجر أبيض على حرف الرصيف
  const wallParts = [];
  const wallLen = 2400;
  const wallTop = new THREE.BoxGeometry(wallLen, 0.42, 0.55);
  wallTop.translate(0, 0.62, 0);
  wallParts.push(wallTop);
  const wallBody = new THREE.BoxGeometry(wallLen, 0.9, 0.4);
  wallBody.translate(0, 0.15, 0);
  wallParts.push(wallBody);
  for (let x = -1200; x < 1200; x += 6) {
    const pil = new THREE.BoxGeometry(0.5, 1.15, 0.7);
    pil.translate(x, 0.5, 0);
    wallParts.push(pil);
  }
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xd9d2c2, roughness: 0.92 });
  const wall = new THREE.Mesh(mergeGeometries(wallParts, false), wallMat);
  wall.position.set(0, L.curbH, seaEdgeZ);
  wall.castShadow = true;
  wall.receiveShadow = true;
  group.add(wall);

  // رمل مبلول عند الماية (لون أغمق) + الرمل الجاف
  const wetGeo = new THREE.PlaneGeometry(2400, 10);
  wetGeo.rotateX(-Math.PI / 2);
  const wet = new THREE.Mesh(wetGeo, new THREE.MeshStandardMaterial({ color: 0xbfae8c, roughness: 0.85 }));
  wet.position.set(0, 0.015, waterline + 5);
  wet.receiveShadow = true;
  group.add(wet);

  // شمسيات
  const umbMats = [];
  const umbCols = [0xe8dcc0, 0x2f7f96, 0xd9534f, 0xe0a83c, 0xf2efe6, 0x3f7f4f];
  const umbCol = [];
  for (let x = -560; x < 560; x += rnd(9, 15)) {
    const n = 1 + ((Math.random() * 2) | 0);
    for (let i = 0; i < n; i++) {
      umbMats.push(mat(x + rnd(-3, 3), 0.05, sandStart - rnd(4, 34), rnd(0, 6.28), rnd(0.9, 1.1)));
      umbCol.push(new THREE.Color(pick(umbCols)));
    }
  }
  const umbMat = new THREE.MeshStandardMaterial({ roughness: 0.85, side: THREE.DoubleSide });
  const umb = instanced(umbrellaGeo(), umbMat, umbMats);
  umbMats.forEach((m, i) => umb.setColorAt(i, umbCol[i]));
  if (umb.instanceColor) umb.instanceColor.needsUpdate = true;
  group.add(umb);

  // كراسي شمس
  const bedMats = [];
  for (let i = 0; i < umbMats.length; i++) {
    const p = new THREE.Vector3().setFromMatrixPosition(umbMats[i]);
    bedMats.push(mat(p.x + rnd(-1.6, 1.6), 0.05, p.z - rnd(1.4, 2.6), rnd(-0.5, 0.5)));
    if (Math.random() < 0.7) bedMats.push(mat(p.x + rnd(-1.6, 1.6), 0.05, p.z - rnd(1.4, 2.6), rnd(-0.5, 0.5)));
  }
  const bedMat = new THREE.MeshStandardMaterial({ color: 0xf0eadd, roughness: 0.9 });
  group.add(instanced(sunbedGeo(), bedMat, bedMats));

  // أكشاك على الشاطئ
  const shackMats = [];
  for (let x = -420; x < 420; x += rnd(70, 120)) {
    shackMats.push(mat(x, 0.05, sandStart - rnd(10, 18), rnd(-0.3, 0.3)));
  }
  const shackMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88 });
  const shackGeoParts = shackGeo();
  const shacks = instanced(shackGeoParts.walls, shackMat, shackMats);
  const shackCols = [0xe8dcc0, 0x2f7f96, 0xd9534f, 0xe0a83c, 0x3f7f4f, 0xf2efe6];
  shackMats.forEach((m, i) => shacks.setColorAt(i, new THREE.Color(pick(shackCols))));
  if (shacks.instanceColor) shacks.instanceColor.needsUpdate = true;
  group.add(shacks);
  const shackDetMat = new THREE.MeshStandardMaterial({ color: 0xb08d5a, roughness: 0.95 });
  group.add(instanced(shackGeoParts.details, shackDetMat, shackMats));

  // مراكب على الماية
  const boatMats = [];
  const boatCols = [];
  for (let i = 0; i < 9; i++) {
    boatMats.push(mat(rnd(-460, 460), 0.0, waterline - rnd(14, 70), rnd(0, 6.28), rnd(0.85, 1.25)));
    boatCols.push(new THREE.Color(pick([0xf2efe6, 0x2f6b8f, 0xd9534f, 0xe8dcc0, 0x3f7f6f])));
  }
  const boatMat = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.05 });
  const boats = instanced(boatGeo(), boatMat, boatMats);
  boatMats.forEach((m, i) => boats.setColorAt(i, boatCols[i]));
  if (boats.instanceColor) boats.instanceColor.needsUpdate = true;
  group.add(boats);

  // ---- رصيف الكورنيش: بلاط بيج واسع من غير إنترلوك، والكشك عليه
  const promZ1 = L.cornicheZ - L.cornicheW / 2;      // حد الأسفلت
  const promZ0 = seaEdgeZ;                            // حد سور البحر
  const promW = promZ1 - promZ0;
  const promC = (promZ0 + promZ1) / 2;
  const paving = (() => {
    const S = 256;
    const c = document.createElement('canvas'); c.width = S; c.height = S;
    const x = c.getContext('2d');
    x.fillStyle = '#a99a80'; x.fillRect(0, 0, S, S);   // لون الفواصل
    // بلاطات ١×١ م بفواصل واضحة وتفاوت لون من بلاطة للتانية
    const N = 4, u = S / N;
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const t = ((i * 7 + j * 11) % 5) / 5;
        const g2 = 190 + t * 26;
        x.fillStyle = `rgb(${g2 | 0},${(g2 - 16) | 0},${(g2 - 46) | 0})`;
        x.fillRect(i * u + 2, j * u + 2, u - 4, u - 4);
        x.fillStyle = 'rgba(255,255,255,0.10)';
        x.fillRect(i * u + 2, j * u + 2, u - 4, 2);
        x.fillStyle = 'rgba(0,0,0,0.13)';
        x.fillRect(i * u + 2, (j + 1) * u - 4, u - 4, 2);
      }
    }
    for (let k = 0; k < 2600; k++) {
      x.fillStyle = `rgba(${120 + Math.random() * 90 | 0},${110 + Math.random() * 80 | 0},${90 + Math.random() * 70 | 0},0.10)`;
      x.fillRect(Math.random() * S, Math.random() * S, 2, 2);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 16;
    return t;
  })();
  const promGeo = new THREE.PlaneGeometry(2400, promW);
  promGeo.rotateX(-Math.PI / 2);
  const uv = promGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (2400 / 4), uv.getY(i) * (promW / 4));
  const prom = new THREE.Mesh(promGeo, new THREE.MeshStandardMaterial({ map: paving, roughness: 0.94 }));
  prom.position.set(0, L.curbH + 0.01, promC);
  prom.receiveShadow = true;
  group.add(prom);
  // فواصل تمدد هندسية كل ٤ م: بتفضل باينة حتى في الزوايا المايلة (البلاط في الـmipmap بيسيح)
  {
    const joints = [];
    for (let x = -1200; x < 1200; x += 2) {
      joints.push(new THREE.BoxGeometry(0.055, 0.012, promW - 0.3).translate(x, 0, 0));
    }
    for (let z = -promW / 2 + 2; z < promW / 2; z += 2) {
      joints.push(new THREE.BoxGeometry(2400, 0.012, 0.055).translate(0, 0, z));
    }
    const jg = mergeGeometries(joints, false);
    const jm = new THREE.Mesh(jg, new THREE.MeshStandardMaterial({ color: 0x9e9077, roughness: 0.98 }));
    jm.position.set(0, L.curbH + 0.016, promC);
    jm.receiveShadow = true;
    group.add(jm);
  }

  // كرانيش الرصيف على الحدين
  const curbGeo = new THREE.BoxGeometry(2400, L.curbH + 0.02, 0.32);
  const curbMat2 = new THREE.MeshStandardMaterial({ color: 0xd8cfbe, roughness: 0.9 });
  for (const cz2 of [promZ1 - 0.16, promZ0 + 0.16]) {
    const cb = new THREE.Mesh(curbGeo, curbMat2);
    cb.position.set(0, (L.curbH + 0.02) / 2, cz2);
    cb.receiveShadow = true;
    group.add(cb);
  }
  // أكشاك الشاي على الرصيف، واجهتها على الأسفلت
  for (const kx of [-18, 42, -78, 102]) {
    const k = buildTeaKiosk();
    k.position.set(kx, L.curbH + 0.02, promC + 1.2);
    group.add(k);
  }

  // ---- حياة على الرصيف: كراسي وأحواض نخل وسلات
  const benchMat = new THREE.MeshStandardMaterial({ color: 0x8a6a48, roughness: 0.92 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x3a3f45, roughness: 0.7, metalness: 0.2 });
  const planterMat = new THREE.MeshStandardMaterial({ color: 0xcfc7b8, roughness: 0.95 });
  const shrubMat = new THREE.MeshStandardMaterial({ color: 0x3f6b32, roughness: 0.95 });
  const binMat = new THREE.MeshStandardMaterial({ color: 0x37504a, roughness: 0.85 });

  const bench = (bx, bz) => {
    const b = new THREE.Group();
    b.position.set(bx, L.curbH + 0.02, bz);
    b.rotation.y = Math.PI;               // ظهرها للطريق ووشها للبحر
    for (let i = 0; i < 3; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.06, 0.13), benchMat);
      slat.position.set(0, 0.45, -0.18 + i * 0.18);
      slat.castShadow = true; slat.receiveShadow = true; b.add(slat);
    }
    for (let i = 0; i < 2; i++) {
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.12, 0.06), benchMat);
      back.position.set(0, 0.66 + i * 0.17, -0.28);
      back.castShadow = true; b.add(back);
    }
    for (const sx of [-0.72, 0.72]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.52), ironMat);
      leg.position.set(sx, 0.225, -0.02);
      leg.castShadow = true; b.add(leg);
    }
    group.add(b);
  };
  // شجيرة من أوراق حقيقية (مش كور)
  const shrubMatA = new THREE.MeshStandardMaterial({ color: 0x3f6b32, roughness: 0.95, side: THREE.DoubleSide });
  const shrubMatB = new THREE.MeshStandardMaterial({ color: 0x54803c, roughness: 0.95, side: THREE.DoubleSide });
  const bushGeo = (() => {
    const a = [], b = [];
    for (let i = 0; i < 30; i++) {
      const leaf = new THREE.PlaneGeometry(0.14, 0.66, 1, 3);
      const pos = leaf.attributes.position;
      for (let k = 0; k < pos.count; k++) {
        const t = (pos.getY(k) + 0.33) / 0.66;
        pos.setZ(k, -t * t * 0.20);
        pos.setX(k, pos.getX(k) * (1 - t * 0.8));
      }
      leaf.computeVertexNormals();
      leaf.translate(0, 0.33, 0);
      leaf.rotateX(-0.5 - Math.random() * 0.55);
      leaf.rotateY(Math.random() * Math.PI * 2);
      leaf.translate((Math.random() - 0.5) * 0.22, 0.42 + Math.random() * 0.26, (Math.random() - 0.5) * 0.22);
      (i % 2 ? b : a).push(leaf);
    }
    return { a: mergeGeometries(a, false), b: mergeGeometries(b, false) };
  })();
  const planter = (px2, pz2) => {
    const pl = new THREE.Group();
    pl.position.set(px2, L.curbH + 0.02, pz2);
    const pot = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.55, 1.5), planterMat);
    pot.position.y = 0.275;
    pot.castShadow = true; pot.receiveShadow = true; pl.add(pot);
    const soil = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 1.3), new THREE.MeshStandardMaterial({ color: 0x4a3a28, roughness: 1 }));
    soil.position.y = 0.56; pl.add(soil);
    const bA = new THREE.Mesh(bushGeo.a, shrubMatA);
    bA.castShadow = true; bA.receiveShadow = true; pl.add(bA);
    const bB = new THREE.Mesh(bushGeo.b, shrubMatB);
    bB.rotation.y = 1.9; bB.castShadow = true; pl.add(bB);
    group.add(pl);
  };
  const bin = (bx, bz) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.46, 10), binMat);
    b.position.set(bx, L.curbH + 0.25, bz);
    b.castShadow = true; b.receiveShadow = true;
    group.add(b);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.05, 10), new THREE.MeshStandardMaterial({ color: 0x2b3f3a, roughness: 0.8 }));
    lid.position.set(bx, L.curbH + 0.50, bz);
    group.add(lid);
  };
  for (let bx = -232; bx <= 232; bx += 29) {
    bench(bx, promZ1 - 2.4);
    planter(bx + 14.5, promZ1 - 2.2);
    bin(bx + 7.2, promZ1 - 1.6);
  }
  // دكة وحوض جنب كل كشك عشان المشهد يبان مسكون
  for (const kx of [-18, 42, -78, 102]) {
    bench(kx + 4.1, promZ1 - 2.4);
    planter(kx - 4.8, promZ1 - 2.2);
    bin(kx + 6.8, promZ1 - 1.6);
  }

  // ---- عربيات واقفة على حد الكورنيش
  const carGlass = new THREE.MeshStandardMaterial({ color: 0x1b262e, roughness: 0.18, metalness: 0.45 });
  const tyreMat = new THREE.MeshStandardMaterial({ color: 0x191b1d, roughness: 0.95 });
  const hubMat = new THREE.MeshStandardMaterial({ color: 0xb9bfc4, roughness: 0.4, metalness: 0.6 });
  const lampMatF = new THREE.MeshStandardMaterial({ color: 0xf6f2e2, roughness: 0.3, emissive: 0x3a3527, emissiveIntensity: 0.4 });
  const lampMatR = new THREE.MeshStandardMaterial({ color: 0xb4241c, roughness: 0.4 });
  const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 14);
  wheelGeo.rotateX(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.26, 12);
  hubGeo.rotateX(Math.PI / 2);
  const parkCols = [0xd8d5cc, 0x2f6b8f, 0xb8352c, 0x3a3f45, 0xe8e2d0, 0x4a6b4a];
  const parkedCar = (i) => {
    const g2 = new THREE.Group();
    const paint = new THREE.MeshStandardMaterial({ color: parkCols[i % parkCols.length], roughness: 0.38, metalness: 0.4 });
    const add = (geo, material, x, y, z, rz = 0) => {
      const m = new THREE.Mesh(geo, material);
      m.position.set(x, y, z);
      if (rz) m.rotation.z = rz;
      m.castShadow = true; m.receiveShadow = true;
      g2.add(m);
      return m;
    };
    // جسم + كبوت مايل + شنطة مايلة
    add(new THREE.BoxGeometry(4.30, 0.50, 1.80), paint, 0, 0.63, 0);
    add(new THREE.BoxGeometry(1.40, 0.24, 1.74), paint, 1.40, 0.90, 0, -0.11);
    add(new THREE.BoxGeometry(1.10, 0.28, 1.74), paint, -1.62, 0.92, 0, 0.09);
    // كابينة وسقف
    add(new THREE.BoxGeometry(2.00, 0.42, 1.66), paint, -0.10, 1.16, 0);
    add(new THREE.BoxGeometry(1.72, 0.07, 1.58), paint, -0.12, 1.39, 0);
    // إزاز أمامي وخلفي مايلين + جنب
    add(new THREE.BoxGeometry(0.07, 0.54, 1.56), carGlass, 0.92, 1.18, 0, 0.58);
    add(new THREE.BoxGeometry(0.07, 0.48, 1.54), carGlass, -1.12, 1.17, 0, -0.52);
    add(new THREE.BoxGeometry(1.72, 0.32, 0.045), carGlass, -0.12, 1.18, 0.84);
    add(new THREE.BoxGeometry(1.72, 0.32, 0.045), carGlass, -0.12, 1.18, -0.84);
    // صدامين + فوانيس
    add(new THREE.BoxGeometry(0.16, 0.26, 1.82), new THREE.MeshStandardMaterial({ color: 0x9aa0a5, roughness: 0.5, metalness: 0.4 }), 2.16, 0.55, 0);
    add(new THREE.BoxGeometry(0.16, 0.26, 1.82), new THREE.MeshStandardMaterial({ color: 0x9aa0a5, roughness: 0.5, metalness: 0.4 }), -2.16, 0.55, 0);
    add(new THREE.BoxGeometry(0.10, 0.17, 0.44), lampMatF, 2.16, 0.80, 0.58);
    add(new THREE.BoxGeometry(0.10, 0.17, 0.44), lampMatF, 2.16, 0.80, -0.58);
    add(new THREE.BoxGeometry(0.09, 0.16, 0.42), lampMatR, -2.16, 0.82, 0.56);
    add(new THREE.BoxGeometry(0.09, 0.16, 0.42), lampMatR, -2.16, 0.82, -0.56);
    // خطوط أبواب + مرايات
    add(new THREE.BoxGeometry(0.03, 0.40, 0.03), new THREE.MeshStandardMaterial({ color: 0x2b2f33, roughness: 0.7 }), 0.40, 0.90, 0.90);
    add(new THREE.BoxGeometry(0.03, 0.40, 0.03), new THREE.MeshStandardMaterial({ color: 0x2b2f33, roughness: 0.7 }), -0.85, 0.90, 0.90);
    for (const mz of [0.95, -0.95]) add(new THREE.BoxGeometry(0.20, 0.10, 0.10), paint, 0.80, 1.24, mz);
    // عجل جوّه جسم العربية وملامس للأرض
    for (const [wx, wz] of [[1.34, 0.86], [-1.34, 0.86], [1.34, -0.86], [-1.34, -0.86]]) {
      add(wheelGeo, tyreMat, wx, 0.34, wz);
      add(hubGeo, hubMat, wx, 0.34, wz);
    }
    return g2;
  };
  for (let i = 0, px2 = -210; px2 <= 210; px2 += 44, i++) {
    const car2 = parkedCar(i);
    car2.position.set(px2, 0, promZ1 + 4.4);
    group.add(car2);
  }

  scene.add(group);
  return { group, waterline, sandStart, sandEnd };
}
