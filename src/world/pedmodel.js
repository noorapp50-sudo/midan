// موديل مشاة بالكود — مقاسات حقيقية بالمتر لطول ١٧٥ سم، بيتدرّج لطول الشخص.
// راس ٢٣×١٦×٢٠، رقبة ٥، جسم ٥٥ (كتف ٤٢ ← وسط ٢٨ ← حوض ٣٤)، رجلين ٩٠ (فخذ ٤٥ + ساق ٤٠ + قدم ٥)،
// دراع: عضد ٣٠ + ساعد ٢٥ + إيد ١٨، والإيد بتنزل بره الجسم (فرجة عند الإبط) وتخلص عند نص الفخذ.
// الجسم كله ميش واحد بألوان في الـ vertices، والرجلين ميشين منفصلين عشان المشي.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const DARK = 0x22201e;
const SOLE = 0x14120f;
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

/** أنبوب مغلق من حلقات: {y, x?, z?, rx, rz} — rx/rz نصف العرض في X و Z. */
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

// الأساس لطول ١٧٥ سم
const HIP = 0.91;          // ٥٢٪ من ١٧٥
const KNEE = 0.49;         // ٢٨٪
const ANKLE = 0.07;        // ٤٪
const SHOULDER = 1.44;     // ٨٢٪
const NECK_TOP = 1.545;    // تحت الفك — ٥ سم رقبة ظاهرة فوق فتحة القميص
const HEAD_H = 0.250, HEAD_W = 0.180, HEAD_D = 0.220;

export function buildPed(rng, look) {
  const { cloth, pants, skin, hair, hairKind, h = 1.75, build = 1 } = look;
  const bentArm = rng() < 0.5 ? -1 : 1;   // دراع واحدة بتتني شوية
  const stance = 0.10 + rng() * 0.10;      // رجل قدام ورجل ورا
  const trouser = pants || cloth;
  const g = new THREE.Group();
  const body = [];
  const b = build;

  const headY = 1.625;   // قمة الراس ١٫٧٥، وقاعدتها ١٫٥٠

  // ===== الجسم: حوض ← وسط ضيق ← صدر ← كتف، ثم منحدر للرقبة
  body.push(tube([
    { y: HIP - 0.07, rx: 0.166 * b, rz: 0.106 * b },
    { y: HIP, rx: 0.178 * b, rz: 0.112 * b },              // حوض ٥٢٪
    { y: 1.000, rx: 0.160 * b, rz: 0.102 * b },
    { y: 1.085, rx: 0.145 * b, rz: 0.094 * b },            // وسط ٦٢٪ (٣٠ سم)
    { y: 1.200, rx: 0.166 * b, rz: 0.104 * b },
    { y: 1.312, rx: 0.185 * b, rz: 0.112 * b },            // صدر ٧٥٪
    { y: SHOULDER - 0.02, rx: 0.196 * b, rz: 0.108 * b },  // كتف ٣٩ سم
    { y: SHOULDER + 0.015, rx: 0.172 * b, rz: 0.100 * b },
    { y: SHOULDER + 0.040, rx: 0.132 * b, rz: 0.090 * b }, // منحدر ٣٥°
    { y: SHOULDER + 0.058, rx: 0.080 * b, rz: 0.076 * b }, // فتحة الرقبة
  ], 16, cloth));

  // ===== رقبة ظاهرة ٥ سم
  body.push(tube([
    { y: SHOULDER + 0.02, rx: 0.058, rz: 0.056 },
    { y: NECK_TOP + 0.005, rx: 0.050, rz: 0.050 },
  ], 10, skin));

  // ===== الراس
  const skull = new THREE.SphereGeometry(0.1, 16, 12);
  skull.scale(HEAD_W / 2 / 0.1, HEAD_H / 2 / 0.1, HEAD_D / 2 / 0.1);
  skull.translate(0, headY, 0.004);
  body.push(paint(skull, skin));
  body.push(tube([
    { y: headY - 0.03, rx: 0.062, rz: 0.072, z: 0.006 },
    { y: headY - 0.085, rx: 0.050, rz: 0.058, z: 0.004 },
    { y: headY - 0.115, rx: 0.030, rz: 0.036, z: 0.004 },
  ], 12, skin));

  // ===== الوش
  const eyeX = 0.033, eyeY = headY + 0.004, eyeZ = 0.107;
  for (const sx of [-1, 1]) {
    body.push(ball(0.0145, sx * eyeX, eyeY, eyeZ, WHITE, 1, 0.82, 0.5));
    body.push(ball(0.0098, sx * eyeX, eyeY, eyeZ + 0.004, 0x1d1510, 1, 1, 0.55));
    body.push(box(0.052, 0.016, 0.018, sx * eyeX, eyeY + 0.036, 0.112, hair, [0, 0, sx * 0.14]));
    body.push(box(0.050, 0.008, 0.006, sx * eyeX, eyeY + 0.024, 0.111, 0x000000));
    body.push(ball(0.021, sx * 0.083, headY - 0.006, 0.006, skin, 0.5, 1, 0.85));
  }
  body.push(tube([
    { y: headY + 0.030, rx: 0.013, rz: 0.013, z: 0.110 },
    { y: headY - 0.002, rx: 0.017, rz: 0.024, z: 0.121 },
    { y: headY - 0.034, rx: 0.019, rz: 0.026, z: 0.121 },
  ], 8, skin));
  body.push(box(0.046, 0.011, 0.012, 0, headY - 0.068, 0.114, MOUTH));

  // ===== شعر / طرحة / كاب
  const hairY = headY + 0.014, hairZ = -0.036;
  if (hairKind === 'hijab') {
    const hg = new THREE.SphereGeometry(0.1, 16, 12);
    hg.scale(0.086 / 0.1, 0.128 / 0.1, 0.108 / 0.1);
    hg.translate(0, hairY + 0.004, -0.030);
    body.push(paint(hg, hair));
    body.push(tube([
      { y: NECK_TOP - 0.02, rx: 0.090, rz: 0.098, z: -0.020 },
      { y: SHOULDER - 0.06, rx: 0.100, rz: 0.104, z: -0.038 },
      { y: SHOULDER - 0.16, rx: 0.106, rz: 0.100, z: -0.048 },
    ], 12, hair));
  } else if (hairKind === 'cap') {
    const cg = new THREE.SphereGeometry(0.1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    cg.scale(0.084 / 0.1, 0.128 / 0.1, 0.106 / 0.1);
    cg.translate(0, hairY + 0.008, -0.004);
    body.push(paint(cg, hair));
    body.push(box(0.17, 0.014, 0.085, 0, hairY + 0.030, 0.086, hair, [-0.06, 0, 0]));
  } else if (hairKind === 'taqiyah') {
    const cg = new THREE.SphereGeometry(0.1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
    cg.scale(0.083 / 0.1, 0.126 / 0.1, 0.105 / 0.1);
    cg.translate(0, hairY + 0.012, -0.006);
    body.push(paint(cg, hair));
  } else if (hairKind === 'bald') {
    /* أصلع */
  } else {
    const len = hairKind === 'longhair' ? 0.075 : 0.0;
    const hg = new THREE.SphereGeometry(0.1, 14, 11);
    hg.scale(0.084 / 0.1, (0.122 + len) / 0.1, 0.104 / 0.1);
    hg.translate(0, hairY + 0.006, hairZ);
    body.push(paint(hg, hair));
    // صدغين نازلين قدام الودان عشان خط الشعر ما يبقاش خوذة
    for (const sx of [-1, 1]) {
      body.push(ball(0.026, sx * 0.074, headY + 0.030, -0.010, hair, 0.55, 1.15, 0.75));
    }
    if (len > 0) {
      body.push(tube([
        { y: headY - 0.02, rx: 0.086, rz: 0.098, z: -0.026 },
        { y: NECK_TOP - 0.10, rx: 0.078, rz: 0.086, z: -0.036 },
      ], 12, hair));
    }
  }

  // ===== الدراعات: بتنزل بره الجسم (فرجة عند الإبط) والعضد باين
  for (const sx of [-1, 1]) {
    const jointX = sx * 0.140 * b;            // جوّه الكتف
    const elbowX = sx * 0.196 * b;
    const wristX = sx * 0.192 * b;
    // كم القماش: من فوق الكتف لحد نص الساعد
    body.push(tube([
      { y: SHOULDER - 0.010, x: sx * 0.132 * b, rx: 0.074, rz: 0.076 },   // تحت الكتف
      { y: SHOULDER - 0.045, x: sx * 0.175 * b, rx: 0.064, rz: 0.066 },
      { y: SHOULDER - 0.120, x: elbowX * 0.92, rx: 0.055, rz: 0.057 },
      { y: SHOULDER - 0.300, x: elbowX, rx: 0.045, rz: 0.047 },       // مرفق (١٫١٤)
      { y: SHOULDER - 0.430, x: elbowX + sx * 0.006, z: 0.008, rx: 0.043, rz: 0.045 }, // نص الساعد
    ], 10, cloth));
    // الساعد + الإيد: بشرة، لحد نص الفخذ
    body.push(tube([
      { y: SHOULDER - 0.415, x: elbowX + sx * 0.005, z: 0.008 + (sx === bentArm ? 0.05 : 0), rx: 0.042, rz: 0.044 },
      { y: SHOULDER - 0.545, x: wristX, z: 0.014 + (sx === bentArm ? 0.10 : 0), rx: 0.031, rz: 0.030 },  // رسغ ٠٫٨٩٥
      { y: SHOULDER - 0.585, x: wristX + sx * 0.002, z: 0.016, rx: 0.036, rz: 0.019 }, // كف
      { y: SHOULDER - 0.660, x: wristX + sx * 0.003, z: 0.018, rx: 0.038, rz: 0.018 },
      { y: SHOULDER - 0.700, x: wristX + sx * 0.004, z: 0.019, rx: 0.034, rz: 0.016 }, // صوابع
      { y: SHOULDER - 0.728, x: wristX + sx * 0.004, z: 0.020, rx: 0.026, rz: 0.013 },
    ], 10, skin));
    // إبهام على الجنب الداخلي
    body.push(tube([
      { y: SHOULDER - 0.575, x: wristX - sx * 0.030, z: 0.022, rx: 0.014, rz: 0.014 },
      { y: SHOULDER - 0.625, x: wristX - sx * 0.034, z: 0.030, rx: 0.013, rz: 0.013 },
      { y: SHOULDER - 0.660, x: wristX - sx * 0.032, z: 0.036, rx: 0.010, rz: 0.010 },
    ], 6, skin));
  }

  const bodyGeo = mergeGeometries(body, false);
  const mesh = new THREE.Mesh(bodyGeo, mat);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  g.add(mesh);

  // ===== الرجلين: منفصلتين بفرجة ٥ سم، فخذ وساق وركبة وجزم متوصل
  const legs = [];
  for (const sx of [-1, 1]) {
    const parts = [];
    const lx = sx * 0.100 * b;
    parts.push(tube([
      { y: 0.03, x: lx, rx: 0.078 * b, rz: 0.082 * b },       // جوّه الحوض
      { y: -0.10, x: lx, rx: 0.073 * b, rz: 0.077 * b },
      { y: -0.30, x: lx, rx: 0.062 * b, rz: 0.064 * b },
      { y: -0.42, x: lx, rx: 0.056 * b, rz: 0.058 * b },      // ركبة ٠٫٤٩ = ٢٨٪
      { y: -0.50, x: lx, rx: 0.059 * b, rz: 0.061 * b },      // سمانة
      { y: -0.70, x: lx, rx: 0.047 * b, rz: 0.049 * b },
      { y: -0.82, x: lx, rx: 0.040 * b, rz: 0.042 * b },      // كاحل ٠٫٠٩ ≈ ٤٪
    ], 10, trouser));
    // الجزمة: من الكاحل لتحت، متوصلة بالساق وواخدة شكل قدم
    parts.push(tube([
      { y: -0.800, x: lx, z: 0.004, rx: 0.044 * b, rz: 0.046 },
      { y: -0.840, x: lx, z: 0.014, rx: 0.046 * b, rz: 0.070 },
      { y: -0.872, x: lx, z: 0.048, rx: 0.046 * b, rz: 0.098 },
      { y: -0.888, x: lx, z: 0.052, rx: 0.040 * b, rz: 0.086 }, // وش مستدير
    ], 12, DARK));
    // كعب + نعل
    parts.push(box(0.070 * b, 0.030, 0.075, lx, -0.884, -0.030, SOLE));
    parts.push(box(0.092 * b, 0.018, 0.250, lx, -0.899, 0.045, SOLE));
    const lg = mergeGeometries(parts, false);
    const lm = new THREE.Mesh(lg, mat);
    lm.castShadow = false;
    lm.position.set(0, HIP, 0);
    g.add(lm);
    legs.push(lm);
  }

  g.scale.setScalar(h / 1.75);
  legs[0].rotation.x = stance;
  legs[1].rotation.x = -stance * 0.7;
  g.userData.legs = legs;
  g.userData.stance = stance;
  g.userData.hipY = HIP * (h / 1.75);
  g.userData.height = h;
  return g;
}

export function animatePed(g, phase, speed) {
  const legs = g.userData.legs;
  if (!legs) return;
  const amp = Math.min(0.55, 0.18 + speed * 0.20);
  const a = Math.sin(phase);
  const st = g.userData.stance || 0;
  legs[0].rotation.x = st + a * amp;
  legs[1].rotation.x = -st * 0.7 - a * amp;
}
