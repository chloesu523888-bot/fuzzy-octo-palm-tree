export async function hashPin(pin:string,salt:string){
 // A device-local lock, never used as a server credential.
 if(globalThis.crypto?.subtle){const bytes=new TextEncoder().encode(`${salt}:${pin}`);const key=await crypto.subtle.importKey('raw',bytes,'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:100000,hash:'SHA-256'},key,256);return Array.from(new Uint8Array(bits)).map(b=>b.toString(16).padStart(2,'0')).join('')}
 // LAN HTTP fallback; local PIN is a convenience lock, not encryption.
 let a=2166136261;for(const ch of `${salt}:${pin}`){a^=ch.charCodeAt(0);a=Math.imul(a,16777619)}return `local-${(a>>>0).toString(16)}`;
}
export function randomId(){if(typeof globalThis.crypto?.randomUUID==='function')return crypto.randomUUID();return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(Number(c)^crypto.getRandomValues(new Uint8Array(1))[0]&15>>Number(c)/4).toString(16))}
export function groupCode(){const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>chars[n%chars.length]).join('')}
