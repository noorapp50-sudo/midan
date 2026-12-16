/* ميدان — service worker: بيخزّن كل حاجة عشان اللعبة تشتغل من غير نت.
   شبكة أولاً (عشان أي تحديث يوصل فوراً)، ولو مفيش نت بيرجّع النسخة المخزّنة. */

const CACHE = 'midan-v2';
const PREFIX = 'midan-';

const CORE = [
  './',
  './index.html',
  './style.css',
  './game.js',
  './manifest.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/fonts/cairo-arabic.woff2',
  './assets/models/car-player.glb',
  './assets/models/char-m1.glb',
  './assets/models/char-m2.glb',
  './assets/models/char-m3.glb',
  './assets/models/char-f1.glb',
  './assets/models/char-f2.glb',
  './assets/models/char-f3.glb',
  './assets/models/traffic-sedan.glb',
  './assets/models/traffic-sedan-lod.glb',
  './assets/models/traffic-hatch.glb',
  './assets/models/traffic-hatch-lod.glb',
  './assets/models/traffic-pickup.glb',
  './assets/models/traffic-pickup-lod.glb',
  './assets/models/traffic-van.glb',
  './assets/models/traffic-van-lod.glb',
  './assets/tex/wall-brick.jpg',
  './assets/tex/wall-concrete.jpg',
  './assets/tex/wall-painted.jpg',
  './assets/tex/wall-plaster.jpg',
  './vendor/three.module.js',
  './vendor/three.core.js',
];

self.addEventListener('install', (e) => {
  // لو أي ملف أساسي ناقص التنزيل لازم يفشل، مش يعدّي بنص الملفات
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(CORE.map((u) => c.add(new Request(u, { cache: 'reload' })))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  // نمسح كاشات ميدان القديمة بس — الدومين مشترك مع تطبيقات تانية وممنوع نلمس كاشاتها
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k !== CACHE && k.indexOf(PREFIX) === 0)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res && res.ok) {
        const c = await caches.open(CACHE);
        c.put(req, res.clone());
      }
      return res;
    } catch (err) {
      const c = await caches.open(CACHE);
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const shell = await c.match('./index.html', { ignoreSearch: true });
        if (shell) return shell;
      }
      throw err;
    }
  })());
});
