// موديل مشاة بالكود بمقاسات حقيقية بالمتر (طول ١٧٥ سم كأساس، بيتدرّج لطول الشخص):
// راس ٢٣ طول/١٦ عرض/٢٠ عمق، رقبة ٥، جسم ٥٥ (كتف ٤٢، وسط ٣٢، حوض ٣٤)،
// رجلين ٩٠ (فخذ ٤٥ + ساق ٤٠ + قدم ٥)، دراع (عضد ٣٠ + ساعد ٢٥ + إيد ١٦).
// كل جزء متوصل باللي جنبه (أنابيب مفرغة بتتداخل جوه الجسم) — مفيش قطع معلّقة.
// الجسم ميش واحد بألوان في الـ vertices، والرجلين ميشين منفصلين عشان المشي.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const DARK = 0x24211e;
const MOUTH = 0x8a4a42;
const WHITE = 0xf6f2ea;

function paint(geo, color) {
  const c = new THREE.Color(color);
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  for (const name of Object.keys(geo.attributes)) {
    if (!['position', 'normal', 'uv', 'color'].includes(name)) geo.deleteAttribute(name);
  }
  if (!geo.attributes.uv) geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  return geo;
}

/**
 * أنبوب مغلق من حلقات. كل حلقة {y, x?, z?, rx, rz} — نصف قطر في X و Z.
 * الشكل متواصل: مفيش فاصل بين الحلقات، والأطراف مسدودة.
 */
function tube(rings, seg, color) {
  const R = rings.length;
  const pos = [];
  const idx = [];
  for (let i = 0; i < R; i++) {
    const r = rings[i];
    const cx = r.x || 0, cz = r.z || 0;
    for (let j = 0; j < seg; j++) {
      const a = (j / seg) * Math.PI * 2;
      pos.push(cx + Math.cos(a) * r.rx, r.y, cz + Math.sin(a) * r.rz);
    }
  }
  for (let i = 0; i < R - 1; i++) {
    for (let j = 0; j < seg; j++) {
      const a = i * seg + j;
      const b = i * seg + ((j + 1) % seg);
      const c = (i + 1) * seg + j;
      const d = (i + 1) * seg + ((j + 1) % seg);
      idx.push(a, c, b, b, c, d);
    }
  }
  // أطراف مسدودة (مروحة)
  const first = rings[0], last = rings[R - 1];
  const cTop = pos.length / 3; pos.push(first.x || 0, first.y, first.z || 0);
  const cBot = pos.length / 3; pos.push(last.x || 0, last.y, last.z || 0);
  for (let j = 0; j < seg; j++) {
    idx.push(cTop, (j + 1) % seg, j);
    const base = (R - 1) * seg;
    idx.push(cBot, base + j, base + ((j + 1) % seg));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return paint(g, color);
}

function box(w, h, d, x, y, z, color, rot) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rot) { g.rotateX(rot[0] || 0); g.rotateY(rot[1] || 0); g.rotateZ(rot[2] || 0); }
  g.translate(x, y, z);
  return paint(g, color);
}

function ball(r, x, y, z, color, sx = 1, sy = 1, sz = 1) {
  const g = new THREE.SphereGeometry(r, 12, 9);
  g.scale(sx, sy, sz);
  g.translate(x, y, z);
  return paint(g, color);
}

const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.02 });

// مقاسات أساسية لطول ١٧٥ سم
const LEG = 0.90;        // من الورك للأرض
const TORSO = 0.55;      // كتف ← ورك
const NECK = 0.05;
const HEAD_H = 0.23, HEAD_W = 0.16, HEAD_D = 0.20;

export function buildPed(rng, look) {
  const { cloth, skin, hair, hairKind, h = 1.75, build = 1 } = look;
  const g = new THREE.Group();
  const body = [];

  const hipY = LEG;
  const shoulderY = hipY + TORSO;
  const neckTop = shoulderY + NECK;
  const headY = neckTop + HEAD_H / 2;       // مركز الراس
  const s = h / 1.75;                        // تدرّج الطول
  const b = build;                           // عرض الجسم

  // ===== الجسم: حوض ← وسط ← صدر ← كتف (أنبوب واحد متواصل)
  const halfShoulder = 0.21 * b, halfWaist = 0.16 * b, halfHip = 0.17 * b;
  body.push(tube([
    { y: hipY - 0.04, rx: halfHip * 0.96, rz: 0.105 * b },
    { y: hipY + 0.05, rx: halfHip, rz: 0.108 * b },
    { y: hipY + 0.14, rx: halfWaist, rz: 0.100 * b },   // وسط أضيق
    { y: hipY + 0.30, rx: halfWaist + 0.022 * b, rz: 0.106 * b },
    { y: hipY + 0.45, rx: halfShoulder * 0.95, rz: 0.112 * b },
    { y: shoulderY, rx: halfShoulder, rz: 0.108 * b },
    { y: shoulderY + 0.03, rx: halfShoulder * 0.72, rz: 0.088 * b }, // الكتف بيتقوّس للرقبة
  ], 14, cloth));

  // ===== رقبة (جوّه الجسم وجوّه الراس — متوصلة)
  body.push(tube([
    { y: shoulderY + 0.01, rx: 0.055, rz: 0.055 },
    { y: neckTop + 0.02, rx: 0.048, rz: 0.048 },
  ], 10, skin));

  // ===== الراس: جمجمة بلون البشرة، أبعادها ١٦×٢٣×٢٠
  const skull = new THREE.SphereGeometry(0.1, 16, 12);
  skull.scale(HEAD_W / 2 / 0.1, HEAD_H / 2 / 0.1, HEAD_D / 2 / 0.1);
  skull.translate(0, headY, 0.004);
  body.push(paint(skull, skin));
  // فك/ذقن يكمّل الشكل (متوصل بالجمجمة)
  body.push(tube([
    { y: headY - 0.03, rx: 0.062, rz: 0.072, z: 0.006 },
    { y: headY - 0.085, rx: 0.050, rz: 0.058, z: 0.004 },
    { y: headY - 0.115, rx: 0.030, rz: 0.036, z: 0.004 },
  ], 12, skin));

  // ===== الوش: عينين على نص ارتفاع الراس، المسافة بينهم بعرض عين
  const eyeX = 0.031, eyeY = headY, eyeZ = 0.079;
  for (const sx of [-1, 1]) {
    body.push(ball(0.0145, sx * eyeX, eyeY, eyeZ, WHITE, 1, 0.85, 0.7));
    body.push(ball(0.0072, sx * eyeX, eyeY, eyeZ + 0.008, 0x2a1f18, 1, 1, 0.7));
    // حاجب
    body.push(box(0.036, 0.008, 0.012, sx * eyeX, eyeY + 0.028, 0.086, hair, [0, 0, sx * 0.10]));
    // ودن
    body.push(ball(0.018, sx * 0.079, headY - 0.005, -0.002, skin, 0.45, 1, 0.8));
  }
  // أنف: بارز ٢ سم عن الوش
  body.push(tube([
    { y: headY + 0.020, rx: 0.010, rz: 0.010, z: 0.090 },
    { y: headY - 0.006, rx: 0.013, rz: 0.018, z: 0.098 },
    { y: headY - 0.030, rx: 0.015, rz: 0.020, z: 0.099 },
  ], 8, skin));
  // بق خط
  body.push(box(0.032, 0.007, 0.008, 0, headY - 0.062, 0.090, MOUTH));

  // ===== شعر / طرحة / كاب — بيلف حوالين الجمجمة من فوق ومن ورا، ومش بيغطي الوش
  const hairZ = -0.028, hairY = headY + 0.010;
  if (hairKind === 'hijab') {
    // طرحة: غطا فوق ومن ورا + طرف بينزل على الكتف
    const hg = new THREE.SphereGeometry(0.1, 16, 12);
    hg.scale(0.086 / 0.1, 0.128 / 0.1, 0.108 / 0.1);
    hg.translate(0, hairY + 0.004, -0.030);
    body.push(paint(hg, hair));
    body.push(tube([
      { y: neckTop - 0.02, rx: 0.088, rz: 0.098, z: -0.020 },
      { y: shoulderY - 0.05, rx: 0.098, rz: 0.104, z: -0.036 },
      { y: shoulderY - 0.14, rx: 0.104, rz: 0.100, z: -0.044 },
    ], 12, hair));
  } else if (hairKind === 'cap') {
    const cg = new THREE.SphereGeometry(0.1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    cg.scale(0.084 / 0.1, 0.128 / 0.1, 0.106 / 0.1);
    cg.translate(0, hairY + 0.008, -0.004);
    body.push(paint(cg, hair));
    body.push(box(0.17, 0.014, 0.085, 0, hairY + 0.030, 0.086, hair, [-0.06, 0, 0])); // كوزة الكاب
  } else if (hairKind === 'taqiyah') {
    const cg = new THREE.SphereGeometry(0.1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
    cg.scale(0.083 / 0.1, 0.126 / 0.1, 0.105 / 0.1);
    cg.translate(0, hairY + 0.012, -0.006);
    body.push(paint(cg, hair));
  } else if (hairKind === 'bald') {
    /* راس أصلع — مفيش شعر */
  } else {
    // شعر: كتلة فوق ومن ورا بحواف مختلفة
    const hg = new THREE.SphereGeometry(0.1, 14, 11);
    const len = hairKind === 'longhair' ? 0.075 : 0.0;
    hg.scale(0.085 / 0.1, (0.126 + len) / 0.1, 0.107 / 0.1);
    hg.translate(0, hairY + 0.004, hairZ);
    body.push(paint(hg, hair));
    if (len > 0) {
      body.push(tube([
        { y: headY - 0.02, rx: 0.086, rz: 0.098, z: -0.026 },
        { y: neckTop - 0.10, rx: 0.078, rz: 0.086, z: -0.036 },
      ], 12, hair));
    }
  }

  // ===== الدراعات: كتف كورة متوصلة بالجسم + عضد ٣٠ + ساعد ٢٥ + إيد ١٦
  for (const sx of [-1, 1]) {
    const ax = sx * (halfShoulder - 0.035);
    // كورة الكتف (نصف قطر صغير — مش كورة بارزة)
    body.push(ball(0.062, sx * (halfShoulder - 0.030), shoulderY - 0.015, 0, cloth, 1, 0.92, 1));
    body.push(tube([
      { y: shoulderY + 0.010, x: ax, rx: 0.060, rz: 0.062 },
      { y: shoulderY - 0.10, x: ax + sx * 0.012, rx: 0.056, rz: 0.058 },
      { y: shoulderY - 0.28, x: ax + sx * 0.026, rx: 0.048, rz: 0.050 },  // كوع
      { y: shoulderY - 0.34, x: ax + sx * 0.030, z: 0.006, rx: 0.046, rz: 0.048 },
      { y: shoulderY - 0.50, x: ax + sx * 0.036, z: 0.014, rx: 0.040, rz: 0.042 }, // رسغ
    ], 10, cloth));
    // إيد: راحة + صوابع كتلة واحدة مدببة
    const hx = ax + sx * 0.038, hy = shoulderY - 0.52, hz = 0.016;
    body.push(tube([
      { y: hy + 0.02, x: hx, z: hz, rx: 0.038, rz: 0.030 },
      { y: hy - 0.06, x: hx, z: hz + 0.004, rx: 0.040, rz: 0.026 },
      { y: hy - 0.13, x: hx, z: hz + 0.006, rx: 0.032, rz: 0.020 },
      { y: hy - 0.17, x: hx, z: hz + 0.008, rx: 0.018, rz: 0.012 },
    ], 8, skin));
  }

  const bodyGeo = mergeGeometries(body, false);
  const mesh = new THREE.Mesh(bodyGeo, mat);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  g.add(mesh);

  // ===== رجلين: فخذ ٤٥ + ساق ٤٠، كل واحدة أنبوب متواصل + جزم
  const legs = [];
  for (const sx of [-1, 1]) {
    const parts = [];
    const lx = sx * 0.088 * b;
    parts.push(tube([
      { y: 0.02, x: lx, rx: 0.082 * b, rz: 0.084 * b },      // جوّه الحوض
      { y: -0.10, x: lx, rx: 0.076 * b, rz: 0.078 * b },
      { y: -0.40, x: lx, rx: 0.062 * b, rz: 0.064 * b },     // ركبة
      { y: -0.55, x: lx, rx: 0.058 * b, rz: 0.058 * b },
      { y: -0.80, x: lx, rx: 0.042 * b, rz: 0.044 * b },     // كاحل
      { y: -0.87, x: lx, rx: 0.040 * b, rz: 0.042 * b },
    ], 10, cloth));
    // جزم: نعل + وش قدامي مدبب (مش مكعب)
    parts.push(box(0.098 * b, 0.030, 0.255, lx, -0.878, 0.045, DARK));
    parts.push(tube([
      { y: -0.845, x: lx, z: 0.010, rx: 0.048 * b, rz: 0.055 },
      { y: -0.868, x: lx, z: 0.045, rx: 0.050 * b, rz: 0.075 },
      { y: -0.878, x: lx, z: 0.085, rx: 0.046 * b, rz: 0.070 },
    ], 8, DARK));
    const lg = mergeGeometries(parts, false);
    const lm = new THREE.Mesh(lg, mat);
    lm.castShadow = false;
    lm.position.set(0, hipY, 0);
    g.add(lm);
    legs.push(lm);
  }

  g.scale.setScalar(s);
  g.userData.legs = legs;
  g.userData.hipY = hipY * s;
  g.userData.height = h;
  return g;
}

export function animatePed(g, phase, speed) {
  const legs = g.userData.legs;
  if (!legs) return;
  const amp = Math.min(0.55, 0.18 + speed * 0.20);
  const a = Math.sin(phase);
  legs[0].rotation.x = a * amp;
  legs[1].rotation.x = -a * amp;
}
