# Esquema de los bancos nuevos (v0.3.0 en adelante)

Todo el contenido es ORIGINAL, escrito para esta app. Nunca copiar ni parafrasear de cerca preguntas, textos ni
cuadernillos del ICFES, de editoriales, preuniversitarios o bancos comerciales. Los textos de lectura también son
originales (columnas, cuentos, crónicas, infografías... inventados). Español de Colombia; explicaciones en tuteo
(«fíjate», «aquí te piden»). Nombres de personas, empresas y lugares ficticios o genéricos.

## Módulos y su estructura (guías ICFES Saber Pro 2026-2)

| id   | Módulo                              | Simulacro | `afirmacion` (y peso)                                                                                  |
|------|-------------------------------------|-----------|--------------------------------------------------------------------------------------------------------|
| lc   | Lectura crítica                     | 30        | 1 Contenidos locales (26 %) · 2 Sentido global (40 %) · 3 Reflexión y evaluación (34 %)                 |
| rc   | Razonamiento cuantitativo           | 30        | 1 Interpretación y representación (33 %) · 2 Formulación y ejecución (33 %) · 3 Argumentación (34 %)    |
| cc   | Competencias ciudadanas             | 30        | 1 Conocimientos (30 %) · 2 Argumentación (20 %) · 3 Multiperspectivismo (30 %) · 4 Pensamiento sistémico (20 %) |
| en   | Inglés                              | 45        | parte 1..7 (11, 11, 11, 18, 16, 11, 22 %)                                                              |
| ce   | Comunicación escrita                | 1 ensayo  | no aplica (taller aparte, archivo escritura.js)                                                        |
| app  | Análisis de problemáticas psicológicas | 50     | ver ESQUEMA.md (1 evaluación 60 %, 2 intervención 40 %)                                                |
| ics  | Investigación en ciencias sociales  | 50        | 1 Problemas, preguntas y objetivos (30 %) · 2 Conceptualización y métodos (30 %) · 3 Análisis e interpretación (20 %) · 4 Uso de resultados (20 %) |

Detalles por módulo:
- **lc** · Textos de máximo 500 palabras. Reparto de textos: continuos literarios 15 % (cuento, fragmento de novela, obra de teatro, poema),
  continuos informativos 70 % (ensayo, columna de opinión, crónica, reseña, texto expositivo o filosófico),
  discontinuos literarios 6 % (historieta, caricatura: se describen las viñetas en texto), discontinuos informativos 9 %
  (infografía, tabla, aviso, etiqueta, manual, reglamento). Varias preguntas por texto (3 a 6).
  Tareas: (1) sentido de palabras, frases y expresiones en contexto; eventos y personajes explícitos.
  (2) estructura del texto, voces, relación entre partes, idea principal, conclusiones, lenguaje figurado.
  (3) validez de argumentos, supuestos, implicaciones, intención y estrategias retóricas, relación con otros textos, contexto.
- **rc** · Categorías transversales en `categoria`: "estadistica" | "geometria" | "algebra". Se generan con plantillas (cuantitativo.js).
- **cc** · `categoria` para Conocimientos: "estado" (Estado social de derecho) | "diversidad" (diversidad étnica y cultural) |
  "derechos" (derechos y deberes) | "organizacion" (ramas del poder y órganos de control) | "participacion" (mecanismos de
  participación y de protección de derechos). Para las demás afirmaciones: "situacion". Toda afirmación sobre la
  Constitución debe estar verificada en el texto oficial (secretariasenado.gov.co o funcionpublica.gov.co), citando el
  artículo en la explicación.
- **en** · Partes: 1 relacionar 5 descripciones con 8 palabras (8 opciones, iguales para el grupo); 2 dónde se ve un aviso
  (3 opciones); 3 completar una conversación corta: la mejor respuesta (3); 4 texto con espacios numerados, vocabulario y
  gramática (3); 5 comprensión de información explícita con paráfrasis (3); 6 comprensión inferencial (4); 7 texto con
  espacios, elegir la palabra (4). Enunciados y opciones en inglés; `explicacion` y `porQueNo` en español.
- **ics** · `evidencia`: "1.1" formula problemas · "1.2" preguntas coherentes con el problema · "1.3" objetivos coherentes ·
  "2.1" reconoce y usa conceptos · "2.2" antecedentes y contextos · "2.3" métodos e instrumentos pertinentes ·
  "3.1" selecciona y organiza la información · "3.2" interpreta con conceptos, variables o categorías ·
  "4.1" usos de los resultados · "4.2" implicaciones de socializar resultados con grupos de interés.

## Pregunta (todos los módulos menos rc y ce)
```js
{
  id: "lc-a-001",            // prefijo propio de tu archivo; único
  modulo: "lc",              // "lc" | "cc" | "en" | "app" | "ics"
  afirmacion: 2,             // número de la tabla de arriba (en inglés: la parte 1..7)
  evidencia: null,           // solo app e ics ("1.2"...)
  categoria: "informativo-continuo", // lc: tipo de texto · cc: ver arriba · en/ics/app: null
  contexto: null,            // app: como antes · ics: "clinico"|"educativo"|"organizacional"|"social"|"juridico" o null
  tema: "Idea principal",    // corto (2-6 palabras), sirve para filtrar y para «temas para reforzar»
  textoId: "lc-a-t01",       // opcional: id de un texto compartido (ver abajo). Si no hay, va `caso`.
  caso: "",                  // situación propia de la pregunta (puede ir vacío si hay textoId)
  enunciado: "Según el autor, ...",
  opciones: ["...", "...", "...", "..."],   // 4 (o 3 / 8 en inglés, según la parte)
  correcta: 1,               // índice; repartir las posiciones (que ninguna letra pase del 35 %)
  explicacion: "Por qué es la correcta, 2-4 oraciones, enseñando la estrategia para reconocerla.",
  porQueNo: ["...", null, "...", "..."],    // mismo largo que opciones; null en la correcta
  normas: [],                // solo app
  dificultad: 2              // 1 fácil · 2 media · 3 difícil (repartir ~30/45/25 %)
  // opcionales: tabla, grafico (ver abajo)
}
```
Calidad: opciones plausibles, del mismo largo aproximado (la correcta NO debe ser casi siempre la más larga), sin
«todas las anteriores», sin trampas de redacción. Los distractores representan errores reales de razonamiento.

## Texto compartido (export const textos = [...] en el mismo archivo)
```js
{
  id: "lc-a-t01",
  modulo: "lc",
  tipo: "informativo-continuo",   // lc: literario-continuo | informativo-continuo | literario-discontinuo | informativo-discontinuo
  genero: "Columna de opinión",   // lo que verá el estudiante
  titulo: "El ruido que no oímos",
  autor: "Lucía Restrepo (columnista ficticia)",   // opcional
  cuerpo: "Párrafo 1.\n\nPárrafo 2.",               // párrafos separados por línea en blanco. Si hace falta referirse a ellos,
                                                     // las preguntas dicen «en el segundo párrafo». Espacios de inglés: (1), (2)...
  tabla: { titulo, columnas: ["", ""], filas: [["", ""]], nota: "Fuente: datos ficticios." },     // opcional
  grafico: { tipo: "barras" | "lineas" | "torta", titulo, ejeX, ejeY, etiquetas: [...], series: [{ nombre, valores: [...] }], nota } // opcional
}
```
Una historieta (discontinuo literario) se escribe en `cuerpo` como viñetas: «Viñeta 1: [descripción de la imagen] — Personaje: “diálogo”».

## Plantilla de razonamiento cuantitativo (cuantitativo.js)
Ver comentarios en js/datos/rc-ayudas.js. Cada plantilla:
```js
{ id: "rc-001", modulo: "rc", afirmacion: 1, categoria: "estadistica", tema: "Leer un gráfico de barras", dificultad: 2,
  generar(r) { /* r = ayudas con azar fijo */ return { caso, enunciado, opciones, correcta, explicacion, porQueNo, tabla?, grafico? }; } }
```

## Validar
`node pruebas/validar-banco.mjs js/datos/<tu-archivo>.js` revisa la forma y avisa de sesgos (letra correcta, correcta más larga).
