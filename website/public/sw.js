// Cache only this site's successful GET responses. HTML and data refresh online.
const scope = self.registration.scope
const cacheName = 'mtdp:' + scope
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.add(scope)))
  self.skipWaiting()
})

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(scope) || request.headers.has('range')) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    if (request.url.startsWith(scope + 'assets/')) {
      const cached = await cache.match(request)
      if (cached) return cached
    }
    try {
      const refresh = request.mode === 'navigate' || request.url.startsWith(scope + 'data/')
      const response = await fetch(request, refresh ? { cache: 'no-cache' } : undefined)
      if (response.status === 200) await cache.put(request, response.clone())
      return response
    } catch (error) {
      const cached = await cache.match(request.mode === 'navigate' ? scope : request)
      if (cached) return cached
      throw error
    }
  })())
})
