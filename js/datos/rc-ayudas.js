// Ayudas para las plantillas de Razonamiento cuantitativo: cada pregunta cambia sus números en cada intento,
// pero con la misma semilla sale idéntica (así una revisión vieja se puede rearmar).
//
// Uso en una plantilla:  generar(r) { const a = r.entero(2, 9); ... return r.armar({ caso, enunciado, correcta: "12", distractores: [...], ... }) }
// r.armar baraja las opciones, quita duplicados y deja `correcta` como índice y `porQueNo` alineado.

export function crearAyudas(rnd) {
  const r = {
    rnd,
    // entero entre a y b (ambos incluidos)
    entero: (a, b) => a + Math.floor(rnd() * (b - a + 1)),
    // múltiplo de paso entre a y b
    paso: (a, b, p) => p * (Math.ceil(a / p) + Math.floor(rnd() * (Math.floor(b / p) - Math.ceil(a / p) + 1))),
    uno: (lista) => lista[Math.floor(rnd() * lista.length)],
    varios: (lista, n) => barajar(lista, rnd).slice(0, n),
    barajar: (lista) => barajar(lista, rnd),
    moneda: (p = 0.5) => rnd() < p,
    // formato colombiano: 1.234.567,8
    num: (x, dec = null) => formatear(x, dec),
    pesos: (x) => `$${formatear(Math.round(x), 0)}`,
    pct: (x, dec = 0) => `${formatear(x, dec)} %`,
    redondear: (x, dec = 2) => Math.round(x * 10 ** dec) / 10 ** dec,
    nombre: () => r.uno(NOMBRES),
    ciudad: () => r.uno(CIUDADES),
    // Arma la pregunta: correcta (texto) + distractores [{ texto, porque }] → opciones barajadas.
    armar({ caso = "", enunciado, correcta, porQueCorrecta, distractores, explicacion, tabla, grafico, n = 4 }) {
      const vistos = new Set([norm(correcta)]);
      const malos = [];
      for (const d of distractores) {
        const t = typeof d === "string" ? { texto: d, porque: "" } : d;
        if (vistos.has(norm(t.texto))) continue;
        vistos.add(norm(t.texto));
        malos.push(t);
      }
      if (malos.length < n - 1) throw new Error(`Plantilla con distractores repetidos: ${enunciado}`);
      const elegidos = malos.slice(0, n - 1);
      const orden = barajar([{ texto: String(correcta), ok: true }, ...elegidos], rnd);
      return {
        caso, enunciado, tabla, grafico,
        opciones: orden.map((o) => o.texto),
        correcta: orden.findIndex((o) => o.ok),
        explicacion: explicacion || porQueCorrecta,
        porQueNo: orden.map((o) => (o.ok ? null : o.porque || "Revisa el procedimiento: este valor sale de un error de cálculo o de lectura.")),
      };
    },
  };
  return r;
}

const norm = (t) => String(t).replace(/\s+/g, " ").trim().toLowerCase();

export function barajar(lista, rnd) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function formatear(x, dec = null) {
  if (!Number.isFinite(x)) return String(x);
  const d = dec ?? (Number.isInteger(x) ? 0 : 2);
  const [ent, frac] = Math.abs(x).toFixed(d).split(".");
  const conPuntos = ent.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const limpio = frac && /[1-9]/.test(frac) ? `${conPuntos},${frac.replace(/0+$/, "")}` : conPuntos;
  return `${x < 0 ? "−" : ""}${limpio}`;
}

const NOMBRES = ["Camila", "Andrés", "Valentina", "Santiago", "Daniela", "Julián", "Mariana", "Felipe", "Laura", "Sebastián", "Natalia", "Juan David", "Paula", "Esteban", "Luisa"];
const CIUDADES = ["Bogotá", "Medellín", "Cali", "Barranquilla", "Bucaramanga", "Pereira", "Manizales", "Cartagena", "Pasto", "Ibagué", "Villavicencio", "Neiva", "Tunja", "Montería", "Popayán"];
