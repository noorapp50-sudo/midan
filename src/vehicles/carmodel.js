import * as THREE from 'three';

// موديلات عربيات مبنية بالكود بأبعاد حقيقية.
// البودي فيه فتحات عجل مقصوصة (العجل نصه متغطي)، والجرينهاوس زجاج مايل للداخل بين عواميد A/B/C،
// وفيه تفاصيل: خطوط أبواب، مقابض، مرايا بعمود، كشافات، إشارات، شبكة، إكصدامات، لوحات نمرة، وجنوط.

export const CAR_DIM = {
  len: 4.5,
  width: 1.8,
  height: 1.45,
  wheelbase: 2.7,
  wheelD: 0.65,
  wheelW: 0.22,
};

const SILL_Y = 0.20;
const ARCH_Y = 0.33;

function arc(cx, cy, r, a0, a1, steps = 14) {
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const a = a0 + (a1 - a0) * (i / steps);
    out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return out;
}

// مقطع البودي الجانبي: من قدام لفوق على الكبوت، للشنطة، ونازل على القاع بفتحتي العجل
function bodyProfile(kind, D) {
  const halfL = D.len / 2;
  const axle = D.wheelbase / 2;
  const archR = D.wheelD / 2 + 0.095;
  const roofY = kind === 'van' ? 1.62 : 0.99;
  const p = [];
  p.push([halfL - 0.10, SILL_Y]);
  p.push([halfL - 0.02, 0.34]);
  p.push([halfL, 0.56]);
  p.push([halfL - 0.03, 0.74]);
  p.push([halfL - 0.13, 0.88]);
  p.push([1.02, 0.965]);                       // نهاية الكبوت
  if (kind === 'van') {
    p.push([2.00, 0.99]);                      // كبوت قصير
    p.push([2.03, 1.58]);                      // وش الزجاج الأمامي (رأسي تقريبًا)
    p.push([-halfL + 0.16, 1.60]);             // سقف عالي
    p.push([-halfL + 0.02, 1.44]);
    p.push([-halfL + 0.01, 0.70]);
  } else if (kind === 'pickup') {
    p.push([0.98, roofY]);
    p.push([-0.28, roofY]);                    // نهاية الكابينة
    p.push([-0.34, 0.92]);                     // ورا الكابينة
    p.push([-halfL + 0.16, 0.90]);             // حوض
    p.push([-halfL + 0.05, 0.82]);
    p.push([-halfL + 0.02, 0.62]);
  } else {
    p.push([-1.28, roofY]);                    // خط الكمرة
    p.push([-1.90, roofY - 0.02]);             // الشنطة أفقية
    p.push([-halfL + 0.10, roofY - 0.10]);
    p.push([-halfL + 0.01, 0.72]);
  }
  p.push([-halfL + 0.02, 0.34]);
  p.push([-halfL + 0.10, SILL_Y]);
  p.push([-axle - archR - 0.42, SILL_Y]);
  p.push([-axle - archR, SILL_Y]);
  p.push([-axle - archR, ARCH_Y]);
  p.push(...arc(-axle, ARCH_Y, archR, Math.PI, 0));
  p.push([-axle + archR, SILL_Y]);
  p.push([axle - archR, SILL_Y]);
  p.push([axle - archR, ARCH_Y]);
  p.push(...arc(axle, ARCH_Y, archR, Math.PI, 0));
  p.push([axle + archR, SILL_Y]);
  p.push([axle + archR + 0.42, SILL_Y]);
  return p;
}

function cabinProfile(kind) {
  if (kind === 'van') return null;
  if (kind === 'pickup') {
    return [
      [1.02, 0.93],
      [0.30, 1.60],
      [-0.26, 1.60],
      [-0.30, 0.93],
    ];
  }
  if (kind === 'hatch') {
    return [
      [0.96, 0.93],
      [0.22, 1.40],
      [-1.20, 1.40],
      [-1.62, 0.93],
    ];
  }
  return [
    [0.98, 0.93],
    [0.22, 1.40],
    [-0.78, 1.40],
    [-1.30, 0.93],
  ];
}

function extrude(pts, width, bevel = 0.02) {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width - bevel * 2,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 6,
  });
  geo.rotateY(-Math.PI / 2);
  geo.translate(width / 2 - bevel, 0, 0);
  return geo;
}

// تضييق العرض مع الارتفاع، مع تصحيح النورمالز (من غير ما نلمّع الأوجه المستوية)
function taperX(geo, fn) {
  const pos = geo.attributes.position;
  const nor = geo.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    pos.setX(i, x * fn(y));
  }
  pos.needsUpdate = true;
  if (nor) nor.needsUpdate = true;
  return geo;
}

export function buildCarModel(opts = {}) {
  const kind = opts.kind || 'sedan';
  const D = { ...CAR_DIM, ...(opts.dim || {}) };
  if (kind === 'hatch') D.len = 3.95;
  if (kind === 'pickup') D.len = 5.05;
  if (kind === 'van') { D.len = 5.25; D.height = 2.05; D.wheelbase = 3.05; }
  const paint = opts.paint || 0xf2f3ef;

  const g = new THREE.Group();
  g.name = 'car-model';

  const M = {
    // الاسم بينتهي بـ _p عشان نظام التلوين في traffic.js يلوّن البودي لكل عربية
    body: new THREE.MeshStandardMaterial({ color: paint, roughness: 0.34, metalness: 0.12, name: 'body_p' }),
    glass: new THREE.MeshStandardMaterial({ color: 0x26343d, roughness: 0.07, metalness: 0.25, name: 'glass' }),
    dark: new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: 0.75, metalness: 0.15, name: 'dark' }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x141519, roughness: 0.95, name: 'rubber' }),
    rim: new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.3, metalness: 0.35, name: 'rim' }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff6de, emissive: 0x6a5f3c, roughness: 0.18, name: 'lamp' }),
    amber: new THREE.MeshStandardMaterial({ color: 0xffa227, emissive: 0x6a3a08, roughness: 0.3, name: 'amber' }),
    red: new THREE.MeshStandardMaterial({ color: 0xd6342a, emissive: 0x4a0d08, roughness: 0.3, name: 'red' }),
    plate: new THREE.MeshStandardMaterial({ color: 0xf7f7f2, roughness: 0.6, name: 'plate' }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xcfd4d9, roughness: 0.25, metalness: 0.6, name: 'chrome' }),
  };

  const add = (geo, mat, name) => {
    const m = new THREE.Mesh(geo, mat);
    if (name) m.name = name;
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };
  const box = (w, h, d, mat, x, y, z, name) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (name) m.name = name;
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };

  const halfW = D.width / 2;
  const axle = D.wheelbase / 2;
  const wheelR = D.wheelD / 2;
  const nose = D.len / 2;
  const tail = -D.len / 2;
  const belt = kind === 'van' ? 1.02 : 0.99;

  // ---- 1) البودي ----
  add(extrude(bodyProfile(kind, D), D.width, 0.022), M.body, 'body');

  // عتبة غاطسة تحت الأبواب
  box(D.width - 0.26, 0.16, D.wheelbase + 0.30, M.dark, 0, 0.22, 0, 'rocker');

  // خط الكتف
  for (const sx of [-1, 1]) {
    box(0.03, 0.04, D.len - 0.95, M.body, sx * (halfW - 0.01), belt - 0.01, 0.02, 'shoulder');
  }

  // ---- 2) الجرينهاوس ----
  const cab = cabinProfile(kind);
  if (cab) {
    const glassGeo = taperX(extrude(cab, D.width - 0.15, 0.012), (y) => {
      const t = Math.max(0, Math.min(1, (y - 0.93) / 0.67));
      return 1 - 0.15 * t;
    });
    add(glassGeo, M.glass, 'glass');
    const roofLen = Math.abs(cab[1][0] - cab[2][0]) + 0.16;
    box(D.width - 0.34, 0.05, roofLen, M.body, 0, (cab[1][1] + 0.02), (cab[1][0] + cab[2][0]) / 2, 'roof');
    const pillar = (z0, y0, z1, y1, thick = 0.10) => {
      const dz = z1 - z0, dy = y1 - y0;
      const len = Math.hypot(dz, dy);
      for (const sx of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.05, len, thick), M.body);
        p.position.set(sx * 0.80, (y0 + y1) / 2, (z0 + z1) / 2);
        p.rotation.x = Math.atan2(dz, dy);
        p.rotation.z = sx * 0.09;
        p.castShadow = true;
        g.add(p);
      }
    };
    pillar(cab[0][0], cab[0][1], cab[1][0], cab[1][1]);          // A
    pillar((cab[1][0] + cab[2][0]) / 2, cab[1][1], (cab[1][0] + cab[2][0]) / 2, cab[2][1], 0.07); // B
    pillar(cab[2][0], cab[2][1], cab[3][0], cab[3][1]);          // C
  } else {
    // ڤان: زجاج أمامي مايل + شباكين على كل جنب بينهم عمود B + شبابيك على الباب الخلفي
    // زجاج أمامي رأسي ملزوق على وش المقدمة (الميل كان بيطلّع مثلث غاطس في السقف)
    box(D.width - 0.36, 0.50, 0.04, M.glass, 0, 1.30, 2.045, 'windscreen');
    for (const sx of [-1, 1]) {
      // الشباك على سطح البودي نفسه (كان مدفون جوّاه فمكانش بيبان)
      box(0.02, 0.48, 1.24, M.glass, sx * (halfW + 0.006), 1.30, 0.30, 'van-window-f');
      box(0.02, 0.48, 1.52, M.glass, sx * (halfW + 0.006), 1.30, -1.14, 'van-window-r');
      // شباك تالت صغير ورا عشان الجنب ما يخلصش بمساحة فاضية
      box(0.02, 0.42, 0.46, M.glass, sx * (halfW + 0.006), 1.30, -2.16, 'van-window-r2');
      box(0.035, 0.52, 0.20, M.body, sx * (halfW + 0.004), 1.30, -0.34, 'van-pillar-b');
    }
    for (const sx of [-1, 1]) {
      box(0.62, 0.44, 0.02, M.glass, sx * 0.44, 1.34, tail - 0.004, 'van-rear-window');
    }
    box(0.02, 1.10, 0.014, M.dark, 0, 1.04, tail - 0.008, 'van-doorline');
  }

  // ---- 3) التفاصيل ----
  for (const sx of [-1, 1]) {
    for (const z of [0.14, -0.99]) {
      box(0.014, 0.58, 0.012, M.dark, sx * (halfW - 0.004), 0.64, z, 'doorline');
    }
    box(0.028, 0.05, 0.19, M.rim, sx * (halfW + 0.008), 0.87, 0.44, 'handle');
    box(0.028, 0.05, 0.19, M.rim, sx * (halfW + 0.008), 0.87, -0.62, 'handle');

    // مرايا: عمود رفيع + راس بجسم (أعلى في الڤان عند عمود A)
    const mirY = kind === 'van' ? 1.42 : 1.00;
    const stalkL = kind === 'van' ? 0.06 : 0.10;
    box(stalkL, 0.022, 0.022, M.dark, sx * (halfW + 0.03), mirY, 0.88, 'mirror-stalk');
    const head = box(0.05, 0.13, 0.17, M.body, sx * (halfW + 0.03 + stalkL / 2), mirY, 0.85, 'mirror');
    head.rotation.y = sx * 0.18;

    // كشافات وإشارات قدام
    box(0.40, 0.15, 0.07, M.lamp, sx * 0.58, 0.80, nose - 0.075, 'headlight');
    box(0.13, 0.10, 0.06, M.amber, sx * 0.80, 0.70, nose - 0.07, 'indicator');
    // فوانيس ورا — على سطح البودي مش خارقة
    box(0.32, 0.13, 0.035, M.red, sx * 0.58, 0.86, tail + 0.055, 'taillight');
  }

  // مقدمة: شبكة + إكصدام + فالانس + لوحة
  box(0.70, 0.17, 0.06, M.dark, 0, 0.62, nose - 0.06, 'grille');
  box(0.72, 0.025, 0.07, M.chrome, 0, 0.70, nose - 0.055, 'grille-trim');
  box(D.width - 0.06, 0.20, 0.12, M.body, 0, 0.40, nose - 0.07, 'bumper-f');
  box(D.width - 0.10, 0.26, 0.10, M.dark, 0, 0.17, nose - 0.09, 'valance-f');
  box(0.36, 0.11, 0.025, M.plate, 0, 0.52, nose + 0.002, 'plate-f');
  // خلفة
  box(D.width - 0.06, 0.20, 0.12, M.body, 0, 0.40, tail + 0.07, 'bumper-r');
  box(D.width - 0.10, 0.26, 0.10, M.dark, 0, 0.17, tail + 0.09, 'valance-r');
  box(0.36, 0.11, 0.025, M.plate, 0, 0.60, tail - 0.002, 'plate-r');

  // حوض البيك أب
  if (kind === 'pickup') {
    box(D.width - 0.10, 0.10, D.len * 0.42, M.body, 0, 0.86, tail + D.len * 0.24, 'bed-floor');
    for (const sx of [-1, 1]) {
      box(0.07, 0.34, D.len * 0.42, M.body, sx * (halfW - 0.06), 1.03, tail + D.len * 0.24, 'bed-wall');
    }
    box(D.width - 0.10, 0.34, 0.07, M.body, 0, 1.03, tail + 0.10, 'tailgate');
  }

  // ---- العجل ----
  const wheels = [];
  for (const sz of [1, -1]) {
    for (const sx of [-1, 1]) {
      const w = new THREE.Group();
      w.name = 'wheel';
      const tyre = new THREE.Mesh(
        new THREE.CylinderGeometry(wheelR, wheelR, D.wheelW, 16, 1, true), M.rubber);
      tyre.rotation.z = Math.PI / 2;
      tyre.castShadow = true;
      w.add(tyre);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(wheelR - 0.018, 0.032, 6, 16), M.rubber);
      lip.rotation.y = Math.PI / 2;
      lip.position.x = sx * (D.wheelW / 2 - 0.018);
      w.add(lip);
      const lip2 = lip.clone();
      lip2.position.x = -sx * (D.wheelW / 2 - 0.018);
      w.add(lip2);
      const face = sx * (D.wheelW / 2 - 0.055);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.66, wheelR * 0.66, 0.03, 16), M.rim);
      rim.rotation.z = Math.PI / 2;
      rim.position.x = face;
      w.add(rim);
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.68, wheelR * 0.62, 0.05, 16, 1, true), M.rim);
      dish.rotation.z = Math.PI / 2;
      dish.position.x = face + sx * 0.025;
      w.add(dish);
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + 0.3;
        const hole = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.145, wheelR * 0.145, 0.05, 6), M.dark);
        hole.rotation.z = Math.PI / 2;
        hole.position.set(face + sx * 0.02, Math.sin(a) * wheelR * 0.34, Math.cos(a) * wheelR * 0.34);
        w.add(hole);
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.18, wheelR * 0.18, 0.055, 10), M.rim);
      hub.rotation.z = Math.PI / 2;
      hub.position.x = face + sx * 0.025;
      w.add(hub);

      w.position.set(sx * (halfW - D.wheelW / 2 - 0.005), wheelR, sz * axle);
      g.add(w);

      // رفرف قدامي بيبان من المنظر الأمامي: قوس فوق العجلة عند وشها
      if (sz === 1) {
        const flare = new THREE.Mesh(
          new THREE.TorusGeometry(wheelR + 0.055, 0.05, 6, 14, Math.PI * 1.05), M.body);
        flare.position.set(sx * (halfW - D.wheelW / 2 - 0.005), wheelR, sz * axle + D.wheelW / 2 + 0.015);
        flare.scale.x = 0.45;   // متطلعش بره عرض البودي
        flare.castShadow = true;
        g.add(flare);
      }
      wheels.push(w);
    }
  }

  g.userData.dim = D;
  g.userData.kind = kind;
  g.userData.wheels = wheels;
  return g;
}
