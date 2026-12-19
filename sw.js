// Replaces the old Shot Timer service worker at this address (the app moved to splyt-shot-timer.pages.dev).
// It deletes the old offline copy, removes itself and reloads open windows so they show the "moved" page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
