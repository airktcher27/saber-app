// Saber · plan hasta el examen y simulacro de jornada completa (lógica pura, sin DOM).
// El plan no se guarda día por día: cada sesión se calcula a partir de la fecha, tus ajustes y tus puntajes de hoy,
// así se adapta solo cuando mejoras en un módulo o te quedas atrás en otro.
import { MODULOS, GENERICOS, sumarDias, hoyISO } from "./logica.js";

export const NOMBRES_DIA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
export const DIAS_CORTOS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
export const PLAN_BASE = () => ({ fecha: "", minutos: 60, dias: [1, 2, 3, 4, 5, 6], inicio: "" });

// Sesión 1: los cinco genéricos (4 h 40 min). Sesión 2: el o los específicos (1 h 30 min uno; 4 h 30 min dos o tres).
export const SESIONES = { 1: { minutos: 280, nombre: "Sesión 1 · módulos genéricos" }, 2: { minutos1: 90, minutosVarios: 270, nombre: "Sesión 2 · módulos específicos" } };

const diaSemana = (iso) => new Date(`${iso}T12:00:00`).getDay();
export function diasEntre(desde, hasta) {
  return Math.round((new Date(`${hasta}T12:00:00`) - new Date(`${desde}T12:00:00`)) / 864e5);
}

// Módulos que entran en el plan según la combinación (sin elegir: Investigación entra, con menos peso).
export function modulosDelPlan(combinacion = "") {
  const lista = ["lc", "rc", "cc", "en", "app"];
  if (combinacion === "17") lista.push("ics");
  else if (!combinacion) lista.push("ics");
  return lista;
}

// Peso de cada módulo en la rotación: más tiempo a lo más flojo; lo que no has practicado cuenta como flojo.
export function pesos(estimaciones = {}, combinacion = "") {
  const res = {};
  for (const m of modulosDelPlan(combinacion)) {
    const v = estimaciones[m]?.valor;
    let w = Number.isFinite(v) ? Math.min(1.2, Math.max(0.15, (240 - v) / 140)) + 0.25 : 1.1;
    if (m === "app") w *= 1.25; // el específico pesa en el resultado de tu programa
    if (m === "ics" && !combinacion) w *= 0.5; // opcional mientras no confirmes tu combinación
    res[m] = Math.round(w * 100) / 100;
  }
  return res;
}

// Rotación ponderada suave: reparte los días entre módulos según su peso, sin repetir el mismo dos días seguidos si se puede.
export function rotacion(pesosMod, k) {
  const mods = Object.keys(pesosMod);
  if (!mods.length) return [];
  const total = mods.reduce((s, m) => s + pesosMod[m], 0);
  const actual = Object.fromEntries(mods.map((m) => [m, 0]));
  const orden = [];
  for (let i = 0; i <= k; i++) {
    for (const m of mods) actual[m] += pesosMod[m];
    let mejor = mods[0];
    for (const m of mods) if (actual[m] > actual[mejor]) mejor = m;
    actual[mejor] -= total;
    orden.push(mejor);
  }
  return orden;
}

export function fase(diasRestantes) {
  if (diasRestantes < 0) return { id: "pasado", nombre: "El examen ya pasó" };
  if (diasRestantes === 0) return { id: "examen", nombre: "Hoy es el examen" };
  if (diasRestantes <= 2) return { id: "cierre", nombre: "Cierre", texto: "Repaso ligero y descanso: lo que no sepas hoy no lo vas a aprender a la fuerza." };
  if (diasRestantes <= 21) return { id: "simulacros", nombre: "Simulacros", texto: "Simulacros con tiempo, una jornada completa por semana y repaso de errores." };
  if (diasRestantes <= 56) return { id: "refuerzo", nombre: "Refuerzo", texto: "Más tiempo a tus módulos más flojos y un simulacro por módulo cada cierto tiempo." };
  return { id: "base", nombre: "Base", texto: "Recorrer todos los módulos por afirmación para saber dónde estás." };
}

// Cuántos días de estudio hay desde el inicio del plan hasta la fecha (sin contar la fecha).
export function diasDeEstudio(plan, desde, hasta) {
  let n = 0;
  for (let d = desde; d < hasta; d = sumarDias(d, 1)) if (plan.dias.includes(diaSemana(d))) n++;
  return n;
}

const minPorPregunta = (m) => MODULOS[m].minutos / MODULOS[m].n;
const preguntasPara = (m, min) => Math.max(5, Math.min(40, Math.round(min / minPorPregunta(m) / 5) * 5));

// Bloque de práctica de un módulo: apunta a su afirmación más floja si se conoce.
function bloquePractica(m, min, debil) {
  const n = preguntasPara(m, min);
  const cfg = MODULOS[m];
  const clave = debil?.afirmacion;
  const af = clave && cfg.afirmaciones?.[clave];
  const que = cfg.etiquetaAfirmacion === "Parte" ? "la parte" : "la afirmación";
  return {
    tipo: "practica", modulo: m, minutos: Math.round(n * minPorPregunta(m)), n, afirmacion: af ? String(clave) : "",
    titulo: `${cfg.nombre}: ${n} preguntas${af ? ` de ${que} «${af.nombre}»` : ""}`,
    porque: !af ? "Para cubrir el módulo entero y ver dónde estás."
      : debil.motivo === "flojo" ? `Es donde aciertas menos en ${cfg.nombre}${Number.isFinite(debil.pct) ? ` (${Math.round(debil.pct * 100)} %)` : ""}.`
      : `Es lo que menos has practicado de ${cfg.nombre}.`,
  };
}
function bloqueSimulacro(m, porque) {
  const cfg = MODULOS[m];
  return { tipo: "simulacro", modulo: m, minutos: cfg.minutos, n: cfg.n, titulo: `Simulacro de ${cfg.nombre}`, porque };
}

// Sesión de un día. ctx: { estimaciones, combinacion, pendientes (repaso de hoy), debiles: { m: afirmación }, ultimoSimulacro: { m: fechaISO } }
export function sesionDelDia(plan, fecha, ctx = {}) {
  const hoy = fecha || hoyISO();
  if (!plan?.fecha) return null;
  const restantes = diasEntre(hoy, plan.fecha);
  const f = fase(restantes);
  const base = { fecha: hoy, diasRestantes: restantes, fase: f, items: [], minutos: 0 };
  if (f.id === "pasado") return base;
  if (f.id === "examen") return { ...base, items: [{ tipo: "examen", titulo: "Hoy presentas el Saber Pro", porque: "Revisa tu citación (hora y lugar), lleva tu documento de identidad y llega con tiempo. Nada de estudiar hoy." }] };
  if (!plan.dias.includes(diaSemana(hoy))) return { ...base, descanso: true, items: [{ tipo: "descanso", titulo: "Día libre", porque: "No es día de estudio en tu plan. Descansar también cuenta." }] };

  const M = Math.max(20, Number(plan.minutos) || 60);
  const items = [];
  let resto = M;
  const pend = ctx.pendientes || 0;
  if (pend) {
    const min = Math.min(Math.max(5, Math.round(pend * 1.2)), Math.round(M * 0.3), 20);
    items.push({ tipo: "repaso", minutos: min, n: pend, titulo: `Repaso espaciado (${pend} ${pend === 1 ? "pregunta" : "preguntas"})`, porque: "Las que fallaste y hoy te tocan: así no se te olvidan." });
    resto -= min;
  }

  if (f.id === "cierre") {
    items.push({ tipo: "practica-errores", minutos: Math.min(resto, 30), titulo: "Repasa tus preguntas marcadas y tus errores de los últimos simulacros", porque: "Solo consolidar; nada de temas nuevos." });
    items.push({ tipo: "lectura-taller", minutos: 10, titulo: "Relee la estructura del ensayo y tu mejor ensayo", porque: "Para llegar con el esquema en la cabeza." });
    return { ...base, items, minutos: items.reduce((s, x) => s + (x.minutos || 0), 0) };
  }

  const inicio = plan.inicio && plan.inicio <= hoy ? plan.inicio : hoy;
  const k = diasDeEstudio(plan, inicio, hoy); // índice de este día de estudio
  const porSemana = Math.max(1, plan.dias.length);
  const posSemana = k % porSemana;
  const w = pesos(ctx.estimaciones, ctx.combinacion);
  const orden = rotacion(w, k + 1);

  // Jornada completa: semanal en la fase de simulacros, el último día de estudio de cada semana.
  if (f.id === "simulacros" && posSemana === porSemana - 1) {
    items.push({ tipo: "jornada", minutos: 280, titulo: "Simulacro de jornada completa", porque: "Una vez por semana, con el tiempo real. Si no tienes el día, haz hoy la sesión 1 y mañana la 2." });
    return { ...base, items, minutos: items.reduce((s, x) => s + (x.minutos || 0), 0) };
  }
  // Ensayo semanal (40 min) en el tercer día de estudio de la semana, o el último si estudias menos días.
  const diaEnsayo = Math.min(2, porSemana - 1);
  if (posSemana === diaEnsayo && f.id !== "cierre") {
    items.push({ tipo: "ensayo", modulo: "ce", minutos: 40, titulo: "Un ensayo con reloj de 40 minutos", porque: "Comunicación escrita cuenta en el global y solo mejora escribiendo." });
    resto -= 40;
  }

  const m = orden[k];
  if (resto >= 15 && m) {
    const cfg = MODULOS[m];
    const sinSimulacroReciente = !ctx.ultimoSimulacro?.[m] || diasEntre(ctx.ultimoSimulacro[m], hoy) >= (f.id === "simulacros" ? 7 : 14);
    if ((f.id === "refuerzo" || f.id === "simulacros") && sinSimulacroReciente && resto >= cfg.minutos * 0.8) {
      items.push(bloqueSimulacro(m, f.id === "simulacros" ? "En esta fase cada módulo lleva un simulacro por semana." : "Toca medir cómo vas en este módulo."));
      resto -= cfg.minutos;
    } else {
      const min = resto >= 75 ? Math.round(resto * 0.6) : resto;
      const b = bloquePractica(m, min, ctx.debiles?.[m]);
      items.push(b);
      resto -= b.minutos;
    }
  }
  // Si queda tiempo de sobra, un segundo módulo (el siguiente de la rotación que no sea el mismo).
  if (resto >= 20) {
    const otro = rotacion(w, k + 3).slice(k + 1).find((x) => x !== m);
    if (otro) { const b = bloquePractica(otro, resto, ctx.debiles?.[otro]); items.push(b); resto -= b.minutos; }
  }
  return { ...base, items, minutos: items.reduce((s, x) => s + (x.minutos || 0), 0) };
}

// Próximos días (sin repaso, que depende de lo que falles): para ver la semana.
export function calendario(plan, desde, dias = 14, ctx = {}) {
  if (!plan?.fecha) return [];
  const res = [];
  for (let i = 0; i < dias; i++) {
    const d = sumarDias(desde, i);
    if (diasEntre(d, plan.fecha) < 0) break;
    res.push(sesionDelDia(plan, d, { ...ctx, pendientes: 0 }));
  }
  return res;
}

// ---------- jornada completa ----------
export function pasosJornada(combinacion = "") {
  const s2 = combinacion === "17" ? ["app", "ics"] : ["app"];
  return [
    ...["lc", "rc", "cc", "en", "ce"].map((m) => ({ m, sesion: 1 })),
    ...s2.map((m) => ({ m, sesion: 2 })),
  ];
}

// Estado derivado de una jornada: qué paso va, resultados y tiempos por sesión.
// jornada: { id, inicio, pasos: [{ m, sesion }] }; datos: { intentos, ensayos }; puntajeEnsayo: función de logica.js.
export function estadoJornada(jornada, { intentos = [], ensayos = [] } = {}, puntajeEnsayo = () => null) {
  const pasos = jornada.pasos.map((p) => {
    if (p.m === "ce") {
      const e = ensayos.filter((x) => x.jornada === jornada.id).at(-1);
      const pt = e && puntajeEnsayo(e.autoeval);
      return { ...p, ensayo: e || null, hecho: !!e && e.estado === "terminado", segundos: e?.segundos || (e ? Math.round((e.usadoMs || 0) / 1000) : 0), puntaje: pt ? pt.valor : null, porCalificar: !!e && e.estado === "terminado" && !pt };
    }
    const it = intentos.filter((x) => x.jornada === jornada.id && (x.modulo === p.m || (p.m === "app" && x.modo === "saberpro"))).at(-1);
    return { ...p, intento: it || null, hecho: !!it, segundos: it?.segundos || 0, puntaje: Number.isFinite(it?.puntaje) ? it.puntaje : null };
  });
  const actual = pasos.findIndex((p) => !p.hecho);
  const sesion = (n) => {
    const ps = pasos.filter((p) => p.sesion === n);
    const seg = ps.reduce((s, p) => s + p.segundos, 0);
    const limite = n === 1 ? SESIONES[1].minutos : ps.length > 1 ? SESIONES[2].minutosVarios : SESIONES[2].minutos1;
    return { pasos: ps, segundos: seg, limiteMin: limite, hecha: ps.every((p) => p.hecho) };
  };
  const gen = pasos.filter((p) => GENERICOS.includes(p.m) && Number.isFinite(p.puntaje));
  const global = gen.length ? Math.round(gen.reduce((s, p) => s + p.puntaje, 0) / gen.length) : null;
  return { pasos, actual, terminada: actual === -1, siguiente: actual >= 0 ? pasos[actual] : null, sesion1: sesion(1), sesion2: sesion(2), global, genericosConPuntaje: gen.length };
}

// Afirmación (o parte) a reforzar de un módulo, con su lista de estadisticas().porAfirmacion:
// la de menor acierto si ya respondiste al menos 6 de ella; si no, la que menos has visto.
export function debilDe(porAfirmacion = []) {
  const con = porAfirmacion.filter((a) => a.respuestas >= 6 && a.pct !== null);
  if (con.length) {
    const peor = [...con].sort((a, b) => a.pct - b.pct)[0];
    if (peor.pct < 0.85) return { afirmacion: String(peor.clave), motivo: "flojo", pct: peor.pct };
  }
  const menos = [...porAfirmacion].filter((a) => a.banco).sort((a, b) => a.vistas / a.banco - b.vistas / b.banco)[0];
  return menos ? { afirmacion: String(menos.clave), motivo: "nuevo" } : null;
}

// ¿Ya hiciste hoy este punto del plan? Se mira lo que terminaste hoy (intentos, ensayos y jornadas).
// moduloDeIntento llega desde logica.js para no duplicar la regla.
export function hechoHoy(item, { intentos = [], ensayos = [], jornadas = [] } = {}, hoy, moduloDeIntento, pendientesHoy = 0) {
  const deHoy = (ms) => ms && hoyISO(new Date(ms)) === hoy;
  const its = intentos.filter((i) => deHoy(i.fin));
  switch (item.tipo) {
    case "repaso": return pendientesHoy === 0 && its.some((i) => i.modo === "repaso");
    case "practica": {
      const n = its.filter((i) => moduloDeIntento(i) === item.modulo).reduce((s, i) => s + (i.total || 0), 0);
      return n >= Math.max(5, Math.round(item.n * 0.8));
    }
    case "simulacro": return its.some((i) => i.tipo === "simulacro" && moduloDeIntento(i) === item.modulo && i.total >= 10);
    case "ensayo": return ensayos.some((e) => e.estado === "terminado" && deHoy(e.fin));
    case "jornada": return jornadas.some((j) => deHoy(j.inicio));
    case "practica-errores": return its.some((i) => i.modo === "repaso");
    default: return false;
  }
}
