
'use strict';
const CACHE = 'riftbound-mobile-v11-abc6faa953a4';
const FILES = ["index.html","style.css","engine.js","game.js","pwa.js","manifest.json","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png","assets/ability.wav","assets/arena.webp","assets/confirm.wav","assets/dash.wav","assets/guard.wav","assets/heroes1.webp","assets/heroes10.webp","assets/heroes2.webp","assets/heroes3.webp","assets/heroes4.webp","assets/heroes5.webp","assets/heroes6.webp","assets/heroes7.webp","assets/heroes8.webp","assets/heroes9.webp","assets/hit.wav","assets/maps.webp","assets/seal.wav","assets/strike.wav","assets/ultimate.wav","assets/victory.wav","assets/weapons1.webp","assets/weapons2.webp"];
const ROOT = new URL('./', self.registration.scope);
const INDEX = new URL('index.html', ROOT).href;
const URLS = new Set(FILES.map(f=>new URL(f,ROOT).href));
self.addEventListener('install', event=>{
  event.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await c.addAll(FILES.map(f=>new Request(new URL(f,ROOT),{cache:'reload'})));
  })());
});
self.addEventListener('activate', event=>{
  event.waitUntil((async()=>{
    for(const k of await caches.keys())if(k.startsWith('riftbound-mobile-v11-')&&k!==CACHE)await caches.delete(k);
    await self.clients.claim();
  })());
});
async function cachedResponse(request,cache){
  const hit=await cache.match(request.url);
  if(!hit)return fetch(request);
  const range=request.headers.get('range');
  if(!range)return hit;
  const bytes=await hit.arrayBuffer(), length=bytes.byteLength;
  const m=/^bytes=([0-9]*)-([0-9]*)$/i.exec(range);
  if(!m || (!m[1]&&!m[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
  let start=m[1]?Number(m[1]):Math.max(0,length-Number(m[2]));
  let end=m[1]&&m[2]?Math.min(length-1,Number(m[2])):length-1;
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=length||start<0||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
  const headers=new Headers(hit.headers);headers.set('Content-Range','bytes '+start+'-'+end+'/'+length);headers.set('Content-Length',String(end-start+1));headers.set('Accept-Ranges','bytes');headers.delete('Content-Encoding');
  return new Response(bytes.slice(start,end+1),{status:206,headers});
}
self.addEventListener('fetch', event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==ROOT.origin||url.pathname.startsWith(ROOT.pathname+'api/'))return;
  if(req.mode==='navigate' && (url.pathname===ROOT.pathname||url.pathname===new URL('index.html',ROOT).pathname)){
    event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(INDEX))||fetch(req)})());
    return;
  }
  if(URLS.has(url.href)){
    event.respondWith((async()=>cachedResponse(req,await caches.open(CACHE)))());
  }
});
