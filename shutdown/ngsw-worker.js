// Replaces the Angular service worker of the retired web wallet.
//
// Returning users still have the whole wallet cached by the old worker, and it
// would keep opening from that cache. This worker removes those caches, sends
// any open wallet tab to the shutdown page, and then unregisters itself.
// It must stay at /ngsw-worker.js, the URL the old worker was registered with.
// User data in localStorage is intentionally left untouched.

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(retire());
});

async function retire() {
  const names = await caches.keys();
  await Promise.all(names.filter((name) => name.startsWith('ngsw:')).map((name) => caches.delete(name)));

  await self.clients.claim();
  const tabs = await self.clients.matchAll({ type: 'window' });
  const home = self.registration.scope;

  // The host serves every file with a 4 hour cache lifetime, so the browser and
  // the CDN can still hold the old wallet page. Replace the browser's copy of
  // the start page, and reload open tabs on a URL that neither cache has seen.
  await fetch(home, { cache: 'reload' }).catch(() => undefined);
  await self.registration.unregister();
  await Promise.all(tabs.map((tab) => tab.navigate(`${home}?retired=1`).catch(() => undefined)));
}
