/* My Asset Hub TEST v0.10.0 · build 20261221-01 */
const CACHE='my-asset-hub-v0.10.0-20261221-01';
const STATIC=['./','./index.html','./manifest.webmanifest','./config.js','./js/portfolio.js','./js/cashflow.js','./js/app.js','./vendor/xlsx.full.min.js','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const requests=STATIC.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'}));
 await cache.addAll(requests);
})()));
self.addEventListener('message',event=>{
 if(event.data?.type==='SKIP_WAITING')self.skipWaiting();
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('my-asset-hub-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
// Keep each installed shell together, including when the next deploy is already online.
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||url.pathname.startsWith('/api/'))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const hit=await cache.match(request,{ignoreSearch:true});
  if(hit)return hit;
  try{return await fetch(request)}
  catch{return request.mode==='navigate'?(await cache.match('./index.html')||Response.error()):Response.error()}
 })());
});
