// Banco de preguntas ORIGINALES · Saber Pro «Análisis de problemáticas psicológicas» · Afirmación 1 (evaluación)
// Contenido escrito para esta app; no copia ni parafrasea preguntas del ICFES, la CNSC ni bancos comerciales.
export default [
  {
    id: "ev-001",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Objetivo de la evaluación clínica",
    caso: "Una mujer de 34 años es remitida por medicina general de su EPS en Bucaramanga al servicio de psicología. Hace tres meses perdió su empleo y desde entonces duerme mal, ha perdido el apetito y llora con frecuencia. En la orden, el médico escribió: «descartar depresión».",
    enunciado: "¿Cuál debería ser el propósito principal de la evaluación psicológica inicial en este caso?",
    opciones: [
      "Aplicar una batería amplia de personalidad para identificar los rasgos de base que explicarían su vulnerabilidad frente al despido.",
      "Explorar el significado inconsciente de la pérdida del empleo para comprender el origen profundo de los síntomas.",
      "Establecer si los síntomas configuran un cuadro depresivo, su intensidad y su relación con el estresor, para orientar la atención.",
      "Determinar si la paciente está en condiciones de trabajar, para emitir un concepto sobre su capacidad laboral actual."
    ],
    correcta: 2,
    explicacion: "La evaluación debe responder a la demanda concreta de la remisión: precisar si hay un cuadro depresivo, qué tan intenso es y cómo se relaciona con la pérdida del empleo. Ese propósito delimita qué evaluar y con qué técnicas, y permite decidir la intervención y la contra-referencia al médico.",
    porQueNo: [
      "Una batería amplia de personalidad no responde a la pregunta de la remisión y alarga la evaluación sin justificación; evaluar más no es evaluar mejor.",
      "Comprender el significado de la pérdida puede ser útil más adelante, pero no es el propósito de una evaluación inicial pedida para descartar un cuadro depresivo.",
      null,
      "Nadie pidió un concepto de capacidad laboral; además, la paciente está desempleada. Cambiar el objetivo por uno que no se solicitó es un error frecuente de delimitación."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "ev-002",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Autoinformes y diagnóstico",
    caso: "Una mujer de 34 años es remitida por medicina general de su EPS en Bucaramanga al servicio de psicología. Hace tres meses perdió su empleo y desde entonces duerme mal, ha perdido el apetito y llora con frecuencia. En la orden, el médico escribió: «descartar depresión».",
    enunciado: "El psicólogo planea aplicar el Inventario de Depresión de Beck (BDI-II) y, con base en el puntaje, decidir si la paciente tiene o no un trastorno depresivo. ¿Cómo valoras este procedimiento?",
    opciones: [
      "Es insuficiente: el BDI-II estima la intensidad de los síntomas, pero diagnosticar exige una entrevista clínica sobre criterios, curso y deterioro.",
      "Es adecuado: el BDI-II es uno de los inventarios más usados en el mundo y su alta confiabilidad permite diagnosticar sin necesidad de otros procedimientos.",
      "Es inadecuado: los autoinformes carecen de validez en contextos clínicos, por lo que debería reemplazarse por una prueba proyectiva que evite el falseamiento.",
      "Es adecuado si el puntaje se compara con el punto de corte de la versión original, porque así se garantiza la comparación con un estándar internacional."
    ],
    correcta: 0,
    explicacion: "Un inventario de síntomas es una fuente valiosa para cuantificar la intensidad, pero no basta para diagnosticar. El diagnóstico requiere integrar una entrevista clínica (idealmente semiestructurada) que explore criterios, curso, deterioro funcional, riesgo y otras explicaciones posibles de los síntomas.",
    porQueNo: [
      null,
      "La confiabilidad indica consistencia de la medida, no que el instrumento por sí solo sea suficiente para un diagnóstico. Ninguna prueba aislada reemplaza el juicio clínico integrado.",
      "Los autoinformes bien construidos sí tienen evidencia de validez; el problema es usarlos como única fuente. Las proyectivas no son una alternativa más válida para diagnosticar depresión.",
      "Los puntos de corte deben interpretarse con datos de la población en la que se usa la prueba (adaptaciones o baremos locales), y aun así un puntaje no equivale a un diagnóstico."
    ],
    normas: ["ley1090"],
    dificultad: 2
  },
  {
    id: "ev-003",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Conclusiones para la contra-referencia",
    caso: "Una mujer de 34 años es remitida por medicina general de su EPS en Bucaramanga al servicio de psicología. Hace tres meses perdió su empleo y desde entonces duerme mal, ha perdido el apetito y llora con frecuencia. En la orden, el médico escribió: «descartar depresión».",
    enunciado: "Tras la evaluación, el BDI-II muestra síntomas de intensidad moderada; en la entrevista, los síntomas comenzaron después del despido, conserva parcialmente su funcionamiento, no tiene episodios previos y niega ideación suicida. ¿Qué conclusión es la más apropiada para la contra-referencia al médico?",
    opciones: [
      "La paciente presenta un trastorno depresivo mayor de curso crónico que requiere hospitalización y manejo farmacológico inmediato.",
      "La reacción es esperable ante un despido, por lo que no hay un problema clínico que atender y se sugiere cerrar el caso.",
      "La paciente tiene rasgos de personalidad dependiente que explican la intensidad de su reacción emocional frente a la pérdida de su empleo.",
      "Hay síntomas depresivos moderados ligados a la pérdida del empleo, sin riesgo suicida actual; se sugiere intervención psicológica y seguimiento."
    ],
    correcta: 3,
    explicacion: "La conclusión debe ajustarse a lo que la evidencia muestra: intensidad moderada, relación temporal con el estresor, funcionamiento parcialmente conservado y ausencia de riesgo actual. Comunicarla así al médico es útil, prudente y orienta una acción concreta.",
    porQueNo: [
      "Sobreinterpreta la evidencia: tres meses de evolución no es un curso crónico y nada de lo encontrado justifica hospitalización.",
      "Minimiza los hallazgos: que la reacción tenga un desencadenante comprensible no significa que no requiera atención, pues hay síntomas moderados y afectación del funcionamiento.",
      "No se evaluó la personalidad y nada en los datos sustenta ese rasgo; atribuir causas sin evidencia es un error de comunicación de resultados.",
      null
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "ev-004",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Sujetos y fuentes de evaluación",
    caso: "En un colegio público de Soacha, la docente de segundo de primaria remite a la orientadora escolar a un niño de 7 años porque «no se queda quieto, no termina las tareas e interrumpe todo el tiempo». La docente sugiere que «seguramente tiene TDAH».",
    enunciado: "Para delimitar la evaluación, ¿a quiénes debería incluir la orientadora como fuentes de información?",
    opciones: [
      "Solo al niño, mediante pruebas estandarizadas, porque es él quien presenta las dificultades que motivan la remisión.",
      "Al niño, a sus cuidadores y a la docente, porque es necesario saber si las conductas aparecen en varios contextos.",
      "Solo a la docente, porque es quien hizo la remisión y quien observa directamente la conducta en el aula.",
      "Solo a los padres, porque son los representantes legales y conocen la historia del desarrollo del niño."
    ],
    correcta: 1,
    explicacion: "Las dificultades de atención y actividad deben examinarse en más de un contexto y desde varias fuentes. Incluir al niño, la familia y la docente permite triangular la información y evitar conclusiones basadas en la percepción de un solo informante.",
    porQueNo: [
      "Las pruebas al niño aportan, pero no muestran cómo se comporta en casa y en el aula; una sola fuente sesga la evaluación.",
      null,
      "La docente es una fuente clave, pero depender solo de quien remite arriesga confirmar su hipótesis inicial sin contrastarla.",
      "Los padres aportan la historia evolutiva y el comportamiento en casa, pero excluir el aula y al propio niño deja la evaluación incompleta."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "ev-005",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Adecuación del instrumento a la población",
    caso: "En un colegio público de Soacha, la docente de segundo de primaria remite a la orientadora escolar a un niño de 7 años porque «no se queda quieto, no termina las tareas e interrumpe todo el tiempo». La docente sugiere que «seguramente tiene TDAH».",
    enunciado: "La orientadora piensa usar el CBCL (Achenbach) con los padres y su versión para docentes (TRF). Antes de interpretar los puntajes, ¿qué debe verificar sobre estos instrumentos?",
    opciones: [
      "Que haya estudios de adaptación o normas aplicables a niños colombianos o latinoamericanos de esa edad, o declarar esa limitación al interpretar.",
      "Que cuenten con una traducción al español, aunque no haya estudios en la población, ya que el idioma es la principal fuente de sesgo en estos casos.",
      "Que los padres y la docente tengan conocimientos básicos de psicología, porque de lo contrario sus respuestas no serán confiables.",
      "Que sean cuestionarios y no pruebas, porque así pueden aplicarse sin consentimiento informado de los representantes del niño."
    ],
    correcta: 0,
    explicacion: "Interpretar puntajes exige comparar con un grupo de referencia pertinente. Si no hay adaptación o normas para la población, la interpretación debe hacerse con cautela y declararse esa limitación en el informe.",
    porQueNo: [
      null,
      "La traducción es solo un paso: sin estudios de equivalencia, validez y normas en la población, los puntajes pueden interpretarse mal.",
      "Estos cuestionarios están diseñados para informantes sin formación en psicología; lo que importa es que conozcan al niño.",
      "Cualquier procedimiento de evaluación con un menor requiere consentimiento de sus representantes y el asentimiento del niño, sin importar el formato."
    ],
    normas: ["ley1090","ley1098"],
    dificultad: 2
  },
  {
    id: "ev-006",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Comunicación de resultados a docentes",
    caso: "En un colegio público de Soacha, la docente de segundo de primaria remite a la orientadora escolar a un niño de 7 años porque «no se queda quieto, no termina las tareas e interrumpe todo el tiempo». La docente sugiere que «seguramente tiene TDAH».",
    enunciado: "Terminada la evaluación, los datos no son concluyentes y la orientadora remite al niño a su EPS para valoración especializada. Los padres autorizan compartir con la docente lo necesario para apoyar al niño, pero piden reserva sobre su situación familiar. La docente exige «el diagnóstico» para justificar ajustes ante coordinación. ¿Cómo debería actuar la orientadora?",
    opciones: [
      "Entregar a la docente el informe completo, ya que ambas trabajan en la misma institución y comparten el deber de proteger al niño.",
      "Negarse a compartir cualquier información con la docente, porque todo lo obtenido en la evaluación está protegido por el secreto profesional absoluto.",
      "Informar a la docente que el niño tiene TDAH, para que pueda solicitar los ajustes, aunque la evaluación especializada esté pendiente.",
      "Compartir recomendaciones pedagógicas concretas y lo necesario para el manejo en el aula, sin datos familiares ni un diagnóstico no establecido."
    ],
    correcta: 3,
    explicacion: "La confidencialidad no impide compartir información útil cuando hay autorización y una finalidad clara de beneficio para el niño, pero obliga a limitarla a lo necesario. Además, no se puede comunicar un diagnóstico que la evidencia no sustenta.",
    porQueNo: [
      "Trabajar en la misma institución no autoriza a divulgar todo; los padres pidieron reserva y el informe contiene información que la docente no necesita.",
      "Es un exceso de reserva: los padres autorizaron compartir lo necesario y negarse priva al niño de apoyos que lo benefician.",
      "Comunicar un diagnóstico sin evidencia suficiente es una falta ética y puede rotular al niño de forma injustificada.",
      null
    ],
    normas: ["ley1090","ley1098"],
    dificultad: 3
  },
  {
    id: "ev-007",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Objeto de evaluación del riesgo psicosocial",
    caso: "Una empresa de logística en Funza, con unos 300 trabajadores, registra un aumento del ausentismo y quejas por la carga de trabajo en el último semestre. La gerencia contrata a una psicóloga especialista en seguridad y salud en el trabajo para «evaluar el riesgo psicosocial».",
    enunciado: "¿Qué debería constituir el objeto de esta evaluación?",
    opciones: [
      "Los rasgos de personalidad de los trabajadores con más ausencias, para identificar a quienes generan el problema en la empresa.",
      "Los factores de riesgo psicosocial intralaborales y extralaborales y los síntomas de estrés, según los instrumentos adoptados por la normativa.",
      "El nivel de inteligencia general de los trabajadores, para reubicar en cargos menos exigentes a quienes tengan menor capacidad.",
      "La satisfacción de los trabajadores con su salario, porque es el principal motivo de ausentismo en las empresas del sector logístico del país."
    ],
    correcta: 1,
    explicacion: "La evaluación del riesgo psicosocial se centra en las condiciones del trabajo y del entorno que pueden afectar la salud, además de la respuesta de estrés, y no en culpar a individuos. En Colombia se hace con la batería de instrumentos adoptada por la normativa de seguridad y salud en el trabajo.",
    porQueNo: [
      "Desplaza el problema a la persona y deja por fuera las condiciones de trabajo que la normativa obliga a evaluar.",
      null,
      "La inteligencia no es el objeto de una evaluación de riesgo psicosocial y usarla para reubicar no responde a la demanda.",
      "El salario es solo una dimensión posible; suponer de antemano la causa del ausentismo sesga la evaluación."
    ],
    normas: ["res2764"],
    dificultad: 1
  },
  {
    id: "ev-008",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Condiciones de aplicación y confidencialidad",
    caso: "Una empresa de logística en Funza, con unos 300 trabajadores, registra un aumento del ausentismo y quejas por la carga de trabajo en el último semestre. La gerencia contrata a una psicóloga especialista en seguridad y salud en el trabajo para «evaluar el riesgo psicosocial».",
    enunciado: "Para ahorrar tiempo, la gerencia propone aplicar la batería solo a los trabajadores con más incapacidades y hacerlo en presencia de sus jefes inmediatos «para que respondan con seriedad». ¿Cómo valoras esta propuesta?",
    opciones: [
      "Es inadecuada: la presencia de los jefes compromete la confidencialidad y la sinceridad, y evaluar solo a los ausentistas sesga el diagnóstico.",
      "Es adecuada: concentrar la evaluación en quienes más se incapacitan optimiza los recursos y permite intervenir primero donde está el problema real.",
      "Es inadecuada solo por la muestra; la presencia de los jefes es conveniente porque garantiza que los trabajadores contesten todos los ítems.",
      "Es adecuada siempre que cada trabajador firme un consentimiento informado antes de responder en presencia de su jefe inmediato."
    ],
    correcta: 0,
    explicacion: "Las condiciones de aplicación afectan la validez de los resultados: si el trabajador teme consecuencias, responderá de forma defensiva. Además, restringir la muestra a un grupo particular impide describir el riesgo de la organización.",
    porQueNo: [
      null,
      "Seleccionar solo a los ausentistas confunde causa y efecto y no permite conocer las condiciones del conjunto de la empresa.",
      "La presencia del jefe es justamente una amenaza: favorece respuestas de deseabilidad social y rompe la reserva de la información.",
      "El consentimiento no corrige un procedimiento que vulnera la confidencialidad y presiona las respuestas; un consentimiento bajo presión tampoco es libre."
    ],
    normas: ["ley1090","res2764"],
    dificultad: 2
  },
  {
    id: "ev-009",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Entrega de resultados a la organización",
    caso: "Una empresa de logística en Funza, con unos 300 trabajadores, registra un aumento del ausentismo y quejas por la carga de trabajo en el último semestre. La gerencia contrata a una psicóloga especialista en seguridad y salud en el trabajo para «evaluar el riesgo psicosocial».",
    enunciado: "Los resultados muestran riesgo alto en demandas cuantitativas y jornada en el área de bodega, y niveles bajos en las demás áreas. La gerencia pide la lista con los nombres de los trabajadores con estrés alto «para tomar decisiones». ¿Qué debería hacer la psicóloga?",
    opciones: [
      "Entregar la lista con nombres, porque la empresa contrató y pagó la evaluación y tiene derecho a conocer todos los resultados obtenidos.",
      "Entregar la lista reemplazando los nombres por el número de cédula, para que la empresa pueda actuar sin exponer directamente a las personas.",
      "Entregar resultados agregados por área con recomendaciones, y manejar los datos individuales con reserva, solo para orientar atención en salud.",
      "Abstenerse de entregar cualquier resultado a la gerencia, ya que toda la información psicológica de los trabajadores es confidencial."
    ],
    correcta: 2,
    explicacion: "La organización necesita información para intervenir las condiciones de trabajo, y eso se logra con resultados agregados. Los datos individuales son reservados y solo pueden usarse en beneficio del trabajador, por ejemplo para remitirlo o hacerle seguimiento, nunca para decisiones administrativas en su contra.",
    porQueNo: [
      "Pagar la evaluación no da derecho a la información individual; usarla para decisiones de personal podría perjudicar a los trabajadores.",
      "La cédula identifica igual que el nombre; es una seudo-anonimización que no protege la confidencialidad.",
      null,
      "Es un exceso de reserva: los resultados agregados no identifican a nadie y la empresa los necesita para intervenir los factores de riesgo."
    ],
    normas: ["ley1090","res2764"],
    dificultad: 3
  },
  {
    id: "ev-010",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Propósito de una evaluación comunitaria",
    caso: "Una fundación va a trabajar en una vereda de los Montes de María a la que retornaron familias desplazadas por el conflicto armado. Antes de diseñar su programa, contrata a un equipo de psicólogos para hacer una evaluación psicosocial de la comunidad.",
    enunciado: "¿Cuál es el propósito más pertinente para esta evaluación?",
    opciones: [
      "Tamizar casa por casa el trastorno de estrés postraumático, para calcular su prevalencia y definir con ese dato todo el programa.",
      "Evaluar la personalidad de los líderes comunitarios, para identificar quiénes son aptos para coordinar el futuro programa.",
      "Medir el coeficiente intelectual de niños y niñas, para identificar rezagos cognitivos producidos por el desplazamiento.",
      "Identificar con la comunidad sus afectaciones, necesidades y recursos psicosociales, con un enfoque participativo y diferencial."
    ],
    correcta: 3,
    explicacion: "En contextos comunitarios afectados por el conflicto, la evaluación busca comprender el daño psicosocial, pero también los recursos y las redes, con participación de la propia comunidad. Este propósito orienta un programa pertinente y evita patologizar experiencias colectivas.",
    porQueNo: [
      "Reduce la evaluación a un diagnóstico clínico individual y desconoce dimensiones colectivas, recursos y necesidades que el programa debe atender.",
      "Seleccionar líderes por su personalidad no es el propósito solicitado y puede generar tensiones dentro de la comunidad.",
      "El CI no es el objeto pertinente para diseñar un programa psicosocial y supone de antemano un daño cognitivo no demostrado.",
      null
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "ev-011",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Pertinencia cultural de los instrumentos",
    caso: "Una fundación va a trabajar en una vereda de los Montes de María a la que retornaron familias desplazadas por el conflicto armado. Antes de diseñar su programa, contrata a un equipo de psicólogos para hacer una evaluación psicosocial de la comunidad.",
    enunciado: "El equipo propone aplicar un cuestionario autoadministrado de bienestar que fue validado con estudiantes universitarios de Bogotá. ¿Cuál es el principal problema de esta decisión?",
    opciones: [
      "El cuestionario es demasiado corto para captar todas las dimensiones del bienestar y debería sumarse a otros dos cuestionarios.",
      "La población es distinta de la de validación y el formato autoadministrado puede no ser viable ni culturalmente pertinente.",
      "Los cuestionarios no pueden usarse nunca en comunidades, porque todo dato cuantitativo deshumaniza a los participantes.",
      "El costo de imprimir y digitar los cuestionarios es alto, por lo que convendría reemplazarlos por una encuesta telefónica."
    ],
    correcta: 1,
    explicacion: "Un instrumento solo es válido para poblaciones similares a aquellas en que se estudió. En una comunidad rural, con posibles niveles bajos de escolaridad y una experiencia colectiva de violencia, conviene usar técnicas participativas (cartografía social, grupos focales, entrevistas) o adaptar los instrumentos.",
    porQueNo: [
      "Sumar más cuestionarios no resuelve que no estén validados para esta población ni que el formato sea inadecuado.",
      null,
      "Es una generalización: los instrumentos cuantitativos pueden usarse si son pertinentes y están adaptados; el problema aquí es otro.",
      "El costo es secundario; además, la vía telefónica no resuelve la falta de validez del instrumento en esa población."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "ev-012",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Devolución de resultados a la comunidad",
    caso: "Una fundación va a trabajar en una vereda de los Montes de María a la que retornaron familias desplazadas por el conflicto armado. Antes de diseñar su programa, contrata a un equipo de psicólogos para hacer una evaluación psicosocial de la comunidad.",
    enunciado: "Con grupos focales y cartografía social, el equipo encontró desconfianza hacia las instituciones, duelos no elaborados y redes de apoyo vecinal sólidas. ¿Cuál es la forma más adecuada de comunicar estos hallazgos?",
    opciones: [
      "Hacer una devolución en lenguaje claro en una asamblea comunitaria, validar con la comunidad los hallazgos y no exponer relatos identificables.",
      "Enviar únicamente un informe técnico a la fundación, porque es la entidad contratante y la que tomará después todas las decisiones del programa.",
      "Presentar a la comunidad casos individuales con nombres propios, para que los hallazgos resulten cercanos y fáciles de reconocer.",
      "Comunicar que la comunidad presenta un trauma colectivo que requiere tratamiento clínico para todos sus miembros."
    ],
    correcta: 0,
    explicacion: "En la evaluación comunitaria, la devolución es parte del proceso: la comunidad tiene derecho a conocer los resultados y a corregirlos o enriquecerlos. Debe hacerse en un lenguaje comprensible, reconociendo también los recursos y protegiendo la confidencialidad de los participantes.",
    porQueNo: [
      null,
      "Excluir a la comunidad de los resultados refuerza la desconfianza institucional encontrada y desconoce su derecho a la devolución.",
      "Exponer relatos con nombres vulnera la confidencialidad, en un contexto donde además puede haber riesgos para la seguridad de las personas.",
      "Patologiza a la comunidad y sobreinterpreta datos grupales; los hallazgos no muestran que todos requieran tratamiento clínico."
    ],
    normas: ["ley1090"],
    dificultad: 3
  },
  {
    id: "ev-013",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "juridico",
    entidad: null,
    componente: null,
    tema: "Objeto de la valoración en custodia",
    caso: "En una comisaría de familia de Pasto se tramita un desacuerdo sobre la custodia de una niña de 9 años, cuyos padres se separaron hace seis meses. La comisaria solicita al psicólogo del equipo una valoración que la ayude a decidir.",
    enunciado: "¿Qué debería constituir el objeto central de esta valoración psicológica?",
    opciones: [
      "Determinar cuál de los dos padres miente en sus declaraciones, para orientar a la comisaria sobre la credibilidad de cada uno.",
      "Diagnosticar trastornos de personalidad en ambos padres con el MMPI-2, porque ese resultado es el que define quién puede ejercer la custodia.",
      "Las competencias parentales de ambos progenitores, su vínculo con la niña y las necesidades de ella, según la pregunta de la autoridad.",
      "Preguntar únicamente a la niña con quién quiere vivir, para que su respuesta sea la base de la recomendación del psicólogo."
    ],
    correcta: 2,
    explicacion: "En asuntos de custodia, la valoración debe centrarse en la capacidad de cada progenitor para cuidar y responder a las necesidades de la niña, en el vínculo y en la situación de ella, guiada por su interés superior. El objeto se define a partir de la pregunta que formula la autoridad.",
    porQueNo: [
      "Detectar mentiras no es una tarea que el psicólogo pueda resolver con certeza ni es lo que define la custodia.",
      "Un diagnóstico de personalidad no equivale a capacidad parental; el MMPI-2 puede ser una fuente complementaria, no el objeto central.",
      null,
      "La opinión de la niña debe escucharse y considerarse, pero no es la única fuente ni la decisión se reduce a su preferencia."
    ],
    normas: ["ley1098","ley1090"],
    dificultad: 2
  },
  {
    id: "ev-014",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "juridico",
    entidad: null,
    componente: null,
    tema: "Conflicto de rol terapeuta-evaluador",
    caso: "En una comisaría de familia de Pasto se tramita un desacuerdo sobre la custodia de una niña de 9 años, cuyos padres se separaron hace seis meses. La comisaria solicita al psicólogo del equipo una valoración que la ayude a decidir.",
    enunciado: "Se descubre que la psicóloga asignada para la valoración atiende en terapia a la madre desde hace un año en su consulta privada. ¿Cuál es la actuación correcta?",
    opciones: [
      "Hacer la valoración, porque conoce a fondo la historia de la madre y eso le permite un concepto más completo que el de cualquier otro profesional.",
      "Hacer la valoración siempre que evalúe al padre con las mismas pruebas que use con la madre, para garantizar un trato equitativo.",
      "Hacer la valoración si la madre firma un consentimiento en el que autoriza usar la información obtenida en las sesiones de terapia.",
      "Abstenerse de hacer la valoración y que la asuma otro profesional, porque el doble rol compromete la imparcialidad y la relación terapéutica."
    ],
    correcta: 3,
    explicacion: "Ser terapeuta de una de las partes y, a la vez, evaluadora para una autoridad es un conflicto de roles: la alianza terapéutica afecta la imparcialidad y el informe puede dañar la relación terapéutica. Lo correcto es declararse impedida y que otro profesional haga la valoración.",
    porQueNo: [
      "Conocer a fondo a una de las partes es precisamente lo que impide la imparcialidad frente a la otra.",
      "Usar las mismas pruebas no elimina el conflicto de rol; la falta de imparcialidad no es un problema de instrumentos.",
      "El consentimiento de la madre no resuelve el conflicto de intereses ni el desequilibrio frente al padre.",
      null
    ],
    normas: ["ley1090"],
    dificultad: 3
  },
  {
    id: "ev-015",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "juridico",
    entidad: null,
    componente: null,
    tema: "Conclusiones del informe pericial",
    caso: "En una comisaría de familia de Pasto se tramita un desacuerdo sobre la custodia de una niña de 9 años, cuyos padres se separaron hace seis meses. La comisaria solicita al psicólogo del equipo una valoración que la ayude a decidir.",
    enunciado: "La valoración muestra que ambos padres tienen competencias parentales adecuadas; la niña expresa preferencia por vivir con el padre, y en el MMPI-2 la madre presenta una elevación leve y aislada en una escala. ¿Qué conclusión es la más apropiada para el informe?",
    opciones: [
      "La madre no es apta para la custodia, ya que la elevación en el MMPI-2 indica una alteración que puede afectar la crianza de la niña.",
      "Ambos padres son competentes; la preferencia de la niña se pondera con su interés superior, y una elevación aislada no indica incapacidad.",
      "Debe otorgarse la custodia al padre, porque la preferencia expresada por la niña es el criterio decisivo según el derecho a ser escuchada.",
      "El psicólogo debe indicar en el informe la decisión que la comisaria tiene que adoptar, porque es quien conoce los aspectos psicológicos del caso."
    ],
    correcta: 1,
    explicacion: "La conclusión debe integrar todas las fuentes sin sobredimensionar un dato aislado. El informe aporta elementos técnicos a la autoridad, que es quien decide; la voz de la niña se tiene en cuenta, pero se pondera con su interés superior.",
    porQueNo: [
      "Sobreinterpreta un dato aislado de una sola prueba, que contradice el resto de la evidencia sobre las competencias de la madre.",
      null,
      "Escuchar a la niña es un derecho, pero su preferencia no es por sí sola el criterio decisivo; debe valorarse con el resto de la evidencia.",
      "El psicólogo aporta un concepto técnico; la decisión jurídica corresponde a la autoridad competente, no al perito."
    ],
    normas: ["ley1098","ley1090"],
    dificultad: 3
  },
  {
    id: "ev-016",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Atributo a evaluar en quejas de memoria",
    caso: "Un hombre de 72 años, que trabajó como agricultor en Boyacá y estudió hasta tercero de primaria, consulta con su hija porque desde hace un año olvida citas, repite preguntas y se ha perdido dos veces en el pueblo. El neurólogo de la EPS solicita una evaluación psicológica.",
    enunciado: "¿Qué atributos deberían ser el foco de la evaluación?",
    opciones: [
      "Las funciones cognitivas (memoria, atención, lenguaje, funciones ejecutivas) y su repercusión en las actividades de la vida diaria.",
      "Los rasgos de personalidad del paciente, para establecer si su forma de ser explica los olvidos que la familia ha notado recientemente.",
      "La inteligencia emocional del paciente, para saber si maneja de forma adecuada la frustración ante sus fallas de memoria.",
      "Los estilos de afrontamiento de la hija, porque su preocupación podría estar exagerando la magnitud de las dificultades."
    ],
    correcta: 0,
    explicacion: "Las quejas de memoria y la desorientación en un adulto mayor plantean la pregunta por un posible deterioro cognitivo. Por eso se evalúan los dominios cognitivos y la funcionalidad cotidiana, que son claves para diferenciar entre envejecimiento normal, deterioro leve y demencia.",
    porQueNo: [
      null,
      "La personalidad no explica olvidos y desorientación de aparición reciente; evaluarla no responde a la pregunta del neurólogo.",
      "Puede haber reacciones emocionales, pero no son el foco de una evaluación pedida por fallas de memoria.",
      "Suponer que la hija exagera desvía la evaluación del paciente, cuando los episodios descritos son indicadores de alarma."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "ev-017",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Escolaridad y puntos de corte",
    caso: "Un hombre de 72 años, que trabajó como agricultor en Boyacá y estudió hasta tercero de primaria, consulta con su hija porque desde hace un año olvida citas, repite preguntas y se ha perdido dos veces en el pueblo. El neurólogo de la EPS solicita una evaluación psicológica.",
    enunciado: "La psicóloga aplica una prueba breve de tamizaje cognitivo (como el MoCA) e interpreta el puntaje con el punto de corte general publicado, sin ajustarlo. ¿Qué limitación tiene este procedimiento?",
    opciones: [
      "Ninguna, porque los puntos de corte de las pruebas de tamizaje son universales y se aplican igual a cualquier persona adulta.",
      "Que las pruebas de tamizaje no sirven en adultos mayores y debería haberse aplicado una prueba proyectiva de memoria.",
      "Que ignora la baja escolaridad, que puede bajar el puntaje y dar falsos positivos si no se usan normas ajustadas por edad y educación.",
      "Que la prueba debió aplicarse a la hija, porque en adultos mayores la información del familiar reemplaza la evaluación directa del paciente."
    ],
    correcta: 2,
    explicacion: "El rendimiento en las pruebas cognitivas depende de la edad y la escolaridad. Con pocos años de estudio, un punto de corte general puede clasificar como deterioro un desempeño esperable, por eso se usan normas ajustadas y se complementa con otras fuentes.",
    porQueNo: [
      "Los puntos de corte no son universales: varían según la población, la edad y la escolaridad de quienes conformaron la muestra normativa.",
      "Las pruebas de tamizaje sí son útiles en adultos mayores, y no existen pruebas proyectivas válidas para evaluar la memoria.",
      null,
      "El informe del familiar es una fuente valiosa y complementaria, pero no reemplaza la evaluación directa del paciente."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "ev-018",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Alcance de un tamizaje",
    caso: "Un hombre de 72 años, que trabajó como agricultor en Boyacá y estudió hasta tercero de primaria, consulta con su hija porque desde hace un año olvida citas, repite preguntas y se ha perdido dos veces en el pueblo. El neurólogo de la EPS solicita una evaluación psicológica.",
    enunciado: "El tamizaje, interpretado con normas ajustadas, resulta positivo, con mayor dificultad en memoria. Aún no se ha evaluado de forma sistemática la funcionalidad. La hija pregunta: «¿Entonces mi papá tiene Alzheimer?». ¿Cuál es la respuesta más adecuada?",
    opciones: [
      "Confirmar que se trata de Alzheimer, porque el tamizaje positivo con fallas de memoria es el patrón típico de esa enfermedad.",
      "Explicar que hay dificultades de memoria que requieren estudios complementarios y que un tamizaje no permite diagnosticar una enfermedad.",
      "Tranquilizarla diciendo que los olvidos son normales a esa edad y que no hay razones para preocuparse por ahora.",
      "Decirle que esa pregunta solo puede responderla el neurólogo y terminar la sesión sin explicarle los resultados obtenidos."
    ],
    correcta: 1,
    explicacion: "Un tamizaje indica la necesidad de profundizar, no un diagnóstico. La familia tiene derecho a recibir una explicación comprensible de lo encontrado y de los pasos siguientes, sin alarmar con conclusiones que la evidencia no permite ni minimizar hallazgos relevantes.",
    porQueNo: [
      "Un tamizaje no identifica una enfermedad específica; afirmar un diagnóstico sin evidencia suficiente es una falta grave.",
      null,
      "Contradice los hallazgos: el tamizaje fue positivo y los episodios de desorientación ameritan estudio.",
      "La devolución de los resultados de la evaluación psicológica es responsabilidad de la psicóloga; puede remitir al neurólogo, pero debe explicar lo que encontró."
    ],
    normas: ["ley1090"],
    dificultad: 2
  },
  {
    id: "ev-019",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Consentimiento, asentimiento y competencia",
    caso: "Un estudiante de último semestre de psicología hace su práctica en un colegio de Ibagué. Para «practicar» la aplicación, quiere administrar el WISC-V a varios niños de tercero durante el recreo, sin avisar a los padres y sin que su supervisor esté enterado.",
    enunciado: "¿Qué condiciones se requieren para que este procedimiento sea éticamente aceptable?",
    opciones: [
      "Basta con la autorización escrita del rector, porque los niños están bajo la custodia del colegio durante la jornada escolar.",
      "Puede hacerlo sin más requisitos si no entrega resultados a nadie, ya que en ese caso no hay ningún riesgo para los niños.",
      "Puede hacerlo si usa protocolos fotocopiados, pues así no gasta el material original de la institución ni perjudica a los niños evaluados.",
      "Un propósito justificado, consentimiento de los padres, asentimiento de los niños y supervisión de un psicólogo formado en la prueba."
    ],
    correcta: 3,
    explicacion: "Toda evaluación de menores requiere una finalidad legítima, el consentimiento de sus representantes legales y el asentimiento del niño. Además, quien aplica una prueba debe tener la formación necesaria; un practicante debe hacerlo bajo supervisión.",
    porQueNo: [
      "El rector no reemplaza el consentimiento de los padres ni el asentimiento de los niños para una evaluación psicológica.",
      "No entregar resultados no elimina la necesidad de consentimiento ni justifica evaluar sin un propósito y sin supervisión.",
      "Fotocopiar protocolos de una prueba comercial no es aceptable y no resuelve los problemas de consentimiento y supervisión.",
      null
    ],
    normas: ["ley1090","ley1098"],
    dificultad: 1
  },
  {
    id: "ev-020",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Selección de personal: qué evaluar",
    caso: "Una cooperativa financiera de Manizales va a contratar cuatro cajeros. El gerente pide a la psicóloga de talento humano que aplique el test del dibujo de la figura humana a los candidatos, porque «revela cómo es la persona en el fondo», y que con ese resultado escoja a los mejores.",
    enunciado: "¿Cuál es el primer paso para definir qué evaluar en este proceso de selección?",
    opciones: [
      "Aplicar el dibujo de la figura humana como pide el gerente, porque las técnicas proyectivas permiten conocer la personalidad profunda del candidato.",
      "Aplicar una prueba de inteligencia general a todos los candidatos y escoger a los cuatro que obtengan los puntajes más altos.",
      "Definir, a partir del análisis del cargo, las competencias requeridas y elegir técnicas con evidencia de validez para predecir ese desempeño.",
      "Revisar las referencias laborales de los candidatos, porque el comportamiento pasado es el mejor predictor del desempeño futuro."
    ],
    correcta: 2,
    explicacion: "En selección, el objeto de evaluación se deriva del análisis del puesto: qué conocimientos, habilidades y comportamientos exige el cargo. A partir de ahí se eligen técnicas con evidencia de validez para predecir el desempeño, como entrevistas estructuradas por competencias o pruebas de aptitud.",
    porQueNo: [
      "Las técnicas proyectivas tienen evidencia débil de validez para predecir desempeño laboral y no deben ser la base de una decisión de selección.",
      "Elegir un instrumento antes de definir las competencias del cargo invierte el orden; la inteligencia puede ser relevante, pero no es el único criterio.",
      null,
      "Las referencias pueden complementar, pero no reemplazan la definición de lo que se va a evaluar ni una evaluación sistemática."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "ev-021",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Generalización según el muestreo",
    caso: "Una corporación juvenil de Medellín quiere diseñar un programa de prevención del consumo de sustancias en un barrio de la comuna 13. Una psicóloga aplica una encuesta a 40 jóvenes que encontró una tarde en la cancha del barrio; el 30 % reporta consumo ocasional de marihuana.",
    enunciado: "¿Qué conclusión se puede sostener con estos datos?",
    opciones: [
      "Que en ese grupo de jóvenes encuestados hay consumo ocasional, pero el dato no puede generalizarse a todos los jóvenes del barrio.",
      "Que el 30 % de los jóvenes del barrio consume marihuana de manera ocasional y que el programa debe dirigirse a ellos.",
      "Que el consumo en el barrio es bajo, porque la mayoría de los jóvenes encuestados no reporta consumo de sustancias.",
      "Que la encuesta no sirve para nada, porque con solo 40 personas no se puede obtener ninguna información útil para diseñar el programa."
    ],
    correcta: 0,
    explicacion: "Una muestra por conveniencia describe a quienes respondieron, pero no representa a la población. Los datos sirven como indicio para orientar el trabajo, siempre que se reconozca que no pueden extenderse a todo el barrio.",
    porQueNo: [
      null,
      "Generaliza indebidamente: los jóvenes de la cancha no representan necesariamente a todos los del barrio.",
      "También generaliza, y además interpreta el dato de forma sesgada; un 30 % de consumo en el grupo no permite concluir que el consumo sea bajo.",
      "Descarta por completo una información útil; la limitación está en la generalización, no en que los datos carezcan de valor descriptivo."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "ev-022",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "juridico",
    entidad: null,
    componente: null,
    tema: "Valoración del riesgo de violencia",
    caso: "En un establecimiento penitenciario de Cómbita, un juez de ejecución de penas pide un concepto psicológico sobre el riesgo de conductas violentas de un interno que solicita un beneficio administrativo. El psicólogo del establecimiento planea basarse en una única entrevista abierta con el interno.",
    enunciado: "¿Cómo valoras el procedimiento que planea seguir el psicólogo?",
    opciones: [
      "Es suficiente si el psicólogo tiene experiencia, porque el juicio clínico no estructurado es la forma más precisa de predecir la violencia.",
      "Es insuficiente: conviene usar una guía estructurada de valoración del riesgo, revisar el expediente y contrastar varias fuentes de información.",
      "Es insuficiente: debería aplicarse el test de Rorschach, porque permite identificar impulsos agresivos que el interno ocultaría en la entrevista.",
      "Es suficiente si se complementa con un autoinforme del interno sobre su conducta, ya que él es quien mejor conoce sus propios riesgos."
    ],
    correcta: 1,
    explicacion: "La valoración del riesgo de violencia es más confiable cuando se apoya en guías de juicio profesional estructurado (por ejemplo, el HCR-20, si se tiene la formación para usarlo), en la revisión de antecedentes del expediente y en varias fuentes. Una única entrevista abierta es vulnerable a sesgos y a la manipulación del evaluado.",
    porQueNo: [
      "La investigación muestra que el juicio no estructurado es menos preciso que los enfoques estructurados para valorar el riesgo de violencia.",
      null,
      "No hay evidencia sólida de que una prueba proyectiva prediga conductas violentas; no es un instrumento adecuado para este propósito.",
      "En un contexto en el que el interno busca un beneficio, su autoinforme es especialmente vulnerable al falseamiento y no puede ser la fuente principal."
    ],
    normas: ["ley1090"],
    dificultad: 2
  },
  {
    id: "ev-023",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Prioridad: valoración del riesgo suicida",
    caso: "Una adolescente de 15 años llega a urgencias de un hospital de Cali acompañada por su madre, con cortes superficiales recientes en los antebrazos. Es la primera vez que consulta. El médico de turno solicita valoración por psicología antes de definir el egreso.",
    enunciado: "¿Cuál debería ser el propósito prioritario de esta primera evaluación psicológica?",
    opciones: [
      "Aplicar una batería completa de personalidad para identificar los rasgos que explican la conducta autolesiva de la adolescente.",
      "Explorar a profundidad la dinámica familiar, para planear desde esta primera sesión una terapia familiar de largo plazo.",
      "Determinar si la adolescente se autolesiona para llamar la atención, y así evitar que se refuerce esa conducta con la consulta.",
      "Valorar el riesgo suicida actual y los factores de protección, para decidir el nivel de atención y las medidas de protección."
    ],
    correcta: 3,
    explicacion: "Ante una conducta autolesiva en urgencias, la primera pregunta es si hay riesgo para la vida y qué recursos protegen a la adolescente. Esa valoración define si puede egresar, con qué medidas, qué remisiones hacer y cómo involucrar a la familia.",
    porQueNo: [
      "Una batería de personalidad no responde a la urgencia ni a la decisión que hay que tomar en ese momento sobre la seguridad de la adolescente.",
      "La dinámica familiar importa, pero planear una terapia de largo plazo no es la prioridad cuando aún no se ha valorado el riesgo.",
      "Partir de que «busca atención» minimiza la conducta y es un error peligroso; toda autolesión requiere valorar el riesgo.",
      null
    ],
    normas: ["ley1616","ley1098"],
    dificultad: 2
  },
  {
    id: "ev-024",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Límites de la confidencialidad con menores",
    caso: "Una adolescente de 15 años llega a urgencias de un hospital de Cali acompañada por su madre, con cortes superficiales recientes en los antebrazos. Es la primera vez que consulta. El médico de turno solicita valoración por psicología antes de definir el egreso.",
    enunciado: "En la entrevista a solas, la adolescente cuenta que ha pensado en quitarse la vida y que tiene un plan, y le pide a la psicóloga que no le diga nada a su madre. ¿Qué debería hacer la psicóloga?",
    opciones: [
      "Guardar el secreto, porque romper la confidencialidad destruiría la confianza de la adolescente y la alejaría de cualquier tratamiento.",
      "Informar de inmediato a la madre, a las directivas del colegio y a la EPS con todos los detalles de la entrevista, para que nadie omita medidas.",
      "Explicarle que, por el riesgo para su vida, debe informar a su madre lo necesario para protegerla, y acordar con ella cómo hacerlo.",
      "Esperar a la próxima cita para ver si la ideación persiste, y solo entonces decidir si es necesario informar a la madre de la adolescente."
    ],
    correcta: 2,
    explicacion: "La confidencialidad tiene límites cuando hay un riesgo serio para la vida de la persona, y más aún si es menor de edad. Lo adecuado es comunicar a los cuidadores la información necesaria para protegerla, explicándole a la adolescente por qué y haciéndola partícipe de cómo se hará.",
    porQueNo: [
      "Un riesgo suicida con plan es un límite claro de la confidencialidad; callar expone la vida de la adolescente.",
      "Romper la confidencialidad no autoriza a divulgar todo a todos; se comparte solo lo necesario con quienes deben protegerla.",
      null,
      "Con ideación y plan, aplazar la decisión deja a la adolescente sin protección; el riesgo exige actuar en ese momento."
    ],
    normas: ["ley1090","ley1098","ley1616"],
    dificultad: 3
  },
  {
    id: "ev-025",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Registro en la historia clínica",
    caso: "Una adolescente de 15 años llega a urgencias de un hospital de Cali acompañada por su madre, con cortes superficiales recientes en los antebrazos. Es la primera vez que consulta. El médico de turno solicita valoración por psicología antes de definir el egreso.",
    enunciado: "Terminada la valoración, la psicóloga debe registrar la atención en la historia clínica. ¿Qué registro es el más adecuado?",
    opciones: [
      "Los hallazgos relevantes, las fuentes consultadas, el nivel de riesgo estimado y las decisiones tomadas, en lenguaje técnico claro y preciso.",
      "Solo la impresión diagnóstica, porque los detalles de la entrevista son confidenciales y no deben quedar consignados en la historia clínica.",
      "La transcripción literal de todo lo dicho por la adolescente y la madre, para que no se pierda ningún detalle de la conversación.",
      "Las impresiones personales de la psicóloga sobre el estilo de crianza de la madre, para que los demás profesionales estén alerta."
    ],
    correcta: 0,
    explicacion: "La historia clínica es un documento reservado que debe permitir la continuidad de la atención. Por eso se registra lo pertinente: hallazgos, fuentes, valoración del riesgo, conducta y remisiones, con precisión y sin juicios no sustentados.",
    porQueNo: [
      null,
      "La historia clínica ya es un documento reservado; registrar solo la impresión diagnóstica impide la continuidad de la atención y no justifica las decisiones.",
      "La transcripción literal no es necesaria ni útil; el registro debe ser pertinente y organizado, no exhaustivo.",
      "Las opiniones personales sin sustento no tienen lugar en la historia clínica y pueden perjudicar a la familia."
    ],
    normas: ["res1995","ley1090"],
    dificultad: 2
  },
  {
    id: "ev-026",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Diversidad lingüística y objeto de evaluación",
    caso: "En una institución educativa de un resguardo indígena del norte del Cauca, la mayoría de los niños habla nasa yuwe en casa. La secretaría de educación reporta bajos resultados de lectura en tercero y pide a una psicóloga evaluar «dificultades de aprendizaje» en ese grado.",
    enunciado: "Al definir el objeto de la evaluación, ¿qué debería tener en cuenta la psicóloga en primer lugar?",
    opciones: [
      "Que debe aplicar el WISC-V en español a todo el grado, para identificar a los niños que pueden tener discapacidad intelectual.",
      "Que debe distinguir entre dificultades de aprendizaje y barreras lingüísticas o pedagógicas, con participación de la comunidad educativa.",
      "Que basta con evaluar a los cinco niños con peores resultados, porque en ellos se concentran las dificultades de aprendizaje del grupo.",
      "Que el objeto debe ser solo la metodología de la docente, ya que los bajos resultados de un grado completo son siempre un problema de enseñanza."
    ],
    correcta: 1,
    explicacion: "Un bajo desempeño lector en niños cuya lengua materna no es el español puede deberse a barreras lingüísticas, curriculares o de contexto, y no a un trastorno. Definir bien el objeto exige considerar la lengua, la cultura y la escolarización, y hacerlo de la mano de la comunidad.",
    porQueNo: [
      "Aplicar una prueba en una lengua que no es la materna y sin normas para esa población puede rotular como discapacidad lo que es una barrera lingüística.",
      null,
      "Seleccionar solo a los de peor rendimiento parte de que el problema es individual, sin examinar si es un fenómeno del grupo y del contexto.",
      "Atribuirlo de antemano a la docente es otra conclusión sin evidencia; la metodología es un factor posible, no el único objeto."
    ],
    normas: ["ley1098"],
    dificultad: 3
  },
  {
    id: "ev-027",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Baremos de otra población",
    caso: "En una institución educativa de un resguardo indígena del norte del Cauca, la mayoría de los niños habla nasa yuwe en casa. La secretaría de educación reporta bajos resultados de lectura en tercero y pide a una psicóloga evaluar «dificultades de aprendizaje» en ese grado.",
    enunciado: "La psicóloga planea usar una prueba de lectura con baremos de niños españoles monolingües y clasificar como «dislexia» a quienes queden por debajo del percentil 10. ¿Cómo valoras esta decisión?",
    opciones: [
      "Es adecuada, porque la prueba está en español y evalúa los mismos procesos lectores que se enseñan en los colegios colombianos.",
      "Es adecuada si la prueba se aplica en grupo, ya que así se reduce la ansiedad de los niños y se obtienen resultados más confiables.",
      "Es adecuada si se baja el punto de corte al percentil 5, porque así se compensa la diferencia entre la población española y la colombiana.",
      "Es inadecuada: las normas no representan a esta población y clasificar con ellas puede confundir barreras lingüísticas con un trastorno."
    ],
    correcta: 3,
    explicacion: "Los baremos solo permiten interpretar puntajes si el grupo normativo se parece a la persona evaluada. Con niños bilingües en contexto rural indígena, esas normas no son pertinentes; conviene usar observación, tareas contextualizadas y evaluación basada en el currículo, e interpretar con cautela.",
    porQueNo: [
      "Compartir el idioma no basta: la población normativa difiere en lengua materna, contexto y escolarización.",
      "Aplicar en grupo no corrige la falta de normas pertinentes y además puede reducir la calidad de la información individual.",
      "Mover el punto de corte de forma arbitraria no es un ajuste válido; no existe evidencia de que ese corte funcione en esta población.",
      null
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "ev-028",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Sujetos de evaluación en rotación de personal",
    caso: "Un call center de Barranquilla pierde a casi la mitad de sus asesores antes de cumplir tres meses de contratados. La gerencia pide a la psicóloga organizacional identificar las causas de esta rotación temprana.",
    enunciado: "¿A quiénes debería incluir la psicóloga como fuentes de información?",
    opciones: [
      "Solo a los asesores que llevan más de un año, porque ellos lograron adaptarse y pueden explicar qué hace falta para quedarse.",
      "Solo a los gerentes y directivos, porque son quienes conocen las políticas de la empresa y las razones de los despidos.",
      "A asesores que se retiraron, asesores actuales y supervisores, para contrastar distintas perspectivas sobre la experiencia de trabajo.",
      "Solo a los nuevos candidatos en proceso de selección, para detectar desde el inicio quiénes tienen más probabilidad de renunciar pronto."
    ],
    correcta: 2,
    explicacion: "Para entender por qué la gente se va, es indispensable escuchar a quienes se fueron (por ejemplo, con entrevistas de salida), a quienes siguen y a quienes los supervisan. Combinar fuentes permite contrastar versiones y evita conclusiones parciales.",
    porQueNo: [
      "Los que se quedan son un grupo seleccionado; excluir a quienes renunciaron deja por fuera la información más directa sobre las causas.",
      "La perspectiva directiva es útil, pero por sí sola no muestra la experiencia de los asesores que se retiran.",
      null,
      "Desplaza el problema a la selección y supone que la causa está en los candidatos, sin evaluar las condiciones del trabajo."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "ev-029",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Cuestionarios elaborados ad hoc",
    caso: "Un call center de Barranquilla pierde a casi la mitad de sus asesores antes de cumplir tres meses de contratados. La gerencia pide a la psicóloga organizacional identificar las causas de esta rotación temprana.",
    enunciado: "Por falta de tiempo, la psicóloga redacta en una tarde un cuestionario de clima de diez preguntas, lo aplica a toda la planta y presenta los porcentajes como diagnóstico definitivo. ¿Cuál es la principal debilidad de este procedimiento?",
    opciones: [
      "Que el cuestionario no fue piloteado ni se examinó su confiabilidad y validez, por lo que no se sabe si mide lo que pretende.",
      "Que un cuestionario de solo diez preguntas es demasiado breve, y cualquier instrumento de clima debe tener más de cien ítems.",
      "Que los cuestionarios de clima requieren aprobación previa del Ministerio del Trabajo para poder aplicarse en una empresa.",
      "Que debió aplicarse solo a una parte de la planta, porque aplicar un cuestionario a todos los trabajadores genera sesgos."
    ],
    correcta: 0,
    explicacion: "Un instrumento hecho a la medida puede ser útil, pero antes de basar conclusiones en él hay que pilotearlo y revisar sus propiedades (claridad, consistencia, relación con lo que se quiere medir). Sin eso, los resultados deben presentarse como exploratorios.",
    porQueNo: [
      null,
      "La calidad de un instrumento no depende de tener muchos ítems; una escala breve puede ser válida si se construyó y verificó adecuadamente.",
      "No existe tal requisito general; confunde la regulación de la batería de riesgo psicosocial con cualquier encuesta de clima.",
      "Aplicar a toda la planta no genera sesgo; al contrario, evita los problemas de una muestra mal seleccionada."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "ev-030",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Correlación no es causalidad",
    caso: "Un call center de Barranquilla pierde a casi la mitad de sus asesores antes de cumplir tres meses de contratados. La gerencia pide a la psicóloga organizacional identificar las causas de esta rotación temprana.",
    enunciado: "Con un instrumento ya validado, la psicóloga encuentra una correlación positiva moderada (r = 0,45) entre las horas extra trabajadas y la intención de renunciar. La gerencia concluye: «Las horas extra causan la rotación». ¿Qué conclusión es la correcta?",
    opciones: [
      "La gerencia tiene razón, porque una correlación positiva y estadísticamente significativa demuestra que una variable produce la otra.",
      "La relación es irrelevante, porque solo las correlaciones mayores a 0,80 tienen algún significado práctico en una organización.",
      "El 45 % de la intención de renunciar se explica por las horas extra, por lo que reducirlas resolvería casi la mitad del problema.",
      "Hay una asociación entre ambas variables, pero un estudio correlacional no prueba causalidad y pueden intervenir otros factores."
    ],
    correcta: 3,
    explicacion: "Una correlación indica que dos variables varían juntas, no que una cause la otra: puede haber terceras variables (por ejemplo, el tipo de campaña o el estilo del supervisor) o una relación inversa. Lo correcto es reportar la asociación y sugerir cómo explorarla o intervenirla con seguimiento.",
    porQueNo: [
      "La significancia estadística indica que es poco probable que la asociación sea azarosa, no que haya una relación causal.",
      "Una correlación moderada puede ser relevante en la práctica; no existe un umbral de 0,80 para que tenga significado.",
      "Confunde r con la proporción de varianza explicada (que sería r², cerca del 20 %) y, además, asume causalidad.",
      null
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "ev-031",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Uso indebido de la evaluación en quejas de acoso",
    caso: "En una empresa de alimentos de Bogotá, una trabajadora presenta ante el comité de convivencia laboral una queja por presunto acoso de su jefe. El director de talento humano le pide a la psicóloga de la empresa que evalúe a la trabajadora «para ver si tiene algún trastorno que la haga sentirse perseguida».",
    enunciado: "¿Cómo debería delimitar la psicóloga su participación en este caso?",
    opciones: [
      "No evaluar a la denunciante para desacreditarla; su aporte es valorar las condiciones laborales y, con consentimiento, la afectación en salud.",
      "Aplicar el MMPI-2 a la trabajadora para descartar rasgos paranoides, porque así el comité podrá determinar con certeza si la queja es fundada.",
      "Aplicar pruebas proyectivas al jefe señalado para establecer si tiene rasgos agresivos que confirmen la conducta de acoso.",
      "Organizar una entrevista conjunta entre la trabajadora y el jefe, y evaluar cuál de los dos muestra mayor coherencia en su relato."
    ],
    correcta: 0,
    explicacion: "Usar una evaluación psicológica para desacreditar a quien denuncia desvía el propósito de la evaluación y puede causar daño. La psicóloga debe aclarar su rol, centrarse en las condiciones y relaciones laborales y, si procede, en la afectación de la salud, siempre con consentimiento y sin asumir funciones que le corresponden al comité.",
    porQueNo: [
      null,
      "Ningún perfil de personalidad determina si una queja de acoso es fundada; además, la solicitud tiene un propósito que puede perjudicar a la trabajadora.",
      "Las proyectivas no permiten establecer si ocurrió una conducta; esa determinación no es una tarea de evaluación psicológica.",
      "La confrontación directa puede revictimizar y la coherencia del relato no es un criterio válido para establecer quién dice la verdad."
    ],
    normas: ["ley1090"],
    dificultad: 3
  },
  {
    id: "ev-032",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Aplicación virtual de instrumentos",
    caso: "Una empresa de software de Medellín, con todo su personal en teletrabajo, quiere conocer el nivel de desgaste profesional de sus desarrolladores. La psicóloga propone aplicar el Inventario de Burnout de Maslach por medio de un formulario en línea.",
    enunciado: "¿Qué aspecto debe asegurar la psicóloga para que esta aplicación sea técnica y éticamente adecuada?",
    opciones: [
      "Ninguno adicional, porque los formularios en línea son anónimos por definición y por eso no requieren consentimiento informado de los trabajadores.",
      "Usar cualquier versión del inventario disponible en internet, ya que todas las traducciones al español son equivalentes.",
      "Usar una versión con evidencia psicométrica en trabajadores hispanohablantes, obtener consentimiento y proteger el acceso a los datos.",
      "Convertir las opciones de respuesta en sí o no, para que el formulario sea más rápido y los trabajadores lo terminen."
    ],
    correcta: 2,
    explicacion: "La aplicación virtual no exime de los requisitos de una evaluación: instrumento con evidencia en la población, consentimiento informado y resguardo de la información. Además, hay que cuidar que la plataforma no permita identificar respuestas ni dé acceso a terceros.",
    porQueNo: [
      "Un formulario en línea no es anónimo por sí mismo (puede registrar correos o direcciones) y el consentimiento sigue siendo necesario.",
      "Las traducciones no son equivalentes por defecto; usar versiones sin evidencia afecta la validez de los resultados.",
      null,
      "Cambiar el formato de respuesta altera el instrumento, de modo que ya no se pueden usar sus normas ni su evidencia de validez."
    ],
    normas: ["ley1090"],
    dificultad: 2
  },
  {
    id: "ev-033",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Evitar la revictimización",
    caso: "Una mujer de 41 años, víctima de violencia sexual en el marco del conflicto armado en el Putumayo, llega a un programa de atención psicosocial a víctimas. En la primera sesión, el psicólogo le pide que relate con detalle los hechos «para evaluar la magnitud del trauma».",
    enunciado: "¿Cómo valoras el procedimiento del psicólogo?",
    opciones: [
      "Es adecuado, porque sin conocer cada detalle de lo ocurrido no es posible valorar la magnitud del daño psicológico.",
      "Es inadecuado: puede revictimizarla; debe priorizar su seguridad, explicar el proceso y valorar las afectaciones actuales a su ritmo.",
      "Es adecuado si la sesión se graba, porque así la mujer no tendrá que repetir su relato ante otras instituciones del Estado más adelante.",
      "Es inadecuado solo porque debió aplicar primero una prueba de personalidad para conocer su estilo de afrontamiento."
    ],
    correcta: 1,
    explicacion: "En la atención a víctimas, exigir el relato detallado de los hechos puede reactivar el sufrimiento y no es necesario para valorar las afectaciones. La evaluación debe tener enfoque de género y psicosocial, construir confianza, respetar los tiempos de la persona y centrarse en su situación actual y sus recursos.",
    porQueNo: [
      "La magnitud del daño se valora por las afectaciones actuales y el funcionamiento, no por el detalle del relato de los hechos.",
      null,
      "Grabar sin un propósito claro y sin consentimiento no corrige la revictimización y añade riesgos a su intimidad.",
      "Una prueba de personalidad no es el paso previo pertinente y no resuelve el problema de fondo del procedimiento."
    ],
    normas: ["ley1090"],
    dificultad: 2
  },
  {
    id: "ev-034",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Sujetos en una evaluación de convivencia",
    caso: "En un barrio de Cúcuta ha llegado en los últimos años un número importante de familias migrantes venezolanas. La alcaldía reporta tensiones crecientes entre vecinos y encarga a un equipo psicosocial evaluar la situación de convivencia antes de intervenir.",
    enunciado: "¿A quiénes debería incluir la evaluación?",
    opciones: [
      "Solo a las familias migrantes, porque son el grupo que llegó al barrio y cuya integración es necesario evaluar.",
      "Solo a la policía del cuadrante, porque tiene los registros de riñas y es la fuente más objetiva sobre la convivencia.",
      "Solo a los líderes de la junta de acción comunal, porque representan a todo el barrio y conocen sus problemas.",
      "A familias migrantes y de la población de acogida, a líderes comunitarios y a instituciones presentes en el barrio."
    ],
    correcta: 3,
    explicacion: "La convivencia es un fenómeno relacional: involucra a quienes llegan y a quienes los reciben. Incluir a ambos grupos, a líderes y a instituciones permite comprender la situación desde varias perspectivas y evita responsabilizar a un solo grupo.",
    porQueNo: [
      "Centrarse solo en los migrantes los convierte en «el problema» y deja por fuera las actitudes y prácticas de la población receptora.",
      "Los registros policiales son una fuente útil pero parcial, y no recogen percepciones, relaciones ni recursos de convivencia.",
      "Los líderes aportan, pero no necesariamente representan las experiencias de todos, en especial de los recién llegados.",
      null
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "ev-035",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Distinguir percepciones de hechos",
    caso: "En un barrio de Cúcuta ha llegado en los últimos años un número importante de familias migrantes venezolanas. La alcaldía reporta tensiones crecientes entre vecinos y encarga a un equipo psicosocial evaluar la situación de convivencia antes de intervenir.",
    enunciado: "En las entrevistas, muchos residentes atribuyen la inseguridad del barrio a los migrantes, pero los registros institucionales no muestran un aumento de delitos asociado a su llegada. ¿Cómo debería presentarse este hallazgo en el informe?",
    opciones: [
      "Concluir que la llegada de migrantes aumentó la inseguridad, porque así lo percibe la mayoría de los residentes entrevistados.",
      "Omitir las percepciones de los residentes, porque se trata de prejuicios que no aportan información válida para la evaluación.",
      "Reportar que existe una percepción de inseguridad atribuida a los migrantes que los registros no respaldan, y que es un foco para intervenir.",
      "Incluir las declaraciones textuales con los nombres de los residentes, para que la alcaldía sepa quiénes tienen actitudes xenófobas en el barrio."
    ],
    correcta: 2,
    explicacion: "Una conclusión rigurosa distingue entre lo que la gente percibe y lo que muestran otras fuentes. La percepción es en sí misma un dato relevante para la convivencia, y reportarla sin presentarla como hecho evita reforzar estigmas.",
    porQueNo: [
      "Convierte una percepción en un hecho y contradice los registros; además, refuerza la estigmatización de un grupo.",
      "Las percepciones, aunque estén sesgadas, son información clave para entender las tensiones y orientar la intervención.",
      null,
      "Identificar a los entrevistados vulnera la confidencialidad y puede exponerlos; el informe debe proteger a los participantes."
    ],
    normas: ["ley1090"],
    dificultad: 3
  },
  {
    id: "ev-036",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "juridico",
    entidad: null,
    componente: null,
    tema: "Objetivo de una valoración de daño psíquico",
    caso: "Una fiscalía seccional de Villavicencio solicita una valoración psicológica a una mujer que denunció violencia intrafamiliar por parte de su pareja durante varios años. La solicitud pide «establecer si existe afectación psicológica relacionada con los hechos».",
    enunciado: "¿Cuál es el objetivo adecuado de esta valoración?",
    opciones: [
      "Determinar la existencia, las características e intensidad de la afectación psicológica y su posible relación con los hechos denunciados.",
      "Establecer si la mujer dice la verdad sobre los hechos, para que la fiscalía sepa si debe continuar con la investigación penal.",
      "Diagnosticar la personalidad del agresor a partir del relato de la víctima, para aportar a la fiscalía un perfil del denunciado.",
      "Determinar si la conducta de la mujer contribuyó a desencadenar la violencia, para que la fiscalía valore la responsabilidad de cada parte."
    ],
    correcta: 0,
    explicacion: "El objetivo se deriva de la pregunta de la autoridad: identificar si hay afectación psicológica, cómo se manifiesta, qué tan intensa es y si es compatible con los hechos denunciados. El psicólogo aporta un concepto técnico; la valoración de la verdad de los hechos corresponde al proceso judicial.",
    porQueNo: [
      null,
      "Establecer la veracidad de los hechos es una tarea del proceso penal; el psicólogo no puede certificar si alguien dice la verdad.",
      "No se puede evaluar la personalidad de una persona a la que no se ha examinado; un perfil basado en terceros carece de sustento.",
      "Plantear que la víctima provocó la violencia es revictimizante y no corresponde a la pregunta de la autoridad."
    ],
    normas: ["ley1090"],
    dificultad: 2
  },
  {
    id: "ev-037",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "juridico",
    entidad: null,
    componente: null,
    tema: "Encuadre y límites de la confidencialidad en peritaje",
    caso: "Un psicólogo forense debe evaluar, por solicitud de la defensa y con orden del juez, a un hombre procesado por lesiones personales, para conceptuar sobre su estado mental en el momento de los hechos. Al iniciar, le dice: «Todo lo que me cuentes aquí es confidencial, como en una terapia».",
    enunciado: "¿Cómo valoras el encuadre que hizo el psicólogo?",
    opciones: [
      "Es correcto, porque generar confianza es indispensable para que el evaluado hable con sinceridad sobre los hechos que se investigan.",
      "Es correcto siempre que la entrevista no se grabe, ya que así lo dicho no puede usarse luego dentro del proceso.",
      "Es incorrecto solo porque el psicólogo debió pedir al juez autorización expresa para cada una de las entrevistas.",
      "Es incorrecto: debe explicar el propósito, a quién se entregará el informe y los límites de la confidencialidad en este contexto."
    ],
    correcta: 3,
    explicacion: "En la evaluación pericial, la información se usará en un informe para la autoridad, de modo que no rige la confidencialidad propia de la terapia. El evaluado debe saberlo desde el inicio para dar un consentimiento informado real; prometer reserva es engañoso.",
    porQueNo: [
      "Obtener sinceridad con una promesa falsa es un engaño; la confianza no justifica ocultar el uso que tendrá la información.",
      "Grabar o no grabar no cambia que el contenido se usará en el informe pericial.",
      "El problema no es un trámite con el juez sino que el evaluado fue mal informado sobre el uso de lo que dice.",
      null
    ],
    normas: ["ley1090"],
    dificultad: 3
  },
  {
    id: "ev-038",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Estandarización en la administración",
    caso: "En una IPS de Montería, una psicóloga quiere aplicar el MMPI-2 a un paciente de 50 años que cursó hasta cuarto de primaria y tiene dificultades para leer. Para facilitarle la tarea, decide leerle los ítems y explicarle con sus propias palabras los que no entienda.",
    enunciado: "¿Qué problema principal tiene esta forma de aplicación?",
    opciones: [
      "Ninguno, porque lo importante es que el paciente entienda cada ítem, y explicarlos con otras palabras mejora la calidad de las respuestas.",
      "Que parafrasear los ítems rompe la estandarización y compromete la validez; además, debe considerarse el nivel de lectura que exige la prueba.",
      "Que el MMPI-2 solo puede usarse en contextos forenses, de modo que su aplicación en una IPS es inadecuada sin importar el procedimiento.",
      "Que, al explicar los ítems, la psicóloga debió corregir después el puntaje del paciente restando un punto por cada ítem explicado."
    ],
    correcta: 1,
    explicacion: "Las normas de una prueba solo son aplicables si se administra como fue estandarizada. Cambiar la redacción de los ítems introduce variaciones que afectan el significado de las respuestas; además, si el paciente no alcanza el nivel de lectura requerido, conviene considerar otras técnicas.",
    porQueNo: [
      "Parafrasear cambia el contenido de los ítems y hace que los resultados no sean comparables con las normas de la prueba.",
      null,
      "El MMPI-2 se usa en contextos clínicos y forenses; el problema no es el contexto sino la forma de administración.",
      "No existe un ajuste de ese tipo; corregir el puntaje de forma arbitraria agrava el problema de validez."
    ],
    normas: ["ley1090"],
    dificultad: 2
  },
  {
    id: "ev-039",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Objeto de evaluación en psicología de la salud",
    caso: "En el programa de enfermedades crónicas de una EPS en Neiva, un hombre de 58 años con diabetes tipo 2 no toma la medicación como se le indica y falta a los controles. El médico lo remite a psicología para «evaluar por qué no se adhiere al tratamiento».",
    enunciado: "¿Qué debería evaluar principalmente la psicóloga?",
    opciones: [
      "La inteligencia general del paciente, para saber si tiene la capacidad de entender las indicaciones médicas.",
      "Los rasgos de personalidad profundos del paciente, para encontrar el conflicto inconsciente que lo lleva a no cuidarse.",
      "Sus creencias sobre la enfermedad, conocimientos, barreras para seguir el tratamiento, apoyo social y estado emocional.",
      "Los niveles de neuroticismo del paciente, porque la falta de adherencia es una manifestación de inestabilidad emocional."
    ],
    correcta: 2,
    explicacion: "La adherencia depende de factores que pueden evaluarse y modificarse: lo que la persona cree sobre su enfermedad y su tratamiento, lo que sabe, las barreras prácticas, el apoyo con que cuenta y su estado emocional. Ese objeto de evaluación orienta directamente la intervención.",
    porQueNo: [
      "Asume sin evidencia que el problema es de capacidad; la mayoría de las dificultades de adherencia tienen otras causas.",
      "Busca una explicación profunda sin considerar factores más directos y modificables que la evidencia relaciona con la adherencia.",
      null,
      "Reduce un fenómeno complejo a un rasgo y no aporta información que permita intervenir."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "ev-040",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Hipótesis desde la evaluación funcional",
    caso: "Un niño de 6 años con diagnóstico de trastorno del espectro autista presenta rabietas intensas en casa. Durante dos semanas, la madre registra cada episodio con un formato de antecedentes, conducta y consecuencias. En casi todos los registros, la rabieta empieza cuando se le retira la tableta y termina cuando se la devuelven.",
    enunciado: "¿Qué conclusión se puede formular a partir de este registro?",
    opciones: [
      "Como hipótesis, la rabieta parece mantenerse por el acceso a la tableta, que se recupera cuando se presenta la conducta.",
      "La rabieta es causada directamente por el autismo, por lo que no depende de las consecuencias y no puede modificarse.",
      "La rabieta cumple la función de escapar de tareas o exigencias, porque aparece en momentos de actividad dirigida.",
      "La rabieta busca principalmente obtener la atención de la madre, ya que ella interviene en cada uno de los episodios."
    ],
    correcta: 0,
    explicacion: "El patrón registrado (retiro de la tableta, rabieta, devolución de la tableta) sugiere que la conducta se mantiene por reforzamiento positivo de tipo tangible. Debe formularse como hipótesis funcional y, de ser posible, verificarse antes de diseñar la intervención.",
    porQueNo: [
      null,
      "Tener un diagnóstico no impide que una conducta esté mantenida por sus consecuencias; atribuir todo al diagnóstico cierra la posibilidad de intervenir.",
      "Los registros no muestran exigencias ni tareas como antecedente, sino el retiro de un objeto preferido.",
      "La madre está presente, pero el dato que se repite es la devolución de la tableta, no la atención; esa hipótesis no es la que mejor explica el registro."
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "ev-041",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Devolución de un perfil cognitivo",
    caso: "Una psicóloga educativa evaluó con el WISC-V a una niña de 10 años de un colegio de Tunja por bajo rendimiento académico. El puntaje global se ubica en el rango promedio, pero el índice de velocidad de procesamiento está claramente por debajo de los demás. Los padres preguntan: «¿Entonces nuestra hija es inteligente o no?».",
    enunciado: "¿Cuál es la forma más adecuada de comunicar estos resultados a los padres?",
    opciones: [
      "Darles el número del puntaje global, porque es el dato que resume la inteligencia de la niña y el que los padres pueden entender mejor.",
      "Explicarles que la niña tiene una discapacidad intelectual leve, porque uno de sus índices está por debajo del promedio esperado.",
      "Entregarles una copia de los protocolos y cuadernillos de la prueba, para que puedan revisar con calma cada una de las respuestas.",
      "Explicar en lenguaje sencillo las fortalezas y dificultades del perfil, qué implican para su aprendizaje y qué apoyos pueden ayudarla."
    ],
    correcta: 3,
    explicacion: "La devolución debe ser comprensible y útil: describir el perfil de la niña, sin reducirlo a un número, y traducirlo en implicaciones prácticas. Una velocidad de procesamiento baja con un puntaje global promedio no indica discapacidad, pero sí puede explicar parte del bajo rendimiento.",
    porQueNo: [
      "Un solo número oculta la diferencia entre índices, que es justamente lo más informativo para entender su rendimiento.",
      "Es una conclusión errónea: un índice bajo, con un puntaje global en rango promedio, no configura una discapacidad intelectual.",
      "El material de las pruebas debe custodiarse; entregarlo compromete su validez y no ayuda a comprender los resultados.",
      null
    ],
    normas: ["ley1090"],
    dificultad: 2
  },
  {
    id: "ev-042",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Decisiones de alto impacto con un solo puntaje",
    caso: "Un colegio privado de Bogotá aplica a niños de 4 años una prueba de «madurez escolar» durante el proceso de admisión. Los niños que quedan por debajo de cierto puntaje no son admitidos, y la decisión se toma solo con ese resultado.",
    enunciado: "¿Cuál es la principal objeción a este procedimiento?",
    opciones: [
      "Que la prueba debería aplicarse a los padres y no a los niños, porque a esa edad el desempeño depende de la crianza.",
      "Que no hay objeción si la prueba tiene baremos colombianos, porque en ese caso el puntaje permite decidir la admisión con total seguridad.",
      "Que basar una decisión de alto impacto en un único puntaje, en una edad de desarrollo muy variable, es técnica y éticamente cuestionable.",
      "Que no hay objeción si los padres firmaron un consentimiento, ya que aceptaron las condiciones del proceso de admisión."
    ],
    correcta: 2,
    explicacion: "En edades tempranas el desarrollo es muy variable y el desempeño en una sola sesión es poco estable, así que un único puntaje tiene un poder predictivo limitado. Usarlo como criterio exclusivo para excluir a un niño puede ser injusto y discriminatorio; las decisiones importantes deben apoyarse en varias fuentes.",
    porQueNo: [
      "Evaluar a los padres no responde al problema y supone que el desempeño del niño depende solo de la crianza.",
      "Tener baremos pertinentes es necesario, pero no suficiente: el problema es usar un único puntaje para una decisión de alto impacto.",
      null,
      "El consentimiento no convierte en adecuado un procedimiento técnicamente débil que puede perjudicar al niño."
    ],
    normas: ["ley1098","ley1090"],
    dificultad: 3
  },
  {
    id: "ev-043",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Objetivo de la evaluación del acoso escolar",
    caso: "En un colegio de Cartagena se reportan varias situaciones de acoso escolar en un curso de octavo grado: burlas por redes sociales, exclusión y apodos. El comité escolar de convivencia pide a la orientadora una evaluación de la situación.",
    enunciado: "¿Cuál debería ser el objetivo de esta evaluación?",
    opciones: [
      "Identificar al estudiante responsable del acoso, para que el comité pueda aplicar la sanción que corresponde según el manual.",
      "Caracterizar la dinámica del acoso en el grupo: roles de quienes agreden, son agredidos y observan, frecuencia, formas y espacios.",
      "Evaluar la personalidad de los estudiantes acosados, para entender qué características los hacen más vulnerables a las burlas.",
      "Aplicar una prueba de inteligencia emocional a todo el colegio, para identificar a los estudiantes con menos habilidades sociales."
    ],
    correcta: 1,
    explicacion: "El acoso escolar es un fenómeno grupal en el que participan agresores, víctimas y observadores. Caracterizar esa dinámica permite orientar una intervención que involucre a todo el grupo, más allá de sancionar a un individuo.",
    porQueNo: [
      "Identificar responsables puede ser parte del manejo disciplinario, pero no es el objetivo de una evaluación psicológica de la situación.",
      null,
      "Buscar la causa en las características de las víctimas desplaza la responsabilidad y puede revictimizarlas.",
      "Es una evaluación desproporcionada y difusa que no responde a la situación concreta del curso."
    ],
    normas: ["ley1098"],
    dificultad: 2
  },
  {
    id: "ev-044",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Comunicación pública de hallazgos sobre suicidio",
    caso: "La secretaría de salud de un municipio del Huila encargó a una psicóloga un análisis del aumento de intentos de suicidio en jóvenes. El informe muestra que la mayoría de los casos se concentra en jóvenes de 14 a 19 años de dos veredas, con antecedentes de consumo de alcohol y conflictos familiares. La secretaría quiere divulgar los hallazgos en la emisora comunitaria.",
    enunciado: "¿Qué recomendación debería dar la psicóloga sobre la forma de comunicar estos resultados?",
    opciones: [
      "Mencionar los nombres de las veredas y de las familias afectadas, para que los vecinos estén atentos a los jóvenes en riesgo.",
      "Comunicar datos agregados con enfoque preventivo, sin identificar casos ni describir métodos, e informar rutas de atención.",
      "Describir en detalle los métodos usados en los intentos, para que madres y padres puedan reconocer señales de peligro.",
      "No divulgar nada sobre el tema, porque cualquier mención pública del suicidio aumenta de forma inevitable el riesgo de imitación."
    ],
    correcta: 1,
    explicacion: "La comunicación pública sobre suicidio debe proteger la identidad de las personas, evitar detalles de los métodos y el sensacionalismo, y ofrecer información sobre señales de alerta y rutas de ayuda. Así se aprovecha la información para la prevención sin aumentar el riesgo.",
    porQueNo: [
      "Identificar familias y veredas vulnera la confidencialidad y puede estigmatizar a los jóvenes y a sus comunidades.",
      null,
      "Detallar métodos es una práctica desaconsejada porque puede facilitar la imitación; las señales de alerta se comunican sin ellos.",
      "El silencio total también es un error: la comunicación responsable es una herramienta de prevención y permite dar a conocer las rutas de atención."
    ],
    normas: ["ley1616","ley1090"],
    dificultad: 3
  },
  {
    id: "ev-045",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Evaluación del consumo de alcohol",
    caso: "En un centro de salud de un municipio de Nariño, un hombre de 45 años consulta por dolores de estómago frecuentes. El médico sospecha un consumo problemático de alcohol y lo remite a la psicóloga del equipo de atención primaria. Su esposa lo acompaña y dice que «toma todos los fines de semana hasta perderse».",
    enunciado: "¿Qué debería orientar la evaluación psicológica inicial de este paciente?",
    opciones: [
      "Identificar los rasgos de su «personalidad adictiva», para explicar por qué no logra controlar el consumo de alcohol.",
      "Establecer el patrón y la severidad del consumo, sus consecuencias y la disposición del paciente al cambio, para definir la atención.",
      "Confirmar el diagnóstico de alcoholismo, para remitirlo de inmediato a un centro de internación sin necesidad de más evaluación.",
      "Evaluar la dinámica de pareja, para determinar si el consumo se debe a los conflictos que la esposa genera en el hogar con sus reclamos."
    ],
    correcta: 1,
    explicacion: "En atención primaria, la evaluación del consumo busca precisar cuánto y cómo se consume, qué consecuencias tiene y qué tan dispuesta está la persona a cambiar. Con esa información se decide el nivel de atención, desde una intervención breve hasta una remisión especializada.",
    porQueNo: [
      "La «personalidad adictiva» no es un constructo con sustento sólido y no orienta decisiones de atención.",
      null,
      "Decide el tratamiento antes de evaluar; la internación no es la respuesta por defecto y requiere establecer la severidad.",
      "Culpa a la esposa sin evidencia y desplaza el foco del consumo, que es el motivo de la remisión."
    ],
    normas: ["ley1616"],
    dificultad: 2
  },
  {
    id: "ev-046",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Triangulación frente a la minimización",
    caso: "En un centro de salud de un municipio de Nariño, un hombre de 45 años consulta por dolores de estómago frecuentes. El médico sospecha un consumo problemático de alcohol y lo remite a la psicóloga del equipo de atención primaria. Su esposa lo acompaña y dice que «toma todos los fines de semana hasta perderse».",
    enunciado: "La psicóloga aplica el AUDIT; el puntaje del paciente es bajo y ella concluye que no hay consumo de riesgo, aunque la esposa describe episodios de consumo intenso y la historia clínica registra dos atenciones por intoxicación. ¿Cómo valoras este proceder?",
    opciones: [
      "Es correcto, porque el AUDIT es un instrumento validado y su puntaje debe prevalecer sobre los relatos de terceros.",
      "Es correcto, porque la esposa tiene un interés personal en el caso y su testimonio no puede considerarse como una fuente válida.",
      "Es incorrecto, porque el AUDIT no sirve para evaluar el consumo de alcohol y debió usarse una prueba de personalidad.",
      "Es incorrecto, porque los autoinformes pueden subestimar el consumo y la conclusión debía contrastarse con las demás fuentes."
    ],
    correcta: 3,
    explicacion: "Un instrumento validado depende de la sinceridad de quien responde, y en el consumo de alcohol es frecuente la minimización. Cuando el informe colateral y la historia clínica contradicen el autoinforme, la psicóloga debe integrar las fuentes en lugar de quedarse con el puntaje.",
    porQueNo: [
      "La validación de un instrumento no lo hace inmune a la deseabilidad social; ninguna fuente aislada debe prevalecer sin contrastarla.",
      "El informe de un familiar puede tener sesgos, pero es una fuente valiosa, más aún si coincide con la historia clínica.",
      "El AUDIT es un instrumento de tamizaje adecuado para el consumo de alcohol; el error está en la interpretación, no en la elección.",
      null
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "ev-047",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Devolución al consultante",
    caso: "Un estudiante universitario de 22 años consulta en el servicio de psicología de su EPS en Pereira por nerviosismo, tensión muscular y preocupación constante por sus notas. La psicóloga hace una entrevista semiestructurada y aplica el Inventario de Ansiedad de Beck (BAI). En la siguiente cita, el joven pide que le explique «qué salió».",
    enunciado: "¿Cuál es la forma más adecuada de hacer la devolución de resultados?",
    opciones: [
      "Explicarle en lenguaje claro qué muestran los resultados, sus limitaciones y los pasos que siguen, y verificar que haya comprendido.",
      "Darle únicamente el puntaje total del inventario, porque es un dato objetivo que él mismo puede buscar e interpretar después.",
      "Usar la terminología técnica completa del informe, para que el consultante perciba la seriedad y el rigor de la evaluación.",
      "Evitar la devolución, porque conocer los resultados podría aumentar su ansiedad y afectar el proceso terapéutico que apenas está iniciando."
    ],
    correcta: 0,
    explicacion: "El consultante tiene derecho a conocer los resultados de su evaluación de forma comprensible. Una buena devolución explica qué se encontró, qué no permite concluir la evaluación y qué se propone hacer, y confirma que la persona entendió.",
    porQueNo: [
      null,
      "Un puntaje sin explicación puede malinterpretarse; interpretarlo es responsabilidad de la psicóloga.",
      "La jerga técnica dificulta la comprensión; la seriedad se demuestra con claridad, no con términos difíciles.",
      "Negar la devolución vulnera el derecho del consultante a conocer sus resultados y no tiene justificación en este caso."
    ],
    normas: ["ley1090"],
    dificultad: 1
  },
  {
    id: "ev-048",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Competencia para usar instrumentos",
    caso: "Una IPS de Valledupar no tiene neuropsicólogo y la coordinadora le pide a una psicóloga clínica recién contratada que aplique e interprete una batería neuropsicológica extensa a pacientes con trauma craneoencefálico. La psicóloga nunca ha recibido formación en esa batería ni en neuropsicología.",
    enunciado: "¿Cuál es la actuación correcta de la psicóloga?",
    opciones: [
      "Aplicar la batería siguiendo paso a paso el manual, porque cualquier psicólogo titulado está habilitado para usar pruebas psicológicas.",
      "Aplicar la batería y pedir a un colega de otra ciudad que revise el informe, aunque no haya supervisado la aplicación ni la calificación.",
      "Abstenerse de aplicarla hasta tener la formación necesaria, y explicar a la IPS la necesidad de remitir o de contar con un profesional idóneo.",
      "Aplicar la batería si el paciente firma un consentimiento informado en el que acepta que la psicóloga está en proceso de aprendizaje."
    ],
    correcta: 2,
    explicacion: "El principio de competencia exige usar solo técnicas para las que se tiene formación. Aplicar e interpretar una batería neuropsicológica sin preparación puede producir conclusiones erróneas con consecuencias para el paciente; lo correcto es remitir o formarse bajo supervisión.",
    porQueNo: [
      "El título no habilita para usar cualquier instrumento; la interpretación de una batería especializada requiere formación específica.",
      "Revisar un informe sin haber supervisado el proceso no corrige los posibles errores de aplicación y calificación.",
      null,
      "El consentimiento no suple la falta de competencia ni protege al paciente de conclusiones equivocadas."
    ],
    normas: ["ley1090"],
    dificultad: 3
  },
  {
    id: "ev-049",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Propósito de una evaluación prequirúrgica",
    caso: "Una EPS de Bogotá exige un concepto psicológico antes de autorizar una cirugía bariátrica a una mujer de 38 años con obesidad severa. El cirujano pide que la evaluación «aporte información para decidir si es buena candidata».",
    enunciado: "¿Cuál es el propósito más pertinente de esta evaluación?",
    opciones: [
      "Determinar si la obesidad de la paciente se origina en un conflicto emocional, para tratarlo en lugar de realizar la cirugía solicitada.",
      "Medir el coeficiente intelectual de la paciente, para establecer si comprenderá las indicaciones médicas posteriores.",
      "Aprobar o rechazar la cirugía según el tipo de personalidad de la paciente, que es el mejor predictor del resultado.",
      "Identificar factores psicológicos que afecten la adherencia y el resultado, como la conducta alimentaria, las expectativas y el apoyo."
    ],
    correcta: 3,
    explicacion: "La evaluación prequirúrgica busca identificar factores que influyen en el éxito del procedimiento: patrones de alimentación, psicopatología activa, expectativas, comprensión del proceso y red de apoyo. Con esa información se aporta al equipo y se planea el acompañamiento, en lugar de emitir un veto aislado.",
    porQueNo: [
      "Supone una causa emocional única y convierte la evaluación en una alternativa a la cirugía, lo que no responde a la demanda.",
      "La capacidad de comprensión puede explorarse, pero el CI no es el foco ni el mejor indicador para esta decisión.",
      "No existe un tipo de personalidad que por sí solo prediga el resultado; reducir la evaluación a eso es simplista.",
      null
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "ev-050",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "clinico",
    entidad: null,
    componente: null,
    tema: "Reserva de la información ante terceros",
    caso: "Un psicólogo clínico atiende en consulta privada en Cali a un ingeniero de 40 años por síntomas de estrés. Un día recibe un correo del jefe de recursos humanos de la empresa del paciente, que pide una copia de los resultados de la evaluación «para conocer su estado y apoyarlo».",
    enunciado: "¿Qué debería hacer el psicólogo?",
    opciones: [
      "Enviar los resultados, porque la empresa es responsable de la salud de sus trabajadores y la solicitud busca apoyar al paciente.",
      "No entregar información sin autorización expresa y escrita del paciente, salvo requerimiento de una autoridad competente.",
      "Enviar un resumen sin los detalles más íntimos, porque así protege la privacidad del paciente y responde a la empresa.",
      "Enviar los resultados si la empresa firma un compromiso de confidencialidad que garantice que no los divulgará."
    ],
    correcta: 1,
    explicacion: "La información de la evaluación es reservada y pertenece al ámbito de la relación profesional. Solo puede entregarse a terceros con autorización expresa del consultante o por requerimiento de una autoridad competente, y aun así limitando la información a lo necesario.",
    porQueNo: [
      "La buena intención de la empresa no autoriza a revelar información confidencial sin el consentimiento del paciente.",
      null,
      "Un resumen también es información confidencial; entregarlo sin autorización vulnera la reserva igual que el informe completo.",
      "El compromiso de un tercero no reemplaza la autorización del paciente, que es el titular de la información."
    ],
    normas: ["ley1090","res1995"],
    dificultad: 2
  },
  {
    id: "ev-051",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Objeto de evaluación en riesgo de deserción",
    caso: "La dirección de bienestar de una universidad pública de la región Caribe quiere identificar desde el primer semestre a los estudiantes con riesgo de abandonar sus estudios, para ofrecerles apoyo oportuno. Encarga el diseño de la evaluación al equipo de psicología.",
    enunciado: "¿Qué debería constituir el objeto de esta evaluación?",
    opciones: [
      "Factores académicos, económicos, psicosociales e institucionales que la evidencia asocia con la deserción universitaria.",
      "El coeficiente intelectual de los estudiantes, porque la capacidad intelectual es la causa principal del abandono de los estudios.",
      "Los rasgos de personalidad de los estudiantes, para identificar a quienes tienen poca disposición hacia la vida académica.",
      "Únicamente el puntaje de las pruebas Saber 11, porque es el dato disponible que mejor resume la preparación del estudiante."
    ],
    correcta: 0,
    explicacion: "La deserción es un fenómeno multicausal: influyen la preparación académica, la situación económica, el bienestar emocional, la integración social y las condiciones de la institución. Definir el objeto así permite detectar riesgos diversos y ofrecer apoyos acordes.",
    porQueNo: [
      null,
      "Reduce la deserción a una sola causa individual, desconociendo factores económicos e institucionales con peso importante.",
      "Los rasgos de personalidad son, como mucho, un factor entre muchos, y no orientan por sí solos los apoyos que se ofrecerían.",
      "El desempeño previo es un factor relevante, pero no el único; usarlo solo deja por fuera los riesgos no académicos."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "ev-052",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Voluntariedad y acceso a los resultados",
    caso: "La dirección de bienestar de una universidad pública de la región Caribe quiere identificar desde el primer semestre a los estudiantes con riesgo de abandonar sus estudios, para ofrecerles apoyo oportuno. Encarga el diseño de la evaluación al equipo de psicología.",
    enunciado: "La dirección propone que el tamizaje sea requisito obligatorio para matricularse y que los resultados, incluidas las preguntas sobre salud mental, queden visibles para los docentes en el sistema académico. ¿Cuál es el problema principal de esta propuesta?",
    opciones: [
      "Ninguno grave, porque hacerlo obligatorio garantiza que todos los estudiantes en riesgo sean identificados a tiempo.",
      "Que el tamizaje se hace en línea, ya que cualquier evaluación psicológica virtual carece de validez y debe ser presencial.",
      "Que los docentes podrían ver la información, aunque bastaría con que cada uno firmara un compromiso de confidencialidad con la universidad.",
      "Que vulnera la voluntariedad y la confidencialidad: debe ser voluntario, con consentimiento y acceso restringido al equipo de bienestar."
    ],
    correcta: 3,
    explicacion: "Condicionar la matrícula a responder sobre salud mental elimina la libertad del consentimiento, y exponer esos datos a los docentes puede generar estigma y decisiones injustas. La información debe ser manejada solo por quienes ofrecen el apoyo, con fines de bienestar.",
    porQueNo: [
      "La cobertura no justifica un consentimiento forzado; además, la obligatoriedad puede llevar a respuestas poco sinceras.",
      "La modalidad virtual puede ser válida si se cuidan las condiciones; el problema central es otro.",
      "Los docentes no necesitan esa información para su labor; el compromiso no corrige el acceso indebido a datos sensibles.",
      null
    ],
    normas: ["ley1090"],
    dificultad: 2
  },
  {
    id: "ev-053",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Condiciones de evaluación y validez de las conclusiones",
    caso: "Un niño de 8 años de un colegio de Popayán es evaluado con el WISC-V por sospecha de discapacidad intelectual. La aplicación se hizo el día siguiente a un episodio de violencia en su casa; el niño lloró varias veces, se distrajo con frecuencia y pidió terminar antes. El puntaje global resultó muy bajo. No se ha evaluado su conducta adaptativa.",
    enunciado: "¿Qué conclusión es la más apropiada?",
    opciones: [
      "Confirmar la discapacidad intelectual, porque un puntaje global muy bajo es el criterio principal y suficiente para este diagnóstico.",
      "Sumar algunos puntos al resultado para compensar el malestar del niño y, con el puntaje ya corregido, emitir la conclusión del caso.",
      "Indicar que los resultados pueden no reflejar su capacidad por las condiciones de la evaluación, y reevaluar en un momento adecuado.",
      "Concluir que el niño presenta un trastorno de estrés postraumático, porque su malestar durante la prueba lo demuestra."
    ],
    correcta: 2,
    explicacion: "El malestar emocional y la falta de atención durante la aplicación amenazan la validez del puntaje. Además, un diagnóstico de discapacidad intelectual exige evaluar el funcionamiento adaptativo. Lo prudente es no concluir, reevaluar en mejores condiciones y atender la situación de violencia.",
    porQueNo: [
      "Un puntaje obtenido en condiciones adversas no es confiable, y el diagnóstico no puede basarse solo en él sin evaluar la conducta adaptativa.",
      "No existe un ajuste válido de ese tipo; modificar el puntaje de forma arbitraria es una mala práctica.",
      null,
      "El malestar observado no basta para diagnosticar un trastorno; es una inferencia sin evidencia suficiente."
    ],
    normas: ["ley1090","ley1098"],
    dificultad: 3
  },
  {
    id: "ev-054",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "educativo",
    entidad: null,
    componente: null,
    tema: "Propósito de un tamizaje del desarrollo",
    caso: "Un centro de desarrollo infantil de Montería atiende a 120 niños y niñas de 0 a 5 años. La coordinación quiere hacer un seguimiento del desarrollo y propone usar los cuestionarios ASQ, que diligencian las familias con apoyo de las educadoras.",
    enunciado: "¿Cuál es el propósito adecuado de usar este instrumento?",
    opciones: [
      "Diagnosticar trastornos del neurodesarrollo, como el autismo, para iniciar tratamientos específicos en el mismo centro.",
      "Tamizar el desarrollo para identificar a los niños que necesitan una evaluación más completa, involucrando a las familias.",
      "Medir el coeficiente intelectual de cada niño, para conocer su potencial académico antes de ingresar al colegio.",
      "Clasificar a los niños según su nivel de desarrollo, para organizar los grupos del centro por capacidades similares."
    ],
    correcta: 1,
    explicacion: "Un tamizaje del desarrollo sirve para detectar a tiempo a los niños que requieren valoración más profunda, no para diagnosticar. Usarlo con participación de las familias también favorece que conozcan y estimulen el desarrollo de sus hijos.",
    porQueNo: [
      "Un tamizaje no diagnostica; confundir detección con diagnóstico puede rotular a niños sin evidencia suficiente.",
      null,
      "El ASQ no mide inteligencia y el CI en la primera infancia tiene poca estabilidad para predecir el desempeño futuro.",
      "Agrupar por capacidades a partir de un tamizaje es un uso no previsto que puede limitar oportunidades a los niños."
    ],
    normas: ["ley1098"],
    dificultad: 2
  },
  {
    id: "ev-055",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Atributos relevantes en seguridad vial laboral",
    caso: "Una empresa de transporte intermunicipal con sede en Tunja ha tenido varios accidentes de tránsito en el último año, casi todos al final de turnos largos. La gerencia pide al psicólogo evaluar a los conductores «para prevenir más accidentes».",
    enunciado: "¿Qué atributos y condiciones deberían ser el foco de la evaluación?",
    opciones: [
      "La inteligencia general de los conductores, porque los accidentes reflejan una baja capacidad para resolver problemas.",
      "Los rasgos profundos de personalidad, evaluados con pruebas proyectivas, para detectar tendencias autodestructivas.",
      "Atención, tiempo de reacción, fatiga y somnolencia, consumo de sustancias y las condiciones de las jornadas de trabajo.",
      "La satisfacción laboral de los conductores, porque los accidentes son una forma de expresar inconformidad con la empresa."
    ],
    correcta: 2,
    explicacion: "La conducción segura depende de procesos como la atención y el tiempo de reacción, y se ve afectada por la fatiga, el sueño y el consumo de sustancias. Como los accidentes ocurren al final de turnos largos, también deben evaluarse las condiciones de las jornadas.",
    porQueNo: [
      "No hay evidencia en el caso que vincule los accidentes con la inteligencia; el patrón temporal apunta a otras variables.",
      "Las proyectivas no tienen evidencia suficiente para predecir accidentalidad y la hipótesis no se apoya en los datos del caso.",
      null,
      "Atribuir los accidentes a la inconformidad es una interpretación sin sustento que ignora el dato de los turnos largos."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "ev-056",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Representatividad de las condiciones de evaluación",
    caso: "Una empresa de transporte intermunicipal con sede en Tunja ha tenido varios accidentes de tránsito en el último año, casi todos al final de turnos largos. La gerencia pide al psicólogo evaluar a los conductores «para prevenir más accidentes».",
    enunciado: "El psicólogo aplica pruebas de atención y tiempo de reacción a todos los conductores a las 6 de la mañana, antes de iniciar su turno, y como todos obtienen resultados adecuados concluye que no hay riesgo. ¿Cuál es la principal debilidad de este procedimiento?",
    opciones: [
      "Evaluar solo al inicio del turno no capta los efectos de la fatiga, que es justamente el factor asociado a los accidentes.",
      "Las pruebas de atención no deberían aplicarse a conductores, porque solo son válidas para evaluar a estudiantes.",
      "Aplicar las pruebas a todos los conductores genera sesgos; debió evaluarse solo a quienes tuvieron accidentes.",
      "La hora de aplicación es irrelevante; el problema es que no usó una prueba de personalidad junto con las de atención."
    ],
    correcta: 0,
    explicacion: "Para que la evaluación responda a la pregunta, las condiciones deben representar la situación de riesgo. Si los accidentes ocurren al final de jornadas largas, medir a conductores descansados no informa sobre su desempeño con fatiga; además, deben revisarse las jornadas como factor organizacional.",
    porQueNo: [
      null,
      "Las pruebas de atención se usan en distintos contextos, incluida la evaluación de conductores, si son pertinentes y tienen normas adecuadas.",
      "Evaluar a todos no genera sesgo; restringir la evaluación a quienes tuvieron accidentes sí impediría comparar y prevenir.",
      "La hora es justamente el punto clave del caso; añadir una prueba de personalidad no corrige el problema."
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "ev-057",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Informe de selección para el cliente interno",
    caso: "Una psicóloga de selección de una empresa de servicios en Bucaramanga evaluó con entrevista por competencias y pruebas de aptitud a una candidata para el cargo de coordinadora de servicio al cliente. Debe entregar el informe a la gerente del área, que no es psicóloga y tomará la decisión final.",
    enunciado: "¿Cómo debería elaborar el informe?",
    opciones: [
      "Entregar los puntajes brutos de todas las pruebas aplicadas, para que la gerente los compare y decida por sí misma.",
      "Incluir una descripción clínica detallada de la personalidad de la candidata, con términos diagnósticos que den rigor al informe.",
      "Escribir únicamente «apta» o «no apta», sin más explicación, para proteger la confidencialidad de la candidata.",
      "Describir con claridad el ajuste de la candidata a las competencias del cargo, sus fortalezas y aspectos por desarrollar."
    ],
    correcta: 3,
    explicacion: "Un informe de selección debe responder a la pregunta del cliente: qué tanto se ajusta la persona a lo que el cargo exige. Debe ser comprensible para alguien que no es psicólogo, centrarse en las competencias evaluadas y evitar información clínica innecesaria.",
    porQueNo: [
      "Los puntajes brutos sin interpretación pueden malentenderse; interpretar los resultados es tarea de la psicóloga.",
      "Una descripción clínica excede el propósito de la evaluación, expone información innecesaria y no es comprensible para la gerente.",
      "Un concepto sin justificación no le permite a la gerente tomar una decisión informada; la confidencialidad se protege limitando el contenido, no suprimiéndolo.",
      null
    ],
    normas: ["ley1090"],
    dificultad: 2
  },
  {
    id: "ev-058",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "organizacional",
    entidad: null,
    componente: null,
    tema: "Custodia del material de pruebas",
    caso: "El jefe de producción de una fábrica en Itagüí le pide a la psicóloga de talento humano una copia de la prueba de razonamiento que se usa en la selección de operarios, porque quiere «aplicarla él mismo cuando ella no esté» y ahorrar tiempo en los procesos.",
    enunciado: "¿Cuál es la respuesta adecuada de la psicóloga?",
    opciones: [
      "Entregarle la prueba, porque es empleado de la misma empresa y el material es propiedad de la organización.",
      "No entregarla, porque el material de las pruebas debe estar bajo custodia del psicólogo y su uso requiere formación profesional.",
      "Entregarle solo el cuadernillo sin las claves de calificación, para que aplique la prueba y ella califique después.",
      "Entregarle la prueba si se compromete a seguir las instrucciones del manual, y revisar ella misma los resultados al final del proceso."
    ],
    correcta: 1,
    explicacion: "El material psicotécnico debe ser custodiado por el psicólogo y su aplicación e interpretación requieren formación. Dejarlo en manos de personas no idóneas compromete la validez de la prueba y la protección de los evaluados.",
    porQueNo: [
      "Que la empresa haya comprado el material no lo convierte en algo que cualquier empleado pueda usar.",
      null,
      "Aun sin claves, la aplicación por personal no idóneo altera las condiciones estandarizadas y expone el material.",
      "Seguir un manual no reemplaza la formación profesional, y la revisión final no corrige los errores de aplicación."
    ],
    normas: ["ley1090"],
    dificultad: 1
  },
  {
    id: "ev-059",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Concertación y pertinencia cultural",
    caso: "Una organización que trabaja en la alta Guajira quiere evaluar las prácticas de crianza en varias rancherías wayuu, para diseñar con las familias un programa de primera infancia. Muchas madres y abuelas hablan principalmente wayuunaiki.",
    enunciado: "¿Qué condición es indispensable para que el procedimiento de evaluación sea adecuado?",
    opciones: [
      "Aplicar una escala de estilos de crianza validada con familias de Bogotá, para poder comparar los resultados con datos nacionales.",
      "Evaluar solo a las madres que hablan español, para evitar los errores de traducción que podrían afectar la validez de los datos.",
      "Observar a las familias sin informarles el propósito, para que su comportamiento con los niños no se altere por la evaluación.",
      "Concertar el proceso con las autoridades tradicionales y las familias, con intérpretes y técnicas culturalmente pertinentes."
    ],
    correcta: 3,
    explicacion: "Con comunidades indígenas, la evaluación debe concertarse con sus autoridades y respetar su lengua y su cosmovisión. Contar con intérpretes y técnicas pertinentes es condición para obtener información válida y para que el programa resultante tenga sentido para las familias.",
    porQueNo: [
      "Una escala validada en otra población puede no captar las prácticas de crianza propias de la cultura wayuu ni interpretarse correctamente.",
      "Excluir a quienes hablan wayuunaiki sesga la muestra y deja por fuera a figuras centrales de la crianza, como las abuelas.",
      "Observar sin informar vulnera el consentimiento y la confianza de la comunidad.",
      null
    ],
    normas: ["ley1090"],
    dificultad: 1
  },
  {
    id: "ev-060",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Alcance de los hallazgos cualitativos",
    caso: "Un equipo psicosocial hizo un diagnóstico de necesidades en un asentamiento de Soacha con cuatro grupos focales. Por la hora en que se convocaron, todas las participantes fueron mujeres que se dedican al cuidado del hogar. El borrador del informe concluye: «La comunidad considera que la principal necesidad es un espacio de cuidado infantil».",
    enunciado: "¿Cómo debería ajustarse la conclusión?",
    opciones: [
      "Precisar que la necesidad fue señalada por mujeres cuidadoras, reconocer esa limitación y recoger la perspectiva de otros grupos.",
      "Mantenerla, porque los grupos focales reflejan siempre la opinión de toda la comunidad cuando se hacen varios encuentros.",
      "Eliminarla, porque los hallazgos de grupos focales con un solo tipo de participantes no tienen ningún valor para el diagnóstico.",
      "Convertir los hallazgos en porcentajes, para que la conclusión sea objetiva y pueda generalizarse a todo el asentamiento."
    ],
    correcta: 0,
    explicacion: "Los hallazgos cualitativos describen la perspectiva de quienes participaron. Como solo participaron mujeres cuidadoras, la conclusión debe atribuirse a ese grupo y complementarse con otras voces (jóvenes, hombres, personas mayores, líderes) antes de hablar de «la comunidad».",
    porQueNo: [
      null,
      "El número de encuentros no garantiza representar a toda la comunidad si todos los participantes comparten un mismo perfil.",
      "Los hallazgos son valiosos para comprender las necesidades de ese grupo; el error es generalizarlos, no tenerlos en cuenta.",
      "Convertir datos cualitativos en porcentajes no los hace representativos y distorsiona su naturaleza."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "ev-061",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Qué evaluar en la fase aguda de un desastre",
    caso: "Una inundación arrasó varios barrios de un municipio del Chocó y cientos de familias están en albergues temporales. Tres días después llega un equipo de psicólogos de la gobernación con el encargo de «evaluar la situación psicológica de los damnificados».",
    enunciado: "En esta fase, ¿qué debería evaluar prioritariamente el equipo?",
    opciones: [
      "La presencia de trastorno de estrés postraumático en todos los damnificados, aplicando escalas estandarizadas en los albergues.",
      "Los rasgos de personalidad de los damnificados, para identificar quiénes tienen mayor vulnerabilidad psicológica a largo plazo.",
      "Las necesidades básicas y de seguridad, las redes de apoyo y las personas con reacciones que requieran atención prioritaria.",
      "Nada todavía, porque cualquier evaluación antes de seis meses es inválida y debe esperarse a que las reacciones se estabilicen."
    ],
    correcta: 2,
    explicacion: "En la fase aguda, muchas reacciones de malestar son esperables y no indican un trastorno. La evaluación se orienta a identificar necesidades, seguridad, apoyo disponible y personas en mayor riesgo que requieren atención o remisión, en la línea de los primeros auxilios psicológicos.",
    porQueNo: [
      "Diagnosticar TEPT a los tres días es prematuro: el diagnóstico exige un tiempo de evolución, y tamizar a todos en esas condiciones puede patologizar reacciones normales.",
      "Evaluar la personalidad no responde a las necesidades inmediatas ni orienta la ayuda que se requiere en ese momento.",
      null,
      "Esperar seis meses dejaría sin detectar a personas en riesgo; en la fase aguda sí se evalúa, pero con otro propósito."
    ],
    normas: ["ley1616"],
    dificultad: 3
  },
  {
    id: "ev-062",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "social",
    entidad: null,
    componente: null,
    tema: "Consentimiento y asentimiento en investigación con adolescentes",
    caso: "Un grupo de investigación universitario quiere entrevistar a adolescentes de 15 a 17 años de un municipio del Catatumbo sobre sus percepciones del riesgo de reclutamiento por grupos armados. El estudio busca orientar programas de prevención con la alcaldía.",
    enunciado: "¿Qué procedimiento de consentimiento es el adecuado?",
    opciones: [
      "Basta con el asentimiento de los adolescentes, porque a partir de los 14 años pueden decidir solos sobre su participación.",
      "Consentimiento de padres o representantes y asentimiento de los adolescentes, con garantías de confidencialidad y protección.",
      "Basta con la autorización del rector del colegio o de un líder comunitario, porque ellos representan a los jóvenes del municipio.",
      "No se requiere consentimiento si las entrevistas son anónimas, porque en ese caso no hay ningún riesgo para los participantes."
    ],
    correcta: 1,
    explicacion: "La investigación con menores de edad requiere el consentimiento de sus representantes legales y el asentimiento de los propios adolescentes. Por la sensibilidad del tema y el contexto de conflicto, además, deben preverse medidas estrictas de confidencialidad y protección.",
    porQueNo: [
      "El asentimiento del adolescente es necesario, pero no reemplaza el consentimiento de sus representantes legales.",
      null,
      "Un rector o un líder no tienen la representación legal de los menores para autorizar su participación en un estudio.",
      "El anonimato reduce riesgos, pero no elimina la necesidad de consentimiento; en un tema como el reclutamiento, los riesgos son altos."
    ],
    normas: ["res8430","ley1098","ley1090"],
    dificultad: 2
  },
  {
    id: "ev-063",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.1",
    contexto: "juridico",
    entidad: null,
    componente: null,
    tema: "Alcance de la valoración en presunto abuso sexual",
    caso: "Una defensoría de familia del ICBF en Armenia abre un proceso de restablecimiento de derechos a favor de un niño de 5 años, por un presunto abuso sexual de un familiar. La defensora le pide al psicólogo del equipo que «determine si el niño fue abusado».",
    enunciado: "¿Cómo debería delimitar el psicólogo el objeto de su valoración?",
    opciones: [
      "Valorar el estado emocional y el desarrollo del niño, sus necesidades de protección y los recursos de su red familiar.",
      "Usar muñecos anatómicos para que el niño muestre lo ocurrido y así confirmar o descartar el abuso de forma concluyente.",
      "Aplicar el test del dibujo de la familia, porque ciertos indicadores gráficos permiten detectar si hubo abuso sexual.",
      "Entrevistar al niño en presencia del familiar señalado, para observar sus reacciones y establecer si teme a esa persona."
    ],
    correcta: 0,
    explicacion: "En el restablecimiento de derechos, la valoración psicológica se centra en cómo está el niño, qué necesita para estar protegido y con qué recursos cuenta su familia. Determinar si el hecho ocurrió corresponde a la investigación judicial, y el psicólogo debe evitar procedimientos que contaminen el relato o lo revictimicen.",
    porQueNo: [
      null,
      "Ningún procedimiento con muñecos permite confirmar o descartar un abuso, y su uso inadecuado puede inducir respuestas.",
      "No hay indicadores gráficos con validez suficiente para detectar abuso sexual; usarlos así lleva a conclusiones erróneas.",
      "Exponer al niño al presunto agresor es revictimizante y potencialmente dañino; viola su interés superior."
    ],
    normas: ["ley1098","ley1090"],
    dificultad: 3
  },
  {
    id: "ev-064",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.2",
    contexto: "juridico",
    entidad: null,
    componente: null,
    tema: "Entrevistas repetidas y preguntas sugestivas",
    caso: "Una defensoría de familia del ICBF en Armenia abre un proceso de restablecimiento de derechos a favor de un niño de 5 años, por un presunto abuso sexual de un familiar. La defensora le pide al psicólogo del equipo que «determine si el niño fue abusado».",
    enunciado: "Al revisar el expediente, el psicólogo encuentra que el niño ya fue entrevistado por cuatro personas distintas (docente, médica, una funcionaria y un policía), con preguntas como «¿Verdad que tu tío te tocó?». ¿Cómo valoras este proceso?",
    opciones: [
      "Es positivo, porque cada nueva entrevista permite obtener más detalles y aumenta la precisión del relato del niño.",
      "Es adecuado, porque con niños pequeños las preguntas cerradas de sí o no son las más fáciles de comprender y responder.",
      "No representa un problema, siempre que todas las versiones del niño coincidan en señalar a la misma persona.",
      "Es problemático: las entrevistas repetidas y las preguntas sugestivas pueden contaminar el relato y revictimizar al niño."
    ],
    correcta: 3,
    explicacion: "Los niños pequeños son especialmente sensibles a la sugestión, y repetir entrevistas con preguntas que contienen la respuesta puede alterar su relato y causarle daño. Lo recomendable es una entrevista única, con protocolo estructurado, preguntas abiertas y registro adecuado, hecha por personal formado.",
    porQueNo: [
      "Repetir entrevistas no aumenta la precisión; al contrario, incrementa el riesgo de contaminación y de revictimización.",
      "Las preguntas cerradas y sugestivas aumentan las respuestas complacientes en niños pequeños; se prefieren preguntas abiertas.",
      "La coincidencia entre versiones no garantiza exactitud si todas fueron inducidas por preguntas que ya señalaban a esa persona.",
      null
    ],
    normas: ["ley1098","ley1090"],
    dificultad: 2
  },
  {
    id: "ev-065",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "juridico",
    entidad: null,
    componente: null,
    tema: "Estructura y lenguaje del informe pericial",
    caso: "Un juzgado penal de Ibagué solicitó un dictamen psicológico sobre la afectación emocional de una adolescente víctima de un delito. La psicóloga forense terminó la evaluación con entrevistas, revisión del expediente e instrumentos estandarizados, y ahora debe redactar el informe que será leído por el juez y las partes.",
    enunciado: "¿Cuál es la forma más adecuada de redactar el informe?",
    opciones: [
      "Usar exclusivamente terminología técnica, sin explicarla, porque eso demuestra rigor ante el juez y las partes del proceso.",
      "Incluir solo las conclusiones, sin describir el método ni las fuentes, para que el informe sea breve y fácil de leer.",
      "Describir método, fuentes y resultados, distinguir datos de inferencias y responder a la pregunta del juzgado en lenguaje comprensible.",
      "Añadir una opinión sobre la responsabilidad penal del acusado, para que el juez tenga una visión más completa del caso que debe resolver."
    ],
    correcta: 2,
    explicacion: "Un dictamen debe permitir que otros entiendan y controviertan cómo se llegó a las conclusiones. Por eso describe el método y las fuentes, separa lo observado de lo inferido, responde a lo que se preguntó y usa un lenguaje claro para lectores que no son psicólogos.",
    porQueNo: [
      "La jerga sin explicar dificulta la comprensión y el control del dictamen por parte del juez y las partes.",
      "Sin método ni fuentes, las conclusiones no pueden sustentarse ni ser controvertidas en el proceso.",
      null,
      "La responsabilidad penal es una decisión jurídica; opinar sobre ella excede el rol pericial y la pregunta formulada."
    ],
    normas: ["ley1090"],
    dificultad: 3
  },
  {
    id: "ev-066",
    modo: "saberpro",
    afirmacion: 1,
    evidencia: "1.3",
    contexto: "juridico",
    entidad: null,
    componente: null,
    tema: "Escalas de validez y conclusiones",
    caso: "En un establecimiento penitenciario de Palmira, un psicólogo evalúa a un interno que solicita traslado a un centro de salud mental alegando síntomas graves. En el MMPI-2, la escala F aparece muy elevada y el patrón de respuestas sugiere un sobrerreporte de síntomas. Las escalas clínicas también están muy elevadas.",
    enunciado: "¿Qué conclusión es la más adecuada a partir de estos resultados?",
    opciones: [
      "El perfil no puede interpretarse como válido; debe reportarse el posible sobrerreporte y contrastar con otras fuentes antes de concluir.",
      "El interno presenta psicopatología grave, como lo muestran las escalas clínicas elevadas, y debe aprobarse su traslado de inmediato.",
      "El interno miente deliberadamente para obtener un beneficio, por lo que puede concluirse que tiene una personalidad antisocial.",
      "Las escalas de validez pueden ignorarse en población penitenciaria, por lo que se deben interpretar directamente las escalas clínicas del perfil."
    ],
    correcta: 0,
    explicacion: "Las escalas de validez indican si el perfil es interpretable. Un patrón de sobrerreporte impide tomar las escalas clínicas al pie de la letra, pero tampoco prueba que la persona finja ni descarta que tenga síntomas reales; lo correcto es reportarlo y contrastar con entrevista, observación e historia.",
    porQueNo: [
      null,
      "Interpreta escalas clínicas de un perfil de validez dudosa; la elevación puede deberse al estilo de respuesta.",
      "El sobrerreporte no prueba un engaño deliberado ni permite inferir un trastorno de personalidad; es una sobreinterpretación.",
      "Las escalas de validez son especialmente importantes en contextos donde hay incentivos para distorsionar las respuestas."
    ],
    normas: ["ley1090"],
    dificultad: 2
  }
];
