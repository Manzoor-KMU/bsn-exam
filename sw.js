// Network first; keeps a copy of the page for weak internet
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) {
      const copy = res.clone();
      caches.open('bsn-v1').then(c => c.put(r, copy));
    }
    return res;
  }).catch(() => caches.match(r)));
});
