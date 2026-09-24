/* Development placeholder. The production build replaces this with a versioned full precache. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
