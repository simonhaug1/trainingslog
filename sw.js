/* Local-only PWA shell. Never caches training records or CSV backups. */
const PREFIX = 'trainingslog-shell-v1:' + self.registration.scope;
const CACHE = PREFIX + ':1.11.0';
const INDEX = new URL('index.html', self.registration.scope).href;
const ROOT = self.registration.scope;
const CORE = ['index.html','manifest.webmanifest','fonts/barlow-400.woff2','fonts/barlow-600.woff2','fonts/barlow-700.woff2','fonts/barlow-800.woff2','icons/icon-192-blue.png','icons/icon-512-blue.png','icons/icon-maskable-512-blue.png','icons/apple-touch-icon-blue.png'].map(path=>new URL(path,ROOT).href);
const ASSETS = new Set(CORE.slice(1));
self.addEventListener('install', event => {
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(CORE.map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(name=>name.startsWith(PREFIX+':')&&name!==CACHE).map(name=>caches.delete(name)));
    await self.clients.claim();
  })());
});
async function navigation(request){
  const cache=await caches.open(CACHE);
  const abort=new AbortController();
  const timer=setTimeout(()=>abort.abort(),4000);
  try{
    const response=await fetch(request,{signal:abort.signal,cache:'no-cache'});
    if(!response.ok)throw new Error('Navigation unavailable');
    const type=response.headers.get('content-type')||'';
    if(type.includes('text/html')){try{await cache.put(INDEX,response.clone())}catch{}}
    return response;
  }catch{
    return (await cache.match(INDEX))||new Response('Trainingslog ist noch nicht offline bereit. Bitte einmal mit Internet öffnen.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  }finally{clearTimeout(timer)}
}
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(!url.href.startsWith(ROOT))return;
  if(request.mode==='navigate'&&(url.pathname===new URL(ROOT).pathname||url.pathname===new URL(INDEX).pathname)){
    event.respondWith(navigation(request));return;
  }
  if(ASSETS.has(url.href))event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const hit=await cache.match(request);
    if(hit)return hit;
    const response=await fetch(request);
    if(response.ok){try{await cache.put(request,response.clone())}catch{}}
    return response;
  })());
});
