// Saber · carga perezosa de los bancos de preguntas. Cada banco se importa solo cuando se abre su módulo
// (la promesa queda guardada, así no se descarga dos veces). El service worker los precachea todos para usar sin internet.
import { crearCatalogo } from "./logica.js";

// Archivos de js/datos/ por módulo ("cnsc" son los concursos). Comunicación escrita (escritura.js) aún no está en la app.
export const ARCHIVOS = {
  lc: ["lectura-a", "lectura-b"],
  rc: ["cuantitativo"],
  cc: ["ciudadanas-a", "ciudadanas-b"],
  en: ["ingles-a", "ingles-b"],
  app: ["evaluacion", "intervencion", "evaluacion-2", "intervencion-2"],
  ics: ["investigacion"],
  cnsc: ["concursos"],
};

export const catalogo = crearCatalogo();
const promesas = new Map();
const listos = new Set();

// Importa los archivos de un módulo y los agrega al catálogo.
export function cargar(modulo) {
  if (!ARCHIVOS[modulo]) return Promise.resolve();
  if (!promesas.has(modulo)) {
    const p = Promise.all(ARCHIVOS[modulo].map((a) => import(`./datos/${a}.js`))).then((mods) => {
      for (const m of mods) catalogo.agregar(m.default || [], m.textos || []);
      listos.add(modulo);
    });
    // Si falla (sin internet y sin caché), se puede volver a intentar.
    p.catch(() => promesas.delete(modulo));
    promesas.set(modulo, p);
  }
  return promesas.get(modulo);
}

export const cargarVarios = (modulos) => Promise.all([...new Set(modulos)].filter(Boolean).map(cargar));
export const cargado = (modulo) => !ARCHIVOS[modulo] || listos.has(modulo);
export const todosCargados = (modulos) => [...new Set(modulos)].filter(Boolean).every(cargado);
