// Minimal service worker so Chrome treats Kaliber as an installable app (no Chrome badge on the home screen). Pages are fetched from the network exactly as before; nothing is cached.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(function(){ return new Response('Ingen anslutning. Försök igen.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }));
  }
});
