const cachePrefix = 'beijing-private-guide-'
const cacheName = cachePrefix + '__CACHE_VERSION__'
const precacheFiles = __PRECACHE_URLS__
const scope = self.registration.scope

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    await cache.addAll(precacheFiles.map(file => new Request(new URL(file, scope), { cache: 'reload' })))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName).map(name => caches.delete(name)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    if (request.mode === 'navigate') {
      try {
        return await fetch(request)
      } catch {
        return await cache.match(new URL('index.html', scope)) || Response.error()
      }
    }
    return await cache.match(request, { ignoreVary: true }) || fetch(request)
  })())
})
