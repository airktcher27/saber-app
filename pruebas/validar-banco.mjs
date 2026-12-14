// Valida un archivo de banco: node pruebas/validar-banco.mjs js/datos/archivo.js [más archivos...]
// Errores (código 1) y avisos de calidad (sesgo de letra correcta, correcta más larga, reparto por afirmación).
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { crearAyudas } from "../js/datos/rc-ayudas.js";

const MODULOS = {
  lc: { afirmaciones: { 1: 26, 2: 40, 3: 34 }, opciones: () => 4, categorias: ["literario-continuo", "informativo-continuo", "literario-discontinuo", "informativo-discontinuo"] },
  cc: { afirmaciones: { 1: 30, 2: 20, 3: 30, 4: 20 }, opciones: () => 4, categorias: ["estado", "diversidad", "derechos", "organizacion", "participacion", "situacion"] },
  en: { afirmaciones: { 1: 11, 2: 11, 3: 11, 4: 18, 5: 16, 6: 11, 7: 22 }, opciones: (p) => ({ 1: 8, 2: 3, 3: 3, 4: 3, 5: 3, 6: 4, 7: 4 })[p.afirmacion] },
  rc: { afirmaciones: { 1: 33, 2: 33, 3: 34 }, opciones: () => 4, categorias: ["estadistica", "geometria", "algebra"] },
  app: { afirmaciones: { 1: 60, 2: 40 }, opciones: () => 4, evidencias: ["1.1", "1.2", "1.3", "2.1", "2.2"] },
  ics: { afirmaciones: { 1: 30, 2: 30, 3: 20, 4: 20 }, opciones: () => 4, evidencias: ["1.1", "1.2", "1.3", "2.1", "2.2", "2.3", "3.1", "3.2", "4.1", "4.2"] },
};
const CONTEXTOS = ["clinico", "educativo", "organizacional", "social", "juridico"];

let errores = 0;
const error = (m) => { errores++; console.log("  ✗ " + m); };
const aviso = (m) => console.log("  ! " + m);

function azar(semilla) {
  let s = semilla >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

function revisarPregunta(p, idTextos, etiqueta = p.id) {
  if (!p.modulo && p.modo === "saberpro") p = { ...p, modulo: "app" };
  const m = MODULOS[p.modulo];
  if (!m) return error(`${etiqueta}: modulo desconocido «${p.modulo}»`);
  if (!(p.afirmacion in m.afirmaciones)) error(`${etiqueta}: afirmacion ${p.afirmacion} no existe en ${p.modulo}`);
  const n = m.opciones(p);
  if (!Array.isArray(p.opciones) || p.opciones.length !== n) error(`${etiqueta}: debe tener ${n} opciones (tiene ${p.opciones?.length})`);
  else {
    if (new Set(p.opciones.map((o) => String(o).trim().toLowerCase())).size !== n) error(`${etiqueta}: opciones repetidas`);
    p.opciones.forEach((o, i) => { if (!String(o).trim()) error(`${etiqueta}: opción ${i} vacía`); });
  }
  if (!Number.isInteger(p.correcta) || p.correcta < 0 || p.correcta >= n) error(`${etiqueta}: correcta fuera de rango`);
  if (!Array.isArray(p.porQueNo) || p.porQueNo.length !== n) error(`${etiqueta}: porQueNo debe tener ${n} elementos`);
  else p.porQueNo.forEach((t, i) => {
    if (i === p.correcta && t !== null) error(`${etiqueta}: porQueNo[${i}] debe ser null (es la correcta)`);
    if (i !== p.correcta && !(typeof t === "string" && t.length > 8)) error(`${etiqueta}: falta porQueNo[${i}]`);
  });
  if (!(p.explicacion && p.explicacion.length > 25)) error(`${etiqueta}: explicacion muy corta`);
  if (!p.enunciado) error(`${etiqueta}: falta enunciado`);
  if (!p.tema && p.modulo !== "rc") error(`${etiqueta}: falta tema`);
  if (p.textoId && !idTextos.has(p.textoId)) error(`${etiqueta}: textoId ${p.textoId} no existe`);
  if (p.modulo !== "rc" && !p.textoId && !p.caso) error(`${etiqueta}: necesita caso o textoId`);
  if (m.categorias && p.modulo !== "rc" && p.categoria && !m.categorias.includes(p.categoria)) error(`${etiqueta}: categoria «${p.categoria}» no válida`);
  if (m.evidencias && !m.evidencias.includes(p.evidencia)) error(`${etiqueta}: evidencia «${p.evidencia}» no válida`);
  if (p.contexto && !CONTEXTOS.includes(p.contexto)) error(`${etiqueta}: contexto «${p.contexto}» no válido`);
  if (p.tabla && !(Array.isArray(p.tabla.columnas) && Array.isArray(p.tabla.filas))) error(`${etiqueta}: tabla mal formada`);
  if (p.grafico && !(Array.isArray(p.grafico.etiquetas) && Array.isArray(p.grafico.series))) error(`${etiqueta}: grafico mal formado`);
  if (p.grafico) for (const s of p.grafico.series) if (s.valores.length !== p.grafico.etiquetas.length || s.valores.some((v) => !Number.isFinite(v))) error(`${etiqueta}: serie «${s.nombre}» no cuadra con las etiquetas o tiene valores no numéricos`);
  const txt = JSON.stringify(p);
  if (/undefined|NaN|Infinity|\[object Object\]/.test(txt)) error(`${etiqueta}: contiene undefined/NaN/Infinity`);
}

for (const archivo of process.argv.slice(2)) {
  console.log(`\n${archivo}`);
  const mod = await import(pathToFileURL(resolve(archivo)).href + `?t=${Date.now()}`);
  const banco = mod.default || [];
  const textos = mod.textos || [];
  const idTextos = new Set(textos.map((t) => t.id));
  const ids = new Set();
  for (const t of textos) {
    if (!t.id || !t.cuerpo && !t.tabla && !t.grafico) error(`texto ${t.id}: falta id o contenido`);
    const palabras = String(t.cuerpo || "").split(/\s+/).filter(Boolean).length;
    if (t.modulo === "lc" && palabras > 520) aviso(`texto ${t.id}: ${palabras} palabras (máximo del ICFES: 500)`);
  }
  const usados = new Set(banco.map((p) => p.textoId).filter(Boolean));
  for (const t of textos) if (!usados.has(t.id)) aviso(`texto ${t.id} sin preguntas`);

  const instancias = [];
  for (const p of banco) {
    if (ids.has(p.id)) error(`id repetido ${p.id}`);
    ids.add(p.id);
    if (typeof p.generar === "function") {
      for (let s = 1; s <= 300; s++) {
        let q;
        try { q = p.generar(crearAyudas(azar(s * 7919))); } catch (e) { error(`${p.id} semilla ${s}: ${e.message}`); break; }
        const inst = { ...q, id: p.id, modulo: "rc", afirmacion: p.afirmacion, tema: p.tema, categoria: p.categoria };
        const antes = errores;
        revisarPregunta(inst, idTextos, `${p.id}#${s}`);
        if (errores > antes) break;
        if (s === 1) instancias.push(inst);
      }
      const a = p.generar(crearAyudas(azar(99))), b = p.generar(crearAyudas(azar(99)));
      if (JSON.stringify(a) !== JSON.stringify(b)) error(`${p.id}: con la misma semilla no da lo mismo`);
      if (!p.tema || !MODULOS.rc.categorias.includes(p.categoria) || !(p.afirmacion in MODULOS.rc.afirmaciones)) error(`${p.id}: tema/categoria/afirmacion de la plantilla`);
    } else { revisarPregunta(p, idTextos); instancias.push(p); }
  }

  // Avisos de calidad
  const n = instancias.length;
  if (!n) continue;
  const letras = {};
  let correctaMasLarga = 0;
  for (const p of instancias) {
    letras[p.correcta] = (letras[p.correcta] || 0) + 1;
    const largos = p.opciones.map((o) => String(o).length);
    if (largos[p.correcta] === Math.max(...largos) && largos.filter((l) => l === largos[p.correcta]).length === 1) correctaMasLarga++;
  }
  console.log(`  ${n} preguntas${textos.length ? ` · ${textos.length} textos` : ""}`);
  console.log(`  posición de la correcta: ${Object.entries(letras).sort().map(([k, v]) => `${"ABCDEFGH"[k]} ${v}`).join(" · ")}`);
  for (const [k, v] of Object.entries(letras)) if (v / n > 0.35 && instancias[0].opciones.length <= 4 && n >= 10) aviso(`la letra ${"ABCDEFGH"[k]} es la correcta en ${Math.round((v / n) * 100)} %`);
  const pctLarga = correctaMasLarga / n;
  console.log(`  la correcta es la opción más larga en ${Math.round(pctLarga * 100)} %`);
  if (pctLarga > 0.4 && n >= 10) aviso("demasiadas veces la correcta es la más larga: iguala el largo de las opciones");
  const porAf = {};
  for (const p of banco) porAf[p.afirmacion] = (porAf[p.afirmacion] || 0) + 1;
  console.log(`  por afirmación/parte: ${Object.entries(porAf).map(([k, v]) => `${k}: ${v}`).join(" · ")}`);
  const dif = {};
  for (const p of banco) dif[p.dificultad] = (dif[p.dificultad] || 0) + 1;
  console.log(`  dificultad: ${Object.entries(dif).map(([k, v]) => `${k}: ${v}`).join(" · ")}`);
}
console.log(errores ? `\n${errores} errores` : "\nSin errores");
process.exit(errores ? 1 : 0);
