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
  const parts = [];
  const box = new THREE.BoxGeometry(3.2, 2.3, 2.6);
  box.translate(0, 1.15, 0);
  parts.push(box);
  const roof = new THREE.BoxGeometry(3.7, 0.14, 3.1);
  roof.translate(0, 2.4, 0);
  parts.push(roof);
  const awning = new THREE.BoxGeometry(3.4, 0.08, 1.5);
  awning.rotateX(0.22);
  awning.translate(0, 2.1, 1.9);
  parts.push(awning);
  return mergeGeometries(parts, false);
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
  const shackMat = new THREE.MeshStandardMaterial({ color: 0xe6ddc8, roughness: 0.9 });
  const shacks = instanced(shackGeo(), shackMat, shackMats);
  const shackCols = [0x2f7f96, 0xd9534f, 0xe0a83c, 0x3f7f4f];
  shackMats.forEach((m, i) => shacks.setColorAt(i, new THREE.Color(pick(shackCols))));
  if (shacks.instanceColor) shacks.instanceColor.needsUpdate = true;
  group.add(shacks);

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
    t.anisotropy = 8;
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

  scene.add(group);
  return { group, waterline, sandStart, sandEnd };
}
