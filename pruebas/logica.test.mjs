import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  VERSION, SABER_PRO, MODULOS, ORDEN_MODULOS, GENERICOS, COMBINACIONES, LETRAS, PUNTAJE, PREFIJOS,
  armarSaberPro, armarModulo, armarConcurso, ordenarParaPracticar, calificar, registrarRespuesta, pendientesDeRepaso, enRepaso,
  estadisticas, racha, buscarFichas, fichasPlanas, repartir, sumarDias, hoyISO, INTERVALOS,
  modulosActivos, modulosVisibles, moduloDe, moduloDeId, moduloDeIntento, normalizarPregunta, idBase, semillaDe, esPlantilla,
  crearCatalogo, instanciar, indiceTextos, agruparPorTexto, filtrar, puntajeAproximado, puntajeDesdeProporcion,
  resumenModulo, estimarModulo, puntajeGlobal,
} from "../js/logica.js";
import * as logica from "../js/logica.js";
import { aRegistros, desdeRegistros } from "../js/registros.js";
import { ARCHIVOS, catalogo as catalogoApp, cargarVarios } from "../js/bancos.js";
import { htmlTexto, htmlTabla, htmlGrafico, htmlCuerpo, huecoDe } from "../js/presentacion.js";
import evaluacion from "../js/datos/evaluacion.js";
import intervencion from "../js/datos/intervencion.js";
import evaluacion2, { textos as textosEv2 } from "../js/datos/evaluacion-2.js";
import intervencion2, { textos as textosIv2 } from "../js/datos/intervencion-2.js";
import concursos from "../js/datos/concursos.js";
import normas from "../js/datos/normas.js";
import lecturaA, { textos as textosLa } from "../js/datos/lectura-a.js";
import lecturaB, { textos as textosLb } from "../js/datos/lectura-b.js";
import ciudadanasA from "../js/datos/ciudadanas-a.js";
import ciudadanasB, { textos as textosCb } from "../js/datos/ciudadanas-b.js";
import cuantitativo from "../js/datos/cuantitativo.js";
import inglesA, { textos as textosEa } from "../js/datos/ingles-a.js";
import inglesB, { textos as textosEb } from "../js/datos/ingles-b.js";
import investigacion, { textos as textosIcs } from "../js/datos/investigacion.js";

const BANCO_VIEJO = [...evaluacion, ...intervencion, ...concursos];
const INDICE_VIEJO = new Map(BANCO_VIEJO.map((p) => [p.id, p]));
const cat = crearCatalogo()
  .agregar(evaluacion).agregar(intervencion).agregar(evaluacion2, textosEv2).agregar(intervencion2, textosIv2)
  .agregar(concursos).agregar(lecturaA, textosLa).agregar(lecturaB, textosLb).agregar(ciudadanasA).agregar(ciudadanasB, textosCb)
  .agregar(cuantitativo).agregar(inglesA, textosEa).agregar(inglesB, textosEb).agregar(investigacion, textosIcs);
const TODAS = cat.todas();
const OPCIONES_EN = { 1: 8, 2: 3, 3: 3, 4: 3, 5: 3, 6: 4, 7: 4 };
const nOpciones = (p) => (moduloDe(p) === "en" ? OPCIONES_EN[p.afirmacion] : 4);

// ---------- bancos ----------
test("los bancos de psicología y concursos (0.2.0) siguen bien formados", () => {
  assert.equal(INDICE_VIEJO.size, BANCO_VIEJO.length, "ids repetidos");
  const idsNormas = new Set(normas.map((n) => n.id));
  for (const p of BANCO_VIEJO) {
    assert.equal(p.opciones.length, 4, p.id);
    assert.equal(p.porQueNo[p.correcta], null, p.id);
    assert.ok(p.explicacion.length > 30, p.id);
    for (const n of p.normas || []) assert.ok(idsNormas.has(n), `${p.id} cita norma desconocida ${n}`);
    if (p.modo === "saberpro") assert.ok(["1.1", "1.2", "1.3", "2.1", "2.2"].includes(p.evidencia), p.id);
    else assert.ok(["ICBF", "Medicina Legal", "General"].includes(p.entidad), p.id);
  }
});

test("todos los bancos: ids únicos, módulo conocido, textos compartidos existentes y opciones variables", () => {
  const ids = TODAS.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length, "ids repetidos entre bancos");
  for (const p of TODAS) {
    assert.ok(!p.id.includes("~"), `${p.id} no puede llevar ~`);
    const m = moduloDe(p);
    assert.ok(m === "cnsc" || MODULOS[m], `${p.id}: módulo ${m}`);
    assert.equal(moduloDeId(p.id), m, `${p.id}: el prefijo debe decir su módulo (${m})`);
    if (p.textoId) assert.ok(cat.texto(p.textoId), `${p.id}: texto ${p.textoId} no existe`);
    if (esPlantilla(p)) continue;
    assert.equal(p.opciones.length, nOpciones(p), `${p.id}: opciones`);
    assert.ok(p.correcta >= 0 && p.correcta < p.opciones.length, p.id);
    assert.equal(p.porQueNo.length, p.opciones.length, p.id);
  }
  // inglés parte 1 trae 8 opciones; partes 2 a 5, 3; partes 6 y 7, 4
  const en = cat.banco("en");
  for (const [parte, n] of Object.entries(OPCIONES_EN)) assert.ok(en.some((p) => String(p.afirmacion) === parte && p.opciones.length === n), `inglés parte ${parte}`);
});

test("cada archivo de bancos.js existe, y el service worker guarda todos los bancos y archivos nuevos", () => {
  const sw = fs.readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes(`"saber-v${VERSION}"`), "caché del service worker con la versión");
  for (const lista of Object.values(ARCHIVOS)) for (const a of lista) {
    assert.ok(fs.existsSync(new URL(`../js/datos/${a}.js`, import.meta.url)), a);
    assert.ok(sw.includes(`"js/datos/${a}.js"`), `sw.js no guarda ${a}`);
  }
  for (const f of ["js/bancos.js", "js/presentacion.js", "js/datos/rc-ayudas.js", "js/datos/normas.js", "js/app.js", "js/logica.js", "js/registros.js"]) assert.ok(sw.includes(`"${f}"`), f);
  const pkg = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.version, VERSION);
  assert.equal(VERSION, "0.5.0");
  const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.ok(!html.includes("?v=0.2.0") && html.includes(`js/app.js?v=${VERSION}`), "index.html pide la versión nueva");
});

test("el normograma tiene las seis normas con fichas prácticas", () => {
  assert.deepEqual(normas.map((n) => n.id).sort(), ["ley1090", "ley1098", "ley1616", "res1995", "res2764", "res8430"]);
  const fichas = fichasPlanas(normas);
  assert.equal(new Set(fichas.map((f) => f.id)).size, fichas.length, "ids de fichas repetidos");
  for (const f of fichas) assert.ok(f.practica && f.dice && f.ref, f.id);
});

// ---------- MODULOS ----------
test("MODULOS: configuración de cada módulo", () => {
  const esperado = { lc: [30, 50], rc: [30, 50], cc: [30, 50], en: [45, 60], app: [50, 90], ics: [50, 90] };
  for (const [m, [n, min]] of Object.entries(esperado)) {
    const c = MODULOS[m];
    assert.equal(c.id, m);
    assert.equal(c.n, n, `${m}.n`);
    assert.equal(c.minutos, min, `${m}.minutos`);
    assert.ok(c.nombre && c.corto && c.descripcion, m);
    const pesos = Object.values(c.afirmaciones).map((a) => a.peso);
    assert.equal(pesos.reduce((a, b) => a + b, 0), 100, `${m}: los pesos suman 100`);
    for (const a of Object.values(c.afirmaciones)) assert.ok(a.nombre && a.descripcion, m);
  }
  assert.deepEqual(Object.values(MODULOS.lc.afirmaciones).map((a) => a.peso), [26, 40, 34]);
  assert.deepEqual(Object.values(MODULOS.rc.afirmaciones).map((a) => a.peso), [33, 33, 34]);
  assert.deepEqual(Object.values(MODULOS.cc.afirmaciones).map((a) => a.peso), [30, 20, 30, 20]);
  assert.deepEqual(Object.values(MODULOS.en.afirmaciones).map((a) => a.peso), [11, 11, 11, 18, 16, 11, 22]);
  assert.deepEqual(Object.values(MODULOS.ics.afirmaciones).map((a) => a.peso), [30, 30, 20, 20]);
  assert.ok(Object.values(MODULOS.ics.afirmaciones).every((a) => a.evidencias));
  assert.deepEqual(Object.values(MODULOS.app.afirmaciones).map((a) => a.peso), [60, 40]);
  assert.equal(MODULOS.app.afirmaciones[1].nombre, SABER_PRO.afirmaciones[1]);
  assert.equal(MODULOS.ics.tipo, "especifico");
  assert.ok(MODULOS.ics.opcional);
  assert.deepEqual(GENERICOS, ["lc", "rc", "cc", "en", "ce"]);
  // Comunicación escrita existe en la lista (para agregarla después) pero no está activa.
  assert.ok(ORDEN_MODULOS.includes("ce") && !modulosActivos().includes("ce"));
  assert.deepEqual(modulosActivos(), ["lc", "rc", "cc", "en", "app", "ics"]);
  assert.ok(!JSON.stringify(MODULOS).includes("—"), "sin guiones largos en textos de interfaz");
});

test("combinaciones de módulos específicos", () => {
  assert.deepEqual(Object.keys(COMBINACIONES), ["17", "18", "19"]);
  assert.ok(modulosVisibles("").includes("ics"), "sin elegir: ICS visible");
  assert.ok(modulosVisibles("17").includes("ics"));
  assert.ok(!modulosVisibles("19").includes("ics"), "19: ICS oculto");
  assert.ok(!modulosVisibles("18").includes("ics"));
  for (const c of ["", "17", "18", "19"]) for (const m of ["lc", "rc", "cc", "en", "app"]) assert.ok(modulosVisibles(c).includes(m));
});

// ---------- normalización ----------
test("normalización: módulo de ítems e intentos viejos y por prefijo", () => {
  assert.equal(moduloDe(evaluacion[0]), "app");
  assert.equal(moduloDe(concursos[0]), "cnsc");
  assert.equal(normalizarPregunta(evaluacion[0]).modulo, "app");
  assert.equal(normalizarPregunta(concursos[0]).modulo, "cnsc");
  assert.equal(evaluacion[0].modulo, undefined, "no se modifica el banco");
  assert.equal(cat.get(evaluacion[0].id).modulo, "app");
  assert.equal(moduloDeId("rc-007~123"), "rc");
  assert.equal(moduloDeId("ev2-001"), "app");
  assert.equal(moduloDeId("iv2-001"), "app");
  assert.equal(moduloDeId("zz-1"), null);
  assert.equal(moduloDeIntento({ modo: "saberpro" }), "app");
  assert.equal(moduloDeIntento({ modo: "cnsc" }), "cnsc");
  assert.equal(moduloDeIntento({ modo: "generico", modulo: "lc" }), "lc");
  assert.equal(moduloDeIntento({ modo: "repaso" }), null);
  for (const pre of Object.keys(PREFIJOS)) assert.ok(PREFIJOS[pre]);
});

test("índice de textos compartidos y agrupación", () => {
  const idx = indiceTextos(textosLa, textosLb);
  assert.equal(idx.size, textosLa.length + textosLb.length);
  const grupos = agruparPorTexto(cat.banco("lc"));
  const conTexto = grupos.filter((g) => g.textoId);
  assert.ok(conTexto.length >= 20);
  for (const g of conTexto) assert.ok(g.preguntas.every((p) => p.textoId === g.textoId));
});

// ---------- armado ----------
const juntas = (ids, get = (id) => cat.get(id)) => {
  const t = ids.map((id) => get(id).textoId);
  const orden = t.filter((x, i) => x && x !== t[i - 1]);
  return new Set(orden).size === orden.length;
};
test("repartir conserva el total", () => {
  assert.deepEqual({ ...repartir(50, { 1: 0.6, 2: 0.4 }) }, { 1: 30, 2: 20 });
  assert.equal(Object.values(repartir(20, { "1.1": 22, "1.2": 24, "1.3": 20 })).reduce((a, b) => a + b, 0), 20);
});

test("simulacro Saber Pro (psicología): 60/40, sin repetir, casos juntos", () => {
  for (const semilla of [7, 8, 9]) {
    const ids = armarSaberPro(cat.banco("app"), { semilla });
    assert.equal(ids.length, 50);
    assert.equal(new Set(ids).size, 50);
    const ps = ids.map((id) => cat.get(id));
    assert.ok(ps.every((p) => moduloDe(p) === "app"));
    const af1 = ps.filter((p) => p.afirmacion === 1).length;
    assert.ok(Math.abs(af1 - 30) <= 2, `afirmación 1: ${af1}`);
    assert.ok(juntas(ids), "casos compartidos juntos");
  }
  // con el banco viejo solo, el reparto exacto se mantiene
  const viejo = armarSaberPro(BANCO_VIEJO, { semilla: 7 }).map((id) => INDICE_VIEJO.get(id));
  assert.equal(viejo.filter((p) => p.afirmacion === 1).length, 30);
  assert.equal(viejo.filter((p) => p.afirmacion === 2).length, 20);
  const mini = armarSaberPro(BANCO_VIEJO, { n: 20, semilla: 3 }).map((id) => INDICE_VIEJO.get(id));
  assert.equal(mini.filter((p) => p.afirmacion === 1).length, 12);
});

test("armarModulo: n exacto, reparto por afirmación y textos completos y juntos", () => {
  for (const m of ["lc", "rc", "cc", "en", "ics"]) {
    for (const semilla of [1, 2, 3, 4, 5]) {
      const ids = armarModulo(cat.banco(m), m, { semilla });
      const n = MODULOS[m].n;
      assert.equal(ids.length, n, `${m} semilla ${semilla}`);
      assert.equal(new Set(ids.map(idBase)).size, n, `${m}: sin repetir`);
      assert.ok(juntas(ids), `${m}: textos juntos`);
      const ps = ids.map((id) => cat.get(id));
      assert.ok(ps.every((p) => moduloDe(p) === m && p.opciones));
      // reparto cercano al de los pesos (los textos compartidos obligan a aproximar)
      const pesos = Object.fromEntries(Object.entries(MODULOS[m].afirmaciones).map(([k, a]) => [k, a.peso]));
      const ideal = repartir(n, pesos);
      for (const [k, v] of Object.entries(ideal)) {
        const real = ps.filter((p) => String(p.afirmacion) === k).length;
        assert.ok(Math.abs(real - v) <= Math.max(3, Math.ceil(n * 0.1)), `${m} af ${k}: ${real} vs ${v}`);
      }
      // los textos elegidos llevan casi todas sus preguntas (a lo sumo uno queda recortado)
      const porTexto = {};
      for (const p of ps) if (p.textoId) porTexto[p.textoId] = (porTexto[p.textoId] || 0) + 1;
      const recortados = Object.entries(porTexto).filter(([t, k]) => k < cat.banco(m).filter((p) => p.textoId === t).length);
      assert.ok(recortados.length <= 1, `${m}: textos recortados ${recortados.map(([t]) => t)}`);
    }
  }
  // práctica de 10 con filtro: respeta n
  const diez = armarModulo(cat.banco("lc"), "lc", { n: 10, semilla: 4, filtro: (p) => String(p.afirmacion) === "2" });
  assert.equal(diez.length, 10);
  assert.ok(diez.every((id) => cat.get(id).afirmacion === 2));
  assert.ok(juntas(diez));
});

test("armar prefiere lo que no has visto", () => {
  const progreso = {};
  for (const id of armarModulo(cat.banco("cc"), "cc", { semilla: 1 })) progreso[idBase(id)] = { vistos: 1, aciertos: 1, fallos: 0, caja: 1 };
  const segundo = armarModulo(cat.banco("cc"), "cc", { semilla: 2, progreso });
  assert.ok(segundo.filter((id) => progreso[idBase(id)]).length < 15);
});

test("el concurso del ICBF trae ICBF y generales", () => {
  const ids = armarConcurso(BANCO_VIEJO, { n: 20, entidad: "ICBF", semilla: 5 });
  assert.equal(ids.length, 20);
  for (const id of ids) assert.ok(["ICBF", "General"].includes(INDICE_VIEJO.get(id).entidad));
});

test("ordenarParaPracticar: textos juntos en el orden del texto; plantillas con semilla", () => {
  const ps = cat.banco("en").slice(0, 30);
  const ids = ordenarParaPracticar(ps, { semilla: 3 });
  assert.equal(ids.length, 30);
  assert.ok(juntas(ids));
  const rc = ordenarParaPracticar(cat.banco("rc").slice(0, 5), { semilla: 3 });
  assert.ok(rc.every((id) => /^rc-\d+~\d+$/.test(id)));
});

test("filtrar por módulo, categoría y texto", () => {
  assert.ok(filtrar(TODAS, { modulo: "cc", categoria: "derechos" }).every((p) => p.modulo === "cc" && p.categoria === "derechos"));
  const t = cat.banco("lc").find((p) => p.textoId).textoId;
  assert.ok(filtrar(TODAS, { textoId: t }).every((p) => p.textoId === t));
});

// ---------- opciones variables ----------
test("opciones variables: letras A a H y calificación con 3, 4 y 8 opciones", () => {
  assert.deepEqual(LETRAS, ["A", "B", "C", "D", "E", "F", "G", "H"]);
  const p8 = cat.banco("en").find((p) => p.opciones.length === 8);
  const p3 = cat.banco("en").find((p) => p.opciones.length === 3);
  const r = calificar({ preguntas: [p8.id, p3.id], respuestas: { [p8.id]: p8.correcta, [p3.id]: (p3.correcta + 1) % 3 } }, cat);
  assert.equal(r.aciertos, 1);
  assert.equal(r.total, 2);
  assert.equal(r.modulo, "en");
  assert.ok(p8.correcta < 8 && LETRAS[p8.correcta]);
});

// ---------- cuantitativo ----------
test("cuantitativo: instancias deterministas desde la semilla", () => {
  for (const pl of cat.banco("rc")) {
    assert.ok(esPlantilla(pl), pl.id);
    for (const s of [1, 77, 123456789]) {
      const a = instanciar(pl, s), b = instanciar(pl, s);
      assert.deepEqual(a, b, `${pl.id}~${s}`);
      assert.equal(a.id, `${pl.id}~${s}`);
      assert.equal(a.opciones.length, 4);
      assert.ok(a.correcta >= 0 && a.correcta < 4);
      assert.equal(new Set(a.opciones).size, 4, `${pl.id}~${s}: opciones distintas`);
      assert.equal(a.modulo, "rc");
    }
  }
  const pl = cat.banco("rc")[6];
  const distintas = new Set([1, 2, 3, 4, 5, 6].map((s) => JSON.stringify(instanciar(pl, s).opciones)));
  assert.ok(distintas.size > 1, "semillas distintas dan números distintos");
  // el catálogo arma la instancia y la guarda
  const id = `${pl.id}~42`;
  assert.equal(cat.get(id), cat.get(id));
  assert.equal(cat.get(id).enunciado, instanciar(pl, 42).enunciado);
  assert.ok(cat.has(id));
  assert.equal(idBase(id), pl.id);
  assert.equal(semillaDe(id), 42);
  assert.equal(cat.get("rc-999~1"), undefined);
});

test("cuantitativo: el progreso y las estadísticas se guardan por plantilla", () => {
  const ids = armarModulo(cat.banco("rc"), "rc", { semilla: 11 });
  const intento = { preguntas: ids, respuestas: Object.fromEntries(ids.map((id) => [id, cat.get(id).correcta])) };
  const nota = calificar(intento, cat);
  assert.equal(nota.aciertos, 30);
  assert.equal(nota.puntaje.valor, 240);
  // como lo hace la app al terminar
  const progreso = {};
  for (const id of ids) progreso[idBase(id)] = registrarRespuesta(progreso[idBase(id)], false, "2026-12-12");
  assert.ok(Object.keys(progreso).every((k) => /^rc-\d+$/.test(k)));
  const st = estadisticas(progreso, cat.banco("rc"), { modulo: "rc" });
  assert.equal(st.vistas, 30);
  assert.equal(st.porAfirmacion.reduce((s, x) => s + x.respuestas, 0), 30);
  // el repaso trae la plantilla, y al practicarla vuelve con números nuevos
  const pend = pendientesDeRepaso(progreso, "2026-12-12");
  assert.equal(pend.length, 30);
  const nuevos = ordenarParaPracticar(pend.map((id) => cat.get(id)), { semilla: 99 });
  assert.ok(nuevos.every((id) => /~/.test(id)));
  assert.ok(nuevos.some((id) => !ids.includes(id)));
  assert.deepEqual(resumenModulo(progreso, "rc"), { vistas: 30, respuestas: 30, aciertos: 0, pct: 0 });
});

// ---------- calificar y puntaje ----------
test("calificar por módulo: afirmación, categoría, tema y puntaje", () => {
  const ids = armarModulo(cat.banco("lc"), "lc", { semilla: 9 });
  const respuestas = {};
  ids.slice(0, 20).forEach((id, i) => { const p = cat.get(id); respuestas[id] = i % 2 ? p.correcta : (p.correcta + 1) % p.opciones.length; });
  const r = calificar({ preguntas: ids, respuestas }, cat);
  assert.equal(r.total, 30);
  assert.equal(r.aciertos, 10);
  assert.equal(r.sinResponder, 10);
  assert.equal(r.modulo, "lc");
  assert.equal(r.porAfirmacion.reduce((s, x) => s + x.total, 0), 30);
  assert.ok(r.porAfirmacion.every((x) => MODULOS.lc.afirmaciones[x.clave].nombre === x.nombre));
  assert.ok(r.porCategoria.length >= 2 && r.porCategoria.every((x) => x.nombre === MODULOS.lc.categorias[x.clave]));
  assert.ok(r.porTema.length >= 2);
  assert.ok(r.puntaje.valor >= 100 && r.puntaje.valor <= 240);
  // mezcla de módulos (repaso): claves con el módulo y desglose por módulo
  const mix = calificar({ preguntas: [ids[0], cat.banco("cc")[0].id, evaluacion[0].id], respuestas: {} }, cat);
  assert.equal(mix.modulo, null);
  assert.deepEqual(mix.porModulo.map((x) => x.nombre), ["Lectura crítica", "Competencias ciudadanas", "Análisis de problemáticas psicológicas"]);
  assert.ok(mix.porAfirmacion.every((x) => x.clave.includes(":")));
  assert.equal(mix.puntaje, null);
  // con un Map (como la versión 0.2.0)
  const viejo = armarSaberPro(BANCO_VIEJO, { semilla: 9 });
  const rv = calificar({ preguntas: viejo, respuestas: { [viejo[0]]: INDICE_VIEJO.get(viejo[0]).correcta } }, INDICE_VIEJO);
  assert.equal(rv.total, 50);
  assert.equal(rv.aciertos, 1);
  assert.equal(rv.modulo, "app");
});

test("puntaje aproximado 0 a 300 ponderado por afirmación", () => {
  assert.equal(puntajeDesdeProporcion(0), 100);
  assert.equal(puntajeDesdeProporcion(1), 240);
  assert.equal(puntajeDesdeProporcion(0.5), 170);
  assert.equal(puntajeDesdeProporcion(5), 300);
  assert.equal(puntajeDesdeProporcion(-5), 0);
  // lc: afirmación 2 pesa 40 %
  const p = puntajeAproximado([{ clave: "1", total: 10, aciertos: 10 }, { clave: "2", total: 10, aciertos: 0 }, { clave: "3", total: 10, aciertos: 10 }], "lc");
  assert.equal(p.valor, Math.round(100 + 140 * 0.6));
  assert.equal(puntajeAproximado([], "lc"), null);
  assert.match(PUNTAJE.aviso, /no es el puntaje oficial/);
  assert.match(PUNTAJE.explicacion, /ICFES/);
});

test("estimación por módulo y puntaje global (solo genéricos con datos)", () => {
  const intentos = [
    { tipo: "simulacro", modo: "generico", modulo: "lc", aciertos: 15, total: 30, fin: 1, puntaje: 170 },
    { tipo: "simulacro", modo: "generico", modulo: "lc", aciertos: 30, total: 30, fin: 2 },
    { tipo: "simulacro", modo: "saberpro", aciertos: 25, total: 50, fin: 3 },
    { tipo: "practica", modo: "generico", modulo: "rc", aciertos: 10, total: 10, fin: 4 },
  ];
  assert.equal(estimarModulo("lc", { intentos }).valor, Math.round((170 + 240) / 2));
  assert.equal(estimarModulo("app", { intentos }).valor, 170);
  assert.equal(estimarModulo("rc", { intentos }), null);
  const progreso = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [`cc-${i}`, { vistos: 1, aciertos: i % 2, fallos: 1 - (i % 2), caja: 0 }]));
  assert.equal(estimarModulo("cc", { intentos, progreso }).fuente, "practica");
  const est = { lc: estimarModulo("lc", { intentos }), cc: estimarModulo("cc", { intentos, progreso }), app: estimarModulo("app", { intentos }) };
  const g = puntajeGlobal(est);
  assert.deepEqual(g.con, ["lc", "cc"]);
  assert.deepEqual(g.faltan, ["rc", "en", "ce"]);
  assert.equal(g.valor, Math.round((est.lc.valor + est.cc.valor) / 2));
  assert.equal(puntajeGlobal({}).valor, null);
});

// ---------- repaso, estadísticas, racha, normas ----------
test("repaso espaciado (Leitner) con todos los módulos y sin índice", () => {
  const hoy = "2026-12-12";
  let e = registrarRespuesta(undefined, false, hoy);
  assert.equal(e.caja, 0);
  assert.equal(e.proxima, hoy);
  e = registrarRespuesta(e, true, hoy);
  assert.equal(e.caja, 1);
  assert.equal(e.proxima, sumarDias(hoy, INTERVALOS[1]));
  const id = BANCO_VIEJO[0].id;
  assert.deepEqual(pendientesDeRepaso({ [id]: e }, hoy, INDICE_VIEJO), []);
  assert.deepEqual(pendientesDeRepaso({ [id]: e }, sumarDias(hoy, 1), INDICE_VIEJO), [id]);
  e = registrarRespuesta(e, false, hoy);
  assert.equal(e.caja, 0);
  const lc = cat.banco("lc")[0].id;
  const progreso = { "ev-001": e, "rc-007": e, [lc]: e, "zz-1": e, "en-a-001": { ...e, fallos: 0 } };
  assert.equal(pendientesDeRepaso(progreso, hoy).length, 4, "sin índice cuenta por progreso");
  assert.deepEqual(pendientesDeRepaso(progreso, hoy, cat).sort(), ["ev-001", lc, "rc-007"].sort(), "con el catálogo: plantillas incluidas");
  assert.equal(enRepaso(progreso, cat).length, 3);
});

test("estadísticas y temas débiles", () => {
  const p1 = evaluacion[0], p2 = evaluacion[1];
  const prog = { [p1.id]: { vistos: 2, aciertos: 0, fallos: 2, caja: 0 }, [p2.id]: { vistos: 1, aciertos: 1, fallos: 0, caja: 3 } };
  const st = estadisticas(prog, BANCO_VIEJO);
  assert.equal(st.vistas, 2);
  assert.equal(st.respuestas, 3);
  assert.equal(st.dominadas, 1);
  assert.ok(st.temasDebiles.some((t) => t.nombre === p1.tema));
  assert.equal(st.porAfirmacion.length, 2);
  assert.equal(estadisticas(prog, cat.banco("app"), { modulo: "app" }).vistas, 2);
});

test("racha de días", () => {
  assert.equal(racha(["2026-12-10", "2026-12-11", "2026-12-12"], "2026-12-12"), 3);
  assert.equal(racha(["2026-12-10", "2026-12-11"], "2026-12-12"), 2);
  assert.equal(racha(["2026-12-09"], "2026-12-12"), 0);
});

test("buscador del normograma", () => {
  const secreto = buscarFichas(normas, { texto: "secreto profesional" });
  assert.equal(secreto[0].normaId, "ley1090");
  assert.ok(buscarFichas(normas, { texto: "historia clinica" }).some((f) => f.normaId === "res1995"));
  assert.deepEqual(buscarFichas(normas, { texto: "zzzqqq" }), []);
});

// ---------- compatibilidad con Inicio y con los datos guardados ----------
test("compatibilidad: lo que importa Inicio no cambia", () => {
  for (const f of ["hoyISO", "pendientesDeRepaso", "racha", "fichasPlanas"]) assert.equal(typeof logica[f], "function", f);
  assert.equal(typeof desdeRegistros, "function");
  assert.equal(hoyISO(new Date(2026, 11, 3)), "2026-12-03");
  const fichas = fichasPlanas(normas);
  assert.ok(fichas.length > 10 && fichas.every((f) => f.id && f.normaId && f.tema));
  // Inicio lee intentos con tipo "simulacro" y modo "saberpro" para psicología, y ajustes.meta.
  const d = {
    esquema: 1, ajustes: { minutos: 80, meta: 75, estilo: "panel", combinacion: "17" },
    intentos: [
      { id: "a1", tipo: "simulacro", modo: "saberpro", modulo: "app", preguntas: ["ev-001"], respuestas: { "ev-001": 2 }, inicio: 1, fin: 2, aciertos: 0, total: 1 },
      { id: "a2", tipo: "simulacro", modo: "generico", modulo: "rc", preguntas: ["rc-007~5"], respuestas: { "rc-007~5": 1 }, inicio: 3, fin: 4, aciertos: 1, total: 1, puntaje: 240 },
    ],
    progreso: { "ev-001": { caja: 0, vistos: 1, aciertos: 0, fallos: 1, proxima: "2026-12-12" }, "rc-007": { caja: 0, vistos: 1, aciertos: 0, fallos: 1, proxima: "2026-12-12" } },
    favoritas: ["f1"],
  };
  const r = aRegistros(d);
  assert.ok(r.every((x) => x.col && x.id));
  assert.deepEqual(desdeRegistros(r), { ...d, ensayos: [], jornadas: [] }); // 0.4.0 suma la colección de ensayos; Inicio no la lee
  const vuelta = desdeRegistros(r);
  assert.equal(vuelta.intentos.filter((i) => i.tipo === "simulacro" && i.modo === "saberpro").length, 1, "Inicio solo ve los de psicología como saberpro");
  assert.equal(vuelta.ajustes.meta, 75);
  assert.deepEqual(pendientesDeRepaso(vuelta.progreso, "2026-12-12").sort(), ["ev-001", "rc-007"]);
});

test("datos guardados por la versión 0.2.0 se leen sin migrar", () => {
  const viejo = [
    { col: "ajustes", id: "general", minutos: 90, meta: 70, updatedAt: 1, dev: "x" },
    { col: "intentos", id: "i1", tipo: "simulacro", modo: "saberpro", titulo: "Simulacro Saber Pro", preguntas: ["ev-001", "in-001"], respuestas: { "ev-001": 2 }, inicio: 1, fin: 2, aciertos: 1, total: 2, updatedAt: 1 },
    { col: "progreso", id: "ev-001", caja: 1, vistos: 1, aciertos: 1, fallos: 0, proxima: "2026-12-20", updatedAt: 1 },
  ];
  const d = desdeRegistros(viejo);
  const i = d.intentos[0];
  assert.equal(moduloDeIntento(i), "app");
  const nota = calificar(i, cat);
  assert.equal(nota.total, 2);
  assert.equal(nota.modulo, "app");
  assert.ok(nota.puntaje);
  assert.equal(estimarModulo("app", d), null, "un intento de 2 preguntas no estima puntaje");
  assert.equal(resumenModulo(d.progreso, "app").vistas, 1);
});

// ---------- presentación ----------
test("presentación: párrafos, huecos, viñetas, tablas y gráficas", () => {
  const h = htmlCuerpo("Uno (1) ____ dos.\n\nTres (2) ____.", { huecoActual: "2" });
  assert.equal((h.match(/<p>/g) || []).length, 2);
  assert.match(h, /class="hueco" data-hueco="1"/);
  assert.match(h, /class="hueco actual" data-hueco="2"/);
  assert.equal(huecoDe("Gap (3)"), "3");
  const comic = textosLb.find((t) => /Viñeta\s+1/.test(t.cuerpo || ""));
  assert.ok(comic, "hay una historieta en lectura-b");
  assert.match(htmlTexto(comic), /<figure class="vineta">/);
  for (const t of [...textosLa, ...textosLb, ...textosCb, ...textosEa, ...textosEb, ...textosIcs, ...textosEv2, ...textosIv2]) {
    const html = htmlTexto(t);
    assert.ok(html.length > 50, t.id);
    assert.ok(!/<script/i.test(html), t.id);
  }
  const conTabla = [...textosLb, ...textosIcs].find((t) => t.tabla);
  assert.match(htmlTabla(conTabla.tabla), /<caption>.*<\/caption>/s);
  assert.match(htmlTabla(conTabla.tabla), /scope="col"/);
  const graficos = [...textosLb.filter((t) => t.grafico).map((t) => t.grafico), ...cat.banco("rc").map((pl) => instanciar(pl, 5).grafico).filter(Boolean)];
  assert.ok(graficos.some((g) => g.tipo === "torta") && graficos.some((g) => g.tipo === "lineas") && graficos.some((g) => g.series.length > 1));
  for (const g of graficos) {
    const svg = htmlGrafico(g);
    assert.match(svg, /<svg[^>]+role="img"/);
    assert.match(svg, /<title id=/);
    assert.match(svg, /<desc id=/);
    assert.match(svg, /Ver los datos en una tabla/);
    assert.ok(!/(fill|stroke)="#/i.test(svg) && !/#[0-9a-f]{6}\b/i.test(svg), "la gráfica no usa colores fijos");
    if (g.series.length > 1 && g.tipo !== "torta") assert.match(svg, /grafico-leyenda/);
  }
});

test("bancos.js carga cada módulo una sola vez y llena el catálogo", async () => {
  const a = cargarVarios(["lc", "rc"]);
  const b = cargarVarios(["lc"]);
  await Promise.all([a, b]);
  assert.equal(catalogoApp.banco("lc").length, lecturaA.length + lecturaB.length);
  assert.equal(catalogoApp.banco("rc").length, cuantitativo.length);
  assert.ok(catalogoApp.texto(textosLa[0].id));
  assert.equal(catalogoApp.banco("en").length, 0, "inglés no se carga hasta que se pide");
});
