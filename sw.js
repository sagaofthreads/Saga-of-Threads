const CACHE='sot-billing-v4';
const FILES=['./','index.html','manifest.webmanifest','logos.js',
 'html2canvas.min.js','jspdf.umd.min.js','jspdf.plugin.autotable.min.js','xlsx.full.min.js','qrcode.js',
 'jost-latin-400-normal.woff2','jost-latin-500-normal.woff2','jost-latin-600-normal.woff2','marcellus-latin-400-normal.woff2',
 'icon-192.png','icon-512.png','maskable-512.png','sot.ico'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
