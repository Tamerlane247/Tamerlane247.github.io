const C="safelight-v10",F=["./","./index.html","./video.html","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET")return;const u=new URL(r.url),own=u.origin==location.origin;
 const fresh=own&&(r.mode=="navigate"||/\.(html|js|json)$/.test(u.pathname)||u.pathname.endsWith("/"));
 e.respondWith(fetch(fresh?new Request(u.href,{cache:"no-cache"}):r).then(res=>{if(own&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("./index.html"))))});
