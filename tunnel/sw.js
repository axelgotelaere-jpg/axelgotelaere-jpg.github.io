// Tunnel : réception des notifications de réveil. Pas de cache : le site reste toujours à jour.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Tunnel', {
    body: d.body || 'Ton combat arrive.',
    tag: d.tag || 'tunnel',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    requireInteraction: true,
    renotify: true,
    vibrate: [400, 150, 400, 150, 400],
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((ws) => {
    const w = ws.find((c) => c.url.includes('/tunnel/'));
    return w ? w.focus() : self.clients.openWindow('./');
  }));
});
