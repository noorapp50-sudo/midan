import * as THREE from 'three';

// موديل عربية مبني بالكود بأبعاد حقيقية (سيدان ٤.٥ × ١.٨ × ١.٤٥ متر)
// تلات طبقات: البودي (مع فتحات العجل) + الجرينهاوس (زجاج غاطس بين عواميد A/B/C) + التفاصيل
// العجل جوّه فتحة مقصوصة في البودي، نصه متغطي بالرفرف.

export const CAR_DIM = {
  len: 4.5,
  width: 1.8,
  height: 1.45,
  wheelbase: 2.7,
  wheelD: 0.65,
  wheelW: 0.22,
};

function arcPoints(cz, cy, r, from, to, steps = 10) {
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const a = from + (to - from) * (i / steps);
    out.push([cz + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return out;
}

// مقاطع جانبية (المحور الأفقي = طول العربية، الرأسي = الارتفاع)
function bodyProfile(D) {
  const halfL = D.len / 2;
  const axle = D.wheelbase / 2;
  const sill = 0.34;
  const archR = 0.40;
  const pts = [];
  pts.push([halfL - 0.03, sill]);
  pts.push([halfL, 0.58]);
  pts.push([halfL - 0.04, 0.80]);
  pts.push([halfL - 0.14, 0.90]);
  pts.push([1.10, 0.97]);              // نهاية الكبوت
  pts.push([-1.30, 0.99]);             // خط الكمرة
  pts.push([-1.85, 0.97]);
  pts.push([-halfL + 0.07, 0.90]);
  pts.push([-halfL + 0.01, 0.70]);
  pts.push([-halfL + 0.03, sill]);
  // القاع مع فتحتي العجل
  pts.push([-axle - archR - 0.38, sill]);
  pts.push(...arcPoints(-axle, sill, archR, Math.PI, 0, 12).map((p) => [p[0], p[1]]));
  pts.push([axle - archR - 0.38, sill]);
  pts.push([axle - archR, sill]);
  pts.push(...arcPoints(axle, sill, archR, Math.PI, 0, 12).map((p) => [p[0], p[1]]));
  pts.push([axle + archR + 0.38, sill]);
  return pts;
}

function cabinProfile() {
  return [
    [0.95, 0.94],
    [0.20, 1.42],
    [-0.80, 1.42],
    [-1.30, 0.94],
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
  geo.rotateY(-Math.PI / 2);      // المحور الطولي يبقى Z، والعرض على X
  geo.translate(width / 2 - bevel, 0, 0);
  return geo;
}

export function buildCarModel(opts = {}) {
  const D = { ...CAR_DIM, ...(opts.dim || {}) };
  const paint = opts.paint || 0xf2f3ef;
  const g = new THREE.Group();
  g.name = 'car-model';

  const M = {
    body: new THREE.MeshStandardMaterial({ color: paint, roughness: 0.34, metalness: 0.12 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x2b3a44, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.92 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: 0.75, metalness: 0.15 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x141519, roughness: 0.95 }),
    rim: new THREE.MeshStandardMaterial({ color: 0xdfe3e8, roughness: 0.3, metalness: 0.35 }),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0x3a3320, roughness: 0.2 }),
    amber: new THREE.MeshStandardMaterial({ color: 0xffa227, emissive: 0x40200a, roughness: 0.35 }),
    red: new THREE.MeshStandardMaterial({ color: 0xd6342a, emissive: 0x300806, roughness: 0.35 }),
    plate: new THREE.MeshStandardMaterial({ color: 0xf7f7f2, roughness: 0.6 }),
  };

  const add = (geo, mat, name) => {
    const m = new THREE.Mesh(geo, mat);
    if (name) m.name = name;
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };

  const halfW = D.width / 2;
  const axle = D.wheelbase / 2;
  const wheelR = D.wheelD / 2;

  // ---- 1) البودي ----
  add(extrude(bodyProfile(D), D.width, 0.025), M.body, 'body');

  // ---- 2) الجرينهاوس: زجاج غاطس + سقف + عواميد A/B/C ----
  const glassGeo = extrude(cabinProfile(), D.width - 0.14, 0.012);
  add(glassGeo, M.glass, 'glass');

  const roof = new THREE.Mesh(new THREE.BoxGeometry(D.width - 0.06, 0.06, 1.02), M.body);
  roof.position.set(0, 1.44, -0.30);
  roof.castShadow = true;
  g.add(roof);

  const pillar = (z0, y0, z1, y1, thick = 0.09) => {
    const dz = z1 - z0, dy = y1 - y0;
    const len = Math.hypot(dz, dy);
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.055, len, thick), M.body);
      p.position.set(sx * (halfW - 0.055), (y0 + y1) / 2, (z0 + z1) / 2);
      p.rotation.x = Math.atan2(dz, dy);
      p.castShadow = true;
      g.add(p);
    }
  };
  pillar(0.95, 0.94, 0.20, 1.42);      // A
  pillar(-0.28, 0.94, -0.28, 1.42, 0.07); // B
  pillar(-0.80, 1.42, -1.30, 0.94);    // C

  // ---- 3) التفاصيل ----
  // خطوط الأبواب + مقابض
  for (const sx of [-1, 1]) {
    for (const z of [0.16, -0.98]) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.56, 0.012), M.dark);
      line.position.set(sx * (halfW - 0.002), 0.66, z);
      g.add(line);
    }
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.045, 0.17), M.rim);
    handle.position.set(sx * (halfW + 0.012), 0.88, 0.42);
    g.add(handle);
    const handle2 = handle.clone();
    handle2.position.z = -0.62;
    g.add(handle2);

    // مرايا على عمود الباب
    const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.03), M.dark);
    stalk.position.set(sx * (halfW + 0.04), 1.00, 0.80);
    g.add(stalk);
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.09, 0.16), M.body);
    mir.position.set(sx * (halfW + 0.10), 1.01, 0.78);
    mir.castShadow = true;
    g.add(mir);

    // كشاف + إشارة قدام
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.13, 0.07), M.lamp);
    hl.position.set(sx * 0.58, 0.80, D.len / 2 - 0.10);
    g.add(hl);
    const ind = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.10, 0.06), M.amber);
    ind.position.set(sx * 0.80, 0.74, D.len / 2 - 0.09);
    g.add(ind);
    // فانوس خلفي
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.12, 0.06), M.red);
    tl.position.set(sx * 0.62, 0.82, -D.len / 2 + 0.08);
    g.add(tl);
  }

  // شبكة + إكصدامات + لوحة نمرة
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.14, 0.06), M.dark);
  grille.position.set(0, 0.66, D.len / 2 - 0.06);
  g.add(grille);
  const fb = new THREE.Mesh(new THREE.BoxGeometry(D.width - 0.10, 0.16, 0.14), M.dark);
  fb.position.set(0, 0.44, D.len / 2 - 0.09);
  g.add(fb);
  const rb = new THREE.Mesh(new THREE.BoxGeometry(D.width - 0.10, 0.16, 0.14), M.dark);
  rb.position.set(0, 0.44, -D.len / 2 + 0.09);
  g.add(rb);
  const plateF = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.11, 0.02), M.plate);
  plateF.position.set(0, 0.50, D.len / 2 + 0.005);
  g.add(plateF);
  const plateR = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.11, 0.02), M.plate);
  plateR.position.set(0, 0.58, -D.len / 2 - 0.005);
  g.add(plateR);

  // ---- العجل: كاوتش + جنط بقرص و٥ فتحات وصرة ----
  const wheels = [];
  for (const sz of [1, -1]) {
    for (const sx of [-1, 1]) {
      const w = new THREE.Group();
      w.name = 'wheel';
      // الكاوتش حلقة مفتوحة من غير غطا، عشان الجنط يبان جوّاها
      const tyre = new THREE.Mesh(
        new THREE.CylinderGeometry(wheelR, wheelR, D.wheelW, 24, 1, true), M.rubber);
      tyre.rotation.z = Math.PI / 2;
      tyre.castShadow = true;
      w.add(tyre);
      // شفة الكاوتش (حلقة رفيعة) عشان سماكته تبان
      const lip = new THREE.Mesh(new THREE.TorusGeometry(wheelR - 0.02, 0.035, 8, 24), M.rubber);
      lip.rotation.y = Math.PI / 2;
      lip.position.x = sx * (D.wheelW / 2 - 0.02);
      w.add(lip);
      const face = sx * (D.wheelW / 2 - 0.012);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.70, wheelR * 0.70, 0.03, 24), M.rim);
      rim.rotation.z = Math.PI / 2;
      rim.position.x = face;
      w.add(rim);
      // خلفية الجنط (عشان الوش ما يبانش فاضي من برّه)
      const back = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.70, wheelR * 0.70, 0.02, 20), M.dark);
      back.rotation.z = Math.PI / 2;
      back.position.x = -sx * (D.wheelW / 2 - 0.03);
      w.add(back);
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + 0.3;
        const hole = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.15, wheelR * 0.15, 0.045, 8), M.dark);
        hole.rotation.z = Math.PI / 2;
        hole.position.set(face + sx * 0.018, Math.sin(a) * wheelR * 0.34, Math.cos(a) * wheelR * 0.34);
        w.add(hole);
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.19, wheelR * 0.19, 0.05, 12), M.rim);
      hub.rotation.z = Math.PI / 2;
      hub.position.x = face + sx * 0.022;
      w.add(hub);

      w.position.set(sx * (halfW - D.wheelW / 2 - 0.015), wheelR, sz * axle);
      g.add(w);
      wheels.push(w);
    }
  }

  g.userData.dim = D;
  g.userData.wheels = wheels;
  return g;
}
