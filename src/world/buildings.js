import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  windowTexture, windowSmallTexture, windowWideTexture, windowShutterTexture,
  mashrabiyaTexture, grimeTexture, railingTexture, signAtlas, signUV, SHOP_COUNT, shopfrontTexture, wallTexture,
} from './textures.js';
import { buildShops } from './shops.js';

function wallTexIdx() {
  const r = Math.random();
  return r < 0.72 ? 0 : r < 0.9 ? 1 : 2; // محارة مصبوغة ٧٢٪ · خرسانة ١٨٪ · طوب ١٠٪
}
function rnd(a, b) { return a + Math.random() * (b - a); }
function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }
function chance(p) { return Math.random() < p; }

// --- palettes: each district draws from a different family ---
const PALETTES = {
  warm: [0xd9c2a0, 0xc9a97e, 0xe3d0b0, 0xbfa382, 0xd2b48c, 0xcbb391],
  cool: [0xb9c2c7, 0xa7b3ba, 0xcfd6d8, 0x9aa7ad, 0xc2cbcd],
  terracotta: [0xb5714f, 0xa85f42, 0xc07d5c, 0x9c5a3f, 0xb87a5a],
  cream: [0xe8ddc4, 0xf0e6d2, 0xded2b6, 0xe4d8bd],
  pink: [0xd9bfb5, 0xc9a99c, 0xe0c8bd, 0xd3b3a8],
  white: [0xe9e7e2, 0xf2f0ec, 0xdedcd6],
  olive: [0xb0ad8c, 0x9d9a79, 0xbcb99a],
  grey: [0x9a9a97, 0x8b8b88, 0xa8a8a4],
  modern: [0xeceff1, 0xd9e0e3, 0xc3ccd1, 0xaeb9c0, 0xe2e8ea, 0xcfd8dc],
};
const PALETTE_KEYS = Object.keys(PALETTES);

const WINDOW_TYPES = ['std', 'std', 'std', 'small', 'wide', 'shutter', 'mash'];
const SHOP_TYPES = ['grocery', 'grocery', 'grocery', 'pharmacy', 'juice', 'clothes', 'cafe', 'bakery'];
const BALCONY_TYPES = ['concrete', 'concrete', 'iron', 'iron', 'enclosed', 'french', 'none', 'none'];
const GROUND_TYPES = ['wide', 'wide', 'double', 'double', 'residential'];
// اسم اللوحة لازم يطابق نوع المحل اللي جواه
const SIGN_BY_TYPE = {
  grocery: [1, 10, 15, 16, 18, 14, 9, 27, 5],
  pharmacy: [2, 20, 6, 21],
  juice: [11, 33, 22, 7],
  clothes: [9, 13, 27, 28, 30],
  cafe: [0, 4, 24, 25, 7, 34, 35, 23, 17],
  bakery: [6, 32, 22, 33],
};
function signFor(type) {
  const list = SIGN_BY_TYPE[type] || SIGN_BY_TYPE.grocery;
  return list[(Math.random() * list.length) | 0];
}

class Collector {
  constructor() {
    this.bodies = [];
    this.windows = { std: [], small: [], wide: [], shutter: [], mash: [], ribbon: [] };
    this.balconies = { concrete: [], iron: [], enclosed: [], french: [] };
    this.acs = [];
    this.tanks = [];
    this.antennas = [];
    this.dishes = [];
    this.clothes = [];
    this.awnings = [];
    this.shopfronts = [];
    this.signGeos = [];
    this.grime = [];
    this.doors = [];
    this.bands = [];
    this.shops = [];
    this.surrounds = [];
    this.colliders = [];
  }
  addCollider(cx, cz, w, d, ry) {
    const quarter = Math.round(ry / (Math.PI / 2)) % 2 !== 0;
    const ww = quarter ? d : w, dd = quarter ? w : d;
    this.colliders.push({ x0: cx - ww / 2, x1: cx + ww / 2, z0: cz - dd / 2, z1: cz + dd / 2 });
  }
}

const _e = new THREE.Euler();
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();

function mat(x, y, z, ry, sx, sy, sz) {
  _e.set(0, ry, 0);
  _q.setFromEuler(_e);
  _v.set(x, y, z);
  _s.set(sx, sy, sz);
  return new THREE.Matrix4().compose(_v, _q, _s);
}

function local(cx, cz, ry, lx, lz) {
  const c = Math.cos(ry), s = Math.sin(ry);
  return [cx + lx * c + lz * s, cz - lx * s + lz * c];
}

function addSignQuad(col, x, y, z, w, h, ry, index) {
  const [u0, v0, u1, v1] = signUV(index);
  // وشّ قدام: النص مقروء من الشارع
  const g = new THREE.PlaneGeometry(w, h);
  const uv = g.attributes.uv;
  // الخامة مرسومة معكوسة (اتلصقت كده للبيبان)، فالوشّ اللي بيبان للشارع لازم يقلب U
  uv.setXY(0, u1, v1); uv.setXY(1, u0, v1); uv.setXY(2, u1, v0); uv.setXY(3, u0, v0);
  g.rotateY(ry);
  g.translate(x, y, z);
  col.signGeos.push(g);
  // وشّ ورا: نفس اللوحة من الناحية التانية، والنص مقروء برضه
  const b = new THREE.PlaneGeometry(w, h);
  const buv = b.attributes.uv;
  // الناحية التانية البلانة ملفوفة ١٨٠° فالميل بيتقلب لوحده، فبنسيب U زي ما هو عشان تتقري صح
  buv.setXY(0, u0, v1); buv.setXY(1, u1, v1); buv.setXY(2, u0, v0); buv.setXY(3, u1, v0);
  b.rotateY(ry + Math.PI);
  b.translate(x, y, z);
  col.signGeos.push(b);
}

function buildOne(col, cx, cz, w, d, ry, opts) {
  const floors = opts.floors;
  const shop = opts.ground !== 'residential';
  const groundH = shop ? 4.4 : 3.6;
  const floorH = 3.15;
  const h = groundH + (floors - 1) * floorH + 0.6;
  const color = new THREE.Color(opts.color);
  const texIdx = opts.texIdx ?? 0;

  // body
  col.bodies.push({ m: mat(cx, h / 2, cz, ry, w, h, d), c: color, t: texIdx });
  col.addCollider(cx, cz, w, d, ry);

  // parapet
  const pw = 0.32, ph = 0.85;
  for (const [lx, lz, lw, ld] of [
    [0, d / 2 - pw / 2, w, pw], [0, -d / 2 + pw / 2, w, pw],
    [w / 2 - pw / 2, 0, pw, d], [-w / 2 + pw / 2, 0, pw, d],
  ]) {
    const [px, pz] = local(cx, cz, ry, lx, lz);
    col.bodies.push({ m: mat(px, h + ph / 2, pz, ry, lw, ph, ld), c: color.clone().multiplyScalar(0.9), t: texIdx });
  }

  // rooftop clutter
  if (chance(0.88)) {
    const rw = rnd(2.2, 3.8), rd = rnd(2.0, 3.2), rh = rnd(2.1, 2.9);
    const [px, pz] = local(cx, cz, ry, rnd(-w / 2 + rw, w / 2 - rw) * 0.7, rnd(-d / 2 + rd, d / 2 - rd) * 0.6);
    col.bodies.push({ m: mat(px, h + rh / 2, pz, ry, rw, rh, rd), c: color.clone().multiplyScalar(0.86), t: texIdx });
  }
  const clutter = 1 + Math.floor(Math.random() * 3);
  for (let i = 0; i < clutter; i++) {
    const [tx, tz] = local(cx, cz, ry, rnd(-w / 2 + 1, w / 2 - 1), rnd(-d / 2 + 1, d / 2 - 1));
    const r = Math.random();
    if (r < 0.45) col.tanks.push(mat(tx, h + 0.65, tz, 0, rnd(0.85, 1.15), 1, rnd(0.85, 1.15)));
    else if (r < 0.7) col.dishes.push(mat(tx, h + rnd(0.3, 0.9), tz, rnd(0, 6.28), rnd(0.8, 1.3), 1, 1));
    else col.antennas.push(mat(tx, h + 2.2, tz, 0, 1, rnd(0.7, 1.4), 1));
  }

  // ---------------- facade ----------------
  const wtype = opts.window;
  const btype = opts.balcony;
  // شبابيك أوضح على الواجهات العريضة: مسافة ~٢.٢ متر بين الشباك والتاني بدل ~٢.٩
  const cols = Math.max(2, Math.floor((w - 1.0) / 2.2));
  const colStep = (w - 1.6) / cols;

  const winSpec = {
    std: { w: 1.55, h: 1.95 },
    small: { w: 1.0, h: 1.15 },
    wide: { w: 1.75, h: 1.45 },
    shutter: { w: 1.5, h: 1.85 },
    mash: { w: 1.7, h: 2.1 },
  }[wtype];

  const modern = opts.style === 'modern';
  if (modern) {
    // مبنى حديث: شريط نوافذ ممتد على وشّ المبنى بدل شبابيك منفصلة
    for (let f = 1; f < floors; f++) {
      const y = groundH + (f - 1) * floorH + floorH / 2;
      const [rx, rz] = local(cx, cz, ry, 0, d / 2 + 0.03);
      col.windows.ribbon.push(mat(rx, y, rz, ry, w - 2.4, Math.min(1.45, floorH * 0.56), 1));
      // شريط رقيق يفصل الأدوار
      col.bands.push({ m: mat(cx, groundH + (f - 1) * floorH, cz, ry, w + 0.06, 0.10, d + 0.06), c: color.clone().multiplyScalar(0.92) });
    }
  } else
  for (let f = 1; f < floors; f++) {
    const y = groundH + (f - 1) * floorH + floorH / 2;
    // floor separation band
    col.bands.push({ m: mat(cx, groundH + (f - 1) * floorH, cz, ry, w + 0.1, 0.16, d + 0.1), c: color.clone().multiplyScalar(0.8) });
    for (let c = 0; c < cols; c++) {
      const lx = -w / 2 + 0.8 + colStep * (c + 0.5);
      const [wx, wz] = local(cx, cz, ry, lx, d / 2 + 0.035);
      const jitter = wtype === 'small' ? 1 : rnd(0.94, 1.06);
      col.windows[wtype].push(mat(wx, y, wz, ry, winSpec.w * jitter, winSpec.h * jitter, 1));
      const [ux, uz] = local(cx, cz, ry, lx, d / 2 + 0.012);
      col.surrounds.push({ m: mat(ux, y, uz, ry, winSpec.w * jitter * 1.16, winSpec.h * jitter * 1.13, 1), c: color.clone().multiplyScalar(0.72) });

      // balcony per building style
      if (btype !== 'none') {
        const [bx, bz] = local(cx, cz, ry, lx, d / 2 + (btype === 'french' ? 0.22 : 0.52));
        const bw = Math.min(winSpec.w + 1.0, colStep * 0.96) * rnd(0.82, 1.0);
        const yb = btype === 'french' ? y - 0.5 : y - 1.05;
        const bd2 = rnd(0.82, 1.18);
        if (btype === 'concrete') col.balconies.concrete.push(mat(bx, yb, bz, ry, bw / 2.4, 1, bd2));
        else if (btype === 'iron') col.balconies.iron.push(mat(bx, yb, bz, ry, bw / 2.4, 1, bd2));
        else if (btype === 'enclosed') col.balconies.enclosed.push(mat(bx, yb, bz, ry, bw / 2.4, 1, bd2));
        else col.balconies.french.push(mat(bx, yb, bz, ry, bw / 2.0, 1, bd2));
      }

      // AC on a random subset, hanging under/beside the window
      if (chance(0.34)) {
        const [ax2, az2] = local(cx, cz, ry, lx + (chance(0.5) ? 0.55 : -0.55), d / 2 + 0.26);
        const ay = y + rnd(-0.75, 0.55);
        col.acs.push(mat(ax2, ay, az2, ry, 1, 1, 1));
        // grime streak under the AC
        if (chance(0.55)) {
          const [gx, gz] = local(cx, cz, ry, lx + (chance(0.5) ? 0.55 : -0.55), d / 2 + 0.02);
          col.grime.push(mat(gx, ay - rnd(0.8, 1.6), gz, ry, rnd(0.7, 1.3), rnd(1.2, 2.6), 1));
        }
      }
      if (chance(0.1)) {
        const [lx2, lz2] = local(cx, cz, ry, lx + rnd(-0.4, 0.4), d / 2 + 0.6);
        col.clothes.push(mat(lx2, y - 1.42, lz2, ry, rnd(0.28, 0.6), rnd(0.3, 0.5), 1));
      }
    }
  }

  // grime patches on the wall itself (weathered facade)
  if (opts.grime) {
    for (let i = 0; i < 3; i++) {
      const [gx, gz] = local(cx, cz, ry, rnd(-w / 2 + 1, w / 2 - 1), d / 2 + 0.015);
      col.grime.push(mat(gx, rnd(groundH, h - 1), gz, ry, rnd(1.5, 3.5), rnd(1.5, 4.0), 1));
    }
  }

  // ---------------- ground floor ----------------
  const g = opts.ground;
  if (g === 'wide') {
    const [sx, sz] = local(cx, cz, ry, 0, d / 2 + 0.02);
    const stype = pick(SHOP_TYPES);
    col.shops.push({ x: sx, z: sz, ry, w: Math.min(w - 0.8, 6.4), type: stype });
    const signW = Math.min(w - 1.0, rnd(3.6, 6.5));
    const [gx, gz] = local(cx, cz, ry, rnd(-(w - signW) / 2, (w - signW) / 2), d / 2 + 0.13);
    addSignQuad(col, gx, groundH - 0.78, gz, signW, 1.15, ry, signFor(stype));
    if (chance(0.6)) {
      const [ax, az] = local(cx, cz, ry, 0, d / 2 + 0.12);
      col.awnings.push(mat(ax, groundH - 1.75, az, ry, Math.max(0.45, (w - 1.4) / 4.2), 1, 1));
    }
  } else if (g === 'double' && w > 9) {
    const half = w / 2;
    for (const sgn of [-1, 1]) {
      const [sx, sz] = local(cx, cz, ry, sgn * half / 2, d / 2 + 0.02);
      const stype = pick(SHOP_TYPES);
      col.shops.push({ x: sx, z: sz, ry, w: Math.min(half - 0.9, 6.4), type: stype });
      const signW = Math.min(half - 0.8, rnd(2.8, 4.6));
      const [gx, gz] = local(cx, cz, ry, sgn * half / 2, d / 2 + 0.13);
      addSignQuad(col, gx, groundH - 0.78, gz, signW, 1.0, ry, signFor(stype));
      if (chance(0.5)) {
        const [ax, az] = local(cx, cz, ry, sgn * half / 2, d / 2 + 0.12);
        col.awnings.push(mat(ax, groundH - 1.75, az, ry, Math.max(0.4, (half - 1.6) / 4.2), 1, 1));
      }
    }
  } else {
    // residential entrance: door, steps, building number plate
    const [dx, dz] = local(cx, cz, ry, rnd(-w / 4, w / 4), d / 2 + 0.08);
    col.doors.push(mat(dx, groundH / 2 - 0.55, dz, ry, 1.35, groundH - 1.6, 1));
    const [px, pz] = local(cx, cz, ry, 0, d / 2 + 0.12);
    addSignQuad(col, px, groundH - 0.75, pz, Math.min(w - 1.2, 3.2), 0.8, ry, (Math.random() * SHOP_COUNT) | 0);
  }
}

export function buildBuildings(scene, blocks, wallTexes = []) {
  const col = new Collector();
  const L = 4.5;

  if (blocks && blocks.single) {
    // مبنى واحد بس لوضع الاختبار ?test=1
    buildOne(col, 0, 0, 12, 10, 0, {
      floors: 5, color: 0xd8c6a8, window: 'std', balcony: 'concrete', texIdx: 0, ground: 'wide', grime: true,
    });
  } else
  for (const b of blocks) {
    if (b.service) continue; // بلوك محجوز لخدمة (مسجد/مستشفى/…) — بيتبني في services.js
    const bx0 = b.x0 + L, bx1 = b.x1 - L, bz0 = b.z0 + L, bz1 = b.z1 - L;
    const bw = bx1 - bx0, bd = bz1 - bz0;
    if (bw < 8 || bd < 8) continue;
    const cx = (bx0 + bx1) / 2, cz = (bz0 + bz1) / 2;
    const distC = Math.hypot(cx, cz - 30);
    const downtown = distC < 260;
    const coastal = cz < -180;

    // one palette family per block, so districts read as areas
    const family = coastal ? pick(['white', 'cool', 'cream', 'pink'])
      : downtown ? pick(['warm', 'terracotta', 'cream', 'grey'])
        : pick(['warm', 'terracotta', 'pink', 'olive', 'cream']);
    const blockPalette = PALETTES[family];

    const sides = [
      { ry: 0, len: bw, ax: 'x', x: cx, z: bz1, dir: 1 },
      { ry: Math.PI, len: bw, ax: 'x', x: cx, z: bz0, dir: -1 },
      { ry: Math.PI / 2, len: bd, ax: 'z', x: bx1, z: cz, dir: 1 },
      { ry: -Math.PI / 2, len: bd, ax: 'z', x: bx0, z: cz, dir: -1 },
    ];

    for (const side of sides) {
      let t = 0;
      while (t < side.len - 4) {
        const lotW = Math.min(rnd(8.5, 17), side.len - t);
        if (lotW < 6) break;
        const depth = Math.min(rnd(11, 18), (side.ax === 'x' ? bd : bw) / 2 - 1);
        // strong height jumps between neighbours
        const heightRoll = Math.random();
        let floors;
        if (downtown) floors = heightRoll < 0.22 ? (rnd(9, 14) | 0) : heightRoll < 0.6 ? (rnd(4, 8) | 0) : (rnd(2, 4) | 0);
        else if (coastal) floors = heightRoll < 0.25 ? (rnd(7, 12) | 0) : heightRoll < 0.65 ? (rnd(4, 7) | 0) : (rnd(2, 4) | 0);
        else floors = heightRoll < 0.15 ? (rnd(7, 11) | 0) : heightRoll < 0.55 ? (rnd(3, 6) | 0) : (rnd(2, 4) | 0);

        let bx, bz;
        if (side.ax === 'x') {
          bx = side.x - side.len / 2 + t + lotW / 2;
          bz = side.z - side.dir * (depth / 2);
        } else {
          bz = side.z - side.len / 2 + t + lotW / 2;
          bx = side.x - side.dir * (depth / 2);
        }

        const modernB = chance(0.24);
        buildOne(col, bx, bz, side.ax === 'x' ? lotW : depth, side.ax === 'x' ? depth : lotW, side.ry, {
          floors: Math.max(2, floors),
          color: modernB ? pick(PALETTES.modern) : pick(blockPalette),
          window: modernB ? 'ribbon' : pick(WINDOW_TYPES),
          balcony: modernB ? 'none' : pick(BALCONY_TYPES), texIdx: wallTexIdx(),
          ground: pick(GROUND_TYPES),
          grime: modernB ? chance(0.22) : chance(0.55),
          style: modernB ? 'modern' : 'classic',
        });
        t += lotW + rnd(0.1, 1.1);
      }
    }

    if (bw > 34 && bd > 30 && chance(0.85)) {
      const iw = rnd(16, Math.min(30, bw - 22));
      const idd = rnd(14, Math.min(26, bd - 22));
      const ix = cx + rnd(-(bw - iw) / 2 + 6, (bw - iw) / 2 - 6);
      const iz = cz + rnd(-(bd - idd) / 2 + 6, (bd - idd) / 2 - 6);
      const modernI = chance(0.3);
      buildOne(col, ix, iz, iw, idd, 0, {
        floors: Math.max(2, (rnd(3, 8) | 0)),
        color: modernI ? pick(PALETTES.modern) : pick(blockPalette),
        window: modernI ? 'ribbon' : pick(WINDOW_TYPES),
        balcony: modernI ? 'none' : pick(BALCONY_TYPES), texIdx: wallTexIdx(),
        ground: 'residential',
        grime: modernI ? chance(0.25) : chance(0.6),
        style: modernI ? 'modern' : 'classic',
      });
    }
  }

  // ---------------- instanced meshes ----------------
  const group = new THREE.Group();
  group.name = 'buildings';

  const bodyGeo = new THREE.BoxGeometry(1, 1, 1);
  // real CC0 wall textures, tiled at real-world scale through the instance matrix
  const texList = wallTexes.length ? wallTexes : [wallTexture()];
  const bodyMats = texList.map((tex) => {
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.93, metalness: 0.02 });
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace(
        '#include <uv_vertex>',
        `#include <uv_vertex>
        #ifdef USE_INSTANCING
          vec3 wsc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vMapUv = uv * vec2(max(1.0, max(wsc.x, wsc.z) / 3.2), max(1.0, wsc.y / 3.2));
        #endif`,
      );
    };
    return m;
  });
  const bodyGroups = bodyMats.map(() => []);
  col.bodies.forEach((b, i) => bodyGroups[(b.t || 0) % bodyMats.length].push(b));
  bodyGroups.forEach((list, gi) => {
    if (!list.length) return;
    const bodies = new THREE.InstancedMesh(bodyGeo, bodyMats[gi], list.length);
    bodies.count = list.length;
    bodies.castShadow = true;
    bodies.receiveShadow = true;
    list.forEach((b, i) => { bodies.setMatrixAt(i, b.m); bodies.setColorAt(i, b.c); });
    bodies.instanceMatrix.needsUpdate = true;
    group.add(bodies);
  });

  // floor separation bands + darker window surrounds (plaster relief)
  for (const [list, opts2] of [[col.bands, { rough: 0.92, cast: false }], [col.surrounds, { rough: 0.9, cast: false }]]) {
    if (!list.length) continue;
    const m = new THREE.MeshStandardMaterial({ roughness: opts2.rough, metalness: 0.02 });
    const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), m, list.length);
    im.castShadow = opts2.cast;
    im.receiveShadow = true;
    list.forEach((b, i) => { im.setMatrixAt(i, b.m); im.setColorAt(i, b.c); });
    im.instanceMatrix.needsUpdate = true;
    group.add(im);
  }

  // windows, one instanced mesh per texture
  const winGeo = new THREE.PlaneGeometry(1, 1);
  const winTextures = {
    std: windowTexture(), small: windowSmallTexture(), wide: windowWideTexture(),
    shutter: windowShutterTexture(), mash: mashrabiyaTexture(), ribbon: windowWideTexture(),
  };
  // نوافذ بأربع حالات إضاءة: مطفية، خافتة، ساطعة، أبيض بارد
  const WIN_BUCKETS = [
    { em: 0x000000, base: 0.0, tint: 0xffffff },
    { em: 0xffb060, base: 0.55, tint: 0xf6e6cf },
    { em: 0xffc878, base: 1.55, tint: 0xfff2dc },
    { em: 0xbfd4ff, base: 1.25, tint: 0xe8f0ff },
  ];
  const winMats = [];
  const signMats = [];
  for (const key of Object.keys(winTextures)) {
    const list = col.windows[key];
    if (!list.length) continue;
    const buckets = [[], [], [], []];
    for (const mm of list) {
      const r = Math.random();
      const b = r < 0.36 ? 0 : r < 0.63 ? 1 : r < 0.9 ? 2 : 3;
      buckets[b].push(mm);
    }
    buckets.forEach((arr, bi) => {
      if (!arr.length) return;
      const spec = WIN_BUCKETS[bi];
      const m = new THREE.MeshStandardMaterial({ map: winTextures[key], roughness: 0.4, metalness: 0.12 });
      m.emissive = new THREE.Color(spec.em);
      m.emissiveMap = winTextures[key];
      m.emissiveIntensity = 0;
      m.color = new THREE.Color(spec.tint);
      winMats.push({ mat: m, base: spec.base });
      const im = new THREE.InstancedMesh(winGeo, m, arr.length);
      arr.forEach((mm, i) => im.setMatrixAt(i, mm));
      im.instanceMatrix.needsUpdate = true;
      group.add(im);
    });
  }

  // balconies
  const balconyGeo = (kind) => {
    const parts = [];
    if (kind === 'concrete') {
      const slab = new THREE.BoxGeometry(2.4, 0.16, 1.05); slab.translate(0, -0.05, 0); parts.push(slab);
      const par = new THREE.BoxGeometry(2.4, 0.62, 0.1); par.translate(0, 0.31, 0.48); parts.push(par);
      const rail = new THREE.BoxGeometry(2.44, 0.06, 0.14); rail.translate(0, 0.65, 0.48); parts.push(rail);
      const sl = new THREE.BoxGeometry(0.1, 0.62, 1.05); sl.translate(-1.15, 0.31, 0); parts.push(sl);
      const sr = new THREE.BoxGeometry(0.1, 0.62, 1.05); sr.translate(1.15, 0.31, 0); parts.push(sr);
    } else if (kind === 'iron') {
      const slab = new THREE.BoxGeometry(2.4, 0.14, 1.0); slab.translate(0, -0.05, 0); parts.push(slab);
      const front = new THREE.PlaneGeometry(2.4, 0.95); front.translate(0, 0.52, 0.5); parts.push(front);
      const sl = new THREE.PlaneGeometry(1.0, 0.95); sl.rotateY(Math.PI / 2); sl.translate(-1.2, 0.52, 0); parts.push(sl);
      const sr = new THREE.PlaneGeometry(1.0, 0.95); sr.rotateY(Math.PI / 2); sr.translate(1.2, 0.52, 0); parts.push(sr);
    } else if (kind === 'enclosed') {
      const slab = new THREE.BoxGeometry(2.4, 0.14, 1.15); parts.push(slab);
      const glass = new THREE.BoxGeometry(2.3, 1.5, 0.06); glass.translate(0, 0.85, 0.55); parts.push(glass);
      const g2 = new THREE.BoxGeometry(0.06, 1.5, 1.1); g2.translate(-1.12, 0.85, 0); parts.push(g2);
      const g3 = new THREE.BoxGeometry(0.06, 1.5, 1.1); g3.translate(1.12, 0.85, 0); parts.push(g3);
      const roof = new THREE.BoxGeometry(2.5, 0.1, 1.2); roof.translate(0, 1.6, 0); parts.push(roof);
    } else {
      // french: railing only
      const rail = new THREE.BoxGeometry(2.0, 0.85, 0.05); rail.translate(0, 0.42, 0); parts.push(rail);
      const top = new THREE.BoxGeometry(2.1, 0.06, 0.07); top.translate(0, 0.86, 0); parts.push(top);
    }
    return mergeGeometries(parts, false);
  };
  const balconyMats = {
    concrete: new THREE.MeshStandardMaterial({ color: 0xdedad0, roughness: 0.88 }),
    iron: new THREE.MeshStandardMaterial({ map: railingTexture(), alphaTest: 0.45, side: THREE.DoubleSide, color: 0xc3c8ce, roughness: 0.62, metalness: 0.08 }),
    enclosed: new THREE.MeshStandardMaterial({ color: 0x9fb4c0, roughness: 0.18, metalness: 0.35, transparent: true, opacity: 0.55 }),
    french: new THREE.MeshStandardMaterial({ color: 0x8b9196, roughness: 0.62, metalness: 0.08 }),
  };
  for (const kind of Object.keys(col.balconies)) {
    const list = col.balconies[kind];
    if (!list.length) continue;
    const im = new THREE.InstancedMesh(balconyGeo(kind), balconyMats[kind], list.length);
    im.castShadow = kind !== 'enclosed';
    im.userData.lod = 'detail';
    list.forEach((mm, i) => im.setMatrixAt(i, mm));
    im.instanceMatrix.needsUpdate = true;
    group.add(im);
  }

  // ACs
  const acParts = [new THREE.BoxGeometry(0.78, 0.56, 0.44)];
  const acGrill = new THREE.BoxGeometry(0.66, 0.44, 0.02); acGrill.translate(0, 0, 0.23); acParts.push(acGrill);
  const acs = new THREE.InstancedMesh(mergeGeometries(acParts, false),
    new THREE.MeshStandardMaterial({ color: 0xdedbd2, roughness: 0.7, metalness: 0.1 }), Math.max(1, col.acs.length));
  acs.count = col.acs.length;
  acs.userData.lod = 'detail';
  col.acs.forEach((m, i) => acs.setMatrixAt(i, m));
  acs.instanceMatrix.needsUpdate = true;
  group.add(acs);

  // water tanks
  const tanks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.55, 0.55, 1.25, 10),
    new THREE.MeshStandardMaterial({ color: 0x2b2f33, roughness: 0.75 }), Math.max(1, col.tanks.length));
  tanks.count = col.tanks.length;
  tanks.userData.lod = 'detail';
  tanks.castShadow = true;
  col.tanks.forEach((m, i) => tanks.setMatrixAt(i, m));
  tanks.instanceMatrix.needsUpdate = true;
  group.add(tanks);

  // satellite dishes
  const dishParts = [];
  const dishGeo = new THREE.SphereGeometry(0.42, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2.6);
  dishGeo.rotateX(Math.PI / 2.6);
  dishParts.push(dishGeo);
  const dishArm = new THREE.CylinderGeometry(0.03, 0.03, 0.7, 4); dishArm.translate(0, -0.35, 0); dishParts.push(dishArm);
  const dishes = new THREE.InstancedMesh(mergeGeometries(dishParts, false),
    new THREE.MeshStandardMaterial({ color: 0xd8d5cc, roughness: 0.7, metalness: 0.2 }), Math.max(1, col.dishes.length));
  dishes.count = col.dishes.length;
  dishes.userData.lod = 'detail';
  col.dishes.forEach((m, i) => dishes.setMatrixAt(i, m));
  dishes.instanceMatrix.needsUpdate = true;
  group.add(dishes);

  // antennas
  const antennas = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.03, 4.4, 4),
    new THREE.MeshStandardMaterial({ color: 0x4a4a4a, roughness: 0.6 }), Math.max(1, col.antennas.length));
  antennas.count = col.antennas.length;
  antennas.userData.lod = 'detail';
  col.antennas.forEach((m, i) => antennas.setMatrixAt(i, m));
  antennas.instanceMatrix.needsUpdate = true;
  group.add(antennas);

  // laundry
  const clothes = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1),
    new THREE.MeshStandardMaterial({ roughness: 0.9, side: THREE.DoubleSide }), Math.max(1, col.clothes.length));
  clothes.count = col.clothes.length;
  clothes.userData.lod = 'detail';
  const clColors = [0xb8563f, 0x46618c, 0xd8d2c4, 0x5d7f63, 0xc9b06a, 0x8a6f9c, 0x6f9aa0];
  col.clothes.forEach((m, i) => { clothes.setMatrixAt(i, m); clothes.setColorAt(i, new THREE.Color(pick(clColors))); });
  clothes.instanceMatrix.needsUpdate = true;
  group.add(clothes);


  // residential doors
  const doors = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x3a4a55, roughness: 0.6, metalness: 0.25 }), Math.max(1, col.doors.length));
  doors.count = col.doors.length;
  doors.userData.lod = 'detail';
  col.doors.forEach((m, i) => doors.setMatrixAt(i, m));
  doors.instanceMatrix.needsUpdate = true;
  group.add(doors);

  // awnings
  const awParts = [];
  const awPanel = new THREE.BoxGeometry(4.2, 0.07, 1.5);
  awPanel.rotateX(0.34);
  awPanel.translate(0, 0.0, 0.72);
  awParts.push(awPanel);
  const awFlap = new THREE.BoxGeometry(4.2, 0.3, 0.06);
  awFlap.translate(0, -0.32, 1.42);
  awParts.push(awFlap);
  const awGeo = mergeGeometries(awParts, false);
  const awnings = new THREE.InstancedMesh(awGeo, new THREE.MeshStandardMaterial({ roughness: 0.9 }), Math.max(1, col.awnings.length));
  awnings.count = col.awnings.length;
  awnings.userData.lod = 'detail';
  const awColors = [0x9d4033, 0x35604a, 0x2f5570, 0x9a6a2a, 0x6a4a70, 0xa05a33];
  col.awnings.forEach((m, i) => { awnings.setMatrixAt(i, m); awnings.setColorAt(i, new THREE.Color(pick(awColors))); });
  awnings.instanceMatrix.needsUpdate = true;
  awnings.castShadow = true;
  group.add(awnings);

  // grime streaks (transparent, no depth write)
  if (col.grime.length) {
    const gm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: grimeTexture(), transparent: true, opacity: 0.55, depthWrite: false, color: 0x6a5f52 }),
      col.grime.length);
    gm.userData.lod = 'detail';
    col.grime.forEach((m, i) => gm.setMatrixAt(i, m));
    gm.instanceMatrix.needsUpdate = true;
    group.add(gm);
  }

  // shop signs atlas
  if (col.signGeos.length) {
    const signGeo = mergeGeometries(col.signGeos, false);
    const signMat = new THREE.MeshStandardMaterial({
      map: signAtlas(), roughness: 0.55, metalness: 0.05,
      emissiveMap: signAtlas(), emissive: 0xffffff, emissiveIntensity: 0,
    });
    signMats.push(signMat);
    const signs = new THREE.Mesh(signGeo, signMat);
    group.add(signs);
  }

  group.userData.windowMats = winMats;
  group.userData.signMats = signMats;
  buildShops(scene, col.shops);
  scene.add(group);
  return {
    group,
    colliders: col.colliders,
    counts: {
      bodies: col.bodies.length,
      windows: Object.values(col.windows).reduce((a, l) => a + l.length, 0),
      balconies: Object.values(col.balconies).reduce((a, l) => a + l.length, 0),
      acs: col.acs.length, signs: col.signGeos.length, grime: col.grime.length,
    },
  };
}
