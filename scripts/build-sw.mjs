import {readdir,readFile,writeFile} from 'node:fs/promises';
import {join,relative} from 'node:path';
import {createHash} from 'node:crypto';
const root='out';
async function walk(dir){const results=[];for(const file of await readdir(dir,{withFileTypes:true})){const path=join(dir,file.name);if(file.isDirectory())results.push(...await walk(path));else results.push(path)}return results}
const files=(await walk(root)).filter(p=>!p.endsWith('sw.js')&&!p.endsWith('.map')&&!p.endsWith('.DS_Store'));
const urls=files.map(p=>'/'+relative(root,p).replaceAll('\\','/'));
for(const url of [...urls])if(url.endsWith('/index.html'))urls.push(url.slice(0,-10));
const hash=createHash('sha256');for(const f of files)hash.update(await readFile(f));const version='pika-'+hash.digest('hex').slice(0,12);
const sw=`const CACHE=${JSON.stringify(version)};const ASSETS=${JSON.stringify([...new Set(urls)])};
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('pika-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
 if(event.request.mode==='navigate'){event.respondWith((async()=>{try{const response=await fetch(event.request);if(response.ok){const cache=await caches.open(CACHE);await cache.put(new Request(url.pathname),response.clone())}return response}catch{const cache=await caches.open(CACHE);return (await cache.match(url.pathname))||(await cache.match(url.pathname.replace(/\\/$/,'')+'/'))||(await cache.match('/home/'))}})());return}
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(event.request);if(hit)return hit;try{const response=await fetch(event.request);if(response.ok&&url.pathname.startsWith('/_next/'))await cache.put(event.request,response.clone());return response}catch{const clean=await cache.match(url.pathname);if(clean)return clean;return new Response('Offline',{status:503})}})())});`;
await writeFile(join(root,'sw.js'),sw);console.log(`PWA: ${version}, ${urls.length} local assets precached.`);
