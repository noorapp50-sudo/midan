import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LAYOUT, roadW } from './roads.js';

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

export async function buildTraffic(scene, count = 12, url = 'assets/models/traffic.glb?v=1', origin = { x: 0, z: -160 }) {
  const gltf = await new GLTFLoader().loadAsync(url);
  const model = gltf.scene;

  // normalise: length 4.15 along +Z, wheels on ground, nose to +Z
  model.updateMatrixWorld(true);
  let box = new THREE.Box3().setFromObject(model);
  let size = box.getSize(new THREE.Vector3());
  if (size.x > size.z) {
    model.rotation.y = Math.PI / 2;
    model.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(model);
    box.getSize(size);
  }
  const scale = 4.15 / size.z;
  model.scale.multiplyScalar(scale);
  model.rotation.y += Math.PI;
  model.updateMatrixWorld(true);
  box = new THREE.Box3().setFromObject(model);
  const c = box.getCenter(new THREE.Vector3());
  model.position.x -= c.x;
  model.position.z -= c.z;
  model.position.y -= box.min.y;
  model.updateMatrixWorld(true);

  // one instanced mesh per source material (keeps textures, avoids merging pitfalls)
  const byMat = new Map();
  model.traverse((o) => {
    if (!o.isMesh || !o.geometry || !o.material) return;
    const key = o.material.uuid;
    if (!byMat.has(key)) byMat.set(key, { mat: o.material, geos: [] });
    let g = o.geometry.clone();
    if (g.index) g = g.toNonIndexed();
    g.applyMatrix4(o.matrixWorld);
    for (const attr of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'uv'].includes(attr)) g.deleteAttribute(attr);
    }
    if (!g.attributes.position) return;
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      const n = g.attributes.position.count;
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    }
    byMat.get(key).geos.push(g);
  });

  // ---- parked cars: extra instances on the very same meshes (no extra load) ----
  const parked = [];
  const parkNear = (ax, az, ry, isAve) => {
    const off = isAve ? LAYOUT.aveW / 2 + 0.5 : roadW(az) / 2 + 0.5;
    parked.push({ x: ax, z: az, ry });
  };
  for (const ax of LAYOUT.aveX) {
    for (let z = -250; z < 250; z += 9 + Math.random() * 8) {
      if (Math.random() < 0.82) continue;
      if (Math.abs(ax - origin.x) > 200 && Math.random() < 0.6) continue;
      if (LAYOUT.stZ.some((sz) => Math.abs(z - sz) < roadW(sz) / 2 + 9)) continue;
      const side = Math.random() < 0.5 ? 1 : -1;
      parked.push({ x: ax + side * (LAYOUT.aveW / 2 + 0.55), z, ry: side > 0 ? Math.PI : 0 });
    }
  }
  for (const sz of LAYOUT.stZ) {
    for (let x = -250; x < 250; x += 9 + Math.random() * 8) {
      if (Math.random() < 0.82) continue;
      if (Math.abs(sz - origin.z) > 200 && Math.random() < 0.6) continue;
      if (LAYOUT.aveX.some((ax) => Math.abs(x - ax) < LAYOUT.aveW / 2 + 9)) continue;
      const side = Math.random() < 0.5 ? 1 : -1;
      parked.push({ x, z: sz + side * (roadW(sz) / 2 + 0.55), ry: side > 0 ? -Math.PI / 2 : Math.PI / 2 });
    }
  }

  const group = new THREE.Group();
  group.name = 'traffic';
  const meshes = [];
  for (const [, entry] of byMat) {
    if (!entry.geos.length) continue;
    const geo = mergeGeometries(entry.geos, false);
    if (!geo) continue;
    const isBody = /cuzov|basecolor/i.test(entry.mat.name || '');
    const mat = entry.mat.clone();
    mat.side = THREE.FrontSide;
    if (mat.metalness > 0.2) { mat.metalness = 0.12; mat.roughness = 0.45; }
    const im = new THREE.InstancedMesh(geo, mat, count + parked.length);
    im.castShadow = true;
    im.frustumCulled = false;
    if (isBody) {
      for (let i = 0; i < count + parked.length; i++) im.setColorAt(i, new THREE.Color(COLORS[(i * 5 + 3) % COLORS.length]));
      im.instanceColor.needsUpdate = true;
    }
    meshes.push(im);
    group.add(im);
  }
  // ---- LOD: ميش خفيف للعربيات البعيدة ----
  const lowMesh = new THREE.InstancedMesh(
    makeLowCarGeometry(),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, metalness: 0.05 }),
    count + parked.length,
  );
  lowMesh.frustumCulled = false;
  lowMesh.castShadow = false;
  lowMesh.name = 'traffic-lod';
  for (let i = 0; i < count + parked.length; i++) lowMesh.setColorAt(i, new THREE.Color(COLORS[(i * 5 + 3) % COLORS.length]));
  lowMesh.instanceColor.needsUpdate = true;
  group.add(lowMesh);

  // park them once
  const parkedMats = [];
  {
    const pm = new THREE.Matrix4();
    const pq = new THREE.Quaternion();
    const pe = new THREE.Euler();
    const pv = new THREE.Vector3();
    const ps = new THREE.Vector3(1, 1, 1);
    parked.forEach((p, k) => {
      pe.set(0, p.ry, 0);
      pq.setFromEuler(pe);
      pv.set(p.x, 0, p.z);
      pm.compose(pv, pq, ps);
      parkedMats.push(pm.clone());
      for (const im of meshes) im.setMatrixAt(count + k, pm);
    });
    for (const im of meshes) im.instanceMatrix.needsUpdate = true;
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
      dir = Math.random() < 0.5 ? 1 : -1;          // +1 = towards +Z
      const lane = Math.random() < 0.5 ? 2.9 : 6.2;
      x = ax + (dir > 0 ? -lane : lane);           // right-hand traffic
      z = Math.random() < 0.7 ? origin.z + (Math.random() - 0.5) * 240 : spanZ[0] + Math.random() * (spanZ[1] - spanZ[0]);
      axis = 'z';
    } else {
      const sz = Math.random() < 0.45 ? L.stZ.reduce((best, v) => Math.abs(v - origin.z) < Math.abs(best - origin.z) ? v : best, L.stZ[0]) : L.stZ[(Math.random() * L.stZ.length) | 0];
      dir = Math.random() < 0.5 ? 1 : -1;          // +1 = towards +X
      const lane = Math.random() < 0.5 ? 2.4 : 4.8;
      z = sz + (dir > 0 ? lane : -lane);
      x = Math.random() < 0.7 ? origin.x + (Math.random() - 0.5) * 240 : spanX[0] + Math.random() * (spanX[1] - spanX[0]);
      axis = 'x';
    }
    // never spawn on top of the player
    if (Math.hypot(x - origin.x, z - origin.z) < 28) {
      x += 40 * (Math.random() < 0.5 ? 1 : -1);
    }
    cars.push({
      x, z, dir, axis,
      speed: 7 + Math.random() * 6,
      baseSpeed: 7 + Math.random() * 6,
      color: COLORS[i % COLORS.length],
    });
  }

  // عربيات مضمونة قريبة من اللاعب عشان الكادر فيه حياة من أول ٥٠ متر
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

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  const s1 = new THREE.Vector3(1, 1, 1);

  const LOD_DIST = 40;
  const FAR2 = 95 * 95;
  const LOD2 = LOD_DIST * LOD_DIST;
  const hidden = new THREE.Matrix4().makeScale(0, 0, 0);
  const carMats = cars.map(() => new THREE.Matrix4());
  const lowColors = [];
  for (let i = 0; i < count + parked.length; i++) lowColors.push(new THREE.Color(COLORS[(i * 5 + 3) % COLORS.length]));
  const total = count + parked.length;

  function update(dt, focus) {
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      // slow down for the car ahead in the same lane
      let blocked = false;
      for (const other of cars) {
        if (other === car || other.axis !== car.axis || Math.sign(other.dir) !== Math.sign(car.dir)) continue;
        const sameLane = car.axis === 'z' ? Math.abs(other.x - car.x) < 1.6 : Math.abs(other.z - car.z) < 1.6;
        if (!sameLane) continue;
        const ahead = car.axis === 'z' ? (other.z - car.z) * car.dir : (other.x - car.x) * car.dir;
        if (ahead > 0 && ahead < 13) { blocked = true; break; }
      }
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
    let lo = 0;
    const nearMats = [], nearIdx = [];
    for (let i = 0; i < total; i++) {
      const isCar = i < count;
      const px = isCar ? cars[i].x : parked[i - count].x;
      const pz = isCar ? cars[i].z : parked[i - count].z;
      const dx = px - fx, dz = pz - fz;
      const m = isCar ? carMats[i] : parkedMats[i - count];
      const d2 = dx * dx + dz * dz;
      if (d2 > FAR2) continue;
      if (d2 > LOD2) {
        lowMesh.setMatrixAt(lo, m);
        lowMesh.setColorAt(lo, lowColors[i]);
        lo++;
      } else {
        nearMats.push(m);
        nearIdx.push(i);
      }
    }
    lowMesh.count = lo;
    lowMesh.instanceMatrix.needsUpdate = true;
    if (lowMesh.instanceColor) lowMesh.instanceColor.needsUpdate = true;
    for (const im of meshes) {
      for (let k = 0; k < nearMats.length; k++) im.setMatrixAt(k, nearMats[k]);
      im.count = nearMats.length;
      if (im.instanceColor) {
        for (let k = 0; k < nearIdx.length; k++) im.setColorAt(k, lowColors[nearIdx[k]]);
        im.instanceColor.needsUpdate = true;
      }
      im.instanceMatrix.needsUpdate = true;
    }
  }

  update(0.016);
  return { group, cars, update, lowMesh, meshes };
}
