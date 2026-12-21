/* Travel Journal service worker — App 外殼存在手機裡；資料走 Apps Script，不經過這裡 */
const CACHE = 'tj-9987f87f';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(path => new Request(path, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'tj-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;                        // 寫入試算表的 POST 直接放行
  const url = new URL(e.request.url);
  if (url.origin === location.origin && e.request.mode === 'navigate' &&
      ['index.html', '', 'latest.html'].some(path => url.pathname === new URL(path, self.registration.scope).pathname)) {
    // 重新開啟時向網站確認版本，網路太慢或離線則使用已完整安裝的首頁。
    e.respondWith((async () => {
      const live = fetch(e.request, { cache: 'no-cache' }).catch(() => null);
      const deadline = new Promise(resolve => setTimeout(() => resolve(null), 1600));
      const page = await Promise.race([live, deadline]);
      if (page && page.ok) return page;
      const saved = await caches.open(CACHE).then(c => c.match('./index.html')).catch(() => null);
      return saved || await live || Response.error();
    })());
    return;
  }
  if (url.origin === location.origin) {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {   // 字型：存起來離線也能用
    e.respondWith(caches.open('tj-fonts').then(async c => {
      const hit = await c.match(e.request); if (hit) return hit;
      try { const res = await fetch(e.request); if (res.ok || res.type === 'opaque') c.put(e.request, res.clone()); return res; }
      catch (err) { return new Response('', { status: 504 }); }
    }));
  }
});
