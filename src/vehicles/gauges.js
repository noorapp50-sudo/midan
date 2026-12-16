import * as THREE from 'three';

/**
 * عدادات حقيقية: قرصين بمؤشرات وأرقام على وشّ العدّاد نفسه.
 * الأقراص في الموديل فاضية (بلاستيك أزرق)، فبنحط وشّ مرسوم بالكانفس
 * جوّاها بنفس مقاسها وبيركب على نفس محورها، والمؤشرات اللي في الموديل
 * بتلف فوقه. الأرقام من ٠ لـ٢٤٠ للسرعة ومن ٠ لـ٨ لفة الموتور.
 */

const SIZE = 512;

function faceTexture(kind, flipX, flipY) {
  const c = document.createElement('canvas');
  c.width = SIZE; c.height = SIZE;
  const x = c.getContext('2d');
  const R = SIZE / 2;

  // وشّ غامق زي العدادات الأصلية
  const g = x.createRadialGradient(R, R * 0.72, R * 0.08, R, R, R);
  g.addColorStop(0, '#2b3036');
  g.addColorStop(0.72, '#1b1f24');
  g.addColorStop(1, '#0d1013');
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
  const labelEvery = isSpeed ? 60 : 2;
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
    x.lineWidth = isLabel ? 9 : 4;
    x.beginPath();
    x.moveTo(R + Math.cos(a) * inner, R + Math.sin(a) * inner);
    x.lineTo(R + Math.cos(a) * (R - 34), R + Math.sin(a) * (R - 34));
    x.stroke();

    if (isLabel) {
      const rl = R * 0.52;
      x.save();
      x.translate(R + Math.cos(a) * rl, R + Math.sin(a) * rl);
      x.fillStyle = v >= redFrom ? '#ef6156' : '#f4f1e8';
      x.font = '700 82px Cairo, sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(String(Math.round(v)), 0, 0);
      x.restore();
    }
  }

  // اسم العدّاد
  x.fillStyle = '#8e959c';
  x.font = '600 34px Cairo, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(isSpeed ? 'كم/س' : 'x1000', R, R * 1.34);

  // غطاء المحور
  const hub = x.createRadialGradient(R, R, 2, R, R, 26);
  hub.addColorStop(0, '#4a5057');
  hub.addColorStop(1, '#15181b');
  x.fillStyle = hub;
  x.beginPath(); x.arc(R, R, 26, 0, 7); x.fill();

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  if (flipX) { t.repeat.x = -1; t.offset.x = 1; }
  if (flipY) { t.repeat.y = -1; t.offset.y = 1; }
  return t;
}

/**
 * بيحوّل قرصي العدّاد اللي في الموديل لوشّين حقيقيين: بنستبدل چيومتري القرص
 * بدايرة UV عادية وبنحطّ عليها الوشّ المرسوم. المحور والمقاس والمكان كلهم
 * من الموديل نفسه، فمفيش أي حساب إحداثيات يدوي.
 */
export function attachGaugeFaces(model, parts, inner) {
  const byName = {};
  model.traverse((o) => { if (o.name) byName[o.name] = o; });

  const dials = [byName.dial, byName.dial2].filter(Boolean);
  if (!dials.length) return null;

  // نرفع العدادات شوية فوق حرف التابلوه عشان متتقصّش من تحت
  const holder = dials[0].parent;
  if (holder && holder.parent) {
    holder.updateWorldMatrix(true, false);
    const up = new THREE.Vector3(0, 1, 0)
      .transformDirection(new THREE.Matrix4().copy(holder.parent.matrixWorld).invert())
      .normalize();
    holder.position.addScaledVector(up, 0.055);
    holder.updateMatrixWorld(true);
  }

  // القرصين في الموديل وشّهم لفوق (مستويين) بدل ما يبقوا قصاد السواق،
  // فبنلفّ حامل العدادات نفسه ناحية الطارة/السواق وبعدها نقيس المحاور.
  const cluster = dials[0].parent;
  const wheel = parts.steeringWheel;
  if (cluster && wheel) {
    cluster.updateWorldMatrix(true, false);
    wheel.updateWorldMatrix(true, false);
    const dialPos = dials[0].getWorldPosition(new THREE.Vector3());
    const wheelPos = wheel.getWorldPosition(new THREE.Vector3());
    // ناحية السواق أفقياً + ميل بسيط لفوق، زي أي عدّاد في تابلوة حقيقي
    const flat = wheelPos.clone().sub(dialPos);
    flat.y = 0;
    flat.normalize();
    const tilt = THREE.MathUtils.degToRad(18);
    const zAxis = flat.multiplyScalar(Math.cos(tilt)).add(new THREE.Vector3(0, Math.sin(tilt), 0)).normalize();
    const yAxis = new THREE.Vector3(0, 1, 0).projectOnPlane(zAxis).normalize(); // فوق
    const xAxis = new THREE.Vector3().crossVectors(yAxis, zAxis).normalize();
    const basis = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
    const worldQ = new THREE.Quaternion().setFromRotationMatrix(basis);
    const parentQ = cluster.parent.getWorldQuaternion(new THREE.Quaternion());
    cluster.quaternion.copy(parentQ.invert().multiply(worldQ));
    cluster.updateMatrixWorld(true);

    // بيت العدادات يتحط ورا الطاارة بالظبط (مش على يمين التابلوه)
    const fwdW = new THREE.Vector3(0, 0, -1).applyQuaternion(
      cluster.parent.getWorldQuaternion(new THREE.Quaternion()),
    ).normalize();
    const want = wheelPos.clone().addScaledVector(fwdW, 0.17).add(new THREE.Vector3(0, -0.05, 0));
    const wantLocal = cluster.parent.worldToLocal(want.clone());
    cluster.position.copy(wantLocal);
    cluster.updateMatrixWorld(true);
  }

  // محاور العدادات بعد اللف: بنعكس الوشّ لو المحاور مقلوبة عن العربية
  dials[0].updateWorldMatrix(true, false);
  const dq = new THREE.Quaternion();
  dials[0].getWorldQuaternion(dq);
  const flipX = new THREE.Vector3(1, 0, 0).applyQuaternion(dq).x > 0;
  const flipY = new THREE.Vector3(0, 1, 0).applyQuaternion(dq).y < 0;

  const faces = [];
  dials.forEach((dial, i) => {
    let rad = 0.045;
    if (dial.geometry) {
      if (!dial.geometry.boundingSphere) dial.geometry.computeBoundingSphere();
      rad = dial.geometry.boundingSphere.radius || rad;
    }
    const tex = faceTexture(i === 0 ? 'speed' : 'rpm', flipX, flipY);
    dial.geometry.dispose();
    dial.geometry = new THREE.CircleGeometry(rad, 48);
    const old = dial.material;
    dial.material = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
    if (old && old.dispose) old.dispose();
    // القرص بيترى من ضهره، فبنعكس الچيومتري في محوره الأفقي: الأرقام تتقرا
    // صح والمؤشر بيلف في نفس اتجاه الأرقام من ناحية السواق
    dial.name = i === 0 ? 'gaugeSpeed' : 'gaugeRpm';
    faces.push(dial);
  });

  // لو الوشّ معكوس أفقياً، اتجاه لفّ المؤشر لازم ينعكس هو كمان
  return { faces, needleDir: flipX ? 1 : -1 };
}
