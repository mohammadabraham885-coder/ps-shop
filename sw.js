const C='psshop-v1',F='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const FILES=['./','index.html',F+'app-compat.js',F+'auth-compat.js',F+'firestore-compat.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);
 const page=u.origin===location.origin;
 if(q.method!=='GET'||!(page||/(^|\.)(gstatic|fonts\.googleapis)\.com$/.test(u.hostname)))return;
 const net=()=>fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r});
 e.respondWith(page?net().catch(()=>caches.match(q,{ignoreSearch:true})):caches.match(q).then(r=>r||net()));
});
