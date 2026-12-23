// Rotina offline worker: keeps the app files on the phone so it opens without internet.
const V='rotina-1798044792';
const SHELL=['./','index.html','fb.js','config.js','manifest.webmanifest','icon-lk-192.png','icon-lk-512.png','apple-touch-icon-lk.png','fonts/7cHpv4kjgoGqM7E_Ass5ynghnQci.woff2','fonts/7cHpv4kjgoGqM7E_DMs5ynghnQ.woff2','fonts/7cHqv4kjgoGqM7E30-8s51ostz0rdg.woff2','fonts/7cHqv4kjgoGqM7E30-8s6Vostz0rdom9.woff2','fonts/7cHqv4kjgoGqM7E3_-gs51ostz0rdg.woff2','fonts/7cHqv4kjgoGqM7E3_-gs6Vostz0rdom9.woff2','fonts/HTxwL3I-JCGChYJ8VI-L6OO_au7B46r2z3bWuYMBYro.woff2','fonts/HTxwL3I-JCGChYJ8VI-L6OO_au7B46r2z3jWuYMBYrp0xg.woff2','fonts/HTxwL3I-JCGChYJ8VI-L6OO_au7B47b1z3bWuYMBYro.woff2','fonts/HTxwL3I-JCGChYJ8VI-L6OO_au7B47b1z3jWuYMBYrp0xg.woff2','fonts/HTxwL3I-JCGChYJ8VI-L6OO_au7B4873z3bWuYMBYro.woff2','fonts/HTxwL3I-JCGChYJ8VI-L6OO_au7B4873z3jWuYMBYrp0xg.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='rotina-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open('rotina-fonts').then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}));return}
  if(u.origin!==location.origin||u.pathname.endsWith('import.json')||u.pathname.endsWith('version.json'))return;
  // The page itself: get the newest when online, the saved copy when offline.
  if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-store',credentials:'same-origin'}).then(res=>{if(res.ok){const c2=res.clone();caches.open(V).then(c=>c.put('index.html',c2))}return res}).catch(()=>caches.open(V).then(c=>c.match('index.html'))));return}
  // Other app files: answer from the phone at once, refresh in the background.
  e.respondWith(caches.open(V).then(async c=>{const key=r.mode==='navigate'?'index.html':r;const hit=await c.match(key,{ignoreSearch:true});
    const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok)c.put(key,res.clone());return res}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}return (await net)||new Response('Sem internet',{status:503})}));
});
