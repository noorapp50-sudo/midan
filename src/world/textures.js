import * as THREE from 'three';

function cv(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function noise(ctx, w, h, amount, alpha) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * amount;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
    if (alpha != null) d[i + 3] = alpha;
  }
  ctx.putImageData(img, 0, 0);
}

export function asphaltTexture() {
  const S = 512;
  const c = cv(S, S), x = c.getContext('2d');
  x.fillStyle = '#6b6963';
  x.fillRect(0, 0, S, S);
  // بقع كبيرة: أسفلت جديد/قديم، زيت، ترقيعات
  for (let i = 0; i < 26; i++) {
    const cx = Math.random() * S, cy = Math.random() * S, r = 50 + Math.random() * 140;
    const dark = Math.random() < 0.55;
    const col = dark ? '78,76,71' : '124,121,113';
    const a = 0.10 + Math.random() * 0.12;
    // draw wrapped copies so the tile repeats without a visible edge
    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        const g = x.createRadialGradient(cx + ox * S, cy + oy * S, 0, cx + ox * S, cy + oy * S, r);
        g.addColorStop(0, `rgba(${col},${a})`);
        g.addColorStop(1, `rgba(${col},0)`);
        x.fillStyle = g;
        x.beginPath(); x.arc(cx + ox * S, cy + oy * S, r, 0, 7); x.fill();
      }
    }
  }
  // ترقيعات: مستطيلات بحواف خشنة ودرجة مختلفة
  for (let i = 0; i < 7; i++) {
    const w = 50 + Math.random() * 130, h = 40 + Math.random() * 110;
    const px = Math.random() * (S - w), py = Math.random() * (S - h);
    x.save();
    x.beginPath();
    x.moveTo(px, py);
    for (let k = 0; k <= 8; k++) x.lineTo(px + (w * k) / 8, py + (Math.random() - 0.5) * 6);
    for (let k = 0; k <= 8; k++) x.lineTo(px + w + (Math.random() - 0.5) * 6, py + (h * k) / 8);
    for (let k = 8; k >= 0; k--) x.lineTo(px + (w * k) / 8, py + h + (Math.random() - 0.5) * 6);
    for (let k = 8; k >= 0; k--) x.lineTo(px + (Math.random() - 0.5) * 6, py + (h * k) / 8);
    x.closePath();
    const tone = Math.random() < 0.5 ? '96,93,87' : '84,82,77';
    x.fillStyle = `rgba(${tone},${0.16 + Math.random() * 0.14})`;
    x.fill();
    x.restore();
  }
  // حصى ناعم
  for (let i = 0; i < 2600; i++) {
    const r = 1.4 + Math.random() * 2.8;
    const g = 78 + Math.random() * 52;
    x.fillStyle = `rgba(${g},${g - 2},${g - 6},${0.10 + Math.random() * 0.16})`;
    x.beginPath(); x.arc(Math.random() * S, Math.random() * S, r, 0, 7); x.fill();
  }
  // حبيبات دقيقة
  for (let i = 0; i < 5000; i++) {
    const g = 70 + Math.random() * 70;
    x.fillStyle = `rgba(${g},${g - 2},${g - 5},0.35)`;
    x.fillRect(Math.random() * S, Math.random() * S, 1, 1);
  }
  // شقوق قصيرة متفرقة (مش خطوط كاملة بتعمل شبكة بلاط)
  for (let i = 0; i < 5; i++) {
    x.strokeStyle = `rgba(42,40,38,${0.10 + Math.random() * 0.08})`;
    x.lineWidth = 1.0 + Math.random() * 1.0;
    let px = S * 0.25 + Math.random() * S * 0.5, py = S * 0.25 + Math.random() * S * 0.5;
    x.beginPath(); x.moveTo(px, py);
    for (let k = 0; k < 5; k++) {
      px += (Math.random() - 0.5) * 40; py += (Math.random() - 0.5) * 40;
      x.lineTo(px, py);
    }
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function wallTexture() {
  const S = 256;
  const c = cv(S, S), x = c.getContext('2d');
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, S, S);
  // soft plaster mottle
  for (let i = 0; i < 90; i++) {
    const cx = Math.random() * S, cy = Math.random() * S, r = 18 + Math.random() * 70;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    const v = Math.random() < 0.6 ? 233 : 252;
    g.addColorStop(0, `rgba(${v},${v - 3},${v - 10},0.55)`);
    g.addColorStop(1, `rgba(${v},${v - 3},${v - 10},0)`);
    x.fillStyle = g;
    x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  }
  // trowel marks
  for (let i = 0; i < 40; i++) {
    x.strokeStyle = `rgba(214,209,199,${0.07 + Math.random() * 0.09})`;
    x.lineWidth = 1 + Math.random() * 2.6;
    const y = Math.random() * S;
    x.beginPath(); x.moveTo(0, y); x.lineTo(S, y + (Math.random() - 0.5) * 12); x.stroke();
  }
  // speckles
  for (let i = 0; i < 600; i++) {
    const v = 198 + Math.random() * 44;
    x.fillStyle = `rgba(${v},${v},${v - 8},0.3)`;
    x.fillRect(Math.random() * S, Math.random() * S, 1.7, 1.7);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function sidewalkTexture() {
  // إنترلوك حقيقي: بلاطات ٢:١ متعرّجة (herringbone) مش مربعات
  const S = 512;
  const c = cv(S, S), x = c.getContext('2d');
  x.fillStyle = '#6e6960';           // لون الفواصل (رمل + أسمنت)
  x.fillRect(0, 0, S, S);

  const u = 64;                       // وحدة البلاطة = 64px، فالبلاطة 128×64
  const gap = 3;
  const cols = S / u, rows = S / u;
  const used = new Array(cols * rows).fill(false);
  const at = (i, j) => ((i % cols) + cols) % cols + (((j % rows) + rows) % rows) * cols;

  const brick = (px, py, w, h, shade) => {
    const g = 158 + shade * 46;
    x.fillStyle = `rgb(${g},${g - 7},${g - 16})`;
    x.fillRect(px + gap / 2, py + gap / 2, w - gap, h - gap);
    // حرف مضيء من فوق وظل من تحت = البلاطة بتتقري بعمق
    x.fillStyle = 'rgba(255,255,255,0.16)';
    x.fillRect(px + gap / 2, py + gap / 2, w - gap, 2);
    x.fillStyle = 'rgba(0,0,0,0.20)';
    x.fillRect(px + gap / 2, py + h - gap / 2 - 2, w - gap, 2);
  };

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      if (used[at(i, j)]) continue;
      const even = ((i + j) % 2) === 0;
      const shade = ((i * 7 + j * 13) % 5) / 5 - 0.5;
      if (even) {
        // بلاطة أفقية بتاخد الخليتين (i,j) و (i+1,j)
        brick(i * u, j * u, u * 2, u, shade);
        used[at(i, j)] = true;
        used[at(i + 1, j)] = true;
      } else {
        // بلاطة رأسية بتاخد (i,j) و (i,j+1)
        brick(i * u, j * u, u, u * 2, shade);
        used[at(i, j)] = true;
        used[at(i, j + 1)] = true;
      }
    }
  }

  noise(x, S, S, 10);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function windowTexture() {
  const W = 128, H = 160;
  const c = cv(W, H), x = c.getContext('2d');
  x.fillStyle = '#efe9dc';
  x.fillRect(0, 0, W, H);
  // recess
  x.fillStyle = '#cfc7b6';
  x.fillRect(6, 6, W - 12, H - 12);
  // glass
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#d3e5f0');
  g.addColorStop(0.42, '#a6c3d6');
  g.addColorStop(0.55, '#84a1b4');
  g.addColorStop(1, '#64808f');
  x.fillStyle = g;
  x.fillRect(12, 12, W - 24, H - 24);
  // sky reflection streak
  x.globalAlpha = 0.42;
  x.fillStyle = '#f2fbff';
  x.beginPath();
  x.moveTo(16, 12); x.lineTo(58, 12); x.lineTo(30, H - 12); x.lineTo(12, H - 12);
  x.closePath(); x.fill();
  x.globalAlpha = 1;
  // mullions
  x.fillStyle = '#e3dccd';
  x.fillRect(W / 2 - 3, 12, 6, H - 24);
  x.fillRect(12, H * 0.42, W - 24, 5);
  // sill shadow
  x.fillStyle = 'rgba(0,0,0,0.18)';
  x.fillRect(6, H - 12, W - 12, 6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function shutterTexture() {
  const W = 64, H = 64;
  const c = cv(W, H), x = c.getContext('2d');
  x.fillStyle = '#8d9299';
  x.fillRect(0, 0, W, H);
  for (let i = 0; i < H; i += 5) {
    x.fillStyle = i % 10 === 0 ? '#767c84' : '#9aa0a7';
    x.fillRect(0, i, W, 3);
  }
  noise(x, W, H, 10);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const SHOPS = [
  ['مطعم الأصيل', '#8f2f1f'], ['بقالة النور', '#1f6b45'], ['صيدلية الشفاء', '#1b5f8f'],
  ['حلاق الأسطى محمود', '#4a2c6b'], ['كشري أبو طارق', '#a4561a'], ['موبايلات السلام', '#173f6b'],
  ['مخبز الفجر', '#8a6b1f'], ['كافيه نجمة', '#6b1f4a'], ['ورشة إطارات', '#2f2f33'],
  ['ملابس الرحمة', '#1f4f6b'], ['فكهاني البركة', '#2f7a2f'], ['عصير المانجو', '#b06b12'],
  ['سمك بحري', '#12506b'], ['كوافير ملكة', '#7a1f5f'], ['أدوات منزلية', '#5a4a2f'],
  ['جزار الطيب', '#8f1f2f'], ['سوبر ماركت المدينة', '#166b6b'], ['توك توك', '#b5860f'],
  ['ملحمة الحاج سيد', '#7f2b1f'], ['مكتبة القلم', '#2b3f6b'], ['نظارات العيون', '#1f5f5f'],
  ['عطارة ابن سينا', '#4f6b1f'], ['بطاطس الشارع', '#a33a12'], ['فول وطعمية', '#6b4a12'],
  ['مشويات الشرق', '#7a2418'], ['قهوة الباشا', '#3f2a18'], ['محل ذهب', '#8a7320'],
  ['جزم وأحذية', '#33455f'], ['مفروشات النيل', '#5f2f5f'], ['دهانات وديكور', '#1f6b3a'],
  ['سباكة وكهرباء', '#2f4f7f'], ['دليفري سريع', '#b03020'], ['مخبز الحرمين', '#7f5f1f'],
  ['أيس كريم', '#b03f6b'], ['ساندويتش شاورما', '#8f4f1f'], ['مطعم بحري', '#124a6b'],
  ['تليفونات صيانة', '#2a2a2f'], ['قطع غيار', '#3f3f1f'], ['مكتبة ومستلزمات', '#1f4a7a'],
  ['حلواني', '#a02f4f'], ['بقالة التوفيق', '#1f7a3f'], ['مطعم هندي', '#8f5f1f'],
  ['كافيه الكورنيش', '#1f5a6b'], ['محل ورد', '#7a1f3f'], ['سمكة وطعمية', '#a04a12'],
  ['مركز خدمة سيارات', '#2f3f4f'], ['معرض سيارات', '#1f2f5f'], ['بلاستيك وأدوات', '#4f5f2f'],
  ['مخبز الآغا', '#8a5a1f'], ['عصائر طبيعية', '#3f7a1f'], ['شاورما الشام', '#8f2a2a'],
  ['مطعم بيتزا', '#a03030'], ['بقالة الحاج علي', '#1f6b55'], ['محل عطور', '#6b1f6b'],
  ['ساعات وإكسسوار', '#2a3a5f'], ['دواء بيطري', '#1f5f3f'], ['أدوات مدرسية', '#2f5f8f'],
  ['مخبز الفلاح', '#7f6a2f'], ['كافيه الشباب', '#3f1f5f'], ['مطعم سمك', '#12406b'],
  ['محل ألعاب', '#a03f1f'], ['بقالة الأمانة', '#1f7a5f'], ['غيار زيت', '#2f2f2f'],
  ['محل نظارات', '#1f4f5f'], ['حلاق ستايل', '#4a1f6b'],
];

/** one atlas of shop signs: 4 columns x 16 rows, each 512x128 */
export function signAtlas() {
  const W = 2048, H = 2048;
  const c = cv(W, H), x = c.getContext('2d');
  x.fillStyle = '#111'; x.fillRect(0, 0, W, H);
  const TW = 512, TH = 128;
  SHOPS.forEach(([name, color], i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const px = col * TW, py = row * TH;
    x.save();
    x.beginPath(); x.rect(px, py, TW, TH); x.clip();
    x.fillStyle = color;
    x.fillRect(px, py, TW, TH);
    // border
    x.strokeStyle = 'rgba(255,255,255,0.85)';
    x.lineWidth = 5;
    x.strokeRect(px + 8, py + 8, TW - 16, TH - 16);
    // text
    x.fillStyle = '#fff';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.direction = 'rtl';
    let size = 62;
    x.font = `700 ${size}px Cairo, sans-serif`;
    while (x.measureText(name).width > TW - 46 && size > 24) {
      size -= 3;
      x.font = `700 ${size}px Cairo, sans-serif`;
    }
    x.shadowColor = 'rgba(0,0,0,0.35)';
    x.shadowBlur = 6;
    // البلانات في المدينة بتعرض الخامة معكوسة أفقياً، فبنرسم النص معكوس هنا عشان يتقري صح
    x.translate(px + TW / 2, py + TH / 2 + 2);
    x.scale(-1, 1);
    x.fillText(name, 0, 0);
    x.restore();
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function signUV(index) {
  const TW = 1 / 4, TH = 1 / 16;
  const col = index % 4, row = Math.floor(index / 4);
  // three.js flips Y: canvas row 0 is at texture top => v near 1
  const u0 = col * TW, v0 = 1 - (row + 1) * TH;
  return [u0, v0, u0 + TW, v0 + TH];
}

export const SHOP_COUNT = SHOPS.length;



function glassGradient(x, px, py, pw, ph) {
  const g = x.createLinearGradient(px, py, px + pw * 0.6, py + ph);
  // الزجاج بيعكس سما النهار: فاتح من فوق، أغمق شوية من تحت — مش مستطيل أسود
  g.addColorStop(0, '#cfe2ee');
  g.addColorStop(0.4, '#a2bfd2');
  g.addColorStop(0.62, '#7f9db1');
  g.addColorStop(1, '#61798a');
  return g;
}

export function windowSmallTexture() {
  const W = 96, H = 96;
  const c = cv(W, H), x = c.getContext('2d');
  x.fillStyle = '#efe9dc'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#cfc7b6'; x.fillRect(5, 5, W - 10, H - 10);
  x.fillStyle = glassGradient(x, 10, 10, W - 20, H - 20);
  x.fillRect(10, 10, W - 20, H - 20);
  x.globalAlpha = 0.42; x.fillStyle = '#f2fbff';
  x.beginPath(); x.moveTo(12, 10); x.lineTo(44, 10); x.lineTo(22, H - 10); x.lineTo(10, H - 10); x.closePath(); x.fill();
  x.globalAlpha = 1;
  x.fillStyle = '#e3dccd'; x.fillRect(10, H / 2 - 2, W - 20, 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function windowWideTexture() {
  const W = 192, H = 128;
  const c = cv(W, H), x = c.getContext('2d');
  x.fillStyle = '#efe9dc'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#cfc7b6'; x.fillRect(5, 5, W - 10, H - 10);
  for (let i = 0; i < 3; i++) {
    const pw = (W - 24) / 3;
    x.fillStyle = glassGradient(x, 8 + i * pw, 10, pw, H - 20);
    x.fillRect(8 + i * pw + 1, 10, pw - 2, H - 20);
  }
  x.globalAlpha = 0.38; x.fillStyle = '#f2fbff';
  x.beginPath(); x.moveTo(12, 10); x.lineTo(52, 10); x.lineTo(30, H - 10); x.lineTo(10, H - 10); x.closePath(); x.fill();
  x.globalAlpha = 1;
  x.fillStyle = '#e3dccd';
  for (let i = 1; i < 3; i++) x.fillRect(8 + i * ((W - 24) / 3) - 2, 10, 5, H - 20);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function windowShutterTexture() {
  const W = 128, H = 150;
  const c = cv(W, H), x = c.getContext('2d');
  x.fillStyle = '#e6dfd0'; x.fillRect(0, 0, W, H);
  // الزجاج بيعكس سما النهار زي باقي الشبابيك
  x.fillStyle = glassGradient(x, 8, 8, W - 16, H - 16);
  x.fillRect(8, 8, W - 16, H - 16);
  x.globalAlpha = 0.38; x.fillStyle = '#f2fbff';
  x.beginPath(); x.moveTo(12, 8); x.lineTo(46, 8); x.lineTo(24, H - 8); x.lineTo(8, H - 8); x.closePath(); x.fill();
  x.globalAlpha = 1;
  // مصراعين خشب مفتوحين على الجناب (مش ساددين الزجاج)
  const sw = 21;
  for (const ox of [8, W - 8 - sw]) {
    x.fillStyle = '#9c7750'; x.fillRect(ox, 8, sw, H - 16);
    for (let y = 10; y < H - 10; y += 7) {
      x.fillStyle = (Math.floor(y / 7) % 2 === 0) ? '#b08a5f' : '#8d6a45';
      x.fillRect(ox + 2, y, sw - 4, 4);
    }
  }
  x.fillStyle = '#e3dccd';
  x.fillRect(W / 2 - 3, 8, 6, H - 16);
  x.fillRect(8, H * 0.45, W - 16, 4);
  x.fillStyle = 'rgba(0,0,0,0.16)';
  x.fillRect(6, H - 12, W - 12, 6);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function mashrabiyaTexture() {
  const W = 128, H = 160;
  const c = cv(W, H), x = c.getContext('2d');
  x.fillStyle = '#6b4a2a'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#2a1c10';
  for (let y = 6; y < H - 6; y += 10) {
    for (let px = 6; px < W - 6; px += 10) {
      x.beginPath();
      x.moveTo(px + 5, y); x.lineTo(px + 10, y + 5); x.lineTo(px + 5, y + 10); x.lineTo(px, y + 5);
      x.closePath(); x.fill();
    }
  }
  x.strokeStyle = '#8a6236'; x.lineWidth = 4; x.strokeRect(2, 2, W - 4, H - 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function grimeTexture() {
  const W = 64, H = 128;
  const c = cv(W, H), x = c.getContext('2d');
  x.clearRect(0, 0, W, H);
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(60,48,38,0.55)');
  g.addColorStop(0.35, 'rgba(60,48,38,0.3)');
  g.addColorStop(1, 'rgba(60,48,38,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) {
    const px = Math.random() * W;
    x.strokeStyle = `rgba(50,40,30,${0.05 + Math.random() * 0.14})`;
    x.lineWidth = 1 + Math.random() * 2.5;
    x.beginPath(); x.moveTo(px, 0); x.lineTo(px + (Math.random() - 0.5) * 6, H * (0.4 + Math.random() * 0.6)); x.stroke();
  }
  const edge = x.createLinearGradient(0, 0, W, 0);
  edge.addColorStop(0, 'rgba(0,0,0,0)');
  edge.addColorStop(0.2, 'rgba(0,0,0,1)');
  edge.addColorStop(0.8, 'rgba(0,0,0,1)');
  edge.addColorStop(1, 'rgba(0,0,0,0)');
  x.globalCompositeOperation = 'destination-in';
  x.fillStyle = edge; x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}


export function lightPoolTexture() {
  const S = 128;
  const c = cv(S, S), x = c.getContext('2d');
  const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,226,180,0.95)');
  g.addColorStop(0.45, 'rgba(255,214,150,0.45)');
  g.addColorStop(1, 'rgba(255,200,130,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function palmFrondTexture() {
  const W = 256, H = 96;
  const c = cv(W, H), x = c.getContext('2d');
  x.clearRect(0, 0, W, H);
  x.strokeStyle = '#4e7a34';
  x.lineWidth = 5;
  x.beginPath(); x.moveTo(4, H / 2); x.lineTo(W - 6, H / 2); x.stroke();
  for (let i = 0; i < 44; i++) {
    const t = i / 44;
    const px = 8 + t * (W - 22);
    const len = (1 - Math.abs(t - 0.45) * 1.25) * 40 + 8;
    for (const sgn of [-1, 1]) {
      const g = 92 + Math.random() * 55;
      x.strokeStyle = `rgb(${38 + Math.random() * 30},${g},${34 + Math.random() * 26})`;
      x.lineWidth = 2.4 + Math.random() * 1.8;
      x.beginPath();
      x.moveTo(px, H / 2);
      x.quadraticCurveTo(px + 8, H / 2 + sgn * len * 0.55, px + 20, H / 2 + sgn * len);
      x.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function palmTrunkTexture() {
  const W = 128, H = 512;
  const c = cv(W, H), x = c.getContext('2d');
  // تدرّج لوني: أغمق عند الأرض وأفتح عند القمة
  const grad = x.createLinearGradient(0, H, 0, 0);
  grad.addColorStop(0, '#5c4b34');
  grad.addColorStop(0.5, '#7b6547');
  grad.addColorStop(1, '#93795a');
  x.fillStyle = grad; x.fillRect(0, 0, W, H);
  // حلقات قواعد السعف: ظل غامق + حرف مضيء، كل حلقة مختلفة
  for (let y = 6; y < H; y += 26) {
    const h = 7 + Math.random() * 6;
    x.fillStyle = `rgba(48,37,25,${0.35 + Math.random() * 0.3})`;
    x.fillRect(0, y, W, h);
    x.fillStyle = 'rgba(196,172,132,0.22)';
    x.fillRect(0, y + h, W, 2.5);
    x.fillStyle = 'rgba(30,22,14,0.35)';
    x.fillRect(0, y + h + 2.5, W, 1.5);
  }
  // شقوق رأسية ولحاء متشقق
  for (let i = 0; i < 90; i++) {
    const px = Math.random() * W;
    const py = Math.random() * H;
    x.strokeStyle = `rgba(${30 + Math.random() * 30 | 0},${24 + Math.random() * 24 | 0},${16 + Math.random() * 18 | 0},${0.25 + Math.random() * 0.35})`;
    x.lineWidth = 0.8 + Math.random() * 1.6;
    x.beginPath();
    x.moveTo(px, py);
    x.lineTo(px + (Math.random() - 0.5) * 6, py + 8 + Math.random() * 26);
    x.stroke();
  }
  for (let i = 0; i < 1400; i++) {
    x.fillStyle = `rgba(${90 + Math.random() * 90 | 0},${76 + Math.random() * 70 | 0},${52 + Math.random() * 50 | 0},0.12)`;
    x.fillRect(Math.random() * W, Math.random() * H, 2, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}


export function railingTexture() {
  const W = 256, H = 128;
  const c = cv(W, H), x = c.getContext('2d');
  x.clearRect(0, 0, W, H);
  x.strokeStyle = '#2b2f33';
  x.lineWidth = 9;
  for (let px = 16; px < W; px += 44) {
    x.beginPath(); x.moveTo(px, 8); x.lineTo(px, H - 8); x.stroke();
  }
  x.lineWidth = 14;
  x.beginPath(); x.moveTo(0, 12); x.lineTo(W, 12); x.stroke();
  x.beginPath(); x.moveTo(0, H - 12); x.lineTo(W, H - 12); x.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function shopfrontTexture() {
  const W = 512, H = 256;
  const c = cv(W, H), x = c.getContext('2d');
  // dark frame
  x.fillStyle = '#2a2b2d'; x.fillRect(0, 0, W, H);
  // panes: 3 glass sections + door
  const panes = [[8, 8, 150, 240], [166, 8, 150, 240], [324, 8, 96, 240]];
  for (const [px, py, pw, ph] of panes) {
    const g = x.createLinearGradient(px, py, px, py + ph);
    g.addColorStop(0, '#f6d79a');
    g.addColorStop(0.45, '#c98f45');
    g.addColorStop(1, '#3a2a18');
    x.fillStyle = g;
    x.fillRect(px, py, pw, ph);
    // shelves / goods silhouettes
    x.fillStyle = 'rgba(40,25,12,0.55)';
    for (let i = 0; i < 3; i++) x.fillRect(px + 6, py + 40 + i * 62, pw - 12, 12);
    for (let i = 0; i < 7; i++) {
      const bx = px + 10 + Math.random() * (pw - 26);
      const by = py + 20 + Math.random() * (ph - 60);
      x.fillStyle = ['#8a3b2a','#2f5d3a','#2b4a6b','#7a6a2f','#6b2f5f'][i % 5];
      x.fillRect(bx, by, 10 + Math.random() * 14, 12 + Math.random() * 16);
    }
    // reflection streak
    x.globalAlpha = 0.18; x.fillStyle = '#ffffff';
    x.beginPath(); x.moveTo(px + 10, py); x.lineTo(px + 46, py); x.lineTo(px + 18, py + ph); x.lineTo(px, py + ph); x.closePath(); x.fill();
    x.globalAlpha = 1;
  }
  // door
  x.fillStyle = '#1d2a33'; x.fillRect(430, 8, 74, 240);
  x.strokeStyle = '#8b8f93'; x.lineWidth = 3; x.strokeRect(434, 12, 66, 232);
  x.fillStyle = '#c9ccce'; x.fillRect(494, 130, 6, 26);
  // top fascia shadow
  x.fillStyle = 'rgba(0,0,0,0.5)'; x.fillRect(0, 0, W, 6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function sunGlowTexture() {
  const S = 128;
  const c = cv(S, S), x = c.getContext('2d');
  const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,240,210,1)');
  g.addColorStop(0.25, 'rgba(255,220,160,0.55)');
  g.addColorStop(1, 'rgba(255,200,140,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
