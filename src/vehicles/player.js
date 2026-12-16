import * as THREE from 'three';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// لاعب على رجليه: موديل low-poly بنفس ستايل المدينة، بمشية وعدو
export function createPlayer(scene) {
  const root = new THREE.Group();
  root.name = 'player';
  root.visible = false;

  const M = (c, r = 0.9) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0 });
  const skinM = M(0xc98d5c, 0.82);
  const shirtM = M(0x2f6f8f, 0.9);
  const pantsM = M(0x25313b, 0.94);
  const shoeM = M(0x191a1e, 0.8);
  const hairM = M(0x1d1815, 0.95);
  const eyeM = M(0x15100e, 0.6);

  const add = (parent, geo, mat, x, y, z) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  };

  const hips = new THREE.Group();
  hips.position.y = 0.92;
  root.add(hips);

  add(hips, new THREE.BoxGeometry(0.33, 0.19, 0.23), pantsM, 0, 0, 0);
  add(hips, new THREE.BoxGeometry(0.40, 0.50, 0.25), shirtM, 0, 0.34, 0);
  add(hips, new THREE.BoxGeometry(0.42, 0.06, 0.27), shirtM, 0, 0.58, 0);

  // رقبة وراس
  const head = new THREE.Group();
  head.position.set(0, 0.63, 0);
  hips.add(head);
  add(head, new THREE.CylinderGeometry(0.055, 0.06, 0.09, 8), skinM, 0, 0.02, 0);
  add(head, new THREE.BoxGeometry(0.20, 0.23, 0.21), skinM, 0, 0.16, 0);
  add(head, new THREE.BoxGeometry(0.215, 0.08, 0.225), hairM, 0, 0.27, -0.005);
  add(head, new THREE.BoxGeometry(0.215, 0.10, 0.05), hairM, 0, 0.19, -0.10);
  add(head, new THREE.BoxGeometry(0.035, 0.028, 0.02), eyeM, -0.05, 0.19, 0.106);
  add(head, new THREE.BoxGeometry(0.035, 0.028, 0.02), eyeM, 0.05, 0.19, 0.106);

  const limb = (sx, py, parts) => {
    const g = new THREE.Group();
    g.position.set(sx, py, 0);
    hips.add(g);
    for (const p of parts) add(g, p[0], p[1], p[2], p[3], p[4]);
    return g;
  };

  // دراعات
  const armL = limb(0.245, 0.55, [
    [new THREE.BoxGeometry(0.12, 0.34, 0.13), shirtM, 0, -0.17, 0],
    [new THREE.BoxGeometry(0.105, 0.30, 0.115), skinM, 0, -0.49, 0],
    [new THREE.BoxGeometry(0.10, 0.09, 0.12), skinM, 0, -0.68, 0.005],
  ]);
  const armR = limb(-0.245, 0.55, [
    [new THREE.BoxGeometry(0.12, 0.34, 0.13), shirtM, 0, -0.17, 0],
    [new THREE.BoxGeometry(0.105, 0.30, 0.115), skinM, 0, -0.49, 0],
    [new THREE.BoxGeometry(0.10, 0.09, 0.12), skinM, 0, -0.68, 0.005],
  ]);

  // رجلين
  const legL = limb(0.105, -0.05, [
    [new THREE.BoxGeometry(0.16, 0.42, 0.17), pantsM, 0, -0.21, 0],
    [new THREE.BoxGeometry(0.14, 0.38, 0.15), pantsM, 0, -0.61, 0],
    [new THREE.BoxGeometry(0.155, 0.10, 0.27), shoeM, 0, -0.845, 0.045],
  ]);
  const legR = limb(-0.105, -0.05, [
    [new THREE.BoxGeometry(0.16, 0.42, 0.17), pantsM, 0, -0.21, 0],
    [new THREE.BoxGeometry(0.14, 0.38, 0.15), pantsM, 0, -0.61, 0],
    [new THREE.BoxGeometry(0.155, 0.10, 0.27), shoeM, 0, -0.845, 0.045],
  ]);

  scene.add(root);

  const self = {
    root,
    pos: new THREE.Vector3(0, 0, 0),
    yaw: 0,
    speed: 0,
    walkPhase: 0,
    active: false,
    _grid: null,
    _hits: [],
    _camWant: new THREE.Vector3(),
    _look: new THREE.Vector3(),
    place(x, z, yaw) {
      this.pos.set(x, 0, z);
      this.yaw = yaw;
      this.speed = 0;
      this.walkPhase = 0;
      root.position.copy(this.pos);
      root.rotation.y = yaw;
    },
    setActive(on) {
      this.active = !!on;
      root.visible = this.active;
      if (!this.active) this.speed = 0;
    },
    setColliders(grid) { this._grid = grid; },
    update(dt, input) {
      const run = !!input.handbrake;
      const maxF = run ? 6.0 : 3.3;
      const target = input.throttle ? maxF : (input.brake ? -maxF * 0.42 : 0);
      this.speed += (target - this.speed) * Math.min(1, dt * 7.5);
      if (Math.abs(this.speed) < 0.02) this.speed = 0;
      const turnRate = 2.35 * (0.45 + 0.55 * Math.min(1, Math.abs(this.speed) / maxF));
      this.yaw += input.steer * turnRate * dt * (this.speed < -0.15 ? -1 : 1);

      const f = Math.sin(this.yaw), g = Math.cos(this.yaw);
      this.pos.x += f * this.speed * dt;
      this.pos.z += g * this.speed * dt;

      if (this._grid) {
        const hits = this._grid.query(this.pos.x, this.pos.z, 1.0, this._hits);
        const r = 0.42;
        for (const b of hits) {
          const cx = clamp(this.pos.x, b.x0, b.x1);
          const cz = clamp(this.pos.z, b.z0, b.z1);
          const dx = this.pos.x - cx, dz = this.pos.z - cz;
          const d2 = dx * dx + dz * dz;
          if (d2 < r * r) {
            const d = Math.sqrt(d2) || 0.001;
            const push = r - d;
            this.pos.x += (dx / d) * push;
            this.pos.z += (dz / d) * push;
            this.speed *= 0.4;
          }
        }
      }

      root.position.copy(this.pos);
      root.rotation.y = this.yaw;

      // مشية: أرجل ودراعات بتتحرك مع بعض، والجسم بيتهز خفيف
      const sp = Math.abs(this.speed);
      const amt = Math.min(1, sp / 3.0);
      this.walkPhase += dt * (2.2 + sp * 1.15) * (sp > 0.05 ? 1 : 0);
      const s = Math.sin(this.walkPhase) * 0.62 * amt;
      legL.rotation.x = s;
      legR.rotation.x = -s;
      armL.rotation.x = -s * 0.75;
      armR.rotation.x = s * 0.75;
      armL.rotation.z = -0.06;
      armR.rotation.z = 0.06;
      const bob = Math.abs(Math.sin(this.walkPhase)) * 0.035 * amt;
      hips.position.y = 0.92 + bob;
      head.rotation.y = Math.sin(this.walkPhase * 0.5) * 0.05 * amt;
      if (sp < 0.05) {
        legL.rotation.x = legR.rotation.x = 0;
        armL.rotation.x = armR.rotation.x = 0;
        hips.position.y = 0.92;
      }
    },
    updateCamera(cam, dt) {
      const f = Math.sin(this.yaw), g = Math.cos(this.yaw);
      const want = this._camWant.set(this.pos.x - f * 3.9, 2.0, this.pos.z - g * 3.9);
      const k = 1 - Math.pow(0.0015, Math.max(0.001, dt));
      cam.position.lerp(want, k);
      const look = this._look.set(this.pos.x + f * 1.4, 1.25, this.pos.z + g * 1.4);
      cam.lookAt(look);
    },
  };
  return self;
}
