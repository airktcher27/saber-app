// Saber · lógica pura (sin DOM): módulos del Saber Pro, armar simulacros (con textos compartidos), calificar,
// puntaje aproximado, repaso espaciado, estadísticas y buscador de normas.
// Inicio y las pruebas la importan directamente, así que aquí no se toca document ni localStorage.
// Inicio usa: hoyISO, pendientesDeRepaso(progreso, hoy), racha y fichasPlanas. No cambies sus firmas.
import { crearAyudas } from "./datos/rc-ayudas.js";

export const VERSION = "0.4.0";

// Módulo «Análisis de problemáticas psicológicas» (guía ICFES Saber Pro):
// 50 preguntas · Afirmación 1 (evaluación) 60 % · Afirmación 2 (intervención) 40 %.
export const SABER_PRO = {
  preguntas: 50,
  reparto: { 1: 0.6, 2: 0.4 },
  evidencias: {
    "1.1": "Establece y justifica propósitos, objetos y sujetos de evaluación",
    "1.2": "Valora el desarrollo de un proceso de evaluación",
    "1.3": "Identifica y comunica conclusiones a partir de la evidencia",
    "2.1": "Establece el alcance y evalúa un proceso de intervención",
    "2.2": "Comunica y evalúa los resultados de la intervención",
  },
  afirmaciones: { 1: "Evaluación", 2: "Intervención" },
};

export const CONTEXTOS = {
  clinico: "Clínico y de la salud",
  educativo: "Educativo",
  organizacional: "Organizacional",
  social: "Social y comunitario",
  juridico: "Jurídico y forense",
};

export const ENTIDADES = ["ICBF", "Medicina Legal", "General"];
// Hasta 8 opciones (la parte 1 de Inglés tiene 8; las partes 2 a 5, 3).
export const LETRAS = ["A", "B", "C", "D", "E", "F", "G", "H"];

// Cajas de Leitner: días hasta volver a ver una pregunta según su caja.
export const INTERVALOS = [0, 1, 3, 7, 16, 35];
export const CAJA_MAX = INTERVALOS.length - 1;

// ---------- módulos (guías de orientación del ICFES, Saber Pro 2026-2) ----------
// El ICFES no publica un tiempo por módulo: por eso `minutos` es solo un tiempo sugerido para entrenar.
export const TIEMPOS_ICFES = "El ICFES no publica un tiempo por módulo. La sesión 1 dura 4 h 40 min para los cinco módulos genéricos; la sesión 2 dura 1 h 30 min si presentas un módulo específico, o 4 h 30 min si presentas dos o tres.";

// formato: "opciones" (selección múltiple, se practica aquí) o "ensayo" (Comunicación escrita, aún no está en la app).
// Para agregar un módulo: ponlo aquí, en ORDEN_MODULOS, en PREFIJOS, en ARCHIVOS de js/bancos.js y en sw.js.
export const MODULOS = {
  lc: {
    id: "lc", nombre: "Lectura crítica", corto: "Lectura", tipo: "generico", formato: "opciones", n: 30, minutos: 50,
    descripcion: "Comprender, interpretar y evaluar textos continuos y discontinuos, literarios e informativos, de hasta 500 palabras.",
    etiquetaAfirmacion: "Afirmación",
    afirmaciones: {
      1: { nombre: "Contenidos locales", peso: 26, descripcion: "Entiende el sentido de palabras, frases y expresiones, y los eventos y personajes que aparecen en el texto." },
      2: { nombre: "Sentido global", peso: 40, descripcion: "Comprende cómo se relacionan las partes de un texto: estructura, voces, idea principal y conclusiones." },
      3: { nombre: "Reflexión y evaluación", peso: 34, descripcion: "Evalúa el contenido: validez de los argumentos, supuestos, intenciones y relación con otros textos." },
    },
    etiquetaCategoria: "Tipo de texto",
    categorias: {
      "literario-continuo": "Literario continuo",
      "informativo-continuo": "Informativo continuo",
      "literario-discontinuo": "Literario discontinuo",
      "informativo-discontinuo": "Informativo discontinuo",
    },
  },
  rc: {
    id: "rc", nombre: "Razonamiento cuantitativo", corto: "Cuantitativo", tipo: "generico", formato: "opciones", n: 30, minutos: 50,
    descripcion: "Interpretar y usar información cuantitativa de tablas, gráficas y situaciones cotidianas para resolver problemas y argumentar. Los números cambian en cada intento.",
    etiquetaAfirmacion: "Afirmación",
    afirmaciones: {
      1: { nombre: "Interpretación y representación", peso: 33, descripcion: "Comprende y transforma información presentada en tablas, gráficas, esquemas y textos." },
      2: { nombre: "Formulación y ejecución", peso: 33, descripcion: "Plantea y ejecuta estrategias para resolver problemas con información cuantitativa." },
      3: { nombre: "Argumentación", peso: 34, descripcion: "Valida o refuta afirmaciones y procedimientos a partir de los datos." },
    },
    etiquetaCategoria: "Categoría",
    categorias: { estadistica: "Estadística", geometria: "Geometría", algebra: "Álgebra y aritmética" },
  },
  cc: {
    id: "cc", nombre: "Competencias ciudadanas", corto: "Ciudadanas", tipo: "generico", formato: "opciones", n: 30, minutos: 50,
    descripcion: "Comprender la Constitución, analizar argumentos y situaciones sociales desde distintas perspectivas y entender los problemas como sistemas.",
    etiquetaAfirmacion: "Afirmación",
    afirmaciones: {
      1: { nombre: "Conocimientos", peso: 30, descripcion: "Comprende los principios, los derechos y la organización del Estado según la Constitución Política de Colombia." },
      2: { nombre: "Argumentación", peso: 20, descripcion: "Analiza y evalúa la pertinencia y la solidez de enunciados o discursos." },
      3: { nombre: "Multiperspectivismo", peso: 30, descripcion: "Analiza una situación social desde los puntos de vista de las personas y los grupos involucrados." },
      4: { nombre: "Pensamiento sistémico", peso: 20, descripcion: "Reconoce las distintas dimensiones de un problema y de sus soluciones, y cómo se relacionan." },
    },
    etiquetaCategoria: "Categoría",
    categorias: {
      estado: "Estado social de derecho",
      diversidad: "Diversidad étnica y cultural",
      derechos: "Derechos y deberes",
      organizacion: "Organización del Estado",
      participacion: "Participación y protección de derechos",
      situacion: "Análisis de situaciones",
    },
  },
  en: {
    id: "en", nombre: "Inglés", corto: "Inglés", tipo: "generico", formato: "opciones", n: 45, minutos: 60,
    descripcion: "Siete partes, desde vocabulario y avisos hasta comprensión inferencial y textos para completar. Enunciados en inglés; explicaciones en español.",
    etiquetaAfirmacion: "Parte",
    afirmaciones: {
      1: { nombre: "Parte 1 · Palabras y descripciones", peso: 11, descripcion: "Relaciona descripciones con palabras: 8 opciones para un grupo de 5 descripciones." },
      2: { nombre: "Parte 2 · Avisos", peso: 11, descripcion: "Reconoce dónde puedes ver un aviso (3 opciones)." },
      3: { nombre: "Parte 3 · Conversaciones", peso: 11, descripcion: "Elige la mejor respuesta en una conversación corta (3 opciones)." },
      4: { nombre: "Parte 4 · Texto para completar", peso: 18, descripcion: "Completa los espacios de un texto con vocabulario y gramática (3 opciones)." },
      5: { nombre: "Parte 5 · Comprensión literal", peso: 16, descripcion: "Encuentra información explícita dicha con otras palabras (3 opciones)." },
      6: { nombre: "Parte 6 · Comprensión inferencial", peso: 11, descripcion: "Infiere el propósito, la actitud o las conclusiones del autor (4 opciones)." },
      7: { nombre: "Parte 7 · Texto con espacios", peso: 22, descripcion: "Elige la palabra que completa cada espacio de un texto más largo (4 opciones)." },
    },
    etiquetaCategoria: null,
    categorias: null,
  },
  ce: {
    id: "ce", nombre: "Comunicación escrita", corto: "Escritura", tipo: "generico", formato: "ensayo", n: 1, minutos: 40,
    descripcion: "Un texto argumentativo de máximo dos páginas en el que tomas y defiendes una posición frente a una pregunta. Se califica el planteamiento, la organización y la forma de expresión.",
    etiquetaAfirmacion: null, afirmaciones: {}, etiquetaCategoria: null, categorias: null,
  },
  app: {
    id: "app", nombre: "Análisis de problemáticas psicológicas", corto: "Psicología", tipo: "especifico", formato: "opciones", n: 50, minutos: 90,
    descripcion: "Evaluación e intervención de problemáticas psicológicas en contextos social, clínico y de la salud, educativo y organizacional, con el Código Deontológico y Bioético de fondo.",
    etiquetaAfirmacion: "Afirmación",
    afirmaciones: {
      1: { nombre: "Evaluación", peso: 60, descripcion: "Comprende el proceso de evaluación de problemáticas psicológicas en individuos, grupos, organizaciones y comunidades.",
        evidencias: { "1.1": SABER_PRO.evidencias["1.1"], "1.2": SABER_PRO.evidencias["1.2"], "1.3": SABER_PRO.evidencias["1.3"] } },
      2: { nombre: "Intervención", peso: 40, descripcion: "Comprende el proceso de intervención, considerando factores biológicos y socioculturales, el contexto y la ética profesional.",
        evidencias: { "2.1": SABER_PRO.evidencias["2.1"], "2.2": SABER_PRO.evidencias["2.2"] } },
    },
    etiquetaCategoria: null, categorias: null,
  },
  ics: {
    id: "ics", nombre: "Investigación en ciencias sociales", corto: "Investigación", tipo: "especifico", formato: "opciones", opcional: true, n: 50, minutos: 90,
    descripcion: "Plantear problemas, preguntas y objetivos de investigación, elegir métodos, interpretar información y usar los resultados de forma responsable.",
    etiquetaAfirmacion: "Afirmación",
    afirmaciones: {
      1: { nombre: "Problemas, preguntas y objetivos", peso: 30, descripcion: "Formula problemas de investigación y plantea preguntas y objetivos coherentes con ellos.",
        evidencias: { "1.1": "Formula problemas de investigación", "1.2": "Plantea preguntas coherentes con el problema", "1.3": "Plantea objetivos coherentes con el problema" } },
      2: { nombre: "Conceptos, antecedentes y métodos", peso: 30, descripcion: "Reconoce conceptos, antecedentes y contextos, y elige métodos e instrumentos pertinentes.",
        evidencias: { "2.1": "Reconoce y usa conceptos", "2.2": "Reconoce antecedentes y contextos", "2.3": "Elige métodos e instrumentos pertinentes" } },
      3: { nombre: "Organización e interpretación de la información", peso: 20, descripcion: "Selecciona y organiza la información y la interpreta con conceptos, variables o categorías.",
        evidencias: { "3.1": "Selecciona y organiza la información", "3.2": "Interpreta con conceptos, variables o categorías" } },
      4: { nombre: "Usos y socialización de resultados", peso: 20, descripcion: "Reconoce los usos de los resultados y las implicaciones de socializarlos con los grupos de interés.",
        evidencias: { "4.1": "Reconoce los usos de los resultados", "4.2": "Reconoce las implicaciones de socializar resultados con grupos de interés" } },
    },
    etiquetaCategoria: null, categorias: null,
  },
};
// Orden en pantalla: primero los genéricos (como en la sesión 1), luego los específicos.
export const ORDEN_MODULOS = ["lc", "rc", "cc", "en", "ce", "app", "ics"];
export const GENERICOS = ORDEN_MODULOS.filter((m) => MODULOS[m].tipo === "generico");
export const modulosActivos = () => ORDEN_MODULOS.filter((m) => MODULOS[m].formato === "opciones" && MODULOS[m].activo !== false);

// Combinaciones de módulos específicos que el ICFES asigna según el programa.
export const COMBINACIONES = {
  17: { modulos: ["app", "ics"], texto: "Análisis de problemáticas psicológicas + Investigación en ciencias sociales" },
  18: { modulos: ["app", "ips"], texto: "Análisis de problemáticas psicológicas + Intervención en procesos sociales" },
  19: { modulos: ["app"], texto: "Solo Análisis de problemáticas psicológicas" },
};
// Módulos que se ven en la pantalla de inicio según la combinación elegida (sin elegir: ICS visible como opcional).
export function modulosVisibles(combinacion) {
  const c = COMBINACIONES[combinacion];
  return modulosActivos().filter((m) => MODULOS[m].tipo === "generico" || m === "app" || (m === "ics" && (!c || c.modulos.includes("ics"))));
}

// Prefijo del id → módulo. Sirve para contar tu avance sin cargar los bancos.
export const PREFIJOS = { lc: "lc", rc: "rc", cc: "cc", en: "en", ce: "ce", ev: "app", in: "app", ev2: "app", iv2: "app", ics: "ics", cn: "cnsc" };

// ---------- utilidades ----------
export const normalizar = (t) => String(t ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function hoyISO(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function sumarDias(iso, n) {
  const [y, m, d] = iso.split("-").map(Number);
  const f = new Date(y, m - 1, d);
  f.setDate(f.getDate() + n);
  return hoyISO(f);
}

// Generador pseudoaleatorio con semilla (para que un simulacro o una pregunta se puedan rearmar igual).
export function azar(semilla = Date.now()) {
  let s = semilla >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
export function barajar(lista, rnd = Math.random) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Reparte n en partes proporcionales a los pesos (método del mayor residuo).
export function repartir(n, pesos) {
  const claves = Object.keys(pesos);
  const total = claves.reduce((s, k) => s + pesos[k], 0) || 1;
  const exactos = claves.map((k) => ({ k, v: (n * pesos[k]) / total }));
  const base = Object.fromEntries(exactos.map(({ k, v }) => [k, Math.floor(v)]));
  let resto = n - Object.values(base).reduce((s, v) => s + v, 0);
  exactos.sort((a, b) => (b.v % 1) - (a.v % 1));
  for (const { k } of exactos) { if (resto <= 0) break; base[k]++; resto--; }
  return base;
}

// ---------- ids, módulos y normalización ----------
// Una pregunta de plantilla (Razonamiento cuantitativo) en un intento lleva id "rc-007~<semilla>".
// El progreso y las estadísticas se guardan con el id de la plantilla ("rc-007").
export const idBase = (id) => String(id ?? "").split("~")[0];
export const semillaDe = (id) => { const s = String(id ?? "").split("~")[1]; return s === undefined ? null : Number(s); };
export const conSemilla = (id, semilla) => `${idBase(id)}~${semilla >>> 0 || 1}`;
export const esPlantilla = (p) => typeof p?.generar === "function";

export function moduloDeId(id) {
  const pre = idBase(id).split("-")[0];
  return PREFIJOS[pre] ?? null;
}
// Los bancos viejos (evaluacion, intervencion, concursos) no traen `modulo`: se deduce de `modo`.
export const moduloDe = (p) => p?.modulo ?? (p?.modo === "cnsc" ? "cnsc" : p?.modo === "saberpro" ? "app" : moduloDeId(p?.id));
export function normalizarPregunta(p) {
  if (!p || p.modulo) return p;
  return { ...p, modulo: moduloDe(p) };
}
export const moduloDeIntento = (i) => i?.modulo ?? (i?.modo === "saberpro" ? "app" : i?.modo === "cnsc" ? "cnsc" : null);

// Genera la pregunta de una plantilla con una semilla: siempre la misma pregunta para la misma semilla.
export function instanciar(plantilla, semilla) {
  const s = semilla >>> 0 || 1;
  const q = plantilla.generar(crearAyudas(azar(s)));
  return {
    ...q, id: conSemilla(plantilla.id, s), plantilla: plantilla.id, semilla: s,
    modulo: plantilla.modulo || "rc", afirmacion: plantilla.afirmacion, categoria: plantilla.categoria,
    tema: plantilla.tema, dificultad: plantilla.dificultad, textoId: null, normas: [],
  };
}

// Catálogo de preguntas y textos compartidos. Se usa como un Map: get(id) y has(id).
// get(id) arma (y guarda) la instancia cuando el id trae semilla.
export function crearCatalogo() {
  const preguntas = new Map();
  const textos = new Map();
  const instancias = new Map();
  const porModulo = new Map();
  const catalogo = {
    agregar(lista = [], listaTextos = []) {
      for (const p0 of lista) {
        const p = normalizarPregunta(p0);
        if (preguntas.has(p.id)) continue;
        preguntas.set(p.id, p);
        if (!porModulo.has(p.modulo)) porModulo.set(p.modulo, []);
        porModulo.get(p.modulo).push(p);
      }
      for (const t of listaTextos) textos.set(t.id, t);
      return catalogo;
    },
    get(id) {
      if (id === null || id === undefined) return undefined;
      const s = String(id);
      if (!s.includes("~")) return preguntas.get(s);
      if (instancias.has(s)) return instancias.get(s);
      const plantilla = preguntas.get(idBase(s));
      if (!esPlantilla(plantilla)) return undefined;
      let inst;
      try { inst = instanciar(plantilla, semillaDe(s)); } catch { return undefined; }
      instancias.set(s, inst);
      return inst;
    },
    has: (id) => preguntas.has(idBase(id)),
    texto: (id) => textos.get(id),
    banco: (modulo) => porModulo.get(modulo) || [],
    todas: () => [...preguntas.values()],
    get size() { return preguntas.size; },
  };
  return catalogo;
}

// Índice de textos compartidos: Map id → texto.
export function indiceTextos(...listas) {
  return new Map(listas.flat().filter(Boolean).map((t) => [t.id, t]));
}

// ---------- armar ----------
const pesoProgreso = (p, progreso) => {
  const e = progreso[idBase(p.id)];
  if (!e) return 0;              // nunca vista: primero
  return e.vistos * 2 - e.fallos; // vista muchas veces y sin fallos: al final
};

// Toma `cuantas` preguntas de `grupo`, prefiriendo las que menos has visto y las que fallaste.
function elegir(grupo, cuantas, progreso, rnd) {
  const orden = barajar(grupo, rnd).sort((a, b) => pesoProgreso(a, progreso) - pesoProgreso(b, progreso));
  return orden.slice(0, cuantas);
}

// Las preguntas de un mismo texto forman una unidad (en el orden del banco); las demás van solas.
export function agruparPorTexto(preguntas) {
  const unidades = [];
  const porTexto = new Map();
  for (const p of preguntas) {
    if (p.textoId) {
      let u = porTexto.get(p.textoId);
      if (!u) { u = { textoId: p.textoId, preguntas: [] }; porTexto.set(p.textoId, u); unidades.push(u); }
      u.preguntas.push(p);
    } else unidades.push({ textoId: null, preguntas: [p] });
  }
  return unidades;
}

// Cuántas preguntas de cada clave (afirmación, evidencia…) pedir: proporcional a los pesos y sin pasar de lo que hay.
export function objetivos(pool, n, pesos, clave = (p) => p.afirmacion) {
  const disp = {};
  for (const p of pool) { const k = String(clave(p)); disp[k] = (disp[k] || 0) + 1; }
  let activos = Object.fromEntries(Object.entries(pesos).map(([k, w]) => [String(k), w]).filter(([k, w]) => disp[k] && w > 0));
  if (!Object.keys(activos).length) activos = Object.fromEntries(Object.keys(disp).map((k) => [k, 1]));
  const N = Math.min(n, Object.keys(activos).reduce((s, k) => s + disp[k], 0));
  const obj = repartir(N, activos);
  for (let vuelta = 0; vuelta < 10; vuelta++) {
    let exceso = 0;
    const libres = {};
    for (const k of Object.keys(obj)) {
      if (obj[k] > disp[k]) { exceso += obj[k] - disp[k]; obj[k] = disp[k]; }
      else if (obj[k] < disp[k]) libres[k] = activos[k];
    }
    if (!exceso || !Object.keys(libres).length) break;
    const extra = repartir(exceso, libres);
    for (const k of Object.keys(extra)) obj[k] += extra[k];
  }
  return obj;
}

// Elige unidades (textos con todas sus preguntas, o preguntas sueltas) hasta sumar n, acercándose a los objetivos.
// Si ninguna unidad entera cabe en lo que falta, toma parte de una (sus preguntas siguen juntas y en orden).
export function elegirUnidades(pool, { n, objetivos: obj, clave = (p) => p.afirmacion, progreso = {}, rnd = Math.random }) {
  const N = Math.min(n, pool.length);
  const unidades = agruparPorTexto(pool).map((u) => {
    const cuenta = {};
    for (const p of u.preguntas) { const k = String(clave(p)); cuenta[k] = (cuenta[k] || 0) + 1; }
    const peso = u.preguntas.reduce((s, p) => s + pesoProgreso(p, progreso), 0) / u.preguntas.length;
    return { ...u, cuenta, peso };
  });
  const orden = barajar(unidades, rnd).sort((a, b) => a.peso - b.peso);
  const falta = Object.fromEntries(Object.entries(obj || {}).map(([k, v]) => [String(k), v]));
  const util = (u) => Object.entries(u.cuenta).reduce((s, [k, c]) => s + Math.min(c, Math.max(0, falta[k] || 0)), 0);
  const descontar = (ps) => { for (const p of ps) { const k = String(clave(p)); if (k in falta) falta[k]--; } };
  const elegidas = [];
  let resto = N;
  while (resto > 0 && orden.length) {
    let mejor = -1;
    let mejorPuntos = -Infinity;
    for (let i = 0; i < orden.length; i++) {
      const u = orden[i];
      if (u.preguntas.length > resto) continue;
      const ut = util(u);
      if (ut === 0) continue;
      const sobra = u.preguntas.length - ut;
      if (sobra === 0) { mejor = i; break; } // calza exacto: gana el primero en el orden (el menos visto)
      const puntos = ut - 2 * sobra;
      if (puntos > mejorPuntos) { mejorPuntos = puntos; mejor = i; }
    }
    if (mejor >= 0) {
      const [u] = orden.splice(mejor, 1);
      elegidas.push(u);
      descontar(u.preguntas);
      resto -= u.preguntas.length;
      continue;
    }
    // Ninguna unidad entera cabe: recorta la más útil, primero las preguntas que aún faltan, en el orden del texto.
    let i = orden.findIndex((u) => util(u) > 0);
    if (i < 0) i = 0;
    const [u] = orden.splice(i, 1);
    const quedan = { ...falta };
    const tomadas = new Set();
    for (const p of u.preguntas) {
      if (tomadas.size >= resto) break;
      const k = String(clave(p));
      if ((quedan[k] || 0) > 0) { tomadas.add(p); quedan[k]--; }
    }
    for (const p of u.preguntas) { if (tomadas.size >= resto) break; tomadas.add(p); }
    const parte = u.preguntas.filter((p) => tomadas.has(p));
    elegidas.push({ ...u, preguntas: parte, recortada: true });
    descontar(parte);
    resto -= parte.length;
  }
  return elegidas;
}

// Une las unidades en un orden al azar (las de un mismo texto quedan juntas) y da los ids.
// Las plantillas reciben una semilla: "rc-007~123456".
function idsDeUnidades(unidades, rnd) {
  return barajar(unidades, rnd).flatMap((u) => u.preguntas.map((p) => (esPlantilla(p) ? conSemilla(p.id, 1 + Math.floor(rnd() * 2147483646)) : p.id)));
}

// Simulacro Saber Pro (módulo de psicología) con el reparto real (60/40) y, dentro de cada afirmación,
// proporcional a las evidencias del banco. Los casos compartidos van juntos.
export function armarSaberPro(banco, { n = SABER_PRO.preguntas, progreso = {}, semilla, contexto = null } = {}) {
  const rnd = azar(semilla ?? Date.now());
  let pool = banco.filter((p) => moduloDe(p) === "app");
  if (contexto) pool = pool.filter((p) => p.contexto === contexto);
  const porAfirmacion = objetivos(pool, n, SABER_PRO.reparto);
  const obj = {};
  for (const af of Object.keys(porAfirmacion)) {
    const deAf = pool.filter((p) => String(p.afirmacion) === af);
    const cuentas = {};
    for (const p of deAf) cuentas[p.evidencia] = (cuentas[p.evidencia] || 0) + 1;
    Object.assign(obj, repartir(porAfirmacion[af], cuentas));
  }
  const unidades = elegirUnidades(pool, { n, objetivos: obj, clave: (p) => p.evidencia, progreso, rnd });
  return idsDeUnidades(unidades, rnd);
}

// Simulacro o práctica de cualquier módulo: reparto por afirmación según los pesos del ICFES.
// `filtro` (opcional) limita el banco (por tema, categoría, afirmación…). Para "app" usa armarSaberPro.
export function armarModulo(banco, modulo, { n, progreso = {}, semilla, filtro = null } = {}) {
  const cfg = MODULOS[modulo];
  if (!cfg) throw new Error(`Módulo desconocido: ${modulo}`);
  let pool = banco.filter((p) => moduloDe(p) === modulo);
  if (filtro) pool = pool.filter(filtro);
  const cuantas = n ?? cfg.n;
  if (modulo === "app") return armarSaberPro(pool, { n: cuantas, progreso, semilla });
  const rnd = azar(semilla ?? Date.now());
  const pesos = Object.fromEntries(Object.entries(cfg.afirmaciones).map(([k, a]) => [k, a.peso]));
  const obj = objetivos(pool, cuantas, pesos);
  return idsDeUnidades(elegirUnidades(pool, { n: cuantas, objetivos: obj, progreso, rnd }), rnd);
}

// Ordena preguntas para practicarlas: las de un mismo texto juntas (en el orden del texto), el resto al azar.
// Las plantillas reciben una semilla nueva (números nuevos).
export function ordenarParaPracticar(preguntas, { semilla } = {}) {
  return idsDeUnidades(agruparPorTexto(preguntas), azar(semilla ?? Date.now()));
}

export function armarConcurso(banco, { n = 30, entidad = null, componente = null, progreso = {}, semilla } = {}) {
  const rnd = azar(semilla ?? Date.now());
  let pool = banco.filter((p) => p.modo === "cnsc");
  // Un concurso de ICBF o Medicina Legal también trae preguntas generales (ética, atención al ciudadano, trabajo en equipo).
  if (entidad) pool = pool.filter((p) => p.entidad === entidad || (entidad !== "General" && p.entidad === "General"));
  if (componente) pool = pool.filter((p) => p.componente === componente);
  return barajar(elegir(pool, Math.min(n, pool.length), progreso, rnd), rnd).map((p) => p.id);
}

// Práctica libre con filtros. Devuelve preguntas.
export function filtrar(banco, { modo, modulo, afirmacion, evidencia, contexto, entidad, componente, tema, categoria, textoId, texto } = {}) {
  const q = texto ? normalizar(texto) : "";
  return banco.filter((p) =>
    (!modo || p.modo === modo) &&
    (!modulo || moduloDe(p) === modulo) &&
    (!afirmacion || String(p.afirmacion) === String(afirmacion)) &&
    (!evidencia || p.evidencia === evidencia) &&
    (!contexto || p.contexto === contexto) &&
    (!entidad || p.entidad === entidad) &&
    (!componente || p.componente === componente) &&
    (!tema || p.tema === tema) &&
    (!categoria || p.categoria === categoria) &&
    (!textoId || p.textoId === textoId) &&
    (!q || normalizar(`${p.tema} ${p.caso || ""} ${p.enunciado || ""} ${(p.opciones || []).join(" ")}`).includes(q))
  );
}

// ---------- calificar ----------
const nombreAfirmacion = (m, k) => (m === "app" ? SABER_PRO.afirmaciones[k] : MODULOS[m]?.afirmaciones?.[k]?.nombre) || (k === undefined ? "" : String(k));
const nombreEvidencia = (m, k) => {
  for (const a of Object.values(MODULOS[m]?.afirmaciones || {})) if (a.evidencias?.[k]) return `${k} · ${a.evidencias[k]}`;
  return `${k} · ${SABER_PRO.evidencias[k] || ""}`;
};
const nombreCategoria = (m, k) => MODULOS[m]?.categorias?.[k] || k;

// Transformación simple y documentada (no es el modelo del ICFES, que usa teoría de respuesta al ítem):
// puntaje ≈ 100 + 140 × proporción de aciertos ponderada por el peso de cada afirmación, recortado a 0-300.
export const PUNTAJE = {
  base: 100,
  escala: 140,
  aviso: "Aproximado, no es el puntaje oficial",
  explicacion: "Es 100 + 140 × tu proporción de aciertos ponderada por el peso de cada afirmación. El ICFES calcula el puntaje oficial con otro modelo (teoría de respuesta al ítem), así que tómalo solo como referencia.",
};
export const puntajeDesdeProporcion = (p) => Math.max(0, Math.min(300, Math.round(PUNTAJE.base + PUNTAJE.escala * (Number(p) || 0))));

// porAfirmacion: [{ clave, total, aciertos }] (como lo da calificar). Si falta una afirmación, se pondera con las que hay.
export function puntajeAproximado(porAfirmacion, modulo) {
  const afs = MODULOS[modulo]?.afirmaciones;
  if (!afs) return null;
  let suma = 0, pesos = 0;
  for (const g of porAfirmacion || []) {
    const w = afs[g.clave]?.peso;
    if (!w || !g.total) continue;
    pesos += w;
    suma += (w * g.aciertos) / g.total;
  }
  if (!pesos) return null;
  const proporcion = suma / pesos;
  return { valor: puntajeDesdeProporcion(proporcion), proporcion };
}

// intento: { preguntas: [ids], respuestas: { id: índice } }. `indice` es un Map o un catálogo (con get).
// Si el intento mezcla módulos (repaso), las claves de los desgloses llevan el módulo: "lc:2".
export function calificar(intento, indice) {
  const obtener = typeof indice === "function" ? indice : (id) => indice.get(id);
  const filas = intento.preguntas.map((id) => {
    const p = obtener(id);
    const r = intento.respuestas?.[id];
    const respondida = r !== undefined && r !== null;
    return { id, p, respuesta: respondida ? r : null, acierto: !!p && respondida && r === p.correcta, respondida };
  }).filter((f) => f.p && Array.isArray(f.p.opciones));
  const aciertos = filas.filter((f) => f.acierto).length;
  const total = filas.length;
  const modulos = [...new Set(filas.map((f) => moduloDe(f.p)))];
  const unico = modulos.length === 1 ? modulos[0] : null;
  const grupos = (clave, nombre = (k) => k) => {
    const g = {};
    for (const f of filas) {
      const k0 = clave(f.p);
      if (k0 === null || k0 === undefined || k0 === "") continue;
      const m = moduloDe(f.p);
      const k = unico ? k0 : `${m}:${k0}`;
      g[k] ??= { clave: k, modulo: m, nombre: unico ? nombre(k0, m) : `${MODULOS[m]?.corto || "Concursos"} · ${nombre(k0, m)}`, total: 0, aciertos: 0 };
      g[k].total++;
      if (f.acierto) g[k].aciertos++;
    }
    return Object.values(g).map((x) => ({ ...x, pct: x.total ? x.aciertos / x.total : 0 })).sort((a, b) => String(a.clave).localeCompare(String(b.clave), "es", { numeric: true }));
  };
  const porAfirmacion = grupos((p) => (moduloDe(p) === "cnsc" ? null : p.afirmacion), (k, m) => nombreAfirmacion(m, k));
  return {
    total, aciertos,
    sinResponder: filas.filter((f) => !f.respondida).length,
    pct: total ? aciertos / total : 0,
    filas,
    modulo: unico,
    modulos,
    porAfirmacion,
    porEvidencia: grupos((p) => p.evidencia, (k, m) => nombreEvidencia(m, k)),
    porContexto: grupos((p) => (moduloDe(p) === "cnsc" ? null : p.contexto), (k) => CONTEXTOS[k] || k),
    porCategoria: grupos((p) => p.categoria, (k, m) => nombreCategoria(m, k)),
    porTema: grupos((p) => p.tema).sort((a, b) => a.pct - b.pct || b.total - a.total),
    porModulo: modulos.length > 1 ? modulos.map((m) => {
      const fs = filas.filter((f) => moduloDe(f.p) === m);
      const a = fs.filter((f) => f.acierto).length;
      return { clave: m, modulo: m, nombre: MODULOS[m]?.nombre || "Concursos de la CNSC", total: fs.length, aciertos: a, pct: fs.length ? a / fs.length : 0 };
    }) : [],
    porEntidad: grupos((p) => p.entidad),
    porComponente: grupos((p) => p.componente, (k) => (k === "funcional" ? "Funcional" : k === "comportamental" ? "Comportamental" : k)),
    puntaje: unico && MODULOS[unico] ? puntajeAproximado(porAfirmacion, unico) : null,
  };
}

// ---------- repaso espaciado (Leitner) ----------
// estado de una pregunta: { caja, proxima, vistos, aciertos, fallos, ultima, marcada }
export function registrarRespuesta(estado, acierto, hoy = hoyISO()) {
  const e = { caja: 0, vistos: 0, aciertos: 0, fallos: 0, ...(estado || {}) };
  e.vistos++;
  if (acierto) {
    e.aciertos++;
    e.caja = Math.min(CAJA_MAX, (e.caja || 0) + 1);
  } else {
    e.fallos++;
    e.caja = 0;
  }
  e.proxima = sumarDias(hoy, INTERVALOS[e.caja]);
  e.ultima = hoy;
  return e;
}

// Para repasar: las que fallaste alguna vez (o marcaste) y ya toca verlas. Las claves son ids de pregunta o de
// plantilla ("rc-007"). Sin índice cuenta todo el progreso.
export function pendientesDeRepaso(progreso, hoy = hoyISO(), indice = null) {
  return Object.entries(progreso)
    .filter(([id, e]) => (!indice || indice.has(id)) && (e.fallos > 0 || e.marcada) && e.caja < CAJA_MAX && (!e.proxima || e.proxima <= hoy))
    .sort(([, a], [, b]) => (a.caja - b.caja) || String(a.proxima || "").localeCompare(String(b.proxima || "")))
    .map(([id]) => id);
}

export function enRepaso(progreso, indice = null) {
  return Object.entries(progreso).filter(([id, e]) => (!indice || indice.has(id)) && (e.fallos > 0 || e.marcada) && e.caja < CAJA_MAX).map(([id]) => id);
}

// ---------- estadísticas ----------
// banco: preguntas o plantillas (ids base). Con `modulo`, los nombres de afirmación son los de ese módulo.
export function estadisticas(progreso, banco, { modulo = null } = {}) {
  const est = (p) => progreso[idBase(p.id)];
  const vistas = banco.filter((p) => est(p)?.vistos);
  const sum = (lista, k) => lista.reduce((s, p) => s + (est(p)?.[k] || 0), 0);
  const agrupar = (clave, nombre = (k) => k) => {
    const g = {};
    for (const p of banco) {
      const k = clave(p);
      if (k === null || k === undefined || k === "") continue;
      g[k] ??= { clave: k, nombre: nombre(k, moduloDe(p)), banco: 0, vistas: 0, respuestas: 0, aciertos: 0 };
      g[k].banco++;
      const e = est(p);
      if (e?.vistos) {
        g[k].vistas++;
        g[k].respuestas += e.vistos;
        g[k].aciertos += e.aciertos || 0;
      }
    }
    return Object.values(g).map((x) => ({ ...x, total: x.respuestas, pct: x.respuestas ? x.aciertos / x.respuestas : null }))
      .sort((a, b) => String(a.clave).localeCompare(String(b.clave), "es", { numeric: true }));
  };
  const respuestas = sum(vistas, "vistos");
  const aciertos = sum(vistas, "aciertos");
  const temas = agrupar((p) => p.tema).filter((t) => t.respuestas >= 1);
  const porAfirmacion = modulo
    ? agrupar((p) => (moduloDe(p) === modulo ? p.afirmacion : null), (k) => nombreAfirmacion(modulo, k))
    : agrupar((p) => (moduloDe(p) === "app" ? p.afirmacion : null), (k) => SABER_PRO.afirmaciones[k]);
  return {
    banco: banco.length,
    vistas: vistas.length,
    respuestas, aciertos,
    pct: respuestas ? aciertos / respuestas : null,
    dominadas: banco.filter((p) => (est(p)?.caja || 0) >= 3).length,
    porAfirmacion,
    porEvidencia: agrupar((p) => p.evidencia, (k, m) => nombreEvidencia(m, k)),
    porContexto: agrupar((p) => (moduloDe(p) === "cnsc" ? null : p.contexto), (k) => CONTEXTOS[k] || k),
    porCategoria: agrupar((p) => p.categoria, (k, m) => nombreCategoria(m, k)),
    porEntidad: agrupar((p) => p.entidad),
    temasDebiles: temas.filter((t) => t.pct !== null && t.pct < 0.7).sort((a, b) => a.pct - b.pct || b.respuestas - a.respuestas).slice(0, 8),
    puntaje: modulo ? puntajeAproximado(porAfirmacion, modulo) : null,
  };
}

// Avance de un módulo solo con el progreso (sin cargar su banco): el módulo se reconoce por el prefijo del id.
export function resumenModulo(progreso, modulo) {
  let vistas = 0, respuestas = 0, aciertos = 0;
  for (const [id, e] of Object.entries(progreso || {})) {
    if (moduloDeId(id) !== modulo || !e?.vistos) continue;
    vistas++;
    respuestas += e.vistos;
    aciertos += e.aciertos || 0;
  }
  return { vistas, respuestas, aciertos, pct: respuestas ? aciertos / respuestas : null };
}

// Puntaje aproximado de un módulo: promedio de tus últimos 3 simulacros de ese módulo; si no tienes,
// se estima con tus respuestas de práctica (al menos 15). Sin datos: null.
export function estimarModulo(modulo, { intentos = [], progreso = {}, ensayos = [] } = {}) {
  if (modulo === "ce") return estimarEscritura(ensayos);
  const sims = intentos
    .filter((i) => moduloDeIntento(i) === modulo && i.tipo === "simulacro" && i.total >= 10)
    .sort((a, b) => (a.fin || 0) - (b.fin || 0))
    .slice(-3);
  if (sims.length) {
    const valores = sims.map((i) => (Number.isFinite(i.puntaje) ? i.puntaje : puntajeDesdeProporcion(i.total ? i.aciertos / i.total : 0)));
    return { valor: Math.round(valores.reduce((s, v) => s + v, 0) / valores.length), fuente: "simulacros", n: sims.length };
  }
  const r = resumenModulo(progreso, modulo);
  if (r.respuestas >= 15) return { valor: puntajeDesdeProporcion(r.pct), fuente: "practica", n: r.respuestas };
  return null;
}

// ---------- comunicación escrita ----------
// Un ensayo: { id, consignaId, texto, inicio, fin, estado: "borrador" | "terminado", autoeval: { pertinente, planteamiento, organizacion, expresion } }.
// La nota la pone uno mismo con la rúbrica (niveles 1 a 4). Se lleva a 0-300 con la misma regla que las preguntas:
// nivel 1 ≈ 100, nivel 4 ≈ 240. Un texto no pertinente no suma (0), como en el examen.
export const ASPECTOS_ESCRITURA = ["planteamiento", "organizacion", "expresion"];
export function puntajeEnsayo(autoeval) {
  if (!autoeval || autoeval.pertinente === undefined) return null;
  if (autoeval.pertinente === false) return { valor: 0, media: 0, pertinente: false };
  const niveles = ASPECTOS_ESCRITURA.map((a) => Number(autoeval[a]));
  if (!niveles.every((n) => n >= 1 && n <= 4)) return null;
  const media = niveles.reduce((x, y) => x + y, 0) / niveles.length;
  return { valor: puntajeDesdeProporcion((media - 1) / 3), media, pertinente: true };
}
export const ensayosCalificados = (ensayos = []) => ensayos
  .filter((e) => e && e.estado === "terminado" && puntajeEnsayo(e.autoeval))
  .sort((a, b) => (a.fin || 0) - (b.fin || 0));
export function estimarEscritura(ensayos = []) {
  const ult = ensayosCalificados(ensayos).slice(-3);
  if (!ult.length) return null;
  const valores = ult.map((e) => puntajeEnsayo(e.autoeval).valor);
  return { valor: Math.round(valores.reduce((s, v) => s + v, 0) / valores.length), fuente: "ensayos", n: ult.length };
}

// Puntaje global aproximado: promedio de los módulos genéricos con datos. Dice cuáles faltan.
export function puntajeGlobal(estimaciones) {
  const con = GENERICOS.filter((m) => Number.isFinite(estimaciones?.[m]?.valor));
  const faltan = GENERICOS.filter((m) => !con.includes(m));
  if (!con.length) return { valor: null, con, faltan };
  return { valor: Math.round(con.reduce((s, m) => s + estimaciones[m].valor, 0) / con.length), con, faltan };
}

// Días seguidos estudiando (hasta hoy o ayer) a partir de las fechas de los intentos y respuestas.
export function racha(fechas, hoy = hoyISO()) {
  const dias = new Set(fechas);
  let d = dias.has(hoy) ? hoy : sumarDias(hoy, -1);
  let n = 0;
  while (dias.has(d)) { n++; d = sumarDias(d, -1); }
  return n;
}

// ---------- normograma ----------
export function fichasPlanas(normas) {
  return normas.flatMap((n) => n.fichas.map((f) => ({ ...f, normaId: n.id, norma: n.nombre })));
}

export function buscarFichas(normas, { texto = "", norma = null, contexto = null } = {}) {
  const palabras = normalizar(texto).split(/\s+/).filter(Boolean);
  const res = [];
  for (const n of normas) {
    if (norma && n.id !== norma) continue;
    if (contexto && !(n.cuandoAplica || []).includes(contexto)) continue;
    for (const f of n.fichas) {
      const titulo = normalizar(`${n.nombre} ${f.ref} ${f.tema} ${(f.etiquetas || []).join(" ")}`);
      const cuerpo = normalizar(`${f.dice} ${f.practica}`);
      let puntos = 0;
      let todas = true;
      for (const w of palabras) {
        const enTitulo = titulo.includes(w);
        const enCuerpo = cuerpo.includes(w);
        if (!enTitulo && !enCuerpo) { todas = false; break; }
        puntos += enTitulo ? 3 : 1;
      }
      if (todas) res.push({ ...f, normaId: n.id, norma: n.nombre, puntos });
    }
  }
  return palabras.length ? res.sort((a, b) => b.puntos - a.puntos) : res;
}
