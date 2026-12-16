import * as THREE from 'three';
import { buildCarModel, CAR_DIM } from './vehicles/carmodel.js';

// معاينة الموديل: تلات مشاهد أرثوجرافيك (جنب / قدام / ٣٤) على خلفية سادة
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(1620, 640, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setScissorTest(true);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xd9dce0);

const hemi = new THREE.HemisphereLight(0xffffff, 0x9aa0a6, 1.15);
scene.add(hemi);
const key = new THREE.DirectionalLight(0xffffff, 2.1);
key.position.set(6, 9, 7);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
const sc = key.shadow.camera;
sc.left = -5; sc.right = 5; sc.top = 5; sc.bottom = -5; sc.near = 0.5; sc.far = 40;
scene.add(key);
const fill = new THREE.DirectionalLight(0xdfe6ee, 0.75);
fill.position.set(-7, 4, -6);
scene.add(fill);

const car = buildCarModel();
scene.add(car);

// أرضية رمادية فاتحة بظل خفيف عشان العربية متبقاش طايرة
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 40),
  new THREE.ShadowMaterial({ color: 0x2a2d33, opacity: 0.18 }),
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const W = 1620, H = 640;
const panel = W / 3;

const views = [
  { name: 'جنب', pos: [9, 0.75, 0], up: [0, 1, 0], half: 1.85, look: [0, 0.75, 0] },
  { name: 'قدام', pos: [0, 0.80, 9], up: [0, 1, 0], half: 1.45, look: [0, 0.80, 0] },
  { name: '٣/٤ قدام', pos: [5.4, 2.2, 6.4], up: [0, 1, 0], half: 2.0, look: [0, 0.70, 0.5] },
];

const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);

for (let i = 0; i < views.length; i++) {
  const v = views[i];
  const x = i * panel;
  renderer.setViewport(x, 0, panel, H);
  renderer.setScissor(x, 0, panel, H);
  const aspect = panel / H;
  cam.left = -v.half * aspect;
  cam.right = v.half * aspect;
  cam.top = v.half;
  cam.bottom = -v.half;
  cam.position.set(v.pos[0], v.pos[1], v.pos[2]);
  cam.up.set(v.up[0], v.up[1], v.up[2]);
  cam.lookAt(v.look[0], v.look[1], v.look[2]);
  cam.updateProjectionMatrix();
  renderer.render(scene, cam);
}

document.body.setAttribute('data-ready', '1');
document.body.setAttribute('data-dim', JSON.stringify(CAR_DIM));

window.__preview = {
  render: () => {
    for (let i = 0; i < views.length; i++) {
      const v = views[i];
      const x = i * panel;
      renderer.setViewport(x, 0, panel, H);
      renderer.setScissor(x, 0, panel, H);
      const aspect = panel / H;
      cam.left = -v.half * aspect;
      cam.right = v.half * aspect;
      cam.top = v.half;
      cam.bottom = -v.half;
      cam.position.set(v.pos[0], v.pos[1], v.pos[2]);
      cam.lookAt(v.look[0], v.look[1], v.look[2]);
      cam.updateProjectionMatrix();
      renderer.render(scene, cam);
    }
  },
  dataURL: () => {
    window.__preview.render();
    return canvas.toDataURL('image/jpeg', 0.85);
  },
};
