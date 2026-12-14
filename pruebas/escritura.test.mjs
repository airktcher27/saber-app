// Pruebas del taller de escritura: revisión automática, puntaje por rúbrica y sincronización de ensayos.
import { test } from "node:test";
import assert from "node:assert/strict";
import { revisarEnsayo, contarPalabras, parrafos, oraciones, fragmentosCopiados, conectoresUsados, palabrasVaciasUsadas, tesisProbable, detallesDeForma } from "../js/escritura-analisis.js";
import { puntajeEnsayo, estimarEscritura, estimarModulo, puntajeGlobal } from "../js/logica.js";
import { aRegistros, desdeRegistros } from "../js/registros.js";
import consignas, { ejemplos, conectores, palabrasVacias, rubrica } from "../js/datos/escritura.js";

test("cuenta palabras, párrafos y oraciones", () => {
  assert.equal(contarPalabras("Hola, mundo. ¿Qué tal?"), 4);
  assert.equal(parrafos("Uno.\n\nDos.\nTres.").length, 3);
  assert.equal(oraciones("Primera idea. segunda sin mayúscula. ¿Tercera? Sí.").length, 4);
  assert.equal(oraciones("Lo dijo el Dr. Pérez en la clase. Luego salió.").length, 2);
});

test("encuentra frases copiadas del contexto", () => {
  const ctxt = "Una encuesta interna encontró que seis de cada diez estudiantes ya usan estas herramientas.";
  const copia = fragmentosCopiados("Según los datos, seis de cada diez estudiantes ya usan estas herramientas, y eso preocupa.", ctxt);
  assert.equal(copia.length, 1);
  assert.match(copia[0], /seis de cada diez estudiantes ya usan estas herramientas/);
  assert.deepEqual(fragmentosCopiados("Más de la mitad de los estudiantes las usan.", ctxt), []);
});

test("conectores y muletillas", () => {
  const t = "Además, el plan falla. Sin embargo, tiene virtudes. Como llueve, no salimos. Es tan alto como su padre.";
  const u = conectoresUsados(t, conectores);
  assert.ok(u["añadir"].some((x) => x.conector.startsWith("además")));
  assert.ok(u.contrastar.some((x) => x.conector.startsWith("sin embargo")));
  assert.deepEqual(u.causa.filter((x) => x.conector === "como"), [{ conector: "como", veces: 1 }]);
  const v = palabrasVaciasUsadas("Hoy en día obviamente es un tema. Pues sí, la cosa es así.", palabrasVacias);
  const nombres = v.map((x) => x.expresion);
  assert.ok(nombres.includes("hoy en día") && nombres.includes("obviamente"));
  assert.ok(nombres.some((n) => n.startsWith("pues")));
  assert.ok(!nombres.includes("cosa"), "«cosa» solo avisa si se repite");
});

test("tesis y detalles de forma", () => {
  assert.equal(tesisProbable("El tema es viejo.\n\nPor eso considero que debe permitirse con reglas. Además, ayuda."), "Por eso considero que debe permitirse con reglas.");
  assert.equal(tesisProbable("Un cuento sobre un perro que corre."), null);
  const f = detallesDeForma("Es de de verdad. sin embargo sigue ¿por qué. ");
  const tipos = f.map((x) => x.tipo);
  for (const t of ["repetida", "interrogacion", "mayuscula", "sin-embargo"]) assert.ok(tipos.includes(t), t);
});

test("la revisión distingue el ejemplo alto del bajo", () => {
  const mirar = (e) => {
    const c = consignas.find((x) => x.id === e.consignaId);
    return revisarEnsayo(e.texto, c, { conectores, palabrasVacias }).senales.filter((s) => s.estado === "mirar").map((s) => s.id);
  };
  const alto = mirar(ejemplos.find((e) => e.nivel === "alto"));
  const bajo = mirar(ejemplos.find((e) => e.nivel === "bajo"));
  assert.ok(bajo.length > alto.length);
  for (const id of ["tesis", "copia", "vacias"]) assert.ok(bajo.includes(id) && !alto.includes(id), id);
});

test("puntaje del ensayo con la rúbrica", () => {
  assert.equal(puntajeEnsayo(null), null);
  assert.equal(puntajeEnsayo({ pertinente: true, planteamiento: 2 }), null);
  assert.equal(puntajeEnsayo({ pertinente: false }).valor, 0);
  assert.equal(puntajeEnsayo({ pertinente: true, planteamiento: 1, organizacion: 1, expresion: 1 }).valor, 100);
  assert.equal(puntajeEnsayo({ pertinente: true, planteamiento: 4, organizacion: 4, expresion: 4 }).valor, 240);
  assert.equal(puntajeEnsayo({ pertinente: true, planteamiento: 3, organizacion: 3, expresion: 3 }).valor, 193);
  assert.deepEqual(rubrica.aspectos.map((a) => a.id), ["planteamiento", "organizacion", "expresion"]);
});

test("escritura entra al puntaje global con los últimos 3 ensayos calificados", () => {
  const ens = (fin, n, estado = "terminado") => ({ id: `e${fin}`, consignaId: "ce-01", fin, estado, autoeval: { pertinente: true, planteamiento: n, organizacion: n, expresion: n } });
  const ensayos = [ens(1, 1), ens(2, 4), ens(3, 4), ens(4, 4), ens(5, 1, "borrador")];
  assert.equal(estimarEscritura(ensayos).valor, 240);
  assert.equal(estimarModulo("ce", { ensayos }).n, 3);
  assert.equal(estimarEscritura([]), null);
  const g = puntajeGlobal({ lc: { valor: 200 }, ce: { valor: 100 } });
  assert.equal(g.valor, 150);
  assert.ok(g.con.includes("ce"));
});

test("los ensayos se sincronizan como registros y vuelven igual", () => {
  const d = { esquema: 1, ajustes: { meta: 70 }, intentos: [], progreso: {}, favoritas: [], ensayos: [{ id: "a1", consignaId: "ce-02", texto: "Hola", inicio: 5, estado: "borrador" }] };
  const r = aRegistros(d);
  assert.ok(r.some((x) => x.col === "ensayos" && x.id === "a1" && x.texto === "Hola"));
  const de = desdeRegistros(r);
  assert.deepEqual(de.ensayos, d.ensayos);
  assert.deepEqual(desdeRegistros(aRegistros({ intentos: [] })).ensayos, []);
});

test("las 24 consignas tienen lo que usa el taller", () => {
  assert.equal(consignas.length, 24);
  for (const c of consignas) {
    assert.ok(c.id && c.titulo && c.consigna && c.contexto && c.tema, c.id);
    assert.ok(c.ideas?.aFavor?.length && c.ideas?.enContra?.length, c.id);
  }
  for (const e of ejemplos) assert.ok(consignas.some((c) => c.id === e.consignaId));
});
