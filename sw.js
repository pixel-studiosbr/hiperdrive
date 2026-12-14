// Atualizacao da abertura e proxima corrida
const PREFIX='hyper-drive-',CACHE=PREFIX+'pwa37-opt-v4-next-race';
const url=p=>new URL(p,self.registration.scope).href;
const CORE=['index.html','pixel-sdk.js?v=hyper37','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png','assets/brand.png','assets/portraits.webp'];
const pending=new Map();
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE.map(p=>new Request(url(p),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
async function partial(r,cached){const b=await cached.arrayBuffer(),n=b.byteLength,h=r.headers.get('range'),m=/^bytes=(\d*)-(\d*)$/i.exec(h||'');
 if(!m||(!m[1]&&!m[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 let a=m[1]?Number(m[1]):Math.max(0,n-Number(m[2])),z=m[1]&&m[2]?Math.min(n-1,Number(m[2])):n-1;
 if(!Number.isSafeInteger(a)||!Number.isSafeInteger(z)||a>=n||a>z)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':cached.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${a}-${z}/${n}`,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}});}
function cacheTrack(c,u){if(!pending.has(u)){const job=(async()=>{try{if(await c.match(u))return;const a=await fetch(u);if(a.ok&&a.status===200)await c.put(u,a)}catch{}finally{pending.delete(u)}})();pending.set(u,job)}return pending.get(u)}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);if(r.mode==='navigate'){try{const a=await fetch(r,{cache:'no-cache'});if(a.ok&&a.type==='basic'&&(u.pathname===new URL(self.registration.scope).pathname||u.pathname===new URL(url('index.html')).pathname)){try{await c.put(url('index.html'),a.clone())}catch{}}return a}catch(err){const h=await c.match(url('index.html'));if(h)return h;throw err}}
 const isMusic=u.pathname.startsWith(new URL(url('music/')).pathname);const range=r.headers.has('range');const cached=await c.match(r.url);if(cached)return range&&isMusic?partial(r,cached):cached;
 const a=await fetch(r);if(a.ok&&a.type==='basic'){if(a.status===200&&!range){e.waitUntil(c.put(r.url,a.clone()).catch(()=>{}))}else if(isMusic&&a.status===206){e.waitUntil(cacheTrack(c,r.url))}else if(isMusic&&a.status===200){e.waitUntil(c.put(r.url,a.clone()).catch(()=>{}))}}return a})());
});
