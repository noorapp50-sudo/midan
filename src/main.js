import * as THREE from 'three';
import { Engine } from './core/engine.js';
import { Input } from './core/input.js';
import { buildCity } from './world/city.js';
import { LAYOUT } from './world/roads.js';
import { mergeStaticMeshes } from './world/mergeStatic.js';
import { buildBuildings } from './world/buildings.js';
import { Car, makeColliderGrid } from './vehicles/car.js';
import { createCabin2D } from './vehicles/cabin2d.js';
import { createPlayer } from './vehicles/player.js';
import { buildTraffic } from './world/traffic.js';
import { buildPedestrians } from './world/pedestrians.js';
import { createSignals } from './world/signals.js';
import { createTaxiMission, arabicNum } from './world/missions.js';
import { BUILD } from './build-info.js';
const MODEL_V = String(BUILD);

const $ = (s) => document.querySelector(s);

function fatal(err) {
  console.error(err);
  const box = $('#fatal');
  box.classList.remove('hidden');
  $('#fatalmsg').textContent = (err && (err.stack || err.message)) || String(err);
}

function setBoot(pct, text) {
  const bar = $('#bootbar');
  if (bar) bar.style.width = Math.round(pct * 100) + '%';
  if (text) $('#bootstatus').textContent = text;
}

async function main() {
  // ?test=1 : scene مصغّر (مبنى واحد والكاميرا قريبة منه) للتحقق السريع من الخامات
  const TEST = new URLSearchParams(location.search).has('test');
  const canvas = $('#c');
  const engine = new Engine(canvas);
  const input = new Input();

  setBoot(0.08, 'بنحمّل الخطوط…');
  try {
    await Promise.race([
      document.fonts.load('700 64px Cairo', 'ميدان'),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
  } catch (e) { /* font fallback is fine */ }

  setBoot(0.16, 'بنحمّل خامات الحيطة…');
  let wallTexes = [];
  try {
    const tl = new THREE.TextureLoader();
    wallTexes = await Promise.all(['wall-painted', 'wall-concrete', 'wall-brick'].map(async (n) => {
      const t = await tl.loadAsync(`assets/tex/${n}.jpg?v=1`);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      return t;
    }));
  } catch (e) { console.warn('wall textures failed', e); }

  setBoot(0.2, 'بنبني المدينة…');
  await new Promise((r) => setTimeout(r, 30));
  const t0 = performance.now();
  let city;
  if (TEST) {
    buildBuildings(engine.scene, { single: true }, wallTexes);
    const gnd = new THREE.Mesh(
      new THREE.PlaneGeometry(140, 140),
      new THREE.MeshStandardMaterial({ color: 0x8f9296, roughness: 0.96, metalness: 0 }),
    );
    gnd.rotation.x = -Math.PI / 2;
    gnd.receiveShadow = true;
    engine.scene.add(gnd);
    city = { spawn: { x: 0, z: 0, yaw: 0 }, colliders: [], counts: {} };
  } else {
    city = buildCity(engine.scene, engine, wallTexes);
  }
  const cityMs = performance.now() - t0;

  setBoot(0.55, 'بنحمّل العربية…');
  let carParts;
  try {
    carParts = await Car.load('assets/models/car-player.glb?v=' + MODEL_V, (p) => setBoot(0.55 + p * 0.35, 'بنحمّل العربية…'));
  } catch (e) {
    throw new Error('فشل تحميل موديل العربية: ' + e.message);
  }

  const car = new Car(carParts.root, carParts.parts, carParts.inner);
  let cabin2d = null;
  try {
    cabin2d = createCabin2D(() => ({ speed: car.speedKmh, rpm: car.rpm, steer: car.steer || 0 }));
  } catch (e) { console.warn('cabin2d failed', e); }
  car.attach(engine.scene);
  car.buildWheelPivots();
  car.setColliders(makeColliderGrid(city.colliders));
  car.reset(city.spawn.x, city.spawn.z, city.spawn.yaw);
  engine.scene.add(car.root);

  // اللاعب على رجليه (بيظهر بس لما ينزل من العربية)
  let player = null;
  try {
    player = createPlayer(engine.scene);
    player.setColliders(makeColliderGrid(city.colliders));
    player.place(city.spawn.x, city.spawn.z, city.spawn.yaw);
  } catch (e) { console.warn('player failed', e); player = null; }
  let onFoot = false;

  // give the driver camera something to look at from the start
  car.updateCamera(engine.camera, 0.016);
  engine.camera.position.set(city.spawn.x, 3, city.spawn.z - 9);
  if (TEST) {
    // كاميرا ثابتة على ٧.٥ متر من واجهة العمارة، على ارتفاع نظر اللاعب
    car.reset(22, 0, 14);
    car.updateCamera = (cam) => { cam.position.set(0, 1.75, 17.0); cam.lookAt(0, 5.6, 0); };
    car.updateCamera(engine.camera, 0.016);
  }

  let signals = null;
  if (!TEST) try { signals = createSignals(engine.scene); } catch (e) { console.warn('signals failed', e); }

  let traffic = null;
  if (!TEST) try {
    traffic = await buildTraffic(engine.scene, 24, undefined, city.spawn);
  } catch (e) {
    console.warn('traffic failed', e);
  }

  let peds = null;
  if (!TEST) try {
    peds = await buildPedestrians(engine.scene, 44, city.spawn);
  } catch (e) {
    console.warn('pedestrians failed', e);
  }

  setBoot(1, 'جاهز');
  setTimeout(() => {
    $('#boot').classList.add('gone');
    $('#hud').classList.remove('hidden');
  }, 220);

  // ---------- hud ----------
  const spdEl = $('#spd'), gearEl = $('#gear'), camEl = $('#camlabel'), missionEl = $('#mission');
  const tiltBtn = document.getElementById('btn-tilt');
  const exitBtn = document.getElementById('btn-exit');
  const moneyEl = $('#money');

  // تاكسي إسكندرية: مهام توصيل بعربية الأجرة
  let taxi = null;
  if (!TEST) {
    try {
      taxi = createTaxiMission(engine.scene);
      taxi.onMessage = (t) => { missionEl.textContent = t; missionEl.classList.remove('fade'); };
      taxi.start(car.pos);
    } catch (e) { console.warn('taxi failed', e); taxi = null; }
  }

  // ---------- عدّاد دائري (سرعة + آر بي إم) وخريطة مصغّرة ----------
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const dialEl = $('#dial'), dctx = dialEl.getContext('2d');
  dialEl.width = 104 * DPR; dialEl.height = 104 * DPR; dctx.scale(DPR, DPR);
  const miniEl = $('#minimap'), mctx = miniEl.getContext('2d');
  miniEl.width = 84 * DPR; miniEl.height = 84 * DPR; mctx.scale(DPR, DPR);
  const A0 = Math.PI * 0.75, A1 = Math.PI * 2.25;
  function drawDial(kmh, rpm) {
    const c = dctx, S = 104, cx = S / 2, cy = S / 2;
    c.clearRect(0, 0, S, S);
    c.beginPath(); c.arc(cx, cy, 48, 0, Math.PI * 2);
    c.fillStyle = '#0b1722cc'; c.fill();
    c.lineWidth = 1; c.strokeStyle = '#ffffff24'; c.stroke();
    // قوس الآر بي إم جوه
    c.beginPath(); c.arc(cx, cy, 41, A0, A0 + (A1 - A0) * Math.max(0.02, Math.min(1, rpm)));
    c.lineWidth = 5; c.lineCap = 'round';
    c.strokeStyle = rpm > 0.82 ? '#ef4444' : rpm > 0.6 ? '#f59e0b' : '#38bdf8';
    c.stroke();
    c.beginPath(); c.arc(cx, cy, 41, A0, A1); c.lineWidth = 5; c.strokeStyle = '#ffffff12'; c.stroke();
    // علامات السرعة
    for (let v = 0; v <= 240; v += 20) {
      const a = A0 + (A1 - A0) * (v / 240), big = v % 40 === 0;
      const r1 = 34, r2 = big ? 28 : 31;
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      c.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      c.lineWidth = big ? 1.6 : 1; c.strokeStyle = big ? '#ffffffcc' : '#ffffff66'; c.stroke();
      if (big) {
        c.font = '600 7px Cairo, sans-serif'; c.fillStyle = '#cfe0ec';
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(String(v), cx + Math.cos(a) * 22, cy + Math.sin(a) * 22);
      }
    }
    // المؤشر
    const a = A0 + (A1 - A0) * Math.max(0, Math.min(1, kmh / 240));
    c.beginPath();
    c.moveTo(cx + Math.cos(a) * 12, cy + Math.sin(a) * 12);
    c.lineTo(cx + Math.cos(a) * 32, cy + Math.sin(a) * 32);
    c.lineWidth = 2.4; c.lineCap = 'round'; c.strokeStyle = '#ff6b4a'; c.stroke();
    c.beginPath(); c.arc(cx, cy, 3, 0, Math.PI * 2); c.fillStyle = '#ff6b4a'; c.fill();
  }

  // خريطة المدينة كاملة بترسم مرة واحدة، والخريطة المصغّرة بتقص منها حوالين العربية
  const MS = 84, MAP_R = 95;
  const W0 = -700, W1 = 700, Z0 = -560, Z1 = 580;
  const mapCv = document.createElement('canvas');
  mapCv.width = W1 - W0; mapCv.height = Z1 - Z0;
  (function paintMap() {
    const g = mapCv.getContext('2d');
    g.fillStyle = '#1a2a34'; g.fillRect(0, 0, mapCv.width, mapCv.height);
    // البحر
    const seaY = (LAYOUT.cornicheZ - LAYOUT.cornicheW / 2 - Z0);
    g.fillStyle = '#1e5a7a'; g.fillRect(0, 0, mapCv.width, seaY);
    // الشوارع
    g.fillStyle = '#6d8290';
    for (const ax of LAYOUT.aveX) g.fillRect(ax - LAYOUT.aveW / 2 - W0, 0, LAYOUT.aveW, mapCv.height);
    for (const sz of LAYOUT.stZ) {
      const w = sz === LAYOUT.cornicheZ ? LAYOUT.cornicheW : LAYOUT.stW;
      g.fillRect(0, sz - w / 2 - Z0, mapCv.width, w);
    }
    // حدود الكتل (خطوط فاتحة)
    g.strokeStyle = '#ffffff18'; g.lineWidth = 1;
    g.strokeRect(-W0 + 0.5, -Z0 + 0.5, 0.1, 0.1);
  })();

  function drawMini(x, z, dx, dz) {
    const c = mctx, cx = MS / 2, cy = MS / 2, r = MS / 2 - 1;
    c.clearRect(0, 0, MS, MS);
    c.save();
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
    c.fillStyle = '#122029'; c.fillRect(0, 0, MS, MS);
    const srcX = (x - MAP_R) - W0, srcY = (z - MAP_R) - Z0;
    c.drawImage(mapCv, srcX, srcY, MAP_R * 2, MAP_R * 2, 0, 0, MS, MS);
    c.restore();
    // سهم العربية في النص
    const ang = Math.atan2(dx, -dz);
    c.save(); c.translate(cx, cy); c.rotate(ang);
    c.beginPath(); c.moveTo(0, -7); c.lineTo(5, 5.5); c.lineTo(0, 2.8); c.lineTo(-5, 5.5); c.closePath();
    c.fillStyle = '#ff6b4a'; c.fill();
    c.lineWidth = 1; c.strokeStyle = '#ffffffcc'; c.stroke();
    c.restore();
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2);
    c.lineWidth = 1.5; c.strokeStyle = '#ffffff2e'; c.stroke();
  }
  const fwd = new THREE.Vector3();
  let uiAcc = 0;
  let fpsAcc = 0, fpsFrames = 0, fps = 0;
  const statEl = document.createElement('div');
  statEl.style.cssText = 'position:fixed;bottom:calc(70px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);font:11px monospace;color:#9fb4c6;z-index:30;pointer-events:auto;direction:ltr;opacity:.85;padding:4px 6px;border-radius:6px;background:rgba(8,14,20,.35)';
  window.__hudFull = false;
  const hudToggle = () => { window.__hudFull = !window.__hudFull; statEl.style.opacity = window.__hudFull ? '1' : '.85'; return window.__hudFull; };
  statEl.addEventListener('pointerdown', (e) => { e.preventDefault(); hudToggle(); });
  statEl.addEventListener('click', (e) => { e.preventDefault(); hudToggle(); });
  window.__hudToggle = hudToggle;
  statEl.id = 'stats';
  document.body.appendChild(statEl);

  // دمج ميشات الخدمات الثابتة حسب الخامة: ٢٩٦ ميش → عشرات (نداءات رسم أقل)
  const svcGroup = engine.scene.getObjectByName('services');
  if (svcGroup) {
    try { mergeStaticMeshes(svcGroup); } catch (e) { console.warn('merge services', e); }
  }
  // المحلات: الدمج جوّه كل خلية على حدة عشان الـ LOD بالمسافة يفضل شغال
  const shopCells = engine.scene.getObjectByName('shops');
  if (shopCells) {
    let shopBefore = 0, shopAfter = 0;
    for (const cell of shopCells.children.slice()) {
      if (!cell.isGroup) continue;
      let n = 0; cell.traverse((o) => { if (o.isMesh || o.isInstancedMesh) n++; });
      shopBefore += n;
      try { mergeStaticMeshes(cell); } catch (e) { /* سيب الخلية زي ما هي */ }
      let m = 0; cell.traverse((o) => { if (o.isMesh || o.isInstancedMesh) m++; });
      shopAfter += m;
    }
    if (typeof window !== 'undefined') window.__shopMerge = { shopBefore, shopAfter };
  }
  const shopsGroup = engine.scene.getObjectByName('shops');
  const winMats = (engine.scene.getObjectByName('buildings') || {}).userData?.windowMats || [];
  const carMats = [];
  car.root.traverse((o) => {
    if (o.isMesh && o.material && !Array.isArray(o.material) && /^palette/i.test(o.material.name || '')) carMats.push(o.material);
  });
  let dayT = 0.28;
  const DAY_LEN = 300; // دورة كاملة كل ٥ دقايق
  const propsGroup = engine.scene.getObjectByName('props');
  const lampMat = propsGroup && propsGroup.userData.lampMat;
  const poolMat = propsGroup && propsGroup.userData.poolMat;
  const glowMat = propsGroup && propsGroup.userData.glowMat;
  const boardMat = propsGroup && propsGroup.userData.boardMat;
  const lampPositions = (propsGroup && propsGroup.userData.lampPositions) || [];
  const signMats = (engine.scene.getObjectByName('buildings') || {}).userData?.signMats || [];

  const poleLights = [];
  for (let i = 0; i < 6; i++) {
    const pl = new THREE.PointLight(0xffb264, 0, 30, 2);
    pl.castShadow = false;
    engine.scene.add(pl);
    poleLights.push(pl);
  }
  // LOD: تفاصيل المباني البعيدة تتشال
  const detailMeshes = [];
  engine.scene.traverse((o) => {
    if (o.isMesh && o.userData.lod === 'detail') {
      o.geometry.computeBoundingSphere();
      detailMeshes.push({ m: o, c: o.geometry.boundingSphere.center.clone() });
    }
  });
  const updateDetailLod = () => {
    for (const d of detailMeshes) {
      const vis = Math.hypot(d.c.x - car.pos.x, d.c.z - car.pos.z) < 110;
      if (d.m.visible !== vis) d.m.visible = vis;
    }
  };
  // LOD بالمسافة على مستوى خلايا المدينة: الخلية البعيدة كلها تتخفي (نداءات رسم ومثلثات أقل)
  const cityCells = [];
  for (const gname of ['buildings', 'shops']) {
    const grp = engine.scene.getObjectByName(gname);
    if (!grp) continue;
    for (const c of grp.children) {
      if (!c.isGroup) continue;
      c.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(c);
      if (box.isEmpty() || !isFinite(box.min.x) || !isFinite(box.max.x)) continue;
      const ctr = box.getCenter(new THREE.Vector3());
      const rad = box.getSize(new THREE.Vector3()).length() / 2;
      cityCells.push({ g: c, x: ctr.x, z: ctr.z, rad });
    }
  }
  const CELL_FAR = 190;   // أبعد من كده الخلية كلها مش باينة في الضباب
  const updateCellLod = () => {
    for (const c of cityCells) {
      const d = Math.hypot(c.x - car.pos.x, c.z - car.pos.z) - c.rad;
      const vis = !isFinite(d) ? true : d < CELL_FAR;
      if (c.g.visible !== vis) c.g.visible = vis;
    }
  };

  const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  let lastNight = 0, lastDark = 0, poleTick = 0;
  const updatePoles = () => {
    if (!lampPositions.length) return;
    const px = car.pos.x, pz = car.pos.z;
    const cand = [];
    for (let i = 0; i < lampPositions.length; i++) {
      const p = lampPositions[i];
      const dx = p.x - px, dz = p.z - pz;
      const d2 = dx * dx + dz * dz;
      if (d2 < 6400) cand.push([d2, i]);
    }
    cand.sort((a, b) => a[0] - b[0]);
    for (let k = 0; k < poleLights.length; k++) {
      const pl = poleLights[k];
      if (!cand[k]) { pl.intensity = 0; continue; }
      const p = lampPositions[cand[k][1]];
      pl.position.set(p.x, 6.5, p.z);
      pl.intensity = 14 * lastDark;
    }
  };

  const applyTime = (t) => {
    const night = engine.setTimeOfDay(t);
    lastNight = night;
    // lights only after real dusk — no glowing pools in daylight/golden hour
    const dark = sstep(0.45, 0.80, night);
    lastDark = dark;
    for (const w of winMats) w.mat.emissiveIntensity = w.base * night;
    for (const m of signMats) m.emissiveIntensity = 1.5 * night;
    for (const m of carMats) m.emissive.setRGB(0.022 * night, 0.026 * night, 0.034 * night);
    if (lampMat) lampMat.color.setRGB(0.23 + 0.77 * dark, 0.2 + 0.72 * dark, 0.16 + 0.5 * dark);
    if (poolMat) poolMat.opacity = 0.85 * dark;
    if (glowMat) glowMat.opacity = 0.75 * dark;
    if (boardMat) boardMat.emissiveIntensity = 1.2 * night;
    const cl = car.root.userData.cabinLights;
    if (cl) { cl[0].intensity = 0.72 - 0.60 * night; cl[1].intensity = 0.42 - 0.34 * night; }
    // كشافات العربية: بتبان بعد الغروب بس
    const hl = car.root.userData.headlights;
    if (hl) for (const l of hl) l.intensity = 15 * dark;
    const hp = car.root.userData.headPool;
    if (hp) hp.opacity = 0.75 * dark;
    return night;
  };
  applyTime(dayT);
  // شاشة قياس الأداء: بتبان بس لو اللينك فيه ?perf=1 (شغالة على الموبايل)
  let perfEl = null, perfN = 0, perfT = 0, perfBuckets = [], perfBktT = 0, perfBktN = 0;
  if (new URLSearchParams(location.search).get('perf') === '1') {
    perfEl = document.createElement('div');
    perfEl.id = 'perf';
    perfEl.style.cssText = 'position:fixed;z-index:9999;left:0;bottom:0;margin:0;'
      + 'padding:8px 12px calc(8px + env(safe-area-inset-bottom)) 12px;'
      + 'background:rgba(0,0,0,.74);color:#7ef9ff;'
      + 'font:700 clamp(15px,4.3vw,20px)/1.5 "Courier New",monospace;'
      + 'direction:rtl;text-align:right;pointer-events:none;'
      + 'border-top-right-radius:8px;text-shadow:0 1px 2px #000;white-space:nowrap';
    perfEl.textContent = 'قياس الأداء…';
    document.body.appendChild(perfEl);
  }
  engine.onUpdate((dt) => {
    dayT = (dayT + dt / DAY_LEN) % 1;
    applyTime(dayT);
    poleTick += dt;
    if (poleTick > 0.35) { poleTick = 0; updatePoles(); updateDetailLod(); updateCellLod(); }
    // shadow map refreshes every 4th frame
    engine.renderer.shadowMap.needsUpdate = (++engine._shadowTick % 4 === 0);
    if (perfEl) {
      perfN++; perfT += dt; perfBktN++; perfBktT += dt;
      // أسوأ إطار في آخر ٥ ثواني: بنقسم لخمس جرايم كل واحدة ثانية
      if (perfBktT >= 1) {
        perfBuckets.push(perfBktN / perfBktT);
        if (perfBuckets.length > 5) perfBuckets.shift();
        perfBktN = 0; perfBktT = 0;
      }
      if (perfT > 0.4) {
        const ri = engine.renderer.info.render;
        const worst = perfBuckets.length ? Math.round(Math.min.apply(null, perfBuckets)) : Math.round(perfN / perfT);
        perfEl.textContent = 'FPS ' + Math.round(perfN / perfT) + ' · أسوأ ' + worst
          + ' · نداءات ' + ri.calls + ' · مثلثات ' + Math.round(ri.triangles / 1000) + 'k';
        perfN = 0; perfT = 0;
      }
    }
    if (signals) signals.update(dt);
    if (taxi) { try { taxi.update(dt, car.pos, car.speedKmh); } catch (e) { console.warn('taxi update', e); taxi = null; } }
    if (shopsGroup && shopsGroup.userData.update) shopsGroup.userData.update(onFoot && player ? player.pos : car.pos);
    for (const ev of input.drain()) {
      if (ev === 'camera') {
        car.camMode = (car.camMode + 1) % car.camModes.length;
        camEl.textContent = 'كاميرا: ' + car.camModes[car.camMode];
      }
      if (ev === 'reset') car.reset(city.spawn.x, city.spawn.z, city.spawn.yaw);
      if (ev === 'exit' && player) {
        if (!onFoot) {
          if (car.speedKmh > 6) {
            missionEl.textContent = 'وقّف العربية الأول';
            missionEl.classList.remove('fade');
          } else {
            onFoot = true;
            car.openDoor(true);
            const lx = Math.cos(car.yaw), lz = -Math.sin(car.yaw);
            player.place(car.pos.x + lx * 1.35, car.pos.z + lz * 1.35, car.yaw + Math.PI / 2);
            player.setActive(true);
            car.speed = 0;
            car.root.visible = true;
            if (exitBtn) exitBtn.textContent = 'اركب';
            missionEl.textContent = 'نازل على رجليك — قرّب من العربية واضغط اركب';
            missionEl.classList.remove('fade');
          }
        } else {
          const dx = player.pos.x - car.pos.x, dz = player.pos.z - car.pos.z;
          if (dx * dx + dz * dz < 20) {
            onFoot = false;
            car.openDoor(false);
            player.setActive(false);
            if (exitBtn) exitBtn.textContent = 'انزل';
            car.updateCamera(engine.camera, 0.016);
            missionEl.textContent = 'ركبت العربية';
            missionEl.classList.remove('fade');
          } else {
            missionEl.textContent = 'قرّب من العربية الأول';
            missionEl.classList.remove('fade');
          }
        }
      }
      if (ev === 'tilt') {
        if (input.tiltOn) { input.disableTilt(); if (tiltBtn) tiltBtn.classList.remove('on'); }
        else {
          input.enableTilt().then((r) => {
            if (r === 'on' && tiltBtn) tiltBtn.classList.add('on');
            else if (tiltBtn) tiltBtn.textContent = r === 'denied' ? 'مرفوض' : 'مش مدعوم';
          });
        }
      }
    }
    if (traffic) {
      try { traffic.update(dt, car.pos, signals); } catch (e) { console.warn('traffic update', e); traffic = null; }
      // bump into traffic: push the player out and kill most of the speed
      if (traffic && traffic.cars) {
        for (const c of traffic.cars) {
          const dx = car.pos.x - c.x, dz = car.pos.z - c.z;
          const d2 = dx * dx + dz * dz;
          const rr = 2.7;
          if (d2 < rr * rr && d2 > 1e-4) {
            const d = Math.sqrt(d2);
            const push = rr - d;
            car.pos.x += (dx / d) * push;
            car.pos.z += (dz / d) * push;
            car.speed *= 0.22;
            c.speed = Math.min(c.speed, 1.5);
            c.baseSpeed = Math.min(c.baseSpeed, 3);
          }
        }
      }
    }
    const walking = onFoot && player;
    const focus = walking ? player.pos : car.pos;
    if (peds) { try { peds.update(dt, focus); } catch (e) { console.warn('peds update', e); peds = null; } }
    if (walking) {
      car.updateDoor(dt);
      player.update(dt, input);
      player.updateCamera(engine.camera, dt);
      if (cabin2d) cabin2d.setVisible(false);
      car.root.visible = true;
    } else {
      car.update(dt, input);
      car.updateCamera(engine.camera, dt);
      if (cabin2d) { cabin2d.setVisible(car.camMode === 2); cabin2d.update(); }
    }
    engine.followShadows(focus);
    engine.sky.position.copy(engine.camera.position);

    spdEl.textContent = Math.round(car.speedKmh);
    gearEl.textContent = car.gear;

    uiAcc += dt;
    if (uiAcc > 0.08) {
      uiAcc = 0;
      drawDial(car.speedKmh, car.rpm);
      if (moneyEl && taxi) moneyEl.textContent = arabicNum(taxi.money) + ' ج.م';
      const yawNow = walking ? player.yaw : car.yaw;
      fwd.set(-Math.sin(yawNow), 0, -Math.cos(yawNow));
      drawMini(car.pos.x, car.pos.z, fwd.x, fwd.z);
    }

    fpsAcc += dt; fpsFrames++;
    if (fpsAcc > 0.5) {
      fps = Math.round(fpsFrames / fpsAcc);
      fpsAcc = 0; fpsFrames = 0;
      const s = engine.stats();
      statEl.textContent = window.__hudFull
        ? `${fps} fps · ${s.calls} calls · ${(s.tris / 1000).toFixed(0)}k tris · dpr ${Math.min(window.devicePixelRatio || 1, 1.5).toFixed(2)}`
        : `${fps} fps`;
    }
  });

  engine.start();

  // expose for debugging from the console / automated checks
  window.__midan = { engine, car, city, cityMs, traffic, peds, get signals() { return signals; }, get taxi() { return taxi; }, get player() { return player; }, get onFoot() { return onFoot; }, toggleFoot: () => input.events.push('exit'), testMode: TEST, applyTime, setTime: (t) => { dayT = t; return applyTime(t); }, wheels: car.parts.wheels.length, counts: city.counts };
  if (!taxi) {
    missionEl.textContent = 'مدينة مفتوحة — اتفسح براحتك';
    setTimeout(() => missionEl.classList.add('fade'), 3500);
  } else {
    setTimeout(() => missionEl.classList.add('fade'), 6000);
  }
}

main().catch(fatal);
