// Saber · cómo se pintan los textos compartidos, las tablas y las gráficas (solo genera HTML; sin estado).
// Colores: siempre variables del tema (--grafico-1… en estilos.css, que apuntan a --accent, --ok, etc.).
import { formatear } from "./datos/rc-ayudas.js";

export const escapar = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const numero = (x) => (Number.isFinite(x) ? formatear(x) : String(x ?? ""));
let contador = 0;
const nuevoId = (pre) => `${pre}-${++contador}`;

// ---------- texto compartido ----------
// Párrafos separados por línea en blanco; huecos «(1) ____» resaltados (el de la pregunta actual, más);
// historietas y caricaturas («Viñeta N: [escena] — Personaje: “…”») como viñetas con su escena y sus diálogos.
const RE_VINETA = /^(Viñeta\s+\d+|Imagen)\s*:\s*/i;
function huecos(html, actual) {
  return html.replace(/\((\d+)\)\s*_{2,}/g, (_, n) =>
    `<mark class="hueco${String(actual) === n ? " actual" : ""}" data-hueco="${n}"${String(actual) === n ? ' aria-current="true"' : ""}>(${n}) ____</mark>`);
}
function dialogo(t) {
  const m = t.match(/^(.{1,80}?):\s*(.+)$/s);
  if (!m) return `<p class="dialogo sin-voz">${escapar(t)}</p>`;
  return `<p class="dialogo"><b>${escapar(m[1])}:</b> ${escapar(m[2])}</p>`;
}
function vineta(parrafo) {
  const [cabeza, ...lineas] = parrafo.split(/\s+—\s+/);
  const nombre = cabeza.match(RE_VINETA)[1];
  const escena = cabeza.replace(RE_VINETA, "").replace(/^\[|\]$/g, "").trim();
  const voces = lineas.map((l) => l.trim()).filter(Boolean)
    .map((l) => (/^\(sin diálogo\.?\)$/i.test(l) ? `<p class="dialogo sin-voz">Sin diálogo</p>` : dialogo(l))).join("");
  return `<figure class="vineta"><figcaption>${escapar(nombre)}</figcaption>
    ${escena ? `<p class="vineta-escena"><span class="sr">Escena: </span>${escapar(escena)}</p>` : ""}${voces}</figure>`;
}
export function htmlCuerpo(cuerpo, { huecoActual = null } = {}) {
  const parrafos = String(cuerpo || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const grafico = parrafos.some((p) => RE_VINETA.test(p));
  return parrafos.map((p) => {
    if (RE_VINETA.test(p)) return vineta(p);
    if (grafico && /^—\s+/.test(p)) return dialogo(p.replace(/^—\s+/, ""));
    if (grafico && /^[^:]{2,40}:\s/.test(p)) { const i = p.indexOf(":"); return `<p class="pie-vineta"><b>${escapar(p.slice(0, i))}:</b>${escapar(p.slice(i + 1))}</p>`; }
    return `<p>${huecos(escapar(p), huecoActual)}</p>`;
  }).join("");
}

// El número del hueco que pregunta el enunciado («Gap (3)»), para resaltarlo en el texto.
export const huecoDe = (enunciado) => (String(enunciado || "").match(/\((\d+)\)/) || [])[1] || null;

// Contenido de un texto compartido (sin la caja que lo envuelve).
export function htmlTexto(t, { huecoActual = null } = {}) {
  if (!t) return "";
  return `<div class="texto-meta">${t.genero ? `<span>${escapar(t.genero)}</span>` : ""}</div>
    ${t.titulo ? `<h2 class="texto-titulo">${escapar(t.titulo)}</h2>` : ""}
    ${t.autor ? `<p class="texto-autor">${escapar(t.autor)}</p>` : ""}
    <div class="texto-cuerpo">${htmlCuerpo(t.cuerpo, { huecoActual })}</div>
    ${t.tabla ? htmlTabla(t.tabla) : ""}${t.grafico ? htmlGrafico(t.grafico) : ""}`;
}

// ---------- tabla ----------
const esNumero = (v) => /^[\s$−\-+]?[\d.,\s]+(\s?%)?$/.test(String(v).trim()) && /\d/.test(String(v));
export function htmlTabla(tb) {
  if (!tb || !Array.isArray(tb.columnas)) return "";
  const cab = tb.columnas.map((c) => `<th scope="col">${escapar(c)}</th>`).join("");
  const filas = (tb.filas || []).map((f) => `<tr>${f.map((v, i) => (i === 0
    ? `<th scope="row">${escapar(v)}</th>`
    : `<td${esNumero(v) ? ' class="num"' : ""}>${escapar(v)}</td>`)).join("")}</tr>`).join("");
  return `<figure class="tabla-figura">
    <div class="tabla-envoltura" tabindex="0" role="region" aria-label="${escapar(tb.titulo || "Tabla")} (se desplaza a los lados)">
      <table class="tabla-datos">${tb.titulo ? `<caption>${escapar(tb.titulo)}</caption>` : ""}<thead><tr>${cab}</tr></thead><tbody>${filas}</tbody></table>
    </div>${tb.nota ? `<p class="nota-fuente">${escapar(tb.nota)}</p>` : ""}</figure>`;
}

// ---------- gráficas (SVG propio) ----------
// Escala "bonita": 1, 2, 2,5 o 5 × 10^k.
function escala(min, max, marcas = 5) {
  const lo = Math.min(0, min), hi = Math.max(0, max);
  const bruto = (hi - lo || 1) / marcas;
  const pot = 10 ** Math.floor(Math.log10(bruto));
  const paso = [1, 2, 2.5, 5, 10].map((m) => m * pot).find((p) => p >= bruto) || pot * 10;
  const ini = Math.floor(lo / paso) * paso, fin = Math.ceil(hi / paso) * paso || paso;
  const ticks = [];
  for (let v = ini; v <= fin + paso / 2; v += paso) ticks.push(Math.round(v * 1e6) / 1e6);
  return { ini, fin, ticks };
}
// Parte una etiqueta en líneas de máximo `ancho` caracteres (sin cortar palabras).
function lineas(texto, ancho) {
  const palabras = String(texto).split(/\s+/);
  const res = [];
  let actual = "";
  for (const w of palabras) {
    if (actual && (actual + " " + w).length > ancho) { res.push(actual); actual = w; }
    else actual = actual ? `${actual} ${w}` : w;
  }
  if (actual) res.push(actual);
  return res;
}
const textoSvg = (x, y, lns, clase, ancla = "middle", alto = 15) =>
  `<text x="${x}" y="${y}" text-anchor="${ancla}" class="${clase}">${lns.map((l, i) => `<tspan x="${x}" dy="${i ? alto : 0}">${escapar(l)}</tspan>`).join("")}</text>`;

function resumen(g) {
  const series = g.series.map((s) => `${s.nombre}: ${g.etiquetas.map((e, i) => `${e} ${numero(s.valores[i])}`).join(", ")}`).join(". ");
  const tipo = g.tipo === "torta" ? "Gráfica circular" : g.tipo === "lineas" ? "Gráfica de líneas" : "Gráfica de barras";
  return `${tipo}${g.ejeY ? `, eje vertical: ${g.ejeY}` : ""}${g.ejeX ? `, eje horizontal: ${g.ejeX}` : ""}. ${series}.`;
}

function leyenda(series) {
  if (series.length < 2) return "";
  return `<ul class="grafico-leyenda">${series.map((s, i) => `<li><i class="muestra serie-${i % 6}${i % 2 ? " con-trama" : ""}" aria-hidden="true"></i>${escapar(s.nombre)}</li>`).join("")}</ul>`;
}

function tablaDatos(g) {
  const columnas = [g.ejeX || "", ...g.series.map((s) => s.nombre)];
  const filas = g.etiquetas.map((e, i) => [e, ...g.series.map((s) => numero(s.valores[i]))]);
  return `<details class="grafico-datos"><summary>Ver los datos en una tabla</summary>${htmlTabla({ columnas, filas })}</details>`;
}

function barrasYLineas(g, idT, idD) {
  const W = 560, izq = 52, der = 14;
  const nEt = g.etiquetas.length;
  const banda = (W - izq - der) / Math.max(1, nEt);
  const anchoLinea = Math.max(6, Math.floor(banda / 7.4));
  const etqs = g.etiquetas.map((e) => lineas(e, anchoLinea));
  const maxLn = Math.min(4, Math.max(1, ...etqs.map((l) => l.length)));
  const arriba = g.ejeY ? 34 : 18, abajo = 14 + maxLn * 15 + (g.ejeX ? 22 : 4);
  const altoPlot = 210;
  const H = arriba + altoPlot + abajo;
  const valores = g.series.flatMap((s) => s.valores);
  const { ini, fin, ticks } = escala(Math.min(...valores), Math.max(...valores));
  const y = (v) => arriba + altoPlot - ((v - ini) / (fin - ini || 1)) * altoPlot;
  const x0 = (i) => izq + i * banda;
  let marcas = "";
  // rejilla y eje vertical
  marcas += ticks.map((t) => `<line class="rejilla${t === 0 ? " cero" : ""}" x1="${izq}" x2="${W - der}" y1="${y(t)}" y2="${y(t)}"/>
    <text class="eje-texto" x="${izq - 8}" y="${y(t) + 4.5}" text-anchor="end">${escapar(numero(t))}</text>`).join("");
  if (g.ejeY) marcas += `<text class="eje-titulo" x="${izq - 44}" y="16" text-anchor="start">${escapar(g.ejeY)}</text>`;
  // etiquetas del eje horizontal
  marcas += etqs.map((ls, i) => textoSvg(x0(i) + banda / 2, arriba + altoPlot + 18, ls.slice(0, 4), "eje-texto")).join("");
  if (g.ejeX) marcas += `<text class="eje-titulo" x="${izq + (W - izq - der) / 2}" y="${H - 6}" text-anchor="middle">${escapar(g.ejeX)}</text>`;
  const nS = g.series.length;
  const conValores = nEt * nS <= 16;
  if (g.tipo === "lineas") {
    g.series.forEach((s, k) => {
      const pts = s.valores.map((v, i) => [x0(i) + banda / 2, y(v)]);
      marcas += `<polyline class="serie-linea serie-${k % 6}${k % 2 ? " punteada" : ""}" points="${pts.map((p) => p.join(",")).join(" ")}"/>`;
      marcas += pts.map((p, i) => `<g class="punto-grupo"><circle class="serie-punto serie-${k % 6}" cx="${p[0]}" cy="${p[1]}" r="4.5"><title>${escapar(`${s.nombre} · ${g.etiquetas[i]}: ${numero(s.valores[i])}`)}</title></circle>
        ${conValores && nS <= 2 ? `<text class="valor" x="${p[0]}" y="${k === 1 && nS === 2 && s.valores[i] < g.series[0].valores[i] ? p[1] + 19 : p[1] - 10}" text-anchor="middle">${escapar(numero(s.valores[i]))}</text>` : ""}</g>`).join("");
    });
  } else {
    const hueco = 2;
    const anchoGrupo = Math.min(banda * 0.72, nS * 46);
    const ancho = (anchoGrupo - hueco * (nS - 1)) / nS;
    g.series.forEach((s, k) => {
      s.valores.forEach((v, i) => {
        const x = x0(i) + (banda - anchoGrupo) / 2 + k * (ancho + hueco);
        const yv = y(Math.max(0, v)), y0 = y(Math.min(0, v));
        const alto = Math.max(1, y0 - yv);
        const r = Math.min(4, ancho / 2, alto);
        // Barra con las esquinas de arriba redondeadas, apoyada en la base.
        const d = `M${x},${y0} V${yv + r} Q${x},${yv} ${x + r},${yv} H${x + ancho - r} Q${x + ancho},${yv} ${x + ancho},${yv + r} V${y0} Z`;
        marcas += `<g><path class="serie-barra serie-${k % 6}" d="${d}"><title>${escapar(`${nS > 1 ? `${s.nombre} · ` : ""}${g.etiquetas[i]}: ${numero(v)}`)}</title></path>
          ${k % 2 ? `<path class="trama" d="${d}" aria-hidden="true"/>` : ""}
          ${conValores ? `<text class="valor" x="${x + ancho / 2}" y="${yv - 6}" text-anchor="middle">${escapar(numero(v))}</text>` : ""}</g>`;
      });
    });
  }
  return `<svg class="grafico-svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${idT} ${idD}" style="min-width:${Math.max(360, Math.min(560, nEt * nS * 44 + 80))}px">
    <title id="${idT}">${escapar(g.titulo || "Gráfica")}</title><desc id="${idD}">${escapar(resumen(g))}</desc>
    <defs><pattern id="${idT}-trama" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" class="trama-linea"/></pattern></defs>
    ${marcas.replaceAll('class="trama"', `class="trama" fill="url(#${idT}-trama)"`)}</svg>`;
}

function torta(g, idT, idD) {
  const s = g.series[0];
  const total = s.valores.reduce((a, b) => a + Math.max(0, b), 0) || 1;
  const R = 92, cx = 110, cy = 110;
  let ang = -Math.PI / 2;
  const porciones = s.valores.map((v, i) => {
    const a = (Math.max(0, v) / total) * Math.PI * 2;
    const a1 = ang, a2 = ang + a;
    ang = a2;
    const p = (t) => [cx + R * Math.cos(t), cy + R * Math.sin(t)];
    const [x1, y1] = p(a1), [x2, y2] = p(a2);
    const d = a >= Math.PI * 2 - 1e-6
      ? `M${cx - R},${cy} A${R},${R} 0 1 1 ${cx + R},${cy} A${R},${R} 0 1 1 ${cx - R},${cy} Z`
      : `M${cx},${cy} L${x1},${y1} A${R},${R} 0 ${a > Math.PI ? 1 : 0} 1 ${x2},${y2} Z`;
    return `<path class="serie-barra porcion serie-${i % 6}" d="${d}"><title>${escapar(`${g.etiquetas[i]}: ${numero(v)} (${numero(Math.round((v / total) * 1000) / 10)} %)`)}</title></path>`;
  }).join("");
  const lista = s.valores.map((v, i) => `<li><i class="muestra serie-${i % 6}" aria-hidden="true"></i><span>${escapar(g.etiquetas[i])}</span><b>${escapar(numero(v))}</b></li>`).join("");
  return `<div class="torta">
    <svg class="grafico-svg torta-svg" viewBox="0 0 220 220" role="img" aria-labelledby="${idT} ${idD}">
      <title id="${idT}">${escapar(g.titulo || "Gráfica circular")}</title><desc id="${idD}">${escapar(resumen(g))}</desc>${porciones}</svg>
    <ul class="torta-leyenda">${s.nombre ? `<li class="torta-serie">${escapar(s.nombre)}</li>` : ""}${lista}</ul></div>`;
}

export function htmlGrafico(g) {
  if (!g || !Array.isArray(g.etiquetas) || !Array.isArray(g.series) || !g.series.length) return "";
  const idT = nuevoId("graf"), idD = `${idT}-d`;
  const dibujo = g.tipo === "torta" ? torta(g, idT, idD) : barrasYLineas(g, idT, idD);
  return `<figure class="grafico">
    ${g.titulo ? `<figcaption class="grafico-titulo">${escapar(g.titulo)}</figcaption>` : ""}
    ${g.tipo !== "torta" ? leyenda(g.series) : ""}
    <div class="grafico-lienzo" tabindex="0" role="region" aria-label="${escapar(g.titulo || "Gráfica")}">${dibujo}</div>
    ${tablaDatos(g)}
    ${g.nota ? `<p class="nota-fuente">${escapar(g.nota)}</p>` : ""}</figure>`;
}
