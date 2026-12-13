// Saber · entrenador del Saber Pro (Análisis de problemáticas psicológicas), concursos de la CNSC y normograma del psicólogo.
import { crearDocumento, ESTADOS } from "./comun/documento.js";
import { aRegistros, desdeRegistros } from "./registros.js";
import {
  VERSION, SABER_PRO, CONTEXTOS, ENTIDADES, LETRAS, hoyISO, barajar,
  armarSaberPro, armarConcurso, filtrar, calificar, registrarRespuesta, pendientesDeRepaso, enRepaso,
  estadisticas, racha, buscarFichas, fichasPlanas, INTERVALOS,
} from "./logica.js";
import evaluacion from "./datos/evaluacion.js";
import intervencion from "./datos/intervencion.js";
import concursos from "./datos/concursos.js";
import NORMAS from "./datos/normas.js";

const BANCO = [...evaluacion, ...intervencion, ...concursos];
const INDICE = new Map(BANCO.map((p) => [p.id, p]));
const BANCO_SP = BANCO.filter((p) => p.modo === "saberpro");
const BANCO_CN = BANCO.filter((p) => p.modo === "cnsc");
const NORMA = new Map(NORMAS.map((n) => [n.id, n]));
const FICHAS = fichasPlanas(NORMAS);

// ---------- utilidades ----------
const $ = (sel, raiz = document) => raiz.querySelector(sel);
const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];
const nuevoId = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const clonar = (o) => JSON.parse(JSON.stringify(o));
const escapar = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const pct = (x) => (x === null || x === undefined ? "—" : `${Math.round(x * 100)} %`);
// Cifras que cuentan al llegar a ellas (efecto 7). El valor final queda escrito en el HTML.
const cuenta = (n, sufijo = "") => `<span data-mv-cuenta="${n}"${sufijo ? ` data-mv-sufijo="${sufijo}"` : ""}>${n}${sufijo}</span>`;
const pctCuenta = (x) => (x === null || x === undefined ? "—" : cuenta(Math.round(x * 100), " %"));
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
function preferencia(clave, porDefecto) {
  try { const v = localStorage.getItem(`saber:${clave}`); return v === null ? porDefecto : JSON.parse(v); } catch { return porDefecto; }
}
function guardarPreferencia(clave, valor) {
  try { valor === undefined ? localStorage.removeItem(`saber:${clave}`) : localStorage.setItem(`saber:${clave}`, JSON.stringify(valor)); } catch {}
}
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
function fechaHora(ms) {
  const d = new Date(ms);
  return `${d.getDate()} ${MESES[d.getMonth()]} · ${d.toLocaleTimeString("es-CO", { hour: "numeric", minute: "2-digit" })}`;
}
function fechaCorta(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MESES[m - 1]}${y !== new Date().getFullYear() ? ` ${y}` : ""}`;
}
function duracion(seg) {
  seg = Math.max(0, Math.round(seg));
  const h = Math.floor(seg / 3600), m = Math.floor((seg % 3600) / 60), s = seg % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`;
}

// ---------- estilos del sistema de diseño "Apps de Mateo" (colores en css/temas.css) ----------
const ESTILOS = [
  { id: "sereno", nombre: "Sereno", muestra: ["#f2ede3", "#33452f", "#dce3d0", "#fbf8f2"], letra: "Fraunces, Georgia, serif", peso: 400,
    fuentes: "family=Fraunces:opsz,wght@9..144,400;9..144,500&family=Manrope:wght@400;500;600;700" },
  { id: "daylight", nombre: "Daylight", muestra: ["#f7f5f0", "#7c84d6", "#f7de7e", "#1d2252"], letra: "Outfit, system-ui, sans-serif", peso: 500,
    fuentes: "family=Outfit:wght@300;400;500;600" },
  { id: "panel", nombre: "Panel", muestra: ["#161714", "#ee6b2f", "#d6d9c2", "#2e2f29"], letra: "'Space Grotesk', system-ui, sans-serif", peso: 600,
    fuentes: "family=Space+Grotesk:wght@400;500;600;700&family=DotGothic16" },
  { id: "gatitos", nombre: "Gatitos", muestra: ["#fbf7f0", "#1e1b33", "#f9c393", "#ffffff"], letra: "Fredoka, Nunito, sans-serif", peso: 600,
    fuentes: "family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800" },
  { id: "tinta", nombre: "Tinta", muestra: ["#ffffff", "#111111", "#e4e3de", "#111111"], letra: "Montserrat, Nunito, sans-serif", peso: 800,
    fuentes: "family=Montserrat:wght@500;600;700;800&family=Nunito:wght@400;600;700;800" },
];
// Sobrio viene de la base común (js/apariencia.js): su letra va dentro de la app, sin Google Fonts.
if (window.Apariencia) ESTILOS.push(window.Apariencia.ESTILO_SOBRIO);
const Mv = () => window.Movimiento || null;
function estiloCompartido() {
  try { const e = localStorage.getItem("apps:estilo"); if (ESTILOS.some((x) => x.id === e)) return e; } catch {}
  return "sereno";
}

// ---------- datos ----------
const AJUSTES = () => ({ minutos: 90, meta: 70 });
const datosIniciales = () => ({ esquema: 1, ajustes: AJUSTES(), intentos: [], progreso: {}, favoritas: [] });
function normalizarDatos(d) {
  if (!d || typeof d !== "object") return datosIniciales();
  d.ajustes = { ...AJUSTES(), ...(d.ajustes || {}) };
  d.intentos = Array.isArray(d.intentos) ? d.intentos : [];
  d.progreso = d.progreso && typeof d.progreso === "object" ? d.progreso : {};
  d.favoritas = Array.isArray(d.favoritas) ? d.favoritas : [];
  d.esquema = 1;
  return d;
}
let datos = datosIniciales();
let listo = false;

const sync = await crearDocumento({
  app: "saber",
  version: VERSION,
  inicial: datosIniciales,
  aRegistros,
  desdeRegistros,
  pedirContrasena,
  alCambiar: ({ estado: e, mensaje, datosCambiaron }) => {
    if (!listo) return;
    if (datosCambiaron) {
      datos = normalizarDatos(clonar(sync.datos));
      aplicarApariencia();
      if (vistaActual !== "examen") pintar();
      else pintarInsignia();
    }
    pintarEstadoSync(e, mensaje);
  },
});
datos = normalizarDatos(clonar(sync.datos));
const guardar = () => sync.guardar(clonar(datos));

// ---------- apariencia ----------
const K_TEMA = "saber:tema";
const TEMAS = ["auto", "claro", "oscuro", "negro"];
function temaDispositivo() {
  try { const t = localStorage.getItem(K_TEMA); if (TEMAS.includes(t)) return t; } catch {}
  return "auto";
}
function aplicarApariencia() {
  if (!ESTILOS.some((x) => x.id === datos.ajustes.estilo)) datos.ajustes.estilo = estiloCompartido();
  const estilo = ESTILOS.find((x) => x.id === datos.ajustes.estilo);
  const tema = temaDispositivo();
  const modo = tema !== "auto" ? tema : matchMedia("(prefers-color-scheme: light)").matches ? "claro" : "oscuro";
  const raiz = document.documentElement;
  raiz.dataset.estilo = estilo.id;
  raiz.dataset.modo = modo;
  raiz.dataset.tema = modo === "claro" ? "claro" : "oscuro";
  const enlace = $("#fuentes-estilo");
  if (enlace && estilo.fuentes) {
    const href = `https://fonts.googleapis.com/css2?${estilo.fuentes}&display=swap`;
    if (enlace.href !== href) enlace.href = href;
  } else if (enlace) enlace.removeAttribute("href");
  $("#seccion-tono")?.classList.toggle("oculto", estilo.id !== "sobrio");
  const fondo = getComputedStyle(raiz).getPropertyValue("--bg").trim() || "#1a1d18";
  $('meta[name="theme-color"]').setAttribute("content", fondo);
  try {
    localStorage.setItem("saber:apariencia", JSON.stringify({ tema, estilo: estilo.id, fondo }));
    localStorage.setItem("apps:estilo", estilo.id);
  } catch {}
}
matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => aplicarApariencia());

// ---------- piezas de interfaz ----------
function barras(lista, { meta = datos.ajustes.meta / 100, campoPct = "pct", detalle = (x) => `${x.aciertos}/${x.total ?? x.respuestas}` } = {}) {
  if (!lista.length) return `<p class="vacio">Aún no hay datos.</p>`;
  return `<div class="barras">${lista.map((x) => {
    const v = x[campoPct];
    const tono = v === null ? "" : v >= meta ? "bien" : v >= meta - 0.15 ? "cuidado" : "riesgo";
    return `<div class="barra-fila"><span class="barra-nombre">${escapar(x.nombre)}</span>
      <span class="barra-pista"><i class="mv-llena ${tono}" style="width:${v === null ? 0 : Math.round(v * 100)}%"></i><b class="marca-meta" style="left:${Math.round(meta * 100)}%"></b></span>
      <span class="barra-valor">${pct(v)} <small>${escapar(detalle(x))}</small></span></div>`;
  }).join("")}</div>`;
}

function chipsNormas(ids) {
  return (ids || []).filter((id) => NORMA.has(id)).map((id) =>
    `<button type="button" class="chip mv-presiona chip-norma" data-ir-norma="${escapar(id)}">§ ${escapar(NORMA.get(id).nombre)}</button>`).join("");
}

function etiquetaPregunta(p, { completa = true } = {}) {
  const partes = [];
  if (p.modo === "saberpro") {
    partes.push(`${SABER_PRO.afirmaciones[p.afirmacion]} · ${p.evidencia}`);
    partes.push(CONTEXTOS[p.contexto] || p.contexto);
  } else {
    partes.push(p.entidad);
    partes.push(p.componente === "comportamental" ? "Comportamental" : "Funcional");
  }
  if (completa) partes.push(p.tema);
  return partes.filter(Boolean).map((t) => `<span>${escapar(t)}</span>`).join("");
}

// Revisión completa de una pregunta: correcta, tu respuesta y por qué.
function revision(p, respuesta) {
  const opciones = p.opciones.map((o, i) => {
    const clase = i === p.correcta ? "correcta" : i === respuesta ? "errada" : "";
    const porque = i !== p.correcta && i === respuesta && p.porQueNo?.[i] ? `<p class="porque">${escapar(p.porQueNo[i])}</p>` : "";
    return `<li class="opcion-rev ${clase}"><span class="letra">${LETRAS[i]}</span><div><p>${escapar(o)}</p>${porque}</div></li>`;
  }).join("");
  const otras = p.porQueNo.map((t, i) => (t && i !== respuesta ? `<li><b>${LETRAS[i]}.</b> ${escapar(t)}</li>` : "")).join("");
  return `<ol class="opciones-rev">${opciones}</ol>
    <div class="explicacion"><b>Por qué ${LETRAS[p.correcta]}:</b> ${escapar(p.explicacion)}</div>
    ${otras ? `<details class="otras"><summary>Por qué no las demás</summary><ul>${otras}</ul></details>` : ""}
    ${p.normas?.length ? `<div class="chips-normas">${chipsNormas(p.normas)}</div>` : ""}`;
}

// ---------- rutas ----------
let vistaActual = "inicio";
let parametro = null;
const VISTAS = ["inicio", "saberpro", "concursos", "examen", "resultado", "repaso", "normas", "progreso"];
function leerHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  const [v, p] = h.split("=");
  return { vista: VISTAS.includes(v) ? v : "inicio", parametro: p ?? null };
}
function ir(hash) {
  if (location.hash === `#${hash}`) aplicarRuta();
  else location.hash = hash;
}
function aplicarRuta() {
  const r = leerHash();
  if (r.vista === "examen" && !enCurso) { ir("inicio"); return; }
  if (vistaActual === "examen" && r.vista !== "examen") { pausar(); clearInterval(reloj); }
  vistaActual = r.vista;
  parametro = r.parametro;
  for (const s of $$(".vista")) s.hidden = s.id !== `vista-${vistaActual}`;
  const modo = vistaActual === "resultado" ? datos.intentos.find((x) => x.id === parametro)?.modo : enCurso?.modo;
  const pestana = vistaActual === "examen" || vistaActual === "resultado" ? ({ cnsc: "concursos", repaso: "repaso" }[modo] || "saberpro") : vistaActual;
  for (const a of $$(".pestanas a")) {
    if (a.dataset.vista === pestana) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  document.body.dataset.vista = vistaActual;
  pintar();
  if (vistaActual !== "examen") scrollTo({ top: 0 });
  if (vistaActual === "resultado" && document.body.dataset.vistaAnterior === "examen") escalonar();
  document.body.dataset.vistaAnterior = vistaActual;
}
// Cambio de pestaña con transición (efecto 4). Al simulacro se entra sin movimiento: la pregunta nunca se mueve.
addEventListener("hashchange", () => {
  const destino = leerHash().vista;
  if (Mv() && destino !== "examen" && vistaActual !== "examen") Mv().transicion(aplicarRuta);
  else aplicarRuta();
});
// Entrada escalonada (efecto 1): al abrir la app y al llegar al resultado de un intento.
function escalonar() {
  if (!Mv() || vistaActual === "examen") return;
  const seccion = $(`#vista-${vistaActual}`);
  if (!seccion) return;
  [...seccion.children].slice(0, 8).forEach((el, i) => { el.classList.add("mv-entra"); el.style.setProperty("--i", String(i)); });
  Mv().entrada(seccion);
}

function pintar() {
  pintarInsignia();
  switch (vistaActual) {
    case "inicio": return pintarInicio();
    case "saberpro": return pintarSaberPro();
    case "concursos": return pintarConcursos();
    case "examen": return pintarExamen();
    case "resultado": return pintarResultado();
    case "repaso": return pintarRepaso();
    case "normas": return pintarNormas();
    case "progreso": return pintarProgreso();
  }
}

function pintarInsignia() {
  const n = pendientesDeRepaso(datos.progreso, hoyISO(), INDICE).length;
  const b = $("#insignia-repaso");
  b.textContent = n;
  b.classList.toggle("oculto", !n);
}

// ---------- inicio ----------
function fichaDelDia() {
  const h = [...hoyISO()].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7);
  return FICHAS[h % FICHAS.length];
}
function diasEstudiados() {
  const dias = datos.intentos.map((i) => hoyISO(new Date(i.fin || i.inicio)));
  for (const e of Object.values(datos.progreso)) if (e.ultima) dias.push(e.ultima);
  return dias;
}

function pintarInicio() {
  const st = estadisticas(datos.progreso, BANCO);
  const pend = pendientesDeRepaso(datos.progreso, hoyISO(), INDICE).length;
  const ultimo = [...datos.intentos].reverse().find((i) => i.tipo === "simulacro");
  const f = fichaDelDia();
  const n = racha(diasEstudiados());
  $("#vista-inicio").innerHTML = `
    <div class="tarjeta destacada intro">
      <div class="decorado" aria-hidden="true"></div>
      <span class="etiqueta-destacada">Saber Pro · concursos · normas</span>
      <h1 class="destacada-titulo">Tu entrenador</h1>
      <p>Simulacros cronometrados del módulo <b>Análisis de problemáticas psicológicas</b> (50 preguntas: 60 % evaluación, 40 % intervención), práctica para concursos de la <b>CNSC</b> y las normas que rigen tu profesión, con lo que te exigen en la práctica.</p>
      <div class="botones-fila">
        <button class="boton mv-presiona primario" data-accion="simulacro-completo">Simulacro completo</button>
        <button class="boton mv-presiona" data-accion="simulacro-mini">Mini simulacro (20)</button>
        ${pend ? `<button class="boton mv-presiona" data-accion="repasar">Repasar hoy (${pend})</button>` : ""}
      </div>
    </div>
    <div class="cifras">
      <div class="cifra"><span class="cifra-valor">${pctCuenta(st.pct)}</span><span class="cifra-nombre">de aciertos</span></div>
      <div class="cifra"><span class="cifra-valor">${cuenta(st.vistas)}<small>/${st.banco}</small></span><span class="cifra-nombre">preguntas vistas</span></div>
      <div class="cifra"><span class="cifra-valor">${cuenta(pend)}</span><span class="cifra-nombre">por repasar hoy</span></div>
      <div class="cifra"><span class="cifra-valor">${cuenta(n)}</span><span class="cifra-nombre">${n === 1 ? "día seguido" : "días seguidos"}</span></div>
    </div>
    <div class="dos-columnas">
      <div class="tarjeta">
        <h2 class="subtitulo">Ficha del día</h2>
        <p class="ficha-ref">${escapar(f.norma)} · ${escapar(f.ref)}</p>
        <h3 class="ficha-tema">${escapar(f.tema)}</h3>
        <p class="ficha-dice">${escapar(f.dice)}</p>
        <div class="practica"><b>Qué te exige en la práctica</b><p>${escapar(f.practica)}</p></div>
        <div class="botones-fila"><a class="boton mv-presiona" href="#normas">Abrir el normograma</a></div>
      </div>
      <div class="tarjeta">
        <h2 class="subtitulo">Para hoy</h2>
        <ul class="lista-acciones">
          <li><button class="enlace-fila mv-vivo" data-accion="practica-debil"><b>Practicar tu tema más flojo</b><span>${st.temasDebiles[0] ? escapar(st.temasDebiles[0].nombre) + ` · ${pct(st.temasDebiles[0].pct)}` : "Aparece cuando respondas algunas preguntas"}</span></button></li>
          <li><button class="enlace-fila mv-vivo" data-accion="practica-nuevas"><b>10 preguntas que no has visto</b><span>${plural(BANCO_SP.filter((p) => !datos.progreso[p.id]?.vistos).length, "nueva", "nuevas")} en el banco del Saber Pro</span></button></li>
          <li><button class="enlace-fila mv-vivo" data-ir="concursos"><b>Concurso ICBF o Medicina Legal</b><span>${BANCO_CN.length} preguntas de juicio profesional y situacional</span></button></li>
          ${ultimo ? `<li><button class="enlace-fila mv-vivo" data-ir="resultado=${escapar(ultimo.id)}"><b>Último simulacro: ${ultimo.aciertos}/${ultimo.total}</b><span>${fechaHora(ultimo.fin)} · ${pct(ultimo.total ? ultimo.aciertos / ultimo.total : 0)}</span></button></li>` : ""}
        </ul>
      </div>
    </div>`;
}

// ---------- Saber Pro ----------
let filtrosPractica = preferencia("filtros", { afirmacion: "", evidencia: "", contexto: "", tema: "", cuantas: "10", soloNuevas: false });

function pintarSaberPro() {
  const min = datos.ajustes.minutos;
  const cuenta = (f) => BANCO_SP.filter(f).length;
  const temas = [...new Set(BANCO_SP.map((p) => p.tema))].sort((a, b) => a.localeCompare(b, "es"));
  const fp = filtrosPractica;
  const disponibles = filtrar(BANCO_SP, fp).filter((p) => !fp.soloNuevas || !datos.progreso[p.id]?.vistos).length;
  $("#vista-saberpro").innerHTML = `
    <div class="cabeza-vista"><h1>Saber Pro</h1></div>
    <p class="intro-texto">Módulo <b>Análisis de problemáticas psicológicas</b>: 50 preguntas de selección múltiple con única respuesta, en contextos social, clínico y de la salud, educativo y organizacional, con el Código Deontológico y Bioético de fondo. Todas las preguntas de aquí son originales, escritas para practicar el estilo del examen.</p>
    <div class="rejilla">
      <div class="tarjeta modo">
        <h2>Simulacro completo</h2>
        <p>50 preguntas con el reparto del examen: 30 de evaluación y 20 de intervención, proporcionales a las evidencias. Ves las respuestas al terminar.</p>
        <p class="meta-modo">${min} minutos · se pausa si cierras la app</p>
        <button class="boton mv-presiona primario" data-accion="simulacro-completo">Empezar</button>
      </div>
      <div class="tarjeta modo">
        <h2>Mini simulacro</h2>
        <p>20 preguntas con el mismo reparto (12 y 8), para un rato corto entre clases.</p>
        <p class="meta-modo">${Math.round((min * 20) / 50)} minutos</p>
        <button class="boton mv-presiona" data-accion="simulacro-mini">Empezar</button>
      </div>
    </div>
    <div class="tarjeta">
      <h2 class="subtitulo">Práctica libre <span class="sutil">· corrección al instante</span></h2>
      <form id="form-practica" class="filtros" onsubmit="return false">
        <label class="campo"><span>Afirmación</span><select name="afirmacion">
          <option value="">Las dos (${BANCO_SP.length})</option>
          <option value="1">Evaluación (${cuenta((p) => p.afirmacion === 1)})</option>
          <option value="2">Intervención (${cuenta((p) => p.afirmacion === 2)})</option></select></label>
        <label class="campo"><span>Evidencia</span><select name="evidencia"><option value="">Todas</option>
          ${Object.entries(SABER_PRO.evidencias).map(([k, v]) => `<option value="${k}">${k} · ${escapar(v)} (${cuenta((p) => p.evidencia === k)})</option>`).join("")}</select></label>
        <label class="campo"><span>Contexto</span><select name="contexto"><option value="">Todos</option>
          ${Object.entries(CONTEXTOS).map(([k, v]) => `<option value="${k}">${escapar(v)} (${cuenta((p) => p.contexto === k)})</option>`).join("")}</select></label>
        <label class="campo"><span>Tema</span><select name="tema"><option value="">Todos</option>
          ${temas.map((t) => `<option value="${escapar(t)}">${escapar(t)}</option>`).join("")}</select></label>
        <label class="campo"><span>Cuántas</span><select name="cuantas"><option value="10">10</option><option value="20">20</option><option value="todas">Todas</option></select></label>
        <label class="casilla"><input type="checkbox" name="soloNuevas"> Solo las que no he visto</label>
      </form>
      <div class="botones-fila"><button class="boton mv-presiona primario" data-accion="practica-libre" ${disponibles ? "" : "disabled"}>Practicar ${disponibles ? `(${fp.cuantas === "todas" ? disponibles : Math.min(Number(fp.cuantas), disponibles)})` : "· no hay preguntas con esos filtros"}</button></div>
    </div>
    <details class="tarjeta como-es">
      <summary>Cómo es el módulo (guía del ICFES)</summary>
      <ul>
        <li><b>Afirmación 1 · Evaluación (60 %):</b> comprende el proceso de evaluación de problemáticas psicológicas en individuos, grupos, organizaciones y comunidades.</li>
        ${["1.1", "1.2", "1.3"].map((k) => `<li class="sub">${k} · ${escapar(SABER_PRO.evidencias[k])}</li>`).join("")}
        <li><b>Afirmación 2 · Intervención (40 %):</b> comprende el proceso de intervención, considerando factores biológicos y socioculturales, el contexto y la ética profesional.</li>
        ${["2.1", "2.2"].map((k) => `<li class="sub">${k} · ${escapar(SABER_PRO.evidencias[k])}</li>`).join("")}
        <li>Lo presentan estudiantes con al menos el 75 % de los créditos aprobados que su universidad inscribe en el módulo.</li>
      </ul>
    </details>`;
  const f = $("#form-practica").elements;
  for (const [k, v] of Object.entries(fp)) if (f[k]) f[k].type === "checkbox" ? (f[k].checked = !!v) : (f[k].value = v);
  $("#form-practica").addEventListener("change", () => {
    filtrosPractica = { afirmacion: f.afirmacion.value, evidencia: f.evidencia.value, contexto: f.contexto.value, tema: f.tema.value, cuantas: f.cuantas.value, soloNuevas: f.soloNuevas.checked };
    guardarPreferencia("filtros", filtrosPractica);
    pintarSaberPro();
  });
}

// ---------- Concursos ----------
let filtrosConcurso = preferencia("concurso", { entidad: "ICBF", componente: "", cuantas: "20", tiempo: true, inmediata: false });
function pintarConcursos() {
  const fc = filtrosConcurso;
  const pool = BANCO_CN.filter((p) => (!fc.entidad || p.entidad === fc.entidad || (fc.entidad !== "General" && p.entidad === "General")) && (!fc.componente || p.componente === fc.componente));
  const n = fc.cuantas === "todas" ? pool.length : Math.min(Number(fc.cuantas), pool.length);
  const cuenta = (e) => BANCO_CN.filter((p) => p.entidad === e).length;
  $("#vista-concursos").innerHTML = `
    <div class="cabeza-vista"><h1>Concursos de la CNSC</h1></div>
    <p class="intro-texto">Preguntas originales tipo concurso de méritos para cargos de psicólogo: <b>funcionales</b> (lo que sabes hacer en el cargo: restablecimiento de derechos, valoración forense, peritaje, entrevista a víctimas) y <b>comportamentales</b> (juicio situacional: trabajo en equipo, atención al ciudadano, compromiso con lo público). El puntaje mínimo y el peso de cada prueba cambian en cada convocatoria: revísalos en el acuerdo de la tuya.</p>
    <div class="tarjeta">
      <form id="form-concurso" class="filtros" onsubmit="return false">
        <label class="campo"><span>Entidad</span><select name="entidad">
          <option value="">Todas (${BANCO_CN.length})</option>
          ${ENTIDADES.map((e) => `<option value="${e}">${e === "General" ? "Solo generales" : e} (${cuenta(e)}${e !== "General" ? ` + ${cuenta("General")} generales` : ""})</option>`).join("")}</select></label>
        <label class="campo"><span>Prueba</span><select name="componente"><option value="">Funcional y comportamental</option><option value="funcional">Solo funcional</option><option value="comportamental">Solo comportamental</option></select></label>
        <label class="campo"><span>Cuántas</span><select name="cuantas"><option value="10">10</option><option value="20">20</option><option value="todas">Todas</option></select></label>
        <label class="casilla"><input type="checkbox" name="tiempo"> Con tiempo (2 minutos por pregunta)</label>
        <label class="casilla"><input type="checkbox" name="inmediata"> Ver la respuesta después de cada pregunta</label>
      </form>
      <div class="botones-fila"><button class="boton mv-presiona primario" data-accion="concurso" ${n ? "" : "disabled"}>Empezar (${n})</button></div>
    </div>
    <div class="rejilla">
      ${ENTIDADES.map((e) => {
        const st = estadisticas(datos.progreso, BANCO_CN.filter((p) => p.entidad === e));
        return `<div class="tarjeta"><h2 class="subtitulo">${e === "General" ? "Generales" : e}</h2>
          <p class="cifra-chica">${pct(st.pct)} <small>de aciertos · ${st.vistas}/${st.banco} vistas</small></p>
          <p class="sutil">${escapar([...new Set(BANCO_CN.filter((p) => p.entidad === e).map((p) => p.tema))].slice(0, 5).join(" · "))}…</p></div>`;
      }).join("")}
    </div>`;
  const f = $("#form-concurso").elements;
  for (const [k, v] of Object.entries(fc)) if (f[k]) f[k].type === "checkbox" ? (f[k].checked = !!v) : (f[k].value = v);
  $("#form-concurso").addEventListener("change", () => {
    filtrosConcurso = { entidad: f.entidad.value, componente: f.componente.value, cuantas: f.cuantas.value, tiempo: f.tiempo.checked, inmediata: f.inmediata.checked };
    guardarPreferencia("concurso", filtrosConcurso);
    pintarConcursos();
  });
}

// ---------- intento en curso ----------
// Vive en este dispositivo hasta que lo terminas; al terminar queda en el historial (y se sincroniza).
let enCurso = preferencia("en-curso", null);
if (enCurso && !INDICE.has(enCurso.preguntas?.[0])) enCurso = null;
if (enCurso?.desde) enCurso.desde = null; // el rato con la app cerrada no cuenta
let reloj = null;
const guardarEnCurso = () => guardarPreferencia("en-curso", enCurso || undefined);

function empezar({ tipo, modo, titulo, ids, minutos = null, inmediata = false }) {
  if (!ids.length) { toast("No hay preguntas con esos filtros."); return; }
  if (enCurso && !confirm(`Tienes «${enCurso.titulo}» sin terminar. ¿Lo descartas y empiezas otro?`)) { ir("examen"); return; }
  enCurso = {
    id: nuevoId(), tipo, modo, titulo, preguntas: ids, respuestas: {}, marcadas: [], contadas: [],
    inicio: Date.now(), usadoMs: 0, limiteMs: minutos ? minutos * 60e3 : null, inmediata, actual: 0, desde: Date.now(),
  };
  guardarEnCurso();
  ir("examen");
}

// Tiempo usado: lo acumulado más el tramo actual (si la pestaña está visible).
const usadoMs = () => (enCurso ? enCurso.usadoMs + (enCurso.desde ? Date.now() - enCurso.desde : 0) : 0);
function pausar() {
  if (!enCurso || !enCurso.desde) return;
  enCurso.usadoMs += Date.now() - enCurso.desde;
  enCurso.desde = null;
  guardarEnCurso();
}
function reanudar() {
  if (!enCurso || enCurso.desde) return;
  enCurso.desde = Date.now();
  guardarEnCurso();
}
document.addEventListener("visibilitychange", () => {
  if (vistaActual !== "examen") return;
  document.hidden ? pausar() : reanudar();
});

function tic() {
  if (!enCurso || vistaActual !== "examen") return;
  const el = $("#reloj");
  if (!el) return;
  const usado = usadoMs() / 1000;
  if (enCurso.limiteMs) {
    const queda = enCurso.limiteMs / 1000 - usado;
    el.textContent = duracion(queda);
    el.classList.toggle("poco", queda < 300);
    if (queda <= 0) { toast("Se acabó el tiempo."); terminar(); }
  } else el.textContent = duracion(usado);
}

function pintarExamen() {
  clearInterval(reloj);
  if (!enCurso) return;
  reanudar();
  const ex = enCurso;
  const i = Math.min(ex.actual, ex.preguntas.length - 1);
  const p = INDICE.get(ex.preguntas[i]);
  const r = ex.respuestas[p.id];
  const respondidas = Object.keys(ex.respuestas).length;
  const revelada = ex.inmediata && r !== undefined;
  const marcada = ex.marcadas.includes(p.id);
  $("#vista-examen").innerHTML = `
    <div class="examen-cabeza">
      <div class="examen-titulo"><b>${escapar(ex.titulo)}</b><span>${i + 1} de ${ex.preguntas.length} · ${respondidas} respondidas</span></div>
      <span id="reloj" class="reloj" title="${ex.limiteMs ? "Tiempo que queda" : "Tiempo usado"}"></span>
      <button class="boton" data-accion="salir-examen" title="Se guarda y puedes seguir después">Pausar</button>
      <button class="boton primario" data-accion="terminar">Terminar</button>
    </div>
    <div class="progreso-examen"><i style="width:${(respondidas / ex.preguntas.length) * 100}%"></i></div>
    <article class="tarjeta pregunta">
      <div class="etiquetas-pregunta">${etiquetaPregunta(p, { completa: ex.inmediata })}</div>
      <div class="caso">${escapar(p.caso)}</div>
      <p class="enunciado">${escapar(p.enunciado)}</p>
      ${revelada ? revision(p, r) : `<ol class="opciones">${p.opciones.map((o, k) => `<li><button type="button" class="opcion" data-opcion="${k}" aria-pressed="${r === k}"><span class="letra">${LETRAS[k]}</span><span>${escapar(o)}</span></button></li>`).join("")}</ol>`}
      ${revelada ? `<p class="veredicto ${r === p.correcta ? "bien" : "riesgo"}">${r === p.correcta ? "¡Bien!" : `Marcaste ${LETRAS[r]}. La respuesta es ${LETRAS[p.correcta]}.`}</p>` : ""}
    </article>
    <div class="examen-pie">
      <button class="boton" data-accion="anterior" ${i === 0 ? "disabled" : ""}>← Anterior</button>
      <button class="boton ${marcada ? "activo" : ""}" data-accion="marcar" aria-pressed="${marcada}">${marcada ? "★ Marcada" : "☆ Marcar para repasar"}</button>
      ${i < ex.preguntas.length - 1 ? `<button class="boton primario" data-accion="siguiente">Siguiente →</button>` : `<button class="boton primario" data-accion="terminar">Terminar</button>`}
    </div>
    <div class="mapa" aria-label="Ir a la pregunta">${ex.preguntas.map((id, k) => {
      const rr = ex.respuestas[id];
      const est = rr === undefined ? "" : ex.inmediata ? (rr === INDICE.get(id).correcta ? "bien" : "mal") : "hecha";
      return `<button type="button" data-ir-pregunta="${k}" class="${est} ${k === i ? "actual" : ""} ${ex.marcadas.includes(id) ? "marcada" : ""}">${k + 1}</button>`;
    }).join("")}</div>
    <p class="ayuda atajos">Atajos: <kbd>A</kbd>–<kbd>D</kbd> o <kbd>1</kbd>–<kbd>4</kbd> responder · <kbd>←</kbd> <kbd>→</kbd> moverte · <kbd>M</kbd> marcar</p>`;
  tic();
  reloj = setInterval(tic, 1000);
}

function responder(k) {
  const ex = enCurso;
  const p = INDICE.get(ex.preguntas[ex.actual]);
  if (ex.inmediata && ex.respuestas[p.id] !== undefined) return; // ya revelada
  ex.respuestas[p.id] = k;
  if (ex.inmediata) {
    // En práctica la respuesta cuenta de una vez, aunque no termines.
    datos.progreso[p.id] = registrarRespuesta(datos.progreso[p.id], k === p.correcta);
    ex.contadas.push(p.id);
    guardar();
  }
  guardarEnCurso();
  if (!ex.inmediata && ex.actual < ex.preguntas.length - 1) {
    pintarExamen();
    setTimeout(() => { if (enCurso === ex && vistaActual === "examen") { ex.actual++; guardarEnCurso(); pintarExamen(); } }, 220);
  } else pintarExamen();
}

function mover(d) {
  const n = enCurso.actual + d;
  if (n < 0 || n >= enCurso.preguntas.length) return;
  enCurso.actual = n;
  guardarEnCurso();
  pintarExamen();
  scrollTo({ top: 0, behavior: "smooth" });
}

function terminar({ preguntar = false } = {}) {
  const ex = enCurso;
  if (!ex) return;
  const faltan = ex.preguntas.length - Object.keys(ex.respuestas).length;
  if (preguntar && faltan && !confirm(`Te ${faltan === 1 ? "falta 1 pregunta" : `faltan ${faltan} preguntas`}. ¿Terminar de todos modos? Las que no respondiste cuentan como erradas.`)) return;
  clearInterval(reloj);
  pausar();
  const hoy = hoyISO();
  const contadas = new Set(ex.contadas);
  for (const id of ex.preguntas) {
    const p = INDICE.get(id);
    if (!p) continue;
    const r = ex.respuestas[id];
    if (!contadas.has(id) && r !== undefined) datos.progreso[id] = registrarRespuesta(datos.progreso[id], r === p.correcta, hoy);
    if (!contadas.has(id) && r === undefined && ex.tipo === "simulacro") datos.progreso[id] = registrarRespuesta(datos.progreso[id], false, hoy);
    if (ex.marcadas.includes(id)) datos.progreso[id] = { ...(datos.progreso[id] || { caja: 0, vistos: 0, aciertos: 0, fallos: 0 }), marcada: true, proxima: datos.progreso[id]?.proxima || hoy };
  }
  const nota = calificar(ex, INDICE);
  const intento = {
    id: ex.id, tipo: ex.tipo, modo: ex.modo, titulo: ex.titulo, preguntas: ex.preguntas, respuestas: ex.respuestas,
    marcadas: ex.marcadas, inicio: ex.inicio, fin: Date.now(), segundos: Math.round(ex.usadoMs / 1000),
    limiteMin: ex.limiteMs ? Math.round(ex.limiteMs / 60e3) : null, inmediata: ex.inmediata, aciertos: nota.aciertos, total: nota.total,
  };
  datos.intentos.push(intento);
  enCurso = null;
  guardarEnCurso();
  guardar();
  ir(`resultado=${intento.id}`);
}

document.addEventListener("keydown", (e) => {
  if (vistaActual !== "examen" || !enCurso || e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]")) return;
  if (e.target.closest("input, select, textarea")) return;
  const k = e.key.toLowerCase();
  const n = "abcd".indexOf(k) >= 0 ? "abcd".indexOf(k) : "1234".indexOf(k);
  if (n >= 0) { responder(n); e.preventDefault(); }
  else if (e.key === "ArrowRight") mover(1);
  else if (e.key === "ArrowLeft") mover(-1);
  else if (k === "m") marcar();
});
function marcar() {
  const id = enCurso.preguntas[enCurso.actual];
  const i = enCurso.marcadas.indexOf(id);
  i >= 0 ? enCurso.marcadas.splice(i, 1) : enCurso.marcadas.push(id);
  guardarEnCurso();
  pintarExamen();
}

// ---------- resultado ----------
let filtroResultado = "errores";
function pintarResultado() {
  const it = datos.intentos.find((x) => x.id === parametro);
  const el = $("#vista-resultado");
  if (!it) { el.innerHTML = `<p class="vacio">No encontré ese intento (quizá aún no llega de tu otro dispositivo).</p><a class="boton mv-presiona" href="#progreso">Ver el historial</a>`; return; }
  const nota = calificar(it, INDICE);
  const meta = datos.ajustes.meta / 100;
  const esSP = it.modo !== "cnsc";
  const filas = nota.filas.filter((f) => filtroResultado === "todas" || (filtroResultado === "errores" ? !f.acierto : it.marcadas?.includes(f.id)));
  const errores = nota.filas.filter((f) => !f.acierto).map((f) => f.id);
  el.innerHTML = `
    <a class="enlace volver" href="#${it.modo === "repaso" ? "repaso" : esSP ? "saberpro" : "concursos"}">← ${it.modo === "repaso" ? "Repaso" : esSP ? "Saber Pro" : "Concursos"}</a>
    <div class="tarjeta destacada resultado">
      <div class="decorado" aria-hidden="true"></div>
      <span class="etiqueta-destacada">${escapar(it.titulo)} · ${fechaHora(it.fin)}</span>
      <div class="resultado-cifra"><span class="destacada-cifra">${cuenta(nota.aciertos)}<small>/${nota.total}</small></span><span class="resultado-pct">${pctCuenta(nota.pct)}</span></div>
      <p>${nota.pct >= meta ? "Pasaste tu meta" : `Tu meta es ${datos.ajustes.meta} %`} · ${duracion(it.segundos)}${it.limiteMin ? ` de ${it.limiteMin} min` : ""}${nota.sinResponder ? ` · ${plural(nota.sinResponder, "sin responder", "sin responder")}` : ""}</p>
      <div class="botones-fila">
        ${errores.length ? `<button class="boton mv-presiona primario" data-accion="repetir-errores" data-ids="${escapar(errores.join(","))}">Practicar los ${plural(errores.length, "error", "errores")} ahora</button>` : ""}
        <a class="boton mv-presiona" href="#repaso">Ir a Repaso</a>
      </div>
    </div>
    <div class="dos-columnas">
      ${esSP ? `<div class="tarjeta"><h2 class="subtitulo">Por afirmación</h2>${barras(nota.porAfirmacion)}<h2 class="subtitulo">Por evidencia</h2>${barras(nota.porEvidencia)}</div>
        <div class="tarjeta"><h2 class="subtitulo">Por contexto</h2>${barras(nota.porContexto)}</div>`
      : `<div class="tarjeta"><h2 class="subtitulo">Por entidad</h2>${barras(nota.porEntidad)}</div>
        <div class="tarjeta"><h2 class="subtitulo">Por prueba</h2>${barras(nota.porComponente)}</div>`}
    </div>
    <div class="cabeza-vista"><h2>Revisión</h2><div class="espaciador"></div>
      <div class="segmentado" id="filtro-resultado">
        <button type="button" data-filtro="errores" aria-pressed="${filtroResultado === "errores"}">Errores (${errores.length})</button>
        <button type="button" data-filtro="marcadas" aria-pressed="${filtroResultado === "marcadas"}">Marcadas (${it.marcadas?.length || 0})</button>
        <button type="button" data-filtro="todas" aria-pressed="${filtroResultado === "todas"}">Todas</button>
      </div></div>
    ${filas.length ? filas.map((f) => `
      <article class="tarjeta pregunta revisada mv-aparece ${f.acierto ? "acierto" : "fallo"}">
        <div class="etiquetas-pregunta"><span class="num">${it.preguntas.indexOf(f.id) + 1}</span>${etiquetaPregunta(f.p)}<span class="estado">${f.acierto ? "✓ Bien" : f.respondida ? `✗ Marcaste ${LETRAS[f.respuesta]}` : "Sin responder"}</span></div>
        <details class="caso-plegable"><summary>Caso</summary><div class="caso">${escapar(f.p.caso)}</div></details>
        <p class="enunciado">${escapar(f.p.enunciado)}</p>
        ${revision(f.p, f.respuesta)}
      </article>`).join("") : `<p class="vacio">${filtroResultado === "errores" ? "Sin errores. ¡Muy bien!" : "Nada que mostrar aquí."}</p>`}`;
  $("#filtro-resultado").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filtro]");
    if (b) { filtroResultado = b.dataset.filtro; pintarResultado(); }
  });
}

// ---------- repaso ----------
function pintarRepaso() {
  const hoy = hoyISO();
  const pend = pendientesDeRepaso(datos.progreso, hoy, INDICE);
  const todos = enRepaso(datos.progreso, INDICE);
  const porTema = {};
  for (const id of todos) {
    const p = INDICE.get(id);
    (porTema[p.tema] ??= []).push(id);
  }
  const temas = Object.entries(porTema).sort((a, b) => b[1].length - a[1].length);
  const marcadas = Object.entries(datos.progreso).filter(([id, e]) => e.marcada && INDICE.has(id)).map(([id]) => id);
  $("#vista-repaso").innerHTML = `
    <div class="cabeza-vista"><h1>Repaso</h1></div>
    <p class="intro-texto">Cada pregunta que fallas vuelve a aparecer: hoy, luego en 1, 3, 7, 16 y 35 días si la sigues acertando. Si la fallas otra vez, vuelve al principio. Las que marcas con ★ también entran.</p>
    <div class="tarjeta destacada">
      <div class="decorado" aria-hidden="true"></div>
      <span class="etiqueta-destacada">Para hoy</span>
      <span class="destacada-cifra">${cuenta(pend.length)}</span>
      <p>${pend.length ? `${plural(pend.length, "pregunta te toca", "preguntas te tocan")} hoy.` : todos.length ? "Hoy no te toca nada. Vuelve mañana o practica algo nuevo." : "Aún no tienes preguntas falladas. Haz un simulacro para empezar."}</p>
      <div class="botones-fila">
        ${pend.length ? `<button class="boton mv-presiona primario" data-accion="repasar">Repasar ahora</button>` : ""}
        ${todos.length ? `<button class="boton mv-presiona" data-accion="repasar-todo">Repasar todo lo fallado (${todos.length})</button>` : ""}
        ${marcadas.length ? `<button class="boton mv-presiona" data-accion="repasar-marcadas">Solo las marcadas (${marcadas.length})</button>` : ""}
      </div>
    </div>
    ${temas.length ? `<h2 class="subtitulo">Por tema</h2><div class="lista-temas">${temas.map(([t, ids]) => {
      const vence = ids.filter((id) => pend.includes(id)).length;
      return `<div class="fila-tema"><div><b>${escapar(t)}</b><span class="sutil">${plural(ids.length, "pregunta", "preguntas")}${vence ? ` · ${vence} para hoy` : ""}</span></div>
        <button class="boton mv-presiona" data-accion="practicar-ids" data-ids="${escapar(ids.join(","))}" data-titulo="${escapar(t)}">Practicar</button></div>`;
    }).join("")}</div>
    <h2 class="subtitulo">Próximas</h2>
    <div class="lista-temas">${todos.map((id) => ({ id, e: datos.progreso[id] })).sort((a, b) => String(a.e.proxima).localeCompare(String(b.e.proxima))).slice(0, 30).map(({ id, e }) => {
      const p = INDICE.get(id);
      return `<div class="fila-tema mv-aparece"><div><b>${escapar(p.tema)}</b><span class="sutil">${escapar(p.enunciado.slice(0, 110))}${p.enunciado.length > 110 ? "…" : ""}</span></div>
        <span class="caja" title="Caja ${e.caja + 1} de ${INTERVALOS.length}">${!e.proxima || e.proxima <= hoy ? "hoy" : fechaCorta(e.proxima)}${e.marcada ? " ★" : ""}</span></div>`;
    }).join("")}</div>` : ""}`;
}

// ---------- normas ----------
let filtroNormas = { texto: "", norma: "", contexto: "", favoritas: false };
function pintarNormas() {
  if (parametro && NORMA.has(parametro)) { filtroNormas = { ...filtroNormas, norma: parametro, texto: "" }; parametro = null; history.replaceState(null, "", "#normas"); }
  const fn = filtroNormas;
  const el = $("#vista-normas");
  if (!el.dataset.armado) {
    el.innerHTML = `
      <div class="cabeza-vista"><h1>Normograma del psicólogo</h1></div>
      <p class="intro-texto">Fichas buscables de las normas que rigen tu ejercicio, cada una con lo que te exige en la práctica. Se verificaron en textos oficiales el ${escapar(fechaCorta(NORMAS[0].verificado || "2026-12-12"))}; antes de usarlas en un caso real, revisa la norma vigente en la fuente.</p>
      <label class="caja-buscar grande"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>
        <input type="search" id="buscar-normas" placeholder="Busca: secreto profesional, consentimiento de menores, historia clínica, riesgo mínimo…" autocomplete="off" aria-label="Buscar en las normas"></label>
      <div class="chips" id="chips-normas"></div>
      <div class="chips" id="chips-contexto"></div>
      <div id="normas-info"></div>
      <div id="normas-resultados" class="fichas"></div>`;
    el.dataset.armado = "1";
    $("#buscar-normas").addEventListener("input", (e) => { filtroNormas.texto = e.target.value; pintarResultadosNormas(); });
  }
  $("#buscar-normas").value = fn.texto;
  $("#chips-normas").innerHTML = `<button type="button" class="chip mv-presiona" data-filtro-norma="" aria-pressed="${!fn.norma && !fn.favoritas}">Todas</button>
    ${NORMAS.map((n) => `<button type="button" class="chip mv-presiona" data-filtro-norma="${n.id}" aria-pressed="${fn.norma === n.id}">${escapar(n.nombre)}</button>`).join("")}
    <button type="button" class="chip mv-presiona" data-filtro-norma="★" aria-pressed="${fn.favoritas}">★ Guardadas (${datos.favoritas.length})</button>`;
  $("#chips-contexto").innerHTML = `<span class="sutil chips-titulo">Contexto:</span><button type="button" class="chip mv-presiona chico" data-filtro-contexto="" aria-pressed="${!fn.contexto}">Cualquiera</button>
    ${Object.entries(CONTEXTOS).map(([k, v]) => `<button type="button" class="chip mv-presiona chico" data-filtro-contexto="${k}" aria-pressed="${fn.contexto === k}">${escapar(v)}</button>`).join("")}`;
  pintarResultadosNormas();
}

function tarjetaFicha(f) {
  const fav = datos.favoritas.includes(f.id);
  const rel = BANCO.filter((p) => p.normas?.includes(f.normaId)).length;
  return `<article class="tarjeta ficha mv-aparece">
    <div class="ficha-cabeza"><p class="ficha-ref">${escapar(f.norma)} · ${escapar(f.ref)}</p>
      <button type="button" class="boton mv-presiona boton-icono fantasma estrella" data-favorita="${escapar(f.id)}" aria-pressed="${fav}" title="${fav ? "Quitar de guardadas" : "Guardar"}">${fav ? "★" : "☆"}</button></div>
    <h3 class="ficha-tema">${escapar(f.tema)}</h3>
    <p class="ficha-dice">${escapar(f.dice)}</p>
    <div class="practica"><b>Qué te exige en la práctica</b><p>${escapar(f.practica)}</p></div>
    <div class="ficha-pie">${(f.etiquetas || []).map((t) => `<button type="button" class="etiqueta" data-buscar="${escapar(t)}">#${escapar(t)}</button>`).join("")}
      ${rel ? `<button type="button" class="enlace" data-accion="practicar-norma" data-norma="${escapar(f.normaId)}">Practicar preguntas de esta norma (${rel})</button>` : ""}</div>
  </article>`;
}

function pintarResultadosNormas() {
  const fn = filtroNormas;
  let res = buscarFichas(NORMAS, { texto: fn.texto, norma: fn.norma || null, contexto: fn.contexto || null });
  if (fn.favoritas) res = res.filter((f) => datos.favoritas.includes(f.id));
  const n = fn.norma ? NORMA.get(fn.norma) : null;
  $("#normas-info").innerHTML = n ? `<div class="tarjeta norma-info">
      <h2>${escapar(n.nombre)}</h2><p class="sutil">${escapar(n.titulo)}</p>
      <p>${escapar(n.resumen)}</p>
      <dl class="datos-norma"><dt>Expide</dt><dd>${escapar(n.emisor)}</dd><dt>Fecha</dt><dd>${escapar(n.fecha)}</dd><dt>Vigencia</dt><dd>${escapar(n.vigencia || "")}</dd></dl>
      <a class="enlace" href="${escapar(n.fuente)}" target="_blank" rel="noopener">Leer el texto oficial ↗</a></div>` : "";
  $("#normas-resultados").innerHTML = res.length ? `<p class="sutil contador-fichas">${plural(res.length, "ficha", "fichas")}</p>` + res.map(tarjetaFicha).join("")
    : `<p class="vacio">No encontré fichas con «${escapar(fn.texto)}». Prueba con otra palabra o quita los filtros.</p>`;
}

// ---------- progreso ----------
function pintarProgreso() {
  const st = estadisticas(datos.progreso, BANCO_SP);
  const stc = estadisticas(datos.progreso, BANCO_CN);
  const sims = datos.intentos.filter((i) => i.tipo === "simulacro" && i.modo === "saberpro" && i.total >= 20);
  const historial = [...datos.intentos].reverse();
  $("#vista-progreso").innerHTML = `
    <div class="cabeza-vista"><h1>Progreso</h1></div>
    <div class="cifras">
      <div class="cifra"><span class="cifra-valor">${pctCuenta(st.pct)}</span><span class="cifra-nombre">aciertos Saber Pro</span></div>
      <div class="cifra"><span class="cifra-valor">${pctCuenta(stc.pct)}</span><span class="cifra-nombre">aciertos concursos</span></div>
      <div class="cifra"><span class="cifra-valor">${cuenta(st.dominadas + stc.dominadas)}</span><span class="cifra-nombre">dominadas (3+ aciertos seguidos)</span></div>
      <div class="cifra"><span class="cifra-valor">${cuenta(datos.intentos.length)}</span><span class="cifra-nombre">intentos</span></div>
    </div>
    ${sims.length >= 2 ? `<div class="tarjeta"><h2 class="subtitulo">Tus simulacros</h2>${grafica(sims)}</div>` : ""}
    <div class="dos-columnas">
      <div class="tarjeta"><h2 class="subtitulo">Saber Pro por afirmación</h2>${barras(st.porAfirmacion, { detalle: (x) => `${x.aciertos}/${x.respuestas}` })}
        <h2 class="subtitulo">Por evidencia</h2>${barras(st.porEvidencia, { detalle: (x) => `${x.aciertos}/${x.respuestas}` })}</div>
      <div class="tarjeta"><h2 class="subtitulo">Por contexto</h2>${barras(st.porContexto, { detalle: (x) => `${x.aciertos}/${x.respuestas}` })}
        <h2 class="subtitulo">Concursos por entidad</h2>${barras(stc.porEntidad, { detalle: (x) => `${x.aciertos}/${x.respuestas}` })}</div>
    </div>
    <div class="tarjeta"><h2 class="subtitulo">Temas para reforzar</h2>
      ${[...st.temasDebiles, ...stc.temasDebiles].length ? `<div class="lista-temas">${[...st.temasDebiles, ...stc.temasDebiles].sort((a, b) => a.pct - b.pct).slice(0, 8).map((t) => `<div class="fila-tema"><div><b>${escapar(t.nombre)}</b><span class="sutil">${pct(t.pct)} · ${t.aciertos}/${t.respuestas}</span></div>
        <button class="boton mv-presiona" data-accion="practicar-tema" data-tema="${escapar(t.nombre)}">Practicar</button></div>`).join("")}</div>` : `<p class="vacio">Cuando respondas preguntas, aquí salen los temas donde aciertas menos del 70 %.</p>`}</div>
    <div class="tarjeta"><h2 class="subtitulo">Historial</h2>
      ${historial.length ? `<div class="tabla-historial">${historial.map((i) => `<button class="fila-historial mv-aparece" data-ir="resultado=${escapar(i.id)}">
        <span>${fechaHora(i.fin)}</span><b>${escapar(i.titulo)}</b><span>${i.aciertos}/${i.total} · ${pct(i.total ? i.aciertos / i.total : 0)}</span><span class="sutil">${duracion(i.segundos)}</span></button>`).join("")}</div>` : `<p class="vacio">Aún no has terminado ningún intento.</p>`}</div>`;
}

function grafica(sims) {
  const ult = sims.slice(-12);
  const w = 600, h = 160, pad = 26;
  const x = (i) => pad + (i * (w - 2 * pad)) / Math.max(1, ult.length - 1);
  const y = (v) => h - pad - v * (h - 2 * pad);
  const pts = ult.map((s, i) => [x(i), y(s.aciertos / s.total)]);
  const meta = datos.ajustes.meta / 100;
  return `<svg class="grafica" viewBox="0 0 ${w} ${h}" role="img" aria-label="Porcentaje de aciertos en tus últimos simulacros">
    <line x1="${pad}" x2="${w - pad}" y1="${y(meta)}" y2="${y(meta)}" class="linea-meta"/>
    <text x="${w - pad}" y="${y(meta) - 5}" text-anchor="end" class="texto-meta">meta ${datos.ajustes.meta} %</text>
    <polyline points="${pts.map((p) => p.join(",")).join(" ")}" class="linea"/>
    ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" class="punto"><title>${fechaHora(ult[i].fin)} · ${ult[i].aciertos}/${ult[i].total}</title></circle>`).join("")}
  </svg>`;
}

// ---------- acciones ----------
function idsDe(b) { return (b.dataset.ids || "").split(",").filter((id) => INDICE.has(id)); }
function practicar(ids, titulo, modo = "saberpro") {
  empezar({ tipo: "practica", modo, titulo, ids: barajar(ids), inmediata: true });
}

document.addEventListener("click", (e) => {
  const irA = e.target.closest("[data-ir]");
  if (irA) { ir(irA.dataset.ir); return; }
  const norma = e.target.closest("[data-ir-norma]");
  if (norma) { ir(`normas=${norma.dataset.irNorma}`); return; }
  const op = e.target.closest("[data-opcion]");
  if (op && enCurso) { responder(Number(op.dataset.opcion)); return; }
  const ip = e.target.closest("[data-ir-pregunta]");
  if (ip && enCurso) { enCurso.actual = Number(ip.dataset.irPregunta); guardarEnCurso(); pintarExamen(); return; }
  const fnorma = e.target.closest("[data-filtro-norma]");
  if (fnorma) {
    const v = fnorma.dataset.filtroNorma;
    filtroNormas = { ...filtroNormas, norma: v === "★" ? "" : v, favoritas: v === "★" };
    pintarNormas();
    return;
  }
  const fctx = e.target.closest("[data-filtro-contexto]");
  if (fctx) { filtroNormas.contexto = fctx.dataset.filtroContexto; pintarNormas(); return; }
  const fav = e.target.closest("[data-favorita]");
  if (fav) {
    const id = fav.dataset.favorita;
    const i = datos.favoritas.indexOf(id);
    i >= 0 ? datos.favoritas.splice(i, 1) : datos.favoritas.push(id);
    guardar();
    pintarNormas();
    return;
  }
  const et = e.target.closest("[data-buscar]");
  if (et) { filtroNormas = { ...filtroNormas, texto: et.dataset.buscar, norma: "", favoritas: false }; pintarNormas(); return; }

  const b = e.target.closest("[data-accion]");
  if (!b) return;
  const min = datos.ajustes.minutos;
  switch (b.dataset.accion) {
    case "simulacro-completo":
      empezar({ tipo: "simulacro", modo: "saberpro", titulo: "Simulacro Saber Pro", ids: armarSaberPro(BANCO, { progreso: datos.progreso }), minutos: min });
      break;
    case "simulacro-mini":
      empezar({ tipo: "simulacro", modo: "saberpro", titulo: "Mini simulacro", ids: armarSaberPro(BANCO, { n: 20, progreso: datos.progreso }), minutos: Math.round((min * 20) / 50) });
      break;
    case "practica-libre": {
      const fp = filtrosPractica;
      let ids = filtrar(BANCO_SP, fp).filter((p) => !fp.soloNuevas || !datos.progreso[p.id]?.vistos).map((p) => p.id);
      ids = barajar(ids);
      if (fp.cuantas !== "todas") ids = ids.slice(0, Number(fp.cuantas));
      const partes = [fp.afirmacion && SABER_PRO.afirmaciones[fp.afirmacion], fp.evidencia, fp.contexto && CONTEXTOS[fp.contexto], fp.tema].filter(Boolean);
      empezar({ tipo: "practica", modo: "saberpro", titulo: `Práctica${partes.length ? ` · ${partes.join(" · ")}` : ""}`, ids, inmediata: true });
      break;
    }
    case "practica-nuevas":
      practicar(BANCO_SP.filter((p) => !datos.progreso[p.id]?.vistos).map((p) => p.id).slice(0, 10), "10 preguntas nuevas");
      break;
    case "practica-debil": {
      const t = estadisticas(datos.progreso, BANCO).temasDebiles[0];
      if (!t) { toast("Responde algunas preguntas primero."); break; }
      practicar(BANCO.filter((p) => p.tema === t.nombre).map((p) => p.id), t.nombre, BANCO.find((p) => p.tema === t.nombre)?.modo);
      break;
    }
    case "practicar-tema": {
      const ids = BANCO.filter((p) => p.tema === b.dataset.tema).map((p) => p.id);
      practicar(ids, b.dataset.tema, INDICE.get(ids[0])?.modo);
      break;
    }
    case "practicar-norma": {
      const n = NORMA.get(b.dataset.norma);
      practicar(BANCO.filter((p) => p.normas?.includes(n.id)).map((p) => p.id).slice(0, 20), `Preguntas · ${n.nombre}`);
      break;
    }
    case "concurso": {
      const fc = filtrosConcurso;
      const cuantas = fc.cuantas === "todas" ? 999 : Number(fc.cuantas);
      const ids = armarConcurso(BANCO, { n: cuantas, entidad: fc.entidad || null, componente: fc.componente || null, progreso: datos.progreso });
      empezar({ tipo: fc.inmediata ? "practica" : "simulacro", modo: "cnsc", titulo: `Concurso${fc.entidad ? ` · ${fc.entidad}` : ""}${fc.componente ? ` · ${fc.componente}` : ""}`, ids, minutos: fc.tiempo ? ids.length * 2 : null, inmediata: fc.inmediata });
      break;
    }
    case "repasar": practicar(pendientesDeRepaso(datos.progreso, hoyISO(), INDICE), "Repaso de hoy", "repaso"); break;
    case "repasar-todo": practicar(enRepaso(datos.progreso, INDICE), "Repaso de todo lo fallado", "repaso"); break;
    case "repasar-marcadas": practicar(Object.entries(datos.progreso).filter(([id, e]) => e.marcada && INDICE.has(id)).map(([id]) => id), "Marcadas", "repaso"); break;
    case "practicar-ids": practicar(idsDe(b), b.dataset.titulo || "Práctica", "repaso"); break;
    case "repetir-errores": practicar(idsDe(b), "Errores del intento"); break;
    case "anterior": mover(-1); break;
    case "siguiente": mover(1); break;
    case "marcar": marcar(); break;
    case "terminar": terminar({ preguntar: true }); break;
    case "salir-examen": pausar(); clearInterval(reloj); ir("inicio"); toast("Quedó en pausa. Puedes seguir desde Inicio."); break;
    case "seguir-examen": ir("examen"); break;
    case "descartar-examen":
      if (confirm("¿Descartar el intento sin terminar? Lo que respondiste en modo práctica ya quedó contado.")) { enCurso = null; guardarEnCurso(); pintar(); pintarAvisoEnCurso(); }
      break;
  }
});

// Aviso arriba si hay un intento en pausa.
function pintarAvisoEnCurso() {
  const el = $("#aviso-en-curso");
  if (!enCurso || vistaActual === "examen") { el?.remove(); return; }
  // Si ya está a la vista solo se actualiza: así no vuelve a entrar en cada cambio de pestaña.
  const div = el || document.createElement("div");
  div.id = "aviso-en-curso";
  div.className = "aviso mv-aviso";
  div.innerHTML = `<p><b>${escapar(enCurso.titulo)}</b> está en pausa: ${Object.keys(enCurso.respuestas).length} de ${enCurso.preguntas.length} respondidas.</p>
    <button class="boton mv-presiona primario" data-accion="seguir-examen">Seguir</button><button class="boton mv-presiona fantasma" data-accion="descartar-examen">Descartar</button>`;
  if (!el) $("#principal").prepend(div);
}
addEventListener("hashchange", pintarAvisoEnCurso);

// ---------- estado de sincronización ----------
const TEXTO_SYNC = {
  [ESTADOS.SIN_CONFIGURAR]: "Sin conectar",
  [ESTADOS.BLOQUEADO]: "Falta contraseña",
  [ESTADOS.SINCRONIZADO]: "Sincronizado",
  [ESTADOS.PENDIENTE]: "Guardando…",
  [ESTADOS.SINCRONIZANDO]: "Sincronizando…",
  [ESTADOS.ERROR]: "Error",
  [ESTADOS.SIN_CONEXION]: "Sin conexión",
};
function pintarEstadoSync(e, mensaje) {
  const b = $("#boton-sync");
  b.dataset.estado = e;
  $(".texto", b).textContent = TEXTO_SYNC[e] || e;
  b.title = mensaje || TEXTO_SYNC[e] || "";
  let html = "";
  if (e === ESTADOS.ERROR) {
    html = `<div class="aviso mv-aviso alerta"><p><b>No se pudo sincronizar.</b> ${escapar(mensaje)} Tu avance sigue guardado en este dispositivo.</p>
      <button class="boton mv-presiona" data-accion-app="reintentar">Reintentar</button></div>`;
  } else if (e === ESTADOS.BLOQUEADO) {
    html = `<div class="aviso mv-aviso alerta"><p>${escapar(mensaje || "Escribe tu contraseña de cifrado para sincronizar en este dispositivo.")}</p>
      <button class="boton mv-presiona primario" data-accion-app="desbloquear">Escribir contraseña</button></div>`;
  } else if (e === ESTADOS.SIN_CONFIGURAR && !preferencia("aviso-sync-oculto", false)) {
    html = `<div class="aviso mv-aviso"><p>Tu avance está guardado solo en este dispositivo. Conecta tu repo privado <code>saber-datos</code> para tenerlo también en el PC o el celular.</p>
      <button class="boton mv-presiona primario" data-accion-app="conectar">Conectar</button>
      <button class="boton mv-presiona fantasma" data-accion-app="ocultar-aviso-sync">Después</button></div>`;
  }
  // Solo se reescribe si cambió: así un aviso no vuelve a entrar cada vez que se guarda algo.
  const avisos = $("#avisos");
  if (avisos.dataset.html !== html) { avisos.innerHTML = html; avisos.dataset.html = html; }
  pintarCheckSync(e);
  if ($("#dialogo-ajustes").open) pintarAjustesSync();
}

// Check que se dibuja al quedar sincronizado (efecto 12), en lugar del punto.
let estadoSyncAnterior = null;
function pintarCheckSync(e) {
  const punto = $("#boton-sync .punto");
  if (!punto) return;
  const sincronizado = e === ESTADOS.SINCRONIZADO;
  if (sincronizado && estadoSyncAnterior !== null && estadoSyncAnterior !== ESTADOS.SINCRONIZADO) {
    punto.classList.add("con-check");
    punto.innerHTML = `<svg viewBox="0 0 12 12" aria-hidden="true"><path class="mv-trazo" pathLength="1" d="M2.5 6.4 5 8.8 9.6 3.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  } else if (!sincronizado) {
    punto.classList.remove("con-check");
    punto.innerHTML = "";
  }
  estadoSyncAnterior = e;
}

// ---------- toast ----------
let temporizadorToast;
function toast(texto) {
  document.querySelector(".toast")?.remove();
  const t = document.createElement("div");
  t.className = "toast mv-aviso";
  t.setAttribute("role", "status");
  t.innerHTML = `<span>${escapar(texto)}</span>`;
  (document.querySelector("dialog[open]") || document.body).append(t);
  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => (Mv() ? Mv().quitar(t) : t.remove()), 3500);
}

// ---------- ajustes, conexión y contraseña ----------
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-accion-app]");
  if (b) {
    switch (b.dataset.accionApp) {
      case "conectar": abrirConectar(); break;
      case "desbloquear": case "reintentar": case "sincronizar-ya": sync.sincronizar({ interactivo: true }); break;
      case "olvidar-clave": if (confirm("¿Olvidar la contraseña en este dispositivo? Se pedirá otra vez al sincronizar.")) sync.olvidarContrasena(); break;
      case "ocultar-aviso-sync": {
        guardarPreferencia("aviso-sync-oculto", true);
        const avisos = $("#avisos");
        avisos.dataset.html = "";
        const aviso = avisos.firstElementChild;
        if (aviso && Mv()) Mv().quitar(aviso); else avisos.innerHTML = "";
        break;
      }
      case "desconectar": if (confirm("¿Desconectar este dispositivo de GitHub? Tu avance sigue aquí y en GitHub; solo deja de sincronizar.")) sync.desconectar(); break;
    }
  }
  if (e.target.matches("[data-cerrar]")) e.target.closest("dialog").close();
});
document.querySelectorAll("dialog").forEach((d) =>
  d.addEventListener("click", (e) => {
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  })
);

$("#boton-ajustes").addEventListener("click", () => {
  $("#version").textContent = VERSION;
  $("#info-banco").textContent = `${BANCO_SP.length} preguntas Saber Pro, ${BANCO_CN.length} de concursos y ${FICHAS.length} fichas de ${NORMAS.length} normas`;
  $("#ajuste-minutos").value = datos.ajustes.minutos;
  $("#ajuste-meta").value = datos.ajustes.meta;
  pintarAjustesApariencia();
  pintarAjustesSync();
  $("#dialogo-ajustes").showModal();
});
$("#boton-sync").addEventListener("click", () => {
  if (sync.estado === ESTADOS.SIN_CONFIGURAR) abrirConectar();
  else sync.sincronizar({ interactivo: true });
});
$("#ajuste-minutos").addEventListener("change", (e) => {
  const v = Math.max(20, Math.min(240, Math.round(Number(e.target.value) || 90)));
  datos.ajustes.minutos = v; e.target.value = v; guardar(); pintar();
});
$("#ajuste-meta").addEventListener("change", (e) => {
  const v = Math.max(30, Math.min(100, Math.round(Number(e.target.value) || 70)));
  datos.ajustes.meta = v; e.target.value = v; guardar(); pintar();
});

function pintarAjustesApariencia() {
  if (window.Apariencia) {
    Apariencia.pintarTonos($("#opciones-tono"), () => aplicarApariencia());
    Apariencia.pintarMovimiento($("#opciones-movimiento"));
  }
  $("#seccion-tono").classList.toggle("oculto", datos.ajustes.estilo !== "sobrio");
  for (const b of $("#opciones-tema").children) b.setAttribute("aria-pressed", String(b.dataset.tema === temaDispositivo()));
  $("#opciones-estilo").innerHTML = ESTILOS.map((x) => `<button type="button" class="estilo-opcion" data-estilo="${x.id}" aria-pressed="${x.id === datos.ajustes.estilo}">
    <span class="mini" style="background:${x.muestra[0]}" aria-hidden="true"><i style="background:${x.muestra[1]}"></i><i style="background:${x.muestra[2]}"></i><i style="background:${x.muestra[3]}"></i></span>
    <span class="nombre-estilo" style="font-family:${x.letra};font-weight:${x.peso}">${x.nombre}</span></button>`).join("");
}
// Cambio de estilo o modo en círculo desde el botón (efecto 11).
function cambiarTema(evento, cambio) {
  if (Mv()) Mv().cambiarTema(evento, cambio); else cambio();
}
$("#opciones-tema").addEventListener("click", (e) => {
  const b = e.target.closest("[data-tema]");
  if (!b) return;
  try { localStorage.setItem(K_TEMA, b.dataset.tema); } catch {}
  cambiarTema(e, () => aplicarApariencia());
  pintarAjustesApariencia();
});
$("#opciones-estilo").addEventListener("click", (e) => {
  const b = e.target.closest("[data-estilo]");
  if (!b) return;
  datos.ajustes.estilo = b.dataset.estilo;
  cambiarTema(e, () => aplicarApariencia());
  pintarAjustesApariencia();
  guardar();
});

function pintarAjustesSync() {
  const c = sync.config;
  const info = $("#info-sync");
  const botones = $("#botones-sync");
  if (!c) {
    info.textContent = "No está conectada. Tu avance vive solo en este dispositivo.";
    botones.innerHTML = `<button class="boton mv-presiona primario" data-accion-app="conectar">Conectar con GitHub</button>`;
    return;
  }
  const cuandoSync = sync.ultimaSincronizacion ? new Date(sync.ultimaSincronizacion).toLocaleString("es-CO") : "aún no";
  info.innerHTML = `Conectada a <code>${escapar(c.usuario)}/${escapar(c.repo)}</code> · ${escapar(TEXTO_SYNC[sync.estado])} · última revisión: ${escapar(cuandoSync)}`;
  botones.innerHTML = `
    <button class="boton mv-presiona" data-accion-app="sincronizar-ya">Sincronizar ahora</button>
    ${sync.estado === ESTADOS.BLOQUEADO ? `<button class="boton mv-presiona" data-accion-app="desbloquear">Escribir contraseña</button>` : ""}
    <button class="boton mv-presiona" data-accion-app="conectar">Cambiar conexión</button>
    <button class="boton mv-presiona" data-accion-app="olvidar-clave">Olvidar contraseña aquí</button>
    <button class="boton mv-presiona peligro" data-accion-app="desconectar">Desconectar</button>`;
}

function abrirConectar() {
  const f = $("#form-conectar");
  const c = sync.config;
  if (c) { f.usuario.value = c.usuario; f.repo.value = c.repo; }
  $("#error-conectar").textContent = "";
  $("#dialogo-conectar").showModal();
}
$("#form-conectar").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target;
  const boton = $("#boton-conectar-ok");
  boton.disabled = true;
  boton.textContent = "Probando…";
  $("#error-conectar").textContent = "";
  try {
    $("#dialogo-conectar").close();
    await sync.configurar({ usuario: f.usuario.value, repo: f.repo.value, token: f.token.value });
    f.token.value = "";
    if (sync.estado === ESTADOS.SINCRONIZADO) toast("Conectado con GitHub");
  } catch (err) {
    $("#error-conectar").textContent = err.message || String(err);
    $("#dialogo-conectar").showModal();
  } finally {
    boton.disabled = false;
    boton.textContent = "Conectar";
  }
});

function pedirContrasena({ isNew }) {
  return new Promise((resolver) => {
    const dlg = $("#dialogo-desbloquear");
    const f = $("#form-desbloquear");
    f.reset();
    $("#titulo-contrasena").textContent = isNew ? "Crea una contraseña de cifrado" : "Escribe tu contraseña de cifrado";
    $("#texto-contrasena").textContent = isNew
      ? "Cifra tu avance antes de subirlo a GitHub. Usa la misma en el PC y en el celular. Si la pierdes, no se puede recuperar."
      : "Es la contraseña con la que cifraste tu avance en tu otro dispositivo.";
    $("#repetir-contrasena").classList.toggle("oculto", !isNew);
    f.repetir.required = !!isNew;
    $("#error-desbloquear").textContent = "";
    const terminarDlg = (valor) => {
      f.removeEventListener("submit", enviar);
      dlg.removeEventListener("close", cerrar);
      if (dlg.open) dlg.close();
      resolver(valor);
    };
    const enviar = (e) => {
      e.preventDefault();
      if (isNew && f.contrasena.value.length < 8) { $("#error-desbloquear").textContent = "Usa al menos 8 caracteres."; return; }
      if (isNew && f.contrasena.value !== f.repetir.value) { $("#error-desbloquear").textContent = "Las contraseñas no coinciden."; return; }
      terminarDlg(f.contrasena.value);
    };
    const cerrar = () => terminarDlg(null);
    f.addEventListener("submit", enviar);
    dlg.addEventListener("close", cerrar);
    dlg.showModal();
    f.contrasena.focus();
  });
}

// ---------- respaldo ----------
$("#boton-exportar").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ app: "saber", version: VERSION, exportado: new Date().toISOString(), datos }, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `saber-respaldo-${hoyISO()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$("#archivo-importar").addEventListener("change", async (e) => {
  const archivo = e.target.files[0];
  e.target.value = "";
  if (!archivo) return;
  try {
    const j = JSON.parse(await archivo.text());
    const d = j.app === "saber" ? j.datos : j;
    if (!d || !Array.isArray(d.intentos)) throw new Error("No parece un respaldo de Saber.");
    if (!confirm(`¿Restaurar el respaldo? Trae ${plural(d.intentos.length, "intento", "intentos")} y el progreso de ${plural(Object.keys(d.progreso || {}).length, "pregunta", "preguntas")}, y reemplaza lo de este dispositivo.`)) return;
    datos = normalizarDatos(d);
    guardar();
    aplicarApariencia();
    pintar();
    toast("Respaldo restaurado");
  } catch (err) {
    toast(err.message || "No se pudo leer el archivo.");
  }
});

// ---------- arranque ----------
aplicarApariencia();
listo = true;
aplicarRuta();
escalonar();
pintarAvisoEnCurso();
pintarEstadoSync(sync.estado, sync.mensaje);
sync.iniciar();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
