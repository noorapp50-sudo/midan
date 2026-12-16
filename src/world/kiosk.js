import * as THREE from 'three';

/* كشك شاي على رصيف الكورنيش: فتحة شباك حقيقية بعمق وداخل مفروش، باب بفريم،
   كسوة خشب على الجناب، حرف معدني على السقف، وأثر استخدام عند القاعدة. */

function signTexture(text, bg, fg) {
  const W = 512, H = 160;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.strokeStyle = fg; x.lineWidth = 6; x.strokeRect(10, 10, W - 20, H - 20);
  x.fillStyle = fg;
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl';
  let size = 54;
  x.font = `700 ${size}px Cairo, sans-serif`;
  while (x.measureText(text).width > W - 70 && size > 20) {
    size -= 2;
    x.font = `700 ${size}px Cairo, sans-serif`;
  }
  x.fillText(text, W / 2, H / 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function shadowTexture() {
  const S = 128;
  const c = document.createElement('canvas');
  c.width = S; c.height = S;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(0,0,0,0.42)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.24)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const mat = (color, rough = 0.9, metal = 0.02) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });

function box(parent, w, h, d, x, y, z, material) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material.isMaterial ? material : mat(material));
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function cyl(parent, r0, r1, h, x, y, z, material, seg = 12) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), material.isMaterial ? material : mat(material, 0.7, 0.15));
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function buildTeaKiosk() {
  const g = new THREE.Group();

  const TEAL = mat(0x2f8f8f, 0.78);
  const TEAL_D = mat(0x26797a, 0.8);
  const TRIM = mat(0xe9e4d6, 0.9);
  const WOOD = mat(0x8a6a48, 0.92);
  const WOOD_D = mat(0x6d5236, 0.94);
  const STEEL = mat(0x9aa3a8, 0.45, 0.55);
  const DARK = mat(0x2b3b46, 0.8);
  const GLASS = new THREE.MeshStandardMaterial({ color: 0x18232b, roughness: 0.25, metalness: 0.1 });
  const INNER = mat(0xc9b58e, 0.95);
  const FLOOR = mat(0x7d6a52, 0.95);

  // قاعدة حجرية + غبار الاستخدام عند الأرض
  box(g, 3.34, 0.16, 2.54, 0, 0.08, 0, TRIM);
  box(g, 3.10, 0.10, 2.30, 0, 0.20, 0, mat(0xc2b49a, 1));

  const H = 2.70, T = 0.12, D = 2.20, Wd = 3.00;
  const winX0 = -1.15, winX1 = 0.35, winY0 = 1.45, winY1 = 2.32;

  // وش الكشك: بنبنيه حوالين فتحة الشباك بدل لوح سادة
  box(g, Wd, winY0, T, 0, 0.25 + winY0 / 2, D / 2 - T / 2, TEAL);                       // تحت الشباك
  box(g, Wd, H - winY1, T, 0, 0.25 + (winY1 + H) / 2, D / 2 - T / 2, TEAL);             // فوق الشباك
  box(g, winX0 + Wd / 2, winY1 - winY0, T, (-Wd / 2 + winX0) / 2, 0.25 + (winY0 + winY1) / 2, D / 2 - T / 2, TEAL);
  box(g, Wd / 2 - winX1, winY1 - winY0, T, (winX1 + Wd / 2) / 2, 0.25 + (winY0 + winY1) / 2, D / 2 - T / 2, TEAL);

  // ضهر وجناب وأرضية داخلية
  box(g, Wd, H, T, 0, 0.25 + H / 2, -D / 2 + T / 2, TEAL);
  box(g, T, H, D, -Wd / 2 + T / 2, 0.25 + H / 2, 0, TEAL_D);
  box(g, T, H, D, Wd / 2 - T / 2, 0.25 + H / 2, 0, TEAL_D);
  box(g, Wd - 2 * T, 0.10, D - 2 * T, 0, 0.25 + winY0 - 0.05, 0, FLOOR);                 // أرضية جوه
  box(g, Wd - 2 * T, H - winY0, 0.06, 0, 0.25 + (winY0 + H) / 2, -D / 2 + T + 0.03, INNER); // حيطة جوّه فاتحة

  // رف جوه + براد شاي + كاتل + كوبايات + لمبة معلّقة
  box(g, Wd - 0.5, 0.05, 0.34, -0.25, 1.95, -0.55, WOOD_D);
  cyl(g, 0.17, 0.19, 0.46, -0.62, winY0 + 0.48, -0.30, STEEL, 14);                       // براد
  cyl(g, 0.05, 0.05, 0.12, -0.62, winY0 + 0.78, -0.30, STEEL, 8);                        // صنبور
  cyl(g, 0.12, 0.14, 0.22, 0.10, winY0 + 0.36, -0.35, mat(0xcf5b3f, 0.5, 0.3), 12);      // كاتل
  for (let i = 0; i < 5; i++) {
    cyl(g, 0.042, 0.034, 0.09, -0.10 + i * 0.13, winY0 + 0.30, 0.32, mat(0xf2efe6, 0.7), 10);
  }
  cyl(g, 0.02, 0.02, 0.42, -0.40, 2.10, 0.10, mat(0x3a3f45, 0.6, 0.4), 6);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshStandardMaterial({ color: 0xfff3d0, emissive: 0xffe8b0, emissiveIntensity: 1.4, roughness: 0.6 }));
  bulb.position.set(-0.40, 1.87, 0.10);
  g.add(bulb);
  const lampLight = new THREE.PointLight(0xffe3b0, 0.9, 4.5, 2);
  lampLight.position.set(-0.40, 1.80, 0.15);
  g.add(lampLight);

  // إطار الشباك + منضدة البيع + حرف معدني
  const frameMat = mat(0xd9d2c2, 0.8);
  box(g, winX1 - winX0 + 0.16, 0.07, 0.16, (winX0 + winX1) / 2, winY1 + 0.03, D / 2 - T / 2, frameMat);
  box(g, winX1 - winX0 + 0.16, 0.07, 0.16, (winX0 + winX1) / 2, winY0 - 0.03, D / 2 - T / 2, frameMat);
  box(g, 0.07, winY1 - winY0, 0.16, winX0 - 0.04, (winY0 + winY1) / 2, D / 2 - T / 2, frameMat);
  box(g, 0.07, winY1 - winY0, 0.16, winX1 + 0.04, (winY0 + winY1) / 2, D / 2 - T / 2, frameMat);
  box(g, winX1 - winX0 + 0.30, 0.09, 0.46, (winX0 + winX1) / 2, winY0 - 0.12, D / 2 + 0.10, TRIM);  // منضدة
  box(g, winX1 - winX0 + 0.30, 0.06, 0.10, (winX0 + winX1) / 2, winY0 - 0.19, D / 2 + 0.28, TRIM);

  // باب بفريم وشرايح
  const dx0 = 0.42, dx1 = 1.40, dh = 2.12;
  box(g, dx1 - dx0 + 0.14, 0.08, 0.14, (dx0 + dx1) / 2, dh + 0.04, D / 2 + 0.02, frameMat);
  box(g, 0.07, dh, 0.14, dx0 - 0.04, 0.25 + dh / 2, D / 2 + 0.02, frameMat);
  box(g, 0.07, dh, 0.14, dx1 + 0.04, 0.25 + dh / 2, D / 2 + 0.02, frameMat);
  box(g, dx1 - dx0, dh, 0.07, (dx0 + dx1) / 2, 0.25 + dh / 2, D / 2 + 0.05, mat(0x6d5236, 0.93));
  // شرايح خشب رأسية على الباب + قبقاب
  for (let i = 0; i < 5; i++) {
    const sw = (dx1 - dx0 - 0.14) / 5;
    box(g, sw - 0.02, dh - 0.16, 0.03, dx0 + 0.07 + sw * (i + 0.5), 0.25 + dh / 2, D / 2 + 0.10, mat(i % 2 ? 0x8a6a48 : 0x7d5f3f, 0.92));
  }
  box(g, dx1 - dx0 - 0.06, 0.10, 0.04, (dx0 + dx1) / 2, 0.31, D / 2 + 0.11, mat(0x5b452c, 0.95));
  cyl(g, 0.035, 0.035, 0.16, dx0 + 0.14, 1.28, D / 2 + 0.13, mat(0xd9b64a, 0.4, 0.7), 8).rotation.z = Math.PI / 2;

  // كسوة خشب على الجناب (قوائم رأسية)
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const z = -D / 2 + 0.24 + i * (D - 0.48) / 4;
      box(g, 0.05, H - 0.22, 0.30, sx * (Wd / 2 + 0.015), 0.25 + H / 2 - 0.06, z, WOOD);
    }
  }

  // سقف + حرف معدني على الحواف
  box(g, Wd + 0.44, 0.14, D + 0.44, 0, 0.25 + H + 0.07, 0, TRIM);
  box(g, Wd + 0.50, 0.05, D + 0.50, 0, 0.25 + H - 0.01, 0, mat(0xb9b2a2, 0.7, 0.3));

  // مظلة فوق الشباك
  box(g, winX1 - winX0 + 0.42, 0.06, 0.66, (winX0 + winX1) / 2, 0.25 + winY1 + 0.30, D / 2 + 0.28, mat(0xd9c9a3, 0.9));
  box(g, winX1 - winX0 + 0.42, 0.05, 0.06, (winX0 + winX1) / 2, 0.25 + winY1 + 0.24, D / 2 + 0.59, mat(0xc0b190, 0.9));

  // لافتة الكشك (بهامش فوق وتحت)
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.10, 0.62),
    new THREE.MeshStandardMaterial({ map: signTexture('كشك الشاي', '#2f8f8f', '#ffffff'), roughness: 0.75 }),
  );
  sign.position.set(-0.35, 0.25 + H - 0.34, D / 2 + 0.045);
  g.add(sign);
  box(g, 2.24, 0.70, 0.03, -0.35, 0.25 + H - 0.34, D / 2 + 0.02, mat(0x1f5f60, 0.9));

  // ظل تلامس تحت الكشك
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 4.0), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2;
  sh.position.set(0, 0.012, 0.15);
  g.add(sh);

  // طاولة وكرسيين على جنب، بمسافات صح وظل تلامس
  const table = new THREE.Group();
  table.position.set(-2.45, 0, 1.30);
  // سطح الطربيزة: سمك ٦ سم وحرف أغمق حواليه
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.06, 0.86), WOOD);
  top.position.y = 0.75;
  top.castShadow = true;
  top.receiveShadow = true;
  table.add(top);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.035, 0.90), WOOD_D);
  edge.position.y = 0.715;
  table.add(edge);
  // صندوق تحت السطح + ٤ رجلين
  const apron = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.10, 0.74), WOOD_D);
  apron.position.y = 0.655;
  table.add(apron);
  for (const [lx, lz] of [[-0.36, -0.36], [0.36, -0.36], [-0.36, 0.36], [0.36, 0.36]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.06), WOOD_D);
    leg.position.set(lx, 0.36, lz);
    leg.castShadow = true;
    table.add(leg);
  }
  const tsh = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
  tsh.rotation.x = -Math.PI / 2;
  tsh.position.y = 0.012;
  table.add(tsh);
  g.add(table);

  // كرسي كافيتريا: مقعد + ظهر بشرايح + ٤ رجلين
  const chair = (sx, sz, ry) => {
    const c = new THREE.Group();
    c.position.set(sx, 0, sz);
    c.rotation.y = ry;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.05, 0.42), WOOD);
    seat.position.y = 0.45;
    seat.castShadow = true;
    seat.receiveShadow = true;
    c.add(seat);
    // ظهر: قائمتين + ٣ شرايح
    for (const bx of [-0.19, 0.19]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.46, 0.045), WOOD_D);
      post.position.set(bx, 0.68, -0.19);
      post.castShadow = true;
      c.add(post);
    }
    for (let i = 0; i < 3; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.10, 0.03), WOOD);
      slat.position.set(0, 0.58 + i * 0.13, -0.19);
      slat.castShadow = true;
      c.add(slat);
    }
    for (const [lx, lz] of [[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.45, 0.04), WOOD_D);
      leg.position.set(lx, 0.225, lz);
      leg.castShadow = true;
      c.add(leg);
    }
    const cs = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }));
    cs.rotation.x = -Math.PI / 2;
    cs.position.y = 0.011;
    c.add(cs);
    g.add(c);
  };
  chair(-2.45, 2.15, Math.PI);
  chair(-3.25, 1.30, Math.PI / 2);
  chair(-2.45, 0.45, 0);

  // سلة زبالة
  cyl(g, 0.14, 0.12, 0.44, 2.10, 0.22, 1.35, mat(0x37504a, 0.85), 12);

  return g;
}
