// Заміна старого сервіс-воркера сайту (тепер він на /zhaba/): прибирає себе й кеші та переводить відкриті вкладки на нову адресу.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url); // перезавантажуємо — відкриється сторінка-переадресація
  })());
});
