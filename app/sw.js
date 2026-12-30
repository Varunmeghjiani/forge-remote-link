const version="remote-93735f6001dd",files=["./","index.html","style.css","manifest.webmanifest","app.js","forge.svg","apple-touch-icon.png","icon-192.png","icon-512.png","maskable.png","font.woff2"];
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('remote-')&&k!==version).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 if(e.request.method==='GET'&&files.some(f=>new URL(f,self.registration.scope).href===e.request.url))
 e.respondWith(caches.open(version).then(c=>c.match(e.request)).then(hit=>hit||fetch(e.request)))
}
