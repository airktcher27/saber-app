// Saber · taller de Comunicación escrita: escribir con reloj, revisión automática, autoevaluación con la rúbrica y ejemplos comentados.
// Los ensayos se guardan en datos.ensayos (y se sincronizan como la colección "ensayos").
import { revisarEnsayo, contarPalabras, parrafos } from "./escritura-analisis.js";
import { escapar } from "./presentacion.js";

const NOMBRES_GRUPO = {
  "introducir tesis": "Para presentar tu tesis",
  "añadir": "Para sumar una idea",
  "contrastar": "Para contrastar",
  "causa": "Para dar una causa",
  "consecuencia": "Para sacar una consecuencia",
  "ejemplificar": "Para dar un ejemplo",
  "conceder": "Para conceder (y luego refutar)",
  "reformular": "Para aclarar o reformular",
  "concluir": "Para concluir",
};
const NIVEL_EJEMPLO = { alto: "Nivel alto", medio: "Nivel medio", bajo: "Nivel bajo" };
const NOMBRE_ASPECTO = { planteamiento: "Planteamiento", organizacion: "Organización", expresion: "Forma de expresión" };
const MINUTOS = 40;

export function crearTaller(ctx) {
  let E = null; // datos de escritura.js
  let promesa = null;
  let editor = null; // { id, desde, base, temporizador, guardado }
  let el = null;

  const datos = () => ctx.datos();
  const ensayos = () => datos().ensayos;
  const buscar = (id) => ensayos().find((e) => e.id === id);
  const consignaDe = (id) => E.consignas.find((c) => c.id === id);
  const parrafosHtml = (t, numerar = false) => parrafos(t).map((p, i) => `<p${numerar ? ` data-n="${i + 1}"` : ""}>${escapar(p)}</p>`).join("") || `<p class="sutil">(sin texto)</p>`;

  function cargar() {
    if (E) return Promise.resolve(E);
    if (!promesa) {
      promesa = import("./datos/escritura.js").then((m) => (E = { consignas: m.default, rubrica: m.rubrica, conectores: m.conectores, guia: m.guia, ejemplos: m.ejemplos, palabrasVacias: m.palabrasVacias, fuente: m.fuente }));
      promesa.catch(() => (promesa = null));
    }
    return promesa;
  }

  function pintar(seccion, parametro) {
    el = seccion;
    if (!el.dataset.tallerListo) {
      el.dataset.tallerListo = "1";
      el.addEventListener("click", alClic);
      el.addEventListener("change", alCambiar);
      el.addEventListener("input", alEscribir);
    }
    if (!E) {
      el.innerHTML = `<p class="vacio cargando" role="status">Cargando el taller…</p>`;
      cargar().then(() => { if (el && !el.hidden) pintar(el, parametro); })
        .catch(() => { el.innerHTML = `<p class="vacio">No pude cargar el taller. Revisa tu conexión y vuelve a intentarlo.</p><button class="boton mv-presiona" data-accion="recargar-vista">Intentar de nuevo</button>`; });
      return;
    }
    if (parametro && parametro.startsWith("ejemplo-")) return pintarEjemplo(Number(parametro.slice(8)));
    const e = parametro && buscar(parametro);
    if (parametro && !e) { el.innerHTML = `<p class="vacio">No encontré ese ensayo. Quizá lo borraste en otro dispositivo.</p><a class="boton mv-presiona" href="#/escritura">Volver al taller</a>`; return; }
    if (e && e.estado !== "terminado") return pintarEditor(e);
    if (e) return pintarRevision(e);
    return pintarInicio();
  }

  // ---------- inicio del taller ----------
  function pintarInicio() {
    const cfg = ctx.MODULOS.ce;
    const est = ctx.estimarEscritura(ensayos());
    const calificados = ctx.ensayosCalificados(ensayos());
    const borradores = ensayos().filter((x) => x.estado !== "terminado");
    const escritas = new Set(ensayos().map((x) => x.consignaId));
    const lista = [...ensayos()].sort((a, b) => (b.fin || b.inicio || 0) - (a.fin || a.inicio || 0));
    const ultimo = calificados.at(-1);
    const R = E.rubrica, G = E.guia;
    const opciones = [...E.consignas].sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));
    el.innerHTML = `
      <a class="enlace volver" href="#inicio">← Inicio</a>
      <div class="cabeza-vista"><h1>${escapar(cfg.nombre)}</h1><span class="insignia-tipo">Genérico</span></div>
      <p class="intro-texto">${escapar(cfg.descripcion)} Aquí escribes con reloj, la app revisa lo que se puede contar (extensión, párrafos, conectores, copia del contexto, muletillas) y tú te calificas con la rúbrica del ICFES.</p>

      <div class="tarjeta destacada">
        <div class="decorado" aria-hidden="true"></div>
        <span class="etiqueta-destacada">Puntaje aproximado de escritura</span>
        <span class="destacada-cifra">${est ? `≈ ${est.valor}` : "–"}<small>/300</small></span>
        <p>${est ? `Promedio de tus últimos ${ctx.plural(est.n, "ensayo calificado", "ensayos calificados")} con la rúbrica.` : "Escribe un ensayo y califícalo con la rúbrica para ver una estimación. Cuenta para tu puntaje global."}</p>
        <p class="sutil">Sale de tu propia autoevaluación (niveles 1 a 4 llevados a 0-300), así que es tan honesto como tú con la rúbrica. Un texto no pertinente cuenta 0. ${escapar(ctx.PUNTAJE.aviso)}.</p>
        ${ultimo ? `<p>Último: <b>${escapar(consignaDe(ultimo.consignaId)?.titulo || "")}</b> · ${resumenAutoeval(ultimo.autoeval)}</p>` : ""}
      </div>

      ${borradores.length ? `<div class="aviso"><p><b>Tienes ${borradores.length === 1 ? "un ensayo sin terminar" : `${borradores.length} ensayos sin terminar`}:</b> ${escapar(consignaDe(borradores.at(-1).consignaId)?.titulo || "")}.</p>
        <a class="boton mv-presiona primario" href="#/escritura/${escapar(borradores.at(-1).id)}">Seguir escribiendo</a></div>` : ""}

      <div class="tarjeta">
        <h2 class="subtitulo">Escribir un ensayo</h2>
        <form id="form-taller" class="filtros" onsubmit="return false">
          <label class="campo"><span>Tema</span>
            <select name="consigna">
              <option value="">Al azar (uno que no hayas escrito)</option>
              ${opciones.map((c) => `<option value="${c.id}">${escapar(c.titulo)}${escritas.has(c.id) ? " ✓" : ""}</option>`).join("")}
            </select>
          </label>
          <label class="campo"><span>Tiempo</span>
            <select name="minutos">
              <option value="${MINUTOS}">Con reloj de ${MINUTOS} minutos, como en el examen</option>
              <option value="60">Con reloj de 60 minutos, para empezar</option>
              <option value="">Sin reloj</option>
            </select>
          </label>
        </form>
        <p class="sutil">${escapar(G.tiempoSugerido)} ${escapar(G.extension)}</p>
        <div class="botones-fila"><button class="boton mv-presiona primario" data-taller="nuevo">Empezar a escribir</button></div>
      </div>

      ${lista.length ? `<div class="tarjeta"><h2 class="subtitulo">Tus ensayos</h2><div class="tabla-historial">
        ${lista.map((x) => {
          const c = consignaDe(x.consignaId);
          const p = ctx.puntajeEnsayo(x.autoeval);
          const estado = x.estado !== "terminado" ? "Sin terminar" : p ? `≈ ${p.valor}` : "Sin calificar";
          return `<a class="fila-historial mv-aparece" href="#/escritura/${escapar(x.id)}"><span>${ctx.fechaHora(x.fin || x.inicio)}</span><b>${escapar(c?.titulo || x.consignaId)}${x.version > 1 ? ` · versión ${x.version}` : ""}</b>
            <span>${ctx.plural(x.palabras || 0, "palabra", "palabras")}</span><span class="sutil">${estado}</span></a>`;
        }).join("")}</div></div>` : ""}

      <div class="tarjeta">
        <h2 class="subtitulo">Cómo escribirlo en ${MINUTOS} minutos</h2>
        <ol class="pasos-taller">${G.pasos.map((p) => `<li><details><summary><b>${escapar(p.paso)}</b> <span class="sutil">${p.minutos} min</span></summary>
          <p>${escapar(p.que)}</p><p class="consejo">${escapar(p.consejo)}</p></details></li>`).join("")}</ol>
      </div>

      <div class="dos-columnas">
        <div class="tarjeta">
          <h2 class="subtitulo">Estructura que funciona</h2>
          ${estructuraHtml()}
        </div>
        <div class="tarjeta">
          <h2 class="subtitulo">Errores que bajan el puntaje</h2>
          ${G.errores.map((x) => `<details class="detalle-error"><summary>${escapar(x.error)}</summary><p class="sutil">${escapar(x.ejemplo)}</p><p>${escapar(x.arreglo)}</p></details>`).join("")}
        </div>
      </div>

      <div class="tarjeta">
        <h2 class="subtitulo">La rúbrica</h2>
        <p class="sutil">${escapar(R.escala)}</p>
        <details class="detalle-error"><summary><b>Primero: ¿es pertinente?</b></summary><p>${escapar(R.pertinencia.descriptor)}</p></details>
        ${R.aspectos.map((a) => `<details class="detalle-error"><summary><b>${escapar(a.nombre)}</b></summary><p>${escapar(a.queMira)}</p>
          <ol class="niveles">${a.niveles.map((n) => `<li><b>${n.nivel} · ${escapar(n.nombre)}.</b> ${escapar(n.descriptor)}</li>`).join("")}</ol></details>`).join("")}
      </div>

      <div class="tarjeta">
        <h2 class="subtitulo">Conectores</h2>
        ${conectoresHtml()}
      </div>

      <div class="tarjeta">
        <h2 class="subtitulo">Ensayos de ejemplo comentados</h2>
        <p class="sutil">Tres textos escritos para este taller, uno por nivel, con comentarios párrafo por párrafo según la rúbrica.</p>
        <ul class="lista-acciones">${E.ejemplos.map((x, i) => `<li><a class="enlace-fila mv-vivo" href="#/escritura/ejemplo-${i}"><b>${escapar(x.titulo)}</b><span>${NIVEL_EJEMPLO[x.nivel] || x.nivel} · ${escapar(consignaDe(x.consignaId)?.titulo || "")}</span></a></li>`).join("")}</ul>
      </div>

      <p class="sutil fuente">Basado en la ${escapar(E.fuente.guia)}. Las consignas, contextos y ejemplos son originales; los datos marcados como ilustrativos son inventados. La rúbrica de 4 niveles es una adaptación para autoevaluarte, no la escala oficial.</p>`;
  }

  function estructuraHtml() {
    return `<ol class="estructura">${E.guia.estructura.map((p) => `<li><b>${escapar(p.parte)}</b> <span class="sutil">${escapar(p.extension)}</span>
      <p>${escapar(p.proposito)}</p><ul>${p.contenido.map((c) => `<li>${escapar(c)}</li>`).join("")}</ul>
      ${p.plantilla ? `<p class="plantilla">${escapar(p.plantilla)}</p>` : ""}</li>`).join("")}</ol>`;
  }
  function conectoresHtml() {
    return Object.entries(E.conectores).map(([g, l]) => `<div class="grupo-conectores"><b>${escapar(NOMBRES_GRUPO[g] || g)}</b><div class="chips">${l.map((c) => `<span class="chip estatico">${escapar(c)}</span>`).join("")}</div></div>`).join("");
  }
  const resumenAutoeval = (a) => {
    const p = ctx.puntajeEnsayo(a);
    if (!p) return "sin calificar";
    if (!p.pertinente) return "no pertinente (0)";
    return `${["planteamiento", "organizacion", "expresion"].map((k) => `${NOMBRE_ASPECTO[k]} ${a[k]}`).join(" · ")} · ≈ ${p.valor}`;
  };

  // ---------- escribir ----------
  function nuevo() {
    const f = el.querySelector("#form-taller").elements;
    let id = f.consigna.value;
    if (!id) {
      const escritas = new Set(ensayos().map((x) => x.consignaId));
      const libres = E.consignas.filter((c) => !escritas.has(c.id));
      const pool = libres.length ? libres : E.consignas;
      id = pool[Math.floor(Math.random() * pool.length)].id;
    }
    const minutos = f.minutos.value ? Number(f.minutos.value) : null;
    const e = { id: ctx.nuevoId(), consignaId: id, texto: "", inicio: Date.now(), minutos, usadoMs: 0, palabras: 0, estado: "borrador", version: 1 };
    ensayos().push(e);
    ctx.guardar();
    ctx.ir(`/escritura/${e.id}`);
  }

  // Ensayo nuevo desde fuera del taller (el plan de hoy o la jornada completa): consigna que no hayas escrito y reloj de 40 minutos.
  async function nuevoEnsayo({ jornada = null, minutos = MINUTOS } = {}) {
    try { await cargar(); } catch { ctx.toast("No pude cargar el taller. Revisa tu conexión."); return; }
    const escritas = new Set(ensayos().map((x) => x.consignaId));
    const libres = E.consignas.filter((c) => !escritas.has(c.id));
    const pool = libres.length ? libres : E.consignas;
    const id = pool[Math.floor(Math.random() * pool.length)].id;
    const e = { id: ctx.nuevoId(), consignaId: id, texto: "", inicio: Date.now(), minutos, usadoMs: 0, palabras: 0, estado: "borrador", version: 1, ...(jornada ? { jornada } : {}) };
    ensayos().push(e);
    ctx.guardar();
    ctx.ir(`/escritura/${e.id}`);
  }
  const volverHtml = (e) => (e.jornada ? `<a class="enlace volver" href="#/jornada/${escapar(e.jornada)}">← Jornada completa</a>` : `<a class="enlace volver" href="#/escritura">← Taller de escritura</a>`);

  const usado = () => (editor ? editor.base + (Date.now() - editor.desde) : 0);

  function pintarEditor(e) {
    salir(); // por si veníamos de otro ensayo
    const c = consignaDe(e.consignaId);
    editor = { id: e.id, desde: Date.now(), base: e.usadoMs || 0, temporizador: null, guardado: true };
    el.innerHTML = `
      ${volverHtml(e)}
      <div class="taller-editor">
        <aside class="tarjeta consigna-panel">
          <details open class="consigna-detalle"><summary><span class="etiqueta-destacada">${escapar(c.tema)}</span><h2>${escapar(c.titulo)}</h2></summary>
            <p class="pregunta-consigna">${escapar(c.consigna)}</p>
            <p>${escapar(c.contexto)}</p>
            ${c.lector ? `<p class="sutil"><b>Escribes para:</b> ${escapar(c.lector)}</p>` : ""}
          </details>
          <details class="detalle-error"><summary>Estructura sugerida</summary>${estructuraHtml()}</details>
          <details class="detalle-error"><summary>Conectores</summary>${conectoresHtml()}</details>
          <details class="detalle-error" id="ideas-consigna"><summary>Ideas para empezar</summary>
            <p class="sutil">En el examen no tendrás esto. Úsalo si te bloqueas, o después, para comparar.</p>${ideasHtml(c, false)}</details>
        </aside>
        <div class="tarjeta hoja">
          <div class="barra-hoja">
            <span class="reloj-ensayo" id="reloj-ensayo" aria-live="off"></span>
            <span id="cuenta-ensayo" class="sutil"></span>
            <span id="guardado-ensayo" class="sutil">Guardado</span>
          </div>
          <div id="aviso-tiempo"></div>
          <label class="oculto-visual" for="texto-ensayo">Tu ensayo</label>
          <textarea id="texto-ensayo" class="texto-ensayo" lang="es" spellcheck="true" placeholder="Empieza con el problema en tus palabras y tu posición. Deja una línea en blanco entre párrafos.">${escapar(e.texto || "")}</textarea>
          <div class="botones-fila">
            <button class="boton mv-presiona primario" data-taller="terminar">Terminar y revisar</button>
            <a class="boton mv-presiona fantasma" href="#${e.jornada ? `/jornada/${escapar(e.jornada)}` : "/escritura"}">Guardar y salir</a>
            <button class="boton mv-presiona fantasma" data-taller="borrar" data-id="${escapar(e.id)}">Borrar</button>
          </div>
          <p class="sutil">Se guarda solo mientras escribes. El reloj se pausa si sales del taller o cierras la app.</p>
        </div>
      </div>`;
    actualizarCuenta();
    tic();
    editor.temporizador = setInterval(tic, 1000);
    const ta = el.querySelector("#texto-ensayo");
    if (!e.texto) ta.focus({ preventScroll: true });
  }

  function ideasHtml(c, conTesis = true) {
    const I = c.ideas || {};
    const lista = (t, l) => (l?.length ? `<b>${t}</b><ul>${l.map((x) => `<li>${escapar(x)}</li>`).join("")}</ul>` : "");
    return `${lista("A favor", I.aFavor)}${lista("En contra", I.enContra)}${lista("Perspectivas que el contexto no menciona", I.perspectivasNuevas)}
      ${conTesis && I.ejemploTesis ? `<b>Un ejemplo de tesis</b><p class="plantilla">${escapar(I.ejemploTesis)}</p>` : ""}`;
  }

  function tic() {
    const e = editor && buscar(editor.id);
    const r = el?.querySelector("#reloj-ensayo");
    if (!e || !r) return;
    const ms = usado();
    if (!e.minutos) { r.textContent = `⏱ ${formato(ms)}`; return; }
    const resta = e.minutos * 60000 - ms;
    r.textContent = resta >= 0 ? `⏱ ${formato(resta)}` : `⏱ +${formato(-resta)}`;
    r.classList.toggle("poco", resta < 5 * 60000 && resta >= 0);
    r.classList.toggle("pasado", resta < 0);
    if (resta < 0 && e.palabrasAlTiempo === undefined) {
      e.palabrasAlTiempo = contarPalabras(el.querySelector("#texto-ensayo").value);
      persistir();
    }
    const aviso = el.querySelector("#aviso-tiempo");
    if (resta < 0 && aviso && !aviso.innerHTML) aviso.innerHTML = `<p class="aviso-tiempo">Se acabó el tiempo. En el examen entregarías así (${ctx.plural(e.palabrasAlTiempo ?? 0, "palabra", "palabras")}). Puedes seguir, y en la revisión verás cuánto escribiste a tiempo.</p>`;
  }
  const formato = (ms) => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };

  function actualizarCuenta() {
    const t = el.querySelector("#texto-ensayo")?.value || "";
    const n = contarPalabras(t);
    const c = el.querySelector("#cuenta-ensayo");
    if (c) c.textContent = `${ctx.plural(n, "palabra", "palabras")} · ${ctx.plural(parrafos(t).length, "párrafo", "párrafos")}`;
  }

  let espera = null;
  function alEscribir(ev) {
    if (ev.target.id !== "texto-ensayo") return;
    actualizarCuenta();
    if (editor) editor.guardado = false;
    const g = el.querySelector("#guardado-ensayo");
    if (g) g.textContent = "Guardando…";
    clearTimeout(espera);
    espera = setTimeout(persistir, 1200);
  }

  // Copia el texto y el tiempo del editor al ensayo y guarda.
  function persistir() {
    clearTimeout(espera);
    if (!editor || !el) return;
    const e = buscar(editor.id);
    const ta = el.querySelector("#texto-ensayo");
    if (!e || !ta) return;
    e.texto = ta.value;
    e.palabras = contarPalabras(ta.value);
    e.usadoMs = Math.round(usado());
    e.actualizado = Date.now();
    editor.guardado = true;
    ctx.guardar();
    const g = el.querySelector("#guardado-ensayo");
    if (g) g.textContent = "Guardado";
  }

  // Al salir del editor: guarda y para el reloj.
  function salir() {
    if (!editor) return;
    persistir();
    clearInterval(editor.temporizador);
    editor = null;
  }

  function terminar() {
    const ta = el.querySelector("#texto-ensayo");
    const n = contarPalabras(ta.value);
    if (n < 30) { ctx.toast("Escribe un poco más antes de revisar."); return; }
    if (n < 250 && !confirm(`Llevas ${n} palabras. ¿Terminar de todos modos? En el examen un texto corto casi nunca alcanza para argumentar bien.`)) return;
    const id = editor.id;
    persistir();
    const e = buscar(id);
    e.estado = "terminado";
    e.fin = Date.now();
    e.segundos = Math.round((e.usadoMs || 0) / 1000);
    clearInterval(editor.temporizador);
    editor = null;
    ctx.guardar();
    ctx.ir(`/escritura/${id}`);
    scrollTo({ top: 0 });
  }

  // ---------- revisar ----------
  function pintarRevision(e) {
    salir();
    const c = consignaDe(e.consignaId);
    const r = revisarEnsayo(e.texto || "", c, { conectores: E.conectores, palabrasVacias: E.palabrasVacias });
    const a = e.autoeval || {};
    const p = ctx.puntajeEnsayo(a);
    const ejemplo = E.ejemplos.findIndex((x) => x.consignaId === e.consignaId);
    const iconos = { bien: "✓", mirar: "!", info: "i" };
    const mirar = r.senales.filter((s) => s.estado === "mirar").length;
    const tiempo = e.minutos ? `${ctx.duracion(e.segundos || 0)} de ${e.minutos} min${e.palabrasAlTiempo !== undefined ? ` · ${ctx.plural(e.palabrasAlTiempo, "palabra", "palabras")} al acabarse el tiempo` : ""}` : `${ctx.duracion(e.segundos || 0)}, sin reloj`;
    el.innerHTML = `
      ${volverHtml(e)}
      ${e.jornada ? `<div class="aviso"><p>Este ensayo es parte de tu jornada completa. Califícalo con la rúbrica (más abajo) ahora o al final.</p><a class="boton mv-presiona primario" href="#/jornada/${escapar(e.jornada)}">Seguir con la jornada</a></div>` : ""}
      <div class="cabeza-vista"><h1>${escapar(c.titulo)}</h1>${e.version > 1 ? `<span class="insignia-tipo">Versión ${e.version}</span>` : ""}</div>
      <p class="pregunta-consigna">${escapar(c.consigna)}</p>
      <p class="sutil">${ctx.fechaHora(e.fin)} · ${ctx.plural(r.palabras, "palabra", "palabras")} · ${ctx.plural(r.parrafos, "párrafo", "párrafos")} · ${tiempo}</p>

      <div class="tarjeta">
        <h2 class="subtitulo">1. Revisión automática</h2>
        <p class="sutil">${mirar ? `${ctx.plural(mirar, "cosa para mirar", "cosas para mirar")}.` : "Nada que la app pueda contar se ve mal."} Son señales, no la nota: la app no entiende tus argumentos, solo cuenta.</p>
        <ul class="senales">${r.senales.map((s) => `<li class="senal ${s.estado}"><span class="senal-icono" aria-hidden="true">${iconos[s.estado]}</span><div><b>${escapar(s.titulo)}</b><p>${escapar(s.detalle)}</p>
          ${s.lista?.length ? `<ul>${s.lista.map((x) => `<li>${escapar(x)}</li>`).join("")}</ul>` : ""}</div></li>`).join("")}</ul>
      </div>

      <div class="tarjeta">
        <h2 class="subtitulo">Tu texto</h2>
        <div class="texto-leido numerado">${parrafosHtml(e.texto, true)}</div>
      </div>

      <div class="tarjeta" id="autoeval">
        <h2 class="subtitulo">2. Califícate con la rúbrica</h2>
        <p class="sutil">Relee tu texto (arriba) como si fuera de otra persona. Para cada aspecto, elige el nivel cuya descripción se parece más a lo que escribiste; si dudas entre dos, elige el más bajo.</p>
        <form id="form-autoeval" onsubmit="return false">
          <fieldset class="aspecto">
            <legend>¿Es pertinente?</legend>
            <p>${escapar(E.rubrica.pertinencia.descriptor)}</p>
            <details><summary>Preguntas para decidir</summary><ul>${E.rubrica.pertinencia.preguntas.map((q) => `<li>${escapar(q)}</li>`).join("")}</ul></details>
            <div class="opciones-nivel">
              <label class="opcion-nivel"><input type="radio" name="pertinente" value="si" ${a.pertinente === true ? "checked" : ""}><span><b>Sí</b> responde la pregunta, toma posición y la justifica</span></label>
              <label class="opcion-nivel"><input type="radio" name="pertinente" value="no" ${a.pertinente === false ? "checked" : ""}><span><b>No</b>: no cuenta (0 puntos)</span></label>
            </div>
          </fieldset>
          ${E.rubrica.aspectos.map((asp) => `<fieldset class="aspecto" ${a.pertinente === false ? "disabled" : ""}>
            <legend>${escapar(asp.nombre)}</legend>
            <p class="sutil">${escapar(asp.queMira)}</p>
            <div class="opciones-nivel">${asp.niveles.map((n) => `<label class="opcion-nivel"><input type="radio" name="${asp.id}" value="${n.nivel}" ${Number(a[asp.id]) === n.nivel ? "checked" : ""}>
              <span><b>${n.nivel} · ${escapar(n.nombre)}.</b> ${escapar(n.descriptor)}</span></label>`).join("")}</div>
            <details><summary>Preguntas para decidir</summary>${asp.niveles.map((n) => `<p><b>Para pasar el nivel ${n.nivel}:</b></p><ul>${(n.preguntas || []).map((q) => `<li>${escapar(q)}</li>`).join("")}</ul>`).join("")}</details>
          </fieldset>`).join("")}
        </form>
        <div id="resultado-autoeval">${resultadoAutoevalHtml(e)}</div>
      </div>

      <div class="tarjeta">
        <h2 class="subtitulo">3. Compara</h2>
        <p class="sutil">Ideas que se podían usar con esta consigna. Mira sobre todo las perspectivas nuevas: aportar una que el contexto no da es lo que separa el nivel 3 del 4 en planteamiento.</p>
        ${ideasHtml(c)}
        ${ejemplo >= 0 ? `<div class="botones-fila"><a class="boton mv-presiona" href="#/escritura/ejemplo-${ejemplo}">Ver un ensayo comentado de esta consigna</a></div>` : ""}
      </div>

      <div class="botones-fila">
        <button class="boton mv-presiona primario" data-taller="reescribir" data-id="${escapar(e.id)}">Reescribir (versión ${(e.version || 1) + 1})</button>
        <button class="boton mv-presiona" data-taller="editar" data-id="${escapar(e.id)}">Seguir editando este</button>
        <button class="boton mv-presiona fantasma" data-taller="borrar" data-id="${escapar(e.id)}">Borrar</button>
      </div>`;
  }

  function resultadoAutoevalHtml(e) {
    const a = e.autoeval || {};
    const p = ctx.puntajeEnsayo(a);
    if (!p) {
      const falta = a.pertinente === undefined ? "Empieza por la pertinencia." : "Elige un nivel en cada aspecto.";
      return `<p class="sutil">${falta} Al completar la rúbrica verás tu puntaje aproximado y qué mejorar.</p>`;
    }
    if (!p.pertinente) return `<div class="resultado-escritura"><span class="destacada-cifra">0<small>/300</small></span>
      <p>Un texto no pertinente no suma, aunque esté bien escrito. Antes de escribir, reescribe la pregunta con tus palabras y verifica que tu tesis la responda.</p></div>`;
    const mejoras = E.rubrica.aspectos.map((asp) => {
      const n = Number(a[asp.id]);
      const sig = asp.niveles.find((x) => x.nivel === n + 1);
      return sig ? `<li><b>${escapar(asp.nombre)} (${n} → ${sig.nivel}):</b> ${escapar(sig.descriptor)}</li>` : `<li><b>${escapar(asp.nombre)}:</b> ya estás en el nivel más alto. Mantenlo con el reloj encima.</li>`;
    }).join("");
    return `<div class="resultado-escritura"><span class="destacada-cifra">≈ ${p.valor}<small>/300</small></span>
      <p>Nivel promedio ${p.media.toFixed(1).replace(".", ",")} de 4. ${escapar(ctx.PUNTAJE.aviso)}.</p></div>
      <h3 class="subtitulo">Para subir un nivel</h3><ul class="mejoras">${mejoras}</ul>`;
  }

  function alCambiar(ev) {
    const f = ev.target.form;
    if (!f || f.id !== "form-autoeval") return;
    const id = ctx.parametro();
    const e = buscar(id);
    if (!e) return;
    const v = f.elements;
    const a = { ...(e.autoeval || {}) };
    if (v.pertinente.value) a.pertinente = v.pertinente.value === "si";
    for (const k of ["planteamiento", "organizacion", "expresion"]) if (v[k].value) a[k] = Number(v[k].value);
    e.autoeval = a;
    e.calificado = Date.now();
    ctx.guardar();
    for (const fs of f.querySelectorAll("fieldset.aspecto")) if (!fs.querySelector('input[name="pertinente"]')) fs.disabled = a.pertinente === false;
    el.querySelector("#resultado-autoeval").innerHTML = resultadoAutoevalHtml(e);
  }

  // ---------- ejemplo ----------
  function pintarEjemplo(i) {
    salir();
    const x = E.ejemplos[i];
    if (!x) { el.innerHTML = `<p class="vacio">No encontré ese ejemplo.</p><a class="boton mv-presiona" href="#/escritura">Volver al taller</a>`; return; }
    const c = consignaDe(x.consignaId);
    const ps = parrafos(x.texto);
    el.innerHTML = `
      <a class="enlace volver" href="#/escritura">← Taller de escritura</a>
      <div class="cabeza-vista"><h1>${escapar(x.titulo)}</h1><span class="insignia-tipo">${NIVEL_EJEMPLO[x.nivel] || x.nivel}</span></div>
      <p class="pregunta-consigna">${escapar(c?.consigna || "")}</p>
      <details class="detalle-error"><summary>Contexto de la consigna</summary><p>${escapar(c?.contexto || "")}</p></details>
      <div class="tarjeta ejemplo-comentado">
        ${ps.map((p, k) => {
          const com = (x.comentarios || []).filter((m) => m.parrafo === k + 1);
          return `<div class="parrafo-comentado"><p data-n="${k + 1}">${escapar(p)}</p>
            ${com.length ? `<ul class="comentarios">${com.map((m) => `<li><span class="insignia-tipo">${escapar(NOMBRE_ASPECTO[m.aspecto] || m.aspecto)}</span> ${escapar(m.comentario)}</li>`).join("")}</ul>` : ""}</div>`;
        }).join("")}
      </div>
      ${x.valoracion ? `<div class="tarjeta"><h2 class="subtitulo">Valoración</h2>${valoracionHtml(x.valoracion)}</div>` : ""}
      <div class="botones-fila"><button class="boton mv-presiona primario" data-taller="nuevo-con" data-consigna="${escapar(x.consignaId)}">Escribir mi versión de esta consigna</button></div>`;
  }
  function valoracionHtml(v) {
    if (typeof v === "string") return `<p>${escapar(v)}</p>`;
    const p = ctx.puntajeEnsayo({ pertinente: true, ...v });
    return `<ul class="mejoras">${Object.entries(v).map(([k, n]) => {
      const asp = E.rubrica.aspectos.find((x) => x.id === k);
      const nivel = asp?.niveles.find((x) => x.nivel === Number(n));
      return `<li><b>${escapar(NOMBRE_ASPECTO[k] || k)}: nivel ${escapar(String(n))}${nivel ? ` · ${escapar(nivel.nombre)}` : ""}.</b> ${nivel ? escapar(nivel.descriptor) : ""}</li>`;
    }).join("")}</ul>${p ? `<p>Con la regla de la app serían unos <b>${p.valor}/300</b>.</p>` : ""}`;
  }

  // ---------- acciones ----------
  function alClic(ev) {
    const b = ev.target.closest("[data-taller]");
    if (!b) return;
    const id = b.dataset.id;
    switch (b.dataset.taller) {
      case "nuevo": nuevo(); break;
      case "nuevo-con": {
        const e = { id: ctx.nuevoId(), consignaId: b.dataset.consigna, texto: "", inicio: Date.now(), minutos: MINUTOS, usadoMs: 0, palabras: 0, estado: "borrador", version: 1 };
        ensayos().push(e); ctx.guardar(); ctx.ir(`/escritura/${e.id}`); break;
      }
      case "terminar": terminar(); break;
      case "editar": {
        const e = buscar(id);
        if (e) { e.estado = "borrador"; ctx.guardar(); pintar(el, id); scrollTo({ top: 0 }); }
        break;
      }
      case "reescribir": {
        const e = buscar(id);
        if (!e) break;
        const n = { id: ctx.nuevoId(), consignaId: e.consignaId, texto: e.texto, inicio: Date.now(), minutos: null, usadoMs: 0, palabras: e.palabras, estado: "borrador", version: (e.version || 1) + 1, de: e.id };
        ensayos().push(n); ctx.guardar(); ctx.toast("Copié tu texto en una versión nueva, sin reloj."); ctx.ir(`/escritura/${n.id}`);
        break;
      }
      case "borrar": {
        if (!confirm("¿Borrar este ensayo? No se puede deshacer.")) break;
        if (editor?.id === id) { clearInterval(editor.temporizador); editor = null; }
        const lista = ensayos();
        const i = lista.findIndex((x) => x.id === id);
        if (i >= 0) lista.splice(i, 1);
        ctx.guardar();
        ctx.ir("/escritura");
        break;
      }
    }
  }

  return {
    pintar,
    salir,
    cargar,
    nuevoEnsayo,
    editando: () => !!editor,
    guardarAhora: () => { if (editor) persistir(); },
  };
}
