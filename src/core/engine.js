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
varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(horizon, top, pow(clamp(h, 0.0, 1.0), 0.55));
  col = mix(col, bottom, pow(clamp(-h, 0.0, 1.0), 0.5));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  col += sunColor * pow(s, 900.0) * 1.4;
  col += sunColor * pow(s, 8.0) * 0.16;
  // slight haze band near horizon
  col += vec3(0.06,0.05,0.04) * exp(-abs(h) * 26.0);
  gl_FragColor = vec4(col, 1.0);
}`;

export class Engine {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xbfd2dd, 220, 1050);

    this.camera = new THREE.PerspectiveCamera(62, 1, 0.15, 3000);
    this.camera.position.set(0, 6, -14);

    this.clock = new THREE.Clock();
    this.updaters = [];
    this._acc = 0;

    this.sunDir = new THREE.Vector3(-0.42, 0.72, 0.55).normalize();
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
        top: { value: new THREE.Color(0x2f6f9e) },
        horizon: { value: new THREE.Color(0xd9e6ec) },
        bottom: { value: new THREE.Color(0x8c9a94) },
        sunDir: { value: this.sunDir.clone() },
        sunColor: { value: new THREE.Color(0xfff0cf) },
      },
    });
    this.sky = new THREE.Mesh(geo, this.skyMat);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -1000;
    this.scene.add(this.sky);
  }

  _setupLights() {
    const hemi = new THREE.HemisphereLight(0xd6e9f7, 0x8b8072, 1.75);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff2d8, 2.15);
    sun.position.copy(this.sunDir).multiplyScalar(120);
    sun.castShadow = true;
    const s = 42;
    sun.shadow.camera.left = -s;
    sun.shadow.camera.right = s;
    sun.shadow.camera.top = s;
    sun.shadow.camera.bottom = -s;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 260;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.05;
    this.sun = sun;
    this.scene.add(sun);
    this.scene.add(sun.target);

    // bounce light from sand/ground
    const bounce = new THREE.DirectionalLight(0xffd9a8, 0.35);
    bounce.position.set(0.5, -0.4, -0.6);
    this.scene.add(bounce);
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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w * h > 2200000 ? 1.5 : 2));
  }

  onUpdate(fn) { this.updaters.push(fn); }

  start() {
    const loop = () => {
      requestAnimationFrame(loop);
      const dt = Math.min(this.clock.getDelta(), 0.05);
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
