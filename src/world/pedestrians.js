import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as skeletonClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { LAYOUT, roadW, nearIntersection } from './roads.js';
import { BUILD } from '../build-info.js';
import { buildPed, animatePed } from './pedmodel.js';

/* ---------------- palettes ---------------- */
const THOBE = [0xf4f1e8, 0xe9e4d6, 0xdfe6ea, 0xd7d2c4, 0xc9d2d6, 0xefe6d2];
const SHIRT = [0x7f9fc4, 0xd8d2c4, 0xa8bcd0, 0xc4d0c8, 0xd9c0b0, 0x8fa2b8, 0xe0d8c8];
const TSHIRT = [0xd9534f, 0x3f7fbf, 0x4f9e7a, 0xe0a83c, 0x8a5aa8, 0xe4e4e4, 0x2f6f8f, 0xc4574f];
const SUIT = [0x2f3a48, 0x3c3c40, 0x4a4038, 0x2b3a33, 0x35393f];
const DRESS = [0xb04a6a, 0x6a4a8a, 0x3f7f8a, 0xc06a4a, 0x8a8ab0, 0xd0b040, 0x2f4a6a];
const ABAYA = [0x1f1f26, 0x2b2b33, 0x3a2f3f, 0x2a3a44, 0x4a3f3a, 0x5a4a52];
const HIJAB = [0x1c1c22, 0x2b3a5a, 0x6b3a4a, 0xd8cfc0, 0x8a6a4a, 0x3a5a4a, 0xb0a0c0, 0x4a4a52, 0xc9b8a8];
const HAIR = [0x1a1410, 0x241a12, 0x3a2a1a, 0x4a3a2a, 0x1f1a18];
const GREY = [0x9a9a96, 0xb8b4ac, 0xd0ccc4];
const CAPS = [0x2f4a6a, 0x8a2f2f, 0x3a3a3a, 0xd8d2c0, 0x2f6a4a];
const SKIN = [0xc79a6b, 0xb07b52, 0x8d5a3a, 0xe0b48a, 0x6b4326, 0xa87850];

// الشخصيات كلها مبنية في blender/chars2.py: ٦ أشكال، هيكل واحد ٧ عظام، ٤ كليبات،
// ميش واحد ومادة واحدة لكل شخصية (ألوان vertex colours).
const MODELS = [
  { url: 'assets/models/char-m1.glb?v=' + BUILD + '', clip: /^walk$/, gender: 'm' },
  { url: 'assets/models/char-m2.glb?v=' + BUILD + '', clip: /^walk$/, gender: 'm' },
  { url: 'assets/models/char-m3.glb?v=' + BUILD + '', clip: /^walk$/, gender: 'm' },
  { url: 'assets/models/char-f1.glb?v=' + BUILD + '', clip: /^walk$/, gender: 'f' },
  { url: 'assets/models/char-f2.glb?v=' + BUILD + '', clip: /^walk$/, gender: 'f' },
  { url: 'assets/models/char-f3.glb?v=' + BUILD + '', clip: /^walk$/, gender: 'f' },
];

/* silhouette for far pedestrians: 2 triangles instead of 11k */
let _billTex = null;
function billboardTexture() {
  if (_billTex) return _billTex;
  const W = 64, H = 128;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.clearRect(0, 0, W, H);
  x.fillStyle = '#ffffff';
  x.beginPath(); x.arc(W / 2, 19, 9.5, 0, Math.PI * 2); x.fill();
  x.beginPath();
  x.moveTo(W / 2 - 13, 33); x.lineTo(W / 2 + 13, 33);
  x.lineTo(W / 2 + 17, 98); x.lineTo(W / 2 - 17, 98);
  x.closePath(); x.fill();
  x.fillRect(W / 2 - 12, 98, 10, 28);
  x.fillRect(W / 2 + 2, 98, 10, 28);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  _billTex = t;
  return t;
}

const pick = (a) => a[(Math.random() * a.length) | 0];
const chance = (p) => Math.random() < p;

/* ---------------- headwear (built in metres, glued to the head bone) ---------------- */
function headwear(kind, color) {
  const g = new THREE.Group();
  const cloth = new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0.02 });

  if (kind === 'hijab') {
    const cap = new THREE.SphereGeometry(0.133, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62);
    cap.scale(1.02, 1.08, 1.1);
    g.add(new THREE.Mesh(cap, cloth));
    // drape around neck and shoulders, open at the face
    const drape = new THREE.CylinderGeometry(0.125, 0.215, 0.38, 18, 1, true, 0.95, Math.PI * 2 - 1.9);
    drape.translate(0, -0.2, -0.01);
    g.add(new THREE.Mesh(drape, cloth));
    // forehead band
    const band = new THREE.TorusGeometry(0.128, 0.016, 6, 18);
    band.rotateX(Math.PI / 2);
    band.translate(0, 0.035, 0);
    g.add(new THREE.Mesh(band, cloth));
  } else if (kind === 'hair') {
    const cap = new THREE.SphereGeometry(0.128, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.47);
    cap.scale(1.02, 1.0, 1.06);
    g.add(new THREE.Mesh(cap, cloth));
    const back = new THREE.SphereGeometry(0.1, 12, 10);
    back.scale(1.05, 1.5, 0.8);
    back.translate(0, -0.09, -0.055);
    g.add(new THREE.Mesh(back, cloth));
  } else if (kind === 'longhair') {
    const cap = new THREE.SphereGeometry(0.13, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);
    cap.scale(1.02, 1.02, 1.06);
    g.add(new THREE.Mesh(cap, cloth));
    const fall = new THREE.CylinderGeometry(0.115, 0.155, 0.42, 14, 1, true, 1.1, Math.PI * 2 - 2.2);
    fall.translate(0, -0.2, -0.02);
    g.add(new THREE.Mesh(fall, cloth));
  } else if (kind === 'cap') {
    const dome = new THREE.SphereGeometry(0.118, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
    g.add(new THREE.Mesh(dome, cloth));
    const brim = new THREE.CylinderGeometry(0.125, 0.125, 0.012, 14, 1, false, -1.1, 2.2);
    brim.translate(0, 0.012, 0.055);
    g.add(new THREE.Mesh(brim, cloth));
  } else if (kind === 'taqiyah') {
    const dome = new THREE.SphereGeometry(0.108, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.45);
    g.add(new THREE.Mesh(dome, cloth));
  }
  // beard / moustache for some men
  return g;
}

function beard(color) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0 });
  const jaw = new THREE.SphereGeometry(0.062, 12, 8);
  jaw.scale(1.15, 0.95, 0.75);
  jaw.translate(0, -0.062, 0.062);
  g.add(new THREE.Mesh(jaw, mat));
  return g;
}

/* ---------------- clothing shells (built in metres around the body) ---------------- */
function torsoShell(color) {
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.02 });
  const geo = new THREE.CylinderGeometry(0.205, 0.175, 0.52, 12, 1, false);
  geo.scale(1, 1, 0.72);
  geo.translate(0, 1.2, 0);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  return m;
}

function longGarment(color, top = 1.28) {
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0.02, side: THREE.DoubleSide });
  const h = top - 0.06;
  const geo = new THREE.CylinderGeometry(0.2, 0.27, h, 14, 1, true);
  geo.scale(1, 1, 0.78);
  geo.translate(0, 0.06 + h / 2, 0);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  return m;
}

/* ---------------- head bone lookup ---------------- */
function findHeadBone(root) {
  let best = null;
  root.traverse((o) => {
    if (!o.isBone) return;
    const n = o.name.toLowerCase();
    if (!n.includes('head')) return;
    if (n.includes('end')) return;
    best = o;
  });
  return best;
}

export async function buildPedestrians(scene, count = 32, origin = { x: 0, z: -160 }) {
  const loader = new GLTFLoader();
  const sources = [];
  for (const m of MODELS) {
    try {
      const gltf = await loader.loadAsync(m.url);
      const clip = (m.clip && gltf.animations.find((a) => m.clip.test(a.name))) || gltf.animations[0];
      if (!clip) continue;
      const box = new THREE.Box3().setFromObject(gltf.scene);
      const h = box.max.y - box.min.y;
      const norm = h > 0.01 ? 1.72 / h : 1;
      sources.push({ scene: gltf.scene, clip, scale: norm, gender: m.gender });
    } catch (e) {
      console.warn('ped model failed', m.url, e);
    }
  }
  const hasModel = false;   // المشاة بقوا موديل بالكود (وش وشعر وجزم) بدل موديلات الـ GLB المانيكن
  if (!hasModel) console.warn('pedestrians: no rigged models yet, billboards only');

  const group = new THREE.Group();
  group.name = 'pedestrians';
  scene.add(group);

  const peds = [];
  const bounds = { x0: origin.x - 165, x1: origin.x + 165, z0: origin.z - 150, z1: origin.z + 185 };

  for (let i = 0; i < count; i++) {
    const source = hasModel ? sources[i % sources.length] : { gender: i % 2 ? 'f' : 'm', scene: null, clip: null, scale: 1 };
    const female = source.gender === 'f';
    const m = hasModel ? skeletonClone(source.scene) : new THREE.Group();

    // --- look: clothing + headwear + build
    const age = chance(0.22) ? 'old' : chance(0.2) ? 'young' : 'adult';
    const clothing = female
      ? pick(['abaya', 'abaya', 'dress', 'shirt', 'hijabplain'])
      : pick(['thobe', 'thobe', 'shirt', 'tshirt', 'suit']);
    const headKind = female
      ? pick(['hijab', 'hijab', 'hijab', 'hijab', 'longhair', 'hair'])
      : pick(['hair', 'hair', 'hair', 'cap', 'taqiyah', 'bald']);

    let clothColor;
    if (clothing === 'thobe') clothColor = pick(THOBE);
    else if (clothing === 'abaya') clothColor = pick(ABAYA);
    else if (clothing === 'dress') clothColor = pick(DRESS);
    else if (clothing === 'shirt') clothColor = pick(SHIRT);
    else if (clothing === 'tshirt') clothColor = pick(TSHIRT);
    else if (clothing === 'suit') clothColor = pick(SUIT);
    else clothColor = pick(SHIRT);

    const headColor = headKind === 'hijab'
      ? pick(HIJAB)
      : age === 'old' ? pick(GREY) : headKind === 'cap' ? pick(CAPS) : pick(HAIR);

    m.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = false;   // المشاة مش بيلقوا ظل — باس الظل بيضاعف تكلفتهم
      o.receiveShadow = false;
      o.frustumCulled = true;
      if (!o.material) return;
      const mat = o.material.clone();
      // gentle tint only: the source texture carries skin + cloth detail
      // كان التلوين ٦٪ بس فكل المشاة طلعوا بيض — رفعناه عشان اللبس يبان بألوان مختلفة
      const base = new THREE.Color(clothColor);
      mat.color = new THREE.Color(0xffffff).lerp(base, 0.62);
      mat.roughness = 0.85;
      mat.metalness = 0.02;

      o.material = mat;
    });

    // --- موديل بالكود: وش + شعر + هدوم + جزم
    let legModel = null;
    if (!hasModel) {
      const hh = age === 'old' ? 1.60 + Math.random() * 0.06 : 1.63 + Math.random() * 0.22;
      const bb = 0.86 + Math.random() * 0.34;
      const hairKind = headKind === 'hair' ? (chance(0.3) ? 'short' : 'short') : headKind;
      // لون البنطلون لازم يختلف عن القميص، إلا لو اللبس ثوب/عباية/فستان (قطعة واحدة)
      const onePiece = clothing === 'thobe' || clothing === 'abaya' || clothing === 'dress' || clothing === 'hijabplain';
      // تباين مضمون بين القميص والبنطلون: نختار لون بنطلون بعيد في السطوع عن القميص
      const lum = (hex) => {
        const c = new THREE.Color(hex);
        return 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
      };
      const PANTS = [0x22283a, 0x3d4350, 0x6b6152, 0x9c8f74, 0x1b2330, 0x4a4038, 0xc9c3b4, 0x2f3b4a];
      let pantsColor = clothColor;
      if (!onePiece) {
        const shirtL = lum(clothColor);
        let best = PANTS[0], bestD = -1;
        for (const pc of PANTS) {
          const d = Math.abs(lum(pc) - shirtL);
          if (d > bestD) { bestD = d; best = pc; }
        }
        pantsColor = best;
      }
      legModel = buildPed(Math.random, {
        cloth: clothColor,
        pants: pantsColor,
        skin: pick(SKIN),
        hair: headColor,
        hairKind,
        h: hh,
        build: bb,
      });
      m.add(legModel);
    }

    // --- build (height / width / age)
    const heightScale = age === 'old' ? 0.92 + Math.random() * 0.05 : 0.95 + Math.random() * 0.11;
    const widthScale = 0.94 + Math.random() * 0.14;
    const norm = source.scale;
    // موديل الكود مبني بالمتر وبينوّع الطول والعرض من جواه — مفيش سكيل خارجي عليه
    if (hasModel) m.scale.set(norm * widthScale, norm * heightScale, norm * widthScale);

    // metre-space holder: local units equal metres regardless of source units
    const holder = new THREE.Group();
    holder.scale.setScalar(1 / (norm * heightScale));
    m.add(holder);

    // (الشخصيات بقت بلبسها من الموديل نفسه — مفيش ملابس مضافة بالكود)

    // --- head: headwear + optional beard, glued to the head bone
    m.updateMatrixWorld(true);
    const head = findHeadBone(m);
    if (head) {
      // small head-size variation for variety only (no extra meshes)
      const hs = 0.94 + Math.random() * 0.12;
      head.scale.multiplyScalar(hs);
    }

    const mixer = new THREE.AnimationMixer(m);
    let action = null;
    if (source.clip) {
      action = mixer.clipAction(source.clip);
      action.play();
      action.time = Math.random() * source.clip.duration;
      action.timeScale = age === 'old' ? 0.72 + Math.random() * 0.16 : 0.9 + Math.random() * 0.35;
    }

    // walk on a real sidewalk: along an avenue or along a street
    const alongAve = Math.random() < 0.55;
    const inset = 2.5 + Math.random() * 1.7;
    let alongX, fixed, start;
    if (alongAve) {
      const ax = LAYOUT.aveX[(Math.random() * LAYOUT.aveX.length) | 0];
      const side = Math.random() < 0.5 ? 1 : -1;
      fixed = ax + side * (LAYOUT.aveW / 2 + inset);
      start = origin.z + (Math.random() - 0.5) * 155;
      alongX = false;
    } else {
      const sz = LAYOUT.stZ[(Math.random() * LAYOUT.stZ.length) | 0];
      const side = Math.random() < 0.5 ? 1 : -1;
      fixed = sz + side * (roadW(sz) / 2 + inset);
      start = origin.x + (Math.random() - 0.5) * 175;
      alongX = true;
    }

    const ped = {
      obj: m,
      legModel,
      phase: Math.random() * 6.28,
      mixer,
      action,
      alongX,
      fixed,
      t: start,
      dir: Math.random() < 0.5 ? 1 : -1,
      speed: age === 'old' ? 0.7 + Math.random() * 0.3 : 1.0 + Math.random() * 0.55,
      bounds,
    };
    group.add(m);

    ped.bill = null;   // مفيش بيلبوردات مسطحة — كل المشاة موديلات 3D

    peds.push(ped);
  }

  const _q = new THREE.Quaternion();
  const _e = new THREE.Euler();

  function placeNear(p, c) {
    // drop the walker on the closest road sidewalk to the player
    let bestAve = LAYOUT.aveX[0], bd = 1e9;
    for (const ax of LAYOUT.aveX) {
      const d = Math.abs(ax - c.x);
      if (d < bd) { bd = d; bestAve = ax; }
    }
    let bestSt = LAYOUT.stZ[0]; let bd2 = 1e9;
    for (const sz of LAYOUT.stZ) {
      const d = Math.abs(sz - c.z);
      if (d < bd2) { bd2 = d; bestSt = sz; }
    }
    const inset = 2.5 + Math.random() * 1.7;
    if (Math.random() < 0.55 || bd2 > 140) {
      p.alongX = false;
      p.fixed = bestAve + (Math.random() < 0.5 ? 1 : -1) * (LAYOUT.aveW / 2 + inset);
      p.t = c.z + (Math.random() - 0.5) * 130;
    } else {
      p.alongX = true;
      p.fixed = bestSt + (Math.random() < 0.5 ? 1 : -1) * (roadW(bestSt) / 2 + inset);
      p.t = c.x + (Math.random() - 0.5) * 130;
    }
    // never spawn inside a crossing
    for (let k = 0; k < 12; k++) {
      const sx = p.alongX ? p.t : p.fixed;
      const sz = p.alongX ? p.fixed : p.t;
      if (!nearIntersection(sx, sz, 9)) break;
      p.t += (Math.random() < 0.5 ? -1 : 1) * (12 + Math.random() * 20);
    }
  }


  // شبكة أمان أخيرة: مفيش ماشي جوه أي طريق. لو لقيناه جوه طريق نزقّه لأقرب رصيف.
  function sidewalkFix(x, z) {
    for (const ax of LAYOUT.aveX) {
      const hw = LAYOUT.aveW / 2 + 0.9;
      if (Math.abs(x - ax) < hw) x = ax + (Math.sign(x - ax) || 1) * hw;
    }
    for (const sz of LAYOUT.stZ) {
      const hw = roadW(sz) / 2 + 0.9;
      if (Math.abs(z - sz) < hw) z = sz + (Math.sign(z - sz) || 1) * hw;
    }
    return { x, z };
  }

  function update(dt, player) {
    for (const p of peds) {
      const prevT = p.t;
      p.t += p.dir * p.speed * dt;
      const lim = p.alongX ? [p.bounds.x0, p.bounds.x1] : [p.bounds.z0, p.bounds.z1];
      if (p.t > lim[1]) { p.t = lim[1]; p.dir = -1; }
      if (p.t < lim[0]) { p.t = lim[0]; p.dir = 1; }

      let x = p.alongX ? p.t : p.fixed;
      let z = p.alongX ? p.fixed : p.t;
      // المشاة على الرصيف بس: ممنوع يدخلوا تقاطع أو نص الشارع
      if (nearIntersection(x, z, 7)) {
        p.dir = -p.dir;
        // step clear of the crossing instead of jittering on its edge
        for (let k = 0; k < 40; k++) {
          p.t += p.dir * 2.5;
          const tx = p.alongX ? p.t : p.fixed;
          const tz = p.alongX ? p.fixed : p.t;
          if (!nearIntersection(tx, tz, 7)) break;
        }
        x = p.alongX ? p.t : p.fixed;
        z = p.alongX ? p.fixed : p.t;
      }
      // ولو مساره جوه الطريق، نزقّه لحد الرصيف
      if (!p.alongX) {
        let ax = LAYOUT.aveX[0], bd = 1e9;
        for (const v of LAYOUT.aveX) { const d = Math.abs(x - v); if (d < bd) { bd = d; ax = v; } }
        const minOff = LAYOUT.aveW / 2 + 1.0;
        if (bd < minOff) { p.fixed = ax + (Math.sign(x - ax) || 1) * minOff; x = p.fixed; }
      } else {
        let sz = LAYOUT.stZ[0], bd = 1e9;
        for (const v of LAYOUT.stZ) { const d = Math.abs(z - v); if (d < bd) { bd = d; sz = v; } }
        const minOff = roadW(sz) / 2 + 1.0;
        if (bd < minOff) { p.fixed = sz + (Math.sign(z - sz) || 1) * minOff; z = p.fixed; }
      }
      // وآخر حاجة: لو لسه جوه طريق بأي شكل، نرجّعه للرصيف
      const safe = sidewalkFix(x, z);
      if (safe.x !== x || safe.z !== z) {
        x = safe.x; z = safe.z;
        if (p.alongX) { p.t = x; p.fixed = z; } else { p.fixed = x; p.t = z; }
      }
      p.obj.position.set(x, 0.16, z);

      if (player) {
        const dx = x - player.x, dz = z - player.z;
        if (dx * dx + dz * dz > 130 * 130) placeNear(p, player);
      }

      const yaw = p.alongX
        ? (p.dir > 0 ? Math.PI / 2 : -Math.PI / 2)
        : (p.dir > 0 ? 0 : Math.PI);
      _e.set(0, yaw, 0);
      _q.setFromEuler(_e);
      p.obj.quaternion.copy(_q);
      if (p.action) p.mixer.update(dt);
      if (p.legModel) {
        p.phase += dt * (2.2 + p.speed * 2.1);
        animatePed(p.legModel, p.phase, p.speed);
      }
    }

    // LOD: أقرب ٨ بس بالموديل الكامل، الباقي بيلبورد، والأبعد من ٨٠ متر يتشال
    if (player) {
      for (const p of peds) {
        const dx = p.obj.position.x - player.x, dz = p.obj.position.z - player.z;
        p.d2 = dx * dx + dz * dz;
        if (p.bill) p.bill.position.set(p.obj.position.x, 0.16 + 0.88, p.obj.position.z);
      }
      for (const p of peds) {
        const vis = p.d2 < 58 * 58;
        if (p.obj.visible !== vis) p.obj.visible = vis;
        // stop skinning work for anyone the player cannot read at this distance
        if (p.action) p.action.paused = p.d2 > 40 * 40;
      }
    }
  }

  update(0.016);
  // layout مكشوف عشان نتأكد إن كل المشاة على الرصيف فعلاً
  return { group, peds, update, layout: { aveX: LAYOUT.aveX.slice(), aveW: LAYOUT.aveW, stZ: LAYOUT.stZ.slice(), roadW } };
}
