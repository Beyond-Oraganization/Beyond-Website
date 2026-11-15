// The app moved to https://beyond-oraganization.github.io/Beyond-Hedge-Fund/app/. A device that installed this old copy fetches
// this file as its service worker's update: it takes over at once, deletes the old copy's caches, unregisters itself, and sends
// every open window to the new address.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key)
    await self.registration.unregister()
    for (const client of await self.clients.matchAll({ type: 'window' }))
      client.navigate('https://beyond-oraganization.github.io/Beyond-Hedge-Fund/app/').catch(() => {})
  })())
})
