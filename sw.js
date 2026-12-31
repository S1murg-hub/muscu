// Service worker : garde une copie de tous les fichiers de l'appli sur le téléphone,
// pour qu'elle s'ouvre et fonctionne sans réseau.
//
// À chaque mise en ligne : augmenter VERSION (même valeur que js/version.js).
// Le téléphone voit alors que le fichier a changé et télécharge la nouvelle version.
// Ce fichier ne touche jamais aux données (IndexedDB) : seulement aux fichiers de l'appli.

const VERSION = '0.2.0';
const CACHE = `muscu-${VERSION}`;

// Tous les fichiers nécessaires hors ligne. Un fichier ajouté au projet doit être ajouté ici.
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/base.css',
  './css/components.css',
  './js/app.js',
  './js/router.js',
  './js/version.js',
  './js/data/library.js',
  './js/ui/icons.js',
  './js/ui/tabbar.js',
  './js/ui/placeholder.js',
  './js/screens/exercises.js',
  './js/screens/programs.js',
  './js/screens/session.js',
  './js/screens/history.js',
  './js/screens/profile.js',
  './js/screens/settings.js',
  './data/exercises.json',
  './data/muscles.json',
  './images/icons/apple-touch-icon.png',
  './images/icons/icon-192.png',
  './images/icons/icon-512.png',
];

// Installation : télécharge tous les fichiers (en ignorant le cache du navigateur)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(FILES.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

// Activation : supprime les copies des anciennes versions
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith('muscu-') && key !== CACHE).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// Chaque demande de fichier : la copie locale d'abord, le réseau sinon
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).catch(() => {
        // Hors ligne et page inconnue : on affiche l'appli
        if (request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
