// THE VIEWER'S SERVICE WORKER, for a second visit: its scope is the viewer's folder (isola/ on the site), registered by main.js once the island is up.
// A stamped file - a ?v= in its address or a hashed name (dist/chunk-XXXXXXXX.js, dist/three-XXXXXXXX.js) - never changes under its address, so it is answered from this
// worker's cache first: the program, the workers, the sky, the .bin files. The page itself (a navigation, index.html) and anything unstamped go to the network every
// time (revalidated, cache: 'no-cache'), so a new version is always seen, and nothing here ever answers with an old page. The world and the meadow (.glb, the meadow's
// rest) are not touched: the page keeps those itself (world-file.js, the Cache API 'isola-world'). tests/service-worker.test.mjs holds the rules.
// One cache a build: the page tells its build and the stamped files it used ('keep'); a new build's cache is made of those (from the old one, or the line) and the old goes.
const PREFIX = 'isola-files-';
const HASHED = /-[A-Z0-9]{8}\.m?js$/;
// 'fresh': to the network, revalidated; 'stamped': this cache first; 'pass': not touched (the browser as if there were no worker)
function route(url, scope, { method = 'GET', mode = '', destination = '', range = false } = {}) {
  if (method !== 'GET' || range) return 'pass';
  const u = new URL(url), s = new URL(scope);
  if (u.origin !== s.origin || !u.pathname.startsWith(s.pathname)) return 'pass';
  if (mode === 'navigate' || destination === 'document' || destination === 'iframe' || u.pathname.endsWith('/') || /\.html?$/.test(u.pathname)) return 'fresh';
  if (/\.glb$/.test(u.pathname) || u.pathname.endsWith('/island_meadow_rest.bin')) return 'pass';
  if (u.pathname.endsWith('/sw.js')) return 'pass';
  if (u.searchParams.has('v') || HASHED.test(u.pathname)) return 'stamped';
  return 'fresh';
}
if (typeof self !== 'undefined' && self.registration) {
  const scope = self.registration.scope;
  const current = async () => { const name = (await caches.keys()).filter((k) => k.startsWith(PREFIX)).sort().pop(); return name ? caches.open(name) : null; };
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
  self.addEventListener('fetch', (e) => {
    const q = e.request, how = route(q.url, scope, { method: q.method, mode: q.mode, destination: q.destination, range: q.headers.has('range') });
    if (how === 'pass') return;
    if (how === 'fresh') { e.respondWith(fetch(q, { cache: 'no-cache' })); return; }
    e.respondWith((async () => {
      const c = await current(), hit = c && await c.match(q, { ignoreVary: true });
      if (hit) return hit;
      const res = await fetch(q);
      if (c && res.ok && res.status === 200 && res.type === 'basic') e.waitUntil(c.put(q, res.clone()).catch(() => {}));
      return res;
    })());
  });
  // the page's build and the stamped files it has used: this build's cache holds them; another build's goes
  self.addEventListener('message', (e) => {
    const { type, build, urls } = e.data || {};
    if (type !== 'keep' || !/^[a-z0-9]+$/.test(build || '') || !Array.isArray(urls)) return;
    e.waitUntil((async () => {
      const name = PREFIX + build, names = (await caches.keys()).filter((k) => k.startsWith(PREFIX)), c = await caches.open(name);
      const old = await Promise.all(names.filter((k) => k !== name).map((k) => caches.open(k)));
      for (const url of urls) {
        if (route(url, scope) !== 'stamped' || await c.match(url, { ignoreVary: true })) continue;
        try { let res = null; for (const o of old) if ((res = await o.match(url, { ignoreVary: true }))) break;
          res ||= await fetch(url);      // (the page has just had it: the browser's own cache answers)
          if (res.ok && res.status === 200) await c.put(url, res); } catch { /* the next visit asks the line for it */ }
      }
      for (const k of names) if (k !== name) await caches.delete(k);
      e.source?.postMessage?.({ type: 'kept', build, files: (await c.keys()).length });
    })());
  });
}
