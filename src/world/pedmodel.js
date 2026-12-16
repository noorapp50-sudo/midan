// موديل مشاة بالكود: وش بعينين وحواجب وأنف وبق، شعر/طرحة/كاب، نسب بشرية، هدوم بألوان،
// وجزم بشكل جزم. الجسم كله بيتدمج في ميش واحد بألوان في الـ vertices (نداء رسم واحد)
// والرجلين ميشين منفصلين عشان يتحركوا في المشي.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const SKIN = [0xe6bb95, 0xd2a074, 0xb9825a, 0x9a6440, 0xf0cba8];
const DARK = 0x1c1a18;

function paint(geo, color) {
  const c = new THREE.Color(color);
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  for (const name of Object.keys(geo.attributes)) {
    if (!['position', 'normal', 'uv', 'color'].includes(name)) geo.deleteAttribute(name);
  }
  if (!geo.attributes.uv) {
    geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  }
  return geo;
}

function box(w, h, d, x, y, z, color, rot) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rot) { g.rotateX(rot[0] || 0); g.rotateY(rot[1] || 0); g.rotateZ(rot[2] || 0); }
  g.translate(x, y, z);
  return paint(g, color);
}
function cyl(rt, rb, h, seg, x, y, z, color, rot) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg);
  if (rot) { g.rotateX(rot[0] || 0); g.rotateY(rot[1] || 0); g.rotateZ(rot[2] || 0); }
  g.translate(x, y, z);
  return paint(g, color);
}
function sph(r, x, y, z, color, sy = 1, seg = 10) {
  const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg - 2));
  g.scale(1, sy, 1);
  g.translate(x, y, z);
  return paint(g, color);
}

const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0.02 });

export function buildPed(rng, look) {
  const {
    cloth, skin, hair, hairKind, h = 1.72, build = 1,
  } = look;
  const g = new THREE.Group();
  const body = [];
  const hipY = 0.86 * (h / 1.72);
  const shoulderY = hipY + 0.50 * (h / 1.72);
  const sw = 0.19 * build;          // نصف عرض الأكتاف
  const waist = 0.135 * build;

  // حوض + صدر + أكتاف
  body.push(box(waist * 1.45, 0.17, 0.165 * build, 0, hipY - 0.01, 0, cloth));
  // صدر مستدير بيتوسّع ناحية الأكتاف
  body.push(cyl(sw, waist * 0.92, shoulderY - hipY, 12, 0, (hipY + shoulderY) / 2, 0, cloth));
  // كتفين مستديرين بدل بلوك
  for (const sx of [-1, 1]) body.push(sph(sw * 0.52, sx * (sw - sw * 0.34), shoulderY + 0.02, 0, cloth, 0.85, 10));
  // رقبة
  body.push(cyl(0.05, 0.058, 0.09, 8, 0, shoulderY + 0.10, 0, skin));

  // راس
  const headY = shoulderY + 0.24;
  body.push(sph(0.098, 0, headY, 0, skin, 1.16, 12));
  // عينين
  for (const sx of [-1, 1]) {
    body.push(sph(0.021, sx * 0.036, headY + 0.012, 0.083, 0xf7f4ee, 0.9, 8));
    body.push(sph(0.010, sx * 0.036, headY + 0.012, 0.098, 0x2a1f18, 1, 6));
    // حواجب
    body.push(box(0.042, 0.008, 0.010, sx * 0.036, headY + 0.045, 0.092, hair));
  }
  // أنف وبق
  body.push(sph(0.016, 0, headY - 0.004, 0.100, skin, 1.5, 6));
  body.push(box(0.036, 0.007, 0.008, 0, headY - 0.048, 0.094, 0x8a4a42));

  // شعر / غطا راس
  if (hairKind === 'hijab') {
    body.push(sph(0.112, 0, headY + 0.012, -0.006, hair, 1.14, 12));
    body.push(cyl(0.100, 0.145, 0.26, 10, 0, shoulderY + 0.02, -0.03, hair));
  } else if (hairKind === 'cap') {
    body.push(sph(0.104, 0, headY + 0.030, 0, hair, 0.72, 10));
    body.push(box(0.19, 0.014, 0.10, 0, headY + 0.028, 0.075, hair));
  } else if (hairKind === 'taqiyah') {
    body.push(sph(0.100, 0, headY + 0.030, 0, hair, 0.62, 10));
  } else if (hairKind === 'bald') {
    /* لا شيء */
  } else {
    body.push(sph(0.104, 0, headY + 0.022, -0.008, hair, 0.92, 10));
    body.push(box(0.16, 0.09, 0.10, 0, headY - 0.005, -0.055, hair));
  }

  // دراعات: بتنزل طبيعي مع كوع بسيط + إيد
  for (const sx of [-1, 1]) {
    const ax = sx * (sw + 0.035);
    body.push(cyl(0.055, 0.048, 0.32, 8, ax, shoulderY - 0.15, 0, cloth, [0, 0, sx * -0.09]));
    body.push(cyl(0.047, 0.042, 0.30, 8, ax + sx * 0.028, shoulderY - 0.40, 0.03, cloth, [0.12, 0, sx * -0.05]));
    body.push(sph(0.050, ax + sx * 0.042, shoulderY - 0.55, 0.04, skin, 1.15, 8));
  }

  const bodyGeo = mergeGeometries(body, false);
  const mesh = new THREE.Mesh(bodyGeo, mat);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  g.add(mesh);

  // رجلين منفصلتين عشان تمشي
  const legs = [];
  const legLen = hipY - 0.06;
  for (const sx of [-1, 1]) {
    const parts = [];
    parts.push(cyl(0.068, 0.056, legLen, 8, 0, -legLen / 2, 0, cloth));
    // جزم: نعل + وش قصير
    parts.push(box(0.105, 0.055, 0.24, 0, -legLen - 0.025, 0.035, DARK));
    parts.push(box(0.10, 0.045, 0.09, 0, -legLen + 0.01, 0.09, DARK, [0.25, 0, 0]));
    const lg = mergeGeometries(parts, false);
    const lm = new THREE.Mesh(lg, mat);
    lm.castShadow = false;
    lm.position.set(sx * 0.085 * build, hipY, 0);
    g.add(lm);
    legs.push(lm);
  }

  g.userData.legs = legs;
  g.userData.hipY = hipY;
  g.userData.height = h;
  return g;
}

export function animatePed(g, phase, speed) {
  const legs = g.userData.legs;
  if (!legs) return;
  const amp = Math.min(0.62, 0.20 + speed * 0.22);
  const a = Math.sin(phase);
  legs[0].rotation.x = a * amp;
  legs[1].rotation.x = -a * amp;
}
