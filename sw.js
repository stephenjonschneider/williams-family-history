// The Williams Project: works offline, checks for updates when online.
const C='wfh-v701';
const FILES=['./','./index.html','./basemap.json','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  if(/goatcounter\.com|gc\.zgo\.at/.test(e.request.url)) return;   // never cache the visit counter
  if(/nationalmap\.gov|(maps|img)\.nj\.gov|historical1\.arcgis\.com/.test(e.request.url)) return;   // aerial pictures and old maps come straight from the source and are never stored
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone(); caches.open(C).then(c=>c.put(e.request,cp)); return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
