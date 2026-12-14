const PREFIX='hyper-drive-',CACHE=PREFIX+'pwa37-v2';
const url=p=>new URL(p,self.registration.scope).href;
const CORE=['index.html','pixel-sdk.js?v=hyper37','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE.map(p=>new Request(url(p),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);if(r.mode==='navigate'){try{const a=await fetch(r);if(a.ok&&a.type==='basic'&&(u.pathname===new URL(self.registration.scope).pathname||u.pathname===new URL(url('index.html')).pathname)){try{await c.put(url('index.html'),a.clone())}catch{}}return a}catch(err){const h=await c.match(url('index.html'));if(h)return h;throw err}}
 const cached=await c.match(r);if(cached)return cached;const a=await fetch(r);if(a.ok&&a.type==='basic'&&!r.headers.has('range')){try{await c.put(r,a.clone())}catch{}}return a})());
});
