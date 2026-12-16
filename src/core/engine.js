import * as THREE from 'three';

const SKY_VERT = `
varying vec3 vDir;
void main(){
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
}`;

const SKY_FRAG = `
uniform vec3 top;
uniform vec3 horizon;
uniform vec3 bottom;
uniform vec3 sunDir;
uniform vec3 sunColor;
uniform float night;
uniform float time;
varying vec3 vDir;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.55;
  for (int i = 0; i < 3; i++) { v += a * noise(p); p *= 2.07; a *= 0.5; }
  return v;
}

void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(horizon, top, pow(clamp(h, 0.0, 1.0), 0.55));
  col = mix(col, bottom, pow(clamp(-h, 0.0, 1.0), 0.5));

  // ---- سحاب خفيف بيتحرك ----
  if (h > 0.01) {
    vec2 uv = d.xz / max(h + 0.14, 0.14) * 0.6;
    uv += vec2(time * 0.0035, time * 0.0012);
    float c = fbm(uv * 1.7);
    float cov = smoothstep(0.58, 0.88, c) * smoothstep(0.01, 0.16, h);
    vec3 cloudCol = mix(vec3(1.02, 1.03, 1.05), vec3(1.05, 0.92, 0.80), clamp(sunColor.r * 0.9, 0.0, 1.0));
    cloudCol *= mix(0.30, 1.0, 1.0 - night * 0.85);
    col = mix(col, cloudCol, cov * (0.48 + 0.42 * (1.0 - night)));
  }

  // ---- نجوم بالليل ----
  if (night > 0.04 && h > 0.02) {
    vec2 sp = d.xz / max(h, 0.18) * 30.0;
    vec2 cell = floor(sp);
    vec2 f = fract(sp) - 0.5;
    float r = length(f);
    float st = hash(cell);
    float dot_ = smoothstep(0.30, 0.02, r) * step(0.982, st);
    col += vec3(1.0, 0.98, 0.92) * dot_ * smoothstep(0.02, 0.20, h) * night * 2.2;
  }

  float s = max(dot(d, normalize(sunDir)), 0.0);
  col += sunColor * pow(s, 900.0) * 1.4;
  col += sunColor * pow(s, 8.0) * 0.16;
  col += vec3(0.06, 0.05, 0.04) * exp(-abs(h) * 26.0);
  gl_FragColor = vec4(col, 1.0);
}`;

export class Engine {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // الظل بيتحدث كل ٤ فريمات بدل كل فريم
    this.renderer.shadowMap.autoUpdate = false;
    this._shadowTick = 0;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xe8c9a6, 200, 980);

    this.camera = new THREE.PerspectiveCamera(62, 1, 0.15, 3000);
    this.camera.position.set(0, 6, -14);

    this.clock = new THREE.Clock();
    this.updaters = [];
    this._acc = 0;

    this.sunDir = new THREE.Vector3(-0.62, 0.34, 0.71).normalize(); // شمس منخفضة: ضوء دافي وظلال طويلة
    this._setupSky();
    this._setupLights();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('orientationchange', () => setTimeout(() => this.resize(), 200));
  }

  _setupSky() {
    const geo = new THREE.SphereGeometry(2200, 32, 20);
    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        top: { value: new THREE.Color(0x2d5f92) },
        horizon: { value: new THREE.Color(0xffd3a4) },
        bottom: { value: new THREE.Color(0xa88a70) },
        sunDir: { value: this.sunDir.clone() },
        sunColor: { value: new THREE.Color(0xffcf94) },
        night: { value: 0 },
        time: { value: 0 },
      },
    });
    this.sky = new THREE.Mesh(geo, this.skyMat);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -1000;
    this.scene.add(this.sky);
  }

  _setupLights() {
    const hemi = new THREE.HemisphereLight(0xffe2c0, 0x7a6a56, 1.6);
    this.hemi = hemi;
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffcf94, 2.6);
    sun.position.copy(this.sunDir).multiplyScalar(120);
    sun.castShadow = true;
    const s = 22;
    sun.shadow.camera.left = -s;
    sun.shadow.camera.right = s;
    sun.shadow.camera.top = s;
    sun.shadow.camera.bottom = -s;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 260;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.05;
    this.sun = sun;
    this.scene.add(sun);
    this.scene.add(sun.target);

    // bounce light from sand/ground
    const bounce = new THREE.DirectionalLight(0xffb878, 0.42);
    bounce.position.set(0.5, -0.4, -0.6);
    this.scene.add(bounce);
  }

  /** دورة الوقت: t من ٠ لـ١. ٠.٥ = غروب، ٠.٨٢ = ليل */
  setTimeOfDay(t) {
    const KEYS = [
      { t: 0.00, elev: 0.22, sun: 0xffb070, sunI: 1.7, hs: 0xffc9a0, hg: 0x5a4a3a, hi: 0.95, top: 0x1f4a7a, hor: 0xffb27a, fog: 0xe0b48a, exp: 1.00, night: 0.45 },
      { t: 0.25, elev: 0.85, sun: 0xfff2da, sunI: 2.3, hs: 0xcfe6f5, hg: 0x8a7a66, hi: 1.75, top: 0x2f6f9e, hor: 0xd9e6ec, fog: 0xcfdde6, exp: 1.02, night: 0.00 },
      { t: 0.50, elev: 0.30, sun: 0xffcf94, sunI: 2.6, hs: 0xffe2c0, hg: 0x7a6a56, hi: 1.60, top: 0x2d5f92, hor: 0xffd3a4, fog: 0xe8c9a6, exp: 1.02, night: 0.05 },
      { t: 0.70, elev: 0.14, sun: 0xc08aa8, sunI: 1.20, hs: 0x6a6a92, hg: 0x424050, hi: 1.45, top: 0x141c33, hor: 0x6a4a5a, fog: 0x3a3448, exp: 1.16, night: 0.60 },
      { t: 0.82, elev: 0.16, sun: 0xffb070, sunI: 0.80, hs: 0x7c6a56, hg: 0x3a3228, hi: 1.55, top: 0x141c2c, hor: 0x2e2a38, fog: 0x241f26, exp: 1.30, night: 1.00 },
      { t: 0.95, elev: 0.14, sun: 0xc09070, sunI: 0.60, hs: 0x6a5a4a, hg: 0x2a241c, hi: 1.05, top: 0x121a28, hor: 0x342c34, fog: 0x26202a, exp: 1.20, night: 0.88 },
    ];
    const tt = ((t % 1) + 1) % 1;
    let a = KEYS[KEYS.length - 1], b = KEYS[0], f = 0;
    for (let i = 0; i < KEYS.length; i++) {
      const k = KEYS[i], nx = KEYS[(i + 1) % KEYS.length];
      const t0 = k.t, t1 = nx.t > k.t ? nx.t : nx.t + 1;
      if (tt >= t0 && tt < t1) { a = k; b = nx; f = (tt - t0) / (t1 - t0); break; }
    }
    const L = (x, y) => x + (y - x) * f;
    const C = (h1, h2) => new THREE.Color(h1).lerp(new THREE.Color(h2), f);
    const elev = L(a.elev, b.elev);
    this.sunDir.set(-0.62, elev, 0.71).normalize();
    this.sun.color.copy(C(a.sun, b.sun));
    this.sun.intensity = L(a.sunI, b.sunI);
    if (this.hemi) {
      this.hemi.color.copy(C(a.hs, b.hs));
      this.hemi.groundColor.copy(C(a.hg, b.hg));
      this.hemi.intensity = L(a.hi, b.hi);
    }
    this.skyMat.uniforms.top.value.copy(C(a.top, b.top));
    this.skyMat.uniforms.horizon.value.copy(C(a.hor, b.hor));
    this.skyMat.uniforms.sunColor.value.copy(this.sun.color);
    this.skyMat.uniforms.sunDir.value.copy(this.sunDir);
    this.scene.fog.color.copy(C(a.fog, b.fog));
    this.renderer.toneMappingExposure = L(a.exp, b.exp);
    this.nightness = L(a.night, b.night);
    if (this.skyMat) this.skyMat.uniforms.night.value = this.nightness;
    return this.nightness;
  }

  /** keep the shadow camera centred on the player */
  followShadows(target) {
    const s = this.sun;
    s.position.copy(target).addScaledVector(this.sunDir, 110);
    s.target.position.copy(target);
    s.target.updateMatrixWorld();
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  }

  onUpdate(fn) { this.updaters.push(fn); }

  start() {
    const loop = () => {
      requestAnimationFrame(loop);
      const dt = Math.min(this.clock.getDelta(), 0.05);
      if (this.skyMat) this.skyMat.uniforms.time.value += dt;
      for (const fn of this.updaters) fn(dt);
      this.renderer.render(this.scene, this.camera);
    };
    loop();
  }

  stats() {
    const info = this.renderer.info;
    return { calls: info.render.calls, tris: info.render.triangles, geoms: info.memory.geometries, tex: info.memory.textures };
  }
}
