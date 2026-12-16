import * as THREE from 'three';

// موديل عربية مبني بالكود بأبعاد حقيقية (سيدان ٤.٥ × ١.٨ × ١.٤٥ متر)
// بودي بفتحات عجل مقصوصة + جرينهاوس بزجاج مايل للداخل (tumblehome) بين عواميد A/B/C + تفاصيل
// العجل جوّه الفتحة ونصه العلوي متغطي بالرفرف.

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

function arc(cx, cy, r, a0, a1, steps = 12) {
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const a = a0 + (a1 - a0) * (i / steps);
    out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return out;
}

function bodyProfile(D) {
  const halfL = D.len / 2;
  const axle = D.wheelbase / 2;
  const archR = D.wheelD / 2 + 0.095;
  const p = [];
  // من تحت قدام، طالع على الكبوت، نازل على الشنطة، وبعدها القاع بفتحتين العجل
  p.push([halfL - 0.10, SILL_Y]);
  p.push([halfL - 0.02, 0.34]);
  p.push([halfL, 0.56]);
  p.push([halfL - 0.03, 0.74]);
  p.push([halfL - 0.13, 0.88]);
  p.push([1.02, 0.965]);            // نهاية الكبوت عند الزجاج
  p.push([-1.28, 0.99]);            // خط الكمرة
  p.push([-1.86, 0.965]);
  p.push([-halfL + 0.09, 0.885]);
  p.push([-halfL + 0.01, 0.72]);
  p.push([-halfL + 0.02, 0.34]);
  p.push([-halfL + 0.10, SILL_Y]);
  // القاع: عتبة غاطسة + فتحتي عجل مقصوصة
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

function cabinProfile() {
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

// تضييق العرض مع الارتفاع: عتبة غاطسة تحت، وتضيقة الجرينهاوس فوق
function shapeWidth(geo, fn) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    pos.setX(i, x * fn(y));
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export function buildCarModel(opts = {}) {
  const D = { ...CAR_DIM, ...(opts.dim || {}) };
  const paint = opts.paint || 0xf2f3ef;
  const g = new THREE.Group();
  g.name = 'car-model';

  const M = {
    body: new THREE.MeshStandardMaterial({ color: paint, roughness: 0.34, metalness: 0.12 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x26343d, roughness: 0.07, metalness: 0.25 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: 0.75, metalness: 0.15 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x141519, roughness: 0.95 }),
    rim: new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.3, metalness: 0.35 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff6de, emissive: 0x6a5f3c, roughness: 0.18 }),
    amber: new THREE.MeshStandardMaterial({ color: 0xffa227, emissive: 0x6a3a08, roughness: 0.3 }),
    red: new THREE.MeshStandardMaterial({ color: 0xd6342a, emissive: 0x4a0d08, roughness: 0.3 }),
    plate: new THREE.MeshStandardMaterial({ color: 0xf7f7f2, roughness: 0.6 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xcfd4d9, roughness: 0.25, metalness: 0.6 }),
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
    g.add(m);
    return m;
  };

  const halfW = D.width / 2;
  const axle = D.wheelbase / 2;
  const wheelR = D.wheelD / 2;
  const nose = D.len / 2;
  const tail = -D.len / 2;

  // ---- 1) البودي: عتبة غاطسة + فتحات عجل ----
  const bodyGeo = shapeWidth(extrude(bodyProfile(D), D.width, 0.022), (y) => {
    if (y < 0.32) return 0.945;                       // العتبة غاطسة
    if (y < 0.55) return 0.945 + ((y - 0.32) / 0.23) * 0.055;
    return 1;
  });
  add(bodyGeo, M.body, 'body');

  // خط الكتف طول العربية
  for (const sx of [-1, 1]) {
    box(0.035, 0.045, D.len - 0.9, M.body, sx * (halfW - 0.012), 0.985, 0.05, 'shoulder');
  }

  // ---- 2) الجرينهاوس: زجاج مايل للداخل + سقف + عواميد A/B/C ----
  const glassGeo = shapeWidth(extrude(cabinProfile(), D.width - 0.16, 0.012), (y) => {
    const t = Math.max(0, Math.min(1, (y - 0.93) / 0.47));
    return 1 - 0.17 * t;                              // tumblehome ~٨ درجات
  });
  add(glassGeo, M.glass, 'glass');

  box(D.width - 0.30, 0.055, 1.00, M.body, 0, 1.415, -0.28, 'roof');

  const pillar = (z0, y0, z1, y1, thick = 0.10) => {
    const dz = z1 - z0, dy = y1 - y0;
    const len = Math.hypot(dz, dy);
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.05, len, thick), M.body);
      p.position.set(sx * 0.795, (y0 + y1) / 2, (z0 + z1) / 2);
      p.rotation.x = Math.atan2(dz, dy);
      p.rotation.z = sx * 0.10;                        // ميل العمود للداخل
      p.castShadow = true;
      g.add(p);
    }
  };
  pillar(0.98, 0.93, 0.22, 1.40);        // A
  pillar(-0.28, 0.93, -0.28, 1.40, 0.075); // B
  pillar(-0.78, 1.40, -1.30, 0.93);      // C

  // ---- 3) التفاصيل ----
  for (const sx of [-1, 1]) {
    // خطوط الأبواب
    for (const z of [0.14, -0.99]) {
      box(0.014, 0.58, 0.012, M.dark, sx * (halfW - 0.004), 0.64, z, 'doorline');
    }
    // مقابض
    box(0.028, 0.05, 0.19, M.rim, sx * (halfW + 0.008), 0.87, 0.44, 'handle');
    box(0.028, 0.05, 0.19, M.rim, sx * (halfW + 0.008), 0.87, -0.62, 'handle');

    // مرايا: عمود واضح + جسم أكبر
    box(0.14, 0.035, 0.035, M.dark, sx * (halfW + 0.05), 1.00, 0.86, 'mirror-stalk');
    const mir = box(0.07, 0.12, 0.20, M.body, sx * (halfW + 0.14), 1.01, 0.83, 'mirror');
    mir.castShadow = true;

    // كشافات وإشارات قدام (على وش المقدمة)
    box(0.40, 0.15, 0.10, M.lamp, sx * 0.58, 0.80, nose - 0.06, 'headlight');
    box(0.13, 0.10, 0.09, M.amber, sx * 0.80, 0.71, nose - 0.05, 'indicator');
    // فوانيس ورا
    box(0.34, 0.14, 0.08, M.red, sx * 0.60, 0.82, tail + 0.05, 'taillight');
  }

  // مقدمة: شبكة + إكصدام + لوحة
  box(0.70, 0.19, 0.09, M.dark, 0, 0.64, nose - 0.05, 'grille');
  box(0.72, 0.03, 0.10, M.chrome, 0, 0.72, nose - 0.045, 'grille-trim');
  box(D.width - 0.14, 0.20, 0.13, M.body, 0, 0.42, nose - 0.06, 'bumper-f');
  box(D.width - 0.26, 0.07, 0.11, M.dark, 0, 0.30, nose - 0.05, 'bumper-lip-f');
  box(0.36, 0.12, 0.03, M.plate, 0, 0.55, nose + 0.005, 'plate-f');
  // خلفة
  box(D.width - 0.14, 0.20, 0.13, M.body, 0, 0.42, tail + 0.06, 'bumper-r');
  box(0.36, 0.12, 0.03, M.plate, 0, 0.60, tail - 0.005, 'plate-r');

  // ---- العجل: كاوتش بحلقة، جنط غاطس بشفة، ٥ فتحات، صرة ----
  const wheels = [];
  for (const sz of [1, -1]) {
    for (const sx of [-1, 1]) {
      const w = new THREE.Group();
      w.name = 'wheel';
      const tyre = new THREE.Mesh(
        new THREE.CylinderGeometry(wheelR, wheelR, D.wheelW, 24, 1, true), M.rubber);
      tyre.rotation.z = Math.PI / 2;
      tyre.castShadow = true;
      w.add(tyre);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(wheelR - 0.018, 0.032, 8, 24), M.rubber);
      lip.rotation.y = Math.PI / 2;
      lip.position.x = sx * (D.wheelW / 2 - 0.018);
      w.add(lip);
      const backLip = lip.clone();
      backLip.position.x = -sx * (D.wheelW / 2 - 0.018);
      w.add(backLip);
      const face = sx * (D.wheelW / 2 - 0.055);          // الجنط غاطس جوّه الكاوتش
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.66, wheelR * 0.66, 0.03, 24), M.rim);
      rim.rotation.z = Math.PI / 2;
      rim.position.x = face;
      w.add(rim);
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.68, wheelR * 0.62, 0.05, 24, 1, true), M.rim);
      dish.rotation.z = Math.PI / 2;
      dish.position.x = face + sx * 0.025;
      w.add(dish);
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + 0.3;
        const hole = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.145, wheelR * 0.145, 0.05, 8), M.dark);
        hole.rotation.z = Math.PI / 2;
        hole.position.set(face + sx * 0.02, Math.sin(a) * wheelR * 0.34, Math.cos(a) * wheelR * 0.34);
        w.add(hole);
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.18, wheelR * 0.18, 0.055, 12), M.rim);
      hub.rotation.z = Math.PI / 2;
      hub.position.x = face + sx * 0.025;
      w.add(hub);

      w.position.set(sx * (halfW - D.wheelW / 2 - 0.005), wheelR, sz * axle);
      g.add(w);
      wheels.push(w);
    }
  }

  g.userData.dim = D;
  g.userData.wheels = wheels;
  return g;
}
