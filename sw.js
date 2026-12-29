const prefix='rebook-'+self.registration.scope+'-', name=prefix+'10';
const index=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(name);
 await c.addAll(['./index.html','./manifest.webmanifest','./vazir.ttf','./180.png','./192.png','./512.png']);
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const c=await caches.open(name);
 return await c.match(e.request.mode==='navigate'?index:e.request)||fetch(e.request)
 })())
});
