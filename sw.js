// Guarda a interface no aparelho pra abrir sem internet. Os dados vão pelo Supabase (com fila offline no app).
const VERSAO = 'meu-carro-v11';
const ARQUIVOS = [
  './',
  'index.html',
  'style.css',
  'manifest.json',
  'config.js',
  'vendor/supabase.js',
  'js/app.js',
  'js/calc.js',
  'js/carroGiro.js',
  'js/csv.js',
  'js/dados.js',
  'js/db.js',
  'js/fila.js',
  'js/formularios.js',
  'js/painel.js',
  'js/telas/abastecer.js',
  'js/telas/ajustes.js',
  'js/telas/gastos.js',
  'js/telas/hoje.js',
  'js/telas/resumo.js',
  'fonts/barlow-condensed-latin-600-normal.woff2',
  'fonts/barlow-condensed-latin-700-normal.woff2',
  'fonts/barlow-latin-400-normal.woff2',
  'fonts/barlow-latin-500-normal.woff2',
  'fonts/barlow-latin-600-normal.woff2',
  'icons/icon-192.png',
  'icons/apple-touch-icon.png',
  'img/giro/00.webp',
  'img/giro/01.webp',
  'img/giro/02.webp',
  'img/giro/03.webp',
  'img/giro/04.webp',
  'img/giro/05.webp',
  'img/giro/06.webp',
  'img/giro/07.webp',
  'img/giro/08.webp',
  'img/giro/09.webp',
  'img/giro/10.webp',
  'img/giro/11.webp',
  'img/giro/12.webp',
  'img/giro/13.webp',
  'img/giro/14.webp',
  'img/giro/15.webp',
  'img/giro/16.webp',
  'img/giro/17.webp',
  'img/giro/18.webp',
  'img/giro/19.webp',
  'img/giro/20.webp',
  'img/giro/21.webp',
  'img/giro/22.webp',
  'img/giro/23.webp',
  'img/giro/24.webp',
  'img/giro/25.webp',
  'img/giro/26.webp',
  'img/giro/27.webp',
  'img/giro/28.webp',
  'img/giro/29.webp',
  'img/giro/30.webp',
  'img/giro/31.webp',
  'img/giro/32.webp',
  'img/giro/33.webp',
  'img/giro/34.webp',
  'img/giro/35.webp',
  'img/giro/36.webp',
  'img/giro/37.webp',
  'img/giro/38.webp',
  'img/giro/39.webp',
  'img/giro/40.webp',
  'img/giro/41.webp',
  'img/giro/42.webp',
  'img/giro/43.webp',
  'img/giro/44.webp',
  'img/giro/45.webp',
  'img/giro/46.webp',
  'img/giro/47.webp',
  'img/giro/48.webp',
  'img/giro/49.webp',
  'img/giro/50.webp',
  'img/giro/51.webp',
  'img/giro/52.webp',
  'img/giro/53.webp',
  'img/giro/54.webp',
  'img/giro/55.webp',
  'img/giro/56.webp',
  'img/giro/57.webp',
  'img/giro/58.webp',
  'img/giro/59.webp',
  'img/giro/60.webp',
  'img/giro/61.webp',
  'img/giro/62.webp',
  'img/giro/63.webp',
  'img/giro/64.webp',
  'img/giro/65.webp',
  'img/giro/66.webp',
  'img/giro/67.webp',
  'img/giro/68.webp',
  'img/giro/69.webp',
  'img/giro/70.webp',
  'img/giro/71.webp'
];
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // Supabase passa direto
  const codigo = e.request.mode === 'navigate' || /\.(js|css|html|json)$/.test(url.pathname) || url.pathname.endsWith('/');
  const guardar = (resp) => { if (resp.ok) { const c = resp.clone(); caches.open(VERSAO).then((k) => k.put(e.request, c)); } return resp; };
  if (codigo) {
    // rede primeiro (pega atualização na hora); sem internet, usa a cópia guardada
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(guardar).catch(() => caches.match(e.request, { ignoreSearch: true })));
  } else {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then(guardar)));
  }
});

// notificações (lembrete do km e aviso de reserva)
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data.json(); } catch { d = { title: 'Meu Carro', body: e.data?.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Meu Carro', {
    body: d.body || '', tag: d.tag || 'meu-carro', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: d.url || './' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const alvo = new URL(e.notification.data?.url || './', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    const c = cs.find((x) => x.url.startsWith(self.registration.scope));
    return c ? c.focus() : clients.openWindow(alvo);
  }));
});
