const CACHE="ba-zi-ming-pan-standalone122";
const ASSETS=["./","index.html","manifest.webmanifest","icons/icon-v3-192.svg","icons/icon-v3-512.svg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(function(res){
    var copy=res.clone();
    caches.open(CACHE).then(function(c){c.put(e.request,copy);});
    return res;
  }).catch(function(){return caches.match(e.request,{ignoreSearch:true});}));
});
