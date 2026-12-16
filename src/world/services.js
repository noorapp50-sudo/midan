import * as THREE from 'three';
import { LAYOUT } from './roads.js';

// لوحة لافتة بنص عربي مرسوم على كانفس (النص مقروء عادي، من غير قلب)
function signTexture(text, bg, fg) {
  const W = 512, H = 128;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.strokeStyle = fg; x.lineWidth = 7; x.strokeRect(9, 9, W - 18, H - 18);
  x.fillStyle = fg;
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl';
  let size = 72;
  x.font = `700 ${size}px Cairo, sans-serif`;
  while (x.measureText(text).width > W - 44 && size > 24) {
    size -= 3;
    x.font = `700 ${size}px Cairo, sans-serif`;
  }
  x.fillText(text, W / 2, H / 2 + 3);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const mat = (color, rough = 0.92) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.02 });

function box(parent, w, h, d, x, y, z, color, rough) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), color.isMaterial ? color : mat(color, rough));
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function cyl(parent, r0, r1, h, x, y, z, color, seg = 12) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat(color, 0.85));
  m.position.set(x, y, z);
  m.castShadow = true;
  parent.add(m);
  return m;
}

function sign(parent, text, x, y, z, w, h, bg, fg) {
  const tex = signTexture(text, bg, fg);
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.18, roughness: 0.7 }),
  );
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

/* ---------------- الأنواع ---------------- */
function mosque(g) {
  // مصطبة ومدرج بسيط
  box(g, 18.6, 0.6, 13.6, 0, 0.3, 0, 0xded4bd);
  box(g, 8, 0.25, 1.4, 0, 0.72, 7.0, 0xe6ddc9);
  box(g, 6, 0.25, 1.0, 0, 0.95, 7.3, 0xece4d2);
  box(g, 16, 7, 11, 0, 3.5, 0, 0xe9e1cf);
  box(g, 16.4, 0.5, 11.4, 0, 7.1, 0, 0xded4bd);
  // شبابيك
  for (const y of [3.2, 5.3]) {
    for (const x of [-5.2, -2.6, 2.6, 5.2]) box(g, 1.15, 1.9, 0.22, x, y, 5.55, 0x2c4a3f, 0.5);
  }
  for (const x of [-4.4, 0, 4.4]) box(g, 1.1, 1.8, 0.22, x, 3.4, -5.55, 0x2c4a3f, 0.5);
  for (const z of [-2.6, 0.6, 3.4]) {
    box(g, 0.22, 1.8, 1.1, 8.05, 3.4, z, 0x2c4a3f, 0.5);
    box(g, 0.22, 1.8, 1.1, -8.05, 3.4, z, 0x2c4a3f, 0.5);
  }
  // رقبة القبة والقبة
  cyl(g, 4.55, 4.55, 0.9, 0, 7.7, 0, 0xe2d8c2);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(3.95, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x2e8f6d, 0.7));
  dome.position.set(0, 8.1, 0);
  dome.scale.y = 0.88;
  dome.castShadow = true;
  g.add(dome);
  cyl(g, 0.16, 0.16, 1.3, 0, 12.0, 0, 0xc9a227);
  // مأذنة بره كتلة المبنى عند الركن الشمالي، واقفة في الحوش وباينة من الشارع
  cyl(g, 1.5, 1.75, 1.1, -11.2, 0.55, 4.2, 0xded4bd);
  cyl(g, 1.15, 1.3, 18, -11.2, 9.0, 4.2, 0xe9e1cf);
  cyl(g, 1.8, 1.8, 0.35, -11.2, 14.1, 4.2, 0xded4bd);
  cyl(g, 1.35, 1.35, 0.3, -11.2, 18.1, 4.2, 0xded4bd);
  const top = new THREE.Mesh(new THREE.SphereGeometry(1.35, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x2e8f6d, 0.7));
  top.position.set(-11.2, 18.2, 4.2);
  top.castShadow = true;
  g.add(top);
  cyl(g, 0.12, 0.12, 1.3, -11.2, 20.2, 4.2, 0xc9a227);
  for (const y of [8.6, 11.2]) box(g, 0.9, 0.25, 0.22, -10.4, y, 4.2, 0x2c4a3f, 0.5);
  // مدخل بإطار ومحراب
  box(g, 5.0, 5.2, 0.3, 0, 2.6, 5.45, 0xe2d8c2);
  box(g, 4.2, 4.6, 0.4, 0, 2.3, 5.6, 0x3c5f52);
  box(g, 1.5, 3.2, 0.35, 6.6, 1.6, 5.5, 0x2f5a4a, 0.6);
  box(g, 5.2, 0.35, 0.6, 0, 4.85, 5.6, 0xded4bd);
  sign(g, 'مسجد النور', 0, 6.05, 5.75, 7.4, 1.85, '#123f30', '#eaf3e8');
  return { label: 'مسجد', x: 7.6, z: 3.8 };
}

function church(g) {
  box(g, 12, 8, 10, 0, 4, 0, 0xf3f1ea);
  box(g, 12.4, 0.5, 10.4, 0, 8.2, 0, 0xe4e0d4);
  // برج
  box(g, 3.4, 15, 3.4, -4.2, 7.5, -2.2, 0xf3f1ea);
  box(g, 3.8, 0.4, 3.8, -4.2, 15.1, -2.2, 0xe4e0d4);
  box(g, 0.28, 2.4, 0.28, -4.2, 16.4, -2.2, 0xd9c27a);
  box(g, 1.3, 0.28, 0.28, -4.2, 17.2, -2.2, 0xd9c27a);
  box(g, 3.0, 3.6, 0.4, 1.6, 1.8, 5.0, 0x5b3a2a);
  sign(g, 'كنيسة مار جرجس', 1.6, 6.2, 5.06, 8.2, 1.9, '#2a3550', '#f4f2e6');
  return { label: 'كنيسة', x: -4.2, z: -2.2 };
}

function hospital(g) {
  box(g, 20, 11, 12, 0, 5.5, 0, 0xf5f7f8);
  box(g, 20.4, 0.6, 12.4, 0, 11.2, 0, 0xe6e9ea);
  // صليب أحمر على الواجهة
  box(g, 3.4, 1.0, 0.35, 0, 8.4, 6.1, 0xd8342a, 0.6);
  box(g, 1.0, 3.4, 0.35, 0, 8.4, 6.1, 0xd8342a, 0.6);
  // مظلة المدخل
  box(g, 8, 0.35, 3.2, 0, 3.4, 7.2, 0xdfe4e6);
  box(g, 0.4, 3.4, 0.4, -3.6, 1.7, 8.4, 0xcfd6d9);
  box(g, 0.4, 3.4, 0.4, 3.6, 1.7, 8.4, 0xcfd6d9);
  sign(g, 'مستشفى الأمل', 0, 5.6, 6.06, 9.5, 2.0, '#8f1f1f', '#ffffff');
  // إسعاف واقف قدام
  box(g, 4.6, 2.2, 2.1, -5.2, 1.1, 8.6, 0xf7f7f7);
  box(g, 4.6, 0.35, 2.14, -5.2, 1.35, 8.6, 0xd8342a, 0.6);
  box(g, 1.6, 0.9, 2.12, -3.6, 2.0, 8.6, 0x2b3a45);
  for (const [wx, wz] of [[-6.6, 9.5], [-3.8, 9.5]]) {
    const wl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 10), mat(0x1b1b1f, 0.8));
    wl.rotation.z = Math.PI / 2;
    wl.position.set(wx, 0.45, wz);
    g.add(wl);
  }
  return { label: 'مستشفى', x: 0, z: 0 };
}

function school(g) {
  box(g, 22, 9, 12, 0, 4.5, 0, 0xe7d9bd);
  box(g, 22.4, 0.5, 12.4, 0, 9.2, 0, 0xd8c9a8);
  // شبابيك
  for (let i = -4; i <= 4; i++) {
    box(g, 1.9, 1.5, 0.25, i * 2.2, 6.4, 6.05, 0x2c3d4a, 0.5);
    box(g, 1.9, 1.5, 0.25, i * 2.2, 3.4, 6.05, 0x2c3d4a, 0.5);
  }
  // بوّابة
  box(g, 1.0, 3.6, 1.0, -5.4, 1.8, 8.6, 0xd8c9a8);
  box(g, 1.0, 3.6, 1.0, 5.4, 1.8, 8.6, 0xd8c9a8);
  box(g, 11.6, 1.9, 0.5, 0, 4.3, 8.6, 0x1f5a86);
  sign(g, 'مدرسة النيل', 0, 4.3, 8.88, 9.4, 1.6, '#1f5a86', '#ffffff');
  // علم
  cyl(g, 0.1, 0.1, 9, 8.4, 4.5, 8.2, 0xbfc4c8);
  box(g, 2.0, 0.42, 0.06, 9.4, 8.4, 8.2, 0xce1126, 0.8);
  box(g, 2.0, 0.42, 0.06, 9.4, 7.98, 8.2, 0xffffff, 0.8);
  box(g, 2.0, 0.42, 0.06, 9.4, 7.56, 8.2, 0x111111, 0.8);
  return { label: 'مدرسة', x: 8.4, z: 8.2 };
}

function police(g) {
  box(g, 16, 9, 11, 0, 4.5, 0, 0xdfe7ee);
  box(g, 16.4, 0.5, 11.4, 0, 9.2, 0, 0xcdd8e1);
  box(g, 16.2, 1.6, 0.3, 0, 8.1, 5.56, 0x1d3a5c, 0.7);
  sign(g, 'قسم شرطة المدينة', 0, 5.4, 5.62, 9.8, 2.0, '#16294a', '#e8eef7');
  // شرطة على السطح
  box(g, 3.4, 0.5, 1.0, 0, 9.6, 0, 0x22303c);
  box(g, 1.4, 0.42, 0.9, -1.0, 9.9, 0, 0x1f6fd0, 0.5);
  box(g, 1.4, 0.42, 0.9, 1.0, 9.9, 0, 0xd8342a, 0.5);
  // حاجز
  box(g, 6.0, 0.9, 0.3, 0, 0.9, 7.4, 0xf0f0f0, 0.7);
  box(g, 6.0, 0.35, 0.32, 0, 1.2, 7.4, 0x1f6fd0, 0.6);
  return { label: 'شرطة', x: 0, z: 0 };
}

function fuel(g) {
  // أرضية المحطة
  box(g, 26, 0.16, 20, 0, 0.08, 0, 0x9fa6ab, 0.95);
  // مظلة
  box(g, 18, 0.7, 9, 0, 5.4, 0, 0xf2f4f5);
  box(g, 18.4, 0.35, 9.4, 0, 5.0, 0, 0xd7dde1);
  for (const [px, pz] of [[-7, -3.4], [7, -3.4], [-7, 3.4], [7, 3.4]]) box(g, 0.55, 5.2, 0.55, px, 2.6, pz, 0xd7dde1);
  // طلمبات
  for (const px of [-3.2, 3.2]) {
    box(g, 1.1, 2.0, 0.7, px, 1.0, 0, 0xf7f8f9, 0.7);
    box(g, 0.8, 0.55, 0.1, px, 1.5, 0.36, 0x22303c, 0.4);
    box(g, 0.22, 0.9, 0.22, px + 0.75, 1.1, 0, 0x22303c, 0.6);
  }
  // كشك
  box(g, 6, 3.2, 5, 10.5, 1.6, -5.6, 0xf0efe9);
  box(g, 6.4, 0.3, 5.4, 10.5, 3.35, -5.6, 0x2f6b6b);
  box(g, 3.2, 1.5, 0.15, 10.5, 1.9, -3.05, 0x2c3d4a, 0.45);
  // لافتة عالية بالسعر
  cyl(g, 0.18, 0.18, 7.5, -9.4, 3.75, -6.6, 0xbfc4c8);
  box(g, 5.2, 2.4, 0.28, -9.4, 8.2, -6.6, 0x123f6b);
  sign(g, 'محطة بنزين', -9.4, 8.6, -6.45, 4.6, 1.2, '#123f6b', '#ffffff');
  const priceTex = signTexture('٩٫٧٥', '#123f6b', '#ffd166');
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.8), new THREE.MeshStandardMaterial({ map: priceTex, roughness: 0.7 }));
  pm.position.set(-9.4, 7.7, -6.45);
  g.add(pm);
  return { label: 'بنزين', x: -9.4, z: -6.6 };
}

const BUILDERS = { mosque, church, hospital, school, police, fuel };

const WALL = 0xd9d2c2;
const GRASS = 0x4e6b3a;

export function buildServices(scene, blocks) {
  const group = new THREE.Group();
  group.name = 'services';
  const list = [];
  const grassMat = new THREE.MeshStandardMaterial({ color: GRASS, roughness: 1 });
  const wallMat = new THREE.MeshStandardMaterial({ color: WALL, roughness: 0.92 });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b5236, roughness: 0.95 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3f6b32, roughness: 0.9 });
  // تلات درجات أخضر عشان الشجر ما يبقاش لون واحد
  const leafMats = [
    leafMat,
    new THREE.MeshStandardMaterial({ color: 0x4f7d3c, roughness: 0.92 }),
    new THREE.MeshStandardMaterial({ color: 0x33582a, roughness: 0.88 }),
  ];

  for (const b of blocks) {
    if (!b.service || !BUILDERS[b.service]) continue;
    const bw = b.x1 - b.x0, bd = b.z1 - b.z0;
    const cx = (b.x0 + b.x1) / 2;
    // الحوش عند حرف البلوك الناحية الشارع، قد المبنى مرة ونص تقريبًا
    const yardW = Math.min(bw - 12, 30);
    const yardD = Math.min(bd - 12, 24);
    const cz = b.z1 - 5 - yardD / 2;

    // نجيلة في باقي البلوك بدل الأرض الإنترلوك الفاضية
    const BASE = LAYOUT.curbH;
    const lawn = new THREE.Mesh(new THREE.PlaneGeometry(bw - 3, bd - 3), grassMat);
    lawn.rotation.x = -Math.PI / 2;
    lawn.position.set(cx, BASE + 0.008, (b.z0 + b.z1) / 2);
    lawn.receiveShadow = true;
    group.add(lawn);

    // أرضية الحوش
    const slab = new THREE.Mesh(new THREE.BoxGeometry(yardW, 0.16, yardD), new THREE.MeshStandardMaterial({ color: 0xcfc7b8, roughness: 0.95 }));
    slab.position.set(cx, BASE + 0.08, cz);
    slab.receiveShadow = true;
    group.add(slab);

    const g = new THREE.Group();
    g.position.set(cx, BASE + 0.16, cz);
    group.add(g);

    // سور منخفض + بوّابة قدام
    const wh = 1.0, t = 0.32, gw = 8;
    const sideW = Math.max(1, (yardW - gw) / 2);
    box(g, yardW, wh, t, 0, wh / 2, -yardD / 2, WALL);
    box(g, t, wh, yardD, -yardW / 2, wh / 2, 0, WALL);
    box(g, t, wh, yardD, yardW / 2, wh / 2, 0, WALL);
    box(g, sideW, wh, t, -(gw / 2 + sideW / 2), wh / 2, yardD / 2, WALL);
    box(g, sideW, wh, t, (gw / 2 + sideW / 2), wh / 2, yardD / 2, WALL);
    box(g, 0.75, 2.3, 0.75, -gw / 2, 1.15, yardD / 2, 0xd8cfbe);
    box(g, 0.75, 2.3, 0.75, gw / 2, 1.15, yardD / 2, 0xd8cfbe);
    box(g, gw + 1.6, 0.4, 0.8, 0, 2.45, yardD / 2, 0xd8cfbe);
    // سور الحوش بيغطي الحواف، فبنشيل الأطراف اللي برّه البلوك
    // شجرة بتاج من ٣–٥ كرات بأحجام وألوان مختلفة وميل بسيط في الجذع (مش لولي بوب)
    const treeAt = (tx, tz) => {
      const tree = new THREE.Group();
      const h = 2.7 + rnd2() * 1.3;
      const lean = (rnd2() - 0.5) * 0.16;
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.26, h, 6), trunkMat);
      tr.position.set(0, h / 2, 0);
      tr.rotation.z = lean;
      tr.castShadow = true;
      tree.add(tr);
      const crown = new THREE.Group();
      crown.position.set(-lean * h * 0.55, h - 0.25, 0);
      const s = 0.85 + rnd2() * 0.55;
      const balls = 3 + Math.floor(rnd2() * 3);
      for (let k = 0; k < balls; k++) {
        const r = (0.95 + rnd2() * 0.7) * s;
        const lf = new THREE.Mesh(new THREE.SphereGeometry(r, 7, 5), leafMats[k % leafMats.length]);
        // تاج مسطّح وممدود أفقي مش كورة كاملة
        lf.scale.set(1.15 + rnd2() * 0.3, 0.55 + rnd2() * 0.2, 1.15 + rnd2() * 0.3);
        lf.position.set((rnd2() - 0.5) * 1.9 * s, (rnd2() - 0.25) * 0.85 * s, (rnd2() - 0.5) * 1.9 * s);
        lf.rotation.set(rnd2() * 3, rnd2() * 3, rnd2() * 3);
        lf.castShadow = true;
        crown.add(lf);
      }
      tree.add(crown);
      tree.position.set(tx, BASE + 0.02, tz);
      tree.rotation.y = rnd2() * Math.PI * 2;
      group.add(tree);
    };
    let seed = 7919 + Math.round(Math.abs(b.x0) * 13 + Math.abs(b.z0) * 29);
    const rnd2 = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    let placed = 0;
    for (let i = 0; i < 26 && placed < 10; i++) {
      const tx = b.x0 + 7 + rnd2() * (bw - 14);
      const tz = b.z0 + 7 + rnd2() * (bd - 14);
      if (Math.abs(tx - cx) < yardW / 2 + 5 && Math.abs(tz - cz) < yardD / 2 + 5) continue;
      if (Math.abs(tx - cx) < 9 && tz > cz) continue; // سيب مدخل الحوش فاضي
      treeAt(tx, tz);
      placed++;
    }

    // ---- حديقة: ممرات مرصوفة + أحواض + مقاعد + إنارة ----
    {
      const BASE2 = BASE + 0.012;
      const paveMat = new THREE.MeshStandardMaterial({ color: 0xc8bfae, roughness: 0.95 });
      const soilMat = new THREE.MeshStandardMaterial({ color: 0x6b5236, roughness: 1 });
      const woodMat = new THREE.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 0.85 });
      const metalMat = new THREE.MeshStandardMaterial({ color: 0x3a3f45, roughness: 0.6, metalness: 0.35 });
      const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0x3a3320, roughness: 0.4 });
      const lx0 = b.x0 + 4, lx1 = b.x1 - 4, lz0 = b.z0 + 4, lz1 = b.z1 - 4;
      const inYard = (x, z) => Math.abs(x - cx) < yardW / 2 + 3 && Math.abs(z - cz) < yardD / 2 + 3;
      // ممرين متقاطعين
      const pathW = 3.2;
      const addPath = (x0, x1, z0, z1) => {
        const pm = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), paveMat);
        pm.rotation.x = -Math.PI / 2;
        pm.position.set((x0 + x1) / 2, BASE2, (z0 + z1) / 2);
        pm.receiveShadow = true;
        group.add(pm);
      };
      const mx = (lx0 + lx1) / 2, mz = (lz0 + lz1) / 2;
      addPath(lx0, lx1, mz - pathW / 2, mz + pathW / 2);
      addPath(mx - pathW / 2, mx + pathW / 2, lz0, lz1);
      // أحواض زرع
      const beds = [[lx0 + 3, lz0 + 3], [lx1 - 6, lz0 + 3], [lx0 + 3, lz1 - 6], [lx1 - 6, lz1 - 6]];
      for (const [bx, bz] of beds) {
        if (inYard(bx, bz)) continue;
        const rim = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.34, 4.4), soilMat);
        rim.position.set(bx + 1.5, BASE + 0.17, bz + 1.5);
        rim.receiveShadow = true;
        group.add(rim);
        const hedge = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.55, 3.9), leafMats[1]);
        hedge.position.set(bx + 1.5, BASE + 0.52, bz + 1.5);
        hedge.castShadow = true;
        group.add(hedge);
      }
      // مقاعد على حافة الممر
      const benchAt = (bx, bz, ry) => {
        if (inYard(bx, bz)) return;
        const bg = new THREE.Group();
        const seat = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.09, 0.46), woodMat);
        seat.position.set(0, 0.46, 0);
        bg.add(seat);
        const back = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.42, 0.07), woodMat);
        back.position.set(0, 0.70, -0.20);
        bg.add(back);
        for (const sx of [-0.7, 0.7]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.46, 0.42), metalMat);
          leg.position.set(sx, 0.23, 0);
          bg.add(leg);
        }
        bg.position.set(bx, BASE, bz);
        bg.rotation.y = ry;
        bg.traverse((o) => { if (o.isMesh) o.castShadow = true; });
        group.add(bg);
      };
      for (let i = 0; i < 4; i++) {
        const t = 0.2 + i * 0.2;
        benchAt(lx0 + (lx1 - lx0) * t, mz + pathW / 2 + 0.9, Math.PI);
        benchAt(lx0 + (lx1 - lx0) * t, mz - pathW / 2 - 0.9, 0);
      }
      // إنارة الحديقة
      const lampAt = (px2, pz2) => {
        if (inYard(px2, pz2)) return;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 3.1, 6), metalMat);
        post.position.set(px2, BASE + 1.55, pz2);
        post.castShadow = true;
        group.add(post);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 8, 6), bulbMat);
        head.position.set(px2, BASE + 3.2, pz2);
        group.add(head);
      };
      lampAt(mx + pathW / 2 + 0.8, mz + pathW / 2 + 0.8);
      lampAt(mx - pathW / 2 - 0.8, mz - pathW / 2 - 0.8);
      lampAt(lx0 + 2, mz + pathW / 2 + 0.8);
      lampAt(lx1 - 2, mz - pathW / 2 - 0.8);
      // ---- كشك الشاي في نص الجرين: قاعدة + جسم + إطار + سقف + شباك بيع + باب + لافتة
      const kx = mx + pathW / 2 + 2.9, kz = cz - yardD / 2 - 4.0;
      if (!inYard(kx, kz)) {
        const kiosk = new THREE.Group();
        kiosk.position.set(kx, BASE, kz);
        kiosk.rotation.y = -Math.PI / 2;      // الواجهة على الممر
        group.add(kiosk);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x2f8f8f, roughness: 0.78 });
        const trimMat = new THREE.MeshStandardMaterial({ color: 0xe9e4d6, roughness: 0.9 });
        box(kiosk, 3.30, 0.14, 2.50, 0, 0.07, 0, 0xbfb6a4);            // قاعدة
        box(kiosk, 3.00, 2.45, 2.20, 0, 1.36, 0, bodyMat);             // جسم الكشك
        box(kiosk, 3.36, 0.34, 2.50, 0, 2.72, 0, bodyMat);             // إطار علوي
        box(kiosk, 3.72, 0.16, 2.88, 0, 2.95, 0, trimMat);             // سقف ببروز
        box(kiosk, 1.50, 0.95, 0.09, -0.45, 1.88, 1.12, 0x22303c);     // شباك بيع
        box(kiosk, 1.72, 0.10, 0.44, -0.45, 1.36, 1.28, trimMat);      // منضدة
        box(kiosk, 0.86, 2.05, 0.09, 0.86, 1.10, 1.12, 0x2b3b46);      // باب
        box(kiosk, 0.11, 0.11, 0.11, 1.18, 1.10, 1.20, 0xd9b64a);      // مقبض
        const kSign = new THREE.Mesh(
          new THREE.PlaneGeometry(1.95, 0.46),
          new THREE.MeshStandardMaterial({ map: signTexture('كشك الشاي', '#2f8f8f', '#ffffff'), roughness: 0.7 }),
        );
        kSign.position.set(-0.20, 2.72, 1.27);
        kiosk.add(kSign);
        // مظلة صغيرة فوق شباك البيع، متسندة على حاملين مايلين من الحيطة (مش أعمدة قدام الشباك)
        box(kiosk, 1.94, 0.07, 0.72, -0.45, 2.42, 1.44, 0xd9c9a3);
        for (const ax of [-1.32, 0.42]) {
          const br = box(kiosk, 0.05, 0.05, 0.80, ax, 2.26, 1.42, 0x3a3f45);
          br.rotation.x = -0.55;
        }
        // طاولة وكرسيين على جنب، مش قدام الشباك
        cyl(kiosk, 0.34, 0.34, 0.06, -1.62, 0.88, 2.55, 0x8a6a48, 12);
        cyl(kiosk, 0.06, 0.06, 0.86, -1.62, 0.44, 2.55, 0x3a3f45, 8);
        const stool = (sx, sz) => {
          cyl(kiosk, 0.19, 0.19, 0.05, sx, 0.52, sz, 0xb8452f, 12);
          for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            cyl(kiosk, 0.022, 0.022, 0.50, sx + Math.cos(a) * 0.12, 0.26, sz + Math.sin(a) * 0.12, 0x8f3a28, 5);
          }
        };
        stool(-2.05, 2.05);
        stool(-1.15, 2.75);
        // سلة زبالة صغيرة
        cyl(kiosk, 0.20, 0.17, 0.62, -2.30, 0.31, 1.45, 0x37504a, 10);
      }
    }

    const info = BUILDERS[b.service](g);
    list.push({ type: b.service, label: info.label, x: cx, z: cz });
  }
  scene.add(group);
  return { group, services: list };
}
