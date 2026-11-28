// Minimal service worker so Chrome treats Kaliber as an installable app (no icon badge on the home screen). It does not cache or change any request.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){});
