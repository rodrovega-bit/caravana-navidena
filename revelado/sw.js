const C='revelado-1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('revelado-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// red primero (siempre la última versión); sin conexión, la copia guardada
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith('http'))return;
  // la página se revalida siempre, para que los cambios se vean al abrirla
  const q=e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request);
  e.respondWith(q.then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
