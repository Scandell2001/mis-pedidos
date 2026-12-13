// Puente: sustituye a la app vieja, manda las ventanas abiertas a la dirección nueva y se borra a sí mismo.
const NUEVA = 'https://scandell2001.github.io/Clientes/';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.clients.claim();
  const ventanas = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
  for (const v of ventanas) { try { await v.navigate(NUEVA); } catch (err) {} }
  await self.registration.unregister();
})()));
