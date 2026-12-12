# Esquema de datos de Saber (banco de preguntas y normograma)

Todo el contenido es ORIGINAL (escrito para esta app). Nunca copiar preguntas del ICFES, la CNSC, guías de preparación ni bancos comerciales.
Español de Colombia, tuteo en explicaciones. Sin datos personales reales.

## Saber Pro · módulo «Análisis de problemáticas psicológicas» (verificado en la guía ICFES 2025-2)
- 50 preguntas de selección múltiple con única respuesta. Afirmación 1 = evaluación (60 %), Afirmación 2 = intervención (40 %).
- Contextos: social/comunitario, clínico y de la salud, educativo, organizacional (también jurídico-forense como extra).
- Marco: Código Deontológico y Bioético (Ley 1090 de 2006).
- Evidencias:
  - 1.1 Establece y justifica propósitos, objetos y sujetos de evaluación en contextos específicos.
  - 1.2 Valora el desarrollo de un proceso de evaluación según sus propósitos, sujetos y objetos (instrumentos adecuados y confiables, procedimiento).
  - 1.3 Identifica y comunica conclusiones a partir de la evidencia obtenida.
  - 2.1 Establece el alcance y evalúa un proceso de intervención de una problemática psicológica.
  - 2.2 Comunica y evalúa los resultados alcanzados en la intervención.

## Pregunta (archivo exporta `export default [ ... ]`)
```js
{
  id: "ev-001",                 // prefijo por archivo: ev- (evaluación), in- (intervención), cn- (concursos)
  modo: "saberpro",             // "saberpro" | "cnsc"
  afirmacion: 1,                // 1 evaluación | 2 intervención (cnsc: null)
  evidencia: "1.2",             // "1.1".."2.2" (cnsc: null)
  contexto: "clinico",          // "clinico" | "educativo" | "organizacional" | "social" | "juridico"
  entidad: null,                // solo cnsc: "ICBF" | "Medicina Legal" | "General"
  componente: null,             // solo cnsc: "funcional" | "comportamental"
  tema: "Confiabilidad de instrumentos",   // corto, para filtrar y para el repaso
  caso: "Texto de la situación (2-6 oraciones). Puede compartirse entre preguntas copiándolo.",
  enunciado: "La pregunta en sí.",
  opciones: ["...", "...", "...", "..."],   // 4 opciones, plausibles, de largo parecido
  correcta: 2,                  // índice 0-3. Variar la posición en el archivo (no siempre la misma)
  explicacion: "Por qué la correcta es la correcta (2-4 oraciones).",
  porQueNo: ["Por qué A no", "Por qué B no", null, "Por qué D no"],  // null en la correcta
  normas: ["ley1090"],          // ids del normograma relacionados (o [])
  dificultad: 2                 // 1 fácil, 2 media, 3 difícil
}
```

## Normograma (js/datos/normas.js exporta `export default [ ... ]`)
ids fijos: ley1090, ley1616, ley1098, res8430, res2764, res1995 (se pueden añadir otras útiles).
```js
{
  id: "ley1090",
  nombre: "Ley 1090 de 2006",
  titulo: "Por la cual se reglamenta el ejercicio de la profesión de Psicología, se dicta el Código Deontológico y Bioético y otras disposiciones",
  emisor: "Congreso de la República",
  fecha: "2006-09-06",
  fuente: "URL oficial donde se verificó (funcionpublica.gov.co, secretariasenado.gov.co, minsalud.gov.co, procuraduria normograma, etc.)",
  verificado: "2026-12-12",
  resumen: "Qué es y para qué sirve, 2-3 oraciones.",
  cuandoAplica: ["clinico", "juridico", ...],
  vigencia: "Notas de vigencia o modificaciones conocidas, si las hay.",
  fichas: [
    {
      id: "ley1090-art2-5",
      ref: "Art. 2, num. 5",
      tema: "Confidencialidad",
      dice: "Paráfrasis fiel de lo que dice el artículo (puede incluir una cita corta textual entre comillas).",
      practica: "Qué me exige en la práctica: 2-4 acciones concretas para el psicólogo.",
      etiquetas: ["secreto profesional", "historia clínica"]
    }
  ]
}
```
Regla: cada `ref` y cada `dice` deben salir del texto oficial leído en la fuente (WebFetch). Si no se pudo verificar un artículo, no se incluye.
