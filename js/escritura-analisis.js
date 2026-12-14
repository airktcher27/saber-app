// Saber · revisión automática de un ensayo del taller de escritura.
// Son señales para que mires tu texto con otros ojos, no una calificación: la nota la pones tú con la rúbrica.
// Funciones puras (sin DOM), así se pueden probar con node.

export const LIMITES = {
  palabrasMin: 300, // por debajo, casi nunca cabe un argumento desarrollado con contraargumento
  palabrasIdeal: [350, 550],
  palabrasMax: 750, // dos páginas a mano rondan las 700-800 palabras
  parrafosIdeal: [4, 6],
  palabrasParrafoMax: 170,
  palabrasOracionMax: 45,
  copiaVentana: 6, // seis palabras seguidas iguales al texto de apoyo cuentan como copia
};

const VACIAS_FUNCION = new Set(("a al algo algunas algunos ante antes aquel aquella aquellas aquellos aqui asi aun aunque bajo bien cada casi como con contra cual cuales cuando de del desde donde dos el ella ellas ellos en entre era eran es esa esas ese eso esos esta estaba estan estar este esto estos fue fueron ha han hasta hay la las le les lo los mas me mi mis mucho muy ni no nos nuestra nuestro o otra otras otro otros para pero poco por porque que quien se sea segun ser si sin sino sobre son su sus tal tambien tan tanto te tiene tienen todo todos tu un una unas uno unos y ya yo puede pueden debe deben hace hacer sus esto cual mismo misma tener tienen sido estan esta ese les nos").split(" "));

const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
export const sinTildes = (t) => String(t ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const palabrasDe = (t) => (String(t).match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+(?:[-'][A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+)*/g) || []);

export function contarPalabras(texto) {
  return palabrasDe(texto).length;
}

export function parrafos(texto) {
  return String(texto ?? "").split(/\n\s*\n|\n(?=\s*\S)/).map((p) => p.trim()).filter(Boolean);
}

export function oraciones(texto) {
  const limpio = String(texto ?? "").replace(/\s+/g, " ").trim();
  if (!limpio) return [];
  // Corta en . ! ? … seguidos de espacio y mayúscula, comilla o signo de apertura. Respeta abreviaturas comunes.
  const partes = limpio.split(/(?<=[.!?…])[»”"]?\s+(?=\S)/);
  const res = [];
  for (const p of partes) {
    if (res.length && /\b(?:Sr|Sra|Dr|Dra|etc|p\.ej|art|núm|No)\.$/i.test(res[res.length - 1])) res[res.length - 1] += " " + p;
    else res.push(p);
  }
  return res.map((o) => o.trim()).filter(Boolean);
}

// Busca una expresión (sin tildes, palabras completas) dentro del texto normalizado. Devuelve cuántas veces aparece.
function contar(textoNorm, expresion) {
  const e = sinTildes(expresion).replace(/[,…]/g, " ").replace(/\s+/g, " ").trim();
  if (!e) return 0;
  const patron = new RegExp(`(^|[^a-z0-9ñ])${e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "[\\s,]+")}(?=$|[^a-z0-9ñ])`, "g");
  return (textoNorm.match(patron) || []).length;
}

// «no solo…, sino también» → busca las dos partes. «pues (al inicio de oración)» → «pues».
const nucleo = (expr) => String(expr).split(" (")[0].trim();

export function conectoresUsados(texto, conectores) {
  const t = sinTildes(texto);
  const porGrupo = {};
  for (const [grupo, lista] of Object.entries(conectores || {})) {
    const hallados = [];
    for (const c of lista) {
      if (sinTildes(nucleo(c)) === "como") {
        // «como» casi siempre compara; solo cuenta como causa al inicio de una oración («Como…, …»).
        const n = oraciones(texto).filter((o) => /^como\s/i.test(sinTildes(o))).length;
        if (n) hallados.push({ conector: "como", veces: n });
        continue;
      }
      const partes = nucleo(c).split("…").map((x) => x.replace(/[,]/g, "").trim()).filter(Boolean);
      const n = partes.length > 1 ? Math.min(...partes.map((x) => contar(t, x))) : contar(t, partes[0] || "");
      if (n) hallados.push({ conector: nucleo(c).replace(/,$/, ""), veces: n });
    }
    porGrupo[grupo] = hallados;
  }
  return porGrupo;
}

export function palabrasVaciasUsadas(texto, lista) {
  const t = sinTildes(texto);
  const res = [];
  for (const v of lista || []) {
    const base = nucleo(v);
    if (base === "pues") {
      const n = oraciones(texto).filter((o) => /^pues\b/i.test(sinTildes(o))).length;
      if (n) res.push({ expresion: v, veces: n });
      continue;
    }
    if (base === "cosa" || base === "cosas") {
      const n = contar(t, base);
      if (n >= 2) res.push({ expresion: v, veces: n });
      continue;
    }
    if (base === "algo" || base === "tema" || base === "hacer" || base === "tener" || base === "aspecto" || base === "situación" || base === "bastante") {
      // Palabras muy comunes: solo avisa si se repiten mucho, para no regañar por usos normales.
      const n = contar(t, base);
      if (n >= 3) res.push({ expresion: v, veces: n });
      continue;
    }
    const n = contar(t, base);
    if (n) res.push({ expresion: v, veces: n });
  }
  return res;
}

// Fragmentos de seis o más palabras seguidas que están igual en el texto de apoyo.
export function fragmentosCopiados(texto, fuente, ventana = LIMITES.copiaVentana) {
  const a = palabrasDe(sinTildes(texto));
  const b = palabrasDe(sinTildes(fuente));
  if (a.length < ventana || b.length < ventana) return [];
  const claves = new Set();
  for (let i = 0; i + ventana <= b.length; i++) claves.add(b.slice(i, i + ventana).join(" "));
  const original = palabrasDe(texto);
  const res = [];
  let i = 0;
  while (i + ventana <= a.length) {
    if (claves.has(a.slice(i, i + ventana).join(" "))) {
      let j = i + ventana;
      while (j < a.length && claves.has(a.slice(j - ventana + 1, j + 1).join(" "))) j++;
      res.push(original.slice(i, j).join(" "));
      i = j;
    } else i++;
  }
  return res;
}

// Palabras de contenido que más se repiten (sin contar las de la pregunta, que es normal repetir).
export function repeticiones(texto, excluir = "", minimo = 5) {
  const fuera = new Set(palabrasDe(sinTildes(excluir)));
  const cuenta = new Map();
  for (const p of palabrasDe(sinTildes(texto))) {
    if (p.length < 5 || VACIAS_FUNCION.has(p) || fuera.has(p) || /^\d+$/.test(p)) continue;
    cuenta.set(p, (cuenta.get(p) || 0) + 1);
  }
  return [...cuenta.entries()].filter(([, n]) => n >= minimo).sort((x, y) => y[1] - x[1]).slice(0, 5).map(([palabra, veces]) => ({ palabra, veces }));
}

const MARCAS_POSTURA = [
  "considero", "creo que", "pienso que", "sostengo", "opino", "en mi opinion", "a mi juicio", "estoy de acuerdo", "no estoy de acuerdo",
  "estoy parcialmente", "en desacuerdo", "deberia", "deberian", "no deberia", "no deberian", "es necesario", "es conveniente", "conviene",
  "me parece", "defiendo", "propongo", "es preferible", "lo mejor es", "resulta injusto", "es justo", "no es justo",
];

// Oración que parece la tesis: la primera del primer párrafo (o del segundo) con una marca de postura.
export function tesisProbable(texto) {
  const ps = parrafos(texto);
  for (const p of ps.slice(0, 2)) {
    for (const o of oraciones(p)) {
      const n = sinTildes(o);
      if (MARCAS_POSTURA.some((m) => contar(n, m))) return o;
    }
  }
  return null;
}

// Qué parte de las palabras clave de la pregunta aparece en el ensayo (señal gruesa de pertinencia).
export function cercaniaALaPregunta(texto, pregunta) {
  const claves = [...new Set(palabrasDe(sinTildes(pregunta)).filter((p) => p.length >= 5 && !VACIAS_FUNCION.has(p)))];
  if (!claves.length) return { claves: [], presentes: [], proporcion: 1 };
  const t = sinTildes(texto);
  // Coincidencia por raíz (cinco primeras letras): «permitir» encuentra «permitirlo» y «permite».
  const presentes = claves.filter((c) => t.includes(c.slice(0, Math.max(5, c.length - 2))));
  return { claves, presentes, proporcion: presentes.length / claves.length };
}

// Detalles de forma que se escapan con el reloj encima.
export function detallesDeForma(texto) {
  const res = [];
  const t = String(texto ?? "");
  const repetida = t.match(/\b(\p{L}{2,})\s+\1\b/iu);
  if (repetida) res.push({ tipo: "repetida", detalle: `Palabra repetida seguida: «${repetida[0]}».` });
  const abre = (t.match(/¿/g) || []).length, cierra = (t.match(/\?/g) || []).length;
  if (abre !== cierra) res.push({ tipo: "interrogacion", detalle: `Hay ${abre} «¿» y ${cierra} «?». En español la pregunta se abre y se cierra.` });
  const abreE = (t.match(/¡/g) || []).length, cierraE = (t.match(/!/g) || []).length;
  if (abreE !== cierraE) res.push({ tipo: "exclamacion", detalle: `Hay ${abreE} «¡» y ${cierraE} «!».` });
  const minuscula = oraciones(t).filter((o, i) => i > 0 && /^[a-záéíóúñ]/.test(o));
  if (minuscula.length) res.push({ tipo: "mayuscula", detalle: `${minuscula.length === 1 ? "Una oración empieza" : `${minuscula.length} oraciones empiezan`} con minúscula después de punto: «${minuscula[0].slice(0, 40)}…».` });
  const sinEmbargo = (t.match(/sin embargo(?![,:])\s+\p{L}/giu) || []).length;
  if (sinEmbargo) res.push({ tipo: "sin-embargo", detalle: "«Sin embargo» lleva coma después cuando inicia la idea: «Sin embargo, …»." });
  const pero = (t.match(/[a-záéíóúñ]\s+pero\s/gi) || []).length;
  if (pero >= 2) res.push({ tipo: "pero", detalle: `Hay ${pero} «pero» sin coma antes. Normalmente va coma: «…, pero…».` });
  const comaY = (t.match(/,\s*y\s+(?:luego|después|por eso)/gi) || []).length;
  if (comaY) res.push({ tipo: "coma-y", detalle: "Revisa las comas antes de «y»: solo van si separan ideas largas o evitan confusión." });
  const espacios = /[ ]{2,}|\s+[,.;:]/.test(t);
  if (espacios) res.push({ tipo: "espacios", detalle: "Hay espacios dobles o un espacio antes de un signo de puntuación." });
  const mayus = (t.match(/\b[A-ZÁÉÍÓÚÑ]{6,}\b/g) || []).filter((w) => !/^(ICFES|COVID|SENA|ICBF|UNAL|EPS|DANE|ONU|OMS)$/.test(w));
  if (mayus.length) res.push({ tipo: "mayusculas", detalle: "Evita escribir palabras en mayúsculas sostenidas para enfatizar; mejor una oración clara." });
  return res;
}

// Revisión completa. `consigna` es la de escritura.js; `ayudas` trae { conectores, palabrasVacias }.
// Cada señal: { id, estado: "bien" | "mirar" | "info", titulo, detalle, lista? }.
export function revisarEnsayo(texto, consigna = {}, ayudas = {}) {
  const L = LIMITES;
  const n = contarPalabras(texto);
  const ps = parrafos(texto);
  const os = oraciones(texto);
  const senales = [];

  // Extensión
  let est = "bien", det = `${n} palabras. Una página y media (unas ${L.palabrasIdeal[0]} a ${L.palabrasIdeal[1]}) suele bastar; el máximo es de dos páginas.`;
  if (n < L.palabrasMin) { est = "mirar"; det = `${n} palabras. Es corto para una introducción, dos argumentos con su análisis, un contraargumento y un cierre: apunta a ${L.palabrasIdeal[0]} o más.`; }
  else if (n > L.palabrasMax) { est = "mirar"; det = `${n} palabras. Pasa de lo que cabe en dos páginas a mano. Recorta repeticiones antes que argumentos.`; }
  senales.push({ id: "extension", estado: est, titulo: "Extensión", detalle: det });

  // Párrafos
  const largos = ps.filter((p) => contarPalabras(p) > L.palabrasParrafoMax);
  if (ps.length < 3) senales.push({ id: "parrafos", estado: "mirar", titulo: "Párrafos", detalle: `${ps.length === 1 ? "Todo está en un solo párrafo" : "Solo hay dos párrafos"}. Separa introducción, cada argumento, la objeción y el cierre: deja una línea en blanco entre párrafos.` });
  else if (ps.length > 8) senales.push({ id: "parrafos", estado: "mirar", titulo: "Párrafos", detalle: `${ps.length} párrafos. Varios deben de ser de una o dos oraciones: junta los que desarrollan la misma idea.` });
  else senales.push({ id: "parrafos", estado: largos.length ? "mirar" : "bien", titulo: "Párrafos", detalle: `${ps.length} párrafos.${largos.length ? ` ${largos.length === 1 ? "Uno pasa" : `${largos.length} pasan`} de ${L.palabrasParrafoMax} palabras: quizá mezcla dos ideas.` : " Buena división para un texto de este tamaño."}` });

  // Oraciones largas
  const oLargas = os.filter((o) => contarPalabras(o) > L.palabrasOracionMax);
  senales.push(oLargas.length
    ? { id: "oraciones", estado: "mirar", titulo: "Oraciones muy largas", detalle: `${oLargas.length === 1 ? "Una oración pasa" : `${oLargas.length} oraciones pasan`} de ${L.palabrasOracionMax} palabras. Pártelas con punto y seguido para que la idea no se pierda.`, lista: oLargas.slice(0, 3).map((o) => `${o.slice(0, 110)}${o.length > 110 ? "…" : ""}`) }
    : { id: "oraciones", estado: "bien", titulo: "Oraciones", detalle: `${os.length} oraciones, ninguna demasiado larga (promedio de ${os.length ? Math.round(n / os.length) : 0} palabras).` });

  // Tesis
  const tesis = tesisProbable(texto);
  senales.push(tesis
    ? { id: "tesis", estado: "info", titulo: "¿Esta es tu tesis?", detalle: "Es la primera oración del comienzo donde tomas partido. Revisa que responda la pregunta exacta y, si tu postura es intermedia, que diga bajo qué condición.", lista: [tesis] }
    : { id: "tesis", estado: "mirar", titulo: "Posición", detalle: "No encontré en los dos primeros párrafos una oración donde tomes partido de forma explícita («considero que…», «la universidad debería…»). Sin posición clara el texto puede quedar como no pertinente." });

  // Cercanía a la pregunta
  if (consigna.consigna) {
    const c = cercaniaALaPregunta(texto, consigna.consigna);
    const faltan = c.claves.filter((k) => !c.presentes.includes(k));
    senales.push(c.proporcion >= 0.5
      ? { id: "pregunta", estado: "bien", titulo: "Responde la pregunta", detalle: "Tu texto usa las palabras clave de la pregunta. Igual, lee tu tesis y la pregunta juntas: deben encajar como respuesta y pregunta." }
      : { id: "pregunta", estado: "mirar", titulo: "¿Responde la pregunta?", detalle: `Casi no aparecen las palabras clave de la pregunta${faltan.length ? ` (${faltan.slice(0, 5).join(", ")})` : ""}. Puede que respondas una pregunta parecida, no la planteada.` });
  }

  // Conectores
  if (ayudas.conectores) {
    const usados = conectoresUsados(texto, ayudas.conectores);
    const grupos = Object.entries(usados).filter(([, l]) => l.length);
    const total = grupos.reduce((s, [, l]) => s + l.reduce((a, x) => a + x.veces, 0), 0);
    const sinContraste = !usados.contrastar?.length && !usados.conceder?.length;
    const lista = grupos.map(([g, l]) => `${g}: ${l.map((x) => (x.veces > 1 ? `${x.conector} (${x.veces})` : x.conector)).join(", ")}`);
    const repetidos = grupos.flatMap(([, l]) => l).filter((x) => x.veces >= 4).map((x) => x.conector);
    let detalle = `${plural(total, "conector", "conectores")} de ${plural(grupos.length, "tipo", "tipos")}.`;
    if (total < 4) detalle += " Son pocos: los conectores le muestran al lector cómo se relacionan tus ideas.";
    if (sinContraste) detalle += " No hay conectores para contrastar o conceder: falta reconocer la postura contraria («Es cierto que…; sin embargo…»).";
    if (repetidos.length) detalle += ` Repites mucho: ${repetidos.join(", ")}.`;
    senales.push({ id: "conectores", estado: total < 4 || sinContraste || repetidos.length ? "mirar" : "bien", titulo: "Conectores", detalle, lista });
  }

  // Copia del texto de apoyo
  if (consigna.contexto) {
    const copias = fragmentosCopiados(texto, `${consigna.contexto} ${consigna.consigna || ""}`);
    senales.push(copias.length
      ? { id: "copia", estado: "mirar", titulo: "Frases copiadas del contexto", detalle: "Estos fragmentos están igual en el texto de apoyo. Copiar o parafrasear de cerca baja el planteamiento: di la idea con tus palabras y desde tu posición.", lista: copias.slice(0, 4) }
      : { id: "copia", estado: "bien", titulo: "Palabras propias", detalle: "No encontré fragmentos largos copiados del texto de apoyo." });
  }

  // Palabras vacías
  if (ayudas.palabrasVacias) {
    const vac = palabrasVaciasUsadas(texto, ayudas.palabrasVacias);
    senales.push(vac.length
      ? { id: "vacias", estado: "mirar", titulo: "Expresiones vagas o coloquiales", detalle: "Cámbialas por palabras precisas: di qué cosa, qué aspecto, qué efecto.", lista: vac.map((v) => (v.veces > 1 ? `${v.expresion} (${v.veces})` : v.expresion)) }
      : { id: "vacias", estado: "bien", titulo: "Vocabulario", detalle: "No encontré muletillas ni expresiones vagas de la lista." });
  }

  // Repeticiones
  const rep = repeticiones(texto, `${consigna.consigna || ""} ${consigna.titulo || ""}`);
  if (rep.length) senales.push({ id: "repeticion", estado: "mirar", titulo: "Palabras que repites", detalle: "Busca sinónimos o reformula; repetir mucho la misma palabra cansa al lector.", lista: rep.map((r) => `${r.palabra} (${r.veces})`) });

  // Forma
  const forma = detallesDeForma(texto);
  senales.push(forma.length
    ? { id: "forma", estado: "mirar", titulo: "Detalles de puntuación", detalle: "Cosas pequeñas que conviene corregir:", lista: forma.map((f) => f.detalle) }
    : { id: "forma", estado: "bien", titulo: "Puntuación", detalle: "No vi errores de puntuación de los que reviso (signos de apertura, mayúsculas, comas con «sin embargo» y «pero»)." });

  return { palabras: n, parrafos: ps.length, oraciones: os.length, senales };
}
