var C='agenda-v16',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
  var same=u.origin===location.origin,font=/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!same&&!font)return;
  var fresh=same&&(r.mode==='navigate'||/\.(html|js|webmanifest)$/.test(u.pathname)||u.pathname.slice(-1)==='/');
  if(fresh){e.respondWith(fetch(r,{cache:'no-cache'}).then(function(n){if(n.ok){var c=n.clone();caches.open(C).then(function(x){x.put(r,c)})}return n}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('./index.html')})}))}
  else{e.respondWith(caches.match(r).then(function(m){var net=fetch(r).then(function(n){if(n.ok||n.type==='opaque'){var c=n.clone();caches.open(C).then(function(x){x.put(r,c)})}return n}).catch(function(){return m});return m||net}))}
});
