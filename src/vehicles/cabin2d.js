/**
 * لوحة كابينة مرسومة بالكود (canvas 2D) بنفس ستايل اللعبة low-poly.
 * بترسم: حاجب السقف، القوايم، المرآة، التابلوه، بيت عدادات مقبّب بقرصين،
 * فتحات تكييف، راديو، ودرج — كلهم مرة واحدة على بلان ثابت.
 * كل فريم بترسم بس الإبر والطايرة (تورس + تلات شعب + هَب) والإيدين.
 * بتظهر في كاميرا «جوّا» بس، وتكلفتها في الأداء شبه صفر.
 */

const COL = {
  dash: '#131b23',
  dashTop: '#1b2530',
  hair: '#4a5c6b',
  shade: '#0d141b',
  panel: '#0a1219',
  ring: '#3d4f5e',
  tick: '#7e97a9',
  num: '#c8d8e4',
  needle: '#e2453a',
  wheel: '#161d24',
  wheelHi: '#2b3641',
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
  const cv = document.createElement('canvas');
  cv.id = 'cabin2d';
  cv.style.cssText =
    'position:fixed;inset:0;width:100%;height:100%;display:block;z-index:16;' +
    'pointer-events:none;opacity:0;transition:opacity .2s';
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');

  const plate = document.createElement('canvas');
  const pctx = plate.getContext('2d');

  let W = 0, H = 0, dpr = 1;
  let L = null;
  let shown = false;

  function layout() {
    const w = window.innerWidth || 960;
    const h = window.innerHeight || 540;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w * dpr > 1700) dpr = 1700 / w;
    W = w; H = h;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px';
    cv.style.height = H + 'px';
    plate.width = cv.width;
    plate.height = cv.height;

    const wheelR = Math.max(96, Math.min(W * 0.255, H * 0.40));
    const wheelCy = H * 0.94;
    const cx = W * 0.31;
    const dialR = wheelR * 0.215;
    L = {
      cx,
      wheelR,
      wheelCy,
      rimTop: wheelCy - wheelR,
      dialR,
      dialY: wheelCy - wheelR * 0.92,
      dialDx: dialR * 1.22,
      binW: Math.min(wheelR * 2.05, W * 0.62),
      binTop: wheelCy - wheelR * 1.20,
      dashTop: wheelCy - wheelR * 0.72,
    };
    drawPlate();
  }

  function drawDial(c, x, y, r, label, max, unit) {
    c.save();
    // القرص
    const g = c.createRadialGradient(x, y - r * 0.3, r * 0.1, x, y, r);
    g.addColorStop(0, '#132230');
    g.addColorStop(1, '#080f16');
    c.fillStyle = g;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    // حلقة
    c.lineWidth = r * 0.055;
    c.strokeStyle = COL.ring;
    c.beginPath(); c.arc(x, y, r * 0.985, 0, Math.PI * 2); c.stroke();
    // علامات + أرقام
    for (let i = 0; i <= 12; i++) {
      const a = (-210 + i * 20) * Math.PI / 180;
      const big = i % 3 === 0;
      const r0 = r * (big ? 0.70 : 0.78);
      const r1 = r * 0.90;
      c.strokeStyle = big ? COL.num : COL.tick;
      c.lineWidth = r * (big ? 0.045 : 0.026);
      c.beginPath();
      c.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
      c.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1);
      c.stroke();
      if (big) {
        c.fillStyle = COL.num;
        c.font = '700 ' + Math.round(r * 0.24) + 'px Cairo, system-ui, sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(String(Math.round(max * i / 12)), x + Math.cos(a) * r * 0.54, y + Math.sin(a) * r * 0.54);
      }
    }
    c.fillStyle = COL.tick;
    c.font = '400 ' + Math.round(r * 0.17) + 'px Cairo, system-ui, sans-serif';
    c.textAlign = 'center';
    c.fillText(unit, x, y + r * 0.40);
    c.fillStyle = '#93a9ba';
    c.font = '700 ' + Math.round(r * 0.15) + 'px Cairo, system-ui, sans-serif';
    c.fillText(label, x, y - r * 0.34);
    c.restore();
  }

  function drawPlate() {
    const c = pctx;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    const { cx, wheelR, binW, binTop, dashTop, dialR, dialY, dialDx } = L;

    // ---- قوايم A + حاجب السقف
    c.fillStyle = COL.shade;
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(W * 0.085, 0); c.lineTo(W * 0.155, dashTop * 0.92); c.lineTo(0, dashTop * 0.80);
    c.closePath(); c.fill();
    c.beginPath();
    c.moveTo(W, 0); c.lineTo(W * 0.915, 0); c.lineTo(W * 0.845, dashTop * 0.92); c.lineTo(W, dashTop * 0.80);
    c.closePath(); c.fill();
    // حاجب
    c.fillStyle = COL.shade;
    roundRect(c, -10, -10, W + 20, H * 0.075, 8);
    c.fill();
    c.strokeStyle = 'rgba(90,110,128,.35)';
    c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(0, H * 0.072); c.lineTo(W, H * 0.072); c.stroke();

    // ---- مرآة وسط معلّقة
    const mw = Math.min(W * 0.15, 190), mh = mw * 0.34;
    const mx = W * 0.50, my = H * 0.085;
    c.strokeStyle = COL.shade; c.lineWidth = Math.max(4, mh * 0.16);
    c.beginPath(); c.moveTo(mx, my - mh * 0.4); c.lineTo(mx, H * 0.072); c.stroke();
    c.fillStyle = COL.panel;
    roundRect(c, mx - mw / 2, my, mw, mh, mh * 0.28); c.fill();
    c.fillStyle = '#16222c';
    roundRect(c, mx - mw / 2 + mw * 0.04, my + mh * 0.10, mw * 0.92, mh * 0.80, mh * 0.20); c.fill();
    c.strokeStyle = 'rgba(120,150,172,.35)'; c.lineWidth = 1.2;
    roundRect(c, mx - mw / 2 + mw * 0.04, my + mh * 0.10, mw * 0.92, mh * 0.80, mh * 0.20); c.stroke();

    // ---- شماسة شمال
    c.fillStyle = '#101820';
    roundRect(c, W * 0.10, H * 0.076, W * 0.20, H * 0.042, 4); c.fill();
    c.strokeStyle = 'rgba(120,150,172,.22)'; c.lineWidth = 1;
    roundRect(c, W * 0.10, H * 0.076, W * 0.20, H * 0.042, 4); c.stroke();

    // ---- التابلوه
    const dg = c.createLinearGradient(0, dashTop, 0, H);
    dg.addColorStop(0, COL.dashTop);
    dg.addColorStop(0.35, COL.dash);
    dg.addColorStop(1, '#0b1219');
    c.fillStyle = dg;
    c.beginPath();
    c.moveTo(0, dashTop + H * 0.02);
    c.quadraticCurveTo(W * 0.5, dashTop - H * 0.015, W, dashTop + H * 0.02);
    c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
    // خط فاتح على الحرف
    c.strokeStyle = 'rgba(150,175,195,.45)'; c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(0, dashTop + H * 0.02);
    c.quadraticCurveTo(W * 0.5, dashTop - H * 0.015, W, dashTop + H * 0.02);
    c.stroke();
    // خط الفصل بين البادّة والوش
    c.strokeStyle = 'rgba(90,115,135,.35)'; c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(0, dashTop + H * 0.085);
    c.quadraticCurveTo(W * 0.5, dashTop + H * 0.055, W, dashTop + H * 0.085);
    c.stroke();

    // ---- بيت عدادات مقبّب
    const bx = cx - binW / 2;
    c.fillStyle = COL.shade;
    c.beginPath();
    c.moveTo(bx, dashTop + H * 0.05);
    c.quadraticCurveTo(bx, binTop, cx - binW * 0.30, binTop - H * 0.004);
    c.quadraticCurveTo(cx, binTop - H * 0.020, cx + binW * 0.30, binTop - H * 0.004);
    c.quadraticCurveTo(bx + binW, binTop, bx + binW, dashTop + H * 0.05);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(140,170,190,.30)'; c.lineWidth = 1.4;
    c.stroke();
    // القرصين
    drawDial(c, cx - dialDx, dialY, dialR, 'كم/س', 240, 'km/h');
    drawDial(c, cx + dialDx, dialY, dialR, 'لفة', 8, 'x1000');

    // ---- فتحات تكييف + راديو على يمين السواق
    const vx = cx + binW * 0.62;
    for (let i = 0; i < 2; i++) {
      const x = vx + i * W * 0.085;
      c.fillStyle = COL.panel;
      roundRect(c, x, dashTop + H * 0.055, W * 0.062, H * 0.075, 6); c.fill();
      c.strokeStyle = 'rgba(120,150,172,.30)'; c.lineWidth = 1;
      roundRect(c, x, dashTop + H * 0.055, W * 0.062, H * 0.075, 6); c.stroke();
      for (let k = 0; k < 3; k++) {
        c.strokeStyle = 'rgba(150,180,200,.25)';
        c.beginPath();
        c.moveTo(x + W * 0.008, dashTop + H * 0.072 + k * H * 0.017);
        c.lineTo(x + W * 0.054, dashTop + H * 0.072 + k * H * 0.017);
        c.stroke();
      }
    }
    // راديو
    const rx = cx + binW * 0.62, ry = dashTop + H * 0.145;
    const rw = W * 0.147, rh = H * 0.075;
    c.fillStyle = COL.panel;
    roundRect(c, rx, ry, rw, rh, 6); c.fill();
    c.fillStyle = '#0f2a34';
    roundRect(c, rx + rw * 0.06, ry + rh * 0.16, rw * 0.88, rh * 0.34, 3); c.fill();
    c.fillStyle = 'rgba(120,200,220,.55)';
    c.font = '700 ' + Math.round(H * 0.022) + 'px Cairo, system-ui, sans-serif';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('87.5', rx + rw * 0.12, ry + rh * 0.34);
    const bcols = [COL.needle, COL.amber, '#4f9d5d', '#8899a8'];
    for (let i = 0; i < 4; i++) {
      c.fillStyle = bcols[i];
      roundRect(c, rx + rw * (0.10 + i * 0.21), ry + rh * 0.62, rw * 0.13, rh * 0.22, 2); c.fill();
    }

    // ---- درج التابلوه ناحية الراكب
    c.strokeStyle = 'rgba(90,115,135,.40)'; c.lineWidth = 1.2;
    roundRect(c, W * 0.60, dashTop + H * 0.115, W * 0.22, H * 0.115, 6); c.stroke();
    c.fillStyle = 'rgba(150,180,200,.35)';
    roundRect(c, W * 0.705, dashTop + H * 0.165, W * 0.020, H * 0.012, 3); c.fill();
  }

  function drawWheel(c, steer) {
    const { cx, wheelCy, wheelR } = L;
    const ang = -steer * 1.7;
    c.save();
    c.translate(cx, wheelCy);
    c.rotate(ang);
    const lw = wheelR * 0.165;

    // الحلقة
    c.lineCap = 'round';
    c.strokeStyle = COL.wheel;
    c.lineWidth = lw;
    c.beginPath(); c.arc(0, 0, wheelR - lw * 0.5, 0, Math.PI * 2); c.stroke();
    // لمعة على الحلقة
    c.strokeStyle = COL.wheelHi;
    c.lineWidth = lw * 0.30;
    c.beginPath(); c.arc(0, 0, wheelR - lw * 0.78, Math.PI * 1.12, Math.PI * 1.62); c.stroke();

    // الشعب
    c.strokeStyle = COL.wheel;
    c.lineWidth = wheelR * 0.085;
    for (const a of [Math.PI * 0.5, Math.PI * (7 / 6), Math.PI * (11 / 6)]) {
      c.beginPath();
      c.moveTo(Math.cos(a) * wheelR * 0.20, Math.sin(a) * wheelR * 0.20);
      c.lineTo(Math.cos(a) * (wheelR - lw * 0.6), Math.sin(a) * (wheelR - lw * 0.6));
      c.stroke();
    }

    // الهَب
    c.fillStyle = COL.hub;
    c.beginPath(); c.arc(0, 0, wheelR * 0.235, 0, Math.PI * 2); c.fill();
    c.strokeStyle = COL.amber;
    c.lineWidth = Math.max(2, wheelR * 0.022);
    c.beginPath(); c.arc(0, 0, wheelR * 0.235, 0, Math.PI * 2); c.stroke();

    // الإيدين عند ٩ و٣
    c.fillStyle = COL.skin;
    for (const s of [-1, 1]) {
      const hx = s * (wheelR - lw * 0.35);
      c.beginPath();
      c.ellipse(hx, 0, wheelR * 0.105, wheelR * 0.085, 0, 0, Math.PI * 2);
      c.fill();
      // الكمّ
      c.fillStyle = COL.sleeve;
      c.beginPath();
      c.ellipse(hx + s * wheelR * 0.16, 0, wheelR * 0.10, wheelR * 0.115, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = COL.skin;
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
      c.lineWidth = Math.max(2, dialR * 0.07);
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-dialR * 0.14, 0);
      c.lineTo(dialR * 0.80, 0);
      c.stroke();
      c.fillStyle = '#20282f';
      c.beginPath(); c.arc(0, 0, dialR * 0.10, 0, Math.PI * 2); c.fill();
      c.restore();
    };
    put(cx - dialDx, map(Math.max(0, Math.min(240, speed)), 240));
    put(cx + dialDx, map(Math.max(0, Math.min(8000, rpm)), 8000));
  }

  function draw() {
    const st = getState() || {};
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.drawImage(plate, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawNeedles(ctx, st.speed || 0, st.rpm || 0);
    drawWheel(ctx, st.steer || 0);
  }

  let resizeT = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(layout, 180);
  });
  layout();

  return {
    canvas: cv,
    update() { if (shown) draw(); },
    setVisible(v) {
      if (v === shown) return;
      shown = v;
      cv.style.opacity = v ? '1' : '0';
    },
    relayout: layout,
  };
}
