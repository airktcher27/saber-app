// Razonamiento cuantitativo (Saber Pro, módulo genérico): 48 plantillas ORIGINALES escritas para esta app.
// Cada plantilla cambia sus números con cada semilla; con la misma semilla sale idéntica.
// Afirmaciones (guía de orientación 2026-2): 1 Interpretación y representación · 2 Formulación y ejecución · 3 Argumentación.
// Categorías transversales: estadistica · algebra (aritmética, álgebra, funciones, finanzas) · geometria.
// Todos los datos, nombres de lugares y empresas son ficticios.

// ───────────── utilidades sin azar ─────────────
const DIAS6 = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const PERSONAS = ["Camila", "Andrés", "Valentina", "Santiago", "Daniela", "Julián", "Mariana", "Felipe", "Laura", "Sebastián", "Natalia", "Paula", "Esteban", "Luisa", "Óscar", "Diana"];
const rango = (a, b, p = 1) => { const l = []; for (let x = a; x <= b + 1e-9; x += p) l.push(Math.round(x * 1000) / 1000); return l; };
const suma = (l) => l.reduce((a, b) => a + b, 0);
const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
const fraccion = (a, b) => { const g = mcd(a, b) || 1; return `${a / g}/${b / g}`; };
const nota = (x) => x.toFixed(1).replace(".", ",");
const dos = (x) => x.toFixed(2).replace(".", ",");
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const argmax = (l) => l.indexOf(Math.max(...l));
const unicoMax = (l) => l.filter((v) => v === Math.max(...l)).length === 1;

// Reparte 100 % en n partes múltiplos de `paso`, cada una ≥ minimo (distintas entre sí si se pide).
const RESPALDO = { 3: [50, 30, 20], 4: [40, 30, 20, 10], 5: [35, 25, 20, 15, 5] };
function repartir(r, n, paso, minimo, distintos = true) {
  for (let t = 0; t < 300; t++) {
    const v = Array(n).fill(minimo);
    let resto = Math.round((100 - n * minimo) / paso);
    while (resto-- > 0) v[r.entero(0, n - 1)] += paso;
    if (!distintos || new Set(v).size === n) return v;
  }
  return r.barajar(RESPALDO[n]);
}

// Hora en formato de 12 horas a partir de minutos desde la medianoche.
function hora(min) {
  const h = Math.floor(min / 60), m = min % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${h < 12 ? "a. m." : "p. m."}`;
}

export default [
  // ═══════════════════ AFIRMACIÓN 1 · INTERPRETACIÓN Y REPRESENTACIÓN ═══════════════════
  {
    id: "rc-001", modulo: "rc", afirmacion: 1, categoria: "estadistica", tema: "Leer un gráfico de barras", dificultad: 1,
    generar(r) {
      const neg = r.uno([{ n: "panadería", p: "panes" }, { n: "frutería", p: "jugos" }, { n: "papelería", p: "cuadernos" }, { n: "tienda de barrio", p: "bolsas de leche" }]);
      const v = r.varios(rango(60, 250, 10), 6);
      const max = Math.max(...v), min = Math.min(...v);
      const dMax = DIAS6[v.indexOf(max)], dMin = DIAS6[v.indexOf(min)];
      const orden = [...v].sort((a, b) => b - a);
      const u = (x) => `${r.num(x)} ${neg.p}`;
      return r.armar({
        caso: `La gráfica muestra la cantidad de ${neg.p} que vendió una ${neg.n} de ${r.ciudad()} cada día de una semana.`,
        enunciado: `¿Cuántos ${neg.p} más se vendieron el día de mayor venta que el día de menor venta?`,
        correcta: u(max - min),
        distractores: [
          { texto: u(max), porque: `Eso es lo que se vendió el ${dMax.toLowerCase()}, el día de mayor venta; te piden la diferencia con el día de menor venta.` },
          { texto: u(Math.abs(v[5] - v[0])), porque: "Restaste el sábado y el lunes (el último y el primer día de la gráfica), pero no son necesariamente el mayor y el menor." },
          { texto: u(max + min), porque: "Sumaste las dos barras; «cuántos más» pide una resta." },
          { texto: u(orden[1] - min), porque: "Tomaste como mayor la segunda barra más alta; revisa cuál es la más alta de todas." },
          { texto: u(max - orden[4]), porque: "Tomaste como menor la segunda barra más baja; revisa cuál es la más baja de todas." },
        ],
        explicacion: `Busca la barra más alta: ${dMax}, con ${r.num(max)} ${neg.p}. La más baja es ${dMin}, con ${r.num(min)}. La diferencia es ${r.num(max)} − ${r.num(min)} = ${r.num(max - min)} ${neg.p}.`,
        grafico: { tipo: "barras", titulo: `Venta diaria de ${neg.p}`, ejeX: "Día", ejeY: "Unidades vendidas", etiquetas: DIAS6, series: [{ nombre: "Unidades", valores: v }], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-002", modulo: "rc", afirmacion: 1, categoria: "estadistica", tema: "Porcentaje desde una tabla", dificultad: 2,
    generar(r) {
      const ciudad = r.ciudad();
      const medios = ["Bus o transporte masivo", "Bicicleta", "Moto", "A pie"];
      const grupos = [
        { nombre: "estudiantes", t: r.uno([200, 300, 400]), p: repartir(r, 4, 5, 10) },
        { nombre: "trabajadores", t: 0, p: repartir(r, 4, 5, 10) },
      ];
      grupos[1].t = r.uno([200, 400, 500].filter((t) => t !== grupos[0].t));
      for (const g of grupos) g.n = g.p.map((p) => (p * g.t) / 100);
      const gi = r.entero(0, 1), g = grupos[gi], o = grupos[1 - gi];
      const k = r.entero(0, 3);
      const medio = medios[k].toLowerCase();
      const totMedio = g.n[k] + o.n[k], totGen = g.t + o.t;
      const pc = (x) => r.pct(r.redondear(x, 1), 1);
      return r.armar({
        caso: `Una alcaldía encuestó en ${ciudad} a estudiantes y trabajadores sobre el medio de transporte que más usan. Los resultados están en la tabla.`,
        enunciado: `¿Qué porcentaje de los ${g.nombre} encuestados usa principalmente «${medio}»?`,
        correcta: r.pct(g.p[k]),
        distractores: [
          { texto: pc((g.n[k] / totGen) * 100), porque: `Dividiste entre todos los encuestados (${r.num(totGen)}); la pregunta se refiere solo a los ${g.nombre}, que son ${r.num(g.t)}.` },
          { texto: pc((g.n[k] / totMedio) * 100), porque: `Calculaste qué parte de quienes usan «${medio}» son ${g.nombre}; la base correcta es el total de ${g.nombre}.` },
          { texto: pc((totMedio / totGen) * 100), porque: `Ese es el porcentaje de todos los encuestados que usan «${medio}», sin distinguir el grupo.` },
          { texto: r.pct(g.n[k]), porque: "Tomaste la cantidad de personas como si fuera un porcentaje; primero divide entre el total del grupo." },
          { texto: r.pct(o.p[k]), porque: `Ese es el porcentaje entre los ${o.nombre}, no entre los ${g.nombre}.` },
          { texto: r.pct(g.p[(k + 1) % 4]), porque: `Leíste la fila de «${medios[(k + 1) % 4].toLowerCase()}»; revisa que la fila corresponda al medio que te preguntan.` },
          { texto: pc((g.n[k] / o.t) * 100), porque: `Dividiste entre el total de ${o.nombre} (${r.num(o.t)}); la base es el total de ${g.nombre}.` },
        ],
        explicacion: `En la columna de ${g.nombre} hay ${r.num(g.n[k])} personas que usan «${medio}» de un total de ${r.num(g.t)} ${g.nombre}. Entonces ${r.num(g.n[k])} ÷ ${r.num(g.t)} = ${r.num(g.p[k] / 100, 2)}, es decir, ${r.pct(g.p[k])}. Fíjate siempre en cuál es el «total» al que se refiere la pregunta.`,
        tabla: {
          titulo: `Medio de transporte más usado (${ciudad})`,
          columnas: ["Medio de transporte", "Estudiantes", "Trabajadores", "Total"],
          filas: [
            ...medios.map((m, i) => [m, r.num(grupos[0].n[i]), r.num(grupos[1].n[i]), r.num(grupos[0].n[i] + grupos[1].n[i])]),
            ["Total", r.num(grupos[0].t), r.num(grupos[1].t), r.num(totGen)],
          ],
          nota: "Datos ficticios.",
        },
      });
    },
  },
  {
    id: "rc-003", modulo: "rc", afirmacion: 1, categoria: "estadistica", tema: "Leer un diagrama circular", dificultad: 1,
    generar(r) {
      const cats = ["Arriendo", "Alimentación", "Transporte", "Servicios públicos", "Otros gastos"];
      const p = repartir(r, 5, 5, 5);
      const ingreso = r.paso(2_000_000, 6_000_000, 200_000);
      const [i1, i2] = r.varios([0, 1, 2, 3, 4], 2);
      const a = p[i1] > p[i2] ? i1 : i2, b = a === i1 ? i2 : i1;
      const m = (x) => (x * ingreso) / 100;
      const dif = m(p[a]) - m(p[b]);
      return r.armar({
        caso: `El diagrama circular muestra cómo distribuye una familia de ${r.ciudad()} su ingreso mensual, que es de ${r.pesos(ingreso)}.`,
        enunciado: `¿Cuánto dinero más destina cada mes a «${cats[a].toLowerCase()}» que a «${cats[b].toLowerCase()}»?`,
        correcta: r.pesos(dif),
        distractores: [
          { texto: r.pesos(m(p[a])), porque: `Eso es todo lo que se destina a ${cats[a].toLowerCase()}; te piden cuánto más que a ${cats[b].toLowerCase()}, así que falta restar.` },
          { texto: r.pesos(m(p[b])), porque: `Eso es lo que se destina a ${cats[b].toLowerCase()}; la pregunta es por la diferencia.` },
          { texto: r.pesos(m(p[a]) + m(p[b])), porque: "Sumaste los dos montos; «cuánto más» se responde con una resta." },
          { texto: r.pesos(dif / 10), porque: `Al convertir ${p[a] - p[b]} % en pesos corriste mal la coma: ${p[a] - p[b]} % de ${r.pesos(ingreso)} es ${r.pesos(dif)}.` },
        ],
        explicacion: `${cats[a]} ocupa el ${p[a]} % y ${cats[b].toLowerCase()} el ${p[b]} %. La diferencia es ${p[a] - p[b]} puntos porcentuales del ingreso: ${p[a] - p[b]} % × ${r.pesos(ingreso)} = ${r.pesos(dif)}. (También puedes calcular ${r.pesos(m(p[a]))} − ${r.pesos(m(p[b]))}.)`,
        grafico: { tipo: "torta", titulo: "Distribución del ingreso mensual (%)", etiquetas: cats, series: [{ nombre: "Porcentaje del ingreso", valores: p }], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-004", modulo: "rc", afirmacion: 1, categoria: "estadistica", tema: "Variaciones en un gráfico de líneas", dificultad: 2,
    generar(r) {
      const ini = r.entero(0, 6);
      const meses = MESES.slice(ini, ini + 6).map(cap);
      const cambios = r.barajar([r.uno([6, 7, 8]), r.uno([4, 5]), r.uno([2, 3]), r.uno([-2, -3]), r.uno([-1, -4])]);
      const v = [r.entero(10, 16)];
      for (const c of cambios) v.push(v.at(-1) + c);
      const par = (i) => `Entre ${meses[i].toLowerCase()} y ${meses[i + 1].toLowerCase()}`;
      const iMax = argmax(cambios);
      const ordenSub = cambios.map((c, i) => [c, i]).filter(([c]) => c > 0).sort((x, y) => y[0] - x[0]);
      const iBaja = cambios.indexOf(Math.min(...cambios));
      const jTop = argmax(v);
      const d = [
        { texto: par(ordenSub[1][1]), porque: `Ahí el consumo subió ${ordenSub[1][0]} m³, menos que los ${cambios[iMax]} m³ del aumento mayor.` },
        { texto: par(iBaja), porque: `Ahí el consumo bajó ${-cambios[iBaja]} m³: es una disminución, no un aumento.` },
        { texto: `Entre ${meses[0].toLowerCase()} y ${meses[5].toLowerCase()}`, porque: "Esos meses no son consecutivos; la pregunta compara cada mes con el siguiente." },
        { texto: par(ordenSub.at(-1)[1]), porque: `Ese fue el aumento más pequeño (${ordenSub.at(-1)[0]} m³).` },
      ];
      if (jTop > 0) d.unshift({ texto: par(jTop - 1), porque: `En ${meses[jTop].toLowerCase()} está el consumo más alto, pero el mayor aumento se mide por la diferencia entre meses seguidos, no por el punto más alto.` });
      return r.armar({
        caso: `La gráfica muestra el consumo de agua, en metros cúbicos (m³), que aparece en los recibos de una vivienda de ${r.ciudad()} durante seis meses.`,
        enunciado: "¿Entre qué par de meses consecutivos se presentó el mayor aumento en el consumo?",
        correcta: par(iMax),
        distractores: d,
        explicacion: `Calcula la diferencia entre cada mes y el anterior: ${cambios.map((c, i) => `${meses[i].toLowerCase()}→${meses[i + 1].toLowerCase()}: ${c > 0 ? "+" : "−"}${Math.abs(c)}`).join("; ")}. El mayor aumento (+${cambios[iMax]} m³, de ${v[iMax]} a ${v[iMax + 1]}) ocurrió ${par(iMax).toLowerCase()}. En un gráfico de líneas, el mayor aumento es el tramo que sube con más pendiente.`,
        grafico: { tipo: "lineas", titulo: "Consumo mensual de agua", ejeX: "Mes", ejeY: "Consumo (m³)", etiquetas: meses, series: [{ nombre: "Consumo (m³)", valores: v }], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-005", modulo: "rc", afirmacion: 1, categoria: "estadistica", tema: "Pasar de barras a diagrama circular", dificultad: 2,
    generar(r) {
      const dep = r.varios(["Fútbol", "Baloncesto", "Voleibol", "Natación", "Atletismo", "Ciclismo"], 4);
      const total = r.uno([40, 60, 80, 120, 200]);
      const p = repartir(r, 4, 5, 5);
      const n = p.map((x) => (x * total) / 100);
      const max = Math.max(...n);
      const fila = (vals) => dep.map((d, i) => `${d}: ${vals[i]} %`).join("; ");
      const rot = [p[1], p[2], p[3], p[0]];
      return r.armar({
        caso: `En un colegio de ${r.ciudad()} se preguntó a ${total} estudiantes por su deporte favorito. La gráfica de barras muestra cuántos eligieron cada deporte.`,
        enunciado: "Si la misma información se presenta en un diagrama circular, ¿qué porcentaje del círculo debe ocupar cada deporte?",
        correcta: fila(p),
        distractores: [
          { texto: fila(n), porque: `Pusiste el número de estudiantes como si fuera el porcentaje; primero divide cada cantidad entre el total (${total}). Fíjate que así los sectores no suman 100 %.` },
          { texto: fila(rot), porque: "Los porcentajes están bien calculados, pero quedaron asignados a deportes que no corresponden." },
          { texto: fila(n.map((x) => Math.round((x / max) * 100))), porque: "Dividiste entre la barra más alta en vez de entre el total de estudiantes; así los sectores suman más de 100 %." },
          { texto: fila([25, 25, 25, 25]), porque: "Un diagrama circular no reparte partes iguales: cada sector debe ser proporcional a la cantidad de estudiantes." },
        ],
        explicacion: `Cada sector es la cantidad del deporte dividida entre el total de ${total} estudiantes: ${dep.map((d, i) => `${d} ${n[i]}/${total} = ${p[i]} %`).join("; ")}. Verifica: los porcentajes deben sumar 100 %.`,
        grafico: { tipo: "barras", titulo: "Deporte favorito", ejeX: "Deporte", ejeY: "Número de estudiantes", etiquetas: dep, series: [{ nombre: "Estudiantes", valores: n }], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-006", modulo: "rc", afirmacion: 1, categoria: "geometria", tema: "Escala de un mapa", dificultad: 1,
    generar(r) {
      const E = r.uno([20000, 25000, 50000, 100000, 200000]);
      const d = r.paso(4, 28, 1) / 2;
      const cm = d * E;
      const km = (x) => `${r.num(x, 3)} km`;
      const lugar = r.uno(["dos veredas", "el casco urbano y una represa", "dos peajes", "un pueblo y un parque natural"]);
      return r.armar({
        caso: `En un mapa con escala 1 : ${r.num(E)}, la distancia en línea recta entre ${lugar} del departamento mide ${r.num(d, 1)} cm.`,
        enunciado: "¿Cuál es la distancia real, en línea recta, entre esos dos lugares?",
        correcta: km(cm / 100000),
        distractores: [
          { texto: km(cm / 1000), porque: `Dividiste entre 1.000, que sirve para pasar de metros a kilómetros; pero ${r.num(d, 1)} × ${r.num(E)} está en centímetros, y 1 km = 100.000 cm.` },
          { texto: km(cm / 10000), porque: "Te faltó un cero en la conversión: 1 km tiene 100.000 cm, no 10.000." },
          { texto: km(cm / 1000000), porque: "Dividiste entre un millón; 1 km son 100.000 cm." },
          { texto: km(cm / 100), porque: "Ese valor está en metros (dividiste entre 100), no en kilómetros." },
        ],
        explicacion: `La escala 1 : ${r.num(E)} significa que 1 cm del mapa equivale a ${r.num(E)} cm reales. Entonces ${r.num(d, 1)} cm × ${r.num(E)} = ${r.num(cm)} cm. Como 1 km = 100.000 cm, la distancia es ${r.num(cm)} ÷ 100.000 = ${km(cm / 100000)}.`,
      });
    },
  },
  {
    id: "rc-007", modulo: "rc", afirmacion: 1, categoria: "geometria", tema: "Área a partir de un plano a escala", dificultad: 2,
    generar(r) {
      const esc = r.uno([50, 200]);
      const f = esc / 100; // metros reales por cm de plano
      const [a, b] = esc === 50 ? [r.paso(6, 16, 2), r.paso(6, 16, 2)] : [r.entero(2, 6), r.entero(2, 6)];
      const A = a * f, B = b * f, area = A * B;
      const m2 = (x) => `${r.num(x, 2)} m²`;
      const cuarto = r.uno(["la sala", "la habitación principal", "la cocina", "el estudio"]);
      return r.armar({
        caso: `En el plano de un apartamento, hecho a escala 1 : ${esc}, ${cuarto} es un rectángulo de ${a} cm por ${b} cm.`,
        enunciado: `¿Cuál es el área real ${`de ${cuarto}`.replace("de el ", "del ")}?`,
        correcta: m2(area),
        distractores: [
          { texto: m2(a * b), porque: "Usaste las medidas del plano sin aplicar la escala." },
          { texto: m2(a * b * f), porque: `Aplicaste la escala al área una sola vez; como el área tiene dos dimensiones, el factor ${r.num(f, 2)} se aplica al largo y también al ancho.` },
          { texto: m2(2 * (A + B)), porque: "Sumaste los cuatro lados: eso es el perímetro, no el área." },
          { texto: m2(area * 10000), porque: "Ese valor es el área en centímetros cuadrados; te faltó convertir a metros cuadrados (1 m² = 10.000 cm²)." },
        ],
        explicacion: `Con escala 1 : ${esc}, 1 cm del plano equivale a ${esc} cm = ${r.num(f, 2)} m reales. Las medidas reales son ${a} × ${r.num(f, 2)} = ${r.num(A, 2)} m y ${b} × ${r.num(f, 2)} = ${r.num(B, 2)} m. El área es ${r.num(A, 2)} × ${r.num(B, 2)} = ${m2(area)}.`,
      });
    },
  },
  {
    id: "rc-008", modulo: "rc", afirmacion: 1, categoria: "algebra", tema: "Tabla de tarifas por tramos", dificultad: 2,
    generar(r) {
      const t = {
        carro: [r.paso(3500, 5000, 500), r.paso(1500, 2800, 100)],
        moto: [r.paso(1800, 2500, 100), r.paso(600, 1200, 100)],
      };
      const veh = r.uno(["carro", "moto"]);
      const [pri, adi] = t[veh];
      const entra = r.entero(7, 10) * 60 + r.uno([0, 10, 15, 20, 30, 40, 45]);
      const hh = r.entero(2, 5), mm = r.uno([5, 10, 15, 20, 25, 35, 40, 50]);
      const sale = entra + hh * 60 + mm;
      const total = pri + hh * adi;
      return r.armar({
        caso: `La tabla muestra las tarifas de un parqueadero de ${r.ciudad()}. ${r.nombre()} dejó su ${veh} desde las ${hora(entra)} hasta las ${hora(sale)} del mismo día.`,
        enunciado: "¿Cuánto debe pagar?",
        correcta: r.pesos(total),
        distractores: [
          { texto: r.pesos(pri + (hh - 1) * adi), porque: `No cobraste la fracción: el ${veh} estuvo ${hh} h ${mm} min, y los ${mm} minutos finales se cobran como una hora adicional.` },
          { texto: r.pesos((hh + 1) * pri), porque: "Cobraste todas las horas con la tarifa de la primera hora; solo la primera se cobra a ese valor." },
          { texto: r.pesos((hh + 1) * adi), porque: "Cobraste todas las horas con la tarifa de hora adicional; la primera hora tiene otro valor." },
          { texto: r.pesos(pri + (hh + 1) * adi), porque: "Contaste la primera hora dos veces: una con su tarifa y otra como hora adicional." },
        ],
        explicacion: `De ${hora(entra)} a ${hora(sale)} hay ${hh} h ${mm} min. La primera hora cuesta ${r.pesos(pri)}; quedan ${hh - 1} h ${mm} min, que se cobran como ${hh} horas adicionales (la fracción cuenta como hora): ${hh} × ${r.pesos(adi)} = ${r.pesos(hh * adi)}. Total: ${r.pesos(pri)} + ${r.pesos(hh * adi)} = ${r.pesos(total)}.`,
        tabla: {
          titulo: "Tarifas del parqueadero",
          columnas: ["Vehículo", "Primera hora", "Cada hora adicional o fracción"],
          filas: [["Carro", r.pesos(t.carro[0]), r.pesos(t.carro[1])], ["Moto", r.pesos(t.moto[0]), r.pesos(t.moto[1])], ["Bicicleta", r.pesos(1000), r.pesos(500)]],
          nota: "Tarifas ficticias.",
        },
      });
    },
  },
  {
    id: "rc-009", modulo: "rc", afirmacion: 1, categoria: "estadistica", tema: "Comparar dos series en barras", dificultad: 2,
    generar(r) {
      const prod = r.varios(["Arroz", "Aceite", "Café", "Panela", "Huevos", "Leche", "Fríjol"], 5);
      const v25 = r.varios(rango(20, 60, 2), 5);
      const cam = r.barajar([r.uno([10, 11, 12]), r.uno([6, 7, 8]), r.uno([3, 4, 5]), r.uno([-2, -3, -4]), r.uno([1, 2])]);
      const v26 = v25.map((x, i) => x + cam[i]);
      const iC = argmax(cam);
      const pctC = cam.map((c, i) => c / v25[i]);
      const razon = new Map();
      const add = (i, t) => { if (i !== iC && !razon.has(i)) razon.set(i, t); };
      add(argmax(v26), `${prod[argmax(v26)]} tuvo las ventas más altas en 2026, pero su aumento fue de ${cam[argmax(v26)]} millones, menor que el de ${prod[iC]} (${cam[iC]}).`);
      add(argmax(v25), `${prod[argmax(v25)]} tuvo las ventas más altas en 2025; eso no dice nada sobre cuánto aumentó.`);
      add(argmax(pctC), `${prod[argmax(pctC)]} tuvo el mayor aumento porcentual, pero te preguntan por el aumento en millones de pesos (${cam[argmax(pctC)]} contra ${cam[iC]}).`);
      cam.forEach((c, i) => add(i, c < 0 ? `Las ventas de ${prod[i]} bajaron ${-c} millones; no aumentaron.` : `${prod[i]} aumentó solo ${c} millones, menos que ${prod[iC]} (${cam[iC]}).`));
      return r.armar({
        caso: `La gráfica compara las ventas anuales, en millones de pesos, de cinco productos en un supermercado de ${r.ciudad()} en 2025 y 2026.`,
        enunciado: "¿Qué producto tuvo el mayor aumento en ventas, en millones de pesos, de 2025 a 2026?",
        correcta: prod[iC],
        distractores: [...razon].map(([i, t]) => ({ texto: prod[i], porque: t })),
        explicacion: `Para cada producto resta la barra de 2025 a la de 2026: ${prod.map((p, i) => `${p} ${v26[i]} − ${v25[i]} = ${r.num(cam[i])}`).join("; ")}. El mayor aumento es el de ${prod[iC]}, con ${cam[iC]} millones. Fíjate en la diferencia entre las dos barras de cada producto, no en la altura de una sola.`,
        grafico: { tipo: "barras", titulo: "Ventas por producto (millones de pesos)", ejeX: "Producto", ejeY: "Millones de pesos", etiquetas: prod, series: [{ nombre: "2025", valores: v25 }, { nombre: "2026", valores: v26 }], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-010", modulo: "rc", afirmacion: 1, categoria: "algebra", tema: "Expresión que representa una tabla", dificultad: 2,
    generar(r) {
      const ctx = r.uno([
        { lugar: "un gimnasio", fijo: "una inscripción", per: "una mensualidad" },
        { lugar: "una academia de inglés", fijo: "una matrícula", per: "una cuota mensual" },
        { lugar: "un club de natación", fijo: "un carné de ingreso", per: "una mensualidad" },
      ]);
      const a = r.paso(60000, 120000, 5000);
      let b = r.paso(30000, 100000, 10000);
      if (b === a) b += 10000;
      const n = r.num;
      return r.armar({
        caso: `En ${ctx.lugar} de ${r.ciudad()} se paga ${ctx.fijo} (una sola vez) y ${ctx.per}. La tabla muestra el costo total C, en pesos, según el número de meses m.`,
        enunciado: "¿Qué expresión permite calcular el costo total C para cualquier número de meses m?",
        correcta: `C = ${n(b)} + ${n(a)}·m`,
        distractores: [
          { texto: `C = ${n(a + b)}·m`, porque: `Tomaste el costo del primer mes (${r.pesos(a + b)}) como si fuera lo que se paga cada mes; con m = 2 daría ${r.pesos(2 * (a + b))} y no ${r.pesos(b + 2 * a)}.` },
          { texto: `C = ${n(a)} + ${n(b)}·m`, porque: "Intercambiaste los valores: lo que se repite cada mes es lo que aumenta de una fila a la siguiente." },
          { texto: `C = ${n(a)}·m`, porque: "Olvidaste el valor fijo: con m = 1 la tabla muestra más que la sola mensualidad." },
          { texto: `C = ${n(a + b)} + ${n(a)}·m`, porque: `Usaste el costo del primer mes como valor fijo; con m = 1 daría ${r.pesos(b + 2 * a)} y la tabla dice ${r.pesos(a + b)}.` },
        ],
        explicacion: `De una fila a la siguiente el costo aumenta ${r.pesos(a)}: esa es la cuota por mes (la pendiente). Si m = 1 el costo es ${r.pesos(a + b)}, así que el valor fijo es ${r.pesos(a + b)} − ${r.pesos(a)} = ${r.pesos(b)}. Por eso C = ${n(b)} + ${n(a)}·m. Compruébalo: con m = 3, ${n(b)} + 3 × ${n(a)} = ${n(b + 3 * a)}.`,
        tabla: { titulo: "Costo total según los meses", columnas: ["Meses (m)", "Costo total C"], filas: [1, 2, 3, 4].map((m) => [String(m), r.pesos(b + a * m)]), nota: "Valores ficticios." },
      });
    },
  },
  {
    id: "rc-011", modulo: "rc", afirmacion: 1, categoria: "estadistica", tema: "Tabla de doble entrada y base del porcentaje", dificultad: 3,
    generar(r) {
      const prog = r.varios(["Psicología", "Ingeniería", "Derecho", "Medicina", "Contaduría"], 3);
      const W = r.uno([200, 400, 500]);
      const pW = repartir(r, 3, 5, 15);
      const muj = pW.map((p) => (p * W) / 100);
      const hom = prog.map(() => r.paso(40, 200, 10));
      const H = suma(hom), G = W + H;
      const k = r.entero(0, 2);
      const tp = muj[k] + hom[k];
      const pc = (x) => r.pct(r.redondear(x, 1), 1);
      return r.armar({
        caso: `Una universidad de ${r.ciudad()} encuestó a estudiantes de tres programas. La tabla muestra cuántas mujeres y cuántos hombres respondieron en cada programa.`,
        enunciado: `¿Qué porcentaje de las mujeres encuestadas estudia ${prog[k]}?`,
        correcta: r.pct(pW[k]),
        distractores: [
          { texto: pc((muj[k] / tp) * 100), porque: `Calculaste qué porcentaje de los estudiantes de ${prog[k]} son mujeres (base ${tp}); la pregunta toma como base a todas las mujeres (${W}).` },
          { texto: pc((muj[k] / G) * 100), porque: `Dividiste entre el total de encuestados (${G}); la base son solo las mujeres.` },
          { texto: pc((tp / G) * 100), porque: `Ese es el porcentaje de todos los encuestados que estudian ${prog[k]}.` },
          { texto: pc((hom[k] / H) * 100), porque: `Ese es el porcentaje de los hombres que estudian ${prog[k]}, no el de las mujeres.` },
          { texto: r.pct(pW[(k + 1) % 3]), porque: `Ese porcentaje corresponde a las mujeres de ${prog[(k + 1) % 3]}; revisa la fila.` },
          { texto: pc((muj[k] / H) * 100), porque: `Dividiste entre el total de hombres (${H}); la base son las mujeres (${W}).` },
        ],
        explicacion: `«De las mujeres encuestadas» fija la base: el total de mujeres, ${W}. De ellas, ${muj[k]} estudian ${prog[k]}. Entonces ${muj[k]} ÷ ${W} = ${r.num(pW[k] / 100, 2)} = ${r.pct(pW[k])}. Antes de dividir, pregúntate «¿porcentaje de quiénes?».`,
        tabla: {
          titulo: "Estudiantes encuestados por programa y sexo",
          columnas: ["Programa", "Mujeres", "Hombres", "Total"],
          filas: [...prog.map((p, i) => [p, r.num(muj[i]), r.num(hom[i]), r.num(muj[i] + hom[i])]), ["Total", r.num(W), r.num(H), r.num(G)]],
          nota: "Datos ficticios.",
        },
      });
    },
  },
  {
    id: "rc-012", modulo: "rc", afirmacion: 1, categoria: "estadistica", tema: "Ángulo de un sector circular", dificultad: 3,
    generar(r) {
      const T = r.uno([200, 400, 500, 800]);
      const p = repartir(r, 4, 5, 5);
      const v = p.map((x) => (x * T) / 100);
      const pl = ["Plancha 1", "Plancha 2", "Plancha 3", "Plancha 4"];
      const k = r.entero(0, 3);
      const ang = p[k] * 3.6;
      const g = (x) => `${r.num(x, 1)}°`;
      return r.armar({
        caso: `En la elección de representante estudiantil de una universidad votaron ${r.num(T)} estudiantes. La gráfica muestra los votos de cada plancha.`,
        enunciado: `Si los resultados se presentan en un diagrama circular, ¿cuántos grados debe medir el sector de la ${pl[k]}?`,
        correcta: g(ang),
        distractores: [
          { texto: g(p[k]), porque: `${p[k]} es el porcentaje de votos, no los grados; falta multiplicar por 3,6 (porque 100 % equivale a 360°).` },
          { texto: g(v[k]), porque: "Usaste el número de votos como si fueran grados; los grados dependen de la fracción del total." },
          { texto: g(p[k] * 1.8), porque: "Usaste 180° como vuelta completa; un círculo tiene 360°." },
          { texto: g(90), porque: "Repartiste el círculo en cuatro partes iguales, pero cada sector debe ser proporcional a los votos." },
        ],
        explicacion: `La ${pl[k]} obtuvo ${r.num(v[k])} de ${r.num(T)} votos, es decir, ${r.num(v[k])}/${r.num(T)} = ${p[k]} %. Su sector mide ${p[k]} % de 360°: ${r.num(p[k] / 100, 2)} × 360 = ${g(ang)}.`,
        grafico: { tipo: "barras", titulo: "Votos por plancha", ejeX: "Plancha", ejeY: "Número de votos", etiquetas: pl, series: [{ nombre: "Votos", valores: v }], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-013", modulo: "rc", afirmacion: 1, categoria: "geometria", tema: "Distancias en una cuadrícula", dificultad: 2,
    generar(r) {
      const L = r.uno([80, 100, 120]);
      const [dx, dy] = r.uno([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5]]);
      const hip = Math.sqrt(dx * dx + dy * dy);
      const x1 = r.entero(1, 4), y1 = r.entero(1, 4);
      const nom = r.nombre();
      const m = (x) => `${r.num(x)} m`;
      return r.armar({
        caso: `En el plano de un barrio, las calles forman una cuadrícula y cada cuadra mide ${L} m. Las coordenadas se cuentan en cuadras: la casa de ${nom} está en el punto (${x1}, ${y1}) y su colegio en el punto (${x1 + dx}, ${y1 + dy}). Solo se puede caminar por las calles.`,
        enunciado: `¿Cuál es la menor distancia que debe caminar ${nom} desde su casa hasta el colegio?`,
        correcta: m((dx + dy) * L),
        distractores: [
          { texto: m(hip * L), porque: `Esa es la distancia en línea recta (${hip} cuadras, por el teorema de Pitágoras); no se pueden atravesar las manzanas.` },
          { texto: m(2 * (dx + dy) * L), porque: "Calculaste la ida y la vuelta; te preguntan solo el trayecto de la casa al colegio." },
          { texto: m(dx * dy * L), porque: `Multiplicaste las cuadras horizontales por las verticales (${dx} × ${dy}); el recorrido se obtiene sumándolas.` },
          { texto: m(Math.max(dx, dy) * L), porque: "Contaste solo uno de los dos desplazamientos." },
        ],
        explicacion: `Horizontalmente se avanza de ${x1} a ${x1 + dx}: ${dx} cuadras. Verticalmente, de ${y1} a ${y1 + dy}: ${dy} cuadras. Por las calles el camino más corto suma ambos: ${dx} + ${dy} = ${dx + dy} cuadras, y ${dx + dy} × ${L} m = ${m((dx + dy) * L)}.`,
      });
    },
  },
  {
    id: "rc-014", modulo: "rc", afirmacion: 1, categoria: "estadistica", tema: "Frecuencias acumuladas en intervalos", dificultad: 1,
    generar(r) {
      const etq = ["18 a 29 años", "30 a 41 años", "42 a 53 años", "54 a 65 años", "66 años o más"];
      const lim = [30, 42, 54, 66];
      const T = r.uno([200, 400, 500, 800]);
      const p = repartir(r, 5, 5, 5);
      const n = p.map((x) => (x * T) / 100);
      const k = r.uno([2, 3]);
      const acum = suma(p.slice(0, k));
      return r.armar({
        caso: `Una caja de compensación familiar encuestó a ${r.num(T)} afiliados de ${r.ciudad()}. La gráfica muestra cuántos hay en cada grupo de edad.`,
        enunciado: `¿Qué porcentaje de los encuestados tiene menos de ${lim[k - 1]} años?`,
        correcta: r.pct(acum),
        distractores: [
          { texto: r.pct(p[k - 1]), porque: `Tomaste solo el grupo «${etq[k - 1]}»; «menos de ${lim[k - 1]}» incluye también los grupos anteriores.` },
          { texto: r.pct(suma(p.slice(0, k + 1))), porque: `Incluiste el grupo «${etq[k]}», que empieza justo en ${lim[k - 1]} años; esas personas no tienen menos de ${lim[k - 1]}.` },
          { texto: r.pct(100 - acum), porque: `Ese es el porcentaje de quienes tienen ${lim[k - 1]} años o más (el complemento).` },
          { texto: r.pct(suma(n.slice(0, k))), porque: `Sumaste personas, pero no dividiste entre el total de ${r.num(T)} encuestados.` },
        ],
        explicacion: `Tienen menos de ${lim[k - 1]} años los grupos ${etq.slice(0, k).map((e) => `«${e}»`).join(", ").replace(/, ([^,]*)$/, " y $1")}: ${n.slice(0, k).join(" + ")} = ${suma(n.slice(0, k))} personas. Sobre ${r.num(T)}: ${suma(n.slice(0, k))} ÷ ${r.num(T)} = ${r.pct(acum)}.`,
        grafico: { tipo: "barras", titulo: "Afiliados encuestados por grupo de edad", ejeX: "Grupo de edad", ejeY: "Número de personas", etiquetas: etq, series: [{ nombre: "Personas", valores: n }], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-015", modulo: "rc", afirmacion: 1, categoria: "algebra", tema: "Velocidad en un gráfico distancia-tiempo", dificultad: 3,
    generar(r) {
      const d = r.barajar([r.uno([5, 6]), r.uno([7, 8]), 0, r.uno([3, 4]), r.uno([9, 10])]);
      const cum = [0];
      for (const x of d) cum.push(cum.at(-1) + x);
      const s = r.uno(d.map((x, i) => (x > 0 ? i : -1)).filter((i) => i >= 0));
      const a = 20 * s, b = 20 * (s + 1);
      const kmh = (x) => `${r.num(r.redondear(x, 2), 2)} km/h`;
      const nom = r.nombre();
      return r.armar({
        caso: `La gráfica muestra la distancia total recorrida por ${nom} en un paseo en bicicleta por la vía a ${r.ciudad()}, medida cada 20 minutos. En cada tramo de 20 minutos su velocidad fue constante.`,
        enunciado: `¿Cuál fue la velocidad de ${nom} entre el minuto ${a} y el minuto ${b}?`,
        correcta: kmh(d[s] * 3),
        distractores: [
          { texto: kmh(d[s]), porque: `${d[s]} km es lo que recorrió en 20 minutos; para pasarlo a km/h multiplica por 3 (una hora tiene tres periodos de 20 minutos).` },
          { texto: kmh(cum[s + 1]), porque: `${cum[s + 1]} km es la distancia acumulada en el minuto ${b}, no la velocidad del tramo.` },
          { texto: kmh(cum[s + 1] / (b / 60)), porque: "Esa es la velocidad promedio desde la salida hasta ese minuto, no la del tramo pedido." },
          { texto: kmh(d[s] / 20), porque: "Dividiste entre 20 minutos: eso da km por minuto, no km por hora." },
          { texto: kmh(d[s] * 60), porque: `Multiplicaste por 60, como si los ${d[s]} km se hubieran recorrido en un minuto; se recorrieron en 20.` },
          { texto: kmh(d[s] * 2), porque: "Multiplicaste por 2, como si el tramo durara media hora; dura 20 minutos, un tercio de hora." },
        ],
        explicacion: `En el minuto ${a} llevaba ${cum[s]} km y en el minuto ${b}, ${cum[s + 1]} km: recorrió ${d[s]} km en 20 minutos. Como 20 min = 1/3 h, la velocidad es ${d[s]} ÷ (1/3) = ${d[s] * 3} km/h. En la gráfica, la velocidad es la inclinación del tramo; un tramo plano significa que estuvo quieto.`,
        grafico: { tipo: "lineas", titulo: "Distancia recorrida en el paseo", ejeX: "Tiempo (minutos)", ejeY: "Distancia acumulada (km)", etiquetas: ["0", "20", "40", "60", "80", "100"], series: [{ nombre: "Distancia (km)", valores: cum }], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-016", modulo: "rc", afirmacion: 1, categoria: "geometria", tema: "Capacidad de cajas desde una tabla", dificultad: 2,
    generar(r) {
      let dims = null;
      for (let t = 0; t < 400 && !dims; t++) {
        const c = [0, 1, 2, 3].map(() => { const x = r.paso(25, 80, 5), y = r.paso(15, 60, 5); return [Math.max(x, y), Math.min(x, y), r.paso(10, 50, 5)]; });
        const V = c.map(([l, a, h]) => l * a * h), Lg = c.map((x) => x[0]), S = c.map(suma);
        if (unicoMax(V) && unicoMax(Lg) && unicoMax(S) && argmax(Lg) !== argmax(V) && argmax(S) !== argmax(V)) dims = c;
      }
      dims ||= [[80, 30, 20], [45, 40, 35], [60, 50, 15], [50, 35, 30]];
      const nombres = ["Caja A", "Caja B", "Caja C", "Caja D"];
      const V = dims.map(([l, a, h]) => l * a * h), Bz = dims.map(([l, a]) => l * a), S = dims.map(suma), Lg = dims.map((x) => x[0]);
      const iV = argmax(V);
      const razon = new Map();
      const add = (i, t) => { if (i !== iV && !razon.has(i)) razon.set(i, t); };
      add(argmax(Lg), `Es la más larga, pero la capacidad depende de las tres medidas: su volumen es ${r.num(V[argmax(Lg)])} cm³.`);
      add(argmax(S), `Sumaste las medidas (${S[argmax(S)]} cm); el volumen se obtiene multiplicándolas: ${r.num(V[argmax(S)])} cm³.`);
      add(argmax(Bz), `Tiene la base más grande, pero es más baja; su volumen es ${r.num(V[argmax(Bz)])} cm³.`);
      [0, 1, 2, 3].forEach((i) => add(i, `Su volumen es ${r.num(V[i])} cm³, menor que ${r.num(V[iV])} cm³.`));
      return r.armar({
        caso: `Una empresa de mensajería de ${r.ciudad()} ofrece cuatro tipos de caja. La tabla muestra sus medidas interiores.`,
        enunciado: "¿Cuál de las cajas tiene la mayor capacidad?",
        correcta: nombres[iV],
        distractores: [...razon].map(([i, t]) => ({ texto: nombres[i], porque: t })),
        explicacion: `La capacidad es el volumen: largo × ancho × alto. ${dims.map((d, i) => `${nombres[i]}: ${d.join(" × ")} = ${r.num(V[i])} cm³`).join("; ")}. La mayor es la ${nombres[iV]}. Ni el largo ni la suma de medidas bastan para comparar capacidades.`,
        tabla: { titulo: "Medidas interiores de las cajas", columnas: ["Caja", "Largo (cm)", "Ancho (cm)", "Alto (cm)"], filas: dims.map((d, i) => [nombres[i], ...d.map(String)]), nota: "Datos ficticios." },
      });
    },
  },
  // ═══════════════════ AFIRMACIÓN 2 · FORMULACIÓN Y EJECUCIÓN ═══════════════════
  {
    id: "rc-017", modulo: "rc", afirmacion: 2, categoria: "algebra", tema: "Descuentos encadenados", dificultad: 2,
    generar(r) {
      const art = r.uno(["una chaqueta", "un par de tenis", "una licuadora", "un morral", "una bicicleta infantil"]);
      const P = r.paso(80000, 400000, 20000);
      const d1 = r.uno([10, 20, 25, 30, 40]), d2 = r.uno([10, 15, 20, 25]);
      const X = (P * (100 - d1)) / 100, Y = (X * (100 - d2)) / 100;
      return r.armar({
        caso: `En un almacén de ${r.ciudad()}, ${art} cuesta ${r.pesos(P)}. Por temporada tiene un descuento del ${d1} %, y quien paga con la tarjeta del almacén recibe un ${d2} % adicional sobre el precio ya rebajado.`,
        enunciado: "¿Cuánto paga por el artículo quien usa la tarjeta del almacén?",
        correcta: r.pesos(Y),
        distractores: [
          { texto: r.pesos((P * (100 - d1 - d2)) / 100), porque: `Sumaste los descuentos (${d1} % + ${d2} % = ${d1 + d2} %), pero el segundo se aplica sobre el precio ya rebajado, no sobre el original.` },
          { texto: r.pesos(X), porque: "Aplicaste solo el descuento de temporada; falta el descuento por pagar con la tarjeta." },
          { texto: r.pesos((P * (100 - d2)) / 100), porque: "Aplicaste solo el descuento de la tarjeta; falta el de temporada." },
          { texto: r.pesos(P - Y), porque: "Ese es el total que te descuentan, no lo que pagas." },
        ],
        explicacion: `Primer descuento: ${r.pesos(P)} × (1 − ${d1}/100) = ${r.pesos(P)} × ${r.num((100 - d1) / 100, 2)} = ${r.pesos(X)}. Segundo descuento, sobre ese valor: ${r.pesos(X)} × ${r.num((100 - d2) / 100, 2)} = ${r.pesos(Y)}. En total el descuento real es del ${r.num(r.redondear(100 - ((100 - d1) * (100 - d2)) / 100, 2), 2)} %, no del ${d1 + d2} %.`,
      });
    },
  },
  {
    id: "rc-018", modulo: "rc", afirmacion: 2, categoria: "algebra", tema: "Precio antes de IVA", dificultad: 2,
    generar(r) {
      const art = r.uno(["un televisor", "una nevera", "un celular", "una lavadora", "un computador portátil"]);
      const B = r.paso(300000, 3000000, 10000);
      const T = (B * 119) / 100;
      return r.armar({
        caso: `En ${r.ciudad()}, la factura de compra de ${art} indica un total de ${r.pesos(T)}, con el IVA del 19 % incluido.`,
        enunciado: "¿Cuál era el precio del artículo antes de sumarle el IVA?",
        correcta: r.pesos(B),
        distractores: [
          { texto: r.pesos(T * 0.81), porque: `Le quitaste el 19 % al total; pero el 19 % se calculó sobre el precio sin IVA, que es menor que ${r.pesos(T)}.` },
          { texto: r.pesos(T - B), porque: "Ese es el valor del IVA, no el precio antes de impuesto." },
          { texto: r.pesos(T * 1.19), porque: "Sumaste otra vez el 19 %; el total ya incluye el IVA, así que hay que quitarlo." },
          { texto: r.pesos(T * 0.19), porque: "Calculaste el 19 % del total; eso no es ni el IVA ni el precio base." },
        ],
        explicacion: `Si el precio sin IVA es x, el total es x + 0,19x = 1,19x. Entonces 1,19x = ${r.pesos(T)} y x = ${r.pesos(T)} ÷ 1,19 = ${r.pesos(B)}. Compruébalo: el 19 % de ${r.pesos(B)} es ${r.pesos(T - B)}, y ${r.pesos(B)} + ${r.pesos(T - B)} = ${r.pesos(T)}.`,
      });
    },
  },
  {
    id: "rc-019", modulo: "rc", afirmacion: 2, categoria: "algebra", tema: "Interés simple", dificultad: 1,
    generar(r) {
      const C = r.paso(1_000_000, 6_000_000, 500_000);
      const i = r.uno([1, 1.5, 2, 2.5, 3]);
      const n = r.uno([6, 8, 10, 12, 18, 24]);
      const I = (C * i * n) / 100;
      return r.armar({
        caso: `${r.nombre()} pidió un préstamo de ${r.pesos(C)} a un fondo de empleados de ${r.ciudad()}, con interés simple del ${r.num(i, 1)} % mensual. Pagará todo (capital e intereses) en un solo pago al cabo de ${n} meses.`,
        enunciado: "¿Cuánto dinero pagará en total?",
        correcta: r.pesos(C + I),
        distractores: [
          { texto: r.pesos(I), porque: "Ese valor son solo los intereses; el pago total incluye también el capital prestado." },
          { texto: r.pesos(C * (1 + i / 100)), porque: `Calculaste el interés de un solo mes; son ${n} meses.` },
          { texto: r.pesos(C * (1 + i / 100) ** n), porque: "Aplicaste interés compuesto; en interés simple los intereses de cada mes se calculan sobre el capital inicial." },
          { texto: r.pesos(C * (1 + (i * n) / 1200)), porque: "Tomaste la tasa como si fuera anual; el enunciado dice que es mensual." },
        ],
        explicacion: `Interés de un mes: ${r.num(i, 1)} % de ${r.pesos(C)} = ${r.pesos((C * i) / 100)}. En ${n} meses: ${r.pesos((C * i) / 100)} × ${n} = ${r.pesos(I)}. Total: ${r.pesos(C)} + ${r.pesos(I)} = ${r.pesos(C + I)}. Fórmula: C × (1 + i·n) = ${r.pesos(C)} × (1 + ${r.num(i / 100, 3)} × ${n}).`,
      });
    },
  },
  {
    id: "rc-020", modulo: "rc", afirmacion: 2, categoria: "algebra", tema: "Interés compuesto", dificultad: 3,
    generar(r) {
      const C = r.paso(2_000_000, 10_000_000, 1_000_000);
      const t = r.uno([5, 8, 10, 12]);
      const n = r.uno([2, 3]);
      const F = Math.round((C * (100 + t) ** n) / 100 ** n);
      const anios = [];
      let v = C;
      for (let k = 1; k <= n; k++) { v = Math.round((v * (100 + t)) / 100); anios.push(v); }
      return r.armar({
        caso: `${r.nombre()} abrió un CDT por ${r.pesos(C)} con una tasa del ${t} % efectivo anual. Los intereses de cada año se suman al capital (interés compuesto) y no hace retiros.`,
        enunciado: `¿Cuánto dinero tendrá al cabo de ${n} años?`,
        correcta: r.pesos(F),
        distractores: [
          { texto: r.pesos(C * (1 + (t * n) / 100)), porque: `Usaste interés simple (${t} % × ${n} años sobre el capital inicial); aquí cada año los intereses se calculan sobre el saldo acumulado.` },
          { texto: r.pesos(F - C), porque: "Ese valor son solo los intereses ganados; falta sumar el capital inicial." },
          { texto: r.pesos(Math.round((C * (100 + t) ** (n - 1)) / 100 ** (n - 1))), porque: `Contaste un año menos: el exponente debe ser ${n}.` },
          { texto: r.pesos(C * (1 + t / 100) * n), porque: `Multiplicaste por ${n} en lugar de elevar a la ${n}: así cuentas el capital ${n} veces.` },
        ],
        explicacion: `Cada año el saldo se multiplica por 1 + ${t}/100 = ${r.num(1 + t / 100, 2)}. ${anios.map((x, k) => `Año ${k + 1}: ${r.pesos(k ? anios[k - 1] : C)} × ${r.num(1 + t / 100, 2)} = ${r.pesos(x)}`).join(". ")}. En fórmula: ${r.pesos(C)} × ${r.num(1 + t / 100, 2)}^${n} = ${r.pesos(F)}.`,
      });
    },
  },
  {
    id: "rc-021", modulo: "rc", afirmacion: 2, categoria: "algebra", tema: "Proporcionalidad inversa", dificultad: 2,
    generar(r) {
      const o = r.uno([4, 5, 6, 8, 10, 12]);
      const d = r.uno([6, 8, 9, 10, 12, 15, 18, 20, 24]);
      const W = o * d;
      const divs = rango(2, 30).filter((x) => W % x === 0 && x !== o && Math.abs(x - o) >= 2);
      const o2 = r.uno(divs.length ? divs : [o * 2]);
      const res = W / o2;
      const obra = r.uno(["pintar las fachadas de un conjunto residencial", "instalar el cableado de un edificio", "pavimentar una calle del barrio", "recoger la cosecha de una finca cafetera"]);
      const dias = (x) => `${r.num(r.redondear(x, 1), 1)} días`;
      const dist = [
        { texto: dias((d * o2) / o), porque: "Usaste proporcionalidad directa; con más trabajadores el trabajo se termina en menos días, no en más (es inversa)." },
        { texto: dias(W), porque: `${W} es el total de «trabajador-días» que exige la obra; falta dividir entre ${o2} trabajadores.` },
        { texto: dias(d), porque: "Supusiste que el tiempo no cambia; con un número distinto de trabajadores, cambia." },
        { texto: dias((o2 * d) / W + d), porque: "Combinaste los datos sin una relación clara; plantea primero cuántos trabajador-días requiere la obra." },
      ];
      if (d - (o2 - o) > 0) dist.unshift({ texto: dias(d - (o2 - o)), porque: `Restaste o sumaste un día por cada trabajador de diferencia; la relación no es aditiva, sino que el producto trabajadores × días se mantiene (${W}).` });
      return r.armar({
        caso: `Un grupo de ${o} trabajadores tarda ${d} días en ${obra}. Todos trabajan al mismo ritmo.`,
        enunciado: `¿Cuántos días tardarían ${o2} trabajadores en hacer el mismo trabajo?`,
        correcta: dias(res),
        distractores: dist,
        explicacion: `La obra requiere ${o} × ${d} = ${W} trabajador-días. Con ${o2} trabajadores: ${W} ÷ ${o2} = ${dias(res)}. A más trabajadores, menos días: es una proporcionalidad inversa (el producto se mantiene).`,
      });
    },
  },
  {
    id: "rc-022", modulo: "rc", afirmacion: 2, categoria: "algebra", tema: "Regla de tres directa en una receta", dificultad: 1,
    generar(r) {
      const ing = r.uno([
        { n: "arroz", u: "g", pp: [60, 70, 75, 80, 90], plato: "un arroz con pollo" },
        { n: "carne de res", u: "g", pp: [120, 150, 180, 200], plato: "una sobrebarriga en salsa" },
        { n: "leche", u: "mL", pp: [50, 60, 75, 80], plato: "un arroz con leche" },
        { n: "papa criolla", u: "g", pp: [80, 90, 100, 120], plato: "un ajiaco" },
      ]);
      const pp = r.uno(ing.pp);
      const p = r.uno([4, 5, 6]);
      const q = r.uno([8, 9, 10, 12, 15, 18].filter((x) => x !== 2 * p));
      const g = pp * p;
      const u = (x) => `${r.num(r.redondear(x, 1), 1)} ${ing.u}`;
      const plato = ing.plato;
      return r.armar({
        caso: `Una receta para preparar ${plato} para ${p} personas usa ${r.num(g)} ${ing.u} de ${ing.n}. ${r.nombre()} va a cocinar para ${q} personas y quiere mantener las mismas proporciones.`,
        enunciado: `¿Qué cantidad de ${ing.n} necesita?`,
        correcta: u(pp * q),
        distractores: [
          { texto: u(g + (q - p)), porque: `Sumaste la diferencia de personas (${q - p}) a la cantidad; la relación es multiplicativa, no aditiva.` },
          { texto: u((g * p) / q), porque: "Invertiste la proporción: con más personas se necesita más ingrediente, no menos." },
          { texto: u(g * q), porque: `Multiplicaste la cantidad para ${p} personas por ${q}; primero debías dividir entre ${p} para saber cuánto le toca a una persona.` },
          { texto: u(2 * g), porque: "Duplicaste la receta, pero el número de personas no se duplicó exactamente." },
        ],
        explicacion: `Por persona: ${r.num(g)} ÷ ${p} = ${pp} ${ing.u}. Para ${q} personas: ${pp} × ${q} = ${u(pp * q)}. También: ${r.num(g)} × ${q}/${p} = ${u(pp * q)}.`,
      });
    },
  },
  {
    id: "rc-023", modulo: "rc", afirmacion: 2, categoria: "estadistica", tema: "Promedio ponderado: nota necesaria", dificultad: 3,
    generar(r) {
      const PESOS = [[30, 30, 40], [25, 35, 40], [20, 30, 50], [35, 35, 30], [30, 20, 50]];
      let caso = null;
      for (let t = 0; t < 500 && !caso; t++) {
        const w = r.uno(PESOS);
        const N1 = r.entero(15, 45), N2 = r.entero(15, 45);
        const resto = 3000 - w[0] * N1 - w[1] * N2;
        if (resto % w[2] !== 0) continue;
        const X = resto / w[2];
        if (X < 10 || X > 48) continue;
        const cand = [90 - N1 - N2, resto / 100, 30, 60 - (N1 + N2) / 2].map((x) => Math.round(x));
        const ok = new Set(cand.filter((x) => x >= 0 && x <= 50 && x !== X)).size;
        if (ok >= 3) caso = { w, N1, N2, X, resto };
      }
      caso ||= { w: [30, 30, 40], N1: 25, N2: 31, X: 33, resto: 1320 };
      const { w, N1, N2, X, resto } = caso;
      const d = [
        { v: 90 - N1 - N2, porque: "Hiciste un promedio simple, como si las tres notas pesaran lo mismo; cada una pesa según su porcentaje." },
        { v: resto / 100, porque: `Eso es lo que le falta a la definitiva (${nota(resto / 1000)}); todavía hay que dividir entre el peso del examen (${w[2]} %).` },
        { v: 30, porque: "Sacar 3,0 en el final solo garantiza aprobar si los cortes también promedian 3,0." },
        { v: 60 - (N1 + N2) / 2, porque: "Promediaste los dos cortes y buscaste que ese promedio y el final den 3,0; los cortes tienen pesos distintos al del final." },
      ].map((o) => ({ ...o, v: Math.round(o.v) })).filter((o) => o.v >= 0 && o.v <= 50 && o.v !== X);
      const nom = r.nombre();
      return r.armar({
        caso: `La tabla muestra cómo se calcula la nota definitiva de una asignatura y las notas que lleva ${nom}. La asignatura se aprueba con una definitiva de 3,0 (escala de 0 a 5).`,
        enunciado: `¿Cuál es la nota mínima que necesita ${nom} en el examen final para aprobar?`,
        correcta: nota(X / 10),
        distractores: d.map((o) => ({ texto: nota(o.v / 10), porque: o.porque })),
        explicacion: `La definitiva es ${nota(N1 / 10)} × ${r.num(w[0] / 100, 2)} + ${nota(N2 / 10)} × ${r.num(w[1] / 100, 2)} + x × ${r.num(w[2] / 100, 2)}. Lo que ya lleva: ${dos((w[0] * N1) / 1000)} + ${dos((w[1] * N2) / 1000)} = ${dos((w[0] * N1 + w[1] * N2) / 1000)}. Le faltan 3,00 − ${dos((w[0] * N1 + w[1] * N2) / 1000)} = ${dos(resto / 1000)}, que deben salir del ${w[2]} % del examen: x = ${dos(resto / 1000)} ÷ ${r.num(w[2] / 100, 2)} = ${nota(X / 10)}. Compruébalo: con ${nota(X / 10)} en el final, la definitiva da exactamente 3,0.`,
        tabla: {
          titulo: "Notas de la asignatura",
          columnas: ["Evaluación", "Porcentaje", "Nota"],
          filas: [["Primer corte", `${w[0]} %`, nota(N1 / 10)], ["Segundo corte", `${w[1]} %`, nota(N2 / 10)], ["Examen final", `${w[2]} %`, "?"]],
        },
      });
    },
  },
  {
    id: "rc-024", modulo: "rc", afirmacion: 2, categoria: "geometria", tema: "Área de un piso y baldosas", dificultad: 2,
    generar(r) {
      const a = r.uno([3, 3.5, 4, 4.5, 5, 5.5, 6]), b = r.uno([2.5, 3, 3.5, 4, 4.5]);
      const c = r.uno([6, 8, 10, 12]);
      const A = a * b, bald = Math.round(4 * A);
      const cajas = Math.ceil(bald / c);
      const k = (x) => `${r.num(x)} cajas`;
      return r.armar({
        caso: `Se va a enchapar el piso de una habitación rectangular de ${r.num(a, 1)} m por ${r.num(b, 1)} m con baldosas cuadradas de 50 cm de lado. Las baldosas se venden en cajas de ${c} unidades y no se venden sueltas.`,
        enunciado: "¿Cuántas cajas hay que comprar como mínimo? (No tengas en cuenta desperdicios.)",
        correcta: k(cajas),
        distractores: [
          { texto: k(Math.floor(bald / c)), porque: `Redondeaste hacia abajo; con ${Math.floor(bald / c)} cajas no alcanzan las ${bald} baldosas, y las cajas no se venden por partes.` },
          { texto: k(Math.ceil((4 * (a + b)) / c)), porque: "Calculaste las baldosas del borde (el perímetro), no las de toda la superficie." },
          { texto: k(Math.ceil((2 * A) / c)), porque: "Dividiste el área entre 0,5 (el lado de la baldosa); hay que dividir entre el área de la baldosa, 0,25 m²." },
          { texto: k(bald), porque: `${bald} es el número de baldosas, no de cajas: falta dividir entre ${c}.` },
          { texto: k(Math.ceil(A / c)), porque: "Tomaste cada metro cuadrado como si fuera una baldosa; en 1 m² caben 4 baldosas de 50 cm." },
        ],
        explicacion: `Área del piso: ${r.num(a, 1)} × ${r.num(b, 1)} = ${r.num(A, 2)} m². Cada baldosa mide 0,5 × 0,5 = 0,25 m², así que se necesitan ${r.num(A, 2)} ÷ 0,25 = ${bald} baldosas. En cajas de ${c}: ${bald} ÷ ${c} = ${r.num(r.redondear(bald / c, 2), 2)}, que se redondea hacia arriba a ${cajas} cajas.`,
      });
    },
  },
  {
    id: "rc-025", modulo: "rc", afirmacion: 2, categoria: "geometria", tema: "Volumen y litros de una piscina", dificultad: 1,
    generar(r) {
      const L = r.uno([6, 8, 10, 12, 15]), W = r.uno([3, 4, 5, 6]), h = r.uno([1.2, 1.5, 1.8, 2]);
      const V = r.redondear(L * W * h, 2);
      const lt = (x) => `${r.num(r.redondear(x, 1), 1)} litros`;
      return r.armar({
        caso: `Un centro recreativo de ${r.ciudad()} tiene una piscina en forma de caja rectangular de ${L} m de largo, ${W} m de ancho y ${r.num(h, 1)} m de profundidad.`,
        enunciado: "¿Cuántos litros de agua se necesitan para llenarla por completo? (1 m³ = 1.000 litros)",
        correcta: lt(V * 1000),
        distractores: [
          { texto: lt(V), porque: `${r.num(V, 2)} es el volumen en metros cúbicos; falta multiplicar por 1.000 para pasarlo a litros.` },
          { texto: lt(V * 100), porque: "Multiplicaste por 100; cada metro cúbico tiene 1.000 litros." },
          { texto: lt(L * W * 1000), porque: "Olvidaste la profundidad: el largo por el ancho es el área del fondo, no el volumen." },
          { texto: lt(V * 1000000), porque: "Convertiste a centímetros cúbicos (1 m³ = 1.000.000 cm³), no a litros." },
        ],
        explicacion: `Volumen = largo × ancho × profundidad = ${L} × ${W} × ${r.num(h, 1)} = ${r.num(V, 2)} m³. En litros: ${r.num(V, 2)} × 1.000 = ${lt(V * 1000)}.`,
      });
    },
  },
  {
    id: "rc-026", modulo: "rc", afirmacion: 2, categoria: "geometria", tema: "Volumen de un tanque cilíndrico", dificultad: 3,
    generar(r) {
      const rad = r.uno([0.5, 0.6, 0.8, 1, 1.2]), h = r.uno([1, 1.5, 2, 2.5]);
      const D = 2 * rad;
      const V = 3.14 * rad * rad * h;
      const lt = (x) => `${r.num(r.redondear(x, 1), 1)} litros`;
      return r.armar({
        caso: `Una finca de ${r.ciudad()} guarda agua lluvia en un tanque cilíndrico de ${r.num(D, 1)} m de diámetro y ${r.num(h, 1)} m de altura.`,
        enunciado: "¿Cuántos litros de agua caben, aproximadamente, en el tanque? (Usa π ≈ 3,14 y 1 m³ = 1.000 litros.)",
        correcta: lt(V * 1000),
        distractores: [
          { texto: lt(3.14 * D * D * h * 1000), porque: `Usaste el diámetro (${r.num(D, 1)} m) como si fuera el radio; el radio es la mitad: ${r.num(rad, 1)} m.` },
          { texto: lt(2 * 3.14 * rad * h * 1000), porque: "Calculaste el área de la pared del tanque (2πrh), que es una superficie, no un volumen." },
          { texto: lt(V), porque: `${r.num(r.redondear(V, 3), 3)} es el volumen en m³; falta multiplicar por 1.000 para obtener litros.` },
          { texto: lt(3.14 * rad * h * 1000), porque: "Olvidaste elevar el radio al cuadrado: el área de la base es π·r²." },
        ],
        explicacion: `Radio = ${r.num(D, 1)} ÷ 2 = ${r.num(rad, 1)} m. Área de la base: 3,14 × ${r.num(rad, 1)}² = ${r.num(r.redondear(3.14 * rad * rad, 4), 4)} m². Volumen: ${r.num(r.redondear(3.14 * rad * rad, 4), 4)} × ${r.num(h, 1)} = ${r.num(r.redondear(V, 4), 4)} m³, es decir, unos ${lt(V * 1000)}.`,
      });
    },
  },
  {
    id: "rc-027", modulo: "rc", afirmacion: 2, categoria: "algebra", tema: "Costo de combustible de un viaje", dificultad: 1,
    generar(r) {
      const K = r.uno([35, 40, 45, 50]);
      const m = r.entero(2, 6);
      const D = K * m;
      const P = r.paso(14500, 17500, 100);
      const destino = r.ciudad();
      return r.armar({
        caso: `El carro de ${r.nombre()} rinde ${K} km por galón de gasolina. Va a viajar a ${destino}, que queda a ${D} km de su casa, y regresará por la misma vía. El galón cuesta ${r.pesos(P)}.`,
        enunciado: "¿Cuánto gastará en gasolina en el viaje de ida y regreso?",
        correcta: r.pesos(2 * m * P),
        distractores: [
          { texto: r.pesos(m * P), porque: "Calculaste solo la ida; el viaje incluye el regreso." },
          { texto: r.pesos(Math.round(2 * m * 3.785 * P)), porque: "Convertiste galones a litros sin necesidad: el precio ya está dado por galón." },
          { texto: r.pesos(Math.round(((2 * K) / D) * P)), porque: "Dividiste el rendimiento entre la distancia; los galones se obtienen dividiendo la distancia entre el rendimiento." },
          { texto: r.pesos(2 * D * P / 10), porque: "Multiplicaste kilómetros por precio sin pasar por los galones; primero divide la distancia entre el rendimiento." },
        ],
        explicacion: `Distancia total: 2 × ${D} = ${2 * D} km. Galones: ${2 * D} ÷ ${K} = ${2 * m}. Costo: ${2 * m} × ${r.pesos(P)} = ${r.pesos(2 * m * P)}.`,
      });
    },
  },
  {
    id: "rc-028", modulo: "rc", afirmacion: 2, categoria: "algebra", tema: "Planes de tarifa: punto de equilibrio", dificultad: 3,
    generar(r) {
      const cB = r.paso(50, 150, 10), diff = r.paso(20, 80, 10), cA = cB + diff;
      const mE = r.paso(60, 240, 20);
      const FA = r.paso(15000, 35000, 1000), FB = FA + mE * diff;
      const min = (x) => `${r.num(r.redondear(x, 1), 1)} minutos`;
      return r.armar({
        caso: `Un operador de telefonía ofrece los dos planes de la tabla. En ambos se paga un cargo fijo mensual más un valor por cada minuto de llamadas.`,
        enunciado: "¿Con cuántos minutos de llamadas al mes los dos planes cuestan exactamente lo mismo?",
        correcta: min(mE),
        distractores: [
          { texto: min((FB - FA) / cA), porque: `Dividiste la diferencia de cargos fijos solo entre el valor del minuto del plan Básico; hay que dividir entre la diferencia de los valores por minuto (${cA} − ${cB}).` },
          { texto: min((FB - FA) / cB), porque: "Dividiste entre el valor del minuto del plan Plus; hay que dividir entre la diferencia de los valores por minuto." },
          { texto: min((FB + FA) / diff), porque: "Sumaste los cargos fijos; al igualar las ecuaciones, los cargos fijos se restan." },
          { texto: min((FB - FA) / (cA + cB)), porque: "Sumaste los valores por minuto; al pasar los términos con m a un lado, se restan." },
        ],
        explicacion: `Costo del Básico: ${r.num(FA)} + ${cA}m. Costo del Plus: ${r.num(FB)} + ${cB}m. Igualando: ${r.num(FA)} + ${cA}m = ${r.num(FB)} + ${cB}m → ${cA - cB}m = ${r.num(FB - FA)} → m = ${r.num(FB - FA)} ÷ ${diff} = ${mE}. Con ${mE} minutos ambos cuestan ${r.pesos(FA + cA * mE)}; con más minutos conviene el Plus.`,
        tabla: { titulo: "Planes de telefonía", columnas: ["Plan", "Cargo fijo mensual", "Valor por minuto"], filas: [["Básico", r.pesos(FA), r.pesos(cA)], ["Plus", r.pesos(FB), r.pesos(cB)]], nota: "Tarifas ficticias." },
      });
    },
  },
  {
    id: "rc-029", modulo: "rc", afirmacion: 2, categoria: "estadistica", tema: "Probabilidad simple", dificultad: 1,
    generar(r) {
      const ctx = r.uno([
        { cosa: "un frasco hay dulces", u: "dulces", art: "los", col: ["de fresa", "de limón", "de mora"], verbo: "saca un dulce", uno: "un dulce de fresa", no: "el dulce NO sea de fresa" },
        { cosa: "una bolsa hay balotas", u: "balotas", art: "las", col: ["rojas", "verdes", "amarillas"], verbo: "saca una balota", uno: "una balota roja", no: "la balota NO sea roja" },
        { cosa: "una urna hay boletas de una rifa", u: "boletas", art: "las", col: ["azules", "blancas", "naranjas"], verbo: "saca una boleta", uno: "una boleta azul", no: "la boleta NO sea azul" },
      ]);
      const [a, b, c] = r.varios(rango(2, 12), 3);
      const T = a + b + c;
      const [x, y, z] = ctx.col.map((t) => `${ctx.art} ${ctx.u} ${t}`);
      return r.armar({
        caso: `En ${ctx.cosa}: ${a} ${ctx.col[0]}, ${b} ${ctx.col[1]} y ${c} ${ctx.col[2]}. ${r.nombre()} ${ctx.verbo} al azar, sin mirar.`,
        enunciado: `¿Cuál es la probabilidad de que ${ctx.no}?`,
        correcta: fraccion(b + c, T),
        distractores: [
          { texto: fraccion(a, T), porque: `Esa es la probabilidad de sacar ${ctx.uno}; te preguntan por el caso contrario.` },
          { texto: `${b + c}/${a}`, porque: "Dividiste los casos favorables entre los no favorables; una probabilidad se divide entre el total de casos." },
          { texto: fraccion(b, T), porque: `Contaste solo ${y}; el caso pedido incluye también ${z}.` },
          { texto: fraccion(c, T), porque: `Contaste solo ${z}; el caso pedido incluye también ${y}.` },
          { texto: "2/3", porque: "Contaste tipos (2 de 3), no objetos: cada tipo tiene una cantidad distinta de unidades." },
        ],
        explicacion: `Hay ${a} + ${b} + ${c} = ${T} ${ctx.u} en total. Los casos favorables son ${y} y ${z}: ${b} + ${c} = ${b + c}. La probabilidad es ${b + c}/${T}${fraccion(b + c, T) !== `${b + c}/${T}` ? ` = ${fraccion(b + c, T)}` : ""}. Otra forma: 1 − ${a}/${T}.`,
      });
    },
  },
  {
    id: "rc-030", modulo: "rc", afirmacion: 2, categoria: "estadistica", tema: "Conteo: principio multiplicativo", dificultad: 1,
    generar(r) {
      const s = r.entero(2, 4), p = r.entero(3, 6), b = r.entero(2, 5);
      const n = (x) => `${r.num(x)} almuerzos`;
      return r.armar({
        caso: `Un restaurante de ${r.ciudad()} ofrece un almuerzo ejecutivo en el que cada cliente elige una sopa, un plato principal y una bebida. Hay ${s} sopas, ${p} platos principales y ${b} bebidas para escoger.`,
        enunciado: "¿Cuántos almuerzos diferentes se pueden armar?",
        correcta: n(s * p * b),
        distractores: [
          { texto: n(s + p + b), porque: "Sumaste las opciones; como se elige una de cada grupo, cada elección se combina con todas las demás y hay que multiplicar." },
          { texto: n(s * p), porque: "Olvidaste las bebidas: cada combinación de sopa y plato se puede acompañar con cualquiera de las bebidas." },
          { texto: n(s * p + b), porque: "Multiplicaste sopas por platos pero sumaste las bebidas; las bebidas también multiplican." },
          { texto: n((s + p) * b), porque: "Sumaste sopas y platos; un almuerzo lleva una sopa Y un plato, así que se multiplican." },
        ],
        explicacion: `Por cada una de las ${s} sopas hay ${p} platos posibles: ${s} × ${p} = ${s * p} combinaciones. Cada una se puede acompañar con ${b} bebidas: ${s * p} × ${b} = ${s * p * b} almuerzos distintos (principio multiplicativo).`,
      });
    },
  },
  {
    id: "rc-031", modulo: "rc", afirmacion: 2, categoria: "estadistica", tema: "Probabilidad condicional en una tabla", dificultad: 3,
    generar(r) {
      const filas = ["Estratos 1 y 2", "Estratos 3 y 4", "Estratos 5 y 6"];
      const si = filas.map(() => r.entero(8, 60)), no = filas.map(() => r.entero(8, 60));
      const S = suma(si), G = S + suma(no);
      const k = r.entero(0, 2);
      const fil = si[k] + no[k];
      return r.armar({
        caso: `En una encuesta de movilidad en ${r.ciudad()} se preguntó a varias personas si usan la bicicleta como medio de transporte. La tabla resume las respuestas según el estrato.`,
        enunciado: `Se elige al azar a una de las personas que SÍ usan bicicleta. ¿Cuál es la probabilidad de que sea de ${filas[k].toLowerCase()}?`,
        correcta: fraccion(si[k], S),
        distractores: [
          { texto: fraccion(si[k], G), porque: `Dividiste entre todos los encuestados (${G}); como ya se sabe que la persona usa bicicleta, el total posible son los ${S} que respondieron «Sí».` },
          { texto: fraccion(si[k], fil), porque: `Esa es la probabilidad de que alguien de ${filas[k].toLowerCase()} use bicicleta; la condición dada es usar bicicleta, no el estrato.` },
          { texto: fraccion(S, G), porque: "Esa es la probabilidad de que una persona cualquiera use bicicleta." },
          { texto: fraccion(fil, G), porque: `Esa es la probabilidad de que una persona cualquiera sea de ${filas[k].toLowerCase()}, sin usar la condición.` },
          { texto: fraccion(no[k], suma(no)), porque: "Usaste la columna «No»; la persona elegida sí usa bicicleta." },
          { texto: fraccion(si[k], S - si[k]), porque: "Dividiste entre los ciclistas de los otros estratos; el total posible son todos los que usan bicicleta." },
        ],
        explicacion: `La condición («SÍ usa bicicleta») reduce los casos posibles a la columna «Sí»: ${si.join(" + ")} = ${S} personas. De ellas, ${si[k]} son de ${filas[k].toLowerCase()}. La probabilidad es ${si[k]}/${S}${fraccion(si[k], S) !== `${si[k]}/${S}` ? ` = ${fraccion(si[k], S)}` : ""}.`,
        tabla: { titulo: "¿Usa la bicicleta como medio de transporte?", columnas: ["Estrato", "Sí", "No", "Total"], filas: [...filas.map((f, i) => [f, String(si[i]), String(no[i]), String(si[i] + no[i])]), ["Total", String(S), String(suma(no)), String(G)]], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-032", modulo: "rc", afirmacion: 2, categoria: "algebra", tema: "Recibo de servicios por rangos", dificultad: 2,
    generar(r) {
      const fijo = r.paso(9000, 16000, 100);
      const pb = r.paso(2500, 3500, 50), pa = pb + r.paso(800, 1800, 50);
      const q = r.entero(14, 26);
      const tot = fijo + 11 * pb + (q - 11) * pa;
      return r.armar({
        caso: `La tabla muestra las tarifas de acueducto de un municipio. Los primeros 11 m³ del mes se cobran a la tarifa de consumo básico y cada metro cúbico por encima de 11 se cobra a la tarifa de consumo adicional. Una vivienda consumió ${q} m³ en el último mes.`,
        enunciado: "¿Cuánto debe pagar esa vivienda por el servicio de acueducto?",
        correcta: r.pesos(tot),
        distractores: [
          { texto: r.pesos(fijo + q * pb), porque: `Cobraste todo el consumo a la tarifa básica; los ${q - 11} m³ por encima de 11 tienen otra tarifa.` },
          { texto: r.pesos(fijo + q * pa), porque: "Cobraste todo el consumo a la tarifa adicional; los primeros 11 m³ van a la tarifa básica." },
          { texto: r.pesos(11 * pb + (q - 11) * pa), porque: "Olvidaste el cargo fijo, que se paga siempre, aunque no se consuma agua." },
          { texto: r.pesos(fijo + 11 * pb + q * pa), porque: `Cobraste los ${q} m³ a la tarifa adicional además de los 11 básicos: contaste 11 m³ dos veces.` },
        ],
        explicacion: `Cargo fijo: ${r.pesos(fijo)}. Consumo básico: 11 × ${r.pesos(pb)} = ${r.pesos(11 * pb)}. Consumo adicional: (${q} − 11) × ${r.pesos(pa)} = ${q - 11} × ${r.pesos(pa)} = ${r.pesos((q - 11) * pa)}. Total: ${r.pesos(tot)}.`,
        tabla: { titulo: "Tarifas de acueducto (uso residencial)", columnas: ["Concepto", "Valor"], filas: [["Cargo fijo mensual", r.pesos(fijo)], ["Consumo básico (hasta 11 m³), por m³", r.pesos(pb)], ["Consumo adicional (más de 11 m³), por m³", r.pesos(pa)]], nota: "Tarifas ficticias." },
      });
    },
  },
  // ═══════════════════ AFIRMACIÓN 3 · ARGUMENTACIÓN ═══════════════════
  {
    id: "rc-033", modulo: "rc", afirmacion: 3, categoria: "estadistica", tema: "Validar un razonamiento sobre el promedio", dificultad: 2,
    generar(r) {
      const v = r.varios(rango(80, 200, 10), 5);
      const S = suma(v), p5 = S / 5;
      let M, x;
      for (let t = 0; t < 50; t++) {
        M = r.entero(Math.ceil((S + 60) / 6), Math.floor((S + 240) / 6));
        x = 6 * M - S;
        if (x !== M) break;
      }
      if (x === M) { M += 1; x = 6 * M - S; }
      const { prod, cu } = r.uno([{ prod: "empanadas", cu: "cuántas" }, { prod: "arepas", cu: "cuántas" }, { prod: "almuerzos", cu: "cuántos" }, { prod: "tintos", cu: "cuántos" }]);
      const d = [
        { texto: `Es correcta: si el sábado se vende el promedio deseado, el promedio de los seis días será ${M}.`, porque: `Eso solo ocurre si de lunes a viernes ya se promedian ${M}; aquí se promedian ${r.num(p5, 1)}.` },
        { texto: `Es incorrecta: el sábado debe vender ${r.num(p5, 1)} ${prod}, lo mismo que el promedio de lunes a viernes.`, porque: `Así el promedio seguiría en ${r.num(p5, 1)}, no llegaría a ${M}.` },
        { texto: `Es incorrecta: el sábado debe vender ${2 * M - p5} ${prod}, para compensar la diferencia con el promedio de lunes a viernes.`, porque: `Compensar una sola vez la diferencia no basta: la diferencia de cada uno de los cinco días se acumula (5 × ${r.num(Math.abs(M - p5), 1)}).` },
      ];
      if (5 * M - S > 0) d.push({ texto: `Es incorrecta: el sábado debe vender ${5 * M - S} ${prod}, porque 5 × ${M} − ${S} = ${5 * M - S}.`, porque: "Multiplicaste por cinco días; el promedio que se busca es de seis días." });
      d.push({ texto: `Es correcta: el promedio de seis días es la suma de los promedios dividida entre dos.`, porque: "No se pueden promediar promedios de grupos de distinto tamaño (cinco días y un día) como si pesaran igual." });
      return r.armar({
        caso: `La gráfica muestra ${cu} ${prod} vendió un puesto de comida de ${r.ciudad()} de lunes a viernes. El dueño quiere que el promedio diario de lunes a sábado sea de ${M} ${prod}. Un empleado afirma: «Para lograrlo, el sábado basta con vender ${M}».`,
        enunciado: "¿Qué afirmación sobre lo que dice el empleado es correcta?",
        correcta: `Es incorrecta: el sábado debe vender ${x} ${prod}, porque 6 × ${M} − ${S} = ${x}.`,
        distractores: d,
        explicacion: `Para promediar ${M} en seis días, el total debe ser 6 × ${M} = ${6 * M}. De lunes a viernes se vendieron ${v.join(" + ")} = ${S}. El sábado faltan ${6 * M} − ${S} = ${x}. El empleado se equivoca porque los cinco primeros días promedian ${r.num(p5, 1)}, no ${M}.`,
        grafico: { tipo: "barras", titulo: `Venta diaria de ${prod}`, ejeX: "Día", ejeY: "Unidades vendidas", etiquetas: DIAS6.slice(0, 5), series: [{ nombre: "Unidades", valores: v }], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-034", modulo: "rc", afirmacion: 3, categoria: "geometria", tema: "Teorema de Pitágoras: validar un cálculo", dificultad: 2,
    generar(r) {
      const [a, b, L] = r.uno([[0.9, 1.2, 1.5], [1.2, 1.6, 2], [1.5, 2, 2.5], [1.8, 2.4, 3], [1, 2.4, 2.6], [2.1, 2.8, 3.5], [0.7, 2.4, 2.5]]);
      const m = (x) => `${r.num(r.redondear(x, 2), 2)} m`;
      return r.armar({
        caso: `Un maestro de obra apoya una escalera de ${r.num(L, 1)} m contra una pared vertical, con la base a ${r.num(a, 1)} m de la pared. Su ayudante calcula la altura a la que llega la escalera así: «${r.num(L, 1)} − ${r.num(a, 1)} = ${r.num(r.redondear(L - a, 2), 2)} m».`,
        enunciado: "¿Qué afirmación sobre el cálculo del ayudante es correcta?",
        correcta: `Es incorrecto: por el teorema de Pitágoras, la altura es √(${r.num(L, 1)}² − ${r.num(a, 1)}²) = ${m(b)}.`,
        distractores: [
          { texto: "Es correcto: la parte de la escalera que no queda sobre el piso es la que sube por la pared.", porque: "La escalera es la hipotenusa: no se «reparte» entre piso y pared; las medidas se relacionan por el teorema de Pitágoras." },
          { texto: `Es incorrecto: la altura se halla sumando los cuadrados: √(${r.num(L, 1)}² + ${r.num(a, 1)}²) ≈ ${m(Math.sqrt(L * L + a * a))}.`, porque: "Sumaste los cuadrados: así se obtiene la hipotenusa a partir de los catetos, pero aquí la hipotenusa ya es la escalera." },
          { texto: `Es incorrecto: por el teorema de Pitágoras, la altura es ${r.num(L, 1)}² − ${r.num(a, 1)}² = ${m(L * L - a * a)}.`, porque: "Olvidaste sacar la raíz cuadrada; L² − a² da el cuadrado de la altura." },
          { texto: `Es incorrecto: la altura es la suma de la escalera y la distancia al piso, ${r.num(L, 1)} + ${r.num(a, 1)} = ${m(L + a)}.`, porque: "La altura no puede ser mayor que la escalera, que es el lado más largo del triángulo." },
        ],
        explicacion: `La escalera (${r.num(L, 1)} m) es la hipotenusa, y la distancia al pie de la pared (${r.num(a, 1)} m) y la altura h son los catetos: h² = ${r.num(L, 1)}² − ${r.num(a, 1)}² = ${r.num(r.redondear(L * L, 2), 2)} − ${r.num(r.redondear(a * a, 2), 2)} = ${r.num(r.redondear(b * b, 2), 2)}, así que h = ${m(b)}. Restar longitudes solo funciona si los segmentos están sobre la misma recta.`,
      });
    },
  },
  {
    id: "rc-035", modulo: "rc", afirmacion: 3, categoria: "algebra", tema: "Reparto proporcional: validar un reclamo", dificultad: 2,
    generar(r) {
      const soc = r.varios(PERSONAS, 3);
      const k = r.varios([1, 2, 3, 4, 5, 6], 3);
      const K = suma(k);
      const base = r.uno([1_000_000, 2_000_000]);
      const ap = k.map((x) => x * base);
      const unidad = r.uno([300_000, 600_000, 900_000]);
      const G = K * unidad;
      const iX = argmax(k);
      const otro = (iX + 1) % 3;
      const share = k[iX] * unidad;
      return r.armar({
        caso: `${soc.join(", ").replace(/, ([^,]*)$/, " y $1")} montaron una tienda en ${r.ciudad()} con los aportes de la tabla. En el primer año la ganancia fue de ${r.pesos(G)} y decidieron repartirla en partes iguales. ${soc[iX]} reclama que el reparto debe ser proporcional a lo que aportó cada uno.`,
        enunciado: `Si se acepta el reclamo, ¿qué afirmación sobre lo que le corresponde a ${soc[iX]} es correcta?`,
        correcta: `Le corresponden ${r.pesos(share)}, porque aportó ${k[iX]} de cada ${K} partes del capital.`,
        distractores: [
          { texto: `Le corresponden ${r.pesos(G / 3)}, porque los tres socios tienen el mismo derecho.`, porque: "Ese es el reparto en partes iguales, justo el que se está cuestionando." },
          { texto: `Le corresponden ${r.pesos((G * k[iX]) / (K - k[iX]))}, porque su aporte se compara con el de los otros dos.`, porque: `Dividiste su aporte entre el de los otros dos socios (${K - k[iX]} partes); la proporción se toma sobre el total (${K} partes).` },
          { texto: `Le corresponden ${r.pesos(k[otro] * unidad)}, porque aportó ${k[otro]} de cada ${K} partes del capital.`, porque: `Eso es lo que le corresponde a ${soc[otro]}, no a ${soc[iX]}.` },
          { texto: `Le corresponden ${r.pesos(ap[iX])}, porque se le debe devolver lo que aportó.`, porque: "Devolver el aporte no es repartir la ganancia; la ganancia se divide en proporción a los aportes." },
        ],
        explicacion: `El capital total es ${ap.map((x) => r.pesos(x)).join(" + ")} = ${r.pesos(K * base)}, es decir, ${K} partes de ${r.pesos(base)}. ${soc[iX]} puso ${k[iX]} de esas ${K} partes. Cada parte de la ganancia vale ${r.pesos(G)} ÷ ${K} = ${r.pesos(unidad)}, así que le corresponden ${k[iX]} × ${r.pesos(unidad)} = ${r.pesos(share)}.`,
        tabla: { titulo: "Aportes de los socios", columnas: ["Socio", "Aporte"], filas: soc.map((s, i) => [s, r.pesos(ap[i])]), nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-036", modulo: "rc", afirmacion: 3, categoria: "estadistica", tema: "Conteo: importa el orden", dificultad: 3,
    generar(r) {
      const n = r.entero(6, 15);
      const ctx = r.uno(["la junta de acción comunal de un barrio", "el consejo estudiantil de un colegio", "un club de lectura", "una cooperativa de recicladores"]);
      const [c1, c2] = r.uno([["presidente", "tesorero"], ["presidente", "secretario"], ["coordinador", "fiscal"]]);
      return r.armar({
        caso: `En ${ctx} hay ${n} miembros y se van a elegir un ${c1} y un ${c2}; una misma persona no puede ocupar los dos cargos. Un miembro calcula: «Son ${n} × ${n - 1} ÷ 2 = ${(n * (n - 1)) / 2} maneras posibles».`,
        enunciado: "¿Qué afirmación sobre este cálculo es correcta?",
        correcta: `Es incorrecto: como los cargos son distintos, importa el orden y hay ${n} × ${n - 1} = ${n * (n - 1)} maneras.`,
        distractores: [
          { texto: `Es correcto: hay ${(n * (n - 1)) / 2} maneras, porque cada pareja de personas se cuenta una sola vez.`, porque: `Dividir entre 2 sirve cuando los dos elegidos tienen el mismo papel; aquí, que una persona sea ${c1} y otra ${c2} es distinto de que sea al revés.` },
          { texto: `Es incorrecto: hay ${n}² = ${n * n} maneras, porque cada cargo se puede llenar con cualquiera de los ${n}.`, porque: `Así contarías que una misma persona ocupe los dos cargos; para el segundo cargo quedan ${n - 1} opciones.` },
          { texto: `Es incorrecto: hay ${n} + ${n - 1} = ${2 * n - 1} maneras, una por cada opción de cada cargo.`, porque: "Las elecciones de los dos cargos se combinan entre sí: se multiplican, no se suman." },
          { texto: `Es incorrecto: hay 2 × ${n} = ${2 * n} maneras, porque hay dos cargos y ${n} personas.`, porque: "Multiplicar por el número de cargos no cuenta las combinaciones; para cada elección del primer cargo hay varias del segundo." },
        ],
        explicacion: `Para ${c1} hay ${n} opciones; elegido este, para ${c2} quedan ${n - 1}. Por el principio multiplicativo hay ${n} × ${n - 1} = ${n * (n - 1)} maneras. Dividir entre 2 solo se justifica si los dos puestos fueran iguales (por ejemplo, elegir dos delegados sin cargo): ahí sí serían ${(n * (n - 1)) / 2}.`,
      });
    },
  },
  {
    id: "rc-037", modulo: "rc", afirmacion: 3, categoria: "estadistica", tema: "Afirmación verdadera según una tabla", dificultad: 2,
    generar(r) {
      const suc = ["Norte", "Centro", "Sur"];
      const Tq = ["primer", "segundo", "tercer", "cuarto"];
      const iCrece = r.entero(0, 2);
      const datos = suc.map((_, i) => {
        if (i === iCrece) { const v = [r.entero(20, 40)]; for (let t = 0; t < 3; t++) v.push(v.at(-1) + r.entero(2, 9)); return v; }
        return [0, 1, 2, 3].map(() => r.entero(20, 70));
      });
      const tot = datos.map(suma);
      const totT = [0, 1, 2, 3].map((t) => suma(datos.map((d) => d[t])));
      const crece = (v) => v.every((x, i) => i === 0 || x > v[i - 1]);
      const st = [];
      suc.forEach((s, i) => {
        const otros = tot.map((x, j) => `${suc[j]} ${x}`).join(", ");
        st.push({ texto: `La sucursal ${s} tuvo las mayores ventas del año.`, v: tot.every((x, j) => j === i || x < tot[i]), por: `Los totales del año son: ${otros}.` });
        const t0 = datos[i].findIndex((x, t) => t > 0 && x <= datos[i][t - 1]);
        st.push({ texto: `Las ventas de la sucursal ${s} aumentaron en cada trimestre.`, v: crece(datos[i]), por: crece(datos[i]) ? `Sus ventas fueron ${datos[i].join(", ")}: cada trimestre supera al anterior.` : `Del ${Tq[t0 - 1]} al ${Tq[t0]} trimestre pasaron de ${datos[i][t0 - 1]} a ${datos[i][t0]} millones.` });
      });
      [0, 1, 2, 3].forEach((t) => {
        st.push({ texto: `En el ${Tq[t]} trimestre se vendió más que en cualquier otro trimestre del año.`, v: totT.every((x, u) => u === t || x < totT[t]), por: `Los totales por trimestre (sumando las tres sucursales) son ${totT.join(", ")}.` });
        const i = r.entero(0, 2);
        st.push({ texto: `En el ${Tq[t]} trimestre, la sucursal ${suc[i]} vendió más que cada una de las otras dos.`, v: datos.every((d, j) => j === i || d[t] < datos[i][t]), por: `En ese trimestre las ventas fueron: ${suc.map((s, j) => `${s} ${datos[j][t]}`).join(", ")}.` });
      });
      const unicos = [...new Map(st.map((x) => [x.texto, x])).values()];
      const ver = unicos.filter((x) => x.v), fal = r.barajar(unicos.filter((x) => !x.v));
      const ok = r.uno(ver);
      return r.armar({
        caso: `La tabla muestra las ventas, en millones de pesos, de las tres sucursales de una cadena de droguerías de ${r.ciudad()} en cada trimestre de 2026.`,
        enunciado: "¿Cuál de las siguientes afirmaciones es verdadera según la tabla?",
        correcta: ok.texto,
        distractores: fal.map((x) => ({ texto: x.texto, porque: `Es falsa. ${x.por}` })),
        explicacion: `«${ok.texto}» ${ok.por} Por eso la afirmación es verdadera. Para validar afirmaciones con una tabla, calcula exactamente lo que cada una dice (totales, comparaciones) en lugar de guiarte por un solo dato que llame la atención.`,
        tabla: { titulo: "Ventas por trimestre (millones de pesos)", columnas: ["Sucursal", "Trimestre 1", "Trimestre 2", "Trimestre 3", "Trimestre 4"], filas: suc.map((s, i) => [s, ...datos[i].map(String)]), nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-038", modulo: "rc", afirmacion: 3, categoria: "estadistica", tema: "Promedio frente a mediana", dificultad: 2,
    generar(r) {
      const sal = r.varios(rango(1_500_000, 2_600_000, 100_000), 6);
      const S6 = suma(sal);
      let G = r.paso(9_000_000, 15_000_000, 100_000);
      G += (700_000 - ((S6 + G) % 700_000)) % 700_000;
      const todos = [...sal, G];
      const media = (S6 + G) / 7;
      const ord = [...todos].sort((a, b) => a - b);
      const med = ord[3];
      const cargos = ["Gerente", "Vendedor(a) 1", "Vendedor(a) 2", "Bodeguero(a)", "Cajero(a)", "Domiciliario(a)", "Auxiliar contable"];
      return r.armar({
        caso: `La tabla muestra los salarios mensuales de los siete empleados de una distribuidora de ${r.ciudad()}. En un aviso de empleo, el dueño escribe: «En nuestra empresa el salario promedio es de ${r.pesos(media)}».`,
        enunciado: "¿Qué afirmación sobre el uso de ese dato en el aviso es correcta?",
        correcta: `Es engañoso: solo una persona gana más de ${r.pesos(media)}; la mediana, ${r.pesos(med)}, describe mejor el salario típico.`,
        distractores: [
          { texto: "Es adecuado: el promedio tiene en cuenta todos los salarios, así que siempre es la mejor medida del salario típico.", porque: "El promedio es muy sensible a los valores extremos: el salario del gerente lo jala hacia arriba." },
          { texto: `Es engañoso: el promedio está mal calculado; el valor correcto es ${r.pesos(S6 / 6)}, sin contar al gerente.`, porque: `El promedio de los siete sí es ${r.pesos(media)}; el problema no es el cálculo sino que no representa lo típico. Además, quitar un dato sin explicarlo tampoco es correcto.` },
          { texto: "Es adecuado: como el promedio está entre el salario más bajo y el más alto, representa a la mayoría.", porque: "Estar entre el mínimo y el máximo no lo hace representativo: seis de los siete empleados ganan menos que el promedio." },
          { texto: `Es engañoso: la mediana es ${r.pesos((ord[0] + ord[6]) / 2)}, mucho menor que el promedio.`, porque: "Ese valor es el punto medio entre el salario mínimo y el máximo, no la mediana; la mediana es el dato central cuando se ordenan los siete." },
        ],
        explicacion: `El promedio es (${r.pesos(S6)} + ${r.pesos(G)}) ÷ 7 = ${r.pesos(media)}, pero seis de los siete salarios son menores. Al ordenar los datos, el cuarto (el central) es ${r.pesos(med)}: esa es la mediana, que no se deja arrastrar por el salario del gerente. Con un dato atípico, la mediana describe mejor lo típico.`,
        tabla: { titulo: "Salarios mensuales", columnas: ["Cargo", "Salario mensual"], filas: [[cargos[0], r.pesos(G)], ...sal.map((x, i) => [cargos[i + 1], r.pesos(x)])], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-039", modulo: "rc", afirmacion: 3, categoria: "algebra", tema: "Subir y bajar el mismo porcentaje", dificultad: 2,
    generar(r) {
      const p = r.uno([10, 20, 25, 30, 40, 50]);
      const P = r.paso(80000, 480000, 40000);
      const sube = (P * (100 + p)) / 100, fin = (sube * (100 - p)) / 100;
      const q = (p * p) / 100;
      const art = r.uno(["un par de zapatos", "una silla de escritorio", "un horno microondas", "una tula de viaje"]);
      return r.armar({
        caso: `Una tienda subió un ${p} % el precio de ${art}, que costaba ${r.pesos(P)}. Un mes después lo rebajó un ${p} %. Un cliente afirma: «Quedó otra vez en ${r.pesos(P)}».`,
        enunciado: "¿Qué afirmación sobre lo que dice el cliente es correcta?",
        correcta: `Es falsa: quedó en ${r.pesos(fin)}, un ${r.pct(q, 2)} menos que el precio inicial.`,
        distractores: [
          { texto: "Es verdadera: subir y bajar el mismo porcentaje siempre se compensa.", porque: `La rebaja del ${p} % se calcula sobre ${r.pesos(sube)}, que es mayor que el precio inicial; por eso se rebaja más de lo que se subió.` },
          { texto: `Es falsa: quedó en ${r.pesos(P * (1 + q / 100))}, un ${r.pct(q, 2)} más que el precio inicial.`, porque: `El cambio fue una disminución: multiplicar por ${r.num(1 + p / 100, 2)} y luego por ${r.num(1 - p / 100, 2)} da ${r.num(1 - q / 100, 4)}, que es menor que 1.` },
          { texto: `Es falsa: quedó en ${r.pesos((P * (100 - p)) / 100)}, un ${p} % menos que el precio inicial.`, porque: "Aplicaste solo la rebaja sobre el precio inicial e ignoraste el aumento." },
          { texto: `Es falsa: quedó en ${r.pesos(P - (P * p) / 100 / 2)}, la mitad del ${p} % por debajo.`, porque: "No hay una regla de «la mitad»; calcula los dos cambios uno después del otro." },
        ],
        explicacion: `Después del aumento: ${r.pesos(P)} × ${r.num(1 + p / 100, 2)} = ${r.pesos(sube)}. Después de la rebaja: ${r.pesos(sube)} × ${r.num(1 - p / 100, 2)} = ${r.pesos(fin)}. En general, (1 + p)(1 − p) = 1 − p², así que el precio final es ${r.pct(q, 2)} menor. Un porcentaje siempre depende de la base sobre la que se calcula.`,
      });
    },
  },
  {
    id: "rc-040", modulo: "rc", afirmacion: 3, categoria: "estadistica", tema: "Correlación no es causalidad", dificultad: 1,
    generar(r) {
      const ctx = r.uno([
        { s1: "Paraguas vendidos", s2: "Consultas por gripa", a: "la venta de paraguas", b: "las consultas por gripa", tercera: "la temporada de lluvias", lugar: "un almacén y un centro de salud" },
        { s1: "Helados vendidos", s2: "Atenciones por insolación", a: "la venta de helados", b: "las atenciones por insolación", tercera: "la temporada de calor y turismo", lugar: "una heladería y un puesto de salud de una playa" },
        { s1: "Asistentes a la ciclovía", s2: "Jugos vendidos en el parque", a: "la venta de jugos en el parque", b: "la asistencia a la ciclovía", tercera: "el buen clima de la temporada de vacaciones", lugar: "la ciclovía y un parque cercano" },
      ]);
      const ini = r.entero(0, 6);
      const meses = MESES.slice(ini, ini + 6).map(cap);
      const f = r.varios(rango(1, 10), 6);
      const s1 = f.map((x) => 40 + x * r.uno([20, 25]) + r.entero(-5, 5));
      const s2 = f.map((x) => 10 + x * r.uno([6, 8]) + r.entero(-3, 3));
      const iTop = argmax(f);
      const masAlto = suma(s2) > suma(s1);
      return r.armar({
        caso: `La gráfica muestra, durante seis meses, datos de ${ctx.lugar} en ${r.ciudad()}. Un funcionario concluye: «El aumento de ${ctx.a} causa el aumento de ${ctx.b}».`,
        enunciado: "¿Qué afirmación sobre la conclusión del funcionario es correcta?",
        correcta: `No se justifica: que cambien juntas no prueba causa; ${ctx.tercera} puede explicar ambas.`,
        distractores: r.barajar([
          { texto: `Se justifica: en ${meses[iTop].toLowerCase()}, el mes con los valores más altos de una variable, también fueron altos los de la otra.`, porque: "Que coincidan los picos muestra asociación, no que una variable provoque la otra." },
          { texto: "Se justifica: las dos líneas suben y bajan al mismo tiempo durante los seis meses, sin ninguna excepción.", porque: "Que dos variables se muevan juntas (correlación) no dice cuál causa cuál ni descarta una tercera variable que influya en ambas." },
          { texto: `No se justifica: los valores de «${masAlto ? ctx.s2 : ctx.s1}» son mucho más altos que los de la otra variable, así que no se pueden relacionar.`, porque: "La diferencia de magnitud no tiene que ver con la causalidad: dos variables de tamaños distintos pueden estar relacionadas o no." },
          { texto: "Se justifica: seis meses de datos son suficientes para demostrar una relación de causa y efecto.", porque: "Ninguna cantidad de datos observados, por sí sola, demuestra causa; haría falta controlar otras variables, por ejemplo con un experimento." },
        ]),
        explicacion: `Las dos series suben y bajan juntas: están correlacionadas. Pero una correlación no basta para afirmar causa y efecto, porque puede haber una tercera variable (aquí, ${ctx.tercera}) que haga aumentar a ambas. Para hablar de causa se necesitan diseños que controlen esas otras variables.`,
        grafico: { tipo: "lineas", titulo: `${ctx.s1} y ${ctx.s2.toLowerCase()} por mes`, ejeX: "Mes", ejeY: "Cantidad", etiquetas: meses, series: [{ nombre: ctx.s1, valores: s1 }, { nombre: ctx.s2, valores: s2 }], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-041", modulo: "rc", afirmacion: 3, categoria: "estadistica", tema: "Muestras pequeñas y sesgadas", dificultad: 1,
    generar(r) {
      const n = r.uno([10, 20, 25]);
      const pct = r.paso(60, 90, 100 / n);
      const k = (pct * n) / 100;
      const ctx = r.uno([
        { quien: "Un aspirante a la alcaldía", lugar: "a la salida de su propio evento de campaña", conc: `ganará las elecciones con el ${pct} % de los votos de toda la ciudad`, resp: "votarían por él" },
        { quien: "El dueño de un gimnasio", lugar: "entre los clientes que entrenan en su gimnasio", conc: `el ${pct} % de los habitantes de la ciudad hace ejercicio a diario`, resp: "hacen ejercicio a diario" },
        { quien: "Una marca de café", lugar: "en un evento de catadores de café", conc: `el ${pct} % de los colombianos prefiere el café sin azúcar`, resp: "prefieren el café sin azúcar" },
      ]);
      return r.armar({
        caso: `${ctx.quien} de ${r.ciudad()} preguntó a ${n} personas ${ctx.lugar}, y ${k} dijeron que ${ctx.resp}. Con esto concluye que ${ctx.conc}.`,
        enunciado: "¿Qué afirmación sobre esta conclusión es correcta?",
        correcta: "No se justifica: la muestra es pequeña y se tomó donde esa respuesta es más probable.",
        distractores: r.barajar([
          { texto: `Se justifica: el ${pct} % de los encuestados es una mayoría clara, muy por encima de la mitad.`, porque: "Que la mayoría de la muestra opine algo no dice nada de la población si la muestra no la representa." },
          { texto: `Se justifica: las ${n} personas encuestadas hacen parte de esa población, así que la representan.`, porque: "Hacer parte de la población no basta: la muestra debe elegirse al azar y ser suficientemente grande; aquí todos vienen de un mismo lugar con una opinión parecida." },
          { texto: "No se justifica: para que sea válida habría que preguntarle al menos a la mitad de la población.", porque: "No hace falta encuestar a la mitad: una muestra aleatoria de unos cientos o miles de personas basta. El problema aquí es el tamaño y el sesgo." },
          { texto: `No se justifica: ${k} de ${n} no es el ${pct} %, así que el porcentaje que se anuncia está mal calculado.`, porque: `El cálculo sí está bien (${k} ÷ ${n} = ${pct} %); el problema es generalizar desde esa muestra.` },
        ]),
        explicacion: `El porcentaje está bien calculado (${k} de ${n} es ${pct} %), pero la conclusión se extiende a toda una población a partir de solo ${n} personas elegidas ${ctx.lugar}, donde es más probable encontrar esa respuesta. Una muestra pequeña y sesgada no permite generalizar.`,
      });
    },
  },
  {
    id: "rc-042", modulo: "rc", afirmacion: 3, categoria: "estadistica", tema: "Comparar tasas con bases distintas", dificultad: 3,
    generar(r) {
      let c = null;
      for (let t = 0; t < 300 && !c; t++) {
        const rA = r.entero(2, 5), rB = rA + r.entero(1, 4);
        const pA = r.paso(200000, 600000, 50000), pB = r.paso(30000, 120000, 10000);
        const cA = (rA * pA) / 1000, cB = (rB * pB) / 1000;
        if (cA > cB) c = { rA, rB, pA, pB, cA, cB };
      }
      c ||= { rA: 3, rB: 6, pA: 400000, pB: 100000, cA: 1200, cB: 600 };
      const { rA, rB, pA, pB, cA, cB } = c;
      const [A, B] = r.varios(["San Isidro", "La Esperanza", "Villa del Río", "El Encanto", "Santa Rosa"], 2);
      const tasa = (x) => r.num(r.redondear(x, 1), 1);
      return r.armar({
        caso: `La tabla muestra la población y el número de hurtos de celulares reportados en 2026 en dos municipios ficticios. Un noticiero afirma: «${A} es más inseguro que ${B}, porque allí se reportaron más hurtos».`,
        enunciado: "¿Qué afirmación sobre lo que dice el noticiero es correcta?",
        correcta: `Es incorrecta: por cada 1.000 habitantes, en ${B} hubo ${rB} hurtos y en ${A}, ${rA}.`,
        distractores: [
          { texto: `Es correcta: en ${A} se reportaron ${r.num(cA - cB)} hurtos más que en ${B}.`, porque: "Comparar cantidades absolutas no sirve cuando las poblaciones son tan distintas; hay que comparar tasas (hurtos por cada cierto número de habitantes)." },
          { texto: `Es correcta: ${A} tiene ${tasa((cA / pB) * 1000)} hurtos por cada 1.000 habitantes, más que ${B}.`, porque: `Dividiste los hurtos de ${A} entre la población de ${B}; cada municipio se compara con su propia población.` },
          { texto: `Es incorrecta: ${B} tiene menos hurtos porque tiene menos habitantes, así que es más seguro.`, porque: `La conclusión es la contraria: en proporción a su población, ${B} tiene más hurtos.` },
          { texto: "No se puede decir nada: los municipios tienen poblaciones diferentes y por eso no se pueden comparar.", porque: "Sí se pueden comparar: para eso se usan tasas, que ponen a los dos municipios en la misma base." },
        ],
        explicacion: `Tasa de ${A}: ${r.num(cA)} ÷ ${r.num(pA)} × 1.000 = ${rA} hurtos por cada 1.000 habitantes. Tasa de ${B}: ${r.num(cB)} ÷ ${r.num(pB)} × 1.000 = ${rB}. Aunque ${A} tiene más hurtos en total, en proporción a su población el riesgo es mayor en ${B}.`,
        tabla: { titulo: "Hurtos de celulares reportados en 2026", columnas: ["Municipio", "Población", "Hurtos reportados"], filas: [[A, r.num(pA), r.num(cA)], [B, r.num(pB), r.num(cB)]], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-043", modulo: "rc", afirmacion: 3, categoria: "algebra", tema: "Encontrar el error en un procedimiento", dificultad: 2,
    generar(r) {
      const B = r.paso(4500, 7000, 100), c = r.paso(900, 1500, 100), x = r.entero(4, 15);
      const T = B + c * x;
      const e = r.entero(0, 2);
      const n = r.num;
      let pasos;
      if (e === 0) pasos = [`${n(T)} = (${n(B)} + ${n(c)}) · x`, `x = ${n(T)} ÷ ${n(B + c)}`, `x ≈ ${n(r.redondear(T / (B + c), 1), 1)} km`];
      else if (e === 1) pasos = [`${n(T)} = ${n(B)} + ${n(c)} · x`, `${n(T)} + ${n(B)} = ${n(c)} · x`, `x = ${n(T + B)} ÷ ${n(c)} ≈ ${n(r.redondear((T + B) / c, 1), 1)} km`];
      else pasos = [`${n(T)} = ${n(B)} + ${n(c)} · x`, `${n(T)} − ${n(B)} = ${n(c)} · x`, `x = ${n(T - B)} − ${n(c)} = ${n(T - B - c)} km`];
      const ops = [
        "En el paso 1, al plantear la ecuación del costo.",
        "En el paso 2, al pasar el banderazo al otro lado.",
        "En el paso 3, al despejar el número de kilómetros.",
        "En ningún paso: el procedimiento es correcto.",
      ];
      const porQue = [
        "El paso 1 está bien planteado: el banderazo se cobra una vez y el valor por kilómetro se multiplica por x.",
        e === 0 ? "El paso 2 es consecuencia correcta del paso 1; el error viene de antes." : "El paso 2 está bien: el banderazo, que suma, pasa al otro lado restando.",
        e === 0 ? "El paso 3 solo hace la división del paso 2; el error está en la ecuación inicial." : "El paso 3 despeja bien x a partir del paso 2; el error está antes.",
        `Sí hay un error: con x = ${x} km el costo da ${r.pesos(T)}, y el resultado del estudiante no lo cumple.`,
      ];
      const err = [
        `En el paso 1 escribió (${n(B)} + ${n(c)})·x, como si el banderazo se cobrara en cada kilómetro.`,
        `En el paso 2 sumó el banderazo en vez de restarlo: lo que suma en un lado pasa restando al otro.`,
        `En el paso 3 restó ${n(c)} en vez de dividir entre ${n(c)}: ${n(c)} multiplica a x, así que pasa dividiendo.`,
      ][e];
      return r.armar({
        caso: `En ${r.ciudad()}, un taxi cobra un banderazo de ${r.pesos(B)} más ${r.pesos(c)} por cada kilómetro recorrido. Un pasajero pagó ${r.pesos(T)}. Un estudiante calcula los kilómetros recorridos (x) así:\nPaso 1: ${pasos[0]}\nPaso 2: ${pasos[1]}\nPaso 3: ${pasos[2]}`,
        enunciado: "¿En qué paso se equivocó el estudiante?",
        correcta: ops[e],
        distractores: ops.map((t, i) => ({ texto: t, porque: porQue[i] })).filter((_, i) => i !== e),
        explicacion: `${err} El procedimiento correcto es: ${n(T)} = ${n(B)} + ${n(c)}·x → ${n(T)} − ${n(B)} = ${n(c)}·x → x = ${n(T - B)} ÷ ${n(c)} = ${x} km. Verifica siempre sustituyendo: ${n(B)} + ${n(c)} × ${x} = ${n(T)}.`,
      });
    },
  },
  {
    id: "rc-044", modulo: "rc", afirmacion: 3, categoria: "algebra", tema: "¿Qué oferta conviene?", dificultad: 2,
    generar(r) {
      const P = r.paso(6000, 30000, 2000);
      const d = r.uno([20, 30, 35, 40]);
      const art = r.uno(["paquetes de pañales", "paquetes de café", "galones de aceite", "tarros de detergente"]);
      const cA = 4 * P, cB = 4.5 * P, cC = (6 * P * (100 - d)) / 100;
      const ganaA = cA < cC;
      const correcta = ganaA ? `La oferta 1: los 6 ${art} le cuestan ${r.pesos(cA)}, lo menos posible.` : `La oferta 3: los 6 ${art} le cuestan ${r.pesos(cC)}, lo menos posible.`;
      const costos = `Con la oferta 1 pagas ${r.pesos(cA)}; con la 2, ${r.pesos(cB)}; con la 3, ${r.pesos(cC)}.`;
      const dist = [
        { texto: "La oferta 2, porque su descuento del 50 % es, de lejos, el más alto de las tres ofertas.", porque: `El 50 % se aplica solo a una de cada dos unidades: equivale a un 25 % sobre el total. ${costos}` },
        { texto: "Las tres cuestan lo mismo, porque en todas se termina ahorrando el valor de dos unidades.", porque: costos },
        ganaA
          ? { texto: `La oferta 3, porque el ${d} % se descuenta de todas las unidades, no solo de algunas.`, porque: `Que el descuento aplique a todo no basta: un ${d} % es menor que el ${r.num(100 / 3, 1)} % que equivale a «pague 2 y lleve 3». ${costos}` }
          : { texto: "La oferta 1, porque regalar unidades siempre conviene más que un descuento.", porque: `«Pague 2 y lleve 3» equivale a un descuento de un ${r.num(100 / 3, 1)} %, menor que el ${d} %. ${costos}` },
      ];
      return r.armar({
        caso: `${r.nombre()} necesita comprar 6 ${art} de ${r.pesos(P)} cada uno para su negocio. Tres supermercados ofrecen:\nOferta 1: «Pague 2 y lleve 3».\nOferta 2: «La segunda unidad a mitad de precio».\nOferta 3: «${d} % de descuento en todos los productos».`,
        enunciado: "¿Qué afirmación sobre la oferta más conveniente para esta compra es correcta?",
        correcta,
        distractores: dist,
        explicacion: `Oferta 1: por cada 3 se pagan 2, así que por 6 se pagan 4: 4 × ${r.pesos(P)} = ${r.pesos(cA)}. Oferta 2: cada par cuesta 1,5 unidades; 3 pares = 4,5 × ${r.pesos(P)} = ${r.pesos(cB)}. Oferta 3: 6 × ${r.pesos(P)} × ${r.num((100 - d) / 100, 2)} = ${r.pesos(cC)}. La más barata es la ${ganaA ? "1" : "3"}. Convierte cada oferta a lo que pagas en total (o a un porcentaje equivalente) antes de comparar.`,
      });
    },
  },
  {
    id: "rc-045", modulo: "rc", afirmacion: 3, categoria: "geometria", tema: "Mismo perímetro, distinta área", dificultad: 1,
    generar(r) {
      const s = r.paso(40, 100, 10);
      const [a1, a2] = r.varios(rango(5, s / 2 - 5, 5), 2);
      const b1 = s - a1, b2 = s - a2;
      const P = 2 * s, A1 = a1 * b1, A2 = a2 * b2;
      const [gr, pq] = A1 > A2 ? [1, 2] : [2, 1];
      return r.armar({
        caso: `En una vereda se venden dos lotes rectangulares: el lote 1 mide ${a1} m × ${b1} m y el lote 2 mide ${a2} m × ${b2} m. El vendedor dice: «Para cercar cualquiera de los dos se necesita la misma cantidad de malla, así que tienen la misma área».`,
        enunciado: "¿Qué afirmación sobre lo que dice el vendedor es correcta?",
        correcta: `Es falsa: el perímetro es igual (${P} m), pero las áreas son ${r.num(A1)} m² y ${r.num(A2)} m².`,
        distractores: [
          { texto: "Es verdadera: si dos rectángulos tienen el mismo perímetro, tienen la misma área.", porque: "El perímetro mide el borde y el área la superficie; con el mismo borde se pueden encerrar superficies distintas." },
          { texto: `Es falsa: el lote ${gr} necesita más malla, porque su perímetro es de ${r.num(Math.max(A1, A2))} m.`, porque: `Ese número es el área del lote ${gr}, no su perímetro; los dos perímetros miden ${P} m.` },
          { texto: `Es verdadera: como ${a1} + ${b1} = ${a2} + ${b2}, el área de ambos es ${P} m².`, porque: `${P} es el perímetro (la suma de los cuatro lados), no el área.` },
          { texto: `Es falsa: el lote ${pq} es más grande porque uno de sus lados mide más.`, porque: `Tener un lado largo no garantiza más área: el lote ${pq} tiene ${r.num(Math.min(A1, A2))} m².` },
        ],
        explicacion: `Perímetros: 2 × (${a1} + ${b1}) = ${P} m y 2 × (${a2} + ${b2}) = ${P} m: necesitan la misma malla. Áreas: ${a1} × ${b1} = ${r.num(A1)} m² y ${a2} × ${b2} = ${r.num(A2)} m². Con el mismo perímetro, el rectángulo más parecido a un cuadrado encierra más área.`,
      });
    },
  },
  {
    id: "rc-046", modulo: "rc", afirmacion: 3, categoria: "estadistica", tema: "Porcentaje frente a cantidad absoluta", dificultad: 3,
    generar(r) {
      let c = null;
      for (let t = 0; t < 300 && !c; t++) {
        const T1 = r.paso(800, 3000, 100), p1 = r.paso(40, 70, 5), p2 = p1 - r.paso(5, 15, 5), f = r.uno([1.4, 1.5, 1.6, 1.8, 2]);
        const T2 = Math.round(T1 * f);
        const N1 = (p1 * T1) / 100, N2 = (p2 * T2) / 100;
        if (Number.isInteger(N2) && N2 > N1) c = { T1, T2, p1, p2, N1, N2 };
      }
      c ||= { T1: 1000, T2: 2000, p1: 50, p2: 40, N1: 500, N2: 800 };
      const { T1, T2, p1, p2, N1, N2 } = c;
      const ctx = r.uno([
        { quien: "La rectora de un colegio", pob: "estudiantes", acc: "llegan en bicicleta", col: "Porcentaje que llega en bicicleta" },
        { quien: "El gerente de una cooperativa", pob: "asociados", acc: "usan el servicio de crédito", col: "Porcentaje que usa el crédito" },
        { quien: "La directora de una biblioteca pública", pob: "usuarios inscritos", acc: "prestan libros cada mes", col: "Porcentaje que presta libros" },
      ]);
      return r.armar({
        caso: `La tabla muestra datos de 2025 y 2026. ${ctx.quien} de ${r.ciudad()} afirma: «En 2026 hubo menos ${ctx.pob} que ${ctx.acc}, porque el porcentaje bajó del ${p1} % al ${p2} %».`,
        enunciado: "¿Qué afirmación sobre esa conclusión es correcta?",
        correcta: `No se justifica: la cantidad pasó de ${r.num(N1)} a ${r.num(N2)}, porque el total creció.`,
        distractores: [
          { texto: "Se justifica: si el porcentaje baja, la cantidad de personas también baja.", porque: `Un porcentaje depende del total: el ${p2} % de ${r.num(T2)} (${r.num(N2)}) es más que el ${p1} % de ${r.num(T1)} (${r.num(N1)}).` },
          { texto: `Se justifica: en 2026 hubo ${r.num((T2 * (p1 - p2)) / 100)} ${ctx.pob} menos, el ${p1 - p2} % del total.`, porque: "Aplicaste la diferencia de porcentajes al total de 2026, pero los dos porcentajes tienen bases diferentes; compara las cantidades de cada año." },
          { texto: `Se justifica: en 2026 hubo ${p1 - p2} ${ctx.pob} menos que en el año anterior.`, porque: `${p1 - p2} son puntos porcentuales, no personas.` },
          { texto: "No se justifica: los porcentajes de dos años distintos nunca se pueden comparar.", porque: "Sí se pueden comparar; lo que no se puede es deducir de ellos las cantidades sin mirar los totales." },
        ],
        explicacion: `2025: ${p1} % de ${r.num(T1)} = ${r.num(N1)}. 2026: ${p2} % de ${r.num(T2)} = ${r.num(N2)}. El porcentaje bajó, pero la cantidad subió porque el total creció de ${r.num(T1)} a ${r.num(T2)}. Antes de sacar conclusiones sobre cantidades, revisa sobre qué total se calcula cada porcentaje.`,
        tabla: { titulo: `${cap(ctx.pob)} por año`, columnas: ["Año", `Total de ${ctx.pob}`, ctx.col], filas: [["2025", r.num(T1), `${p1} %`], ["2026", r.num(T2), `${p2} %`]], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-047", modulo: "rc", afirmacion: 3, categoria: "estadistica", tema: "Promediar promedios", dificultad: 3,
    generar(r) {
      let c = null;
      for (let t = 0; t < 600 && !c; t++) {
        const n1 = r.entero(12, 40), n2 = r.entero(12, 40), M1 = r.entero(26, 45), M2 = r.entero(26, 45);
        if (Math.abs(n1 - n2) < 8 || Math.abs(M1 - M2) < 4) continue;
        const num = n1 * M1 + n2 * M2;
        if (num % (n1 + n2) === 0) c = { n1, n2, M1, M2, W: num / (n1 + n2) };
      }
      c ||= { n1: 30, M1: 40, n2: 10, M2: 32, W: 38 };
      const { n1, n2, M1, M2, W } = c;
      const A = (M1 + M2) / 20;
      const cruz = (n1 * M2 + n2 * M1) / (n1 + n2) / 10;
      const asig = r.uno(["Estadística", "Cálculo", "Física", "Contabilidad"]);
      return r.armar({
        caso: `La tabla muestra los resultados de un parcial de ${asig} en dos grupos de una universidad. Un monitor afirma: «El promedio de todos los estudiantes juntos es (${nota(M1 / 10)} + ${nota(M2 / 10)}) ÷ 2 = ${dos(A)}».`,
        enunciado: "¿Qué afirmación sobre el cálculo del monitor es correcta?",
        correcta: `Es incorrecto: los grupos tienen distinto número de estudiantes; el promedio de todos es ${dos(W / 10)}.`,
        distractores: [
          { texto: "Es correcto: el promedio de los promedios de los grupos siempre es el promedio general.", porque: `Eso solo pasa si los grupos tienen el mismo tamaño; aquí uno tiene ${n1} y el otro ${n2}, y el grupo grande pesa más.` },
          { texto: `Es incorrecto: el promedio de todos es ${dos(cruz)}, porque cada promedio se pondera con el tamaño del otro grupo.`, porque: "Cruzaste los pesos: cada promedio se multiplica por el número de estudiantes de su propio grupo." },
          { texto: `Es incorrecto: hay que dividir la suma de los promedios entre el total de estudiantes: ${dos((M1 + M2) / 10 / (n1 + n2))}.`, porque: "Dividir entre el total de estudiantes sirve si sumas todas las notas, no los dos promedios." },
          { texto: "Es correcto, porque los dos grupos presentaron el mismo parcial.", porque: "Que el examen sea el mismo no cambia que cada grupo aporte un número distinto de notas." },
        ],
        explicacion: `La suma de notas del grupo 1 es ${n1} × ${nota(M1 / 10)} = ${r.num((n1 * M1) / 10, 1)}, y la del grupo 2, ${n2} × ${nota(M2 / 10)} = ${r.num((n2 * M2) / 10, 1)}. En total: ${r.num((n1 * M1 + n2 * M2) / 10, 1)} entre ${n1 + n2} estudiantes = ${dos(W / 10)}. Es un promedio ponderado: el grupo con más estudiantes pesa más.`,
        tabla: { titulo: `Parcial de ${asig}`, columnas: ["Grupo", "Número de estudiantes", "Promedio del grupo"], filas: [["Grupo 1", String(n1), nota(M1 / 10)], ["Grupo 2", String(n2), nota(M2 / 10)]], nota: "Datos ficticios." },
      });
    },
  },
  {
    id: "rc-048", modulo: "rc", afirmacion: 3, categoria: "geometria", tema: "Escala y área", dificultad: 3,
    generar(r) {
      const k = r.uno([20, 25, 50, 100]);
      const A = r.paso(48, 320, 16);
      const m2 = (x) => `${r.num(r.redondear(x, 4), 4)} m²`;
      const real = (A * k * k) / 10000;
      const obj = r.uno(["el primer piso de una casa", "una cancha múltiple", "el parqueadero de un conjunto", "el salón comunal de un barrio"]);
      return r.armar({
        caso: `En una maqueta a escala 1 : ${k}, ${obj} ocupa un área de ${A} cm². Un estudiante afirma: «El área real es ${A} × ${k} = ${r.num(A * k)} cm², es decir, ${m2((A * k) / 10000)}».`,
        enunciado: "¿Qué afirmación sobre el razonamiento del estudiante es correcta?",
        correcta: `Es incorrecto: el área se multiplica por ${k}² = ${r.num(k * k)}; el área real es ${m2(real)}.`,
        distractores: [
          { texto: `Es correcto: la escala 1 : ${k} indica que todas las medidas de la maqueta se multiplican por ${k}.`, porque: `La escala se aplica a longitudes; el área tiene largo y ancho, así que se multiplica por ${k} dos veces.` },
          { texto: `Es incorrecto: como el área tiene dos dimensiones, se multiplica por 2 × ${k}; el área real es ${m2((A * 2 * k) / 10000)}.`, porque: `Dos dimensiones significan multiplicar dos veces por ${k} (${k} × ${k}), no multiplicar por 2 × ${k}.` },
          { texto: `Es incorrecto: el área se multiplica por ${k}³; el área real es ${m2((A * k ** 3) / 10000)}.`, porque: `El cubo de la escala (${k}³) se usa para volúmenes, no para áreas.` },
          { texto: `Es incorrecto: el área se multiplica por ${k}²; el área real es ${m2(A * k * k)}.`, porque: "El factor es correcto, pero no convertiste de cm² a m²: 1 m² = 10.000 cm²." },
        ],
        explicacion: `Si cada longitud real es ${k} veces la de la maqueta, un rectángulo de largo l y ancho a pasa a medir ${k}l × ${k}a = ${r.num(k * k)}·(l·a). Por eso el área real es ${A} × ${r.num(k * k)} = ${r.num(A * k * k)} cm² = ${m2(real)} (1 m² = 10.000 cm²).`,
      });
    },
  },
];
