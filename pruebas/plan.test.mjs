import { test } from "node:test";
import assert from "node:assert/strict";
import {
  fase, diasEntre, modulosDelPlan, pesos, rotacion, sesionDelDia, calendario, debilDe, hechoHoy, pasosJornada, estadoJornada, diasDeEstudio,
} from "../js/plan.js";
import { moduloDeIntento, puntajeEnsayo } from "../js/logica.js";

const plan = { fecha: "2027-03-14", minutos: 60, dias: [1, 2, 3, 4, 5, 6], inicio: "2026-12-14" };

test("fases según los días que faltan", () => {
  assert.equal(fase(100).id, "base");
  assert.equal(fase(56).id, "refuerzo");
  assert.equal(fase(21).id, "simulacros");
  assert.equal(fase(2).id, "cierre");
  assert.equal(fase(0).id, "examen");
  assert.equal(fase(-1).id, "pasado");
  assert.equal(diasEntre("2026-12-14", "2027-03-14"), 90);
});

test("módulos del plan según la combinación", () => {
  assert.deepEqual(modulosDelPlan("19"), ["lc", "rc", "cc", "en", "app"]);
  assert.ok(modulosDelPlan("17").includes("ics"));
  assert.ok(modulosDelPlan("").includes("ics"));
  const p = pesos({}, "");
  assert.ok(p.ics < p.lc, "sin combinación, Investigación pesa menos");
  const q = pesos({ lc: { valor: 220 }, rc: { valor: 120 } }, "19");
  assert.ok(q.rc > q.lc, "más peso a lo más flojo");
  assert.ok(q.app > q.cc, "el específico pesa más que un genérico sin datos");
});

test("la rotación reparte según el peso y no repite seguido", () => {
  const orden = rotacion({ a: 2, b: 1, c: 1 }, 39);
  const cuenta = (x) => orden.filter((y) => y === x).length;
  assert.equal(orden.length, 40);
  assert.equal(cuenta("a"), 20);
  assert.equal(cuenta("b"), 10);
  for (let i = 1; i < orden.length; i++) if (orden[i] === orden[i - 1]) assert.equal(orden[i], "a");
});

test("sesión del día: práctica, ensayo semanal, descanso y examen", () => {
  const lunes = sesionDelDia(plan, "2026-12-14", {});
  assert.equal(lunes.fase.id, "base");
  assert.equal(lunes.items[0].tipo, "practica");
  assert.ok(lunes.minutos <= 70);
  const domingo = sesionDelDia(plan, "2026-12-20", {});
  assert.equal(domingo.descanso, true);
  const semana = calendario(plan, "2026-12-14", 7);
  assert.equal(semana.filter((d) => d.items.some((x) => x.tipo === "ensayo")).length, 1, "un ensayo por semana");
  assert.equal(sesionDelDia(plan, "2027-03-14", {}).items[0].tipo, "examen");
  assert.equal(sesionDelDia(plan, "2027-03-13", {}).fase.id, "cierre");
});

test("repaso primero y la afirmación más floja", () => {
  const s = sesionDelDia(plan, "2026-12-14", { pendientes: 6, debiles: { app: { afirmacion: "2", motivo: "flojo", pct: 0.4 } } });
  assert.equal(s.items[0].tipo, "repaso");
  const pr = s.items.find((x) => x.tipo === "practica");
  assert.equal(pr.modulo, "app");
  assert.equal(pr.afirmacion, "2");
  assert.match(pr.porque, /40 %/);
});

test("fase de simulacros: jornada completa una vez por semana y simulacros por módulo", () => {
  const dias = calendario(plan, "2027-02-22", 14, {});
  const jornadas = dias.filter((d) => d.items.some((x) => x.tipo === "jornada"));
  assert.equal(jornadas.length, 2);
  assert.ok(dias.some((d) => d.items.some((x) => x.tipo === "simulacro")));
});

test("días de estudio y afirmación débil", () => {
  assert.equal(diasDeEstudio(plan, "2026-12-14", "2026-12-21"), 6);
  assert.deepEqual(debilDe([
    { clave: 1, respuestas: 10, pct: 0.8, vistas: 5, banco: 20 },
    { clave: 2, respuestas: 8, pct: 0.5, vistas: 4, banco: 20 },
  ]), { afirmacion: "2", motivo: "flojo", pct: 0.5 });
  assert.deepEqual(debilDe([
    { clave: 1, respuestas: 2, pct: 1, vistas: 2, banco: 20 },
    { clave: 3, respuestas: 0, pct: null, vistas: 0, banco: 10 },
  ]), { afirmacion: "3", motivo: "nuevo" });
});

test("hecho hoy", () => {
  const hoy = "2026-12-14";
  const fin = new Date(`${hoy}T15:00:00`).getTime();
  const d = { intentos: [{ modo: "generico", modulo: "lc", total: 8, tipo: "practica", fin }], ensayos: [], jornadas: [] };
  assert.equal(hechoHoy({ tipo: "practica", modulo: "lc", n: 10 }, d, hoy, moduloDeIntento), true);
  assert.equal(hechoHoy({ tipo: "practica", modulo: "rc", n: 10 }, d, hoy, moduloDeIntento), false);
  assert.equal(hechoHoy({ tipo: "simulacro", modulo: "lc" }, d, hoy, moduloDeIntento), false);
  assert.equal(hechoHoy({ tipo: "ensayo" }, { ...d, ensayos: [{ estado: "terminado", fin }] }, hoy, moduloDeIntento), true);
});

test("estado de una jornada completa", () => {
  const j = { id: "j1", inicio: 1, pasos: pasosJornada("17") };
  assert.deepEqual(j.pasos.map((p) => p.m), ["lc", "rc", "cc", "en", "ce", "app", "ics"]);
  assert.deepEqual(pasosJornada("").map((p) => p.m), ["lc", "rc", "cc", "en", "ce", "app"]);
  const intentos = [
    { jornada: "j1", modulo: "lc", tipo: "simulacro", total: 30, aciertos: 21, puntaje: 198, segundos: 2700 },
    { jornada: "j1", modulo: "rc", tipo: "simulacro", total: 30, aciertos: 15, puntaje: 170, segundos: 3000 },
    { jornada: "otra", modulo: "cc", tipo: "simulacro", total: 30, aciertos: 30, puntaje: 240, segundos: 100 },
  ];
  let e = estadoJornada(j, { intentos, ensayos: [] }, puntajeEnsayo);
  assert.equal(e.actual, 2);
  assert.equal(e.siguiente.m, "cc");
  assert.equal(e.global, 184);
  assert.equal(e.sesion1.segundos, 5700);
  assert.equal(e.sesion1.limiteMin, 280);
  assert.equal(e.sesion2.limiteMin, 270);
  const ensayos = [{ jornada: "j1", estado: "terminado", segundos: 2300, autoeval: { pertinente: true, planteamiento: 3, organizacion: 3, expresion: 3 } }];
  e = estadoJornada(j, { intentos, ensayos }, puntajeEnsayo);
  const ce = e.pasos.find((p) => p.m === "ce");
  assert.equal(ce.hecho, true);
  assert.equal(ce.puntaje, 193);
  assert.equal(e.terminada, false);
});
