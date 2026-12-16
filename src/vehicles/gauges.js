import * as THREE from 'three';

/**
 * عدادات حقيقية: قرصين بمؤشرات وأرقام على وشّ العدّاد نفسه.
 * الأقراص في الموديل فاضية (بلاستيك أزرق)، فبنحط وشّ مرسوم بالكانفس
 * جوّاها بنفس مقاسها وبيركب على نفس محورها، والمؤشرات اللي في الموديل
 * بتلف فوقه. الأرقام من ٠ لـ٢٤٠ للسرعة ومن ٠ لـ٨ لفة الموتور.
 */

const SIZE = 512;

function faceTexture(kind) {
  const c = document.createElement('canvas');
  c.width = SIZE; c.height = SIZE;
  const x = c.getContext('2d');
  const R = SIZE / 2;

  // وشّ غامق زي العدادات الأصلية
  const g = x.createRadialGradient(R, R * 0.72, R * 0.08, R, R, R);
  g.addColorStop(0, '#22262c');
  g.addColorStop(0.72, '#14171b');
  g.addColorStop(1, '#0a0c0e');
  x.fillStyle = g;
  x.beginPath(); x.arc(R, R, R, 0, 7); x.fill();

  // إطار خارجي
  x.strokeStyle = '#3b4149'; x.lineWidth = 7;
  x.beginPath(); x.arc(R, R, R - 4, 0, 7); x.stroke();
  x.strokeStyle = '#0d0f11'; x.lineWidth = 3;
  x.beginPath(); x.arc(R, R, R - 14, 0, 7); x.stroke();

  const isSpeed = kind === 'speed';
  const max = isSpeed ? 240 : 8;
  const step = isSpeed ? 20 : 0.5;
  const labelEvery = isSpeed ? 40 : 1;
  const redFrom = isSpeed ? 190 : 6.5;

  // نفس مدى حركة المؤشر في car.js: يبدأ عند 0.72π وينتهي عند -0.73π
  const a0 = Math.PI * 0.72;
  const sweep = Math.PI * 1.45;
  const ang = (v) => v * sweep - a0; // زاوية الكانفس (المحور y لتحت)

  // قوس أحمر في آخر المدى
  x.strokeStyle = '#c4392f'; x.lineWidth = 12;
  x.beginPath();
  x.arc(R, R, R - 30, ang(redFrom), ang(max));
  x.stroke();

  for (let v = 0; v <= max + 1e-6; v += step) {
    const a = ang(v);
    const isLabel = Math.abs(v / labelEvery - Math.round(v / labelEvery)) < 1e-6;
    const inner = isLabel ? R * 0.70 : R * 0.76;
    x.strokeStyle = v >= redFrom ? '#e0554a' : (isLabel ? '#f2efe6' : '#9aa1a8');
    x.lineWidth = isLabel ? 6 : 3;
    x.beginPath();
    x.moveTo(R + Math.cos(a) * inner, R + Math.sin(a) * inner);
    x.lineTo(R + Math.cos(a) * (R - 34), R + Math.sin(a) * (R - 34));
    x.stroke();

    if (isLabel) {
      const rl = R * 0.55;
      x.save();
      x.translate(R + Math.cos(a) * rl, R + Math.sin(a) * rl);
      x.fillStyle = v >= redFrom ? '#ef6156' : '#f4f1e8';
      x.font = '700 52px Cairo, sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(String(Math.round(v)), 0, 0);
      x.restore();
    }
  }

  // اسم العدّاد
  x.fillStyle = '#8e959c';
  x.font = '600 26px Cairo, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(isSpeed ? 'السرعة كم/س' : 'لفة الموتور x1000', R, R * 1.30);

  // غطاء المحور
  const hub = x.createRadialGradient(R, R, 2, R, R, 26);
  hub.addColorStop(0, '#4a5057');
  hub.addColorStop(1, '#15181b');
  x.fillStyle = hub;
  x.beginPath(); x.arc(R, R, 26, 0, 7); x.fill();

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/**
 * يركّب وشّين على قرصي العدّاد اللي في الموديل ويظبّط مكان المؤشرات.
 * بيرجّع مصفوفة الوشوش عشان تتحرك لو احتاجنا.
 */
export function attachGaugeFaces(model, parts, inner) {
  const byName = {};
  model.traverse((o) => { if (o.name) byName[o.name] = o; });

  const dials = [byName.dial, byName.dial2].filter(Boolean);
  if (!dials.length) return null;

  // المؤشرات مركّبة في الموديل على +Z بتاع حامل العدادات، والسواق على نفس
  // الناحية (المؤشرات بتترى من الكابينة). فالوشّ لازم يقع على نفس الناحية.
  const holder = dials[0].parent;
  const holderNormal = new THREE.Vector3(0, 0, 1);
  if (holder) holderNormal.applyQuaternion(holder.getWorldQuaternion(new THREE.Quaternion()));

  const faces = [];
  const rootInv = new THREE.Matrix4();
  model.updateMatrixWorld(true);
  inner.updateMatrixWorld(true);
  rootInv.copy(inner.matrixWorld).invert();

  dials.forEach((dial, i) => {
    const p = new THREE.Vector3();
    const q = new THREE.Quaternion();
    dial.getWorldPosition(p);
    dial.getWorldQuaternion(q);

    let n = new THREE.Vector3(0, 0, 1).applyQuaternion(q);
    let fq = q.clone();
    if (n.dot(holderNormal) < 0) {
      n.negate();
      fq.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI));
    }

    // مقاس القرص من الچيومتري نفسه
    let rad = 0.045;
    const geo = dial.geometry;
    if (geo) {
      if (!geo.boundingSphere) geo.computeBoundingSphere();
      const s = new THREE.Vector3();
      dial.getWorldScale(s);
      rad = geo.boundingSphere.radius * Math.max(s.x, s.y, s.z) || rad;
    }

    const mat = new THREE.MeshBasicMaterial({ map: faceTexture(i === 0 ? 'speed' : 'rpm') });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(rad * 2, rad * 2), mat);
    plane.renderOrder = 1;

    const pos = p.clone().addScaledVector(n, 0.0055);
    const world = new THREE.Matrix4().compose(pos, fq, new THREE.Vector3(1, 1, 1));
    plane.matrixAutoUpdate = false;
    plane.matrix.copy(rootInv.clone().multiply(world));
    inner.add(plane);
    faces.push(plane);
  });

  return { faces };
}
