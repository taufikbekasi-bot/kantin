const CACHE="hasil-penjualan-v1";
const BERKAS=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BERKAS)))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
// ambil versi terbaru bila ada internet, pakai simpanan bila offline
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const salinan=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,salinan)))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
