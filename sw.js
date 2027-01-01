/* FRAPOL: funciona sin conexión. Solo guarda en caché los archivos del programa; los datos de los expedientes nunca salen del dispositivo. */
const C="frapol-4.9.11";const F=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{const net=fetch(r).then(n=>{if(n&&n.ok)c.put(r,n.clone());return n}).catch(()=>hit||c.match("./index.html"));return hit||net})))});
