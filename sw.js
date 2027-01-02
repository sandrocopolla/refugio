// Entre Portas: abre sem internet depois da primeira visita.
// Ao mudar algo no app, aumente o número abaixo.
const V = 'refugio-v29';
const ARQ = ['index.html', 'trilhas.js', 'conta.js', 'manifest.webmanifest', 'fonts/figtree.woff2', 'fonts/gabarito.woff2',
  'logo/refugio-icone-180.png', 'logo/refugio-icone-192.png', 'img/noite.jpg'];
const raiz = self.registration.scope;
const guarda = () => caches.open(V).then(c => c.addAll(ARQ.map(x => new Request(raiz + x, { cache: 'no-cache' }))));

self.addEventListener('install', e => e.waitUntil(guarda().then(() => self.skipWaiting())));
// Este endereço é dividido com outros sites do autor: só apaga as cópias antigas do próprio Entre Portas.
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('refugio-') && k !== V).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !r.url.startsWith(raiz)) return;
  if (r.mode === 'navigate') {
    // se outro site do mesmo endereço tiver apagado a cópia, refaz
    e.waitUntil(caches.has(V).then(tem => tem || guarda()).catch(() => {}));
    const p = raiz + 'index.html';
    if (u.pathname !== new URL(raiz).pathname && u.pathname !== new URL(p).pathname) return;
    // página nova da rede; se a rede falhar ou demorar 4 segundos, a cópia guardada
    const rede = fetch(p, { cache: 'no-cache' }).then(res => {
      if (!res.ok) throw 0;
      const c = res.clone();
      e.waitUntil(caches.open(V).then(x => x.put(p, c)).catch(() => {}));
      return res;
    });
    const copia = () => caches.match(p, { cacheName: V });
    e.respondWith(Promise.race([rede, new Promise(ok => setTimeout(ok, 4000)).then(copia).then(x => x || rede)])
      .catch(() => copia().then(x => x || Response.error())));
    return;
  }
  e.respondWith(caches.match(r, { cacheName: V }).then(x => x || fetch(r)));
});
