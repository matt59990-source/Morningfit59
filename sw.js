'use strict';
const CACHE='morningfit-offline-v6';
const ASSETS=['./','./index.html','./style.css','./style.css?v=6','./app.js','./app.js?v=6','./manifest.json','./icon-192.png','./icon-512.png','./exercise-photos-a.webp','./exercise-photos-b.webp','./exercise-photos-c.webp'];
const absolute=path=>new URL(path,self.registration.scope).href;
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(path=>new Request(absolute(path),{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('morningfit-offline-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
async function networkFirst(request,navigation){
  const cache=await caches.open(CACHE);
  const fallback=()=>cache.match(navigation?absolute('./index.html'):request);
  try{
    const response=await fetch(request,{cache:'no-store'});
    if(response.ok){
      // A cache write failure must not stop an otherwise successful online load.
      await cache.put(navigation?absolute('./index.html'):request,response.clone()).catch(()=>{});
      return response;
    }
    return await fallback()||response;
  }catch(error){
    return await fallback()||Response.error();
  }
}
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(new URL(self.registration.scope).pathname))return;
  if(request.mode==='navigate'){
    event.respondWith(networkFirst(request,true));return;
  }
  if(ASSETS.some(path=>absolute(path)===url.href)){
    event.respondWith(networkFirst(request,false));
  }
});

