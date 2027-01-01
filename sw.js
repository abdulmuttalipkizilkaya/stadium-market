const version='stadium-market-996c567e4744'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('stadium-market-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 const r=e.request
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.url.startsWith(self.registration.scope+'test/'))return
 if(r.mode==='navigate'){
  e.respondWith((async()=>{
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),3500)
   try{const response=await fetch(r,{signal:controller.signal,cache:'no-cache'});if(response.ok)return response}catch{}finally{clearTimeout(timer)}
   return (await caches.match('./index.html'))||Response.error()
  })())
 }else e.respondWith(caches.match(r).then(hit=>hit||fetch(r)))
}