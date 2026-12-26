// 同網域的 App 共用快取空間：只清自己前綴的舊快取，不動其他 App
const PREFIX="ba-zi-ming-pan-";
const CACHE="ba-zi-ming-pan-standalone142";
const ASSETS=["./","index.html","manifest.webmanifest?v=new4","icons/icon-192-v4.png","icons/icon-512-v4.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k.startsWith(PREFIX)&&k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(function(res){
    var copy=res.clone();
    caches.open(CACHE).then(function(c){c.put(e.request,copy);});
    return res;
  }).catch(function(){return caches.match(e.request,{ignoreSearch:true});}));
});
