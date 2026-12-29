const MEDIA='lifesystem-media';
const CACHE='lifesystem-v3.20.0';
const ASSETS=['./','fonts/permanent-marker-latin-400-normal.woff2','fonts/pacifico-latin-400-normal.woff2','fonts/shadows-into-light-latin-400-normal.woff2','fonts/bebas-neue-latin-400-normal.woff2','fonts/fredoka-latin-600-normal.woff2','index.html','data/glossary-langs.json','data/pgloss.json','data/kamus.json','data/pflege.json','data/recipes.json','data/food.json','data/skills.json','data/craft.json','data/pattern.json','data/prices.json','data/pquiz.json','data/wiki.json','data/indo.json','data/indo-talk.json','manifest.webmanifest','favicon.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png',
'fonts/cormorant-garamond-latin-500-normal.woff2','fonts/cormorant-garamond-latin-600-normal.woff2','fonts/cormorant-garamond-latin-500-italic.woff2',
'fonts/inter-latin-400-normal.woff2','fonts/inter-latin-500-normal.woff2','fonts/inter-latin-600-normal.woff2','fonts/inter-latin-ext-400-normal.woff2','fonts/inter-latin-ext-500-normal.woff2','fonts/inter-latin-ext-600-normal.woff2','fonts/cormorant-garamond-latin-ext-500-normal.woff2','fonts/cormorant-garamond-latin-ext-600-normal.woff2','fonts/cormorant-garamond-latin-ext-500-italic.woff2','fonts/playfair-display-latin-600-normal.woff2','fonts/lora-latin-500-normal.woff2','fonts/lora-latin-600-normal.woff2','fonts/nunito-latin-400-normal.woff2','fonts/nunito-latin-600-normal.woff2','fonts/atkinson-hyperlegible-latin-400-normal.woff2','fonts/atkinson-hyperlegible-latin-700-normal.woff2','fonts/caveat-latin-500-normal.woff2','fonts/caveat-latin-ext-500-normal.woff2'];
/* Install: pages and data always fresh from the network; unchanged fonts and icons are taken over from the previous version, so an update is quick and one missing file cannot block it. */
const CORE=['index.html','data/glossary-langs.json','data/pgloss.json','data/kamus.json','data/pflege.json','data/recipes.json','data/food.json','data/skills.json','data/craft.json','data/pattern.json','data/prices.json','data/pquiz.json','data/wiki.json','data/indo.json','data/indo-talk.json','manifest.webmanifest'];
const oldVer=ks=>ks.some(k=>{const m=/^lifesystem-v(\d+)\.(\d+)/.exec(k);return m&&(+m[1]<2||(+m[1]===2&&+m[2]<30))});
const install=async()=>{const keys=await caches.keys(),c=await caches.open(CACHE);
const core=await Promise.all(CORE.map(u=>fetch(new Request(u,{cache:'no-cache'}))));core.forEach(r=>{if(!r.ok)throw Error('core')});
await c.put('./',core[0].clone());await Promise.all(CORE.map((u,i)=>c.put(u,core[i])));
await Promise.allSettled(ASSETS.filter(u=>u!=='./'&&!CORE.includes(u)).map(async u=>{const hit=await caches.match(u);if(hit){await c.put(u,hit);return}const r=await fetch(u);if(r.ok)await c.put(u,r)}));
/* first install, or a device stuck on a version before 2.30: take over at once */
if(!self.registration.active||oldVer(keys))await self.skipWaiting()};
self.addEventListener('install',e=>e.waitUntil(install()));
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==MEDIA).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
/* sticker packs carry ?m=N: kept across releases, downloaded again only when N changes */
if(r.method==='GET'&&u.origin===location.origin&&u.pathname.includes('/data/')&&u.searchParams.has('m')){e.respondWith(caches.open(MEDIA).then(c=>c.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/video/')||u.pathname.endsWith('/sw.js')||u.searchParams.has('t'))return;
e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true})).then(hit=>{if(hit&&/\.(woff2|png|svg)$/.test(u.pathname))return hit;
if(r.mode==='navigate')return hit||fetch(r).catch(()=>caches.match('index.html'));
const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>hit||caches.match('index.html'));return hit||net}))});
/* timer notifications: same text format as declarative web push, which Safari shows by itself */
self.addEventListener('push',e=>{let n={};try{n=e.data.json().notification||{}}catch(x){}e.waitUntil(self.registration.showNotification(n.title||'The Life System',{body:n.body||'',tag:n.tag||'timer',lang:n.lang,icon:'icons/icon-192.png',renotify:true}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs)if('focus' in c)return c.focus();return self.clients.openWindow('./#focus')}))});
