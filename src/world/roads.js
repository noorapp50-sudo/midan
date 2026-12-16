import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { asphaltTexture, sidewalkTexture } from './textures.js';

export const LAYOUT = {
  aveX: [-450, -300, -150, 0, 150, 300, 450],
  stZ: [-300, -195, -90, 15, 120, 225, 330],
  aveW: 22,
  stW: 14,
  cornicheZ: -300,
  cornicheW: 30,
  sidewalk: 4.5,
  curbH: 0.16,
};

export function isCorniche(z) { return z === LAYOUT.cornicheZ; }
export function roadW(z) { return isCorniche(z) ? LAYOUT.cornicheW : LAYOUT.stW; }

/** flat quad on XZ plane, uv scaled so textures tile at `tile` metres */
function quad(w, d, x, z, y, tile = 8) {
  const g = new THREE.PlaneGeometry(w, d, 1, 1);
  g.rotateX(-Math.PI / 2);
  g.translate(x, y, z);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * (w / tile), uv.getY(i) * (d / tile));
  }
  return g;
}

function box(w, h, d, x, y, z) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(x, y, z);
  return g;
}

export function buildRoads(scene) {
  const L = LAYOUT;
  const asphalt = [];
  const walk = [];
  const curb = [];
  const marks = [];
  const median = [];
  const medians = [];   // AABBs so the car cannot drive over the raised median

  const X0 = L.aveX[0] - 70, X1 = L.aveX[L.aveX.length - 1] + 70;
  const Z0 = L.stZ[0] - 34, Z1 = L.stZ[L.stZ.length - 1] + 70;

  // ground base (dirt/asphalt-ish under everything)
  const groundGeo = quad(X1 - X0 + 400, Z1 - Z0 + 400, (X0 + X1) / 2, (Z0 + Z1) / 2, -0.05, 30);
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x6f6557, roughness: 1 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.receiveShadow = true;
  scene.add(ground);

  // avenues (run along Z)
  for (const x of L.aveX) {
    asphalt.push(quad(L.aveW, Z1 - Z0, x, (Z0 + Z1) / 2, 0, 16));
  }
  // streets (run along X)
  for (const z of L.stZ) {
    const w = roadW(z);
    asphalt.push(quad(X1 - X0, w, (X0 + X1) / 2, z, 0, 16));
  }

  // block slabs = sidewalks
  const blocks = [];
  for (let i = 0; i < L.aveX.length - 1; i++) {
    for (let j = 0; j < L.stZ.length - 1; j++) {
      const x0 = L.aveX[i] + L.aveW / 2;
      const x1 = L.aveX[i + 1] - L.aveW / 2;
      const z0 = L.stZ[j] + roadW(L.stZ[j]) / 2;
      const z1 = L.stZ[j + 1] - roadW(L.stZ[j + 1]) / 2;
      blocks.push({ x0, x1, z0, z1, i, j });
      const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      walk.push(quad(w, d, cx, cz, L.curbH, 2.2));
      // curbs
      curb.push(box(w, L.curbH, 0.28, cx, L.curbH / 2, z0 + 0.14));
      curb.push(box(w, L.curbH, 0.28, cx, L.curbH / 2, z1 - 0.14));
      curb.push(box(0.28, L.curbH, d, x0 + 0.14, L.curbH / 2, cz));
      curb.push(box(0.28, L.curbH, d, x1 - 0.14, L.curbH / 2, cz));
    }
  }

  // medians on avenues, broken at intersections
  const medW = 2.2;
  for (const x of L.aveX) {
    for (let j = 0; j < L.stZ.length - 1; j++) {
      const zA = L.stZ[j] + roadW(L.stZ[j]) / 2 + 5;
      const zB = L.stZ[j + 1] - roadW(L.stZ[j + 1]) / 2 - 5;
      if (zB - zA < 6) continue;
      const cz = (zA + zB) / 2, d = zB - zA;
      median.push(box(medW, 0.28, d, x, 0.14, cz));
      medians.push({ x0: x - medW / 2, x1: x + medW / 2, z0: cz - d / 2, z1: cz + d / 2 });
      // white nose caps
      median.push(box(medW + 0.1, 0.3, 0.6, x, 0.15, zA + 0.3));
      median.push(box(medW + 0.1, 0.3, 0.6, x, 0.15, zB - 0.3));
    }
  }

  // lane dashes
  const dash = (x, z, len, along) => {
    const g = quad(along === 'z' ? 0.16 : len, along === 'z' ? len : 0.16, x, z, 0.015, 1000);
    marks.push(g);
  };
  for (const x of L.aveX) {
    for (let z = Z0; z < Z1; z += 9) {
      // skip intersections
      if (nearIntersection(x, z, 12)) continue;
      const dl = 2.4 + Math.random() * 1.4;
      dash(x - 5.6, z, dl, 'z');
      dash(x + 5.6, z, 2.4 + Math.random() * 1.4, 'z');
    }
  }
  for (const z of L.stZ) {
    for (let x = X0; x < X1; x += 9) {
      if (nearIntersection(x, z, 12)) continue;
      dash(x, z, 2.4 + Math.random() * 1.4, 'x');
    }
  }

  // الكورنيش عريض: خطوط حارات زيادة + خطوط حد الطريق
  const czl = L.cornicheZ;
  for (const dz of [-9.6, -4.8, 4.8, 9.6]) {
    for (let x = X0; x < X1; x += 9) {
      if (nearIntersection(x, czl + dz, 13)) continue;
      dash(x, czl + dz, 2.4 + Math.random() * 1.4, 'x');
    }
  }
  for (const dz of [-14.1, 14.1]) {
    marks.push(quad(X1 - X0, 0.16, (X0 + X1) / 2, czl + dz, 0.016, 1000));
  }

  // crosswalks + stop lines at every intersection
  for (const x of L.aveX) {
    for (const z of L.stZ) {
      const aw = L.aveW / 2, sw = roadW(z) / 2;
      const bars = 8;
      // north & south crossings (across the avenue)
      for (const dz of [-1, 1]) {
        const zz = z + dz * (sw + 2.4);
        for (let k = 0; k < bars; k++) {
          const bx = x - aw + 1.2 + k * ((L.aveW - 2.4) / (bars - 1));
          marks.push(quad(0.55, 3.2, bx, zz, 0.016, 1000));
        }
      }
      // east & west crossings (across the street)
      for (const dx of [-1, 1]) {
        const xx = x + dx * (aw + 2.4);
        for (let k = 0; k < bars; k++) {
          const bz = z - sw + 1.0 + k * ((roadW(z) - 2.0) / (bars - 1));
          marks.push(quad(3.2, 0.55, xx, bz, 0.016, 1000));
        }
      }
    }
  }

  const asphaltMat = new THREE.MeshStandardMaterial({ map: asphaltTexture(), color: 0xf2ece2, roughness: 0.9, metalness: 0.02 });
  const walkMat = new THREE.MeshStandardMaterial({ map: sidewalkTexture(), color: 0xffffff, roughness: 0.92 });
  const curbMat = new THREE.MeshStandardMaterial({ color: 0xb9b3a6, roughness: 0.9 });
  const markMat = new THREE.MeshStandardMaterial({ color: 0xd9d2bd, roughness: 0.86, transparent: true, opacity: 0.88, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const medMat = new THREE.MeshStandardMaterial({ color: 0x9c968a, roughness: 0.95 });

  const add = (geos, mat, shadow = false) => {
    const m = new THREE.Mesh(mergeGeometries(geos, false), mat);
    m.receiveShadow = true;
    m.castShadow = shadow;
    scene.add(m);
    return m;
  };

  add(asphalt, asphaltMat);
  add(walk, walkMat);
  add(curb, curbMat, true);
  add(median, medMat, true);
  add(marks, markMat);

  const intersections = [];
  for (const x of L.aveX) for (const z of L.stZ) intersections.push({ x, z, w: L.aveW, d: roadW(z) });

  return { blocks, medians, intersections, bounds: { X0, X1, Z0, Z1 } };
}

export function nearIntersection(x, z, pad = 12) {
  const L = LAYOUT;
  for (const ax of L.aveX) {
    if (Math.abs(x - ax) > L.aveW / 2 + pad) continue;
    for (const sz of L.stZ) {
      if (Math.abs(z - sz) < roadW(sz) / 2 + pad) return true;
    }
  }
  return false;
}
