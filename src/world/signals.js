import * as THREE from 'three';
import { LAYOUT, roadW } from './roads.js';

// 2 = أخضر، 1 = أصفر، 0 = أحمر
const PHASES = [
  { z: 2, x: 0, t: 11.0 },
  { z: 1, x: 0, t: 2.6 },
  { z: 0, x: 2, t: 11.0 },
  { z: 0, x: 1, t: 2.6 },
];

const RED = 0xff2a1a, AMBER = 0xffb020, GREEN = 0x2ee06a;

// إشارات مرور حقيقية: لمبات مضيئة على نفس أعمدة الإشارات، بتتبدل أحمر/أصفر/أخضر
export function createSignals(scene) {
  const its = [];
  for (const x of LAYOUT.aveX) for (const z of LAYOUT.stZ) its.push({ x, z, w: LAYOUT.aveW, d: roadW(z) });

  const lensGeo = new THREE.BoxGeometry(0.15, 0.19, 0.07);
  const buckets = { x: { 0: [], 1: [], 2: [] }, z: { 0: [], 1: [], 2: [] } };
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  const one = new THREE.Vector3(1, 1, 1);

  for (const it of its) {
    const halfW = it.w / 2 + 0.75, halfD = it.d / 2 + 0.75;   // نفس مكان أعمدة الإشارات في props.js
    const poles = [
      { x: it.x - halfW, z: it.z - halfD, ry: Math.PI * 0.5, axis: 'x' },
      { x: it.x + halfW, z: it.z + halfD, ry: -Math.PI * 0.5, axis: 'x' },
      { x: it.x + halfW, z: it.z - halfD, ry: Math.PI, axis: 'z' },
      { x: it.x - halfW, z: it.z + halfD, ry: 0, axis: 'z' },
    ];
    for (const p of poles) {
      const c = Math.cos(p.ry), s = Math.sin(p.ry);
      // لمبات على الصندوق اللي على العمود + الصندوق التاني اللي على دراع الإشارة
      // الاتنين بنفس الترتيب: أحمر فوق، أصفر وسط، أخضر تحت
      const heads = [
        { lz: 0.40, rows: [[5.36, 0], [5.0, 1], [4.64, 2]] },
        { lz: 3.32, rows: [[5.33, 0], [5.0, 1], [4.67, 2]] },
      ];
      for (const h of heads) {
        for (const [y, state] of h.rows) {
          const lz = h.lz, lx = 0;
          const wx = p.x + lx * c + lz * s;
          const wz = p.z - lx * s + lz * c;
          e.set(0, p.ry, 0);
          q.setFromEuler(e);
          v.set(wx, y, wz);
          m.compose(v, q, one);
          buckets[p.axis][state].push(m.clone());
        }
      }
    }
  }

  const meshes = {};
  const group = new THREE.Group();
  group.name = 'signals';
  const colors = { 0: RED, 1: AMBER, 2: GREEN };
  for (const axis of ['x', 'z']) {
    for (const st of [0, 1, 2]) {
      const list = buckets[axis][st];
      if (!list.length) continue;
      const mat = new THREE.MeshBasicMaterial({ color: colors[st] });
      const im = new THREE.InstancedMesh(lensGeo, mat, list.length);
      list.forEach((mm, i) => im.setMatrixAt(i, mm));
      im.instanceMatrix.needsUpdate = true;
      im.frustumCulled = false;
      // مش جزء من LOD التفاصيل: الميش الواحد بيغطي كل التقاطعات، فمركزه في نص المدينة
      // وكان بيختفي كله لما العربية تبعد ٢٥ متر عن نص المدينة (يعني الإشارات كلها تطفى)
      meshes[axis + st] = im;
      group.add(im);
    }
  }
  scene.add(group);

  let pi = 0, pt = 0;
  const apply = () => {
    const ph = PHASES[pi];
    for (const axis of ['x', 'z']) {
      for (const st of [0, 1, 2]) {
        const im = meshes[axis + st];
        if (im) im.visible = ph[axis] === st;
      }
    }
  };
  apply();

  return {
    group,
    intersections: its,
    get phase() { return PHASES[pi]; },
    state(axis) { return PHASES[pi][axis]; },
    // العربية بتحترم الإشارة لو جاية على تقاطع والإشارة مش خضرا
    stopFor(car) {
      if (PHASES[pi][car.axis] === 2) return false;
      for (const it of its) {
        if (car.axis === 'z') {
          if (Math.abs(it.x - car.x) > 13) continue;
          const ahead = (it.z - car.z) * car.dir;
          if (ahead > 0 && ahead < 11) return true;
        } else {
          if (Math.abs(it.z - car.z) > 13) continue;
          const ahead = (it.x - car.x) * car.dir;
          if (ahead > 0 && ahead < 11) return true;
        }
      }
      return false;
    },
    update(dt) {
      pt += dt;
      if (pt >= PHASES[pi].t) { pt = 0; pi = (pi + 1) % PHASES.length; apply(); }
    },
  };
}
