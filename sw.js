// Permite abrir Saber sin internet. Siempre intenta traer la versión nueva primero.
const CACHE = "saber-v0.5.0";
const ARCHIVOS = [
  "./", "index.html", "css/temas.css", "css/estilos.css", "css/gatitos.css",
  "css/fuentes-sobrio.css", "css/movimiento.css", "js/apariencia.js", "js/movimiento.js",
  "fuentes/plus-jakarta-sans-latin-wght-normal.woff2", "fuentes/plus-jakarta-sans-latin-wght-italic.woff2",
  "fuentes/plus-jakarta-sans-latin-ext-wght-normal.woff2", "fuentes/plus-jakarta-sans-latin-ext-wght-italic.woff2",
  "js/app.js", "js/logica.js", "js/registros.js", "js/bancos.js", "js/presentacion.js", "js/taller.js", "js/escritura-analisis.js", "js/plan.js", "js/plan-vista.js",
  // Bancos: la app los carga solo al abrir cada módulo, pero aquí se guardan todos para usarla sin internet.
  "js/datos/normas.js", "js/datos/rc-ayudas.js", "js/datos/concursos.js",
  "js/datos/evaluacion.js", "js/datos/intervencion.js", "js/datos/evaluacion-2.js", "js/datos/intervencion-2.js",
  "js/datos/lectura-a.js", "js/datos/lectura-b.js", "js/datos/cuantitativo.js",
  "js/datos/ciudadanas-a.js", "js/datos/ciudadanas-b.js", "js/datos/ingles-a.js", "js/datos/ingles-b.js",
  "js/datos/investigacion.js", "js/datos/escritura.js",
  "js/comun/sync.js", "js/comun/crypto.js", "js/comun/github.js", "js/comun/merge.js",
  "js/comun/store.js", "js/comun/errors.js", "js/comun/documento.js",
  "manifest.webmanifest", "img/icono.svg", "img/icono-192.png",
  "img/gatos/bolsa-sticker.webp", "img/gatos/frasco-sticker.webp",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

// Todas tus apps comparten el mismo origen: solo se borran las cachés viejas de ESTA app.
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k.startsWith("saber-")).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // GitHub API: nunca se cachea
  e.respondWith(
    fetch(e.request.url, { cache: "no-cache" })
      .then((r) => {
        const copia = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia));
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
