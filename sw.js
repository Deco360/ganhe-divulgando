// Home-screen app uses the current website. Do not store lessons or other pages.
self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.delete('aprendafacil-v1').then(() => self.clients.claim()));
});
