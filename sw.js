const C='horizon-v7',CORE=["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", "pdf/1-metallurgie-aero-p-1.png", "pdf/1-metallurgie-aero-p-2.png", "pdf/1-metallurgie-aero.pdf", "pdf/2-fatigue-rupture-p-1.png", "pdf/2-fatigue-rupture-p-2.png", "pdf/2-fatigue-rupture.pdf", "pdf/3-procedes-controles-p-1.png", "pdf/3-procedes-controles-p-2.png", "pdf/3-procedes-controles.pdf", "pdf/4-normes-qualite-aero-p-1.png", "pdf/4-normes-qualite-aero-p-2.png", "pdf/4-normes-qualite-aero.pdf"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  // réseau d'abord (dernière version), sinon la copie gardée sur l'appareil
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
