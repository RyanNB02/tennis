// Red Dirt offline support: the page itself is fetched fresh when there is a connection and from the saved copy when there is not; sounds, icons and fonts are saved once
const C='reddirt-v1',CORE=['./','index.html','manifest.json','snd/sfx.mp3','snd/crowd.mp3','snd/ump.mp3','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(/version\.txt$/.test(u.pathname))return;const page=r.mode==='navigate'||(u.origin===location.origin&&/(\/|index\.html)$/.test(u.pathname));
  if(page){e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put('index.html',y));return x}).catch(()=>caches.match('index.html')));return}
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x})))});
