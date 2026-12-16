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


function cylPost(parent) {
  const p = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.95, 10), M(0xb9bfc4, 0.55));
  p.position.set(0, 0.48, 0);
  p.castShadow = true;
  parent.add(p);
  return p;
}

// حاجز خرساني بمقطع الجيرسي الحقيقي (قاعدة عريضة ووش مايل) بدل البوكس
function jerseyGeo(len) {
  const sh = new THREE.Shape();
  sh.moveTo(-0.32, 0);
  sh.lineTo(0.32, 0);
  sh.lineTo(0.32, 0.09);
  sh.lineTo(0.17, 0.30);
  sh.lineTo(0.13, 0.80);
  sh.lineTo(-0.13, 0.80);
  sh.lineTo(-0.17, 0.30);
  sh.lineTo(-0.32, 0.09);
  sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: len, bevelEnabled: false, curveSegments: 2 });
  g.translate(0, 0, -len / 2);
  g.rotateY(Math.PI / 2);
  g.computeVertexNormals();
  return g;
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
  const jGeo = jerseyGeo(2.3);
  const jMat = M(0xd9d6cd, 0.95);
  for (const [jx, jz, jr] of jerseys) {
    const b = new THREE.Mesh(jGeo, jMat);
    b.position.set(jx, 0, jz);
    b.rotation.y = jr;
    b.castShadow = true;
    b.receiveShadow = true;
    g.add(b);
    solid.push({ x0: x + jx - 1.3, x1: x + jx + 1.3, z0: z + jz - 0.45, z1: z + jz + 0.45 });
  }

  // حاجز بوّابة أحمر/أبيض على مدخل الحارة (عمود + دراع مخطط + ثقل)
  const boom = new THREE.Group();
  boom.position.set(-3.6, 0, -1.9);
  box(boom, 0.34, 0.22, 0.34, 0, 0.11, 0, 0x8d949a, 0.7);
  cylPost(boom);
  box(boom, 0.30, 0.52, 0.30, 0, 0.55, 0, 0xd8d5cc, 0.8);
  box(boom, 0.34, 0.10, 0.34, 0, 0.86, 0, 0x9aa3a8, 0.6);
  const segN = 6;
  for (let i = 0; i < segN; i++) {
    const col = i % 2 === 0 ? 0xd8342a : 0xf4f2ec;
    const seg = box(boom, 0.10, 0.11, 0.62, 0, 0.92, 0.42 + i * 0.62, col, 0.75);
    seg.rotation.x = 0;
  }
  box(boom, 0.26, 0.30, 0.20, 0, 0.92, -0.16, 0x4a5560, 0.8);
  g.add(boom);

  // أكياس رمل مدوّرة مرصوصة هرميًا (مش صناديق)
  {
    const bagMat = M(0xb9a887, 1);
    const bagGeo = new THREE.SphereGeometry(0.5, 8, 6);
    bagGeo.scale(0.92, 0.34, 0.54);
    const rows = [
      [0, 0.15, 0], [0, 0.15, 1], [0, 0.15, 2],
      [1, 0.42, 0], [1, 0.42, 1],
      [2, 0.68, 0.5],
    ];
    for (const [lvl, y, k] of rows) {
      const b = new THREE.Mesh(bagGeo, bagMat);
      b.position.set(4.9 + (lvl === 1 ? 0.06 : 0), y, -3.4 + k * 0.56 + (lvl === 1 ? 0.28 : 0));
      b.rotation.y = (k % 2 ? 1 : -1) * 0.06;
      b.castShadow = true;
      b.receiveShadow = true;
      g.add(b);
    }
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
