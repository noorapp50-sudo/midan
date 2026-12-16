import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LAYOUT, roadW, nearIntersection } from './roads.js';
import { palmFrondTexture, palmTrunkTexture, lightPoolTexture, signAtlas, signUV, SHOP_COUNT } from './textures.js';

function rnd(a, b) { return a + Math.random() * (b - a); }
function pick(a) { return a[(Math.random() * a.length) | 0]; }

const _e = new THREE.Euler();
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3(1, 1, 1);
function mat(x, y, z, ry = 0, sc = 1) {
  _e.set(0, ry, 0); _q.setFromEuler(_e);
  _v.set(x, y, z); _s.set(sc, sc, sc);
  return new THREE.Matrix4().compose(_v, _q, _s);
}

function instanced(geo, material, mats, opts = {}) {
  const im = new THREE.InstancedMesh(geo, material, Math.max(1, mats.length));
  im.count = mats.length;
  mats.forEach((m, i) => im.setMatrixAt(i, m));
  im.instanceMatrix.needsUpdate = true;
  im.castShadow = opts.cast ?? true;
  im.receiveShadow = false;
  return im;
}

/* ---------------- street light ---------------- */
function streetLightGeo() {
  const parts = [];
  const pole = new THREE.CylinderGeometry(0.09, 0.13, 7.2, 6); pole.translate(0, 3.6, 0); parts.push(pole);
  const arm = new THREE.CylinderGeometry(0.07, 0.07, 1.9, 5); arm.rotateZ(Math.PI / 2); arm.translate(0.95, 7.1, 0); parts.push(arm);
  const head = new THREE.BoxGeometry(0.75, 0.16, 0.34); head.translate(1.85, 7.0, 0); parts.push(head);
  return mergeGeometries(parts, false);
}

/* ---------------- palm ---------------- */
function palmGeo() {
  const trunkParts = [];
  const seg = 9;
  const H = 1.0;
  for (let i = 0; i < seg; i++) {
    const r0 = 0.31 - i * 0.021;
    const r1 = 0.31 - (i + 1) * 0.021;
    const c = new THREE.CylinderGeometry(Math.max(0.11, r1), r0, H, 9);
    c.translate(Math.sin(i * 0.42) * 0.11, H * 0.5 + i * H, Math.cos(i * 0.42) * 0.05);
    trunkParts.push(c);
  }
  // قاعدة عريضة متدرجة عند الأرض
  const fl = new THREE.CylinderGeometry(0.31, 0.46, 0.85, 10);
  fl.translate(0, 0.42, 0);
  trunkParts.push(fl);
  const top = seg * H;
  // حلقات بارزة على الجذع تكسر السيلويت (آثار قواعد السعف القديمة)
  for (let i = 1; i < 20; i++) {
    const y = i * (top / 20);
    const rr = 0.31 - (y / top) * 0.19;
    const ringG = new THREE.CylinderGeometry(rr + 0.035, rr + 0.045, 0.055, 10);
    ringG.translate(Math.sin((y / H) * 0.42) * 0.11, y, Math.cos((y / H) * 0.42) * 0.05);
    trunkParts.push(ringG);
  }

  const frondParts = [];
  const N = 18;
  for (let f = 0; f < N; f++) {
    const a = (f / N) * Math.PI * 2 + rnd(-0.12, 0.12);
    const len = 2.2 + Math.random() * 0.7;
    const g = new THREE.PlaneGeometry(len, 0.46, 9, 2);
    const pos = g.attributes.position;
    const droop = 1.1 + Math.random() * 1.5;
    const twist = rnd(-0.3, 0.3);
    for (let i = 0; i < pos.count; i++) {
      const u = (pos.getX(i) + len / 2) / len;
      pos.setY(i, pos.getY(i) - u * u * droop);
      // ثنية على شكل V على طول عرق السعفة عشان تبقى سطح مش كارت مسطح
      pos.setZ(i, Math.sin(u * Math.PI) * 0.1 + u * twist + Math.abs(pos.getY(i)) * 0.85);
    }
    g.computeVertexNormals();
    g.translate(len / 2, 0, 0);
    // زوايا مختلفة: بعضها لفوق وبعضها بيتدلى
    g.rotateZ(0.42 - Math.random() * 1.5);
    g.rotateY(a);
    g.translate(Math.sin(seg * 0.42) * 0.11, top + 0.1, Math.cos(seg * 0.42) * 0.05);
    frondParts.push(g);
  }
  // حلقة تانية أقصر ومتدلية أكتر
  for (let f = 0; f < 11; f++) {
    const a = (f / 11) * Math.PI * 2 + 0.3 + rnd(-0.15, 0.15);
    const len = 1.4 + Math.random() * 0.6;
    const g = new THREE.PlaneGeometry(len, 0.42, 7, 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const u = (pos.getX(i) + len / 2) / len;
      pos.setY(i, pos.getY(i) - u * u * (1.8 + Math.random() * 0.7));
      pos.setZ(i, Math.sin(u * Math.PI) * 0.1 + Math.abs(pos.getY(i)) * 0.85);
    }
    g.computeVertexNormals();
    g.translate(len / 2, 0, 0);
    g.rotateZ(-0.5 - Math.random() * 0.7);
    g.rotateY(a);
    g.translate(Math.sin(seg * 0.42) * 0.11, top - 0.15, Math.cos(seg * 0.42) * 0.05);
    frondParts.push(g);
  }
  const nutParts = [];
  for (let i = 0; i < 5; i++) {
    const s2 = new THREE.SphereGeometry(0.14, 6, 5);
    s2.translate(Math.sin(i * 1.3) * 0.22, top - 0.05, Math.cos(i * 1.3) * 0.22);
    nutParts.push(s2);
  }
  return {
    trunk: mergeGeometries(trunkParts, false),
    fronds: mergeGeometries(frondParts, false),
    nuts: mergeGeometries(nutParts, false),
    top,
  };
}

/* ---------------- traffic light ---------------- */
function trafficLightGeo() {
  const parts = [];
  // قاعدة خرسانية تحت العمود عشان ما يبقاش عايم
  const pad = new THREE.CylinderGeometry(0.46, 0.52, 0.22, 12); pad.translate(0, 0.11, 0); parts.push(pad);
  const plinth = new THREE.BoxGeometry(0.66, 0.30, 0.66); plinth.translate(0, 0.15, 0); parts.push(plinth);
  const pole = new THREE.CylinderGeometry(0.11, 0.16, 5.6, 8); pole.translate(0, 2.8, 0); parts.push(pole);
  const box = new THREE.BoxGeometry(0.42, 1.15, 0.34); box.translate(0, 5.0, 0.2); parts.push(box);
  const arm = new THREE.CylinderGeometry(0.06, 0.06, 3.2, 5); arm.rotateX(Math.PI / 2); arm.translate(0, 5.5, 1.6); parts.push(arm);
  const head2 = new THREE.BoxGeometry(0.34, 1.0, 0.42); head2.translate(0, 5.0, 3.1); parts.push(head2);
  return mergeGeometries(parts, false);
}

/* ---------------- kiosk ---------------- */
function kioskGeo() {
  const parts = [];
  const b = new THREE.BoxGeometry(2.4, 2.5, 2.0); b.translate(0, 1.25, 0); parts.push(b);
  const roof = new THREE.BoxGeometry(2.9, 0.16, 2.5); roof.translate(0, 2.6, 0); parts.push(roof);
  const counter = new THREE.BoxGeometry(2.4, 0.1, 0.5); counter.translate(0, 1.15, 1.05); parts.push(counter);
  return mergeGeometries(parts, false);
}

/* ---------------- railing ---------------- */
function railingGeo(len) {
  const parts = [];
  const rail = new THREE.BoxGeometry(len, 0.07, 0.07); rail.translate(0, 1.0, 0); parts.push(rail);
  const rail2 = new THREE.BoxGeometry(len, 0.06, 0.06); rail2.translate(0, 0.62, 0); parts.push(rail2);
  for (let x = -len / 2; x <= len / 2; x += 2.2) {
    const p = new THREE.BoxGeometry(0.09, 1.1, 0.09); p.translate(x, 0.55, 0); parts.push(p);
  }
  return mergeGeometries(parts, false);
}


/* ---------------- hanging cables ---------------- */
function cableGeometry(points) {
  const segs = [];
  for (const [a, b, sag] of points) {
    const N = 9;
    let prev = null;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const x = a[0] + (b[0] - a[0]) * t;
      const z = a[2] + (b[2] - a[2]) * t;
      const y = a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag;
      const cur = [x, y, z];
      if (prev) segs.push(prev[0], prev[1], prev[2], cur[0], cur[1], cur[2]);
      prev = cur;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
  return g;
}

export function buildProps(scene, blocks, intersections) {
  const group = new THREE.Group();
  group.name = 'props';
  const L = LAYOUT;

  const metalMat = new THREE.MeshStandardMaterial({ color: 0x6b737a, roughness: 0.6, metalness: 0.1 });
  const palmTrunkMat = new THREE.MeshStandardMaterial({ map: palmTrunkTexture(), color: 0xc8b79a, roughness: 0.95 });
  const frondMat = new THREE.MeshStandardMaterial({ map: palmFrondTexture(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85 });
  const kioskMat = new THREE.MeshStandardMaterial({ color: 0x2f6b6b, roughness: 0.85 });

  // ---- street lights along avenues & streets
  const lightMats = [];
  for (const x of L.aveX) {
    for (let z = L.stZ[0]; z < L.stZ[L.stZ.length - 1]; z += 34) {
      if (nearIntersection(x, z, 8)) continue;
      lightMats.push(mat(x - L.aveW / 2 + 1.0, 0, z, Math.PI / 2));
      lightMats.push(mat(x + L.aveW / 2 - 1.0, 0, z + 17, -Math.PI / 2));
    }
  }
  for (const z of L.stZ) {
    for (let x = L.aveX[0]; x < L.aveX[L.aveX.length - 1]; x += 38) {
      if (nearIntersection(x, z, 8)) continue;
      lightMats.push(mat(x, 0, z - roadW(z) / 2 + 1.0, Math.PI));
    }
  }
  group.add(instanced(streetLightGeo(), metalMat, lightMats));

  // رأس النور + بقعة نور على الأسفلت (بتنوّر بالليل)
  const lampHeadGeo = new THREE.BoxGeometry(0.78, 0.18, 0.36);
  lampHeadGeo.translate(1.85, 6.98, 0);
  const lampMat = new THREE.MeshBasicMaterial({ color: 0x3a342a });
  const lampMesh = new THREE.InstancedMesh(lampHeadGeo, lampMat, lightMats.length);
  lightMats.forEach((m, i) => lampMesh.setMatrixAt(i, m));
  lampMesh.instanceMatrix.needsUpdate = true;
  group.add(lampMesh);

  const poolGeo = new THREE.CircleGeometry(9.5, 18);
  poolGeo.rotateX(-Math.PI / 2);
  const poolMat = new THREE.MeshBasicMaterial({
    map: lightPoolTexture(), color: 0xfff0d6, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false,
    polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8,
  });
  const poolMesh = new THREE.InstancedMesh(poolGeo, poolMat, lightMats.length);
  const poolTmp = new THREE.Matrix4().makeTranslation(1.85, 0.11, 0);
  lightMats.forEach((m, i) => poolMesh.setMatrixAt(i, new THREE.Matrix4().multiplyMatrices(m, poolTmp)));
  poolMesh.instanceMatrix.needsUpdate = true;
  poolMesh.frustumCulled = false;
  poolMesh.renderOrder = 3;
  group.add(poolMesh);
  // هالة النور حوالين رأس العمود (أفقي + قايم على الطريق)
  const glowParts = [];
  const gh = new THREE.PlaneGeometry(3.8, 3.8); gh.rotateX(-Math.PI / 2); gh.translate(1.85, 6.94, 0);
  glowParts.push(gh);
  const gv = new THREE.PlaneGeometry(3.4, 3.4); gv.rotateY(Math.PI / 2); gv.translate(1.85, 6.9, 0);
  glowParts.push(gv);
  const glowMat = new THREE.MeshBasicMaterial({
    map: lightPoolTexture(), color: 0xffd7a0, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false,
  });
  const glowMesh = new THREE.InstancedMesh(mergeGeometries(glowParts, false), glowMat, lightMats.length);
  lightMats.forEach((m, i) => glowMesh.setMatrixAt(i, m));
  glowMesh.instanceMatrix.needsUpdate = true;
  glowMesh.frustumCulled = false;
  glowMesh.renderOrder = 4;
  group.add(glowMesh);

  group.userData.lampMat = lampMat;
  group.userData.poolMat = poolMat;
  group.userData.glowMat = glowMat;
  group.userData.lampPositions = lightMats.map((m) => new THREE.Vector3(1.85, 0.11, 0).applyMatrix4(m));

  // ---- palms: medians + corniche promenade
  const palmMats = [];
  for (const x of L.aveX) {
    for (let j = 0; j < L.stZ.length - 1; j++) {
      const zA = L.stZ[j] + roadW(L.stZ[j]) / 2 + 8;
      const zB = L.stZ[j + 1] - roadW(L.stZ[j + 1]) / 2 - 8;
      for (let z = zA; z < zB; z += 16) palmMats.push(mat(x, 0.28, z, rnd(0, 6.28), rnd(0.85, 1.15)));
    }
  }
  // corniche promenade palms
  for (let x = L.aveX[0] - 40; x < L.aveX[L.aveX.length - 1] + 40; x += 13) {
    palmMats.push(mat(x, 0.2, L.cornicheZ - L.cornicheW / 2 - 5.5, rnd(0, 6.28), rnd(0.95, 1.25)));
  }
  const palm = palmGeo();
  group.add(instanced(palm.trunk, palmTrunkMat, palmMats));
  group.add(instanced(palm.fronds, frondMat, palmMats));
  group.add(instanced(palm.nuts, new THREE.MeshStandardMaterial({ color: 0x6b5a2a, roughness: 0.9 }), palmMats, { cast: false }));

  // ---- traffic lights at intersections
  const tlMats = [];
  for (const it of intersections) {
    // الأعمدة على حد الأسفلت عند الرصيف مش في نص الرصيف
    const halfW = it.w / 2 + 0.75, halfD = it.d / 2 + 0.75;
    tlMats.push(mat(it.x - halfW, 0, it.z - halfD, Math.PI * 0.5));
    tlMats.push(mat(it.x + halfW, 0, it.z + halfD, -Math.PI * 0.5));
    tlMats.push(mat(it.x + halfW, 0, it.z - halfD, Math.PI));
    tlMats.push(mat(it.x - halfW, 0, it.z + halfD, 0));
  }
  group.add(instanced(trafficLightGeo(), metalMat, tlMats));

  // ---- بلاعات الصرف: أغطية على الأسفلت + فتحات عند الرصيف
  {
    const near = (x, z, pad) => intersections.some((it) =>
      Math.abs(it.x - x) < it.w / 2 + pad && Math.abs(it.z - z) < it.d / 2 + pad);
    // غطاء بلاعة بحلقة معدنية بارزة وأضلاع + رقعة أسفلت أغمق حواليه
    const mhParts = [];
    const ring = new THREE.TorusGeometry(0.50, 0.055, 6, 22);
    ring.rotateX(-Math.PI / 2);
    ring.translate(0, 0.05, 0);
    mhParts.push(ring);
    const cover = new THREE.CylinderGeometry(0.465, 0.465, 0.07, 22);
    cover.translate(0, 0.038, 0);
    mhParts.push(cover);
    for (let i = -1; i <= 1; i++) {
      const rib = new THREE.BoxGeometry(0.80, 0.022, 0.055);
      rib.translate(0, 0.072, i * 0.17);
      mhParts.push(rib);
    }
    const mhGeo = mergeGeometries(mhParts, false);
    const mhMat = new THREE.MeshStandardMaterial({ color: 0x45494c, roughness: 0.78, metalness: 0.14 });
    const mhM = [];
    for (const ax of L.aveX) {
      for (let z = -300; z <= 300; z += 21) {
        const x = ax + (Math.random() < 0.5 ? -1 : 1) * rnd(3.2, 5.6);
        if (near(x, z, 3)) continue;
        mhM.push(mat(x, 0.035, z, rnd(0, 6.28)));
      }
    }
    for (const sz of L.stZ) {
      for (let x = -300; x <= 300; x += 25) {
        const z = sz + (Math.random() < 0.5 ? -1 : 1) * rnd(2.4, 3.6);
        if (near(x, z, 3)) continue;
        mhM.push(mat(x, 0.035, z, rnd(0, 6.28)));
      }
    }
    group.add(instanced(mhGeo, mhMat, mhM));
    // رقعة الأسفلت حوالين كل بلاعة
    const patchGeo = new THREE.CircleGeometry(0.68, 18);
    patchGeo.rotateX(-Math.PI / 2);
    const patchMat = new THREE.MeshStandardMaterial({ color: 0x4b4a46, roughness: 0.98, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const patchM = mhM.map((m) => {
      const mm = m.clone();
      mm.elements[13] = 0.012;
      return mm;
    });
    group.add(instanced(patchGeo, patchMat, patchM, false));

    // فتحات صرف عند حد الرصيف
    // بلاعة حد الرصيف دايرة ومسطحة مع الأسفلت (مش لوح أسود)
    const grParts = [];
    const gRing = new THREE.TorusGeometry(0.40, 0.045, 6, 18);
    gRing.rotateX(-Math.PI / 2);
    gRing.translate(0, 0.045, 0);
    grParts.push(gRing);
    const gCover = new THREE.CylinderGeometry(0.37, 0.37, 0.06, 18);
    gCover.translate(0, 0.032, 0);
    grParts.push(gCover);
    for (let i = -1; i <= 1; i++) {
      grParts.push(new THREE.BoxGeometry(0.62, 0.018, 0.05).translate(0, 0.064, i * 0.14));
    }
    const grGeo = mergeGeometries(grParts, false);
    const grMat = new THREE.MeshStandardMaterial({ color: 0x55595c, roughness: 0.7, metalness: 0.25 });
    const grM = [];
    for (const ax of L.aveX) {
      for (let z = -300; z <= 300; z += 17) {
        if (near(ax, z, 4)) continue;
        const side = Math.random() < 0.5 ? -1 : 1;
        grM.push(mat(ax + side * (L.aveW / 2 - 0.45), 0.01, z, 0));
      }
    }
    for (const sz of L.stZ) {
      for (let x = -300; x <= 300; x += 19) {
        if (near(x, sz, 4)) continue;
        const side = Math.random() < 0.5 ? -1 : 1;
        grM.push(mat(x, 0.01, sz + side * (roadW(sz) / 2 - 0.45), Math.PI / 2));
      }
    }
    group.add(instanced(grGeo, grMat, grM));

    // كام بلاعة مفتوحة: فتحة غامقة والغطا مقلوب جنبها
    const holeGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.02, 16);
    const holeMat = new THREE.MeshStandardMaterial({ color: 0x14171a, roughness: 1 });
    const capGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.07, 16);
    for (let i = 0; i < 8 && i < mhM.length; i++) {
      const pick = mhM[(Math.random() * mhM.length) | 0];
      const pos = new THREE.Vector3().setFromMatrixPosition(pick);
      const hole = new THREE.Mesh(holeGeo, holeMat);
      hole.position.set(pos.x, 0.02, pos.z);
      group.add(hole);
      const cap = new THREE.Mesh(capGeo, mhMat);
      cap.position.set(pos.x + 1.05, 0.05, pos.z + 0.25);
      cap.rotation.z = 0.06;
      cap.castShadow = true;
      group.add(cap);
    }
  }

  // ---- kiosks on sidewalks (corners)
  const kioskMats = [];
  for (const b of blocks) {
    if (Math.random() > 0.5) continue;
    const side = (Math.random() * 4) | 0;
    let x, z, ry;
    if (side === 0) { x = rnd(b.x0 + 6, b.x1 - 6); z = b.z0 + 1.6; ry = Math.PI; }
    else if (side === 1) { x = rnd(b.x0 + 6, b.x1 - 6); z = b.z1 - 1.6; ry = 0; }
    else if (side === 2) { x = b.x0 + 1.6; z = rnd(b.z0 + 6, b.z1 - 6); ry = -Math.PI / 2; }
    else { x = b.x1 - 1.6; z = rnd(b.z0 + 6, b.z1 - 6); ry = Math.PI / 2; }
    kioskMats.push(mat(x, L.curbH, z, ry));
  }
  const kiosks = instanced(kioskGeo(), kioskMat, kioskMats);
  group.add(kiosks);

  // ---- corniche railing
  const railMat = new THREE.MeshStandardMaterial({ color: 0xcfd6db, roughness: 0.45, metalness: 0.12 });
  const railLen = (L.aveX[L.aveX.length - 1] - L.aveX[0]) + 160;
  const rail = new THREE.Mesh(railingGeo(railLen), railMat);
  rail.position.set((L.aveX[0] + L.aveX[L.aveX.length - 1]) / 2, L.curbH, L.cornicheZ - L.cornicheW / 2 - 12.3);
  group.add(rail);

  // ---- trash bins
  const binParts = [];
  const binBody = new THREE.CylinderGeometry(0.19, 0.17, 0.5, 10); binBody.translate(0, 0.25, 0); binParts.push(binBody);
  const binLid = new THREE.CylinderGeometry(0.21, 0.21, 0.05, 10); binLid.translate(0, 0.52, 0); binParts.push(binLid);
  const binMats = [];
  for (const b of blocks) {
    const n = 1 + ((Math.random() * 3) | 0);
    for (let i = 0; i < n; i++) {
      const side = (Math.random() * 4) | 0;
      let x, z;
      if (side === 0) { x = rnd(b.x0 + 4, b.x1 - 4); z = b.z0 + 2.4; }
      else if (side === 1) { x = rnd(b.x0 + 4, b.x1 - 4); z = b.z1 - 2.4; }
      else if (side === 2) { x = b.x0 + 2.4; z = rnd(b.z0 + 4, b.z1 - 4); }
      else { x = b.x1 - 2.4; z = rnd(b.z0 + 4, b.z1 - 4); }
      binMats.push(mat(x, L.curbH, z, rnd(0, 6.28)));
    }
  }
  group.add(instanced(mergeGeometries(binParts, false), new THREE.MeshStandardMaterial({ color: 0x3c5c46, roughness: 0.85 }), binMats));

  // ---- crates & sacks outside shops
  const crateMats = [], crateCols = [];
  for (const b of blocks) {
    if (Math.random() < 0.45) continue;
    const side = (Math.random() * 4) | 0;
    const along = rnd(0.2, 0.8);
    let x, z;
    if (side === 0) { x = b.x0 + (b.x1 - b.x0) * along; z = b.z0 + 2.9; }
    else if (side === 1) { x = b.x0 + (b.x1 - b.x0) * along; z = b.z1 - 2.9; }
    else if (side === 2) { x = b.x0 + 2.9; z = b.z0 + (b.z1 - b.z0) * along; }
    else { x = b.x1 - 2.9; z = b.z0 + (b.z1 - b.z0) * along; }
    for (let k = 0; k < 3; k++) {
      crateMats.push(mat(x + rnd(-0.7, 0.7), L.curbH + 0.22 + (k === 2 ? 0.44 : 0), z + rnd(-0.7, 0.7), rnd(0, 6.28)));
      crateCols.push(pick([0xb08a4a, 0x9a7440, 0xc9a86a, 0x8a6a3a, 0x6d7f5a]));
    }
  }
  const crateMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.62, 0.44, 0.5),
    new THREE.MeshStandardMaterial({ roughness: 0.9 }), Math.max(1, crateMats.length));
  crateMesh.count = crateMats.length;
  crateMesh.castShadow = true;
  crateMats.forEach((m, i) => { crateMesh.setMatrixAt(i, m); crateMesh.setColorAt(i, new THREE.Color(crateCols[i])); });
  crateMesh.instanceMatrix.needsUpdate = true;
  group.add(crateMesh);

  // ---- cables slung across the streets
  const cablePts = [];
  for (const x of L.aveX) {
    for (let z = L.stZ[0] + 20; z < L.stZ[L.stZ.length - 1]; z += rnd(22, 46)) {
      if (nearIntersection(x, z, 10)) continue;
      const y = rnd(7.5, 11.5);
      cablePts.push([[x - L.aveW / 2 - 1.5, y, z], [x + L.aveW / 2 + 1.5, y - rnd(0, 1.2), z], rnd(1.2, 2.6)]);
      cablePts.push([[x - L.aveW / 2 - 1.5, y - 0.5, z + 1.2], [x + L.aveW / 2 + 1.5, y - 0.7, z + 1.2], rnd(1.4, 2.8)]);
    }
  }
  for (const z of L.stZ) {
    for (let x = L.aveX[0] + 20; x < L.aveX[L.aveX.length - 1]; x += rnd(26, 50)) {
      if (nearIntersection(x, z, 10)) continue;
      const y = rnd(7.5, 11);
      cablePts.push([[x, y, z - roadW(z) / 2 - 1.5], [x, y - rnd(0, 1), z + roadW(z) / 2 + 1.5], rnd(1.2, 2.6)]);
    }
  }
  const cables = new THREE.LineSegments(cableGeometry(cablePts), new THREE.LineBasicMaterial({ color: 0x24211f, transparent: true, opacity: 0.85 }));
  group.add(cables);
  // عمود كهربا عند كل طرف سلك عشان الخطوط ما تخلصش في الهوا
  {
    const poleGeo2 = (() => {
      const parts = [];
      const p1 = new THREE.CylinderGeometry(0.10, 0.14, 11.8, 6);
      p1.translate(0, 5.9, 0);
      parts.push(p1);
      const arm = new THREE.BoxGeometry(1.5, 0.10, 0.10);
      arm.translate(0, 11.4, 0);
      parts.push(arm);
      const arm2 = new THREE.BoxGeometry(1.1, 0.08, 0.08);
      arm2.translate(0, 10.8, 0);
      parts.push(arm2);
      return mergeGeometries(parts, false);
    })();
    const seen = new Set();
    const poleM = [];
    for (const [a, b] of cablePts) {
      for (const pt of [a, b]) {
        const key = Math.round(pt[0] / 3) + ':' + Math.round(pt[2] / 3);
        if (seen.has(key)) continue;
        seen.add(key);
        poleM.push(mat(pt[0], L.curbH, pt[2], 0));
      }
    }
    const poleMat2 = new THREE.MeshStandardMaterial({ color: 0x6d6a63, roughness: 0.85 });
    group.add(instanced(poleGeo2, poleMat2, poleM));
  }

  // ---- street name signs at intersections
  const signParts = [];
  const sp = new THREE.CylinderGeometry(0.055, 0.055, 3.1, 6); sp.translate(0, 1.55, 0); signParts.push(sp);
  const plate = new THREE.BoxGeometry(1.5, 0.34, 0.05); plate.translate(0, 2.95, 0); signParts.push(plate);
  const plate2 = new THREE.BoxGeometry(0.05, 0.34, 1.5); plate2.translate(0, 2.55, 0); signParts.push(plate2);
  const signMats = [];
  for (const it of intersections) {
    signMats.push(mat(it.x + it.w / 2 + 3.4, L.curbH, it.z + it.d / 2 + 3.4, rnd(-0.2, 0.2)));
  }
  group.add(instanced(mergeGeometries(signParts, false), new THREE.MeshStandardMaterial({ color: 0x1f4f7a, roughness: 0.6 }), signMats));

  // ---- لوحات إعلانات على الأرصفة، وشها للشارع
  const bbFrames = [];
  const bbMats = [];
  const bbIdx = [];
  for (const x of L.aveX) {
    for (let z = L.stZ[0] + 26; z < L.stZ[L.stZ.length - 1] - 10; z += rnd(48, 78)) {
      if (nearIntersection(x, z, 20)) continue;
      const side = Math.random() < 0.5 ? -1 : 1;
      bbMats.push(mat(x + side * (L.aveW / 2 + 2.6), L.curbH, z, side > 0 ? -Math.PI / 2 : Math.PI / 2));
      bbIdx.push((Math.random() * SHOP_COUNT) | 0);
    }
  }
  if (bbMats.length) {
    const bw = 3.4, bh = 2.1, base = 2.2;
    const leg = new THREE.CylinderGeometry(0.07, 0.07, base, 6); leg.translate(0, base / 2, 0);
    bbFrames.push(leg.clone().translate(-bw / 2 + 0.3, 0, 0));
    bbFrames.push(leg.clone().translate(bw / 2 - 0.3, 0, 0));
    const box = new THREE.BoxGeometry(bw, bh, 0.14); box.translate(0, base + bh / 2, 0);
    bbFrames.push(box);
    const back = new THREE.BoxGeometry(bw + 0.12, bh + 0.12, 0.06); back.translate(0, base + bh / 2, -0.09);
    bbFrames.push(back);
    const frameGeo = mergeGeometries(bbFrames, false);
    const boardMat = new THREE.MeshStandardMaterial({
      map: signAtlas(), emissiveMap: signAtlas(), emissive: 0xffffff, emissiveIntensity: 0,
      roughness: 0.6, metalness: 0.05, side: THREE.DoubleSide,
    });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x2f3438, roughness: 0.7, metalness: 0.25 });
    const boardMesh = new THREE.InstancedMesh(frameGeo, frameMat, bbMats.length);
    bbMats.forEach((m, i) => boardMesh.setMatrixAt(i, m));
    boardMesh.instanceMatrix.needsUpdate = true;
    group.add(boardMesh);

    const panelGeos = [];
    bbMats.forEach((m, i) => {
      const g = new THREE.PlaneGeometry(bw - 0.24, bh - 0.24);
      const [u0, v0, u1, v1] = signUV(bbIdx[i]);
      const uv = g.attributes.uv;
      // الأطلس بيترسم معكوس (عشان بلانات المباني)، فبلانة البيلبورد بتقلب U
      uv.setXY(0, u1, v1); uv.setXY(1, u0, v1); uv.setXY(2, u1, v0); uv.setXY(3, u0, v0);
      g.translate(0, base + bh / 2, 0.08);
      g.applyMatrix4(m);
      panelGeos.push(g);
    });
    const panelMesh = new THREE.Mesh(mergeGeometries(panelGeos, false), boardMat);
    group.add(panelMesh);
    group.userData.boardMat = boardMat;
  }

  scene.add(group);
  return group;
}
