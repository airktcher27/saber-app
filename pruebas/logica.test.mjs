import { test } from "node:test";
import assert from "node:assert/strict";
import {
  armarSaberPro, armarConcurso, calificar, registrarRespuesta, pendientesDeRepaso, estadisticas,
  racha, buscarFichas, fichasPlanas, repartir, sumarDias, INTERVALOS,
} from "../js/logica.js";
import { aRegistros, desdeRegistros } from "../js/registros.js";
import evaluacion from "../js/datos/evaluacion.js";
import intervencion from "../js/datos/intervencion.js";
import concursos from "../js/datos/concursos.js";
import normas from "../js/datos/normas.js";

const BANCO = [...evaluacion, ...intervencion, ...concursos];
const INDICE = new Map(BANCO.map((p) => [p.id, p]));

test("el banco está completo y bien formado", () => {
  assert.equal(INDICE.size, BANCO.length, "ids repetidos");
  const idsNormas = new Set(normas.map((n) => n.id));
  for (const p of BANCO) {
    assert.equal(p.opciones.length, 4, p.id);
    assert.ok(p.correcta >= 0 && p.correcta <= 3, p.id);
    assert.equal(p.porQueNo.length, 4, p.id);
    assert.equal(p.porQueNo[p.correcta], null, p.id);
    p.porQueNo.forEach((t, i) => i !== p.correcta && assert.ok(t && t.length > 10, `${p.id} porQueNo ${i}`));
    assert.ok(p.explicacion.length > 30, p.id);
    assert.ok(p.caso && p.enunciado && p.tema, p.id);
    for (const n of p.normas || []) assert.ok(idsNormas.has(n), `${p.id} cita norma desconocida ${n}`);
    if (p.modo === "saberpro") assert.ok(["1.1", "1.2", "1.3", "2.1", "2.2"].includes(p.evidencia), p.id);
    else assert.ok(["ICBF", "Medicina Legal", "General"].includes(p.entidad), p.id);
  }
});

test("el normograma tiene las seis normas con fichas prácticas", () => {
  assert.deepEqual(normas.map((n) => n.id).sort(), ["ley1090", "ley1098", "ley1616", "res1995", "res2764", "res8430"]);
  const fichas = fichasPlanas(normas);
  assert.equal(new Set(fichas.map((f) => f.id)).size, fichas.length, "ids de fichas repetidos");
  for (const f of fichas) assert.ok(f.practica && f.dice && f.ref, f.id);
  for (const n of normas) assert.match(n.fuente, /^https:\/\//);
});

test("repartir conserva el total", () => {
  assert.deepEqual({ ...repartir(50, { 1: 0.6, 2: 0.4 }) }, { 1: 30, 2: 20 });
  assert.equal(Object.values(repartir(20, { "1.1": 22, "1.2": 24, "1.3": 20 })).reduce((a, b) => a + b, 0), 20);
});

test("el simulacro completo respeta el 60/40 y no repite", () => {
  const ids = armarSaberPro(BANCO, { semilla: 7 });
  assert.equal(ids.length, 50);
  assert.equal(new Set(ids).size, 50);
  const ps = ids.map((id) => INDICE.get(id));
  assert.ok(ps.every((p) => p.modo === "saberpro"));
  assert.equal(ps.filter((p) => p.afirmacion === 1).length, 30);
  assert.equal(ps.filter((p) => p.afirmacion === 2).length, 20);
  const mini = armarSaberPro(BANCO, { n: 20, semilla: 3 }).map((id) => INDICE.get(id));
  assert.equal(mini.length, 20);
  assert.equal(mini.filter((p) => p.afirmacion === 1).length, 12);
});

test("el simulacro prefiere lo que no has visto", () => {
  const progreso = {};
  for (const id of armarSaberPro(BANCO, { semilla: 1 })) progreso[id] = { vistos: 1, aciertos: 1, fallos: 0, caja: 1 };
  const segundo = armarSaberPro(BANCO, { semilla: 2, progreso });
  const repetidas = segundo.filter((id) => progreso[id]).length;
  assert.ok(repetidas < 20, `repitió ${repetidas}`);
});

test("el concurso del ICBF trae ICBF y generales", () => {
  const ids = armarConcurso(BANCO, { n: 20, entidad: "ICBF", semilla: 5 });
  assert.equal(ids.length, 20);
  for (const id of ids) assert.ok(["ICBF", "General"].includes(INDICE.get(id).entidad));
  const comp = armarConcurso(BANCO, { n: 99, componente: "comportamental" });
  assert.ok(comp.length > 0 && comp.every((id) => INDICE.get(id).componente === "comportamental"));
});

test("calificar cuenta aciertos y desgloses", () => {
  const ids = armarSaberPro(BANCO, { semilla: 9 });
  const respuestas = {};
  ids.slice(0, 40).forEach((id, i) => (respuestas[id] = i % 2 ? INDICE.get(id).correcta : (INDICE.get(id).correcta + 1) % 4));
  const r = calificar({ preguntas: ids, respuestas }, INDICE);
  assert.equal(r.total, 50);
  assert.equal(r.aciertos, 20);
  assert.equal(r.sinResponder, 10);
  assert.equal(r.porAfirmacion.reduce((s, x) => s + x.total, 0), 50);
});

test("repaso espaciado (Leitner)", () => {
  const hoy = "2026-12-12";
  let e = registrarRespuesta(undefined, false, hoy);
  assert.equal(e.caja, 0);
  assert.equal(e.proxima, hoy);
  e = registrarRespuesta(e, true, hoy);
  assert.equal(e.caja, 1);
  assert.equal(e.proxima, sumarDias(hoy, INTERVALOS[1]));
  const id = BANCO[0].id;
  assert.deepEqual(pendientesDeRepaso({ [id]: e }, hoy, INDICE), []);
  assert.deepEqual(pendientesDeRepaso({ [id]: e }, sumarDias(hoy, 1), INDICE), [id]);
  e = registrarRespuesta(e, false, hoy);
  assert.equal(e.caja, 0);
});

test("estadísticas y temas débiles", () => {
  const p1 = evaluacion[0], p2 = evaluacion[1];
  const prog = { [p1.id]: { vistos: 2, aciertos: 0, fallos: 2, caja: 0 }, [p2.id]: { vistos: 1, aciertos: 1, fallos: 0, caja: 3 } };
  const st = estadisticas(prog, BANCO);
  assert.equal(st.vistas, 2);
  assert.equal(st.respuestas, 3);
  assert.equal(st.dominadas, 1);
  assert.ok(st.temasDebiles.some((t) => t.nombre === p1.tema));
});

test("racha de días", () => {
  assert.equal(racha(["2026-12-10", "2026-12-11", "2026-12-12"], "2026-12-12"), 3);
  assert.equal(racha(["2026-12-10", "2026-12-11"], "2026-12-12"), 2);
  assert.equal(racha(["2026-12-09"], "2026-12-12"), 0);
});

test("buscador del normograma", () => {
  const secreto = buscarFichas(normas, { texto: "secreto profesional" });
  assert.ok(secreto.length > 0);
  assert.equal(secreto[0].normaId, "ley1090");
  const hc = buscarFichas(normas, { texto: "historia clinica" });
  assert.ok(hc.some((f) => f.normaId === "res1995"));
  assert.ok(buscarFichas(normas, { texto: "", norma: "res2764" }).every((f) => f.normaId === "res2764"));
  assert.deepEqual(buscarFichas(normas, { texto: "zzzqqq" }), []);
});

test("registros ida y vuelta", () => {
  const d = {
    esquema: 1, ajustes: { minutos: 80, meta: 75, estilo: "panel" },
    intentos: [{ id: "a1", tipo: "simulacro", modo: "saberpro", preguntas: ["ev-001"], respuestas: { "ev-001": 2 }, inicio: 1, fin: 2, aciertos: 0, total: 1 }],
    progreso: { "ev-001": { caja: 0, vistos: 1, aciertos: 0, fallos: 1, proxima: "2026-12-12" } },
    favoritas: ["f1"],
  };
  const r = aRegistros(d);
  assert.ok(r.every((x) => x.col && x.id));
  assert.deepEqual(desdeRegistros(r), d);
});
