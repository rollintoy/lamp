/* LAMP service worker.
   Goal: LAMP opens even with no internet, and NEVER changes build by itself.
   - index.html is served from the saved copy (cache-first). The page itself checks for a newer build and asks
     the person; only "Update now" replaces the saved copy (see the script in index.html).
   - The first time (nothing saved yet) the page is fetched and saved.
   Keep the CACHE name the same from build to build: changing it would throw away the saved copy. */
const CACHE = 'lamp-shell-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  // Save a file only if it is not saved already, so a new worker never quietly pulls in a newer index.html
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.match(u).then(hit => hit || c.add(u))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if(req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const path = new URL(req.url).pathname;
  // Only THIS copy's own page comes from the saved copy. Do NOT include every navigation: opening a PDF in a new tab is a
  // navigation too, and used to get index.html (another copy of LAMP) instead of the PDF.
  // It must also be this copy's own address: the test copy lives in a /staging/ folder inside the production one, so the
  // production worker would otherwise answer a visit to /staging/ with the production page (found in testing, 2026-12-24).
  const home = new URL(self.registration.scope).pathname;          // e.g. /lamp/ (production) or /lamp/staging/ (test copy)
  const isPage = path === home || path === home + 'index.html';
  // The update check fetches index.html with cache:'no-store' to look at it; let that one go to the network.
  if(req.cache === 'no-store') return;
  e.respondWith(caches.match(isPage ? './index.html' : req).then(hit => hit || fetch(req)));
});
