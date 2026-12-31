// V2.0 Professional: caches only its own files and only ever deletes its own old caches
const P="fhv2-",C=P+"73343f4d",F=["./","index.html","styles.css","config.js","data.js","data-series.js","lib/us-map.js","app.js","pro.js","trust.js","boot.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable.png","apple-touch-icon.png","audit-register.json"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok)caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(m=>m||(e.request.mode==="navigate"?c.match("index.html"):Response.error())))));});
