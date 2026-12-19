/* School Desk service worker v1.11
   - Cache name carries the version; bump it on every release (finding 10).
   - App files: network first, cache fallback (so updates arrive).
   - Firebase SDK from gstatic: versioned URLs, cache first (finding 6: the installed app opens offline).
   - firebase-config.js is cached so the app can start offline. */
const C="school-desk-v1.11";
const F=["./","index.html","manifest.json","icon-192.png","icon-512.png","firebase-config.js"];
const SDK=["https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(F)
    .then(()=>Promise.all(SDK.map(u=>fetch(new Request(u,{mode:"cors"})).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))))
    .then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf("school-desk-")===0&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.origin==="https://www.gstatic.com"&&u.pathname.indexOf("/firebasejs/")===0){
    e.respondWith(caches.match(e.request.url).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(e.request.url,c))}return n})));return}
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone(),k=new URL(e.request.url);k.hash="";caches.open(C).then(x=>x.put(k.href,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode==="navigate"}).then(r=>r||(e.request.mode==="navigate"?caches.match("index.html"):Response.error()))));
});
