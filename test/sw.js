const key='sm-training-0a88188ec5ec',scope=self.registration.scope
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.add(new Request(scope,{cache:'reload'}))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sm-training-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 const r=e.request
 if(r.mode==='navigate'&&r.url.startsWith(scope))e.respondWith(caches.open(key).then(c=>c.match(scope)).then(v=>v||fetch(r)))
}
