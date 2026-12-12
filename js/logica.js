// Saber · lógica pura (sin DOM): armar simulacros, calificar, repaso espaciado, estadísticas y buscador de normas.
// Inicio y las pruebas la importan directamente, así que aquí no se toca document ni localStorage.

export const VERSION = "0.1.0";

// Módulo «Análisis de problemáticas psicológicas» (guía ICFES Saber Pro 2025-2):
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
export const LETRAS = ["A", "B", "C", "D"];

// Cajas de Leitner: días hasta volver a ver una pregunta según su caja.
export const INTERVALOS = [0, 1, 3, 7, 16, 35];
export const CAJA_MAX = INTERVALOS.length - 1;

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

// Generador pseudoaleatorio con semilla (para que un simulacro se pueda rearmar igual en las pruebas).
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

// ---------- armar ----------
// Toma `cuantas` preguntas de `grupo`, prefiriendo las que menos has visto y las que fallaste.
function elegir(grupo, cuantas, progreso, rnd) {
  const peso = (p) => {
    const e = progreso[p.id];
    if (!e) return 0;               // nunca vista: primero
    return e.vistos * 2 - e.fallos;  // vista muchas veces y sin fallos: al final
  };
  const orden = barajar(grupo, rnd).sort((a, b) => peso(a) - peso(b));
  return orden.slice(0, cuantas);
}

// Simulacro Saber Pro con el reparto real (60/40) y, dentro de cada afirmación, proporcional a las evidencias del banco.
export function armarSaberPro(banco, { n = SABER_PRO.preguntas, progreso = {}, semilla, contexto = null } = {}) {
  const rnd = azar(semilla ?? Date.now());
  let pool = banco.filter((p) => p.modo === "saberpro");
  if (contexto) pool = pool.filter((p) => p.contexto === contexto);
  const porAfirmacion = repartir(n, SABER_PRO.reparto);
  const elegidas = [];
  for (const af of ["1", "2"]) {
    const deAf = pool.filter((p) => String(p.afirmacion) === af);
    const cuentas = {};
    for (const p of deAf) cuentas[p.evidencia] = (cuentas[p.evidencia] || 0) + 1;
    const porEv = repartir(Math.min(porAfirmacion[af], deAf.length), cuentas);
    for (const ev of Object.keys(porEv)) elegidas.push(...elegir(deAf.filter((p) => p.evidencia === ev), porEv[ev], progreso, rnd));
  }
  // Si el banco filtrado no alcanza, completa con lo que quede.
  if (elegidas.length < n) {
    const ya = new Set(elegidas.map((p) => p.id));
    elegidas.push(...elegir(pool.filter((p) => !ya.has(p.id)), n - elegidas.length, progreso, rnd));
  }
  return barajar(elegidas, rnd).map((p) => p.id);
}

export function armarConcurso(banco, { n = 30, entidad = null, componente = null, progreso = {}, semilla } = {}) {
  const rnd = azar(semilla ?? Date.now());
  let pool = banco.filter((p) => p.modo === "cnsc");
  // Un concurso de ICBF o Medicina Legal también trae preguntas generales (ética, atención al ciudadano, trabajo en equipo).
  if (entidad) pool = pool.filter((p) => p.entidad === entidad || (entidad !== "General" && p.entidad === "General"));
  if (componente) pool = pool.filter((p) => p.componente === componente);
  return barajar(elegir(pool, Math.min(n, pool.length), progreso, rnd), rnd).map((p) => p.id);
}

// Práctica libre con filtros. Devuelve ids.
export function filtrar(banco, { modo, afirmacion, evidencia, contexto, entidad, componente, tema, texto } = {}) {
  const q = texto ? normalizar(texto) : "";
  return banco.filter((p) =>
    (!modo || p.modo === modo) &&
    (!afirmacion || String(p.afirmacion) === String(afirmacion)) &&
    (!evidencia || p.evidencia === evidencia) &&
    (!contexto || p.contexto === contexto) &&
    (!entidad || p.entidad === entidad) &&
    (!componente || p.componente === componente) &&
    (!tema || p.tema === tema) &&
    (!q || normalizar(`${p.tema} ${p.caso} ${p.enunciado} ${p.opciones.join(" ")}`).includes(q))
  );
}

// ---------- calificar ----------
// intento: { preguntas: [ids], respuestas: { id: índice } }
export function calificar(intento, indice) {
  const filas = intento.preguntas.map((id) => {
    const p = indice.get(id);
    const r = intento.respuestas?.[id];
    const respondida = r !== undefined && r !== null;
    return { id, p, respuesta: respondida ? r : null, acierto: !!p && respondida && r === p.correcta, respondida };
  }).filter((f) => f.p);
  const aciertos = filas.filter((f) => f.acierto).length;
  const total = filas.length;
  const grupos = (clave, nombre = (k) => k) => {
    const g = {};
    for (const f of filas) {
      const k = clave(f.p);
      if (k === null || k === undefined) continue;
      g[k] ??= { clave: k, nombre: nombre(k), total: 0, aciertos: 0 };
      g[k].total++;
      if (f.acierto) g[k].aciertos++;
    }
    return Object.values(g).map((x) => ({ ...x, pct: x.total ? x.aciertos / x.total : 0 })).sort((a, b) => String(a.clave).localeCompare(String(b.clave)));
  };
  return {
    total, aciertos,
    sinResponder: filas.filter((f) => !f.respondida).length,
    pct: total ? aciertos / total : 0,
    filas,
    porAfirmacion: grupos((p) => p.afirmacion, (k) => SABER_PRO.afirmaciones[k] || k),
    porEvidencia: grupos((p) => p.evidencia, (k) => `${k} · ${SABER_PRO.evidencias[k] || ""}`),
    porContexto: grupos((p) => p.contexto, (k) => CONTEXTOS[k] || k),
    porEntidad: grupos((p) => p.entidad),
    porComponente: grupos((p) => p.componente, (k) => (k === "funcional" ? "Funcional" : k === "comportamental" ? "Comportamental" : k)),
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

// Para repasar: las que fallaste alguna vez (o marcaste) y ya toca verlas.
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
export function estadisticas(progreso, banco) {
  const vistas = banco.filter((p) => progreso[p.id]?.vistos);
  const sum = (lista, k) => lista.reduce((s, p) => s + (progreso[p.id]?.[k] || 0), 0);
  const agrupar = (clave, nombre = (k) => k) => {
    const g = {};
    for (const p of banco) {
      const k = clave(p);
      if (k === null || k === undefined) continue;
      g[k] ??= { clave: k, nombre: nombre(k), banco: 0, vistas: 0, respuestas: 0, aciertos: 0 };
      g[k].banco++;
      const e = progreso[p.id];
      if (e?.vistos) {
        g[k].vistas++;
        g[k].respuestas += e.vistos;
        g[k].aciertos += e.aciertos || 0;
      }
    }
    return Object.values(g).map((x) => ({ ...x, pct: x.respuestas ? x.aciertos / x.respuestas : null }));
  };
  const respuestas = sum(vistas, "vistos");
  const aciertos = sum(vistas, "aciertos");
  const temas = agrupar((p) => p.tema).filter((t) => t.respuestas >= 1);
  return {
    banco: banco.length,
    vistas: vistas.length,
    respuestas, aciertos,
    pct: respuestas ? aciertos / respuestas : null,
    dominadas: banco.filter((p) => (progreso[p.id]?.caja || 0) >= 3).length,
    porAfirmacion: agrupar((p) => (p.modo === "saberpro" ? p.afirmacion : null), (k) => SABER_PRO.afirmaciones[k]),
    porEvidencia: agrupar((p) => p.evidencia, (k) => `${k} · ${SABER_PRO.evidencias[k] || ""}`).sort((a, b) => a.clave.localeCompare(b.clave)),
    porContexto: agrupar((p) => (p.modo === "saberpro" ? p.contexto : null), (k) => CONTEXTOS[k] || k),
    porEntidad: agrupar((p) => p.entidad),
    temasDebiles: temas.filter((t) => t.pct !== null && t.pct < 0.7).sort((a, b) => a.pct - b.pct || b.respuestas - a.respuestas).slice(0, 8),
  };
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
