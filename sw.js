/* Samurai: internetsiz ishlash. Sahifa avval tarmoqdan, fayllar avval keshdan olinadi. */
const C='samurai-02f4146d',FILES=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "chiziq.json", "rasm.json", "ovoz.json", "o1.mp3", "o2.mp3", "o3.mp3", "o4.mp3", "o5.mp3", "o6.mp3", "o7.mp3", "o8.mp3", "o9.mp3", "o10.mp3", "o11.mp3", "o12.mp3", "o13.mp3", "o14.mp3", "o15.mp3", "o16.mp3", "o17.mp3", "o18.mp3", "o19.mp3", "o20.mp3", "o21.mp3", "o22.mp3", "os1.mp3", "os2.mp3", "os3.mp3", "os4.mp3", "os5.mp3", "os6.mp3", "os7.mp3", "os8.mp3", "os9.mp3", "os10.mp3", "os11.mp3", "os12.mp3", "os13.mp3", "os14.mp3", "os15.mp3", "os16.mp3", "os17.mp3", "os18.mp3", "os19.mp3", "os20.mp3"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('samurai-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const copy=x.clone();if(x.ok)caches.open(C).then(c=>c.put('./',copy));return x}).catch(()=>caches.match('./')));return}
  e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
