// دمج ميشات المدينة الثابتة حسب الخامة: بيقلل نداءات الرسم من مئات لعشرات.
// بيمشي على جروب ويجمع كل ميش ثابت (مش InstancedMesh ومش متحرك) في ميش واحد لكل خامة.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const SKIP = /^(traffic|car|player|ped|signal|sky|sun|rain|sea|beacon)/i;

function isStatic(o) {
  if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh) return false;
  if (o.userData && o.userData.dynamic) return false;
  let p = o;
  for (let i = 0; i < 6 && p; i++, p = p.parent) {
    if (p.userData && p.userData.dynamic) return false;
    if (p.name && SKIP.test(p.name)) return false;
  }
  return true;
}

export function mergeStaticMeshes(root, opts = {}) {
  const maxPerGroup = opts.maxPerGroup || 0;
  const groups = new Map();
  const victims = [];
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    if (!isStatic(o)) return;
    const mat = o.material;
    if (!mat || Array.isArray(mat)) return;
    if (mat.transparent || mat.side !== THREE.FrontSide) return;
    const key = mat.uuid;
    let g = groups.get(key);
    if (!g) { g = { mat, geos: [], cast: false, receive: false }; groups.set(key, g); }
    let geo = o.geometry.clone();
    geo.applyMatrix4(o.matrixWorld);
    // بنشيل أي خصائص مش مشتركة عشان الدمج ينجح
    for (const name of Object.keys(geo.attributes)) {
      if (!['position', 'normal', 'uv'].includes(name)) geo.deleteAttribute(name);
    }
    if (!geo.attributes.normal) geo.computeVertexNormals();
    if (!geo.attributes.uv) {
      const n = geo.attributes.position.count;
      geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    }
    if (geo.index) { const ng = geo.toNonIndexed(); geo.dispose(); geo = ng; }
    g.geos.push(geo);
    g.cast = g.cast || o.castShadow;
    g.receive = g.receive || o.receiveShadow;
    victims.push(o);
  });

  let made = 0, merged = 0;
  // الخامات اللي اندمجت فعلاً بس هي اللي بنشيل ميشاتها؛ أي خامة ليها ميش واحد بتفضل مكانها
  const mergedKeys = new Set();
  const parent = root.parent || root;
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  for (const [, g] of groups) {
    if (g.geos.length < 2) { g.geos.forEach((x) => x.dispose()); continue; }
    let geo;
    try { geo = mergeGeometries(g.geos, false); } catch (e) { geo = null; }
    g.geos.forEach((x) => x.dispose());
    if (!geo) continue;
    geo.applyMatrix4(inv);
    const m = new THREE.Mesh(geo, g.mat);
    m.castShadow = g.cast;
    m.receiveShadow = g.receive;
    m.name = 'merged-' + (g.mat.name || 'part');
    m.matrixAutoUpdate = false;
    m.updateMatrix();
    root.add(m);
    mergedKeys.add(g.mat.uuid);
    made++; merged += 1;
    if (maxPerGroup && made >= maxPerGroup) break;
  }
  let removed = 0;
  for (const o of victims) {
    if (!o.material || !mergedKeys.has(o.material.uuid)) continue;
    if (o.parent) { o.parent.remove(o); removed++; }
  }
  root.userData.mergedMeshes = made;
  return { groups: groups.size, meshes: made, removed };
}
