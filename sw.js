const CACHE='sot-billing-v3';
const FILES=['./','index.html','manifest.webmanifest','logos.js',
 'lib/html2canvas.min.js','lib/jspdf.umd.min.js','lib/jspdf.plugin.autotable.min.js','lib/xlsx.full.min.js','lib/qrcode.js',
 'fonts/jost-latin-400-normal.woff2','fonts/jost-latin-500-normal.woff2','fonts/jost-latin-600-normal.woff2','fonts/marcellus-latin-400-normal.woff2',
 'icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/sot.ico'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
