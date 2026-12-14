# Saber

Entrenador para **todos los módulos de opción múltiple del Saber Pro** que presenta un estudiante de Psicología, práctica para **concursos de la CNSC** y el **normograma del psicólogo**, en una sola app. Funciona en el PC y en el celular (instalable), sin internet, con los estilos de tus apps (Sereno, Daylight, Panel, Gatitos, Tinta y Sobrio con sus 12 tonos) en claro, oscuro y negro, y el ajuste de Movimiento (Según el sistema, Completo, Suave o Apagado) compartido con tus otras apps.

**Versión 0.5.0**

## Módulos

| Módulo | Tipo | Simulacro | Tiempo sugerido | Banco |
|---|---|---|---|---|
| Lectura crítica | Genérico | 30 preguntas | 50 min | 108 preguntas, 24 textos |
| Razonamiento cuantitativo | Genérico | 30 preguntas | 50 min | 48 plantillas con números que cambian |
| Competencias ciudadanas | Genérico | 30 preguntas | 50 min | 106 preguntas, 12 textos |
| Inglés | Genérico | 45 preguntas | 60 min | 176 preguntas, 20 textos (7 partes) |
| Análisis de problemáticas psicológicas | Específico | 50 preguntas | 90 min (lo cambias en Ajustes) | 212 preguntas, 18 casos |
| Investigación en ciencias sociales | Específico (opcional) | 50 preguntas | 90 min | 62 preguntas, 14 textos |

- **Estructura:** las afirmaciones, sus pesos, las partes de Inglés y las evidencias salen de las guías de orientación del ICFES para el Saber Pro 2026-2. El ICFES no publica un tiempo por módulo (la sesión 1 dura 4 h 40 min para los cinco genéricos; la sesión 2, 1 h 30 min para un módulo específico o 4 h 30 min para dos o tres), así que los tiempos de la tabla son **sugeridos**.
- **Comunicación escrita** (taller, `#/escritura`): 24 consignas con contexto, reloj de 40 minutos, guardado automático, revisión automática (extensión, párrafos, oraciones largas, tesis, palabras de la pregunta, conectores, frases copiadas del contexto, muletillas, repeticiones y puntuación), autoevaluación con la rúbrica (pertinencia y tres aspectos en 4 niveles), ideas para comparar y tres ensayos de ejemplo comentados. Los ensayos se sincronizan como la colección `ensayos`.
- **Investigación en ciencias sociales es opcional:** en Ajustes eliges la combinación de módulos de tu programa (17: con Investigación en ciencias sociales; 18: con Intervención en procesos sociales, que aún no está en la app; 19: solo Análisis de problemáticas psicológicas). Revisa cuál te toca en tu citación del ICFES. Con la 19 la tarjeta se oculta, pero puedes practicarlo desde Ajustes o con «Ver otros módulos».

## Qué tiene

- **Plan hasta el examen** (`#/plan`): pones la fecha, el tiempo por día y los días de estudio, y cada día la app dice qué hacer: repaso espaciado primero, luego el módulo que toca según su peso (más tiempo a lo más flojo, con la afirmación o parte que menos aciertas), un ensayo de 40 minutos por semana, simulacros por módulo en la fase de refuerzo y una jornada completa por semana en las últimas tres. Fases: Base, Refuerzo (8 a 3 semanas antes), Simulacros (últimas 3) y Cierre (2 días). No guarda nada por día: se recalcula con tus resultados, así que saltarse un día no deja deudas. Se guarda en `ajustes.plan` y se sincroniza.
- **Simulacro de jornada completa** (`#/jornada`): el examen entero en orden. Sesión 1 (4 h 40 min): Lectura crítica, Razonamiento cuantitativo, Competencias ciudadanas, Inglés y el ensayo; sesión 2: Análisis de problemáticas psicológicas (90 min) y, con la combinación 17, también Investigación en ciencias sociales (135 min cada uno, 4 h 30 min en total). Mide el tiempo por sesión, da el global aproximado de esa jornada y señala si bajaste al final de la sesión 1. Las jornadas se sincronizan como la colección `jornadas`; cada simulacro lleva el campo `jornada`.
- **Inicio** con tu puntaje global aproximado y una tarjeta por módulo (preguntas vistas, % de aciertos, último simulacro). Los bancos se cargan solo cuando abres su módulo, así el inicio abre rápido.
- **Vista de cada módulo:** qué evalúa (afirmaciones con su peso), simulacro con el reparto del examen, práctica rápida de 10 y práctica a tu medida por afirmación o parte, evidencia, tipo de texto, categoría, contexto o tema, con la respuesta al instante si quieres. En psicología siguen el simulacro completo, el mini simulacro y los filtros por contexto.
- **Textos compartidos:** las preguntas de un mismo texto salen juntas. En pantallas anchas el texto queda en una columna fija a la izquierda con su propio desplazamiento; en el celular va arriba y se puede plegar (la app recuerda si lo plegaste). Los huecos de Inglés se resaltan y las historietas se ven por viñetas.
- **Tablas y gráficas** propias (barras, barras agrupadas, líneas y torta) con los colores del tema, leyenda, valores con formato colombiano, texto alternativo y una tabla con los datos.
- **Razonamiento cuantitativo con números que cambian:** cada pregunta sale de una plantilla con una semilla (`rc-007~123456`), así la revisión, la sincronización y la reanudación muestran exactamente la misma pregunta, y al repasarla vuelve con números nuevos. Tu avance se guarda por plantilla.
- **Examen:** cronómetro, mapa de preguntas, marcar para repasar y atajos de teclado (A a H o 1 a 8 según las opciones de la pregunta, flechas, M). Si cierras la app, el intento queda en pausa y el tiempo no corre.
- **Resultado y revisión:** desglose por afirmación o parte, evidencia, tipo de texto o categoría, contexto y tema, y un **puntaje aproximado de 0 a 300** del módulo. La revisión muestra el texto, la tabla o la gráfica, tu respuesta, la correcta, por qué y por qué no cada una de las otras.
- **Repaso espaciado** de todos los módulos, con filtro por módulo: cada pregunta que fallas vuelve hoy y luego a 1, 3, 7, 16 y 35 días mientras la aciertes. Las marcadas con ★ también entran.
- **Progreso:** resumen por módulo con el puntaje global aproximado y, por módulo, aciertos por afirmación, evolución de tus simulacros e historial.
- **Concursos de la CNSC** y **normograma** (80 fichas de seis normas) como en la versión anterior.

## Puntaje aproximado

No es el puntaje oficial. Para un módulo es `100 + 140 × proporción de aciertos ponderada por el peso de cada afirmación`, recortado a 0–300 (todo bien da 240). El de cada módulo es el promedio de tus últimos 3 simulacros de ese módulo o, si no tienes, sale de tus respuestas de práctica (desde 15). El **global** es el promedio de los módulos genéricos que tengan datos, y la app dice cuáles faltan. En Comunicación escrita el puntaje sale de tu autoevaluación con la rúbrica (promedio de los niveles de tus últimos 3 ensayos calificados, llevado a 0–300 con la misma regla: nivel 1 ≈ 100, nivel 4 ≈ 240); un texto no pertinente cuenta 0. El ICFES calcula el puntaje oficial con otro modelo (teoría de respuesta al ítem), así que tómalo solo como referencia.

## Sobre las preguntas y las normas

- Todo el contenido (textos, preguntas, plantillas y explicaciones) es **original**, escrito para practicar el estilo del examen. No copia preguntas liberadas del ICFES ni de la CNSC. Los esquemas de los bancos están en `js/datos/ESQUEMA.md` y `js/datos/ESQUEMA-GENERICOS.md`.
- Las normas se verificaron el 12 de diciembre de 2026 en normogramas oficiales (Procuraduría, Invima, Cancillería). Las fichas son paráfrasis: antes de usar una en un caso real, lee la norma vigente en la fuente enlazada.
- El ICFES no publica un tiempo fijo por módulo y la CNSC fija el puntaje mínimo en cada convocatoria: por eso el tiempo y la meta se ajustan.

## Tema y movimiento

La base común viene de `diseno-apps` (temas.css, apariencia.js, movimiento.js y la letra Plus Jakarta Sans). Para actualizarla, corre `python3 herramientas/copiar.py ../saber-app` desde ese repo. Durante un simulacro la pregunta no se mueve: no hay transiciones ni efectos dentro de la vista del examen.

## Sincronización

Igual que tus otras apps: tu avance se cifra en el dispositivo y se guarda en un repo privado `saber-datos`, con un token fine-grained que solo tenga **Contents: Read and write** sobre ese repo. Lo del celular y lo del PC se suma.

## Para probar

```
npm run probar
node pruebas/validar-banco.mjs js/datos/lectura-a.js js/datos/cuantitativo.js …
```

## Compatibilidad

La app Inicio importa `desdeRegistros` (registros.js), `hoyISO`, `pendientesDeRepaso`, `racha` y `fichasPlanas` (logica.js) y `js/datos/normas.js`: no cambian. Los simulacros de psicología siguen guardándose con `tipo: "simulacro"` y `modo: "saberpro"`; los de los demás módulos usan `modo: "generico"` y el campo `modulo`. Los datos guardados por la versión 0.2.0 se leen tal cual, sin migración.
