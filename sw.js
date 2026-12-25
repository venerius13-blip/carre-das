/* Marche sans réseau : la dernière version d’abord, la copie du téléphone sinon */
const C='carre-das-1',F=["./", "geist.woff2", "manifest.webmanifest", "icone-192.png", "icone-180.png", "btn1.jpg", "btn2.jpg", "btn3.jpg", "icm.jpg", "lj1.jpg", "lj2.jpg", "lj3.jpg", "split.jpg", "vscr.jpg"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('carre-das-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const nav=q.mode==='navigate',key=nav?'./':q;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);const net=fetch(nav?q.url:q,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r});
  if(!old)return net;e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(k=>setTimeout(()=>k(old),3000))])})())});
