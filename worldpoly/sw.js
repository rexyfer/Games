// WORLDPOLY: ambil versi terbaru saat ada internet, pakai simpanan saat luring
const NAMA='worldpoly-6',ISI=['./','index.html','manifest.json','ikon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAMA).then(c=>c.addAll(ISI)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('worldpoly-')&&n!==NAMA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(NAMA).then(async c=>{const lama=await c.match(r,{ignoreSearch:true}),baru=fetch(r.url,{cache:'no-cache'}).then(j=>{if(j.ok)c.put(r.url.split('?')[0],j.clone());return j});
  if(!lama)return baru;return Promise.race([baru.catch(()=>lama),new Promise(s=>setTimeout(()=>s(lama),3500))])}))});
