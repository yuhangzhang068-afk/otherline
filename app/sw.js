/* 戏中人 HR 原型 PWA Service Worker（仅在 http/https 下由 index.html 注册，file:// 双击模式自动跳过）
 * 缓存版本号与预缓存清单由 scripts/hr/export-hr.mjs 在构建时自动注入，确保 JS bundle、插画、PWA 图标与字体样式表全部离线可用。 */
const CACHE = 'otherline-xizhongren-hr-361ce44a79';
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./_expo/static/js/web/index-9909ed19844b463136b97b470bf33b5c.js",
  "./art/badge-v1.jpg",
  "./art/char-gubei.jpg",
  "./art/char-linche.jpg",
  "./art/char-shenyao.jpg",
  "./art/char-zhouye.jpg",
  "./art/cover-fog-harbor.jpg",
  "./art/cover-last-metro.jpg",
  "./art/cover-rainy-store.jpg",
  "./art/cover-silent-stage.jpg",
  "./art/creator-banner.jpg",
  "./art/empty-desk.jpg",
  "./art/icon-app.png",
  "./art/panorama-bg.jpg",
  "./art/splash-hero.jpg",
  "./art/square-hero.jpg",
  "./art/wendi-calm.jpg",
  "./art/wendi-shaken.jpg",
  "./pwa/apple-touch-icon.png",
  "./pwa/favicon-32.png",
  "./pwa/icon-192.png",
  "./pwa/icon-512.png",
  "./pwa/splash-1170x2532.jpg",
  "./pwa/splash-1179x2556.jpg",
  "./pwa/splash-1290x2796.jpg",
  "./pwa/splash-750x1334.jpg",
  "./fonts/noto-serif-sc/index.css",
  "./fonts/noto-sans-sc/index.css",
  "./fonts/ibm-plex-sans/index.css",
  "./fonts/noto-serif-sc/files/noto-serif-sc-110-wght-normal.woff2",
  "./fonts/noto-serif-sc/files/noto-serif-sc-111-wght-normal.woff2",
  "./fonts/noto-serif-sc/files/noto-serif-sc-112-wght-normal.woff2",
  "./fonts/noto-serif-sc/files/noto-serif-sc-113-wght-normal.woff2",
  "./fonts/noto-serif-sc/files/noto-serif-sc-114-wght-normal.woff2",
  "./fonts/noto-serif-sc/files/noto-serif-sc-115-wght-normal.woff2",
  "./fonts/noto-serif-sc/files/noto-serif-sc-116-wght-normal.woff2",
  "./fonts/noto-serif-sc/files/noto-serif-sc-117-wght-normal.woff2",
  "./fonts/noto-serif-sc/files/noto-serif-sc-118-wght-normal.woff2",
  "./fonts/noto-serif-sc/files/noto-serif-sc-119-wght-normal.woff2",
  "./fonts/noto-serif-sc/files/noto-serif-sc-latin-wght-normal.woff2",
  "./fonts/noto-sans-sc/files/noto-sans-sc-110-wght-normal.woff2",
  "./fonts/noto-sans-sc/files/noto-sans-sc-111-wght-normal.woff2",
  "./fonts/noto-sans-sc/files/noto-sans-sc-112-wght-normal.woff2",
  "./fonts/noto-sans-sc/files/noto-sans-sc-113-wght-normal.woff2",
  "./fonts/noto-sans-sc/files/noto-sans-sc-114-wght-normal.woff2",
  "./fonts/noto-sans-sc/files/noto-sans-sc-115-wght-normal.woff2",
  "./fonts/noto-sans-sc/files/noto-sans-sc-116-wght-normal.woff2",
  "./fonts/noto-sans-sc/files/noto-sans-sc-117-wght-normal.woff2",
  "./fonts/noto-sans-sc/files/noto-sans-sc-118-wght-normal.woff2",
  "./fonts/noto-sans-sc/files/noto-sans-sc-119-wght-normal.woff2",
  "./fonts/noto-sans-sc/files/noto-sans-sc-latin-wght-normal.woff2",
  "./fonts/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const results = await Promise.allSettled(CORE.map((u) => cache.add(new Request(u, { cache: 'reload' }))));
      const failed = results.filter((r) => r.status === 'rejected').length;
      if (failed > 0) {
        console.warn('[sw] 预缓存部分失败：' + failed + ' / ' + CORE.length);
      }
      self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(req);
          if (fresh.ok) {
            const cache = await caches.open(CACHE);
            cache.put('./index.html', fresh.clone()).catch(() => {});
          }
          return fresh;
        } catch {
          return (await caches.match('./index.html')) || Response.error();
        }
      })(),
    );
    return;
  }
  event.respondWith(
    (async () => {
      const cached = await caches.match(req);
      if (cached) return cached;
      try {
        const fresh = await fetch(req);
        if (fresh.ok) {
          const cache = await caches.open(CACHE);
          cache.put(req, fresh.clone()).catch(() => {});
        }
        return fresh;
      } catch {
        return Response.error();
      }
    })(),
  );
});
