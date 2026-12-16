import * as THREE from 'three';

function signTexture(text, bg, fg, W = 512, H = 256) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.strokeStyle = fg; x.lineWidth = 10; x.strokeRect(12, 12, W - 24, H - 24);
  x.fillStyle = fg;
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl';
  let size = 150;
  x.font = `700 ${size}px Cairo, sans-serif`;
  while (x.measureText(text).width > W - 60 && size > 40) {
    size -= 6;
    x.font = `700 ${size}px Cairo, sans-serif`;
  }
  x.fillText(text, W / 2, H / 2 + 6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const M = (color, rough = 0.9) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.03 });

function box(g, w, h, d, x, y, z, color, rough) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(color, rough));
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  g.add(m);
  return m;
}

// شرطي واقف: جسم كحلي، وش، كاب، وحزام
function officer(g, x, z, ry) {
  const o = new THREE.Group();
  o.position.set(x, 0, z);
  o.rotation.y = ry;
  box(o, 0.46, 0.62, 0.26, 0, 1.16, 0, 0x1b2a44);
  box(o, 0.4, 0.42, 0.24, 0, 0.62, 0, 0x18233a);
  box(o, 0.16, 0.4, 0.18, -0.11, 0.24, 0, 0x141d2f);
  box(o, 0.16, 0.4, 0.18, 0.11, 0.24, 0, 0x141d2f);
  box(o, 0.12, 0.42, 0.14, -0.29, 1.16, 0, 0x1b2a44);
  box(o, 0.12, 0.42, 0.14, 0.29, 1.16, 0, 0x1b2a44);
  box(o, 0.2, 0.22, 0.2, 0, 1.58, 0, 0xc98d5c);
  box(o, 0.24, 0.09, 0.24, 0, 1.72, 0, 0x101a2c);
  box(o, 0.3, 0.05, 0.26, 0, 1.67, 0.03, 0x101a2c);
  box(o, 0.5, 0.06, 0.28, 0, 0.86, 0, 0x0f1522);
  g.add(o);
  return o;
}

export function buildCheckpoint(scene, x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);

  // كشك الكمين
  box(g, 3.0, 2.5, 2.2, 6.6, 1.25, 0, 0xe8e4d8);
  box(g, 3.3, 0.18, 2.5, 6.6, 2.58, 0, 0x9aa3a8);
  box(g, 1.7, 0.9, 0.08, 6.6, 1.75, 1.12, 0x2c3d4a, 0.4);
  box(g, 0.7, 1.7, 0.08, 7.9, 0.85, 1.12, 0x33465c);
  // لافتة الكشك
  const t1 = signTexture('كمين شرطة', '#16294a', '#ffffff');
  const s1 = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.0), new THREE.MeshStandardMaterial({ map: t1, emissiveMap: t1, emissive: 0xffffff, emissiveIntensity: 0.15, roughness: 0.7 }));
  s1.position.set(6.6, 3.1, 1.14);
  g.add(s1);

  // حواجز خرسانية بتضيّق الطريق وتسدّ ناحية
  const jerseys = [
    [-1.6, -2.6, 0.05], [1.4, -2.2, -0.06], [4.0, -1.6, 0.04],
    [-1.6, 2.4, -0.04], [1.2, 2.0, 0.05], [3.6, 1.5, -0.03],
  ];
  const solid = [];
  for (const [jx, jz, jr] of jerseys) {
    const b = box(g, 2.4, 0.85, 0.62, jx, 0.42, jz, 0xd8d5cc);
    b.rotation.y = jr;
    const stripe = box(g, 2.42, 0.22, 0.64, jx, 0.72, jz, 0xd8342a, 0.8);
    stripe.rotation.y = jr;
    solid.push({ x0: x + jx - 1.3, x1: x + jx + 1.3, z0: z + jz - 0.45, z1: z + jz + 0.45 });
  }

  // أكياس رمل
  for (let i = 0; i < 6; i++) {
    box(g, 0.9, 0.32, 0.5, 4.9 + (i % 2) * 0.1, 0.16 + i * 0.0, -3.4 + (i % 3) * 0.55, 0xb9a887, 1);
    box(g, 0.9, 0.32, 0.5, 4.9, 0.16, -3.4 + (i % 3) * 0.55, 0xb9a887, 1);
  }

  // لوحة «قف» على عمود
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.6, 8), M(0xbfc4c8, 0.6));
  pole.position.set(-3.4, 1.3, 0.2);
  g.add(pole);
  const t2 = signTexture('قف', '#c1121f', '#ffffff', 256, 256);
  const s2 = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshStandardMaterial({ map: t2, emissiveMap: t2, emissive: 0xffffff, emissiveIntensity: 0.2, roughness: 0.7 }));
  s2.position.set(-3.4, 2.5, 0.28);
  g.add(s2);

  // شرطيين
  officer(g, -2.4, 3.6, 0.4);
  officer(g, 5.2, 2.6, -0.5);

  scene.add(g);
  return { group: g, x, z, colliders: solid };
}
