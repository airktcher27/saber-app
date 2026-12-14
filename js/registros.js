// Cómo se parte el documento de Saber en registros para el módulo común (y cómo se rearma).
// Cada intento y el progreso de cada pregunta son registros aparte: lo que hagas en el celular y en el PC se suma.

const sin = (obj, ...claves) => {
  const c = { ...obj };
  for (const k of claves) delete c[k];
  return c;
};

export function aRegistros(d) {
  const r = [];
  r.push({ ...(d.ajustes || {}), col: "ajustes", id: "general" });
  (d.intentos || []).forEach((i) => r.push({ ...sin(i, "id"), col: "intentos", id: i.id }));
  for (const [id, e] of Object.entries(d.progreso || {})) r.push({ ...e, col: "progreso", id });
  for (const id of d.favoritas || []) r.push({ col: "favoritas", id });
  (d.ensayos || []).forEach((e) => r.push({ ...sin(e, "id"), col: "ensayos", id: e.id }));
  (d.jornadas || []).forEach((j) => r.push({ ...sin(j, "id"), col: "jornadas", id: j.id }));
  return r;
}

const limpiar = (r, ...extra) => sin(r, "col", "updatedAt", "dev", "deleted", "trash", ...extra);

export function desdeRegistros(registros) {
  const de = (col) => registros.filter((r) => r.col === col && !r.deleted);
  const ajustes = de("ajustes").find((r) => r.id === "general");
  return {
    esquema: 1,
    ajustes: ajustes ? limpiar(ajustes, "id") : undefined,
    intentos: de("intentos").map((i) => limpiar(i)).sort((a, b) => (a.fin || a.inicio || 0) - (b.fin || b.inicio || 0)),
    progreso: Object.fromEntries(de("progreso").map((p) => [p.id, limpiar(p, "id")])),
    favoritas: de("favoritas").map((f) => f.id),
    ensayos: de("ensayos").map((e) => limpiar(e)).sort((a, b) => (a.inicio || 0) - (b.inicio || 0)),
    jornadas: de("jornadas").map((j) => limpiar(j)).sort((a, b) => (a.inicio || 0) - (b.inicio || 0)),
  };
}
