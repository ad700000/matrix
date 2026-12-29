// Raise the number whenever an app file changes, so phones pick up the new version.
const V='matrix-13', FILES=['./','index.html','style.css','extra.js','more.js','plus.js','app.js','manifest.webmanifest','icon-192.png','icon-512.png','icons.webp','credits.txt','tick.svg',...['lake','moon','statue','gym','food','stars','chairs','milky','dusk','books','suit'].map(x=>'h-'+x+'.webp')];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('matrix-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
