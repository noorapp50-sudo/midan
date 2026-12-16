import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LAYOUT, roadW } from './roads.js';
import { buildCarModel } from '../vehicles/carmodel.js';
import { BUILD } from '../build-info.js';

const COLORS = [
  0xdedede, 0x2b2f36, 0x8a1f1f, 0x1f3f6b, 0xb0b4b8, 0x6b6f74, 0xc9a227,
  0x25503f, 0x7a4a2a, 0x3d3d3d, 0x9aa3a8, 0xd8c9a8,
];

function classify(name) {
  const n = name.toLowerCase();
  if (/cuzov|basecolor/.test(n)) return 'body';
  if (/steclo|glass/.test(n)) return 'glass';
  return 'trim';
}

// نسخة خفيفة جدًا (حوالي ٦٠ مثلث) بتتحط للعربيات البعيدة بدل الموديل الكامل
function makeLowCarGeometry() {
  const parts = [];
  const body = new THREE.BoxGeometry(1.78, 0.72, 4.15);
  body.translate(0, 0.72, 0);
  parts.push(body);
  const cabin = new THREE.BoxGeometry(1.58, 0.6, 1.95);
  cabin.translate(0, 1.34, -0.15);
  parts.push(cabin);
  const wheel = new THREE.CylinderGeometry(0.33, 0.33, 0.22, 6);
  wheel.rotateZ(Math.PI / 2);
  for (const [wx, wz] of [[-0.86, 1.32], [0.86, 1.32], [-0.86, -1.32], [0.86, -1.32]]) {
    const w = wheel.clone();
    w.translate(wx, 0.33, wz);
    parts.push(w);
  }
  const g = mergeGeometries(parts, false);
  g.computeVertexNormals();
  return g;
}

const TYPES = [
  { kind: 'sedan', len: 4.55 },
  { kind: 'hatch', len: 3.95 },
  { kind: 'pickup', len: 5.05 },
  { kind: 'van', len: 5.25 },
];

const TINTS = [
  [1.00, 1.00, 1.00], [0.62, 0.64, 0.68], [1.16, 1.06, 0.92],
  [0.80, 0.86, 1.00], [1.06, 0.94, 0.94], [0.92, 1.00, 0.92],
];
// لون كل عربية من بالِت المدينة (البودي مادته بيضا، فاللون بيتضرب فيها)
const PALETTE = COLORS.map((c) => new THREE.Color(c));
const tintOf = (i) => PALETTE[i % PALETTE.length].clone();

function stripGeo(g0) {
  let g = g0.index ? g0.toNonIndexed() : g0;
  for (const a of Object.keys(g.attributes)) {
    if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a);
  }
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) {
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  }
  return g;
}

function normalise(model, len) {
  model.updateMatrixWorld(true);
  let box = new THREE.Box3().setFromObject(model);
  let size = box.getSize(new THREE.Vector3());
  if (size.x > size.z) {
    model.rotation.y = Math.PI / 2;
    model.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(model);
    box.getSize(size);
  }
  model.scale.multiplyScalar(len / size.z);
  model.rotation.y += Math.PI;
  model.updateMatrixWorld(true);
  box = new THREE.Box3().setFromObject(model);
  const c = box.getCenter(new THREE.Vector3());
  model.position.x -= c.x;
  model.position.z -= c.z;
  model.position.y -= box.min.y;
  model.updateMatrixWorld(true);
  return model;
}

// ظل تلامس ناعم: بقعة رمادية بتختفي عند الحواف
let BLOB_MAT = null;
function blobMaterial() {
  if (BLOB_MAT) return BLOB_MAT;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 6, 64, 64, 62);
  grd.addColorStop(0, 'rgba(0,0,0,0.55)');
  grd.addColorStop(0.55, 'rgba(0,0,0,0.30)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  BLOB_MAT = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.85 });
  return BLOB_MAT;
}

export async function buildTraffic(scene, count = 12, _url = null, origin = { x: 0, z: -160 }) {
  count = Math.max(0, Math.min(count | 0, 24)); // hard ceiling: never more than 24 cars in the street
  // ---- parked cars ----
  const parked = [];
  for (const ax of LAYOUT.aveX) {
    for (let z = -250; z < 250; z += 9 + Math.random() * 8) {
      if (Math.random() < 0.82) continue;
      if (Math.abs(ax - origin.x) > 200 && Math.random() < 0.6) continue;
      if (LAYOUT.stZ.some((sz) => Math.abs(z - sz) < roadW(sz) / 2 + 9)) continue;
      const side = Math.random() < 0.5 ? 1 : -1;
      parked.push({ x: ax + side * (LAYOUT.aveW / 2 - 1.30), z, ry: side > 0 ? Math.PI : 0 });
    }
  }
  for (const sz of LAYOUT.stZ) {
    for (let x = -250; x < 250; x += 9 + Math.random() * 8) {
      if (Math.random() < 0.82) continue;
      if (Math.abs(sz - origin.z) > 200 && Math.random() < 0.6) continue;
      if (LAYOUT.aveX.some((ax) => Math.abs(x - ax) < LAYOUT.aveW / 2 + 9)) continue;
      const side = Math.random() < 0.5 ? 1 : -1;
      parked.push({ x, z: sz + side * (roadW(sz) / 2 - 1.30), ry: side > 0 ? -Math.PI / 2 : Math.PI / 2 });
    }
  }

  const total = count + parked.length;
  const group = new THREE.Group();
  group.name = 'traffic';
  const typeMeshes = TYPES.map(() => []);
  const typeLod = [];

  for (let t = 0; t < TYPES.length; t++) {
    const T = TYPES[t];
    const model = normalise(buildCarModel({ kind: T.kind }), T.len);

    // الجنوط كانت مدفونة جوّه الكاوتش (قرص رفيع جوه حد الكاوتش) فالعجل كان بيبان أسطوانة سودة.
    // بنطلّع الجنط على الوش الخارجي وبنحط عليه ٥ فتحات غامقة.
    {
      model.updateMatrixWorld(true);
      const tyres = [], rims = [];
      model.traverse((o) => {
        if (!o.isMesh) return;
        if (/^(tyre|tire)/i.test(o.name || '')) tyres.push(o);
        else if (/^rim/i.test(o.name || '')) rims.push(o);
      });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: 0.9, metalness: 0.1 });
      for (const r of rims) {
        const rb = new THREE.Box3().setFromObject(r);
        const rc = rb.getCenter(new THREE.Vector3()), rs = rb.getSize(new THREE.Vector3());
        let best = null, bd = 1e9;
        for (const t of tyres) {
          const tb = new THREE.Box3().setFromObject(t);
          const tc = tb.getCenter(new THREE.Vector3()), ts = tb.getSize(new THREE.Vector3());
          const d = Math.hypot(tc.x - rc.x, tc.z - rc.z);
          if (d < bd) { bd = d; best = { tc, ts }; }
        }
        if (!best || bd > 0.6) continue;
        const sign = rc.x >= 0 ? 1 : -1;
        const want = best.tc.x + sign * (best.ts.x / 2 + rs.x / 2 + 0.006);
        r.position.x += want - rc.x;
        r.updateMatrixWorld(true);
        // خمس فتحات على وش الجنط
        const faceX = want + sign * (rs.x / 2 + 0.004);
        const radius = rs.y * 0.26;
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2;
          const hole = new THREE.Mesh(new THREE.CylinderGeometry(rs.y * 0.075, rs.y * 0.075, 0.012, 8), darkMat);
          hole.rotation.z = Math.PI / 2;
          hole.position.set(faceX, rc.y + Math.sin(a) * radius, rc.z + Math.cos(a) * radius);
          model.add(hole);
        }
      }
    }

    const byMat = new Map();
    model.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.material) return;
      const key = o.material.uuid;
      if (!byMat.has(key)) byMat.set(key, { mat: o.material, geos: [] });
      const g = stripGeo(o.geometry.clone());
      g.applyMatrix4(o.matrixWorld);
      byMat.get(key).geos.push(g);
    });
    // ظل ناعم مرسوم تحت كل عربية بدل الظل الحقيقي (كان بيطلع حاد ومقطوع عند حدود خريطة الظل)
    {
      const q = new THREE.PlaneGeometry(2.9, 5.1);
      q.rotateX(-Math.PI / 2);
      q.translate(0, 0.035, 0);
      byMat.set('blob', { mat: blobMaterial(), geos: [q], blob: true });
    }
    for (const [, entry] of byMat) {
      if (!entry.geos.length) continue;
      const geo = mergeGeometries(entry.geos, false);
      if (!geo) continue;
      const mat = entry.mat.clone();
      mat.side = THREE.FrontSide;
      if (mat.metalness > 0.2) { mat.metalness = 0.12; mat.roughness = 0.45; }
      // الجنوط تفضل لامعة ومعدنية حتى وهي في الضل
      if (/^rim/i.test(mat.name || '')) {
        mat.color = new THREE.Color(0xe6e9ec);
        mat.roughness = 0.34;
        mat.metalness = 0.28;
        mat.emissive = new THREE.Color(0x14161a);
      }
      const im = new THREE.InstancedMesh(geo, mat, total);
      // التفاصيل الصغيرة (فوانيس، لوحات، كروم) مترميش ظل: بتضيف باس ظل كامل بلا فايدة
      im.castShadow = !entry.blob && !/^(plate|lamp|amber|red|chrome|dark)$/.test(mat.name || '');
      im.frustumCulled = false;
      if (entry.blob) { im.renderOrder = 2; im.name = 'traffic-blob-' + t; }
      im.userData.tint = /_(p|pd)$/.test(mat.name || '');
      typeMeshes[t].push(im);
      group.add(im);
    }
    // LOD بعيد: نفس الموديل مدموج في ميش واحد بألوان في الـ vertices (draw call واحد)
    try {
      const parts = [];
      const col = new THREE.Color();
      model.updateMatrixWorld(true);
      model.traverse((o) => {
        if (!o.isMesh || !o.geometry) return;
        const gg = stripGeo(o.geometry.clone());
        gg.applyMatrix4(o.matrixWorld);
        col.copy(o.material.color || new THREE.Color(0xffffff));
        const n = gg.attributes.position.count;
        const arr = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b; }
        gg.setAttribute('color', new THREE.BufferAttribute(arr, 3));
        parts.push(gg);
      });
      const merged = parts.length ? mergeGeometries(parts, false) : makeLowCarGeometry();
      const lim = new THREE.InstancedMesh(
        merged, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.05 }), total);
      lim.frustumCulled = false;
      lim.castShadow = false;
      lim.name = 'traffic-lod-' + t;
      typeLod.push(lim);
      group.add(lim);
    } catch (e) {
      console.warn('traffic lod', T.kind, e);
    }
  }

  // ---- place parked cars ----
  const parkedMats = [];
  {
    const pm = new THREE.Matrix4();
    const pq = new THREE.Quaternion();
    const pe = new THREE.Euler();
    const pv = new THREE.Vector3();
    const ps = new THREE.Vector3(1, 1, 1);
    parked.forEach((p) => {
      pe.set(0, p.ry, 0);
      pq.setFromEuler(pe);
      pv.set(p.x, 0, p.z);
      pm.compose(pv, pq, ps);
      parkedMats.push(pm.clone());
    });
    for (let t = 0; t < TYPES.length; t++) {
      let k = 0;
      for (let i = 0; i < total; i++) {
        if (i < count || i % TYPES.length !== t) continue;
        for (const im of typeMeshes[t]) {
          im.setMatrixAt(k, parkedMats[i - count]);
          if (im.userData.tint) im.setColorAt(k, tintOf(i));
        }
        k++;
      }
      for (const im of typeMeshes[t]) {
        im.count = k;
        im.instanceMatrix.needsUpdate = true;
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
      }
      const lim = typeLod[t];
      if (lim) {
        let j = 0;
        for (let i = 0; i < total; i++) {
          if (i < count || i % TYPES.length !== t) continue;
          lim.setMatrixAt(j, parkedMats[i - count]);
          lim.setColorAt(j, tintOf(i));
          j++;
        }
        lim.count = j;
        lim.instanceMatrix.needsUpdate = true;
        lim.instanceColor.needsUpdate = true;
      }
    }
  }

  scene.add(group);

  // ---------------- traffic state ----------------
  const L = LAYOUT;
  const cars = [];
  const spanZ = [-330, 120];
  const spanX = [-330, 330];

  for (let i = 0; i < count; i++) {
    const onAvenue = Math.random() < 0.62;
    let x, z, dir, axis;
    if (onAvenue) {
      const ax = Math.random() < 0.45 ? L.aveX.reduce((best, v) => Math.abs(v - origin.x) < Math.abs(best - origin.x) ? v : best, L.aveX[0]) : L.aveX[(Math.random() * L.aveX.length) | 0];
      dir = Math.random() < 0.5 ? 1 : -1;
      const lane = Math.random() < 0.5 ? 2.9 : 6.2;
      x = ax + (dir > 0 ? -lane : lane);
      z = Math.random() < 0.7 ? origin.z + (Math.random() - 0.5) * 240 : spanZ[0] + Math.random() * (spanZ[1] - spanZ[0]);
      axis = 'z';
    } else {
      const sz = Math.random() < 0.45 ? L.stZ.reduce((best, v) => Math.abs(v - origin.z) < Math.abs(best - origin.z) ? v : best, L.stZ[0]) : L.stZ[(Math.random() * L.stZ.length) | 0];
      dir = Math.random() < 0.5 ? 1 : -1;
      const lane = Math.random() < 0.5 ? 2.4 : 4.8;
      z = sz + (dir > 0 ? lane : -lane);
      x = Math.random() < 0.7 ? origin.x + (Math.random() - 0.5) * 240 : spanX[0] + Math.random() * (spanX[1] - spanX[0]);
      axis = 'x';
    }
    if (Math.hypot(x - origin.x, z - origin.z) < 28) {
      x += 40 * (Math.random() < 0.5 ? 1 : -1);
    }
    cars.push({
      x, z, dir, axis,
      speed: 7 + Math.random() * 6,
      baseSpeed: 7 + Math.random() * 6,
      type: i % TYPES.length,
    });
  }

  {
    const nearAve = L.aveX.reduce((best, v) => (Math.abs(v - origin.x) < Math.abs(best - origin.x) ? v : best), L.aveX[0]);
    const nNear = Math.min(7, cars.length);
    for (let i = 0; i < nNear; i++) {
      const dir = i % 2 === 0 ? -1 : 1;
      cars[i].axis = 'z';
      cars[i].dir = dir;
      cars[i].x = nearAve + (dir > 0 ? -2.9 : 2.9);
      cars[i].z = origin.z + dir * (14 + i * 11);
    }
  }

  const e = new THREE.Euler();
  const q = new THREE.Quaternion();
  const v = new THREE.Vector3();
  const s1 = new THREE.Vector3(1, 1, 1);

  const LOD_DIST = 42;
  const FAR2 = 130 * 130;
  const LOD2 = LOD_DIST * LOD_DIST;
  const carMats = cars.map(() => new THREE.Matrix4());

  function update(dt, focus, signals) {
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      let blocked = false;
      for (const other of cars) {
        if (other === car || other.axis !== car.axis || Math.sign(other.dir) !== Math.sign(car.dir)) continue;
        const sameLane = car.axis === 'z' ? Math.abs(other.x - car.x) < 1.6 : Math.abs(other.z - car.z) < 1.6;
        if (!sameLane) continue;
        const ahead = car.axis === 'z' ? (other.z - car.z) * car.dir : (other.x - car.x) * car.dir;
        if (ahead > 0 && ahead < 13) { blocked = true; break; }
      }
      if (!blocked && signals && signals.stopFor(car)) blocked = true;
      const target = blocked ? 0 : car.baseSpeed;
      car.speed += (target - car.speed) * Math.min(1, dt * 1.6);
      if (car.axis === 'z') {
        car.z += car.dir * car.speed * dt;
        if (car.z > spanZ[1]) car.z = spanZ[0];
        if (car.z < spanZ[0]) car.z = spanZ[1];
      } else {
        car.x += car.dir * car.speed * dt;
        if (car.x > spanX[1]) car.x = spanX[0];
        if (car.x < spanX[0]) car.x = spanX[1];
      }
      const yaw = car.axis === 'z'
        ? (car.dir > 0 ? 0 : Math.PI)
        : (car.dir > 0 ? Math.PI / 2 : -Math.PI / 2);
      e.set(0, yaw, 0);
      q.setFromEuler(e);
      v.set(car.x, 0, car.z);
      carMats[i].compose(v, q, s1);
    }

    const fx = focus ? focus.x : 0;
    const fz = focus ? focus.z : 0;
    const nearIdx = TYPES.map(() => []);
    const lodIdx = TYPES.map(() => []);
    // full-detail budget: only the 6 nearest moving cars get the full model,
    // every other moving car uses the LOD even when it is close.
    const FULL_BUDGET = 6;
    const nearCand = [];
    for (let i = 0; i < total; i++) {
      const isCar = i < count;
      const px = isCar ? cars[i].x : parked[i - count].x;
      const pz = isCar ? cars[i].z : parked[i - count].z;
      const dx = px - fx, dz = pz - fz;
      const d2 = dx * dx + dz * dz;
      if (d2 > FAR2) continue;
      const t = i % TYPES.length;
      if (isCar) {
        if (d2 > LOD2) lodIdx[t].push(i);
        else nearCand.push([d2, i]);
      } else {
        if (d2 > LOD2) lodIdx[t].push(i);
        else nearIdx[t].push(i);
      }
    }
    nearCand.sort((a, b) => a[0] - b[0]);
    for (let k = 0; k < nearCand.length; k++) {
      const i = nearCand[k][1];
      const t = i % TYPES.length;
      if (k < FULL_BUDGET) nearIdx[t].push(i);
      else lodIdx[t].push(i);
    }
    for (let t = 0; t < TYPES.length; t++) {
      const near = nearIdx[t];
      for (const im of typeMeshes[t]) {
        for (let k = 0; k < near.length; k++) {
          const i = near[k];
          im.setMatrixAt(k, i < count ? carMats[i] : parkedMats[i - count]);
          if (im.userData.tint) im.setColorAt(k, tintOf(i));
        }
        im.count = near.length;
        im.instanceMatrix.needsUpdate = true;
        if (im.instanceColor) im.instanceColor.needsUpdate = true;
      }
      const lim = typeLod[t];
      if (lim) {
        const far = lodIdx[t];
        for (let k = 0; k < far.length; k++) {
          const i = far[k];
          lim.setMatrixAt(k, i < count ? carMats[i] : parkedMats[i - count]);
          lim.setColorAt(k, tintOf(i));
        }
        lim.count = far.length;
        lim.instanceMatrix.needsUpdate = true;
        lim.instanceColor.needsUpdate = true;
      }
    }
  }

  update(0.016);
  return { group, cars, update, typeMeshes, typeLod, types: TYPES.length };
}
