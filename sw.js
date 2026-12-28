/* guarda o app para abrir mesmo sem internet (as notas ficam no Firebase, com cópia no aparelho) */
const C='mural-v7';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin&&!/gstatic\.com|fonts\.googleapis\.com/.test(u.host))return;
  e.respondWith(fetch(u.origin===location.origin?new Request(r,{cache:'no-cache'}):r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r)))});
