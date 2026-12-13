# Saber

Entrenador para el **Saber Pro de Psicología**, práctica para **concursos de la CNSC** y el **normograma del psicólogo**, en una sola app. Funciona en el PC y en el celular (instalable), sin internet, con los estilos de tus apps (Sereno, Daylight, Panel, Gatitos, Tinta y Sobrio con sus 12 tonos) en claro, oscuro y negro, y el ajuste de Movimiento (Según el sistema, Completo, Suave o Apagado) compartido con tus otras apps.

**Versión 0.2.0**

## Qué tiene

- **Simulacro completo:** 50 preguntas con el reparto del módulo *Análisis de problemáticas psicológicas* (guía del ICFES 2025-2): 30 de evaluación (60 %) y 20 de intervención (40 %), proporcionales a las evidencias 1.1, 1.2, 1.3, 2.1 y 2.2. Cronometrado (90 minutos por defecto, lo cambias en Ajustes), con mapa de preguntas, marcar para repasar y atajos de teclado (A–D o 1–4, flechas, M). Si cierras la app, el intento queda en pausa y el tiempo no corre.
- **Mini simulacro** de 20 preguntas y **práctica libre** por afirmación, evidencia, contexto (clínico, educativo, organizacional, social, jurídico) o tema, con la corrección al instante.
- **Revisión:** tu respuesta, la correcta, por qué es la correcta, por qué no es cada una de las otras y las normas relacionadas. Desglose por afirmación, evidencia y contexto contra tu meta.
- **Repaso espaciado:** cada pregunta que fallas vuelve hoy y luego a 1, 3, 7, 16 y 35 días mientras la aciertes. Las marcadas con ★ también entran.
- **Concursos de la CNSC:** preguntas funcionales y comportamentales para ICBF y Medicina Legal (más generales de función pública), con o sin tiempo.
- **Normograma:** 80 fichas buscables de la Ley 1090 de 2006, Ley 1616 de 2013, Ley 1098 de 2006, Res. 8430 de 1993, Res. 2764 de 2022 (Mintrabajo, riesgo psicosocial) y Res. 1995 de 1999, cada una con **qué te exige en la práctica**, enlace al texto oficial y notas de vigencia. Guardas tus fichas favoritas.
- **Progreso:** aciertos por afirmación, evidencia, contexto y entidad, temas para reforzar, gráfica de tus simulacros e historial con la revisión de cada intento.

## Sobre las preguntas y las normas

- Las 146 preguntas son **originales**, escritas para practicar el estilo del examen. No copian preguntas liberadas del ICFES ni de la CNSC.
- Las normas se verificaron el 12 de diciembre de 2026 en normogramas oficiales (Procuraduría, Invima, Cancillería). Las fichas son paráfrasis: antes de usar una en un caso real, lee la norma vigente en la fuente enlazada.
- El ICFES no publica un tiempo fijo por módulo y la CNSC fija el puntaje mínimo en cada convocatoria: por eso el tiempo y la meta se ajustan.

## Tema y movimiento

La base común viene de `diseno-apps` (temas.css, apariencia.js, movimiento.js y la letra Plus Jakarta Sans). Para actualizarla, corre `python3 herramientas/copiar.py ../saber-app` desde ese repo. Durante un simulacro la pregunta no se mueve: no hay transiciones ni efectos dentro de la vista del examen.

## Sincronización

Igual que tus otras apps: tu avance se cifra en el dispositivo y se guarda en un repo privado `saber-datos`, con un token fine-grained que solo tenga **Contents: Read and write** sobre ese repo. Lo del celular y lo del PC se suma.

## Para probar

```
npm run probar
```
