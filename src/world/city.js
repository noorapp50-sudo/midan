import * as THREE from 'three';
import { buildRoads, LAYOUT } from './roads.js';
import { buildBuildings } from './buildings.js';
import { buildProps } from './props.js';
import { buildServices } from './services.js';
import { buildCheckpoint } from './checkpoint.js';
import { buildBeach } from './beach.js';

const SEA_VERT = `
uniform float time;
varying vec3 vWorld;
varying vec2 vUv;
void main(){
  vUv = uv;
  vec3 p = position;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  float w = sin(wp.x*0.055 + time*0.9)*0.16 + sin(wp.z*0.08 - time*1.3)*0.12 + sin((wp.x+wp.z)*0.021 + time*0.5)*0.22;
  wp.y += w;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const SEA_FRAG = `
uniform float time;
uniform vec3 sunDir;
uniform vec3 deep;
uniform vec3 shallow;
uniform vec3 sunColor;
varying vec3 vWorld;
varying vec2 vUv;
float wave(vec2 p, float t){
  return sin(p.x*0.055 + t*0.9)*0.16 + sin(p.y*0.08 - t*1.3)*0.12 + sin((p.x+p.y)*0.021 + t*0.5)*0.22;
}
void main(){
  vec2 p = vWorld.xz;
  float e = 0.6;
  float h  = wave(p, time);
  float hx = wave(p + vec2(e,0.0), time);
  float hz = wave(p + vec2(0.0,e), time);
  vec3 n = normalize(vec3(-(hx-h)/e, 1.0, -(hz-h)/e));
  vec3 V = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  vec3 col = mix(deep, shallow, clamp(0.35 + fres*0.9, 0.0, 1.0));
  vec3 R = reflect(-V, n);
  float spec = pow(max(dot(R, normalize(sunDir)), 0.0), 120.0);
  col += sunColor * spec * 1.6;
  float dist = length(vWorld.xz - cameraPosition.xz);
  col = mix(col, vec3(0.72,0.80,0.84), clamp((dist-500.0)/1400.0, 0.0, 0.72));
  gl_FragColor = vec4(col, 1.0);
}`;

function buildSea(scene, engine) {
  const geo = new THREE.PlaneGeometry(6000, 4000, 90, 60);
  geo.rotateX(-Math.PI / 2);
  // the sea must never reach under the streets: clip its near edge behind the beach
  const SEA_DEPTH = 4000;
  const SEA_NEAR = LAYOUT.cornicheZ - LAYOUT.cornicheW / 2 - 78;
  const mat = new THREE.ShaderMaterial({
    vertexShader: SEA_VERT,
    fragmentShader: SEA_FRAG,
    uniforms: {
      time: { value: 0 },
      sunDir: { value: engine.sunDir.clone() },
      deep: { value: new THREE.Color(0x14425c) },
      shallow: { value: new THREE.Color(0x2f7f96) },
      sunColor: { value: new THREE.Color(0xfff3d6) },
    },
  });
  const sea = new THREE.Mesh(geo, mat);
  sea.position.set(0, -0.18, SEA_NEAR - SEA_DEPTH / 2);
  scene.add(sea);
  return mat;
}

export function buildCity(scene, engine, wallTexes = []) {
  // base ground under the whole city: any gap in the road/block meshes shows this,
  // never the sea plane that sits 18 cm below and used to poke through as "water on the road"
  {
    const baseGeo = new THREE.PlaneGeometry(820, 620);
    baseGeo.rotateX(-Math.PI / 2);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x3b3a36, roughness: 1 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.set(0, -0.07, -100);
    base.receiveShadow = true;
    scene.add(base);
  }
  const roads = buildRoads(scene);

  // بنحجز كام بلوك للخدمات الأساسية قبل ما المباني تتبني
  {
    const TYPES = ['mosque', 'hospital', 'school', 'police', 'church', 'fuel'];
    const sp = { x: 5.6, z: -160 };
    const cands = roads.blocks
      .filter((b) => (b.x1 - b.x0) > 42 && (b.z1 - b.z0) > 36)
      .sort((a, b) => Math.hypot((a.x0 + a.x1) / 2 - sp.x, (a.z0 + a.z1) / 2 - sp.z)
        - Math.hypot((b.x0 + b.x1) / 2 - sp.x, (b.z0 + b.z1) / 2 - sp.z));
    const chosen = [];
    for (const b of cands) {
      const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
      if (chosen.some((c) => Math.hypot(c.x - cx, c.z - cz) < 105)) continue;
      chosen.push({ b, x: cx, z: cz });
      if (chosen.length === TYPES.length) break;
    }
    chosen.forEach((c, i) => { c.b.service = TYPES[i]; });
  }

  const buildings = buildBuildings(scene, roads.blocks, wallTexes);
  buildProps(scene, roads.blocks, roads.intersections);
  const services = buildServices(scene, roads.blocks);
  const checkpoint = buildCheckpoint(scene, LAYOUT.aveX[3] + 3.0, -128);

  // beach
  const L = LAYOUT;
  const beachW = 50;
  const beachGeo = new THREE.PlaneGeometry(2400, beachW, 1, 1);
  beachGeo.rotateX(-Math.PI / 2);
  const beachMat = new THREE.MeshStandardMaterial({ color: 0xd7c49b, roughness: 1 });
  const beach = new THREE.Mesh(beachGeo, beachMat);
  beach.position.set(0, 0.02, L.cornicheZ - L.cornicheW / 2 - beachW / 2 - 8);
  beach.receiveShadow = true;
  scene.add(beach);

  // promenade slab along the corniche sea side
  const promGeo = new THREE.PlaneGeometry(2400, 12);
  promGeo.rotateX(-Math.PI / 2);
  const promMat = new THREE.MeshStandardMaterial({ color: 0xb9b2a4, roughness: 0.95 });
  const prom = new THREE.Mesh(promGeo, promMat);
  prom.position.set(0, L.curbH, L.cornicheZ - L.cornicheW / 2 - 6);
  prom.receiveShadow = true;
  scene.add(prom);

  buildBeach(scene);
  const seaMat = buildSea(scene, engine);
  engine.onUpdate((dt) => { seaMat.uniforms.time.value += dt; });

  const colliders = buildings.colliders.slice();
  for (const b of roads.blocks) colliders.push({ x0: b.x0, x1: b.x1, z0: b.z0, z1: b.z1, curb: true });
  for (const m of roads.medians || []) colliders.push({ x0: m.x0, x1: m.x1, z0: m.z0, z1: m.z1, curb: true });
  for (const c of checkpoint.colliders || []) colliders.push(c);
  return {
    colliders,
    services: services.services,
    checkpoint: { x: checkpoint.x, z: checkpoint.z },
    counts: buildings.counts,
    spawn: { x: 5.6, z: -160, yaw: Math.PI },
    seaMat,
  };
}
