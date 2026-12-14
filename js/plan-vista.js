// Saber · pantallas del plan hasta el examen (#/plan) y del simulacro de jornada completa (#/jornada).
// La lógica (qué toca cada día, estado de una jornada) está en plan.js; aquí solo se pinta y se reacciona a los botones.
import {
  PLAN_BASE, NOMBRES_DIA, DIAS_CORTOS, SESIONES, diasEntre, fase, modulosDelPlan, pesos, sesionDelDia, calendario,
  debilDe, hechoHoy, pasosJornada, estadoJornada,
} from "./plan.js";
import { MODULOS, COMBINACIONES, PUNTAJE, hoyISO, sumarDias, estadisticas, moduloDeIntento, puntajeEnsayo } from "./logica.js";
import { escapar } from "./presentacion.js";

const fechaLarga = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const diaCorto = (iso) => { const d = new Date(`${iso}T12:00:00`); return `${DIAS_CORTOS[d.getDay()]} ${d.getDate()}`; };
const minutosTexto = (min) => (min >= 60 ? `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""}` : `${min} min`);
const ICONO = { repaso: "↻", practica: "✎", simulacro: "⏱", ensayo: "✍", jornada: "◷", "practica-errores": "↻", "lectura-taller": "✍", descanso: "☾", examen: "★" };

export function crearPlanVista(ctx) {
  const datos = () => ctx.datos();
  const plan = () => ({ ...PLAN_BASE(), ...(datos().ajustes.plan || {}) });
  const combinacion = () => datos().ajustes.combinacion || "";
  const jornadas = () => datos().jornadas;

  function contexto() {
    const mods = modulosDelPlan(combinacion());
    const debiles = {};
    const ultimoSimulacro = {};
    for (const m of mods) {
      if (ctx.cargado(m)) { const d = debilDe(estadisticas(datos().progreso, ctx.catalogo.banco(m), { modulo: m }).porAfirmacion); if (d) debiles[m] = d; }
      const u = ctx.ultimoSimulacro(m);
      if (u?.fin && u.total >= 10) ultimoSimulacro[m] = hoyISO(new Date(u.fin));
    }
    return { estimaciones: ctx.estimaciones(), combinacion: combinacion(), pendientes: ctx.pendientes(), debiles, ultimoSimulacro };
  }

  // Minutos de estudio de hoy: simulacros, prácticas y ensayos terminados hoy.
  function minutosHoy(hoy) {
    const deHoy = (ms) => ms && hoyISO(new Date(ms)) === hoy;
    const seg = datos().intentos.filter((i) => deHoy(i.fin)).reduce((s, i) => s + (i.segundos || 0), 0)
      + datos().ensayos.filter((e) => e.estado === "terminado" && deHoy(e.fin)).reduce((s, e) => s + (e.segundos || 0), 0);
    return Math.round(seg / 60);
  }

  // ---------- plan ----------
  function pintarPlan(el, parametro) {
    const p = plan();
    if (!p.fecha || parametro === "editar") { el.innerHTML = formulario(p); return; }
    const mods = modulosDelPlan(combinacion());
    if (!ctx.asegurar(mods, el)) return;
    const hoy = hoyISO();
    const c = contexto();
    const s = sesionDelDia(p, hoy, c);
    const restantes = diasEntre(hoy, p.fecha);
    const f = fase(restantes);
    const items = s.items;
    const accionables = items.filter((x) => !["descanso", "examen", "lectura-taller"].includes(x.tipo));
    const hechos = accionables.filter((x) => hechoHoy(x, datos(), hoy, moduloDeIntento, c.pendientes));
    const w = pesos(c.estimaciones, c.combinacion);
    const totalW = Object.values(w).reduce((a, b) => a + b, 0);
    const maxW = Math.max(...Object.values(w));
    const proximos = calendario(p, sumarDias(hoy, 1), 14, c);
    const estudio = p.dias.length;
    const semanas = Math.max(0, Math.round(restantes / 7));
    const sinCombinacion = !combinacion();
    el.innerHTML = `
      <a class="enlace volver" href="#inicio">← Inicio</a>
      <div class="tarjeta destacada plan-cabeza">
        <div class="decorado" aria-hidden="true"></div>
        <span class="etiqueta-destacada">Plan hasta el examen · ${escapar(fechaLarga(p.fecha))}</span>
        <div class="resultado-cifra"><span class="destacada-cifra">${restantes < 0 ? "–" : ctx.cuenta(restantes)}<small>${restantes === 1 ? "día" : "días"}</small></span>
          <span class="resultado-pct">${restantes > 13 ? `${semanas} semanas` : ""}</span></div>
        <p><b>Fase: ${escapar(f.nombre)}.</b> ${escapar(f.texto || "")}</p>
        <div class="fases" aria-hidden="true">${["base", "refuerzo", "simulacros", "cierre"].map((id) => `<span class="${id === f.id ? "activa" : ""}">${{ base: "Base", refuerzo: "Refuerzo", simulacros: "Simulacros", cierre: "Cierre" }[id]}</span>`).join("")}</div>
        <p class="sutil">${ctx.plural(estudio, "día", "días")} de estudio por semana, ${minutosTexto(p.minutos)} por día. El plan se recalcula con tus resultados.</p>
        <div class="botones-fila"><a class="boton mv-presiona" href="#/plan/editar">Cambiar el plan</a><a class="boton mv-presiona" href="#/jornada">Jornada completa</a></div>
      </div>

      <div class="tarjeta">
        <div class="cabeza-tarjeta"><h2 class="subtitulo">Hoy, ${escapar(NOMBRES_DIA[new Date(`${hoy}T12:00:00`).getDay()])}</h2>
          <span class="sutil">${accionables.length ? `${hechos.length} de ${accionables.length} hechos · ` : ""}${minutosHoy(hoy)} min estudiados hoy</span></div>
        <ul class="plan-items">${items.map((x) => itemHtml(x, hechos.includes(x))).join("")}</ul>
        ${s.minutos && !s.descanso ? `<p class="sutil">En total, cerca de ${minutosTexto(s.minutos)}. Si hoy no alcanzas, haz el primero y sigue mañana: el plan se reacomoda solo.</p>` : ""}
      </div>

      <div class="dos-columnas">
        <div class="tarjeta">
          <h2 class="subtitulo">Por qué este reparto</h2>
          <p class="sutil">Más tiempo a lo más flojo. Un módulo sin datos cuenta como flojo hasta que lo practiques.</p>
          <div class="plan-reparto">${mods.map((m) => {
            const e = c.estimaciones[m];
            const d = c.debiles[m];
            const cfg = MODULOS[m];
            const parte = d && cfg.afirmaciones?.[d.afirmacion];
            return `<div class="fila-reparto"><div><b>${escapar(cfg.nombre)}</b>
              <span class="sutil">${e ? `≈ ${e.valor}` : "Sin datos"}${parte ? ` · reforzar «${escapar(parte.nombre)}»` : ""}</span></div>
              <span class="barra-reparto"><span style="width:${Math.round((w[m] / maxW) * 100)}%"></span></span>
              <span class="pct-reparto">${Math.round((w[m] / totalW) * 100)} %</span></div>`;
          }).join("")}</div>
          <p class="sutil">Comunicación escrita va aparte: un ensayo de 40 minutos por semana.${sinCombinacion ? ` Investigación en ciencias sociales entra con menos tiempo porque no has elegido tu combinación de módulos. Si tu programa la presenta, elígela en Ajustes y el plan le dará su parte.` : ""}</p>
          ${sinCombinacion ? `<button type="button" class="enlace" data-plan="ajustes">Elegir la combinación</button>` : ""}
        </div>
        <div class="tarjeta">
          <h2 class="subtitulo">Próximos días</h2>
          ${proximos.length ? `<ul class="plan-dias">${proximos.map((d) => `<li class="${d.descanso ? "descanso" : ""}"><span class="plan-fecha">${escapar(diaCorto(d.fecha))}</span>
            <span>${d.items.map((x) => resumenItem(x)).join(" · ")}</span></li>`).join("")}</ul>` : `<p class="vacio">Mañana es el examen.</p>`}
        </div>
      </div>

      <details class="tarjeta detalle-plan">
        <summary><b>Cómo funciona el plan</b></summary>
        <ul class="lista-puntos">
          <li><b>Base</b> (más de 8 semanas antes): recorres todos los módulos por afirmación para ver dónde estás.</li>
          <li><b>Refuerzo</b> (de 8 a 3 semanas antes): más tiempo a tus módulos más flojos y un simulacro de cada módulo cada dos semanas.</li>
          <li><b>Simulacros</b> (las últimas 3 semanas): simulacros con el tiempo del módulo, un ensayo y una jornada completa por semana.</li>
          <li><b>Cierre</b> (los 2 días antes): solo repaso de errores y de la estructura del ensayo; descanso.</li>
          <li>Cada día de estudio te toca un módulo según su peso, y el repaso espaciado va primero si tienes preguntas pendientes.</li>
          <li>El plan no guarda nada por día: si te saltas un día, al siguiente sigue con lo que te toca, sin deudas.</li>
        </ul>
        <p class="sutil">El ICFES no publica un plan de estudio oficial; este reparto es una propuesta de la app. ${escapar(PUNTAJE.aviso)}.</p>
      </details>`;
  }

  function itemHtml(x, hecho) {
    const boton = botonItem(x, hecho);
    return `<li class="plan-item${hecho ? " hecho" : ""}">
      <span class="plan-icono" aria-hidden="true">${hecho ? "✓" : ICONO[x.tipo] || "•"}</span>
      <div class="plan-texto"><span class="plan-titulo"><b>${escapar(x.titulo)}</b>${x.minutos ? ` <span class="sutil">· ${minutosTexto(x.minutos)}</span>` : ""}</span><span>${escapar(x.porque || "")}</span>${hecho ? `<span class="sutil">Hecho hoy.</span>` : ""}</div>
      ${boton}</li>`;
  }
  function botonItem(x, hecho) {
    const clase = `boton mv-presiona${hecho ? "" : " primario"}`;
    switch (x.tipo) {
      case "repaso": return `<button class="${clase}" data-accion="repasar">${hecho ? "Otra vez" : "Repasar"}</button>`;
      case "practica": return `<button class="${clase}" data-plan="practica" data-modulo="${x.modulo}" data-n="${x.n}" data-afirmacion="${escapar(x.afirmacion || "")}">${hecho ? "Otra vez" : "Empezar"}</button>`;
      case "simulacro": return `<button class="${clase}" data-plan="simulacro" data-modulo="${x.modulo}">${hecho ? "Otro" : "Empezar"}</button>`;
      case "ensayo": return `<button class="${clase}" data-plan="ensayo">${hecho ? "Otro" : "Escribir"}</button>`;
      case "jornada": return `<a class="${clase}" href="#/jornada">${hecho ? "Ver" : "Empezar"}</a>`;
      case "practica-errores": return `<a class="${clase}" href="#repaso">Ir a Repaso</a>`;
      case "lectura-taller": return `<a class="boton mv-presiona" href="#/escritura">Abrir el taller</a>`;
      default: return "";
    }
  }
  function resumenItem(x) {
    if (x.tipo === "practica") return `${escapar(MODULOS[x.modulo].corto)} (${x.n} preg.)`;
    if (x.tipo === "simulacro") return `Simulacro de ${escapar(MODULOS[x.modulo].corto)}`;
    if (x.tipo === "ensayo") return "Ensayo";
    if (x.tipo === "jornada") return "<b>Jornada completa</b>";
    if (x.tipo === "repaso") return "Repaso";
    if (x.tipo === "descanso") return `<span class="sutil">Libre</span>`;
    if (x.tipo === "practica-errores") return "Repaso de errores";
    if (x.tipo === "lectura-taller") return "Estructura del ensayo";
    if (x.tipo === "examen") return "<b>Examen</b>";
    return "";
  }

  function formulario(p) {
    const hoy = hoyISO();
    const nuevo = !p.fecha;
    return `
      <a class="enlace volver" href="${nuevo ? "#inicio" : "#/plan"}">← ${nuevo ? "Inicio" : "Plan"}</a>
      <div class="cabeza-vista"><h1>${nuevo ? "Arma tu plan hasta el examen" : "Cambiar el plan"}</h1></div>
      <p class="intro-texto">Pon la fecha de tu Saber Pro y cuánto puedes estudiar. Cada día la app te dice qué hacer, según tus puntos débiles y la fase en la que estés, y se reacomoda si te saltas días o mejoras en un módulo.</p>
      <div class="tarjeta">
        <form id="form-plan" onsubmit="return false">
          <div class="filtros">
            <label class="campo"><span>Fecha del examen</span><input type="date" name="fecha" min="${sumarDias(hoy, 1)}" value="${escapar(p.fecha || "")}" required>
              <span class="ayuda">Está en tu citación del ICFES. Si aún no la tienes, pon una aproximada y la cambias después.</span></label>
            <label class="campo"><span>Tiempo por día de estudio</span><select name="minutos">
              ${[30, 45, 60, 90, 120, 180].map((n) => `<option value="${n}"${Number(p.minutos) === n ? " selected" : ""}>${minutosTexto(n)}</option>`).join("")}
            </select><span class="ayuda">Mejor poco y seguido que mucho de vez en cuando.</span></label>
          </div>
          <fieldset class="dias-plan"><legend>Días de estudio</legend>
            ${[1, 2, 3, 4, 5, 6, 0].map((d) => `<label class="chip-dia"><input type="checkbox" name="dia" value="${d}"${p.dias.includes(d) ? " checked" : ""}><span>${DIAS_CORTOS[d]}</span></label>`).join("")}
          </fieldset>
          <div class="botones-fila">
            <button class="boton mv-presiona primario" data-plan="guardar">${nuevo ? "Armar el plan" : "Guardar cambios"}</button>
            ${nuevo ? "" : `<a class="boton mv-presiona fantasma" href="#/plan">Cancelar</a><button type="button" class="boton mv-presiona fantasma peligro" data-plan="borrar">Borrar el plan</button>`}
          </div>
        </form>
      </div>`;
  }

  function guardarFormulario(el) {
    const f = el.querySelector("#form-plan");
    const fecha = f.elements.fecha.value;
    const dias = [...f.querySelectorAll('input[name="dia"]:checked')].map((x) => Number(x.value));
    if (!fecha) { ctx.toast("Pon la fecha del examen."); return; }
    if (fecha <= hoyISO()) { ctx.toast("La fecha del examen tiene que ser después de hoy."); return; }
    if (!dias.length) { ctx.toast("Elige al menos un día de estudio."); return; }
    const antes = datos().ajustes.plan;
    datos().ajustes.plan = { fecha, minutos: Number(f.elements.minutos.value) || 60, dias, inicio: antes?.inicio || hoyISO() };
    ctx.guardar();
    ctx.toast(antes ? "Plan actualizado." : "Listo. Este es tu plan para hoy.");
    ctx.ir("/plan");
  }

  // ---------- jornada completa ----------
  const jornadaActiva = () => [...jornadas()].reverse().find((j) => !j.fin && !j.abandonada);
  const estado = (j) => estadoJornada(j, datos(), puntajeEnsayo);
  const minutosPaso = (j, m) => (m === "ce" ? MODULOS.ce.minutos : MODULOS[m].tipo === "especifico" && j.pasos.filter((p) => p.sesion === 2).length > 1 ? SESIONES[2].minutosVarios / 2 : MODULOS[m].minutos);

  function pintarJornada(el, parametro) {
    if (!parametro) {
      const a = jornadaActiva();
      if (a) return pintarUna(el, a);
      return pintarIntro(el);
    }
    const j = jornadas().find((x) => x.id === parametro);
    if (!j) { el.innerHTML = `<p class="vacio">No encontré esa jornada. Quizá la borraste en otro dispositivo.</p><a class="boton mv-presiona" href="#/jornada">Volver</a>`; return; }
    pintarUna(el, j);
  }

  function pintarIntro(el) {
    const pasos = pasosJornada(combinacion());
    const s2 = pasos.filter((p) => p.sesion === 2);
    const hechas = [...jornadas()].filter((j) => j.fin).reverse();
    el.innerHTML = `
      <a class="enlace volver" href="#inicio">← Inicio</a>
      <div class="cabeza-vista"><h1>Simulacro de jornada completa</h1></div>
      <p class="intro-texto">El examen entero, en orden y con sus tiempos: así entrenas la resistencia, no solo los temas. Lo que más cuesta en el Saber Pro es mantener la concentración cuatro horas seguidas.</p>
      <div class="dos-columnas">
        <div class="tarjeta">
          <h2 class="subtitulo">Sesión 1 · 4 h 40 min</h2>
          <ol class="lista-puntos">${pasos.filter((p) => p.sesion === 1).map((p) => `<li>${escapar(MODULOS[p.m].nombre)} <span class="sutil">· ${MODULOS[p.m].formato === "ensayo" ? "1 texto" : `${MODULOS[p.m].n} preguntas`}, ${minutosTexto(minutosPaso({ pasos }, p.m))}</span></li>`).join("")}</ol>
          <p class="sutil">Los tiempos por módulo son una guía de la app: en el examen tienes el tiempo de la sesión para repartirlo como quieras. Suman 4 h 10 min, así te quedan 30 minutos de margen.</p>
        </div>
        <div class="tarjeta">
          <h2 class="subtitulo">Sesión 2 · ${s2.length > 1 ? "4 h 30 min" : "1 h 30 min"}</h2>
          <ol class="lista-puntos">${s2.map((p) => `<li>${escapar(MODULOS[p.m].nombre)} <span class="sutil">· ${MODULOS[p.m].n} preguntas, ${minutosTexto(minutosPaso({ pasos }, p.m))}</span></li>`).join("")}</ol>
          <p class="sutil">${combinacion() === "17" ? "Presentas dos módulos específicos (combinación 17)." : !combinacion() ? "No has elegido tu combinación de módulos: la jornada solo incluye Análisis de problemáticas psicológicas. Si tu programa también presenta Investigación en ciencias sociales, elige la combinación 17 en Ajustes." : "Tu combinación tiene un módulo específico en la app."}</p>
        </div>
      </div>
      <div class="tarjeta">
        <h2 class="subtitulo">Antes de empezar</h2>
        <ul class="lista-puntos">
          <li>Busca ${s2.length > 1 ? "un día entero (unas 10 horas con el descanso)" : "un bloque de unas 6 horas y media con el descanso"}, sin interrupciones y, si puedes, a la hora de tu citación.</li>
          <li>Cada módulo se califica al terminarlo, pero no mires las respuestas hasta acabar la jornada: así es el examen.</li>
          <li>Entre la sesión 1 y la 2 toma un descanso corto, como el del examen.</li>
          <li>Puedes pausar y seguir otro día; la jornada te espera aquí.</li>
          <li>El ensayo lo calificas con la rúbrica al final, con la cabeza fría.</li>
        </ul>
        <div class="botones-fila"><button class="boton mv-presiona primario" data-plan="jornada-empezar">Empezar la jornada</button></div>
      </div>
      ${hechas.length ? `<h2 class="subtitulo">Jornadas anteriores</h2><div class="tabla-historial">${hechas.map((j) => {
        const e = estado(j);
        return `<a class="fila-historial mv-aparece" href="#/jornada/${escapar(j.id)}"><span>${ctx.fechaHora(j.inicio)}</span><b>${e.global !== null ? `Global ≈ ${e.global}` : "Sin puntaje global"}</b>
          <span>${ctx.duracion(e.sesion1.segundos + e.sesion2.segundos)}</span><span class="sutil">${e.pasos.filter((p) => p.hecho).length}/${e.pasos.length} módulos</span></a>`;
      }).join("")}</div>` : ""}`;
  }

  function pintarUna(el, j) {
    const e = estado(j);
    if (e.terminada && !j.fin) { j.fin = Date.now(); ctx.guardar(); }
    const curso = ctx.enCurso();
    const enEsta = curso?.jornada === j.id;
    const sesionHtml = (n, s) => `
      <div class="tarjeta">
        <div class="cabeza-tarjeta"><h2 class="subtitulo">${escapar(n === 1 ? SESIONES[1].nombre : SESIONES[2].nombre)}</h2>
          <span class="sutil${s.segundos > s.limiteMin * 60 ? " pasado" : ""}">${ctx.duracion(s.segundos)} de ${minutosTexto(s.limiteMin)}</span></div>
        <ol class="jornada-pasos">${s.pasos.map((p) => pasoHtml(j, e, p, enEsta)).join("")}</ol>
        ${s.segundos > s.limiteMin * 60 ? `<p class="aviso-tiempo">Te pasaste del tiempo de la sesión. En el examen tendrías que repartirlo mejor: mira en qué módulo se te fue.</p>` : ""}
      </div>`;
    const descanso = e.sesion1.hecha && !e.sesion2.pasos.some((p) => p.hecho) && !e.terminada;
    const porCalificar = e.pasos.find((p) => p.porCalificar);
    el.innerHTML = `
      <a class="enlace volver" href="#/jornada${j.fin || j.abandonada ? "" : ""}">← Jornada completa</a>
      <div class="tarjeta destacada">
        <div class="decorado" aria-hidden="true"></div>
        <span class="etiqueta-destacada">Jornada completa · ${ctx.fechaHora(j.inicio)}${j.abandonada ? " · dejada" : ""}</span>
        <div class="resultado-cifra"><span class="destacada-cifra">${e.global !== null ? `≈ ${ctx.cuenta(e.global)}` : "–"}<small>/300</small></span>
          <span class="resultado-pct">${e.terminada ? "Terminada" : `Módulo ${e.actual + 1} de ${e.pasos.length}`}</span></div>
        <p>${e.global !== null ? `Puntaje global aproximado con ${ctx.plural(e.genericosConPuntaje, "módulo genérico", "módulos genéricos")} de 5.` : "El puntaje global aparece cuando termines los módulos genéricos."} ${escapar(PUNTAJE.aviso)}.</p>
        ${descanso ? `<p class="aviso-tiempo">Terminaste la sesión 1. Toma un descanso corto, como en el examen, y sigue con la sesión 2.</p>` : ""}
        ${porCalificar ? `<p>Falta calificar tu ensayo con la rúbrica para que cuente en el global. <a href="#/escritura/${escapar(porCalificar.ensayo.id)}">Calificarlo</a></p>` : ""}
        <div class="botones-fila">
          ${e.siguiente && !j.abandonada ? (enEsta ? `<button class="boton mv-presiona primario" data-accion="seguir-examen">Seguir con ${escapar(MODULOS[e.siguiente.m].nombre)}</button>`
            : `<button class="boton mv-presiona primario" data-plan="jornada-paso" data-id="${escapar(j.id)}">${e.actual === 0 ? "Empezar" : "Seguir"} con ${escapar(MODULOS[e.siguiente.m].nombre)}</button>`) : ""}
          ${!e.terminada && !j.abandonada ? `<button class="boton mv-presiona fantasma" data-plan="jornada-dejar" data-id="${escapar(j.id)}">Dejar la jornada</button>` : ""}
          ${e.terminada || j.abandonada ? `<button class="boton mv-presiona fantasma" data-plan="jornada-borrar" data-id="${escapar(j.id)}">Borrar</button>` : ""}
        </div>
      </div>
      <div class="dos-columnas">${sesionHtml(1, e.sesion1)}${sesionHtml(2, e.sesion2)}</div>
      ${e.terminada ? lecturaFinal(e) : ""}`;
  }

  function pasoHtml(j, e, p, enEsta) {
    const cfg = MODULOS[p.m];
    const actual = e.siguiente === p;
    let estadoTxt = "";
    let enlace = "";
    if (p.hecho && p.m === "ce") {
      estadoTxt = p.puntaje !== null ? `≈ ${p.puntaje}` : "Sin calificar";
      enlace = `<a href="#/escritura/${escapar(p.ensayo.id)}">Ver</a>`;
    } else if (p.hecho) {
      estadoTxt = `${p.intento.aciertos}/${p.intento.total}${p.puntaje !== null ? ` · ≈ ${p.puntaje}` : ""}`;
      enlace = `<a href="#resultado=${escapar(p.intento.id)}">Ver</a>`;
    } else if (actual) estadoTxt = enEsta ? "En curso" : "Sigue";
    else if (p.m === "ce" && p.ensayo) { estadoTxt = "Sin terminar"; enlace = `<a href="#/escritura/${escapar(p.ensayo.id)}">Seguir</a>`; }
    return `<li class="${p.hecho ? "hecho" : actual ? "actual" : ""}"><span class="paso-nombre">${escapar(cfg.nombre)}</span>
      <span class="paso-tiempo sutil">${p.hecho ? ctx.duracion(p.segundos) : minutosTexto(minutosPaso(j, p.m))}</span>
      <span class="paso-estado">${escapar(estadoTxt)}</span>${enlace}</li>`;
  }

  function lecturaFinal(e) {
    const mods = e.pasos.filter((p) => p.puntaje !== null).sort((a, b) => a.puntaje - b.puntaje);
    const flojo = mods[0];
    const fuerte = mods.at(-1);
    // ¿Se cayó el rendimiento al final de la sesión 1? Compara la proporción de aciertos de los dos primeros y los dos últimos módulos de opciones.
    const s1 = e.sesion1.pasos.filter((p) => p.intento);
    const pct = (ps) => { const t = ps.reduce((s, p) => s + p.intento.total, 0); return t ? ps.reduce((s, p) => s + p.intento.aciertos, 0) / t : null; };
    const ini = pct(s1.slice(0, 2)), fin = pct(s1.slice(-2));
    const cansancio = ini !== null && fin !== null && ini - fin >= 0.12;
    return `<div class="tarjeta">
      <h2 class="subtitulo">Qué te dice esta jornada</h2>
      <ul class="lista-puntos">
        ${flojo && fuerte && flojo !== fuerte ? `<li>Tu módulo más bajo fue <b>${escapar(MODULOS[flojo.m].nombre)}</b> (≈ ${flojo.puntaje}) y el más alto <b>${escapar(MODULOS[fuerte.m].nombre)}</b> (≈ ${fuerte.puntaje}). El plan ya le da más tiempo al más bajo.</li>` : ""}
        ${cansancio ? `<li>Acertaste bastante menos al final de la sesión 1 (${Math.round(fin * 100)} %) que al principio (${Math.round(ini * 100)} %). Puede ser cansancio: practica bloques largos y lleva algo de comer al examen.</li>` : ""}
        ${e.sesion1.segundos > e.sesion1.limiteMin * 60 ? `<li>La sesión 1 te tomó más que las 4 h 40 min del examen. Practica con el reloj del simulacro de cada módulo.</li>` : `<li>Te alcanzó el tiempo de la sesión 1 (${ctx.duracion(e.sesion1.segundos)} de 4 h 40 min).</li>`}
        <li>Revisa los errores de cada módulo con «Ver» y practícalos ahora: así la jornada te enseña, no solo te mide.</li>
      </ul></div>`;
  }

  async function pasoJornada(id) {
    const j = jornadas().find((x) => x.id === id);
    if (!j) return;
    const e = estado(j);
    const p = e.siguiente;
    if (!p) return;
    if (p.m === "ce") {
      if (p.ensayo && p.ensayo.estado !== "terminado") { ctx.ir(`/escritura/${p.ensayo.id}`); return; }
      ctx.nuevoEnsayo({ jornada: j.id, minutos: MODULOS.ce.minutos });
      return;
    }
    try { await ctx.cargarVarios([p.m]); } catch { ctx.toast("No pude cargar las preguntas. Revisa tu conexión."); return; }
    ctx.simulacro(p.m, { jornada: j.id, minutos: minutosPaso(j, p.m), titulo: `Jornada · ${MODULOS[p.m].nombre}` });
  }

  function alClic(ev) {
    const b = ev.target.closest("[data-plan]");
    if (!b) return;
    const el = ev.currentTarget;
    switch (b.dataset.plan) {
      case "guardar": guardarFormulario(el); break;
      case "borrar":
        if (!confirm("¿Borrar el plan? Tus intentos y ensayos no se borran.")) break;
        delete datos().ajustes.plan; ctx.guardar(); ctx.ir("inicio"); break;
      case "ajustes": ctx.abrirAjustes(); break;
      case "practica": ctx.practicaPlan(b.dataset.modulo, Number(b.dataset.n) || 10, b.dataset.afirmacion || ""); break;
      case "simulacro": ctx.cargarVarios([b.dataset.modulo]).then(() => ctx.simulacro(b.dataset.modulo)).catch(() => ctx.toast("No pude cargar las preguntas. Revisa tu conexión.")); break;
      case "ensayo": ctx.nuevoEnsayo({ minutos: MODULOS.ce.minutos }); break;
      case "jornada-empezar": {
        const a = jornadaActiva();
        if (a) { ctx.ir(`/jornada/${a.id}`); break; }
        const j = { id: ctx.nuevoId(), inicio: Date.now(), combinacion: combinacion(), pasos: pasosJornada(combinacion()) };
        jornadas().push(j);
        ctx.guardar();
        pasoJornada(j.id);
        break;
      }
      case "jornada-paso": pasoJornada(b.dataset.id); break;
      case "jornada-dejar": {
        const j = jornadas().find((x) => x.id === b.dataset.id);
        if (!j || !confirm("¿Dejar esta jornada? Lo que ya hiciste queda en tu historial.")) break;
        j.abandonada = true; j.fin = Date.now(); ctx.guardar(); ctx.ir("/jornada"); break;
      }
      case "jornada-borrar": {
        const i = jornadas().findIndex((x) => x.id === b.dataset.id);
        if (i < 0 || !confirm("¿Borrar esta jornada de la lista? Los simulacros y el ensayo siguen en tu historial.")) break;
        jornadas().splice(i, 1); ctx.guardar(); ctx.ir("/jornada"); break;
      }
    }
  }

  // Tarjeta del inicio: el plan de hoy en corto, o la invitación a armarlo.
  function tarjetaInicio() {
    const p = plan();
    if (!p.fecha) return `<a class="tarjeta plan-mini mv-vivo" href="#/plan"><b>Arma tu plan hasta el examen</b><span>Pon la fecha y cuánto puedes estudiar: cada día te digo qué hacer según tus puntos débiles.</span></a>`;
    const hoy = hoyISO();
    const restantes = diasEntre(hoy, p.fecha);
    if (restantes < 0) return `<a class="tarjeta plan-mini mv-vivo" href="#/plan/editar"><b>Tu examen ya pasó</b><span>Si vas a presentarlo otra vez, cambia la fecha del plan.</span></a>`;
    const c = { estimaciones: ctx.estimaciones(), combinacion: combinacion(), pendientes: ctx.pendientes() };
    const s = sesionDelDia(p, hoy, c);
    const acc = s.items.filter((x) => !["descanso", "examen", "lectura-taller"].includes(x.tipo));
    const hechos = acc.filter((x) => hechoHoy(x, datos(), hoy, moduloDeIntento, c.pendientes)).length;
    const lista = s.items.map((x) => resumenItem(x)).join(" · ");
    return `<a class="tarjeta plan-mini mv-vivo" href="#/plan"><span class="plan-mini-cifra"><b>${restantes}</b> ${restantes === 1 ? "día" : "días"}</span>
      <span><b>Hoy en tu plan${acc.length ? ` · ${hechos} de ${acc.length} hechos` : ""}</b><span>${lista}</span></span></a>`;
  }

  function enlazar(el) {
    if (el.dataset.planListo) return;
    el.dataset.planListo = "1";
    el.addEventListener("click", alClic);
  }

  return {
    pintarPlan: (el, parametro) => { enlazar(el); pintarPlan(el, parametro); },
    pintarJornada: (el, parametro) => { enlazar(el); pintarJornada(el, parametro); },
    tarjetaInicio,
    jornadaActiva,
  };
}
