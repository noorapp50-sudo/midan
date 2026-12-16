import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { buildInterior } from './interior.js';
import { attachGaugeFaces } from './gauges.js';
import { buildHands } from './hands.js';

const WHEELBASE = 2.42;
const CAR_LEN = 4.15;

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function isDescendant(node, ancestor) {
  let p = node;
  while (p) { if (p === ancestor) return true; p = p.parent; }
  return false;
}

/** build a spatial hash of AABB colliders for fast lookups */
export function makeColliderGrid(colliders, cell = 24) {
  const map = new Map();
  const key = (i, j) => i + ',' + j;
  for (const c of colliders) {
    const i0 = Math.floor(c.x0 / cell), i1 = Math.floor(c.x1 / cell);
    const j0 = Math.floor(c.z0 / cell), j1 = Math.floor(c.z1 / cell);
    for (let i = i0; i <= i1; i++) {
      for (let j = j0; j <= j1; j++) {
        const k = key(i, j);
        if (!map.has(k)) map.set(k, []);
        map.get(k).push(c);
      }
    }
  }
  return {
    query(x, z, r, out) {
      out.length = 0;
      const i0 = Math.floor((x - r) / cell), i1 = Math.floor((x + r) / cell);
      const j0 = Math.floor((z - r) / cell), j1 = Math.floor((z + r) / cell);
      for (let i = i0; i <= i1; i++) {
        for (let j = j0; j <= j1; j++) {
          const arr = map.get(key(i, j));
          if (arr) for (const c of arr) if (!out.includes(c)) out.push(c);
        }
      }
      return out;
    },
  };
}

export class Car {
  constructor(root, parts, inner) {
    this.root = root;
    this.parts = parts;
    this.inner = inner || root;
    this.pos = new THREE.Vector3();
    this.yaw = 0;
    this.speed = 0;
    this.steer = 0;
    this.wheelSpin = 0;
    this.accelSmooth = 0;
    this.roll = 0;
    this.pitch = 0;
    this.camMode = 0;
    this.camModes = ['مطاردة', 'بعيدة', 'جوّا'];
    this._tmp = [];
    this._colliders = null;
    this._camPos = new THREE.Vector3(0, 3, -9);
    this._camLook = new THREE.Vector3();
    this._hornTime = 0;
    this.speedKmh = 0;
    this.rpm = 0;
    this.gear = 'N';
    this.interior = null;
    try { this.parts.hands = buildHands(this, this.inner, this.parts); } catch (e) { console.warn('hands failed', e); }
    if (!this.parts.steeringWheel) {
      try { this.interior = buildInterior(this); } catch (e) { console.warn('interior failed', e); }
    }
  }

  static async load(url, onProgress) {
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(url, (e) => {
      if (onProgress && e.total) onProgress(e.loaded / e.total);
    });
    return Car.prepare(gltf.scene);
  }

  static prepare(model) {
    // ---- normalise: centre on origin, wheels on ground, length along +Z ----
    model.updateMatrixWorld(true);
    let box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());

    const inner = new THREE.Group();
    inner.add(model);

    if (size.x > size.z) {
      model.rotation.y = Math.PI / 2;
      model.updateMatrixWorld(true);
      box = new THREE.Box3().setFromObject(model);
      box.getSize(size);
    }

    // موديل الكورولا نفه على +Z أصلاً (ده اللاعب الوحيد)، فمفيش لف
    model.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(model);
    box.getSize(size);

    const scale = CAR_LEN / size.z;
    model.scale.multiplyScalar(scale);
    model.updateMatrixWorld(true);

    box = new THREE.Box3().setFromObject(model);
    const c = box.getCenter(new THREE.Vector3());
    model.position.x -= c.x;
    model.position.z -= c.z;
    model.position.y -= box.min.y;
    model.updateMatrixWorld(true);

    // ---- find parts ----
    const parts = { wheels: [], steeringWheel: null, needles: [], doors: [], lights: [] };
    const byName = {};
    model.traverse((o) => {
      if (o.name) byName[o.name] = o;
    });

    parts.steeringWheel = byName['SteeringWheel'] || null;
    // سواقة شمال: الموديل حاطط الطايرة وبيت العدادات على يمين العربية، فبنعكسهم للشمال
    if (parts.steeringWheel) {
      parts.steeringWheel.position.x *= -1;
      parts.steeringWheel.scale.x *= -1;
    }
    if (byName['Dashboard']) byName['Dashboard'].position.x *= -1;
    if (byName['col']) byName['col'].position.x *= -1;
    if (byName['gear']) byName['gear'].position.x *= -1;
    // ---- زجاج أمامي داكن + حاجب + قوايم A رفيعة، مربوطة بالكابينة ----
    {
      const glassMat = new THREE.MeshPhongMaterial({
        color: 0x14232c, transparent: true, opacity: 0.22, shininess: 110,
        specular: 0x9fc4dd, depthWrite: false, side: THREE.DoubleSide,
      });
      const trimMat = new THREE.MeshPhongMaterial({ color: 0x121214, shininess: 26, specular: 0x2a2a2e });
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.20, 0.46), glassMat);
      glass.position.set(0, 1.21, 0.50);
      glass.lookAt(0, 1.86, 3.4);
      glass.renderOrder = 3;
      glass.name = 'windscreen';
      model.add(glass);

      const header = new THREE.Mesh(new THREE.BoxGeometry(1.235, 0.032, 0.040), trimMat);
      header.position.set(0, 1.435, 0.435);
      header.rotation.x = -0.30;
      header.name = 'ws_header';
      model.add(header);

      for (const sx of [0.600, -0.600]) {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.48, 0.040), trimMat);
        pil.position.set(sx, 1.225, 0.505);
        pil.rotation.x = -0.30;
        pil.name = 'ws_pillar';
        model.add(pil);
      }
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.048, 0.022), trimMat);
      mir.position.set(0, 1.400, 0.445);
      mir.name = 'rearview';
      model.add(mir);
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.030, 0.018), trimMat);
      stalk.position.set(0, 1.428, 0.440);
      model.add(stalk);
    }
    for (const n of ['arrowSpeed', 'arrowTahom']) if (byName[n]) parts.needles.push(byName[n]);
    parts.dashboard = byName['Dashboard'] || null;

    // wheels: prefer explicit wheel nodes by name, else fall back to shape
    const named = [];
    model.traverse((o) => {
      if (/^Wheel[\s_]+[PL][\s_]+[PZ]/i.test(o.name) && o.children.length) {
        const b = new THREE.Box3().setFromObject(o);
        named.push({ node: o, center: b.getCenter(new THREE.Vector3()), size: b.getSize(new THREE.Vector3()) });
      }
    });
    if (named.length >= 4) {
      parts.wheels = named;
      parts.wheelsByName = true;
      // العجل يفضل جوه حدود الرفرف — التوسيع الزيادة كان بيخلي العجل يبان سايب بره العربية
      for (const w of named) {
        const cx = w.center.x;
        w.node.position.x += (cx > 0 ? 1 : -1) * 0.03;
      }
    } else {
    const candidates = [];
    model.traverse((o) => {
      if (!o.children || o.children.length === 0) return;
      const b = new THREE.Box3().setFromObject(o);
      if (b.isEmpty()) return;
      const s = b.getSize(new THREE.Vector3());
      const c2 = b.getCenter(new THREE.Vector3());
      const maxHoriz = Math.max(s.x, s.z);
      const minHoriz = Math.min(s.x, s.z);
      if (s.y > 0.4 && s.y < 0.85 && maxHoriz > 0.4 && maxHoriz < 0.9 && minHoriz < 0.4 && c2.y < 0.45) {
        candidates.push({ node: o, center: c2, size: s, volume: s.x * s.y * s.z, depth: (() => { let d = 0, p = o; while (p.parent) { d++; p = p.parent; } return d; })() });
      }
    });
    // keep outermost matches, then dedupe by centre
    candidates.sort((a, b) => a.depth - b.depth);
    const picked = [];
    for (const c of candidates) {
      if (picked.some((p) => p.node === c.node || isDescendant(c.node, p.node))) continue;
      picked.push(c);
    }
    const uniq = [];
    for (const c of picked) {
      if (!uniq.some((u) => u.center.distanceTo(c.center) < 0.35)) uniq.push(c);
    }
    // keep the lowest item in each of the four corners (front/back x left/right)
    let wheels = uniq;
    if (uniq.length > 4) {
      const quads = new Map();
      for (const c of uniq) {
        const k = (c.center.x > 0 ? 'R' : 'L') + (c.center.z > 0 ? 'F' : 'B');
        const cur = quads.get(k);
        if (!cur || c.center.y < cur.center.y) quads.set(k, c);
      }
      wheels = [...quads.values()];
    }
    parts.wheels = wheels;
    }

    // ---- باب السواقة: نقطع الباب من جسم العربية ونعمله مفصلة على الحرف الأمامي ----
    // ناحية +X هي ناحية السواقة اللي اللاعب بينزل منها (شمال العربية)
    {
      const body = byName['Body001'];
      if (body && body.isMesh && body.geometry && body.geometry.attributes.position) {
        model.updateMatrixWorld(true);
        const toModel = new THREE.Matrix4().copy(model.matrixWorld).invert();
        const geo = body.geometry.clone().applyMatrix4(
          new THREE.Matrix4().multiplyMatrices(toModel, body.matrixWorld));
        const g = geo.index ? geo.toNonIndexed() : geo;
        const pos = g.attributes.position, uv = g.attributes.uv, nor = g.attributes.normal;
        const bb = new THREE.Box3().setFromBufferAttribute(pos);
        const bsize = bb.getSize(new THREE.Vector3());
        const xIn = bb.max.x - bsize.x * 0.22;
        const zFront = bb.min.z + bsize.z * 0.700;
        const zBack = bb.min.z + bsize.z * 0.460;
        const yLo = bb.min.y + bsize.y * 0.18;
        const yHi = bb.min.y + bsize.y * 0.62;
        const keep = [], cut = [];
        const pad = 0.05;
        for (let t = 0; t < pos.count; t += 3) {
          let inside = true;
          for (let k = 0; k < 3 && inside; k++) {
            const vx = pos.getX(t + k), vy = pos.getY(t + k), vz = pos.getZ(t + k);
            if (!(vx > xIn - pad && vz > zBack - pad && vz < zFront + pad && vy > yLo - pad && vy < yHi + pad)) inside = false;
          }
          const dst = inside ? cut : keep;
          dst.push(t, t + 1, t + 2);
        }
        if (cut.length > 12 && keep.length > 12) {
          const build = (tris, name) => {
            const ng = new THREE.BufferGeometry();
            const P = new Float32Array(tris.length * 3), N = new Float32Array(tris.length * 3);
            const U = uv ? new Float32Array(tris.length * 2) : null;
            for (let i = 0; i < tris.length; i++) {
              const s2 = tris[i];
              P[i * 3] = pos.getX(s2); P[i * 3 + 1] = pos.getY(s2); P[i * 3 + 2] = pos.getZ(s2);
              if (nor) { N[i * 3] = nor.getX(s2); N[i * 3 + 1] = nor.getY(s2); N[i * 3 + 2] = nor.getZ(s2); }
              if (U) { U[i * 2] = uv.getX(s2); U[i * 2 + 1] = uv.getY(s2); }
            }
            ng.setAttribute('position', new THREE.BufferAttribute(P, 3));
            if (nor) ng.setAttribute('normal', new THREE.BufferAttribute(N, 3));
            if (U) ng.setAttribute('uv', new THREE.BufferAttribute(U, 2));
            ng.computeBoundingSphere();
            ng.name = name;
            return ng;
          };
          const restGeo = build(keep, 'Body001');
          const doorGeo = build(cut, 'door_skin');
          const doorMat = body.material.clone();
          doorMat.side = THREE.DoubleSide;
          const rest = new THREE.Mesh(restGeo, body.material);
          rest.name = 'Body001';
          model.add(rest);
          body.visible = false;

          const zMid = (zFront + zBack) / 2, zLen = zFront - zBack;
          const yMid = (yLo + yHi) / 2, yLen = yHi - yLo;

          // عتب + أرضية بلون العربية يقفلوا فتحة الباب من تحت
          const sillMat = body.material;
          const sill = new THREE.Mesh(new THREE.BoxGeometry(bsize.x * 0.26, 0.10, zLen * 1.02), sillMat);
          sill.position.set(bb.max.x - bsize.x * 0.13, yLo + 0.085, zMid);
          sill.name = 'door_sill';
          model.add(sill);
          const floor = new THREE.Mesh(new THREE.BoxGeometry(bsize.x * 0.30, 0.05, zLen * 1.02),
            new THREE.MeshStandardMaterial({ color: 0x3a3a3d, roughness: 0.9 }));
          floor.position.set(bb.max.x - bsize.x * 0.16, yLo - 0.02, zMid);
          floor.name = 'door_floor';
          model.add(floor);

          // المفصلة على الحرف الأمامي للباب
          const hinge = new THREE.Vector3(bb.max.x - bsize.x * 0.05, yMid, zFront);
          doorGeo.translate(-hinge.x, -hinge.y, -hinge.z);
          const pivot = new THREE.Group();
          pivot.name = 'door_pivot';
          pivot.position.copy(hinge);
          model.add(pivot);
          const skin = new THREE.Mesh(doorGeo, doorMat);
          skin.name = 'door_skin';
          pivot.add(skin);

          // بطانة داخلية للباب بنفس لون التابلوه، بتقفل الوش الداخلي
          const card = new THREE.Mesh(
            new THREE.BoxGeometry(0.035, yLen * 0.96, zLen * 0.96),
            new THREE.MeshStandardMaterial({ color: 0x6a6c70, roughness: 0.82 }));
          card.name = 'door_card';
          card.position.set(xIn - hinge.x + 0.04, yMid - hinge.y, zMid - hinge.z);
          skin.add(card);
          // مسند إيد أفقي + سماعة صغيرة على البطانة
          const armrest = new THREE.Mesh(
            new THREE.BoxGeometry(0.07, 0.045, zLen * 0.78),
            new THREE.MeshStandardMaterial({ color: 0x9a9ca0, roughness: 0.7 }));
          armrest.name = 'door_armrest';
          armrest.position.set(card.position.x - 0.045, yLen * 0.10, card.position.z);
          skin.add(armrest);
          const speaker = new THREE.Mesh(
            new THREE.BoxGeometry(0.03, 0.11, 0.14),
            new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: 0.95 }));
          speaker.name = 'door_speaker';
          speaker.position.set(card.position.x - 0.02, -yLen * 0.30, card.position.z + zLen * 0.26);
          skin.add(speaker);

          // المقبض: بيرتفع الأول وبعدين الباب بيفتح
          const hPivot = new THREE.Group();
          hPivot.name = 'door_handle_pivot';
          hPivot.position.set(
            bb.max.x + bsize.x * 0.012 - hinge.x,
            yHi - yLen * 0.18 - hinge.y,
            zBack + zLen * 0.20 - hinge.z,
          );
          skin.add(hPivot);
          const handle = new THREE.Mesh(
            new THREE.BoxGeometry(0.032, 0.040, 0.20),
            new THREE.MeshPhongMaterial({ color: 0x26282c, shininess: 80, specular: 0x9aa0a8 }));
          handle.name = 'door_handle';
          handle.position.set(0.006, 0, 0);
          hPivot.add(handle);

          // لمبة داخلية خفيفة عشان الباب المفتوح ما يبقاش أسود
          const cabinBulb = new THREE.PointLight(0xffe9c6, 0.55, 3.4, 2);
          cabinBulb.position.set(bsize.x * 0.10, yMid + yLen * 0.42, zMid - zLen * 0.1);
          cabinBulb.name = 'cabin_bulb';
          model.add(cabinBulb);

          parts.door = { pivot, skin, hPivot, open: 0, target: 0 };
        }
      }
    }

    // ---- materials: make glass & chrome nicer ----
    model.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true;
      o.receiveShadow = true;
      const m = o.material;
      if (!m) return;
      if (Array.isArray(m)) return;
      const nm = (m.name || '').toLowerCase();
      if (/^paint$/.test(nm)) {
        m.color = new THREE.Color(0xf2f3ef);
        m.roughness = 0.38;
        m.metalness = 0.05;
      } else if (/glass|steclo|window/.test(nm)) {
        m.transparent = true;
        m.opacity = 0.46;
        m.roughness = 0.05;
        m.color = new THREE.Color(0x9fb6c4);
        m.metalness = 0.05;
        m.depthWrite = false;
        m.side = THREE.DoubleSide;
      } else if (/hrom|chrome/.test(nm)) {
        m.roughness = 0.3;
        m.metalness = 0.35;
        m.color = new THREE.Color(0xdfe6ea);
      } else if (/rezina|tire/.test(nm)) {
        m.roughness = 0.95;
        m.color = new THREE.Color(0x14151a);
      } else if (/^body1|^body2|^primary|cuzov|kuzov|basecolor/.test(nm)) {
        m.color = new THREE.Color(0xf2efe6);
        m.roughness = 0.34;
        m.metalness = 0.12;
      } else if (/^palette/.test(nm)) {
        // مفيش env map في المشهد: metalness عالي بيخلي المادة سودة
        m.metalness = 0.12;
        m.roughness = 0.42;
      } else if (/svet|fari|stopari|indicator|povorot/.test(nm)) {
        m.emissive = new THREE.Color(0x000000);
        m.roughness = 0.25;
      }
      // تابلوه غامق، والكونسول من غير نيون
      if (/dashboard/i.test(nm)) {
        m.color.multiplyScalar(0.34);
        m.emissive = new THREE.Color(0x000000);
        m.emissiveIntensity = 0;
        m.roughness = Math.max(m.roughness || 0.6, 0.55);
      } else if (/^screen|smal_screen/i.test(nm)) {
        // شاشة صغيرة بتنوّر خفيف بس
        m.emissive = new THREE.Color(0x9fc4dd);
        m.emissiveIntensity = 0.18;
      } else if (/steering_wheel/i.test(nm)) {
        m.color.multiplyScalar(1.35);
        m.roughness = 0.45;
      } else if (/fabric_high|headliner|pillar/i.test(nm)) {
        m.color.multiplyScalar(0.42);
      } else if (/car_plastic_grainy_gray|dark_plastic_grainy/i.test(nm)) {
        m.color.multiplyScalar(0.6);
      }
      if (m.metalness !== undefined && m.metalness > 0.18) m.metalness = 0.15;
      if (m.roughness !== undefined && m.roughness < 0.12) m.roughness = 0.16;
      m.envMapIntensity = 0.35;
    });

    const root = new THREE.Group();
    root.add(inner);

    // ضوء داخلي خفيف عشان التابلوه والكونسول يبانوا
    const cabinLight = new THREE.PointLight(0xffe9d0, 1.6, 3.6, 2);
    cabinLight.position.set(0, 1.72, -0.05);
    root.add(cabinLight);
    const cabinLight2 = new THREE.PointLight(0xfff2e0, 0.9, 2.6, 2);
    cabinLight2.position.set(0, 1.28, 0.55);
    root.add(cabinLight2);

    // ---- كشافات العربية: بقعتين ضوء على الأسفلت + بقعة مرسومة ----
    const headlights = [];
    for (const sx of [-0.56, 0.56]) {
      const sl = new THREE.SpotLight(0xfff0d2, 0, 46, 0.46, 0.55, 1.3);
      sl.position.set(sx, 0.72, 1.9);
      const tgt = new THREE.Object3D();
      tgt.position.set(sx * 1.3, 0.05, 26);
      inner.add(tgt);
      sl.target = tgt;
      inner.add(sl);
      headlights.push(sl);
    }

    // بقعة الضوء المرسومة على الأسفلت (أرخص من ظلال حقيقية)
    const pc = document.createElement('canvas');
    pc.width = 128; pc.height = 256;
    const px2 = pc.getContext('2d');
    const pg = px2.createLinearGradient(0, 0, 0, 256);
    pg.addColorStop(0, 'rgba(255,236,196,0.0)');
    pg.addColorStop(0.25, 'rgba(255,236,196,0.55)');
    pg.addColorStop(0.75, 'rgba(255,232,190,0.20)');
    pg.addColorStop(1, 'rgba(255,232,190,0)');
    px2.fillStyle = pg;
    px2.beginPath();
    px2.moveTo(52, 0); px2.lineTo(76, 0); px2.lineTo(128, 256); px2.lineTo(0, 256); px2.closePath();
    px2.fill();
    const ptex = new THREE.CanvasTexture(pc);
    ptex.colorSpace = THREE.SRGBColorSpace;
    const poolMat = new THREE.MeshBasicMaterial({ map: ptex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 17), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, 0.03, 12.5);
    pool.renderOrder = 3;
    root.add(pool);

    // ظل تلامس تحت العربية
    const sc = document.createElement('canvas');
    sc.width = 128; sc.height = 64;
    const sx = sc.getContext('2d');
    const grd = sx.createRadialGradient(64, 32, 4, 64, 32, 62);
    grd.addColorStop(0, 'rgba(0,0,0,0.72)');
    grd.addColorStop(0.55, 'rgba(0,0,0,0.42)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    sx.fillStyle = grd;
    sx.fillRect(0, 0, 128, 64);
    const st = new THREE.CanvasTexture(sc);
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.35, 5.0),
      new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false, opacity: 0.9 }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.035;
    shadowPlane.renderOrder = 2;
    root.add(shadowPlane);

    // عدادات حقيقية بأرقام ومؤشرات على القرصين
    try { parts.gauges = attachGaugeFaces(model, parts, inner); } catch (e) { console.warn('gauges failed', e); }

    root.userData.cabinLights = [cabinLight, cabinLight2];
    root.userData.headlights = headlights;
    root.userData.headPool = poolMat;
    return { root, model, parts, inner, cabinLight };
  }

  attach(scene) { scene.add(this.root); }

  /** باب العربية: المقبض بيرتفع الأول، وبعدها الباب بيفتح للخارج */
  openDoor(open) {
    const d = this.parts && this.parts.door;
    if (d) d.target = open ? 1 : 0;
  }

  updateDoor(dt) {
    const d = this.parts && this.parts.door;
    if (!d) return;
    const step = Math.min(1, (dt / 0.55) * 3.2);
    d.open += (d.target - d.open) * step;
    if (Math.abs(d.target - d.open) < 0.004) d.open = d.target;
    const handleUp = Math.min(1, d.open / 0.26);
    const swing = Math.max(0, Math.min(1, (d.open - 0.20) / 0.80));
    const ease = swing * swing * (3 - 2 * swing);
    d.hPivot.rotation.z = 0.95 * handleUp;
    d.pivot.rotation.y = -0.82 * ease;
  }

  setColliders(grid) { this._colliders = grid; }

  reset(x, z, yaw) {
    this.pos.set(x, 0, z);
    this.yaw = yaw;
    this.speed = 0;
    this.steer = 0;
  }

  update(dt, input) {
    const throttle = input.throttle, brake = input.brake, steerIn = input.steer;

    // ---------- longitudinal ----------
    const MAX_SPEED = 34;      // m/s ~ 122 km/h
    const MAX_REVERSE = 8;
    const power = 9.2;

    let a = 0;
    if (throttle > 0) {
      const falloff = 1 - clamp(this.speed / MAX_SPEED, 0, 1) ** 2 * 0.85;
      a += power * falloff;
    }
    if (brake > 0) {
      if (this.speed > 0.4) a -= 14;
      else a -= 5.2;   // reverse
    }
    // rolling + aero drag
    a -= this.speed * 0.055 + Math.sign(this.speed) * this.speed * this.speed * 0.0022;
    if (input.handbrake) a -= Math.sign(this.speed) * 9;
    this.speed += a * dt;
    if (Math.abs(this.speed) < 0.08 && throttle === 0 && brake === 0) this.speed = 0;
    this.speed = clamp(this.speed, -MAX_REVERSE, MAX_SPEED);

    // ---------- steering ----------
    const steerMax = 0.62;
    const speedFactor = 1 - 0.62 * clamp(Math.abs(this.speed) / MAX_SPEED, 0, 1);
    const targetSteer = steerIn * steerMax * speedFactor;
    this.steer = lerp(this.steer, targetSteer, 1 - Math.pow(0.0015, dt));

    const yawRate = (this.speed * Math.tan(this.steer)) / WHEELBASE;
    this.yaw += yawRate * dt;

    // ---------- integrate position ----------
    const fwd = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    this.pos.addScaledVector(fwd, this.speed * dt);

    // ---------- collision ----------
    if (this._colliders) {
      const hits = this._colliders.query(this.pos.x, this.pos.z, 3.2, this._tmp);
      const r = 1.05;
      for (const b of hits) {
        const cx = clamp(this.pos.x, b.x0, b.x1);
        const cz = clamp(this.pos.z, b.z0, b.z1);
        const dx = this.pos.x - cx, dz = this.pos.z - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 < r * r) {
          const d = Math.sqrt(d2) || 0.001;
          const push = (r - d);
          this.pos.x += (dx / d) * push;
          this.pos.z += (dz / d) * push;
          this.speed *= 0.35;
        }
      }
    }

    // ---------- visuals ----------
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;

    // body roll & pitch
    const targetRoll = clamp(-this.steer * this.speed * 0.006, -0.09, 0.09);
    const targetPitch = clamp(-a * 0.004, -0.045, 0.045);
    this.roll = lerp(this.roll, targetRoll, 1 - Math.pow(0.02, dt));
    this.pitch = lerp(this.pitch, targetPitch, 1 - Math.pow(0.02, dt));
    this.inner.rotation.z = this.roll;
    this.inner.rotation.x = this.pitch;
    this.inner.position.y = Math.sin(performance.now() * 0.004) * Math.min(0.006, Math.abs(this.speed) * 0.0004);

    // wheels
    const spin = (this.speed * dt) / 0.3;
    this.wheelSpin += spin;
    for (const w of this.parts.wheels) {
      w.spin.rotation.x = this.wheelSpin;
      if (w.steer) w.steer.rotation.y = this.steer;
    }

    // steering wheel + needles
    if (this.parts.steeringWheel) {
      // الطايرة بتلف حوالين محورها (العمود) بس — مفيش أي إزاحة
      this.parts.steeringWheel.rotation.z = this.steer * 1.7;
    }
    this.speedKmh = Math.abs(this.speed) * 3.6;
    const gearIdx = this.speedKmh < 1 ? 0 : Math.min(5, Math.floor(this.speedKmh / 26) + 1);
    this.gear = this.speed < -0.3 ? 'R' : this.speedKmh < 1 ? 'N' : String(gearIdx);
    const rpmNorm = this.speedKmh < 1 ? 0.08 : ((this.speedKmh % 26) / 26) * 0.82 + 0.12;
    this.rpm = lerp(this.rpm, rpmNorm, 1 - Math.pow(0.02, dt));
    if (this.interior) this.interior.update(this, dt);
    this.updateDoor(dt);
    if (this.parts.hands) this.parts.hands.update(dt);
    for (const n of this.parts.needles) {
      const isSpeed = n.name === 'arrowSpeed';
      const v = isSpeed ? clamp(this.speedKmh / 240, 0, 1) : this.rpm;
      const dir = (this.parts.gauges && this.parts.gauges.needleDir) || -1;
      n.rotation.z = dir * (v * Math.PI * 1.45) + Math.PI * 0.72;
    }
  }

  /** build wheel pivots once the model is in the scene */
  buildWheelPivots() {
    const out = [];
    for (const w of this.parts.wheels) {
      const center = w.center.clone();
      // convert world centre to car-root local space
      this.root.updateMatrixWorld(true);
      this.root.worldToLocal(center);
      const steer = new THREE.Object3D();
      steer.position.copy(center);
      this.root.add(steer);
      const spin = new THREE.Object3D();
      steer.add(spin);
      this.root.updateMatrixWorld(true);
      spin.attach(w.node);
      const front = center.z > 0;
      out.push({ steer: front ? steer : null, spin, node: w.node, front, center });
    }
    this.parts.wheels = out;
  }

  /** hide the exterior shell while the camera sits inside the cabin */
  setCabinHidden(hidden) {
    if (this._cabinHidden === hidden) return;
    this._cabinHidden = hidden;
    const re = /^(dashboard|dash_|vent_|screen|binnacle|radio|cabin_|seat_|bench|headrest|bolster|door_|armrest|glovebox|SteeringWheel|col$|gear|handbrake|wheel_|spoke_|dial_|arrow|tick_)/i;
    this.root.traverse((o) => {
      if (o.isMesh && re.test(o.name || '')) o.visible = !hidden;
    });
    const h = this.parts.hands;
    if (h) {
      const arr = Array.isArray(h) ? h : (h.children ? h.children.concat(h) : [h]);
      for (const g of arr) if (g && g.visible !== undefined) g.visible = !hidden;
    }
  }

  setBodyHidden(hidden) {
    if (this._bodyHidden === hidden) return;
    this._bodyHidden = hidden;
    if (this._bodyNodes === undefined) {
      this._bodyNodes = [];
      this.root.traverse((o) => {
        if (o.isMesh && /^(Body|cabin_liner|roof|door_|bonnet|boot_|mirror_)/i.test(o.name || '')) this._bodyNodes.push(o);
      });
    }
    for (const o of this._bodyNodes) o.visible = !hidden;
  }

  updateCamera(camera, dt, lookAtCar = true) {
    const fwd = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    let desired, look;
    if (this.camMode === 2) {
      // driver: head at 1.15 m, 25 cm behind the wheel, 5 deg down; slides onto the wheel when stopped
      const still = Math.abs(this.speed) < 0.6;
      // eyes 1.15 m up, 25 cm behind the wheel; slide onto the wheel when stopped
      const localOff = new THREE.Vector3(-0.10, still ? 1.26 : 1.30, still ? -0.62 : -0.70);
      desired = localOff.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw).add(this.pos);
      look = fwd.clone().multiplyScalar(20).add(desired).add(new THREE.Vector3(0, -20 * 0.0875, 0));
      this.setBodyHidden(true);
      this.setCabinHidden(true);
      this.root.visible = false;
      // snap: a lerped camera trails the moving car and ends up outside the cabin
      camera.position.copy(desired);
      const targetQuat = new THREE.Quaternion();
      const m = new THREE.Matrix4().lookAt(camera.position, look, new THREE.Vector3(0, 1, 0));
      targetQuat.setFromRotationMatrix(m);
      camera.quaternion.slerp(targetQuat, 1 - Math.pow(0.00001, dt));
      camera.fov = lerp(camera.fov, 68, 0.1);
      camera.updateProjectionMatrix();
      return;
    }
    this.root.visible = true;
    this.setBodyHidden(false);
    this.setCabinHidden(false);
    const dist = this.camMode === 1 ? 15 : 7.4;
    const height = this.camMode === 1 ? 5.4 : 2.55;
    desired = this.pos.clone()
      .addScaledVector(fwd, -dist)
      .add(new THREE.Vector3(0, height, 0));
    look = this.pos.clone().addScaledVector(fwd, 6).add(new THREE.Vector3(0, 1.1, 0));
    // pull the chase camera in when a building sits between it and the car
    if (this._colliders) {
      if (!this._camTmp) this._camTmp = [];
      const tmp = this._camTmp;
      let tHit = 1;
      for (let s = 1; s >= 0.3; s -= 0.07) {
        const px = this.pos.x + (desired.x - this.pos.x) * s;
        const pz = this.pos.z + (desired.z - this.pos.z) * s;
        const hits = this._colliders.query(px, pz, 1.4, tmp);
        let blocked = false;
        for (const b of hits) {
          if (b.curb) continue;   // kerbs do not hide the car, only buildings do
          if (px > b.x0 - 0.5 && px < b.x1 + 0.5 && pz > b.z0 - 0.5 && pz < b.z1 + 0.5) { blocked = true; break; }
        }
        if (!blocked) { tHit = s; break; }
        tHit = 0.45;
      }
      if (tHit < 1) {
        desired = this.pos.clone().lerp(desired, tHit);
        desired.y = Math.max(desired.y, this.pos.y + 1.9 + (1 - tHit) * 1.2);
      }
    }
    const k = 1 - Math.pow(0.0008, dt);
    camera.position.lerp(desired, k);
    this._camLook.lerp(look, 1 - Math.pow(0.0006, dt));
    camera.lookAt(this._camLook);
    camera.fov = lerp(camera.fov, 62, 0.1);
    camera.updateProjectionMatrix();
  }
}
