// Ancienne adresse : ce service s'efface tout seul, Tunnel est désormais sur https://tunnelapp.fr
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.registration.unregister()));
