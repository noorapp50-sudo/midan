/**
 * لوحة كابينة مرسومة بالكود (canvas 2D) بنفس ستايل اللعبة low-poly.
 * بلان ثابت (تابلوه، بيت عدادات، قرصين، فتحات، راديو، درج، قوايم، حاجب، مرآة)
 * بيتـرسم مرة واحدة، وفوقه كانفس صغيرة بترسم الطايرة والإبر بس كل فريم —
 * عشان التكلفة تفضل صغيرة على الموبايل.
 * بتظهر في كاميرا «جوّا» بس.
 */

const COL = {
  dash: '#131b23',
  dashTop: '#1b2530',
  hair: 'rgba(110,135,158,.22)',
  seam: 'rgba(90,115,135,.35)',
  shade: '#0d141b',
  panel: '#0a1219',
  ring: '#3d4f5e',
  tick: '#7e97a9',
  num: '#c8d8e4',
  needle: '#e2453a',
  wheel: '#0b1015',
  wheelHi: '#39485a',
  hub: '#0e141a',
  amber: '#e8a13a',
  skin: '#c99a6e',
  sleeve: '#222b35',
};

function roundRect(c, x, y, w, h, r) {
  const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  c.beginPath();
  c.moveTo(x + rr, y);
  c.lineTo(x + w - rr, y);
  c.quadraticCurveTo(x + w, y, x + w, y + rr);
  c.lineTo(x + w, y + h - rr);
  c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  c.lineTo(x + rr, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - rr);
  c.lineTo(x, y + rr);
  c.quadraticCurveTo(x, y, x + rr, y);
  c.closePath();
}

export function createCabin2D(getState) {
  const plate = document.createElement('canvas');
  plate.id = 'cabin2d';
  plate.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;display:block;z-index:16;' +
    'pointer-events:none;opacity:0;transition:opacity .2s;direction:ltr';
  const live = document.createElement('canvas');
  live.id = 'cabin2d-live';
  live.style.cssText =
    'position:fixed;inset:auto;display:block;z-index:17;pointer-events:none;opacity:0;' +
    'transition:opacity .2s;direction:ltr';
  document.body.appendChild(plate);
  document.body.appendChild(live);

  const pc = plate.getContext('2d');
  const lc = live.getContext('2d');

  let W = 0, H = 0, dpr = 1, shown = false, L = null;

  function layout() {
    const w = window.innerWidth || 960;
    const h = window.innerHeight || 540;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w * dpr > 1600) dpr = 1600 / w;
    W = w; H = h;

    const wheelR = Math.max(64, Math.min(W * 0.150, H * 0.200));
    const wheelCy = H * 0.800;
    const cx = W * 0.315;
    const dialR = Math.max(26, wheelR * 0.310);
    const rimTop = wheelCy - wheelR;
    const dialY = rimTop - dialR * 1.02;
    const binTop = dialY - dialR * 1.30;
    L = {
      cx, wheelR, wheelCy, rimTop, dialR, dialY,
      dialDx: dialR * 1.26,
      binW: Math.min(wheelR * 2.30, W * 0.42),
      binTop,
      binBottom: rimTop + dialR * 0.45,
      dashTop: dialY + dialR * 1.38,
    };

    plate.width = Math.round(W * dpr);
    plate.height = Math.round(H * dpr);
    plate.style.width = W + 'px';
    plate.style.height = H + 'px';

    // كانفس الطايرة: من فوق بيت العدادات لآخر الشاشة، حوالين السواق بس
    const lx = Math.max(0, Math.round(cx - wheelR * 1.30));
    const lw = Math.round(Math.min(W - lx, wheelR * 2.6));
    const ly = Math.max(0, Math.round(L.binTop - 8));
    const lh = Math.round(H - ly);
    L.live = { x: lx, y: ly, w: lw, h: lh };
    live.style.left = lx + 'px';
    live.style.right = 'auto';
    live.style.top = ly + 'px';
    live.style.bottom = 'auto';
    live.style.width = lw + 'px';
    live.style.height = lh + 'px';
    live.width = Math.round(lw * dpr);
    live.height = Math.round(lh * dpr);

    drawPlate();
  }

  function drawDial(c, x, y, r, label, max, unit) {
    c.save();
    const g = c.createRadialGradient(x, y - r * 0.3, r * 0.1, x, y, r);
    g.addColorStop(0, '#152735');
    g.addColorStop(1, '#070d13');
    c.fillStyle = g;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    c.lineWidth = Math.max(1.5, r * 0.06);
    c.strokeStyle = COL.ring;
    c.beginPath(); c.arc(x, y, r * 0.985, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i <= 12; i++) {
      const a = (-210 + i * 20) * Math.PI / 180;
      const big = i % 3 === 0;
      c.strokeStyle = big ? COL.num : COL.tick;
      c.lineWidth = Math.max(1, r * (big ? 0.05 : 0.028));
      c.beginPath();
      c.moveTo(x + Math.cos(a) * r * (big ? 0.70 : 0.78), y + Math.sin(a) * r * (big ? 0.70 : 0.78));
      c.lineTo(x + Math.cos(a) * r * 0.90, y + Math.sin(a) * r * 0.90);
      c.stroke();
      if (big) {
        c.fillStyle = COL.num;
        c.font = '700 ' + Math.round(r * 0.26) + 'px Cairo, system-ui, sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(String(Math.round(max * i / 12)), x + Math.cos(a) * r * 0.53, y + Math.sin(a) * r * 0.53);
      }
    }
    c.fillStyle = COL.tick;
    c.font = '400 ' + Math.round(r * 0.19) + 'px Cairo, system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(unit, x, y + r * 0.42);
    c.fillStyle = '#93a9ba';
    c.font = '700 ' + Math.round(r * 0.17) + 'px Cairo, system-ui, sans-serif';
    c.fillText(label, x, y - r * 0.36);
    c.restore();
  }

  function drawPlate() {
    const c = pc;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    const { cx, binW, binTop, binBottom, dashTop, dialR, dialY, dialDx } = L;

    // قوايم A
    c.fillStyle = COL.shade;
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(W * 0.040, 0); c.lineTo(W * 0.082, dashTop * 0.96); c.lineTo(0, dashTop * 0.90);
    c.closePath(); c.fill();
    c.beginPath();
    c.moveTo(W, 0); c.lineTo(W * 0.960, 0); c.lineTo(W * 0.918, dashTop * 0.96); c.lineTo(W, dashTop * 0.90);
    c.closePath(); c.fill();

    // حاجب السقف
    c.fillStyle = COL.shade;
    c.fillRect(0, 0, W, H * 0.072);
    c.strokeStyle = 'rgba(90,110,128,.40)';
    c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(0, H * 0.072); c.lineTo(W, H * 0.072); c.stroke();

    // مرآة وسط معلّقة
    const mw = Math.min(W * 0.145, 190), mh = mw * 0.33;
    const mx = W * 0.50, my = H * 0.092;
    c.fillStyle = '#16202a';
    roundRect(c, mx - mw * 0.11, H * 0.062, mw * 0.22, H * 0.016, 3); c.fill();
    c.fillStyle = COL.shade;
    roundRect(c, mx - Math.max(5, mh * 0.14), H * 0.070, Math.max(10, mh * 0.28), my - H * 0.070 + mh * 0.10, 4);
    c.fill();
    c.fillStyle = COL.panel;
    roundRect(c, mx - mw / 2, my, mw, mh, mh * 0.30); c.fill();
    c.fillStyle = '#16222c';
    roundRect(c, mx - mw / 2 + mw * 0.04, my + mh * 0.10, mw * 0.92, mh * 0.80, mh * 0.22); c.fill();
    c.strokeStyle = 'rgba(120,150,172,.35)'; c.lineWidth = 1.2;
    roundRect(c, mx - mw / 2 + mw * 0.04, my + mh * 0.10, mw * 0.92, mh * 0.80, mh * 0.22); c.stroke();

    // شماسة شمال
    c.fillStyle = '#101820';
    roundRect(c, W * 0.105, H * 0.078, W * 0.19, H * 0.040, 4); c.fill();
    c.strokeStyle = 'rgba(120,150,172,.22)'; c.lineWidth = 1;
    roundRect(c, W * 0.105, H * 0.078, W * 0.19, H * 0.040, 4); c.stroke();

    // التابلوه
    const dg = c.createLinearGradient(0, dashTop, 0, H);
    dg.addColorStop(0, COL.dashTop);
    dg.addColorStop(0.30, COL.dash);
    dg.addColorStop(1, '#0a1118');
    c.fillStyle = dg;
    c.beginPath();
    c.moveTo(0, dashTop + H * 0.018);
    c.quadraticCurveTo(W * 0.5, dashTop - H * 0.014, W, dashTop + H * 0.018);
    c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
    c.strokeStyle = COL.hair; c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(0, dashTop + H * 0.018);
    c.quadraticCurveTo(W * 0.5, dashTop - H * 0.014, W, dashTop + H * 0.018);
    c.stroke();
    c.strokeStyle = COL.seam; c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(0, dashTop + H * 0.080);
    c.quadraticCurveTo(W * 0.5, dashTop + H * 0.052, W, dashTop + H * 0.080);
    c.stroke();

    // بيت عدادات مقبّب
    const bx = cx - binW / 2;
    c.fillStyle = COL.shade;
    c.beginPath();
    c.moveTo(bx, binBottom);
    c.quadraticCurveTo(bx + binW * 0.02, binTop, cx, binTop);
    c.quadraticCurveTo(bx + binW * 0.98, binTop, bx + binW, binBottom);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(140,170,190,.28)'; c.lineWidth = 1.4;
    c.stroke();

    drawDial(c, cx - dialDx, dialY, dialR, 'كم/س', 240, 'km/h');
    drawDial(c, cx + dialDx, dialY, dialR, 'لفة', 8, 'x1000');

    // فتحات تكييف
    const vx = cx + binW * 0.34;
    for (let i = 0; i < 2; i++) {
      const x = vx + i * W * 0.066;
      c.fillStyle = COL.panel;
      roundRect(c, x, dashTop + H * 0.052, W * 0.058, H * 0.072, 6); c.fill();
      c.strokeStyle = 'rgba(120,150,172,.30)'; c.lineWidth = 1;
      roundRect(c, x, dashTop + H * 0.052, W * 0.058, H * 0.072, 6); c.stroke();
      for (let k = 0; k < 3; k++) {
        c.strokeStyle = 'rgba(150,180,200,.22)';
        c.beginPath();
        c.moveTo(x + W * 0.008, dashTop + H * 0.068 + k * H * 0.016);
        c.lineTo(x + W * 0.050, dashTop + H * 0.068 + k * H * 0.016);
        c.stroke();
      }
    }

    // راديو/كاسيت
    const rx = vx, ry = dashTop + H * 0.075;
    const rw = W * 0.142, rh = H * 0.072;
    c.fillStyle = COL.panel;
    roundRect(c, rx, ry, rw, rh, 6); c.fill();
    c.fillStyle = '#0f2a34';
    roundRect(c, rx + rw * 0.06, ry + rh * 0.14, rw * 0.88, rh * 0.34, 3); c.fill();
    c.fillStyle = 'rgba(130,205,225,.60)';
    c.font = '700 ' + Math.round(H * 0.021) + 'px Cairo, system-ui, sans-serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('87.5', rx + rw * 0.11, ry + rh * 0.32);
    const bcols = [COL.needle, COL.amber, '#4f9d5d', '#8899a8'];
    for (let i = 0; i < 4; i++) {
      c.fillStyle = bcols[i];
      roundRect(c, rx + rw * (0.09 + i * 0.215), ry + rh * 0.62, rw * 0.13, rh * 0.22, 2); c.fill();
    }

    // درج التابلوه ناحية الراكب: باب بخط فاصل وإيد سحب
    const gx = W * 0.615, gy = dashTop + H * 0.112, gw = W * 0.215, gh = H * 0.112;
    c.fillStyle = 'rgba(24,33,42,.85)';
    roundRect(c, gx, gy, gw, gh, 6); c.fill();
    c.strokeStyle = 'rgba(110,140,163,.45)'; c.lineWidth = 1.2;
    roundRect(c, gx, gy, gw, gh, 6); c.stroke();
    c.fillStyle = 'rgba(190,205,218,.55)';
    roundRect(c, gx + gw * 0.40, gy + gh * 0.16, gw * 0.20, gh * 0.13, 3); c.fill();
    c.strokeStyle = 'rgba(110,140,163,.30)';
    c.beginPath(); c.moveTo(gx + gw * 0.06, gy + gh * 0.62); c.lineTo(gx + gw * 0.94, gy + gh * 0.62); c.stroke();
  }

  function drawWheel(c, steer) {
    const { cx, wheelCy, wheelR } = L;
    c.save();
    c.translate(cx, wheelCy);
    c.rotate(-steer * 1.7);
    const lw = wheelR * 0.20;

    c.lineCap = 'round';
    c.strokeStyle = COL.wheel;
    c.lineWidth = lw;
    c.beginPath(); c.arc(0, 0, wheelR - lw * 0.5, 0, Math.PI * 2); c.stroke();
    // حرف فاتح حوالين الحلقة عشان تبان على التابلوه الغامق
    c.strokeStyle = 'rgba(120,145,168,.45)';
    c.lineWidth = Math.max(1.2, lw * 0.10);
    c.beginPath(); c.arc(0, 0, wheelR + lw * 0.02, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = COL.wheelHi;
    c.lineWidth = lw * 0.34;
    c.beginPath(); c.arc(0, 0, wheelR - lw * 0.70, Math.PI * 1.08, Math.PI * 1.62); c.stroke();

    c.strokeStyle = COL.wheel;
    c.lineWidth = wheelR * 0.080;
    for (const a of [Math.PI * 0.5, Math.PI * (7 / 6), Math.PI * (11 / 6)]) {
      c.beginPath();
      c.moveTo(Math.cos(a) * wheelR * 0.18, Math.sin(a) * wheelR * 0.18);
      c.lineTo(Math.cos(a) * (wheelR - lw * 0.55), Math.sin(a) * (wheelR - lw * 0.55));
      c.stroke();
    }

    c.fillStyle = COL.hub;
    c.beginPath(); c.arc(0, 0, wheelR * 0.200, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(190,205,218,.55)';
    c.lineWidth = Math.max(1.2, wheelR * 0.012);
    c.beginPath(); c.arc(0, 0, wheelR * 0.200, 0, Math.PI * 2); c.stroke();

    // الإيدين عند ٩ و٣
    for (const s of [-1, 1]) {
      const hx = s * (wheelR - lw * 0.15);
      // كمّ
      c.fillStyle = COL.sleeve;
      c.beginPath();
      c.ellipse(hx + s * wheelR * 0.150, 0, wheelR * 0.075, wheelR * 0.085, 0, 0, Math.PI * 2);
      c.fill();
      // كفّ
      c.fillStyle = COL.skin;
      c.beginPath();
      c.ellipse(hx, 0, wheelR * 0.080, wheelR * 0.062, 0, 0, Math.PI * 2);
      c.fill();
      // صوابع ملفوفة على الحلقة
      for (let f = 0; f < 3; f++) {
        const fy = (-0.030 + f * 0.030) * wheelR;
        c.beginPath();
        c.ellipse(hx - s * wheelR * 0.020, fy, wheelR * 0.050, wheelR * 0.017, 0, 0, Math.PI * 2);
        c.fill();
      }
    }
    c.restore();
  }

  function drawNeedles(c, speed, rpm) {
    const { cx, dialY, dialR, dialDx } = L;
    const map = (v, max) => (-210 + (v / max) * 240) * Math.PI / 180;
    const put = (x, a) => {
      c.save();
      c.translate(x, dialY);
      c.rotate(a);
      c.strokeStyle = COL.needle;
      c.lineWidth = Math.max(2, dialR * 0.075);
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-dialR * 0.16, 0);
      c.lineTo(dialR * 0.80, 0);
      c.stroke();
      c.fillStyle = '#1b232b';
      c.beginPath(); c.arc(0, 0, dialR * 0.11, 0, Math.PI * 2); c.fill();
      c.restore();
    };
    put(cx - dialDx, map(Math.max(0, Math.min(240, speed)), 240));
    put(cx + dialDx, map(Math.max(0, Math.min(8000, rpm)), 8000));
  }

  function draw() {
    const st = getState() || {};
    const lv = L.live;
    lc.setTransform(1, 0, 0, 1, 0, 0);
    lc.clearRect(0, 0, live.width, live.height);
    lc.setTransform(dpr, 0, 0, dpr, -lv.x * dpr, -lv.y * dpr);
    drawNeedles(lc, st.speed || 0, st.rpm || 0);
    drawWheel(lc, st.steer || 0);
  }

  let resizeT = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(layout, 180);
  });
  layout();

  return {
    canvas: plate,
    update() { if (shown) draw(); },
    setVisible(v) {
      if (v === shown) return;
      shown = v;
      plate.style.opacity = v ? '1' : '0';
      live.style.opacity = v ? '1' : '0';
      if (v) draw();
    },
    relayout: layout,
  };
}
