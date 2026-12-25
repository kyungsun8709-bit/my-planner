// 온라인이면 항상 새 버전을, 오프라인이면 마지막으로 받은 버전을 보여 준다.
const C='planner',FILES=['./','store.js','manifest.json','icon-180.png','icon-192.png']
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))})
addEventListener('activate',e=>e.waitUntil(clients.claim()))
addEventListener('fetch',e=>{if(e.request.method!=='GET')return
const own=new URL(e.request.url).origin===location.origin
e.respondWith((async()=>{const c=await caches.open(C)
if(!own){const h=await c.match(e.request);if(h)return h}
try{const r=await fetch(e.request,own?{cache:'no-cache'}:undefined);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}
catch(x){return await c.match(e.request,{ignoreSearch:true})||Response.error()}})())})
