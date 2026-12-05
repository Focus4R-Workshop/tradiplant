const cacheName = 'tradiplant-public-v8';
const files = ['./', './index.html', './styles.css', './presentation.css?v=8', './themes.css', './theme.js', './data.js', './body.js', './proposals.js', './mascot-asset.js', './app.js', './journal.js', './plant-map.js', './plant-map-relief.jpg', './news.js', './sre-foret.jpg', './sre-herbier.jpg', './sre-rencontre.jpg',
  './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './tolsi.jpg', './tolsi-hero.jpg', './atlas-personnage.png', './citronnelle.jpg', './banian.jpg', './chiendent.jpg', './noti.jpg', './lilas-inde.jpg', './betel.jpg', './ayapana.jpg', './ambaville.jpg', './fleur-jaune.jpg', './usage-infusion.jpg', './usage-bain.jpg', './usage-cataplasme.jpg', './usage-extrait.jpg',
  './botanique-aloes.jpg', './botanique-bois-d-arnette.jpg', './botanique-bois-d-osto.jpg', './botanique-bois-de-joli-coeur.jpg', './botanique-calendula.jpg', './botanique-change-ecorce.jpg', './botanique-curcuma.jpg', './botanique-geranium-bourbon.jpg', './botanique-romarin.jpg', './botanique-verveine-citronnelle.jpg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files.map(file=>new Request(file,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names
    .filter(name => name.startsWith('tradiplant-public-') && name !== cacheName)
    .map(name => caches.delete(name)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request,{cache:'reload'}).catch(() => caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(request).then(hit => hit || fetch(request)));
});
