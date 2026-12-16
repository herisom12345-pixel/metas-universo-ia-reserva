const CACHE="universo-ia-insights-v14";
const SHELL=[".","index.html","manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener("fetch",e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=="GET"||url.origin!==self.location.origin)return;
  const isData=url.pathname.endsWith("dados.json")||url.pathname.endsWith("videos.json");
  // network-first: dados e pagina sempre frescos quando houver conexao; cache como reserva offline
  e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{
    if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
    return r;
  }).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))));
});
