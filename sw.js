'use strict';
const CACHE='rav-praise-pwa-shell-v11-search-20261205';
const ASSETS=['./manifest.webmanifest','./logo.png','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png','./icons/favicon-32.png'];
const PATHS=new Set(ASSETS.map(p=>new URL(p,self.registration.scope).pathname));
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})));await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('rav-praise-pwa-shell-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!PATHS.has(url.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try {const fresh=await fetch(new Request(req,{cache:'no-store'}));if(fresh.ok)await cache.put(new Request(url.origin+url.pathname),fresh.clone());return fresh}
  catch(e){const cached=await cache.match(new Request(url.origin+url.pathname));if(cached)return cached;throw e}
 })());
});
