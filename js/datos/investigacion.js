// Banco de preguntas ORIGINALES · Saber Pro «Investigación en ciencias sociales» (módulo genérico de la guía 2026-2)
// Contenido escrito para esta app: escenarios, datos y preguntas son inventados. No copia ni parafrasea preguntas del
// ICFES (cuadernillos, preguntas explicadas) ni de bancos comerciales. Los datos de las tablas son ficticios.
// Estructura: 14 proyectos de investigación compartidos (textos) con 4 o 5 preguntas cada uno, que recorren el proceso:
// problema → pregunta → objetivos → conceptos, antecedentes y métodos → análisis → usos y socialización.

export const textos = [
  {
    id: "ics-t01",
    modulo: "ics",
    tipo: "informativo-continuo",
    genero: "Proyecto de investigación",
    titulo: "Volver a la vida civil: cooperativas de firmantes de paz en el norte del Cauca",
    cuerpo:
      "Un grupo de investigación de una universidad pública del suroccidente colombiano quiere estudiar la reincorporación económica y comunitaria de firmantes del Acuerdo de Paz de 2016 que viven en un antiguo Espacio Territorial de Capacitación y Reincorporación (ETCR) del norte del Cauca. Allí funcionan dos cooperativas: una de café especial y otra de confecciones.\n\nLos datos disponibles son escasos y dispersos. De los cerca de 120 firmantes que llegaron al lugar en 2017, hoy permanecen alrededor de 70; los informes de las cooperativas muestran ventas irregulares, y líderes de la vereda campesina vecina dicen que la relación con los excombatientes «ha mejorado», aunque persisten la desconfianza y algunos conflictos por el uso del agua.\n\nEl equipo hizo dos visitas exploratorias. En ellas, los socios de las cooperativas pidieron que el estudio «les sirva para algo» y que no los traten «solo como objeto de entrevistas»; propusieron participar en la definición de las preguntas y en el análisis. También expresaron preocupación por su seguridad: en la región han sido asesinados varios firmantes en los últimos años.\n\nEl proyecto cuenta con un año de duración y una financiación modesta, y debe pasar por el comité de ética de la universidad antes de iniciar el trabajo de campo."
  },
  {
    id: "ics-t02",
    modulo: "ics",
    tipo: "informativo-discontinuo",
    genero: "Proyecto de investigación",
    titulo: "Ansiedad, depresión y vida universitaria",
    cuerpo:
      "La oficina de bienestar de una universidad pública de Bogotá registró que las solicitudes de atención psicológica casi se duplicaron entre 2022 y 2025. Un equipo de profesores de psicología, junto con bienestar, decidió estudiar la situación de salud mental de los estudiantes de pregrado y su relación con condiciones de la vida universitaria.\n\nEl diseño es cuantitativo y transversal. Se envió por correo institucional un cuestionario en línea con datos sociodemográficos, preguntas sobre trabajo remunerado, carga académica y apoyo social, y dos escalas de tamizaje con evidencia de validez en población colombiana: la GAD-7 (síntomas de ansiedad) y la PHQ-9 (síntomas depresivos). Uno de los ítems de la PHQ-9 pregunta por pensamientos de muerte o de hacerse daño.\n\nDe los 18.000 estudiantes matriculados respondieron 1.450, de forma voluntaria. La tabla resume algunos resultados. Un puntaje de 10 o más en cada escala indica síntomas moderados o graves que ameritan valoración clínica; no equivale a un diagnóstico.",
    tabla: {
      titulo: "Estudiantes con síntomas moderados o graves, según condición",
      columnas: ["Condición", "n", "Ansiedad (GAD-7 ≥ 10)", "Depresión (PHQ-9 ≥ 10)"],
      filas: [
        ["Trabaja 20 horas o más por semana", "310", "41 %", "38 %"],
        ["Trabaja menos de 20 horas", "285", "33 %", "29 %"],
        ["No trabaja", "855", "30 %", "26 %"],
        ["Apoyo social bajo", "402", "49 %", "47 %"],
        ["Apoyo social medio o alto", "1.048", "27 %", "22 %"]
      ],
      nota: "Fuente: datos ficticios. Encuesta en línea de participación voluntaria (n = 1.450 de 18.000 estudiantes matriculados)."
    }
  },
  {
    id: "ics-t03",
    modulo: "ics",
    tipo: "informativo-discontinuo",
    genero: "Proyecto de investigación",
    titulo: "¿Quién cuida en casa? Economía del cuidado en barrios de Barranquilla",
    cuerpo:
      "Una fundación barrial y un grupo de investigación en estudios de género se propusieron estudiar el trabajo de cuidado no remunerado en tres localidades de Barranquilla. Las lideresas de la fundación observan que muchas mujeres abandonan cursos de formación o empleos porque «no tienen con quién dejar» a sus hijos pequeños o a familiares mayores, pero no hay cifras locales que dimensionen el fenómeno.\n\nEl equipo optó por un diseño mixto. Primero aplicó una encuesta de uso del tiempo a 600 hogares seleccionados aleatoriamente en las tres localidades, en la que cada persona adulta reportó cuántas horas dedicó la semana anterior a cocinar, limpiar, hacer mandados y acompañar o atender a niños, personas mayores o enfermas del hogar. Después realizó grupos focales con mujeres cuidadoras para comprender cómo viven esa carga, cómo se negocia en la familia y qué apoyos echan de menos.\n\nLa Secretaría de la Mujer del Distrito manifestó interés en conocer los resultados para su plan de acción. La tabla presenta parte de los datos de la encuesta.",
    tabla: {
      titulo: "Horas semanales de trabajo de cuidado no remunerado, por tipo de hogar",
      columnas: ["Tipo de hogar", "Mujeres (h/semana)", "Hombres (h/semana)", "Mujeres que dejaron de estudiar o trabajar por cuidar"],
      filas: [
        ["Con niños menores de 5 años", "52", "14", "37 %"],
        ["Con persona mayor o con discapacidad dependiente", "46", "12", "41 %"],
        ["Sin niños pequeños ni personas dependientes", "24", "9", "8 %"]
      ],
      nota: "Fuente: datos ficticios. Encuesta a 600 hogares de tres localidades; promedios de personas de 18 años o más."
    }
  },
  {
    id: "ics-t04",
    modulo: "ics",
    tipo: "informativo-discontinuo",
    genero: "Proyecto de investigación",
    titulo: "Pactos de aula: un programa contra la agresión escolar en Medellín",
    cuerpo:
      "La Secretaría de Educación de Medellín y una facultad de psicología acordaron evaluar «Pactos de aula», un programa de convivencia escolar que entrena a docentes y estudiantes de sexto y séptimo grado en manejo de conflictos, empatía y acuerdos de convivencia durante un año escolar.\n\nParticiparon cuatro colegios públicos de comunas con características similares. Los rectores de dos de ellos se ofrecieron para aplicar el programa; los otros dos, que no lo aplicaron, sirvieron como colegios de comparación. Como la asignación no fue al azar, el equipo recogió información de ambos grupos al inicio del año (febrero) y al final (noviembre).\n\nEl instrumento fue un cuestionario anónimo de victimización entre pares, en el que cada estudiante indicó con qué frecuencia, durante el último mes, otros compañeros lo habían insultado o ridiculizado (agresión verbal) o golpeado o empujado (agresión física). Las familias firmaron el consentimiento y cada estudiante dio su asentimiento.\n\nAl finalizar, el equipo debe presentar los resultados a directivos, docentes, familias y estudiantes de los cuatro colegios.",
    tabla: {
      titulo: "Estudiantes que reportan agresiones al menos una vez por semana en el último mes",
      columnas: ["Grupo y tipo de agresión", "n", "Antes (febrero)", "Después (noviembre)"],
      filas: [
        ["Con programa · verbal", "412", "28 %", "17 %"],
        ["Con programa · física", "412", "12 %", "10 %"],
        ["Comparación · verbal", "398", "27 %", "24 %"],
        ["Comparación · física", "398", "11 %", "10 %"]
      ],
      nota: "Fuente: datos ficticios."
    }
  },
  {
    id: "ics-t05",
    modulo: "ics",
    tipo: "informativo-discontinuo",
    genero: "Proyecto de investigación",
    titulo: "Pantallas, sueño y autoestima en adolescentes de Bucaramanga",
    cuerpo:
      "Docentes de cinco colegios de Bucaramanga reportan que cada vez más estudiantes llegan somnolientos a las primeras horas de clase y con bajo ánimo. En las reuniones de padres es frecuente escuchar que «el celular les está dañando la cabeza». Un equipo de investigadores en psicología del desarrollo decidió estudiar el asunto con estudiantes de 13 a 17 años.\n\nEl diseño es correlacional y transversal: en una sola medición, 900 estudiantes respondieron un cuestionario con su tiempo diario en redes sociales, sus horas de sueño entre semana y una escala de autoestima (puntaje de 0 a 30). Para el tiempo en redes, además del autorreporte, quienes aceptaron mostraron el registro de «tiempo de pantalla» de su celular a un asistente de investigación, quien lo anotó sin revisar contenidos.\n\nLos resultados se presentarán a la Secretaría de Educación, que estudia medidas sobre el uso de celulares en los colegios.",
    tabla: {
      titulo: "Promedios según tiempo diario en redes sociales",
      columnas: ["Tiempo diario en redes", "n", "Horas de sueño entre semana", "Autoestima (0 a 30)"],
      filas: [
        ["Menos de 2 horas", "210", "7,6", "21,4"],
        ["Entre 2 y 4 horas", "395", "7,1", "20,9"],
        ["Más de 4 horas", "295", "6,3", "19,8"]
      ],
      nota: "Fuente: datos ficticios. Correlación entre tiempo en redes y horas de sueño: r = −0,38. Entre tiempo en redes y autoestima: r = −0,12."
    }
  },
  {
    id: "ics-t06",
    modulo: "ics",
    tipo: "informativo-continuo",
    genero: "Proyecto de investigación",
    titulo: "Profesionales en la calle: trayectorias laborales de migrantes venezolanos en Cúcuta",
    cuerpo:
      "Un observatorio de migración de una universidad de Norte de Santander advierte que muchas personas venezolanas que llegaron a Cúcuta con formación técnica o universitaria (enfermeras, docentes, ingenieros) trabajan hoy en ventas callejeras, construcción o servicio doméstico. Organizaciones de migrantes denuncian además que algunos empleadores pagan menos a los venezolanos por el mismo trabajo o les exigen documentos que no piden a los colombianos.\n\nEl equipo plantea un diseño mixto: una encuesta para dimensionar cuántas personas trabajan en oficios distintos de su formación y qué barreras reportan (documentos, convalidación de títulos, discriminación), seguida de entrevistas en profundidad para comprender cómo viven esas barreras.\n\nHay dificultades: una parte de la población está en situación migratoria irregular, no aparece en registros oficiales y teme ser identificada; además, Cúcuta es una ciudad de frontera, con personas que cruzan a diario, colombianos retornados y familias binacionales. En la revisión de literatura, el equipo encontró varios estudios sobre xenofobia realizados en Bogotá y Medellín, y encuestas nacionales sobre la población migrante."
  },
  {
    id: "ics-t07",
    modulo: "ics",
    tipo: "informativo-continuo",
    genero: "Proyecto de investigación",
    titulo: "¿Jóvenes apáticos? Participación juvenil en Pasto",
    cuerpo:
      "En las últimas elecciones de consejos municipales de juventud, en Pasto votó cerca del 9 % de los jóvenes habilitados. Para algunos funcionarios, la cifra prueba que «a los jóvenes no les interesa la política». Sin embargo, la Oficina de Juventud tiene registrados más de 60 colectivos juveniles activos: grupos de muralismo, escuelas de música andina, colectivos ambientalistas que cuidan quebradas, barras futboleras con trabajo social en sus barrios y grupos estudiantiles.\n\nUn equipo de sociología y psicología comunitaria quiere estudiar esa aparente contradicción. Le interesan las formas en que los jóvenes participan, el sentido que les dan y su relación con los espacios institucionales creados por la ley.\n\nEn Colombia, el Estatuto de Ciudadanía Juvenil (Ley Estatutaria 1622 de 2013) considera jóvenes a las personas entre 14 y 28 años y crea los consejos de juventud como mecanismo de participación. La alcaldía ofreció apoyo logístico al estudio y pidió recibir «el mapa de los colectivos y sus líderes» al finalizar."
  },
  {
    id: "ics-t08",
    modulo: "ics",
    tipo: "informativo-continuo",
    genero: "Proyecto de investigación",
    titulo: "Hilos de memoria: mujeres que retornaron a un corregimiento de los Montes de María",
    cuerpo:
      "En el año 2000, la población de un corregimiento de los Montes de María fue desplazada tras una incursión armada. Muchas familias retornaron años después. Los informes oficiales y periodísticos sobre el hecho narran sobre todo la masacre y la acción de los grupos armados; casi no hablan de lo que vino después.\n\nUn grupo de mujeres del corregimiento se reúne cada semana en un costurero, donde bordan telas con escenas de la vida antes del desplazamiento, del éxodo y del regreso. Una investigadora en psicología social y un historiador fueron invitados por ellas para acompañar la construcción de un relato propio sobre cómo reconstruyeron la vida comunitaria.\n\nEl equipo ha recogido, hasta ahora, 25 relatos grabados con autorización. Algunas mujeres prefieren que sus nombres aparezcan; otras no. En las últimas semanas, varias manifestaron preocupación porque en la zona han vuelto a circular hombres armados. La alcaldía propone, como cierre, una exposición de las telas y los relatos en la plaza principal."
  },
  {
    id: "ics-t09",
    modulo: "ics",
    tipo: "informativo-continuo",
    genero: "Proyecto de investigación",
    titulo: "La calle como oficina: vendedores informales en el centro de Bogotá",
    cuerpo:
      "En el centro de Bogotá trabajan miles de vendedores informales. Las discusiones públicas sobre ellos suelen oscilar entre dos posturas: quienes los ven como invasores del espacio público y quienes los defienden como trabajadores que no tienen otra opción. Un grupo de investigación en antropología urbana considera que ambas posturas dicen poco sobre cómo funciona, en la práctica, ese trabajo.\n\nEl equipo propone un estudio de seis meses en tres cuadras del centro. Quiere entender cómo se organiza el día de trabajo, cómo se reparten los puestos, qué acuerdos existen entre vendedores, con los comerciantes formales y con la policía, y cómo se enfrentan los operativos de recuperación del espacio público.\n\nEn una exploración previa, los vendedores se describieron con categorías propias: «estacionarios», «semiestacionarios» y «ambulantes», y distinguieron entre quienes tienen un permiso del Distrito y quienes no. Algunos cotizan a salud como independientes; la mayoría no. Un líder de una asociación de vendedores se ofreció a presentar al equipo y a explicar «cómo es la cosa»."
  },
  {
    id: "ics-t10",
    modulo: "ics",
    tipo: "informativo-discontinuo",
    genero: "Proyecto de investigación",
    titulo: "Agotamiento en un centro de contacto: presencial, híbrido o remoto",
    cuerpo:
      "Un centro de contacto de Manizales, con 340 asesores de servicio al cliente, registró en el último año un aumento de incapacidades médicas y de renuncias. Desde la pandemia, los asesores trabajan en tres modalidades: presencial, híbrida (tres días en sede y dos en casa) y remota. La gerencia contrató a un equipo de psicología organizacional para entender qué está pasando.\n\nEl equipo aplicó, con consentimiento y de forma confidencial, una versión adaptada en Colombia de una escala de desgaste profesional que mide agotamiento emocional y cinismo (puntajes de 0 a 6; más alto, más desgaste). También obtuvo de recursos humanos, sin nombres, el número de horas extra de cada asesor. Se acordó que la empresa solo recibiría resultados agregados.\n\nLa tabla resume los resultados. En la nota aparece la consistencia interna de cada subescala en esta muestra.",
    tabla: {
      titulo: "Promedios de desgaste y horas extra por modalidad de trabajo",
      columnas: ["Modalidad", "n", "Agotamiento emocional (0 a 6)", "Cinismo (0 a 6)", "Horas extra al mes"],
      filas: [
        ["Presencial", "120", "3,1", "2,4", "6"],
        ["Híbrida", "110", "2,6", "2,1", "5"],
        ["Remota", "110", "3,4", "2,2", "14"]
      ],
      nota: "Fuente: datos ficticios. Alfa de Cronbach en esta muestra: agotamiento emocional 0,88; cinismo 0,61."
    }
  },
  {
    id: "ics-t11",
    modulo: "ics",
    tipo: "informativo-continuo",
    genero: "Proyecto de investigación",
    titulo: "Encuentros restaurativos con adolescentes en el sistema penal",
    cuerpo:
      "El Código de la Infancia y la Adolescencia (Ley 1098 de 2006) establece que en el Sistema de Responsabilidad Penal para Adolescentes (SRPA) las medidas tienen una finalidad protectora, educativa y restaurativa, y que el proceso debe garantizar la justicia restaurativa, la verdad y la reparación del daño.\n\nEn Ibagué, un programa de una fundación, en convenio con un centro de atención a adolescentes, organiza desde hace tres años «encuentros restaurativos»: reuniones voluntarias, preparadas por facilitadores, entre adolescentes que cometieron un delito, las víctimas y, a veces, sus familias. Los funcionarios del programa lo consideran exitoso, pero no hay ninguna sistematización de cómo funcionan los encuentros ni de lo que significan para quienes participan.\n\nUn grupo de investigación en psicología jurídica propone un estudio de caso del programa, con observación de encuentros (si las partes lo autorizan), entrevistas a adolescentes, víctimas y facilitadores, y revisión de actas. En la búsqueda de antecedentes, el equipo encontró que la mayoría de estudios sobre justicia restaurativa juvenil provienen de países como Nueva Zelanda, Canadá o Australia y miden, sobre todo, tasas de reincidencia."
  },
  {
    id: "ics-t12",
    modulo: "ics",
    tipo: "informativo-discontinuo",
    genero: "Proyecto de investigación",
    titulo: "Cuando la cosecha llama: deserción escolar en sedes rurales",
    cuerpo:
      "La Secretaría de Educación de un municipio cafetero del Huila observa que la deserción escolar durante el año en sus sedes rurales duplica la de las sedes urbanas. Los rectores atribuyen el problema a causas distintas: unos señalan la temporada de cosecha, en la que muchos adolescentes se emplean como recolectores; otros, las interrupciones del transporte escolar por los trámites de contratación; otros, la distancia entre las veredas y las sedes.\n\nUn equipo de una universidad regional propone un estudio con dos fuentes: los registros de matrícula y retiro del sistema de información oficial (con la fecha de cada retiro) y entrevistas con familias y estudiantes que se retiraron. Antes de empezar, debe presentar un documento de proyecto con planteamiento del problema, antecedentes, marco teórico y metodología.\n\nLa tabla resume los primeros datos de los registros de 12 sedes rurales.",
    tabla: {
      titulo: "Deserción durante el año escolar en 12 sedes rurales, 2025",
      columnas: ["Situación del transporte escolar", "Sedes", "Estudiantes", "Deserción"],
      filas: [
        ["Funcionó todo el año", "5", "640", "3,1 %"],
        ["Se interrumpió uno o más meses", "4", "510", "7,8 %"],
        ["La sede no tiene transporte", "3", "290", "9,6 %"]
      ],
      nota: "Fuente: datos ficticios. La mitad de los retiros ocurrió entre abril y junio, meses de la cosecha principal de café en el municipio."
    }
  },
  {
    id: "ics-t13",
    modulo: "ics",
    tipo: "informativo-continuo",
    genero: "Proyecto de investigación",
    titulo: "Parir entre dos mundos: atención prenatal de mujeres wayuu",
    cuerpo:
      "En la zona rural de un municipio de La Guajira, la asistencia de mujeres wayuu a los controles prenatales es baja, y las muertes maternas superan ampliamente el promedio nacional. Algunos funcionarios del hospital explican la situación por «las creencias» de las comunidades; líderes wayuu, en cambio, hablan de distancias de varias horas, falta de transporte, maltrato en los servicios y desconocimiento del papel de las parteras tradicionales.\n\nUn grupo de investigación en salud pública y psicología, con una docente wayuu en el equipo, quiere comprender cómo viven las mujeres la atención prenatal en los servicios de salud y qué lugar ocupan en ella los saberes propios.\n\nLa mayoría de las mujeres de las rancherías habla wayuunaiki como primera lengua. Las comunidades se organizan por clanes y cuentan con autoridades tradicionales; varias de ellas han expresado molestia porque «vienen a estudiarnos y nunca regresan». El hospital y la secretaría de salud departamental se comprometieron a revisar sus protocolos con base en los resultados."
  },
  {
    id: "ics-t14",
    modulo: "ics",
    tipo: "informativo-discontinuo",
    genero: "Proyecto de investigación",
    titulo: "¿Cifras o historias? Mensajes para reducir el prejuicio hacia migrantes",
    cuerpo:
      "Un laboratorio de psicología social de una universidad de Bogotá quiere saber qué tipo de mensaje es más eficaz para reducir el prejuicio hacia personas migrantes venezolanas, con miras a orientar campañas institucionales. En la literatura hay dos apuestas: las que presentan información sobre el aporte económico de la migración y las que buscan generar empatía mediante relatos en primera persona.\n\nEl equipo diseñó un experimento con 240 estudiantes voluntarios, asignados al azar a tres condiciones de 80 personas: (a) leer el testimonio en primera persona de una enfermera venezolana que trabaja en Colombia; (b) leer un texto con cifras sobre el aporte de la población migrante a la economía; (c) leer un texto neutro sobre la geografía de los Andes, de longitud similar.\n\nInmediatamente después, cada participante respondió una escala de actitudes hacia los migrantes (1 a 7; más alto, más favorable) e indicó si apoyaría una política distrital de inclusión laboral. El protocolo fue aprobado por el comité de ética y, al final, se explicó a cada participante el propósito del estudio.",
    tabla: {
      titulo: "Resultados por condición experimental",
      columnas: ["Condición", "n", "Actitud hacia migrantes (1 a 7)", "Apoya la política de inclusión"],
      filas: [
        ["Testimonio en primera persona", "80", "5,2", "64 %"],
        ["Cifras económicas", "80", "4,9", "58 %"],
        ["Texto neutro", "80", "4,4", "45 %"]
      ],
      nota: "Fuente: datos ficticios. Medición inmediatamente después de la lectura; no hubo seguimiento posterior."
    }
  }
];

export default [
  // ───────────── ics-t01 · Reincorporación en el norte del Cauca ─────────────
  {
    id: "ics-001",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.1",
    categoria: null,
    contexto: "social",
    tema: "Formular el problema",
    textoId: "ics-t01",
    caso: "",
    enunciado: "¿Cuál de los siguientes enunciados formula mejor el problema de investigación de este proyecto?",
    opciones: [
      "La reincorporación es un proceso complejo que el Estado colombiano debería fortalecer con más recursos para los firmantes.",
      "Se desconoce cómo las prácticas de las cooperativas y los vínculos con la vereda vecina inciden en que los firmantes permanezcan.",
      "Las cooperativas de café y de confecciones del antiguo ETCR del norte del Cauca han tenido ventas irregulares desde su creación.",
      "Es necesario capacitar a los socios de las cooperativas en mercadeo y ventas para que aumenten sus ingresos y logren autonomía económica."
    ],
    correcta: 1,
    explicacion: "Un problema de investigación señala un vacío de conocimiento sobre una situación concreta y delimitada: aquí, no se sabe cómo lo económico (las cooperativas) y lo comunitario (la relación con la vereda) se relacionan con la permanencia de los firmantes. Fíjate en la clave: el problema apunta a algo que hay que conocer o comprender, no a una opinión, un dato ya sabido ni una solución.",
    porQueNo: [
      "Es un juicio normativo sobre lo que el Estado «debería» hacer. Puede ser cierto, pero no plantea qué se desconoce ni qué va a investigarse.",
      null,
      "Es un dato del contexto que el equipo ya conoce. Sirve para justificar el estudio, pero describir un hecho no es plantear un problema de investigación.",
      "Propone una solución (una intervención) antes de investigar. Si ya se supiera que el mercadeo es la causa, no haría falta el estudio."
    ],
    dificultad: 2
  },
  {
    id: "ics-002",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.3",
    categoria: null,
    contexto: "social",
    tema: "Objetivo general coherente",
    textoId: "ics-t01",
    caso: "El equipo formuló esta pregunta: «¿Cómo inciden las prácticas cooperativas y los vínculos con la comunidad campesina vecina en la permanencia de los firmantes de paz en el antiguo ETCR?».",
    enunciado: "¿Cuál objetivo general es coherente con esa pregunta?",
    opciones: [
      "Comprender cómo las prácticas cooperativas y los vínculos con la comunidad campesina inciden en la permanencia de los firmantes.",
      "Aumentar la permanencia de los firmantes en el antiguo ETCR mediante el fortalecimiento técnico y comercial de las dos cooperativas.",
      "Describir la historia del conflicto armado en el norte del Cauca desde 1990 hasta la firma del Acuerdo de Paz de 2016.",
      "Medir las ventas mensuales de las cooperativas de café y de confecciones durante el primer semestre del año en curso."
    ],
    correcta: 0,
    explicacion: "El objetivo general responde a la pregunta con un verbo de conocimiento (comprender, analizar, explicar) y conserva sus mismos elementos: prácticas cooperativas, vínculos con la comunidad y permanencia. Una regla práctica: si conviertes el objetivo en pregunta, deberías obtener la pregunta de investigación.",
    porQueNo: [
      null,
      "«Aumentar» es una meta de intervención, no de investigación. Además supone que el fortalecimiento de las cooperativas es la respuesta, algo que el estudio aún no sabe.",
      "Es un tema de contexto, mucho más amplio y distinto de la pregunta. La historia del conflicto puede aparecer en el marco contextual, pero no es lo que se busca responder.",
      "Atiende solo un aspecto parcial (las ventas) y deja por fuera los vínculos comunitarios y la permanencia. Como mucho, podría ser una actividad dentro de un objetivo específico."
    ],
    dificultad: 1
  },
  {
    id: "ics-003",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.1",
    categoria: null,
    contexto: "social",
    tema: "Categorías de análisis",
    textoId: "ics-t01",
    caso: "Para analizar la relación entre los firmantes y la vereda campesina, el equipo decidió trabajar con la categoría «tejido social».",
    enunciado: "¿Qué conjunto de subcategorías es más coherente con ese concepto?",
    opciones: [
      "Ingresos de cada socio, volumen de ventas de café y costos de producción de las dos cooperativas.",
      "Rango que ocupaban en el grupo armado, años de permanencia en él y tipo de formación militar recibida.",
      "Vínculos de confianza, espacios compartidos de participación y formas de reciprocidad entre vecinos.",
      "Número de habitantes, cobertura de servicios públicos y estado de las vías de acceso a la vereda."
    ],
    correcta: 2,
    explicacion: "«Tejido social» alude a las relaciones entre personas y grupos: la confianza, los espacios donde se encuentran y lo que intercambian o hacen juntos. Para operacionalizar una categoría, las subcategorías deben desprenderse de su definición; si describen otra cosa (economía, trayectoria, infraestructura), pertenecen a otro concepto.",
    porQueNo: [
      "Son indicadores de desempeño económico. Pueden interesar al estudio, pero no describen relaciones sociales entre firmantes y campesinos.",
      "Describen la trayectoria en el grupo armado, que es otra dimensión. Además, preguntar por ella sin necesidad puede generar riesgos y desconfianza.",
      null,
      "Son condiciones materiales del territorio. Influyen en la vida de la vereda, pero no son en sí mismas las relaciones que constituyen el tejido social."
    ],
    dificultad: 1
  },
  {
    id: "ics-004",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.3",
    categoria: null,
    contexto: "social",
    tema: "Investigación acción participativa",
    textoId: "ics-t01",
    caso: "",
    enunciado: "Teniendo en cuenta lo que pidieron los socios de las cooperativas en las visitas exploratorias, ¿qué enfoque metodológico es más pertinente?",
    opciones: [
      "Una encuesta estructurada aplicada por encuestadores externos a todos los socios, para evitar que ellos influyan en las respuestas.",
      "Un diseño experimental que compare las cooperativas del antiguo ETCR con otras cooperativas del departamento.",
      "Un análisis documental de los informes de las cooperativas, para no exponer a los firmantes a riesgos de seguridad.",
      "Una investigación acción participativa, en la que los socios participen en definir preguntas, analizar y usar resultados."
    ],
    correcta: 3,
    explicacion: "La investigación acción participativa (IAP), con raíces en la obra de Orlando Fals Borda, integra a la comunidad como coinvestigadora y orienta el conocimiento hacia la transformación de su realidad. Responde a lo que pidieron los socios: participar en las preguntas y el análisis, y que el estudio les sirva. Fíjate en que el método se elige por su coherencia con el problema y con el contexto, no por su prestigio.",
    porQueNo: [
      "Trata a los socios solo como fuente de datos, justo lo que pidieron evitar. Además, una encuesta cerrada difícilmente capta procesos comunitarios complejos.",
      "No es posible asignar al azar a las cooperativas ni controlar sus condiciones; comparar con otras no permite atribuir causas y no responde al interés de los socios.",
      "Cuidar la seguridad es indispensable, pero eso se logra con protocolos (anonimato, lugares seguros), no renunciando a la voz de los firmantes. Los informes no muestran los vínculos.",
      null
    ],
    dificultad: 1
  },
  {
    id: "ics-005",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.2",
    categoria: null,
    contexto: "social",
    tema: "Devolución segura de resultados",
    textoId: "ics-t01",
    caso: "Entre los hallazgos hay testimonios que critican a algunos líderes de la vereda y relatos en los que se menciona a firmantes que han recibido amenazas.",
    enunciado: "¿Cuál es la forma más adecuada de socializar estos resultados?",
    opciones: [
      "Publicar el informe completo con nombres propios, porque así los hallazgos ganan credibilidad y se visibilizan las amenazas.",
      "Devolverlos primero a los participantes, validarlos con ellos y omitir datos que permitan identificar a quienes corren riesgo.",
      "Presentarlos solo en una revista indexada, sin socializarlos en el territorio, para que ningún actor local conozca su contenido.",
      "Entregar las entrevistas a la fuerza pública para que proteja a los firmantes amenazados que se mencionan en los relatos."
    ],
    correcta: 1,
    explicacion: "Socializar implica valorar los efectos de los resultados sobre los grupos de interés. La devolución a los participantes permite validar las interpretaciones (y cumple el compromiso de que el estudio «les sirva»), mientras que anonimizar y omitir datos sensibles protege su integridad. Aquí el criterio es doble: pertinencia para la comunidad y principio de no hacer daño.",
    porQueNo: [
      "Identificar a personas amenazadas o a quienes critican a líderes locales puede ponerlas en peligro y romper la confidencialidad pactada. La credibilidad no justifica ese riesgo.",
      null,
      "Esconder los resultados de la comunidad incumple la devolución y el compromiso adquirido. Proteger no significa excluir a los participantes de su propio conocimiento.",
      "Entregar información confidencial a un tercero sin consentimiento viola la confidencialidad; si hay amenazas, las rutas de protección se activan con la persona afectada y con su autorización."
    ],
    dificultad: 2
  },

  // ───────────── ics-t02 · Salud mental en universitarios ─────────────
  {
    id: "ics-006",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.2",
    categoria: null,
    contexto: "clinico",
    tema: "Pregunta coherente con el problema",
    textoId: "ics-t02",
    caso: "",
    enunciado: "¿Qué pregunta de investigación es coherente con el problema y con el diseño descrito?",
    opciones: [
      "¿Qué tratamiento psicológico es más eficaz para reducir la depresión en adultos jóvenes que estudian en universidades?",
      "¿Deberían las universidades públicas contratar más psicólogos en sus oficinas de bienestar para atender la creciente demanda actual?",
      "¿Qué relación hay entre el trabajo remunerado, la carga académica y el apoyo social y los síntomas de ansiedad y depresión?",
      "¿Cuántos psicólogos trabajan actualmente en la oficina de bienestar y cuántas consultas atiende cada uno por semana?"
    ],
    correcta: 2,
    explicacion: "La pregunta debe poder responderse con el diseño elegido (encuesta transversal con escalas y preguntas sobre condiciones de vida) y apuntar al problema (el aumento de la demanda de atención y su relación con la vida universitaria). Cuando evalúes una pregunta, revisa tres cosas: si es coherente con el problema, si es investigable con los datos que se recogerán y si no es una pregunta normativa.",
    porQueNo: [
      "Es una pregunta de eficacia de intervenciones, que requeriría un ensayo clínico. El estudio no compara tratamientos.",
      "Es una pregunta normativa («¿deberían?»): se responde con una decisión institucional, no con datos. Los resultados podrían informarla, pero no es la pregunta del estudio.",
      null,
      "Indaga por la capacidad de la oficina, no por la salud mental de los estudiantes ni por sus condiciones. Además, se responde con un registro administrativo."
    ],
    dificultad: 1
  },
  {
    id: "ics-007",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.2",
    categoria: null,
    contexto: "clinico",
    tema: "Uso crítico de antecedentes",
    textoId: "ics-t02",
    caso: "En la revisión de antecedentes, el equipo encontró un estudio de 2019 en una universidad privada de Medellín que reportó un 18 % de estudiantes con síntomas de ansiedad moderados o graves. Ese estudio usó otra escala y aplicó los cuestionarios en salones de clase seleccionados al azar.",
    enunciado: "¿Cómo debería usar el equipo este antecedente?",
    opciones: [
      "Como referencia para contrastar sus hallazgos, teniendo en cuenta las diferencias de población, instrumento, año y muestreo.",
      "Como prueba de que la ansiedad aumentó entre 2019 y 2025, pues las cifras actuales de la universidad bogotana son más altas.",
      "Descartarlo, porque un antecedente solo es válido si se hizo en la misma universidad y con exactamente el mismo instrumento.",
      "Adoptar su cifra como estimación para la universidad bogotana, con lo que se podría reducir el tamaño de la encuesta actual."
    ],
    correcta: 0,
    explicacion: "Los antecedentes sirven para situar el estudio, comparar y detectar vacíos, pero se leen críticamente: población, instrumento, momento histórico y forma de muestreo cambian las cifras. Compararlas sin esas precauciones lleva a conclusiones falsas, como inferir una tendencia temporal a partir de dos estudios distintos.",
    porQueNo: [
      null,
      "Son estudios con poblaciones, escalas y muestreos diferentes; la diferencia puede deberse a esas variaciones y no a un aumento real. Para hablar de tendencia se necesitan mediciones comparables.",
      "Es un criterio demasiado estricto: los antecedentes valiosos rara vez son idénticos al estudio propio. Lo importante es reconocer sus diferencias al usarlos.",
      "Una cifra de otra población no reemplaza la medición propia. Generalizar de una universidad privada de Medellín a una pública de Bogotá no tiene sustento."
    ],
    dificultad: 3
  },
  {
    id: "ics-008",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.3",
    categoria: null,
    contexto: "clinico",
    tema: "Ética: riesgo y consentimiento",
    textoId: "ics-t02",
    caso: "",
    enunciado: "Uno de los ítems del cuestionario indaga por pensamientos de muerte o de hacerse daño. ¿Qué procedimiento debe prever el equipo?",
    opciones: [
      "Eliminar el ítem, porque la Resolución 8430 de 1993 prohíbe preguntar por ideación suicida en estudios con estudiantes.",
      "Omitir el consentimiento, porque un cuestionario en línea se considera siempre una investigación sin riesgo según la norma.",
      "Informar a los docentes los nombres de quienes puntúen alto, para que les hagan seguimiento desde el aula de clase.",
      "Pedir consentimiento informado que explique riesgos y confidencialidad, y ofrecer una ruta de atención a quien la necesite."
    ],
    correcta: 3,
    explicacion: "La Resolución 8430 de 1993 (Ministerio de Salud) clasifica las investigaciones según su riesgo (artículo 11): un cuestionario que aborda aspectos sensibles de la conducta, como la ideación suicida, no es «sin riesgo», sino al menos de riesgo mínimo. Por eso se requiere consentimiento informado (artículos 14 y 15) y proteger la privacidad (artículo 8). La buena práctica añade un protocolo para orientar hacia atención a quien reporte riesgo.",
    porQueNo: [
      "La norma no prohíbe esa pregunta; exige manejarla con las garantías éticas. Eliminarla, además, quitaría información relevante para la salud de los estudiantes.",
      "Que sea en línea no lo vuelve «sin riesgo»: la norma reserva esa categoría para estudios que no tratan aspectos sensibles de la conducta. Este sí los trata.",
      "Revelar datos de salud a docentes viola la confidencialidad y puede estigmatizar a los estudiantes. La remisión se hace por canales de atención, con su autorización.",
      null
    ],
    dificultad: 2
  },
  {
    id: "ics-009",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.1",
    categoria: null,
    contexto: "clinico",
    tema: "Frecuencias relativas",
    textoId: "ics-t02",
    caso: "",
    enunciado: "¿Por qué es adecuado que la tabla presente porcentajes y no solo el número de estudiantes con síntomas en cada grupo?",
    opciones: [
      "Porque los porcentajes eliminan el sesgo que produce una muestra de participación voluntaria.",
      "Porque los grupos tienen tamaños distintos y las cifras absolutas no permiten compararlos.",
      "Porque los porcentajes muestran que trabajar causa síntomas, algo que las cifras absolutas ocultan.",
      "Porque las escalas GAD-7 y PHQ-9 solo producen resultados en forma de porcentaje de síntomas."
    ],
    correcta: 1,
    explicacion: "Organizar la información implica elegir la forma que permite comparar. Como los grupos son de tamaños muy diferentes (855 que no trabajan frente a 310 que trabajan 20 horas o más), contar casos favorecería al grupo más grande. Las frecuencias relativas (porcentajes) ponen a los grupos en la misma escala.",
    porQueNo: [
      "El sesgo de autoselección viene de cómo se obtuvo la muestra; ninguna forma de presentar los datos lo corrige.",
      null,
      "Ninguna forma de presentar los datos convierte una asociación en causalidad; para eso se necesitaría otro diseño.",
      "Las escalas producen puntajes individuales; los porcentajes son una forma de resumir a cuántos superan un punto de corte."
    ],
    dificultad: 1
  },
  {
    id: "ics-010",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.2",
    categoria: null,
    contexto: "clinico",
    tema: "Interpretar sin generalizar",
    textoId: "ics-t02",
    caso: "",
    enunciado: "¿Cuál conclusión se sustenta en los datos de la tabla?",
    opciones: [
      "Los síntomas son más frecuentes con mucho trabajo y poco apoyo social, aunque la muestra voluntaria limita generalizar.",
      "Trabajar 20 horas o más causa ansiedad; por eso la universidad debería restringir el trabajo de sus estudiantes.",
      "El 41 % de los 18.000 estudiantes matriculados tiene síntomas de ansiedad moderados o graves en la actualidad.",
      "El apoyo social influye menos en la depresión que en la ansiedad, porque la brecha entre los dos grupos es menor en depresión."
    ],
    correcta: 0,
    explicacion: "La tabla muestra asociaciones: los porcentajes son más altos entre quienes trabajan 20 horas o más y, sobre todo, entre quienes tienen poco apoyo social. Una buena interpretación se ciñe a eso y reconoce los límites: un diseño transversal no prueba causas y una muestra voluntaria (1.450 de 18.000) no permite extender las cifras a toda la universidad.",
    porQueNo: [
      null,
      "Salta de una asociación a una causa y a una recomendación. Con un diseño transversal no se sabe si el trabajo produce los síntomas o si intervienen otros factores, como la situación económica.",
      "El 41 % corresponde solo al subgrupo que trabaja 20 horas o más, y además se calculó sobre quienes respondieron, no sobre todos los matriculados.",
      "Lee mal la tabla: en depresión la brecha es de 25 puntos (47 % frente a 22 %) y en ansiedad de 22 (49 % frente a 27 %). La diferencia es mayor en depresión."
    ],
    dificultad: 3
  },

  // ───────────── ics-t03 · Economía del cuidado ─────────────
  {
    id: "ics-011",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.1",
    categoria: null,
    contexto: "social",
    tema: "Problema sin presupuestos",
    textoId: "ics-t03",
    caso: "",
    enunciado: "¿Cuál enunciado plantea adecuadamente el problema que motiva este estudio?",
    opciones: [
      "Las mujeres de estas localidades cuidan más que los hombres porque tienen una disposición natural para atender y proteger a otros.",
      "¿Cuántas horas a la semana dedican las mujeres de Barranquilla a cocinar, limpiar y cuidar a los miembros del hogar?",
      "Barranquilla debería crear un sistema distrital de cuidado como el que ya han puesto en marcha otras ciudades del país.",
      "El cuidado no remunerado parece recaer sobre las mujeres y limitar su estudio y empleo, pero se desconoce su magnitud local."
    ],
    correcta: 3,
    explicacion: "El problema articula una situación observada (las mujeres dejan cursos y empleos por cuidar), una sospecha razonable (la carga se reparte de forma desigual) y un vacío de conocimiento (no hay cifras locales). Distingue: el problema se enuncia como situación por conocer; la pregunta, entre signos de interrogación; la propuesta de política, como deber ser.",
    porQueNo: [
      "Afirma una causa esencialista sin evidencia y da por resuelto lo que habría que investigar. Ese presupuesto sesga el estudio desde el inicio.",
      "Es una pregunta descriptiva que podría derivarse del problema, pero no expone la situación ni el vacío que justifican investigar.",
      "Es una recomendación de política pública. Podría ser un uso posterior de los resultados, no el problema que se investiga.",
      null
    ],
    dificultad: 2
  },
  {
    id: "ics-012",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.1",
    categoria: null,
    contexto: "social",
    tema: "Operacionalizar una variable",
    textoId: "ics-t03",
    caso: "",
    enunciado: "¿Cuál es la definición operacional más adecuada de «trabajo de cuidado no remunerado» para la encuesta?",
    opciones: [
      "La percepción de cada mujer sobre cuánto valora su familia las labores domésticas que realiza en el hogar.",
      "El número total de personas que viven en el hogar, incluidas aquellas que requieren cuidados especiales.",
      "Las horas semanales dedicadas, sin pago, a tareas domésticas y a atender a niños, mayores o enfermos.",
      "Los ingresos que cada mujer dejó de recibir durante el último año por no tener un empleo formal estable."
    ],
    correcta: 2,
    explicacion: "Operacionalizar es traducir un concepto en algo observable y medible. La definición debe recoger sus componentes (tareas domésticas y de atención a personas), su condición (sin pago) y una unidad de medida (horas semanales), que es justamente lo que la encuesta preguntó. Las demás opciones miden variables relacionadas, pero distintas.",
    porQueNo: [
      "Mide el reconocimiento del cuidado, que es otra variable (más subjetiva). Puede ser interesante, pero no dice cuánto trabajo de cuidado se hace.",
      "Es un posible factor asociado a la demanda de cuidado, no el trabajo realizado: dos hogares del mismo tamaño pueden repartir la carga de formas muy diferentes.",
      null,
      "Es el costo de oportunidad del cuidado, una consecuencia económica. No mide el trabajo de cuidado en sí."
    ],
    dificultad: 2
  },
  {
    id: "ics-013",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.2",
    categoria: null,
    contexto: "social",
    tema: "Leer brechas en una tabla",
    textoId: "ics-t03",
    caso: "",
    enunciado: "¿Qué interpretación de la tabla es correcta?",
    opciones: [
      "En los hogares sin niños pequeños ni personas dependientes la carga es equitativa, pues ambas cifras son bajas.",
      "La brecha entre mujeres y hombres está en todos los hogares y se amplía cuando hay niños o personas dependientes.",
      "Los hombres de hogares con niños pequeños dedican menos horas al cuidado que los de hogares sin dependientes.",
      "La mayoría de las mujeres que cuidan a una persona mayor o con discapacidad dependiente dejó de estudiar o de trabajar."
    ],
    correcta: 1,
    explicacion: "Interpretar exige comparar con cuidado: la diferencia entre mujeres y hombres es de 38 horas en hogares con niños pequeños, 34 con personas dependientes y 15 en los demás. La desigualdad existe siempre y crece con la demanda de cuidado. Los grupos focales del diseño mixto servirán para comprender cómo se produce y se negocia esa brecha.",
    porQueNo: [
      "Aun allí las mujeres dedican casi el triple de horas (24 frente a 9). Que las cifras sean más bajas no significa que se repartan por igual.",
      null,
      "Es al revés: los hombres de hogares con niños pequeños dedican 14 horas y los de hogares sin dependientes, 9.",
      "El dato es 41 %, que no es la mayoría. Además, es el porcentaje de mujeres de ese tipo de hogar, no solo de las que cuidan directamente."
    ],
    dificultad: 2
  },
  {
    id: "ics-014",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.1",
    categoria: null,
    contexto: "social",
    tema: "Uso en política pública",
    textoId: "ics-t03",
    caso: "",
    enunciado: "La Secretaría de la Mujer quiere usar los resultados. ¿Cuál uso es coherente con lo que el estudio permite afirmar?",
    opciones: [
      "Priorizar servicios de cuidado, como jardines y centros de respiro, en hogares con niños o dependientes de estas localidades.",
      "Afirmar que en toda la región Caribe colombiana las mujeres dedican 52 horas semanales al cuidado de niños menores de cinco años.",
      "Demostrar que los hombres de estas localidades se niegan a asumir tareas de cuidado aunque tengan tiempo disponible.",
      "Diseñar campañas para que las mujeres dejen de cuidar a sus familiares y se dediquen a buscar empleo formal."
    ],
    correcta: 0,
    explicacion: "Un uso legítimo de los resultados se ajusta a su alcance: la muestra es aleatoria en tres localidades, así que sirve para orientar decisiones allí, y los datos señalan dónde la carga es más alta y se asocia con abandono de estudios o empleo. Priorizar servicios que redistribuyan el cuidado responde directamente a ese hallazgo.",
    porQueNo: [
      null,
      "Generaliza más allá de la muestra: los datos son de tres localidades de Barranquilla, no de toda la región Caribe.",
      "La encuesta mide horas, no intenciones ni negativas. Atribuir una actitud a los hombres excede lo que los datos muestran; los grupos focales tampoco los incluyeron.",
      "Desconoce que el cuidado es necesario y lo trata como un problema individual de las mujeres. El hallazgo apunta a redistribuir la carga, no a suprimirla."
    ],
    dificultad: 2
  },

  // ───────────── ics-t04 · Violencia escolar ─────────────
  {
    id: "ics-015",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.3",
    categoria: null,
    contexto: "educativo",
    tema: "Objetivos específicos",
    textoId: "ics-t04",
    caso: "El objetivo general del estudio es: «Evaluar el efecto del programa Pactos de aula en la frecuencia de agresiones entre pares en estudiantes de sexto y séptimo grado».",
    enunciado: "¿Qué conjunto de objetivos específicos es coherente con ese objetivo general?",
    opciones: [
      "Implementar el programa en todos los colegios de Medellín; capacitar a los docentes; reducir la agresión a cero.",
      "Describir la violencia urbana en las comunas; identificar los grupos armados del sector; analizar su historia.",
      "Medir las agresiones antes y después; compararlas con colegios sin programa; identificar qué tipo de agresión cambia.",
      "Demostrar que el programa funciona; convencer a los rectores de aplicarlo; difundir sus beneficios en los medios."
    ],
    correcta: 2,
    explicacion: "Los objetivos específicos desagregan el general en pasos de conocimiento que, sumados, permiten alcanzarlo: medir, comparar e identificar diferencias son justo lo que se necesita para evaluar un efecto. Fíjate en los verbos: los de investigación (medir, comparar, describir, analizar) se distinguen de los de acción (implementar, capacitar) y de los que presuponen el resultado (demostrar).",
    porQueNo: [
      "Son metas de intervención o gestión, no de investigación. Además, «reducir a cero» es una meta del programa, no algo que el estudio pueda proponerse.",
      "Se alejan del objeto del estudio (el efecto del programa en las aulas). El contexto puede describirse, pero no son los objetivos de esta evaluación.",
      null,
      "«Demostrar que funciona» presupone el resultado y sesga la evaluación; «convencer» y «difundir» son acciones de promoción, no objetivos de investigación."
    ],
    dificultad: 2
  },
  {
    id: "ics-016",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.3",
    categoria: null,
    contexto: "educativo",
    tema: "Diseño cuasiexperimental",
    textoId: "ics-t04",
    caso: "",
    enunciado: "¿Cómo se clasifica el diseño de este estudio y qué precaución exige?",
    opciones: [
      "Es experimental; la sola presencia de un grupo de comparación garantiza que cualquier diferencia observada se deba al programa.",
      "Es correlacional; como no hubo asignación al azar, no tiene sentido comparar a los grupos antes y después.",
      "Es etnográfico; el seguimiento durante el año escolar exige observación participante continua en las aulas.",
      "Es cuasiexperimental; exige verificar que los grupos sean comparables al inicio, pues no hubo asignación al azar."
    ],
    correcta: 3,
    explicacion: "Hay una intervención, un grupo de comparación y mediciones antes y después, pero los colegios no se asignaron al azar (los rectores se ofrecieron). Eso define un diseño cuasiexperimental con grupo de comparación no equivalente. Como los grupos pueden diferir de entrada (por ejemplo, rectores más motivados), la medición inicial sirve para verificar su equivalencia y para analizar cambios y no solo valores finales.",
    porQueNo: [
      "Sin asignación aleatoria no es un experimento verdadero, y un grupo de comparación no basta para descartar explicaciones alternativas, como la motivación de los colegios que se ofrecieron.",
      "En un diseño correlacional no se introduce una intervención. Y comparar antes y después es precisamente lo que permite compensar, en parte, la falta de asignación al azar.",
      "El estudio usa un cuestionario estandarizado y busca estimar un efecto; no pretende describir la cultura escolar desde dentro, que es lo propio de la etnografía.",
      null
    ],
    dificultad: 1
  },
  {
    id: "ics-017",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.1",
    categoria: null,
    contexto: "educativo",
    tema: "Seleccionar la comparación",
    textoId: "ics-t04",
    caso: "",
    enunciado: "Para estimar el efecto del programa, ¿qué información de la tabla debe seleccionar y comparar el equipo?",
    opciones: [
      "El cambio de febrero a noviembre en los colegios con programa frente al cambio en los de comparación.",
      "Solo los porcentajes de noviembre de ambos grupos, porque reflejan la situación al terminar el programa.",
      "Solo el cambio de febrero a noviembre en los colegios con programa, pues allí fue donde se intervino.",
      "La diferencia entre agresión verbal y física en noviembre, sumando los datos de los cuatro colegios."
    ],
    correcta: 0,
    explicacion: "En un cuasiexperimento con medición antes y después, la comparación clave es la diferencia de cambios: cuánto bajó la agresión donde hubo programa frente a cuánto bajó donde no lo hubo. El cambio en el grupo de comparación muestra lo que habría pasado de todos modos (por maduración, el clima del año escolar, etc.).",
    porQueNo: [
      null,
      "Comparar solo el final ignora de dónde partía cada grupo. Si un grupo empezó con más agresión, la foto final engaña.",
      "Sin el grupo de comparación no sabrías si la reducción se debió al programa o a otros factores que afectaron a todos los colegios.",
      "Mezcla a los grupos y pierde la comparación que interesa. La distinción entre tipos de agresión es útil, pero dentro de cada grupo."
    ],
    dificultad: 2
  },
  {
    id: "ics-018",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.2",
    categoria: null,
    contexto: "educativo",
    tema: "Interpretar resultados pre-post",
    textoId: "ics-t04",
    caso: "",
    enunciado: "¿Qué conclusión es más precisa a partir de la tabla?",
    opciones: [
      "El programa redujo a la mitad toda forma de agresión en los colegios donde se aplicó durante el año escolar.",
      "La reducción fue mayor con el programa, sobre todo en agresión verbal; en la física el cambio fue similar en ambos.",
      "Como los colegios de comparación también mejoraron durante el año, se concluye que el programa no tuvo ningún efecto observable.",
      "El programa eliminó las diferencias en agresión física, pues en noviembre ambos grupos reportan el mismo 10 %."
    ],
    correcta: 1,
    explicacion: "La agresión verbal bajó 11 puntos con el programa (28 % a 17 %) y solo 3 en comparación (27 % a 24 %); la física bajó 2 y 1 puntos, una diferencia mínima. Una interpretación rigurosa distingue dónde hay un efecto probable y dónde no, y recuerda que, sin asignación al azar, el resultado es indicativo y no concluyente.",
    porQueNo: [
      "Exagera: la agresión verbal bajó cerca de un 40 % y la física apenas cambió. Generalizar «toda forma de agresión» no se sostiene.",
      null,
      "Que el grupo de comparación mejore un poco no anula el efecto: precisamente se compara cuánto más mejoró el grupo con programa.",
      "En agresión física los dos grupos estaban casi igual al inicio (12 % y 11 %) y casi igual al final; no hubo diferencias que eliminar ni un efecto claro."
    ],
    dificultad: 3
  },
  {
    id: "ics-019",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.2",
    categoria: null,
    contexto: "educativo",
    tema: "Socializar en la comunidad educativa",
    textoId: "ics-t04",
    caso: "Al desagregar los datos, el equipo encontró que en un curso de séptimo de uno de los colegios con programa la agresión aumentó.",
    enunciado: "¿Cómo deberían presentarse los resultados a directivos, docentes, familias y estudiantes?",
    opciones: [
      "Publicar en cartelera una clasificación de cursos según su nivel de agresión, para motivar a los que salieron peor.",
      "Mostrar solo los resultados positivos del programa, para no desmotivar a los docentes que lo aplicaron durante el año.",
      "Presentar resultados agregados, sin señalar cursos ni personas, y analizar con la comunidad cómo ajustar el programa.",
      "Informar solo al rector del colegio, para evitar conflictos entre familias y docentes por los resultados negativos."
    ],
    correcta: 2,
    explicacion: "Socializar con grupos de interés implica pensar en los efectos de lo que se comunica. Los datos agregados protegen a estudiantes y docentes de la estigmatización, y el diálogo con la comunidad convierte los resultados, incluidos los desfavorables, en insumos de mejora. Ocultar hallazgos o exponer a un curso son dos errores opuestos.",
    porQueNo: [
      "Señalar a un curso lo estigmatiza y puede aumentar la agresión. El cuestionario fue anónimo y la socialización debe respetar ese compromiso.",
      "Omitir resultados desfavorables es un sesgo de reporte que falsea la evaluación e impide mejorar el programa.",
      null,
      "Restringir la información a un solo actor excluye a quienes participaron y deben conocer y usar los resultados."
    ],
    dificultad: 2
  },

  // ───────────── ics-t05 · Redes sociales en adolescentes ─────────────
  {
    id: "ics-020",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.2",
    categoria: null,
    contexto: "educativo",
    tema: "Pregunta investigable",
    textoId: "ics-t05",
    caso: "",
    enunciado: "¿Qué pregunta de investigación es coherente con el problema y puede responderse con el diseño descrito?",
    opciones: [
      "¿Por qué los adolescentes de hoy dependen mucho más de la tecnología que los de las generaciones anteriores?",
      "¿Debería prohibirse el uso de celulares en todos los colegios públicos y privados de Bucaramanga?",
      "¿Cuál es la red social más usada por los adolescentes colombianos según su región de residencia?",
      "¿Cómo se relaciona el tiempo en redes sociales con las horas de sueño y la autoestima de los estudiantes?"
    ],
    correcta: 3,
    explicacion: "La pregunta recoge las variables que el estudio mide (tiempo en redes, sueño y autoestima) y pide una relación, que es lo que un diseño correlacional puede responder. Fíjate en que no da por sentada la respuesta: no dice «¿cómo dañan las redes...?», sino «¿cómo se relaciona...?».",
    porQueNo: [
      "Presupone una mayor dependencia y exige comparar generaciones, algo que una medición única en adolescentes actuales no permite.",
      "Es una pregunta normativa: se responde con una decisión de política, no con datos, aunque los datos puedan informarla.",
      "Es descriptiva y de otra escala (nacional, por regiones); no se relaciona con la somnolencia ni con el ánimo que motivaron el estudio.",
      null
    ],
    dificultad: 1
  },
  {
    id: "ics-021",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.1",
    categoria: null,
    contexto: "educativo",
    tema: "Validez de la medición",
    textoId: "ics-t05",
    caso: "",
    enunciado: "¿Qué propósito metodológico cumple registrar el tiempo de pantalla del celular además del autorreporte?",
    opciones: [
      "Aumentar el tamaño de la muestra, porque cada estudiante aporta dos registros a los análisis estadísticos.",
      "Contrastar dos medidas del mismo constructo y fortalecer la validez, pues el autorreporte suele ser impreciso.",
      "Garantizar la confiabilidad test-retest, ya que el mismo estudiante queda medido en dos momentos diferentes del día.",
      "Convertir el tiempo en redes en una categoría cualitativa que permita identificar el uso problemático."
    ],
    correcta: 1,
    explicacion: "La validez se pregunta si medimos lo que decimos medir. Las personas suelen calcular mal el tiempo que pasan en el celular, así que contrastar el autorreporte con un registro objetivo permite saber qué tan precisa es la medida. Usar varias fuentes para un mismo constructo es una forma de triangulación metodológica.",
    porQueNo: [
      "La muestra sigue siendo de 900 personas: dos medidas de la misma persona no son dos participantes.",
      null,
      "El test-retest consiste en repetir la misma medida en dos momentos para ver su estabilidad. Aquí se usan dos medidas distintas en el mismo momento.",
      "El registro del celular es un dato numérico (minutos), no una categoría cualitativa; y por sí solo no define qué es un uso problemático."
    ],
    dificultad: 2
  },
  {
    id: "ics-022",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.2",
    categoria: null,
    contexto: "educativo",
    tema: "Correlación y causalidad",
    textoId: "ics-t05",
    caso: "",
    enunciado: "¿Cuál interpretación de los resultados es correcta?",
    opciones: [
      "Hay una asociación negativa moderada con el sueño y muy débil con la autoestima; los datos no prueban causas.",
      "El uso de redes causa la disminución de las horas de sueño, ya que la correlación entre ambas es negativa.",
      "Como la correlación con autoestima es negativa, más de la mitad de quienes usan más de 4 horas la tiene baja.",
      "La relación con la autoestima es más fuerte, pues esta baja 1,6 puntos y el sueño solo 1,3 horas entre grupos."
    ],
    correcta: 0,
    explicacion: "El coeficiente r indica dirección y fuerza de una asociación lineal: −0,38 es una relación negativa moderada y −0,12, una muy débil. En un diseño transversal la asociación no prueba causalidad: podría ser que dormir mal lleve a usar más el celular, o que otro factor (como la ansiedad) influya en ambas. Para comparar fuerzas de relación se usan los coeficientes, no diferencias en escalas distintas.",
    porQueNo: [
      null,
      "Una correlación negativa no indica causalidad; el diseño no permite saber qué ocurre primero ni descartar terceras variables.",
      "La correlación no informa cuántas personas tienen autoestima baja; además, el promedio de ese grupo (19,8 sobre 30) no indica que la mayoría la tenga baja.",
      "Compara diferencias en unidades distintas (puntos de una escala y horas). La fuerza de la asociación la indican los coeficientes, y el del sueño es mayor."
    ],
    dificultad: 3
  },
  {
    id: "ics-023",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.1",
    categoria: null,
    contexto: "educativo",
    tema: "Uso prudente de hallazgos",
    textoId: "ics-t05",
    caso: "",
    enunciado: "La Secretaría de Educación quiere tomar decisiones con estos resultados. ¿Qué uso es coherente con su alcance?",
    opciones: [
      "Prohibir los celulares en los colegios, ya que el estudio demostró que las redes sociales deterioran la autoestima.",
      "Diagnosticar como adictos a las redes a los estudiantes que reportan más de cuatro horas diarias de uso.",
      "Diseñar con familias acciones sobre el uso nocturno del celular y evaluarlas con un diseño que estime su efecto.",
      "Descartar cualquier acción, porque una correlación de −0,38 se considera irrelevante en ciencias sociales."
    ],
    correcta: 2,
    explicacion: "Los resultados señalan una asociación moderada entre uso de redes y menos horas de sueño. Eso justifica acciones prudentes enfocadas en el sueño (por ejemplo, el uso nocturno del celular) y, como no prueba causas, conviene evaluarlas con un diseño que sí permita estimar efectos. Un buen uso de los resultados no exagera ni desprecia lo que muestran.",
    porQueNo: [
      "El estudio no demostró causalidad, y la relación con autoestima es muy débil (r = −0,12). La medida va más allá de lo que los datos sustentan.",
      "Un estudio poblacional no diagnostica a individuos, y «más de 4 horas» no es un criterio clínico de adicción. Etiquetar así puede estigmatizar.",
      null,
      "Una correlación de −0,38 es moderada y relevante en ciencias sociales. Ignorarla también es un mal uso de los resultados."
    ],
    dificultad: 2
  },

  // ───────────── ics-t06 · Migración venezolana en Cúcuta ─────────────
  {
    id: "ics-024",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.1",
    categoria: null,
    contexto: "social",
    tema: "Tema frente a problema",
    textoId: "ics-t06",
    caso: "",
    enunciado: "¿Cuál de los siguientes enunciados corresponde a un problema de investigación y no solo a un tema?",
    opciones: [
      "La migración venezolana en Colombia y sus efectos en el mercado laboral de las ciudades de frontera.",
      "Muchos migrantes con formación trabajan en oficios distintos y se desconoce qué barreras lo explican.",
      "La xenofobia es un problema moral que la sociedad colombiana debe superar con educación y diálogo.",
      "¿Cuántas personas venezolanas viven actualmente en Cúcuta y en su área metropolitana fronteriza?"
    ],
    correcta: 1,
    explicacion: "Un tema es un campo amplio («la migración venezolana»); un problema delimita una situación concreta que genera una pregunta: personas formadas que trabajan por debajo de su formación, sin que se sepa por qué. Esa delimitación (quiénes, dónde, qué se desconoce) es la que orienta todo el diseño.",
    porQueNo: [
      "Es un tema o un título general: no dice qué situación específica se estudia ni qué se desconoce.",
      null,
      "Es un juicio de valor. Puede motivar a investigar, pero no plantea qué se va a conocer.",
      "Es una pregunta descriptiva que se responde con un dato censal; no expresa la situación problemática del proyecto."
    ],
    dificultad: 1
  },
  {
    id: "ics-025",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.2",
    categoria: null,
    contexto: "social",
    tema: "Contexto y antecedentes",
    textoId: "ics-t06",
    caso: "",
    enunciado: "Al revisar los estudios hechos en Bogotá y Medellín, ¿qué rasgo del contexto de Cúcuta debe considerar el equipo antes de usarlos?",
    opciones: [
      "Que sus hallazgos pueden trasladarse sin ajustes, pues la discriminación funciona igual en todo el país.",
      "Que en Cúcuta no hay antecedentes propios, de modo que el estudio puede omitir la revisión de literatura.",
      "Que en la frontera la situación migratoria es homogénea, lo que hace innecesario distinguir entre distintos tipos de migrantes.",
      "Que en la frontera hay migración pendular, retornados y familias binacionales, y hay que precisar quién es migrante."
    ],
    correcta: 3,
    explicacion: "Analizar antecedentes implica preguntarse en qué se parece y en qué difiere su contexto del propio. Una ciudad de frontera tiene dinámicas que no existen en Bogotá o Medellín (personas que cruzan a diario, retornados, familias mixtas), y eso obliga a definir con cuidado la población y a no trasladar conclusiones de forma mecánica.",
    porQueNo: [
      "Supone que los fenómenos sociales son iguales en cualquier lugar. Los antecedentes orientan, pero sus resultados dependen del contexto.",
      "La falta de estudios locales es un vacío que justifica el proyecto, no una razón para omitir la revisión; los estudios de otras ciudades siguen siendo útiles.",
      "Es al revés: la frontera hace más diversa la situación migratoria (regulares, irregulares, pendulares, retornados), y esas diferencias importan para las barreras laborales.",
      null
    ],
    dificultad: 2
  },
  {
    id: "ics-026",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.3",
    categoria: null,
    contexto: "social",
    tema: "Muestreo en poblaciones ocultas",
    textoId: "ics-t06",
    caso: "",
    enunciado: "Como no existe un listado completo de la población, ¿qué estrategia de selección de participantes es más pertinente?",
    opciones: [
      "Un muestreo por referidos, con varias puertas de entrada por organizaciones, reconociendo sus límites para generalizar.",
      "Un muestreo aleatorio simple a partir del registro oficial de migrantes, que garantiza la inclusión de todos los casos.",
      "Encuestar solo a quienes acuden a una oficina pública de atención a migrantes, pues allí se concentra toda la población.",
      "Un muestreo por conveniencia en un único barrio, porque al ser fácil de aplicar asegura que la muestra sea representativa."
    ],
    correcta: 0,
    explicacion: "En poblaciones «ocultas» o de difícil acceso (sin marco muestral y con temor a ser identificadas) se usan estrategias como la bola de nieve o el muestreo dirigido por los propios participantes, empezando por varias organizaciones para diversificar la muestra. Es un muestreo no probabilístico: sirve bien para la fase cualitativa y para describir, pero sus cifras no se generalizan sin cautela.",
    porQueNo: [
      null,
      "El registro oficial excluye justamente a quienes están en situación irregular; una muestra aleatoria de un listado incompleto hereda ese sesgo.",
      "Quienes van a una oficina pública suelen ser los más vinculados a las instituciones; quienes temen ser identificados quedarían fuera.",
      "La facilidad no garantiza representatividad: un solo barrio puede tener una composición muy particular. Confundir conveniencia con representatividad es un error frecuente."
    ],
    dificultad: 3
  },
  {
    id: "ics-027",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.2",
    categoria: null,
    contexto: "social",
    tema: "Confidencialidad al socializar",
    textoId: "ics-t06",
    caso: "Los resultados muestran prácticas discriminatorias de algunos empleadores. Varias personas entrevistadas están en situación migratoria irregular.",
    enunciado: "¿Qué consideración es la más importante al socializar estos resultados?",
    opciones: [
      "Entregar la base de datos con nombres a la autoridad migratoria para que regularice a quienes participaron.",
      "Evitar socializar con empresarios y gremios, pues los resultados los presentan como discriminadores.",
      "Presentar datos agregados, sin información que identifique a personas en situación irregular, a migrantes y gremios.",
      "Publicar los nombres de las empresas mencionadas en las entrevistas, para que la ciudadanía y las autoridades las sancionen."
    ],
    correcta: 2,
    explicacion: "Al socializar hay que equilibrar dos cosas: que los resultados lleguen a quienes pueden actuar (organizaciones de migrantes, gremios, autoridades locales) y que nadie quede expuesto por haber participado. Los datos agregados y anonimizados permiten discutir el problema de la discriminación sin poner en riesgo a las personas migrantes.",
    porQueNo: [
      "Aunque la intención parezca buena, entregar datos personales sin consentimiento rompe la confidencialidad y puede exponer a los participantes a sanciones o expulsión.",
      "Los empleadores son un grupo de interés clave para cambiar las prácticas. Excluirlos reduce el uso del estudio; lo adecuado es presentar los hallazgos con cuidado y rigor.",
      null,
      "Las entrevistas recogen experiencias, no pruebas judiciales; señalar empresas puede dañar a terceros y delatar a quienes trabajan allí."
    ],
    dificultad: 2
  },

  // ───────────── ics-t07 · Participación juvenil en Pasto ─────────────
  {
    id: "ics-028",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.2",
    categoria: null,
    contexto: "social",
    tema: "Pregunta sin presupuestos",
    textoId: "ics-t07",
    caso: "",
    enunciado: "¿Cuál pregunta de investigación es más coherente con la «aparente contradicción» que quiere estudiar el equipo?",
    opciones: [
      "¿Cuántos jóvenes votaron en las elecciones de consejos de juventud en todo el país?",
      "¿Qué sentido dan los jóvenes a la participación institucional y a la de los colectivos?",
      "¿Por qué los jóvenes de Pasto son apáticos frente a la política y a lo público?",
      "¿Qué mecanismo sería el más efectivo para obligar a los jóvenes a votar?"
    ],
    correcta: 1,
    explicacion: "El problema es el contraste entre la baja votación y la alta participación en colectivos. Una buena pregunta pone en relación ambos lados y busca comprenderlos desde la perspectiva de los jóvenes, sin dar por cierta la explicación de los funcionarios (la apatía), que es justo lo que se pone en duda.",
    porQueNo: [
      "Es un dato descriptivo de escala nacional que ya existe en registros electorales; no aborda la contradicción local.",
      null,
      "Presupone la apatía, que es la tesis que el propio texto cuestiona con el dato de 60 colectivos activos. Una pregunta no debe contener su respuesta.",
      "Es normativa y supone que la meta es obligar a votar; además, ignora la participación que ya existe en los colectivos."
    ],
    dificultad: 2
  },
  {
    id: "ics-029",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.3",
    categoria: null,
    contexto: "social",
    tema: "Objetivo específico pertinente",
    textoId: "ics-t07",
    caso: "El objetivo general es: «Comprender las formas de participación de los jóvenes de Pasto y su relación con los espacios institucionales de participación juvenil».",
    enunciado: "¿Cuál de los siguientes es un objetivo específico pertinente para ese objetivo general?",
    opciones: [
      "Aumentar en un 20 % la votación juvenil en las próximas elecciones de consejos de juventud.",
      "Comprender las formas de participación de los jóvenes del municipio de Pasto en la actualidad y en los últimos años.",
      "Explicar las causas de la crisis de los partidos políticos en América Latina durante este siglo.",
      "Caracterizar las formas de acción de los colectivos juveniles culturales y barriales del municipio."
    ],
    correcta: 3,
    explicacion: "Un objetivo específico es una parte del general, de menor alcance y con un verbo de conocimiento (caracterizar, describir, identificar, analizar). Caracterizar lo que hacen los colectivos aporta a comprender las formas de participación. Los objetivos específicos no repiten el general, no son metas de intervención y no lo desbordan.",
    porQueNo: [
      "Es una meta de gestión o de una campaña, no de conocimiento. Además, el estudio no puede garantizar ese resultado.",
      "Repite casi literalmente una parte del objetivo general; un específico debe desagregarlo, no reformularlo.",
      "Desborda el alcance del estudio (otra escala y otro objeto). Un objetivo específico debe estar contenido en el general.",
      null
    ],
    dificultad: 2
  },
  {
    id: "ics-030",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.2",
    categoria: null,
    contexto: "social",
    tema: "Marco normativo y población",
    textoId: "ics-t07",
    caso: "",
    enunciado: "¿Qué implicación tiene para el diseño que el Estatuto de Ciudadanía Juvenil considere jóvenes a las personas de 14 a 28 años?",
    opciones: [
      "Ayuda a delimitar la población; si incluye menores de edad, hay que prever su asentimiento y el permiso de sus acudientes.",
      "Obliga al equipo a entrevistar únicamente a los jóvenes que fueron elegidos como consejeros municipales de juventud.",
      "Impide incluir a menores de 18 años en el estudio, porque no tienen derecho a votar en ninguna elección del país.",
      "Hace innecesaria la revisión de estudios previos, pues la ley ya define con precisión qué es y cómo funciona la participación juvenil."
    ],
    correcta: 0,
    explicacion: "El marco normativo forma parte del contexto: ofrece una definición de la población que el estudio puede adoptar o discutir. Si incluye a adolescentes de 14 a 17 años, las pautas éticas exigen el consentimiento de los representantes y la aceptación (asentimiento) del menor, como lo prevé, por ejemplo, la Resolución 8430 de 1993 para la investigación en salud (artículos 25 y 26).",
    porQueNo: [
      null,
      "La ley no limita a quién puede estudiar una investigación; además, el interés del equipo está justamente en quienes participan fuera de los consejos.",
      "Es falso: en Colombia las personas de 14 a 28 años pueden votar en las elecciones de consejos de juventud, y además nada impide investigar con menores si se cumplen las garantías éticas.",
      "La ley define un mecanismo, no explica cómo participan los jóvenes. La revisión de antecedentes sigue siendo indispensable para situar el estudio."
    ],
    dificultad: 3
  },
  {
    id: "ics-031",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.1",
    categoria: null,
    contexto: "social",
    tema: "Usos legítimos e ilegítimos",
    textoId: "ics-t07",
    caso: "El estudio concluye que muchos jóvenes participan intensamente en colectivos, pero perciben el consejo de juventud como un espacio lejano, con convocatorias que no los reconocen.",
    enunciado: "¿Cuál uso de estos resultados es adecuado?",
    opciones: [
      "Concluir que el consejo de juventud debe eliminarse, porque ningún joven del municipio se interesa en él.",
      "Usar el mapa de colectivos y de sus líderes para vigilar a los jóvenes que participan en las protestas.",
      "Ajustar la convocatoria del consejo para reconocer y vincular a los colectivos que ya funcionan en la ciudad.",
      "Afirmar que todos los jóvenes colombianos prefieren los colectivos a los espacios de participación formal."
    ],
    correcta: 2,
    explicacion: "Un uso adecuado se desprende de lo que los resultados muestran y respeta a los participantes. Si el problema es que la convocatoria no reconoce las formas de participación existentes, el uso lógico es ajustarla para vincular a los colectivos. El pedido de la alcaldía de un «mapa de líderes» merece cuidado: la información debe servir a los jóvenes, no exponerlos.",
    porQueNo: [
      "Exagera el hallazgo («ningún joven») y propone algo que los resultados no sugieren: la crítica es a la forma de convocar, no a la existencia del espacio.",
      "Es un uso ilegítimo que traiciona la confianza de los participantes y puede ponerlos en riesgo; viola el principio de no hacer daño.",
      null,
      "Generaliza a todo el país a partir de un estudio en un municipio y convierte una tendencia en una afirmación absoluta («todos»)."
    ],
    dificultad: 2
  },

  // ───────────── ics-t08 · Memoria histórica ─────────────
  {
    id: "ics-032",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.1",
    categoria: null,
    contexto: "social",
    tema: "Problema en memoria histórica",
    textoId: "ics-t08",
    caso: "",
    enunciado: "¿Cuál enunciado formula mejor el problema que aborda este proyecto?",
    opciones: [
      "El conflicto armado en los Montes de María produjo miles de víctimas y desplazamientos entre 1996 y 2005.",
      "Hace falta construir un monumento que honre la memoria de las mujeres víctimas del corregimiento.",
      "Las mujeres recuerdan con más detalle los hechos violentos porque viven las emociones con mayor intensidad que los hombres.",
      "Los relatos sobre el desplazamiento omiten la experiencia de las mujeres y cómo rehicieron la vida al retornar."
    ],
    correcta: 3,
    explicacion: "El problema identifica un vacío: los relatos existentes se concentran en la violencia y dejan por fuera la experiencia de las mujeres y la reconstrucción comunitaria tras el retorno. Eso orienta lo que se quiere conocer y justifica el enfoque narrativo. Fíjate en que el problema se formula como algo que hace falta comprender, no como una acción por hacer.",
    porQueNo: [
      "Es un dato de contexto que sirve para el marco histórico, pero no expresa qué se desconoce ni qué se va a investigar.",
      "Es una acción de reparación simbólica. Podría derivarse de la investigación, pero no es su problema.",
      "Plantea un estereotipo de género sin sustento como si fuera una explicación. Además, desvía el foco hacia la memoria de la violencia y no hacia la reconstrucción.",
      null
    ],
    dificultad: 1
  },
  {
    id: "ics-033",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.3",
    categoria: null,
    contexto: "social",
    tema: "Diseño narrativo",
    textoId: "ics-t08",
    caso: "",
    enunciado: "¿Qué estrategia de recolección es más pertinente para los propósitos del proyecto?",
    opciones: [
      "Una encuesta casa por casa con una escala de estrés postraumático, para medir el impacto del desplazamiento.",
      "Historias de vida y talleres en el costurero, con un registro acordado con las mujeres que participan.",
      "Una revisión de la prensa regional de la época, como fuente principal para reconstruir lo ocurrido.",
      "Un grupo focal único con funcionarios de la alcaldía y de la fuerza pública que conocieron los hechos."
    ],
    correcta: 1,
    explicacion: "Un diseño narrativo busca comprender experiencias a través de los relatos de quienes las vivieron, en su secuencia y con su sentido. Las historias de vida y los talleres de memoria en el costurero, un espacio propio de las mujeres, recogen su voz en sus términos. El registro acordado (qué se graba, cómo se usa) es parte del cuidado ético.",
    porQueNo: [
      "Mide síntomas, no relatos ni procesos de reconstrucción; además, aplicar escalas clínicas sin un propósito de atención puede resultar invasivo.",
      null,
      "La prensa puede ser una fuente complementaria, pero reproduce el relato dominante que el proyecto quiere ampliar; no recoge la experiencia de las mujeres.",
      "Recoge la mirada institucional y deja por fuera a las protagonistas del estudio; incluso podría inhibir la participación de las mujeres."
    ],
    dificultad: 1
  },
  {
    id: "ics-034",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.1",
    categoria: null,
    contexto: "social",
    tema: "Codificar información cualitativa",
    textoId: "ics-t08",
    caso: "",
    enunciado: "El equipo tiene 25 relatos transcritos. ¿Qué procedimiento es más adecuado para organizarlos antes de interpretarlos?",
    opciones: [
      "Codificarlos con categorías iniciales (antes, desplazamiento, retorno) y abrir las categorías emergentes.",
      "Contar cuántas veces aparece la palabra «miedo» en cada relato y concluir a partir de ese conteo.",
      "Seleccionar solo los relatos que coinciden con la hipótesis inicial del equipo y dejar aparte todos los demás.",
      "Ordenar los relatos según la edad de cada narradora y presentarlos completos sin ningún análisis."
    ],
    correcta: 0,
    explicacion: "En el análisis cualitativo, organizar la información suele hacerse mediante codificación: se parte de categorías previas, derivadas de la pregunta (la vida antes, el desplazamiento, el retorno), y se dejan abiertas las categorías emergentes que aparecen en los relatos (por ejemplo, el papel de la fe o de los oficios compartidos). Así se combinan la orientación teórica y la apertura a lo inesperado.",
    porQueNo: [
      null,
      "Un conteo de palabras pierde el contexto y el sentido de los relatos; «miedo» puede aparecer con significados muy distintos.",
      "Es un sesgo de confirmación: descartar lo que no encaja falsea el análisis. Los casos que contradicen la hipótesis suelen ser los más reveladores.",
      "Presentar los relatos sin organizarlos ni analizarlos no es interpretar; la edad tampoco es el criterio que propone la pregunta de investigación."
    ],
    dificultad: 2
  },
  {
    id: "ics-035",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.2",
    categoria: null,
    contexto: "social",
    tema: "Riesgos al socializar memoria",
    textoId: "ics-t08",
    caso: "",
    enunciado: "Frente a la propuesta de la alcaldía de exponer las telas y los relatos en la plaza, ¿qué debería hacer el equipo?",
    opciones: [
      "Mostrar los nombres y las fotos de todas las mujeres, porque la memoria pública exige identificar a las víctimas.",
      "Cancelar toda socialización, ya que cualquier forma de difusión pone en riesgo a las mujeres del corregimiento.",
      "Acordar con las mujeres qué se muestra y cómo, usar seudónimos si lo prefieren y evaluar con ellas los riesgos.",
      "Entregar los relatos a la Fiscalía, para que inicie investigaciones sobre los hechos narrados por las mujeres."
    ],
    correcta: 2,
    explicacion: "Socializar resultados de memoria en contextos donde persiste el conflicto exige valorar los riesgos con las propias participantes. Ellas son dueñas de sus relatos: deciden qué se muestra, con o sin nombre, y en qué espacio. La exposición puede ser reparadora, siempre que no las ponga en peligro ni las revictimice.",
    porQueNo: [
      "Ignora que algunas mujeres no quieren aparecer con su nombre y que hay hombres armados en la zona. La visibilidad no puede imponerse.",
      "Es una precaución desproporcionada que niega el propósito del proyecto y la voluntad de las mujeres de contar su historia. El riesgo se gestiona, no se evade.",
      null,
      "Los relatos se dieron para construir memoria, no como denuncias. Entregarlos sin consentimiento rompe la confidencialidad y puede exponerlas."
    ],
    dificultad: 3
  },

  // ───────────── ics-t09 · Trabajo informal ─────────────
  {
    id: "ics-036",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.2",
    categoria: null,
    contexto: "social",
    tema: "Pregunta etnográfica",
    textoId: "ics-t09",
    caso: "",
    enunciado: "¿Qué pregunta de investigación es coherente con lo que el equipo quiere entender?",
    opciones: [
      "¿Qué porcentaje del producto interno bruto de Colombia proviene de la economía informal urbana?",
      "¿Cómo organizan los vendedores su jornada y sus relaciones con comerciantes, policía y otros vendedores?",
      "¿Por qué los vendedores informales del centro de Bogotá prefieren evadir el pago de impuestos al Distrito?",
      "¿Debe el Distrito reubicar a todos los vendedores del centro en plazas de mercado cubiertas?"
    ],
    correcta: 1,
    explicacion: "El equipo quiere entender cómo funciona en la práctica el trabajo en la calle: la jornada, el reparto de puestos y los acuerdos con distintos actores. La pregunta coherente es de tipo «cómo», abierta y centrada en prácticas cotidianas, lo que encaja con un estudio de campo de seis meses.",
    porQueNo: [
      "Es una pregunta macroeconómica, de otra escala y con otras fuentes (cuentas nacionales); no se responde con trabajo de campo en tres cuadras.",
      null,
      "Presupone una motivación (evadir) que no está demostrada y reproduce una de las posturas que el equipo considera insuficientes.",
      "Es una pregunta normativa sobre política pública; no indaga cómo funciona el trabajo informal."
    ],
    dificultad: 1
  },
  {
    id: "ics-037",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.1",
    categoria: null,
    contexto: "social",
    tema: "Conceptos y categorías emic",
    textoId: "ics-t09",
    caso: "",
    enunciado: "¿Qué indica, para el uso del concepto de «informalidad», que los vendedores se clasifiquen como «estacionarios», «semiestacionarios» o «ambulantes» y distingan quién tiene permiso?",
    opciones: [
      "Que conviene abandonar el concepto académico y usar exclusivamente las palabras de los propios vendedores.",
      "Que esas distinciones son irrelevantes, pues la definición oficial de informalidad ya resuelve quién es informal.",
      "Que el estudio debe limitarse a los ambulantes, porque son los únicos que pueden considerarse informales.",
      "Que el concepto requiere dimensiones (lugar, permiso, protección social) que dialoguen con las categorías nativas."
    ],
    correcta: 3,
    explicacion: "Los conceptos teóricos orientan la mirada, pero el trabajo de campo muestra que la informalidad no es un bloque homogéneo: varía según la ubicación, los permisos o la protección social. Hacer dialogar las categorías del investigador (etic) con las de los participantes (emic) permite precisar el concepto sin renunciar a él.",
    porQueNo: [
      "Las categorías de los vendedores son valiosas, pero renunciar a los conceptos impide comparar con otros estudios y analizar más allá de la descripción.",
      "Ignora la diversidad que el propio campo revela; una definición oficial no capta cómo se vive y se organiza la informalidad en la calle.",
      "Reduce arbitrariamente el objeto: quienes trabajan en un puesto fijo sin contrato ni protección social también son parte del fenómeno.",
      null
    ],
    dificultad: 3
  },
  {
    id: "ics-038",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.3",
    categoria: null,
    contexto: "social",
    tema: "Observación participante",
    textoId: "ics-t09",
    caso: "",
    enunciado: "¿Qué técnica permite captar mejor las rutinas y negociaciones cotidianas de los vendedores?",
    opciones: [
      "Una encuesta telefónica con preguntas cerradas a una muestra aleatoria de vendedores del centro.",
      "Un experimento que asigne al azar cuadras con operativos policiales y cuadras sin operativos.",
      "La observación participante prolongada, con diario de campo y entrevistas a distintos actores.",
      "El análisis de los decretos y planes del Distrito sobre la recuperación del espacio público."
    ],
    correcta: 2,
    explicacion: "La etnografía busca comprender una práctica desde dentro y en su contexto. Estar presente durante meses, registrar en un diario de campo lo que ocurre y conversar con vendedores, comerciantes y policías permite ver lo que la gente hace (no solo lo que dice que hace) y cómo se negocian las reglas.",
    porQueNo: [
      "Las preguntas cerradas no captan procesos ni negociaciones, y muchos vendedores no estarían en un listado telefónico.",
      "No es ético ni factible manipular operativos policiales con fines de investigación; además, no responde a cómo se organiza el trabajo.",
      null,
      "Los documentos muestran la política formal, no las prácticas cotidianas en la calle. Pueden complementar, pero no sustituir, el trabajo de campo."
    ],
    dificultad: 1
  },
  {
    id: "ics-039",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.2",
    categoria: null,
    contexto: "social",
    tema: "Triangulación de fuentes",
    textoId: "ics-t09",
    caso: "En las entrevistas, los vendedores dicen que los operativos llegan «sin aviso». Sin embargo, el diario de campo registra que, la noche anterior a varios operativos, los líderes enviaron mensajes de alerta por grupos de chat.",
    enunciado: "¿Cómo debería interpretar el equipo esta diferencia entre fuentes?",
    opciones: [
      "Como un hallazgo de la triangulación: la vivencia de sorpresa y las redes de aviso coexisten y explican cómo se vive el control.",
      "Como un error de las entrevistas, que deben descartarse porque la observación directa siempre es más objetiva y confiable que lo dicho.",
      "Como prueba de que los vendedores mienten a los investigadores para obtener algún beneficio del estudio o de la alcaldía.",
      "Como una contradicción que invalida el estudio y obliga a repetir toda la recolección de datos con otros participantes."
    ],
    correcta: 0,
    explicacion: "La triangulación contrasta fuentes, técnicas o investigadores. Su valor no está solo en confirmar, sino en revelar matices: que haya avisos informales no anula que los operativos se vivan como amenazas imprevisibles (tal vez los avisos no llegan a todos, o llegan tarde). Interpretar la divergencia enriquece la comprensión del fenómeno.",
    porQueNo: [
      null,
      "Cada técnica capta algo distinto: la entrevista, la vivencia; la observación, las prácticas. Ninguna es infalible, y descartar una empobrece el análisis.",
      "Atribuir mala fe sin evidencia es un error interpretativo. Las diferencias entre lo dicho y lo observado son comunes y tienen explicaciones más plausibles.",
      "Las divergencias entre fuentes son esperables en investigación cualitativa; no invalidan el estudio, sino que exigen interpretarlas."
    ],
    dificultad: 3
  },

  // ───────────── ics-t10 · Agotamiento laboral ─────────────
  {
    id: "ics-040",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.3",
    categoria: null,
    contexto: "organizacional",
    tema: "Verbos del objetivo general",
    textoId: "ics-t10",
    caso: "",
    enunciado: "¿Cuál es el objetivo general más adecuado para este estudio?",
    opciones: [
      "Reducir el agotamiento emocional de los asesores mediante un programa de pausas activas y bienestar.",
      "Analizar la relación entre la modalidad de trabajo, las horas extra y el desgaste de los asesores.",
      "Demostrar que el teletrabajo es perjudicial para la salud mental de los trabajadores del sector.",
      "Revisar la historia y la evolución de los centros de contacto en Colombia desde la década de 1990."
    ],
    correcta: 1,
    explicacion: "El objetivo general debe responder al problema (aumento de incapacidades y renuncias, en un contexto de tres modalidades) con un verbo de conocimiento y con las variables que se van a estudiar. «Analizar la relación» encaja con un diseño que compara grupos y relaciona variables.",
    porQueNo: [
      "Es un objetivo de intervención: plantea una solución antes de conocer el problema.",
      null,
      "«Demostrar» presupone el resultado y sesga el estudio; además, generaliza al sector cuando los datos son de una sola empresa.",
      "Es un tema de contexto que no responde al problema de la empresa ni a las variables medidas."
    ],
    dificultad: 1
  },
  {
    id: "ics-041",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.1",
    categoria: null,
    contexto: "organizacional",
    tema: "Confiabilidad y validez",
    textoId: "ics-t10",
    caso: "",
    enunciado: "¿Qué indica la nota de la tabla sobre los alfas de Cronbach de las dos subescalas?",
    opciones: [
      "Que la subescala de cinismo es inválida, pues un alfa de 0,61 prueba que no mide el cinismo de los asesores.",
      "Que el 61 % de los asesores del centro de contacto presenta niveles altos de cinismo hacia su trabajo.",
      "Que la escala de agotamiento mide con certeza el constructo correcto, pues su alfa de 0,88 garantiza la validez.",
      "Que la subescala de cinismo tiene baja consistencia interna, así que sus resultados se interpretan con cautela."
    ],
    correcta: 3,
    explicacion: "El alfa de Cronbach estima la confiabilidad por consistencia interna: qué tanto los ítems de una subescala varían juntos. Un 0,88 es alto; un 0,61 es bajo para la mayoría de los usos, lo que indica más error de medición. Ojo: confiabilidad no es validez. Una medida confiable puede no medir el constructo que se busca, y una baja confiabilidad limita la validez pero no «prueba» por sí sola que la escala mida otra cosa.",
    porQueNo: [
      "Confunde confiabilidad con validez. Una baja consistencia interna sugiere que la medida es imprecisa en esta muestra, no que mida otra cosa.",
      "El alfa no es un porcentaje de personas; es un coeficiente de consistencia de los ítems.",
      "Un alfa alto indica consistencia, no validez. Para la validez se necesita otra evidencia (contenido, estructura interna, relación con otras variables).",
      null
    ],
    dificultad: 3
  },
  {
    id: "ics-042",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.1",
    categoria: null,
    contexto: "organizacional",
    tema: "Datos faltantes",
    textoId: "ics-t10",
    caso: "Antes de calcular los promedios, el equipo encontró 18 cuestionarios con más de la mitad de los ítems sin responder.",
    enunciado: "¿Qué decisión de organización de los datos es la más adecuada?",
    opciones: [
      "Completar los ítems vacíos con el puntaje máximo de la escala, para no perder ningún caso del análisis.",
      "Eliminar esos cuestionarios sin mencionarlo en el informe, puesto que representan una cifra muy pequeña.",
      "Definir y reportar un criterio para excluirlos o tratarlos, y revisar si se concentran en alguna modalidad.",
      "Asignar esos casos a la modalidad que tenga menos participantes, para equilibrar el tamaño de los grupos."
    ],
    correcta: 2,
    explicacion: "Organizar la información incluye depurarla con criterios explícitos. Los datos faltantes deben tratarse con una regla definida y reportada, y conviene examinar si se distribuyen al azar: si casi todos fueran de asesores remotos, excluirlos podría sesgar la comparación entre modalidades.",
    porQueNo: [
      "Inventa datos y además infla artificialmente el desgaste. Imputar exige métodos justificados, nunca un valor arbitrario.",
      "Excluir casos puede ser válido, pero ocultarlo impide valorar los resultados; la transparencia es parte del rigor.",
      null,
      "Reasignar casos a otra modalidad falsea los datos: la modalidad es una característica real de cada asesor."
    ],
    dificultad: 2
  },
  {
    id: "ics-043",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.2",
    categoria: null,
    contexto: "organizacional",
    tema: "Interpretar promedios por grupo",
    textoId: "ics-t10",
    caso: "",
    enunciado: "¿Qué interpretación de la tabla es la más sustentada?",
    opciones: [
      "El agotamiento es mayor en la modalidad remota, que también concentra más horas extra; conviene revisar la carga.",
      "La modalidad híbrida causa menor desgaste, por lo que toda la empresa debería pasar a esta forma de trabajo cuanto antes.",
      "El cinismo es claramente mayor en el trabajo remoto que en el presencial, igual que ocurre con el agotamiento.",
      "Los datos demuestran que el teletrabajo es la principal causa del agotamiento laboral en el país."
    ],
    correcta: 0,
    explicacion: "La tabla muestra que el trabajo remoto tiene el agotamiento más alto (3,4) y más del doble de horas extra que las otras modalidades (14). Eso sugiere que el desgaste podría estar ligado a la carga y no solo al lugar de trabajo. La interpretación debe nombrar la variable que acompaña la diferencia y no saltar a conclusiones causales.",
    porQueNo: [
      null,
      "Es un estudio transversal y sin asignación a las modalidades: los asesores que eligieron el híbrido pueden diferir en otros aspectos. No se puede afirmar causalidad.",
      "Lee mal la tabla: el cinismo es 2,2 en remoto y 2,4 en presencial. Además, la subescala tiene baja confiabilidad, así que sus diferencias pequeñas son poco interpretables.",
      "Generaliza de una empresa a todo el país y convierte una asociación en causa. Ninguna de las dos cosas se sostiene."
    ],
    dificultad: 3
  },
  {
    id: "ics-044",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.1",
    categoria: null,
    contexto: "organizacional",
    tema: "Uso de resultados en la organización",
    textoId: "ics-t10",
    caso: "",
    enunciado: "¿Cuál uso de los resultados es coherente con el estudio y con los acuerdos hechos con los asesores?",
    opciones: [
      "Despedir a los asesores con puntajes más altos de agotamiento, porque tienen mayor probabilidad de renunciar.",
      "Eliminar el trabajo remoto en toda la empresa de inmediato, sin necesidad de hacer ningún análisis adicional.",
      "Publicar en la intranet los puntajes individuales de cada asesor, para que los jefes conozcan a sus equipos.",
      "Revisar con los asesores remotos los turnos y las horas extra, y repetir la medición para hacer seguimiento."
    ],
    correcta: 3,
    explicacion: "Los resultados apuntan a la carga de trabajo en la modalidad remota, así que el uso más coherente es revisar turnos y horas extra con los propios asesores y volver a medir para ver si cambia el agotamiento. Además, se respeta el acuerdo de confidencialidad: la empresa usa resultados agregados, no datos individuales.",
    porQueNo: [
      "Usa la evaluación contra los participantes, rompe la confidencialidad pactada y castiga un problema que parece organizacional.",
      "Es una decisión desproporcionada: los datos sugieren revisar la carga, no prueban que la modalidad remota sea la causa.",
      "Viola el acuerdo de entregar solo resultados agregados y expone datos de salud de los trabajadores.",
      null
    ],
    dificultad: 1
  },

  // ───────────── ics-t11 · Justicia restaurativa ─────────────
  {
    id: "ics-045",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.1",
    categoria: null,
    contexto: "juridico",
    tema: "Problema en psicología jurídica",
    textoId: "ics-t11",
    caso: "",
    enunciado: "¿Cuál enunciado formula mejor el problema de investigación del estudio propuesto?",
    opciones: [
      "Los adolescentes infractores reinciden porque las sanciones del sistema penal para adolescentes son demasiado blandas y no los disuaden.",
      "La ley da a las medidas un fin restaurativo, pero no se sabe cómo funcionan los encuentros ni qué significan para quienes participan.",
      "El Código de la Infancia y la Adolescencia fue expedido en 2006 y regula el sistema de responsabilidad penal para adolescentes.",
      "Es necesario aumentar las sanciones para los adolescentes que cometen delitos graves en las ciudades colombianas."
    ],
    correcta: 1,
    explicacion: "El problema contrasta lo que establece la norma (una finalidad restaurativa) con un vacío de conocimiento sobre la práctica: el programa existe hace tres años, pero nadie ha sistematizado cómo funcionan los encuentros ni qué significan para adolescentes, víctimas y facilitadores. Ese contraste entre el «deber ser» y lo que se desconoce de la práctica es una forma frecuente de plantear problemas en lo jurídico.",
    porQueNo: [
      "Afirma una causa sin evidencia y va en contra del enfoque restaurativo que el estudio quiere comprender. No identifica un vacío de conocimiento.",
      null,
      "Es un dato del marco normativo. Sirve como contexto, pero no dice qué se desconoce ni qué se va a investigar.",
      "Es una propuesta de política criminal, no un problema de investigación, y no se relaciona con el programa que se va a estudiar."
    ],
    dificultad: 2
  },
  {
    id: "ics-046",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.2",
    categoria: null,
    contexto: "juridico",
    tema: "Pregunta para un estudio de caso",
    textoId: "ics-t11",
    caso: "",
    enunciado: "¿Qué pregunta es la más coherente con un estudio de caso de este programa?",
    opciones: [
      "¿Cuál es la tasa nacional de reincidencia de los adolescentes que han pasado por el sistema penal para adolescentes?",
      "¿Es la justicia restaurativa superior a la justicia retributiva en todos los delitos que cometen los adolescentes?",
      "¿Cómo se desarrollan los encuentros restaurativos y qué significan para adolescentes, víctimas y facilitadores?",
      "¿Qué tan culpables se sienten los adolescentes del programa por los delitos que cometieron antes de los encuentros?"
    ],
    correcta: 2,
    explicacion: "Un estudio de caso examina en profundidad un fenómeno en su contexto real, con varias fuentes. La pregunta coherente apunta al «cómo» del programa y a los significados de los distintos actores, que es lo que se puede responder con observación, entrevistas y revisión de actas.",
    porQueNo: [
      "Es una pregunta estadística de escala nacional; un caso único no permite responderla y requiere otros datos.",
      "Pide una comparación universal («todos los delitos») que un estudio de un solo programa no puede resolver; además, es casi normativa.",
      null,
      "Restringe el estudio a un solo actor y a una emoción, y presupone la culpa; deja por fuera a las víctimas y el funcionamiento de los encuentros."
    ],
    dificultad: 1
  },
  {
    id: "ics-047",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.2",
    categoria: null,
    contexto: "juridico",
    tema: "Vacío en los antecedentes",
    textoId: "ics-t11",
    caso: "",
    enunciado: "Dado lo que el equipo encontró en los antecedentes, ¿qué aporte puede hacer este estudio?",
    opciones: [
      "Comprender el proceso y sus significados en un contexto colombiano, algo poco explorado en estudios de reincidencia.",
      "Repetir la medición de reincidencia con los mismos instrumentos, porque los antecedentes ya definieron qué estudiar.",
      "Refutar los estudios extranjeros, ya que un estudio de caso basta para generalizar sus conclusiones a todo el país.",
      "Ignorar los antecedentes internacionales, porque no aplican a ningún aspecto del sistema penal colombiano."
    ],
    correcta: 0,
    explicacion: "Analizar antecedentes sirve para identificar qué se sabe y qué falta. Si la literatura disponible viene de otros sistemas jurídicos y se concentra en medir reincidencia (un resultado), el vacío está en comprender el proceso y su sentido en un contexto distinto. Ese vacío justifica el aporte del estudio.",
    porQueNo: [
      null,
      "Copiar el enfoque de los antecedentes no aporta lo que falta; además, con un solo programa y tres años de historia, la reincidencia no es lo más pertinente.",
      "Un estudio de caso no permite generalizar estadísticamente ni «refutar» estudios con otro objetivo; su aporte es de comprensión en profundidad.",
      "Los antecedentes de otros contextos sí orientan conceptos y comparaciones; se usan con cautela, no se descartan."
    ],
    dificultad: 2
  },
  {
    id: "ics-048",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.2",
    categoria: null,
    contexto: "juridico",
    tema: "Socializar hallazgos críticos",
    textoId: "ics-t11",
    caso: "Entre los hallazgos, el equipo encontró que en algunos casos los facilitadores presionaron a las víctimas para aceptar los encuentros, lo que contradice el principio de voluntariedad.",
    enunciado: "¿Cuál es la forma más adecuada de socializar este hallazgo?",
    opciones: [
      "Omitirlo del informe para no afectar la continuidad de un programa que, en términos generales, es bien valorado.",
      "Divulgar en medios de comunicación los casos concretos, para generar presión pública que obligue a reformar el programa.",
      "Comunicarlo solo a los adolescentes, porque son la población principal a la que se dirige el programa.",
      "Presentarlo a la institución y a los facilitadores como insumo de mejora, protegiendo la identidad de las partes."
    ],
    correcta: 3,
    explicacion: "Un hallazgo crítico debe socializarse, porque afecta derechos de las víctimas y la esencia del enfoque restaurativo. La forma importa: presentarlo a quienes pueden corregirlo (la fundación, el centro, los facilitadores), con datos que no identifiquen a víctimas ni adolescentes, permite proponer ajustes, como un protocolo que garantice la voluntariedad.",
    porQueNo: [
      "Ocultar un hallazgo desfavorable es un sesgo de reporte y deja sin protección a las víctimas.",
      "Exponer casos concretos en medios puede revictimizar e identificar a menores de edad, cuya identidad está especialmente protegida.",
      "Excluye a quienes pueden cambiar la práctica (institución y facilitadores) y a las víctimas, cuyos derechos están en juego.",
      null
    ],
    dificultad: 3
  },

  // ───────────── ics-t12 · Deserción escolar rural ─────────────
  {
    id: "ics-049",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.2",
    categoria: null,
    contexto: "educativo",
    tema: "Pregunta y explicaciones rivales",
    textoId: "ics-t12",
    caso: "",
    enunciado: "¿Qué pregunta permitiría al estudio examinar las distintas explicaciones que dan los rectores?",
    opciones: [
      "¿Cuántos estudiantes están matriculados actualmente en las sedes urbanas del municipio?",
      "¿Qué factores escolares, familiares y económicos se asocian con el retiro en las sedes rurales?",
      "¿Por qué las familias campesinas del municipio no valoran la educación de sus hijos e hijas?",
      "¿Qué modelo pedagógico emplean los colegios privados de la capital del departamento?"
    ],
    correcta: 1,
    explicacion: "Los rectores proponen explicaciones distintas (cosecha, transporte, distancia), así que la pregunta debe permitir examinar varios factores a la vez, sin dar por sentada una sola causa. Una pregunta bien formulada abre el campo a explicaciones rivales y es coherente con las fuentes previstas (registros y entrevistas).",
    porQueNo: [
      "Es un dato administrativo sobre otra población (sedes urbanas); no aborda el problema de la deserción rural.",
      null,
      "Parte de un prejuicio sobre las familias campesinas que ninguno de los datos sustenta y que ignora las explicaciones estructurales.",
      "Se refiere a otro tipo de instituciones y a otro tema; no se relaciona con el problema del municipio."
    ],
    dificultad: 1
  },
  {
    id: "ics-050",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.3",
    categoria: null,
    contexto: "educativo",
    tema: "Formular objetivos específicos",
    textoId: "ics-t12",
    caso: "",
    enunciado: "¿Cuál de los siguientes es un objetivo específico bien formulado para este estudio?",
    opciones: [
      "Garantizar el transporte escolar en todas las sedes rurales del municipio durante el año.",
      "Conocer todo lo relacionado con el fenómeno de la deserción escolar y sus distintas causas.",
      "Identificar la relación entre la continuidad del transporte escolar y la deserción en las sedes rurales.",
      "Evaluar la calidad de los docentes de todas las instituciones educativas públicas y privadas del departamento."
    ],
    correcta: 2,
    explicacion: "Un buen objetivo específico tiene un verbo de investigación preciso (identificar, describir, comparar), nombra qué se estudia (la relación entre transporte y deserción) y dónde (las sedes rurales). Además se puede cumplir con los datos previstos: los registros de retiro y la información sobre el transporte de cada sede.",
    porQueNo: [
      "«Garantizar» es una meta de gestión de la Secretaría, no un objetivo de conocimiento.",
      "Es demasiado vago: «conocer todo lo relacionado» no especifica qué operación se hará ni qué aspecto de la deserción se estudia, ni dónde ni en quiénes.",
      null,
      "Cambia de objeto (calidad docente) y de escala (todo el departamento); no se desprende del problema planteado."
    ],
    dificultad: 1
  },
  {
    id: "ics-051",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.2",
    categoria: null,
    contexto: "educativo",
    tema: "Antecedentes frente a marco teórico",
    textoId: "ics-t12",
    caso: "",
    enunciado: "En el documento de proyecto, ¿qué contenido corresponde a la sección de antecedentes y no al marco teórico?",
    opciones: [
      "Una síntesis de estudios previos sobre deserción rural en Colombia, con sus métodos, hallazgos y vacíos.",
      "La definición de deserción escolar y el modelo explicativo con el que se analizarán sus factores.",
      "La descripción de las sedes, las veredas y la población que participará en el estudio.",
      "La explicación de cómo se recogerán y analizarán los registros de matrícula y las entrevistas."
    ],
    correcta: 0,
    explicacion: "Los antecedentes reseñan investigaciones previas sobre el problema: quién lo estudió, cómo, qué encontró y qué quedó sin responder. El marco teórico, en cambio, presenta los conceptos y las teorías con que se interpretará el fenómeno. La población corresponde al contexto o a la metodología, y los procedimientos, a la metodología.",
    porQueNo: [
      null,
      "Definir conceptos y adoptar un modelo explicativo es propio del marco teórico (o conceptual), no de los antecedentes.",
      "Describir el lugar y la población corresponde al contexto del estudio o a la sección de participantes de la metodología.",
      "Los procedimientos de recolección y análisis corresponden a la metodología."
    ],
    dificultad: 2
  },
  {
    id: "ics-052",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.1",
    categoria: null,
    contexto: "educativo",
    tema: "Organizar registros por fecha",
    textoId: "ics-t12",
    caso: "",
    enunciado: "Para examinar si la cosecha y el transporte se relacionan con los retiros, ¿cómo conviene organizar los registros?",
    opciones: [
      "Promediar la deserción de las 12 sedes rurales en una sola cifra anual para todo el municipio.",
      "Ordenar los registros alfabéticamente por el apellido de cada estudiante que se retiró.",
      "Separar únicamente los retiros de diciembre, que es cuando finaliza el año escolar.",
      "Agrupar los retiros por mes y por sede, y cruzarlos con la situación del transporte de cada una."
    ],
    correcta: 3,
    explicacion: "Organizar la información depende de la pregunta. Si se quiere saber si los retiros coinciden con la cosecha y con fallas del transporte, hay que conservar la dimensión temporal (mes del retiro) y la unidad en que varía el transporte (la sede). Así se puede ver, por ejemplo, si los retiros de abril a junio se concentran en sedes sin transporte.",
    porQueNo: [
      "Un promedio anual borra justo lo que se quiere examinar: cuándo ocurren los retiros y en qué sedes.",
      "El orden alfabético no tiene relación con ninguna de las variables de interés; no organiza nada útil para el análisis.",
      "Los retiros de diciembre son los que menos interesan, porque la mitad de la deserción ocurre en la temporada de cosecha.",
      null
    ],
    dificultad: 2
  },
  {
    id: "ics-053",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.1",
    categoria: null,
    contexto: "educativo",
    tema: "Recomendación con cautela",
    textoId: "ics-t12",
    caso: "",
    enunciado: "Con base en la tabla, ¿qué uso de los resultados es más defendible ante la Secretaría de Educación?",
    opciones: [
      "Concluir que el transporte explica por sí solo toda la deserción rural, así que basta con contratarlo.",
      "Priorizar la continuidad del transporte, considerar la cosecha en el calendario y vigilar el efecto.",
      "Sancionar a las familias cuyos hijos se retiran de la escuela durante la temporada de cosecha.",
      "Extender los resultados a todas las zonas rurales del país sin necesidad de hacer más estudios."
    ],
    correcta: 1,
    explicacion: "Los datos muestran que la deserción es menor donde el transporte funcionó todo el año y que los retiros se concentran en la cosecha. Eso respalda priorizar la continuidad del transporte y flexibilizar el calendario, pero con cautela: las sedes sin transporte pueden ser también las más lejanas o pobres, así que hay que monitorear si las medidas reducen de verdad la deserción.",
    porQueNo: [
      "Sobreinterpreta: aun con transporte hay deserción (3,1 %), y la diferencia entre sedes puede deberse en parte a otros factores, como la distancia.",
      null,
      "Usa los resultados de forma punitiva contra familias que enfrentan presiones económicas; no se desprende de los datos ni ayuda a resolver el problema.",
      "Generaliza a partir de 12 sedes de un municipio; otras regiones tienen calendarios agrícolas y condiciones de transporte diferentes."
    ],
    dificultad: 3
  },

  // ───────────── ics-t13 · Atención prenatal wayuu ─────────────
  {
    id: "ics-054",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.2",
    categoria: null,
    contexto: "clinico",
    tema: "Pregunta con enfoque intercultural",
    textoId: "ics-t13",
    caso: "",
    enunciado: "¿Cuál pregunta de investigación es coherente con el interés del equipo y evita sesgos sobre la comunidad?",
    opciones: [
      "¿Qué creencias impiden a las mujeres wayuu cuidar de forma adecuada su embarazo?",
      "¿Cuántos hospitales y puestos de salud hay en el departamento de La Guajira?",
      "¿Cómo viven las mujeres wayuu la atención prenatal y qué lugar tienen allí los saberes propios?",
      "¿Qué medicamentos son más eficaces para prevenir complicaciones en el embarazo?"
    ],
    correcta: 2,
    explicacion: "La pregunta recoge exactamente lo que el equipo quiere comprender: la experiencia de la atención prenatal y el lugar de los saberes propios. Además no culpa de antemano a la comunidad. Una pregunta con enfoque de déficit («¿qué creencias impiden...?») reproduce el prejuicio que el propio texto cuestiona y cierra otras explicaciones, como las barreras de acceso o el maltrato.",
    porQueNo: [
      "Presupone que el problema son las «creencias» de las mujeres, la misma explicación institucional que el estudio pone en duda.",
      "Es un dato de oferta de servicios que se obtiene de registros; no indaga cómo viven las mujeres la atención.",
      null,
      "Es una pregunta farmacológica que requeriría ensayos clínicos; no corresponde al problema ni al enfoque del estudio."
    ],
    dificultad: 1
  },
  {
    id: "ics-055",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.2",
    categoria: null,
    contexto: "clinico",
    tema: "Contexto y consentimiento colectivo",
    textoId: "ics-t13",
    caso: "",
    enunciado: "¿Qué condición del contexto debe atender el equipo antes de iniciar el trabajo de campo?",
    opciones: [
      "Concertar con las autoridades tradicionales y contar con intérpretes, sin omitir el consentimiento de cada mujer.",
      "Obtener solo el aval de la autoridad tradicional, que reemplaza el consentimiento individual de las mujeres.",
      "Usar en español los formatos de los hospitales de Bogotá, para que los resultados sean comparables entre sí.",
      "Evitar hablar con las parteras, pues no forman parte del sistema de salud formal y podrían sesgar los datos."
    ],
    correcta: 0,
    explicacion: "En comunidades indígenas, el contexto exige reconocer su organización propia: concertar con las autoridades tradicionales (consentimiento colectivo) y trabajar en wayuunaiki con intérpretes. Pero el aval colectivo no reemplaza el consentimiento libre e informado de cada mujer. Ambos niveles se complementan.",
    porQueNo: [
      null,
      "El aval comunitario es necesario, pero no sustituye la decisión individual de cada participante; ella puede negarse aunque la autoridad apruebe el estudio.",
      "Usar formatos en español y de otro contexto excluye a quienes hablan wayuunaiki y desconoce las diferencias culturales; la comparabilidad no justifica eso.",
      "Las parteras son actoras clave del fenómeno: el estudio pregunta justamente por el lugar de los saberes propios."
    ],
    dificultad: 2
  },
  {
    id: "ics-056",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.3",
    categoria: null,
    contexto: "clinico",
    tema: "Diseño fenomenológico",
    textoId: "ics-t13",
    caso: "",
    enunciado: "Si el interés es la experiencia vivida de la atención prenatal, ¿qué estrategia metodológica es más pertinente?",
    opciones: [
      "Una encuesta de satisfacción con escala de 1 a 5, aplicada a las mujeres al salir de la consulta en el hospital.",
      "Un experimento que asigne al azar a las mujeres a parto institucional o a parto atendido por una partera.",
      "La revisión de historias clínicas, para calcular cuántos controles prenatales tuvo cada mujer en el último año.",
      "Entrevistas en profundidad sobre la experiencia vivida, en wayuunaiki si la mujer lo prefiere, y análisis de significados."
    ],
    correcta: 3,
    explicacion: "Un diseño fenomenológico busca describir y comprender la experiencia tal como la viven las personas. Las entrevistas en profundidad, en la lengua en que la mujer se exprese mejor, y un análisis centrado en los significados que emergen son coherentes con ese propósito. Fíjate en la correspondencia: experiencia vivida → técnicas abiertas y análisis interpretativo.",
    porQueNo: [
      "Una escala de satisfacción reduce la experiencia a un número, se aplica dentro del hospital (lo que puede sesgar las respuestas) y deja fuera a quienes no llegan a consulta.",
      "Además de no corresponder al objetivo, asignar al azar el tipo de parto pondría en riesgo la salud y vulneraría la autonomía de las mujeres; sería antiético.",
      "Cuenta controles, pero no dice nada de cómo se viven; además, excluye a las mujeres que no asisten, que son las que más interesan.",
      null
    ],
    dificultad: 2
  },
  {
    id: "ics-057",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.2",
    categoria: null,
    contexto: "clinico",
    tema: "Devolución intercultural",
    textoId: "ics-t13",
    caso: "",
    enunciado: "¿Cuál forma de socializar los resultados responde mejor a los grupos de interés de este estudio?",
    opciones: [
      "Presentarlos solo en un congreso internacional de salud pública, para darles la mayor difusión académica.",
      "Devolverlos en wayuunaiki en espacios acordados con las comunidades y presentarlos al hospital y la secretaría.",
      "Entregar a la EPS los nombres de las mujeres que no asisten a controles, para que vaya a buscarlas a su casa.",
      "Socializarlos únicamente con el personal médico del hospital, que es el responsable de cambiar la atención."
    ],
    correcta: 1,
    explicacion: "Hay varios grupos de interés: las comunidades (que reclaman que los investigadores «nunca regresan»), el hospital y la secretaría (que se comprometieron a revisar protocolos). Una socialización adecuada llega a cada uno en formas pertinentes: en la lengua y los espacios de la comunidad, y como insumo para la decisión institucional.",
    porQueNo: [
      "La difusión académica es legítima, pero si es la única forma reproduce el extractivismo que las comunidades denuncian y no llega a quienes pueden usar los resultados.",
      null,
      "Usa datos confidenciales para un fin distinto al acordado y puede generar desconfianza o presiones sobre las mujeres; viola la privacidad.",
      "Excluye a las comunidades, que son protagonistas del estudio y tienen derecho a conocer y discutir los resultados."
    ],
    dificultad: 2
  },

  // ───────────── ics-t14 · Experimento sobre prejuicio ─────────────
  {
    id: "ics-058",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.1",
    categoria: null,
    contexto: "social",
    tema: "Problema, pregunta y objetivo",
    textoId: "ics-t14",
    caso: "",
    enunciado: "¿Cuál de los siguientes enunciados corresponde al problema de investigación, y no a la pregunta, al objetivo o al tema?",
    opciones: [
      "¿Qué tipo de mensaje reduce más el prejuicio hacia los migrantes venezolanos en estudiantes universitarios?",
      "Comparar el efecto de un testimonio y de unas cifras económicas sobre las actitudes hacia los migrantes.",
      "Las campañas oficiales usan mensajes contra la xenofobia sin saber cuál reduce más el prejuicio hacia migrantes.",
      "Prejuicio, migración venezolana y comunicación institucional en el contexto de las universidades de Bogotá."
    ],
    correcta: 2,
    explicacion: "Las cuatro opciones hablan de lo mismo, pero cumplen funciones distintas. El problema describe la situación y el vacío (se hacen campañas sin evidencia sobre qué mensaje funciona). La pregunta lo convierte en interrogante; el objetivo, en una acción de conocimiento con un verbo en infinitivo; el tema solo nombra el campo. Reconocer esas funciones es clave para evaluar la coherencia de un proyecto.",
    porQueNo: [
      "Es la pregunta de investigación: está formulada como interrogante y se deriva del problema, pero no expone la situación ni el vacío.",
      "Es un objetivo: empieza con un verbo en infinitivo («comparar») y dice qué hará el estudio para responder la pregunta.",
      null,
      "Es un tema o un título: enumera campos de interés, pero no plantea ninguna situación problemática ni lo que se desconoce."
    ],
    dificultad: 3
  },
  {
    id: "ics-059",
    modulo: "ics",
    afirmacion: 1,
    evidencia: "1.3",
    categoria: null,
    contexto: "social",
    tema: "Objetivo de un experimento",
    textoId: "ics-t14",
    caso: "",
    enunciado: "¿Qué objetivo general es coherente con el diseño experimental descrito?",
    opciones: [
      "Comparar el efecto de un testimonio y de información económica sobre las actitudes hacia migrantes, frente a un texto neutro.",
      "Eliminar la xenofobia entre los estudiantes de la universidad mediante la lectura periódica de testimonios de migrantes.",
      "Describir las actitudes de los colombianos hacia todos los grupos migrantes que han llegado al país en el último siglo.",
      "Comprobar que los testimonios personales son la mejor estrategia para combatir cualquier tipo de prejuicio social."
    ],
    correcta: 0,
    explicacion: "El objetivo debe corresponder a lo que el diseño puede hacer: un experimento con tres condiciones compara efectos, y el texto neutro funciona como punto de referencia (control). El verbo «comparar» y la mención de las condiciones y de la variable medida dejan clara la lógica del estudio.",
    porQueNo: [
      null,
      "«Eliminar» es una meta de intervención; el estudio mide un efecto inmediato en una sola sesión y no puede proponerse erradicar la xenofobia.",
      "Desborda el alcance: el estudio no describe actitudes de toda la población hacia todos los migrantes, sino que compara mensajes en estudiantes.",
      "«Comprobar que... son la mejor» presupone el resultado, y «cualquier tipo de prejuicio» generaliza mucho más allá de lo que se estudia."
    ],
    dificultad: 2
  },
  {
    id: "ics-060",
    modulo: "ics",
    afirmacion: 2,
    evidencia: "2.1",
    categoria: null,
    contexto: "social",
    tema: "Variables en un experimento",
    textoId: "ics-t14",
    caso: "",
    enunciado: "¿Cómo se identifican correctamente las variables de este experimento?",
    opciones: [
      "Independiente: actitud hacia los migrantes; dependiente: tipo de texto que leyó cada participante.",
      "Independiente: nacionalidad de cada participante; dependiente: apoyo a la política de inclusión.",
      "Independiente: asignación al azar; dependiente: número de participantes en cada condición.",
      "Independiente: tipo de texto leído; dependientes: actitud hacia migrantes y apoyo a la política."
    ],
    correcta: 3,
    explicacion: "En un experimento, la variable independiente es la que el investigador manipula (aquí, el tipo de texto: testimonio, cifras o neutro) y las dependientes son las que se miden para ver su efecto (la actitud y el apoyo a la política). La asignación al azar no es una variable, sino el procedimiento que hace comparables los grupos.",
    porQueNo: [
      "Invierte las variables: la actitud es lo que se mide como resultado; el tipo de texto es lo que se manipula.",
      "La nacionalidad de los participantes no se manipuló ni forma parte del diseño; todos son estudiantes de la universidad.",
      "Confunde el procedimiento (asignación al azar) y el tamaño de los grupos con variables; ninguno de los dos es lo que se estudia.",
      null
    ],
    dificultad: 1
  },
  {
    id: "ics-061",
    modulo: "ics",
    afirmacion: 3,
    evidencia: "3.1",
    categoria: null,
    contexto: "social",
    tema: "Presentar resultados experimentales",
    textoId: "ics-t14",
    caso: "",
    enunciado: "Para el informe, ¿qué forma de seleccionar y organizar los resultados es la más adecuada?",
    opciones: [
      "Presentar solo la condición con el mejor resultado, ya que es la que interesa a las campañas institucionales.",
      "Comparar cada condición con el grupo de texto neutro, con promedios, porcentajes y una prueba de diferencias.",
      "Sumar los puntajes de los 240 participantes sin separarlos por condición, para obtener una muestra más grande.",
      "Reemplazar los datos numéricos por citas textuales de lo que algunos participantes dijeron al final de la sesión."
    ],
    correcta: 1,
    explicacion: "La lógica del experimento es comparativa: cada condición se contrasta con el control (y entre sí). Además de promedios y porcentajes, conviene reportar la dispersión y una prueba estadística, porque diferencias como 4,9 frente a 4,4 pueden ser o no mayores de lo que produciría el azar. Así el lector puede juzgar el tamaño y la solidez de los efectos.",
    porQueNo: [
      "Omitir condiciones impide ver contra qué se compara el resultado y es una forma de reporte selectivo.",
      null,
      "Juntar a todos los participantes borra la variable independiente: ya no se puede saber si el tipo de texto tuvo algún efecto.",
      "Las citas pueden ilustrar, pero no reemplazan los datos que responden a la pregunta del experimento, que se midió con escalas."
    ],
    dificultad: 2
  },
  {
    id: "ics-062",
    modulo: "ics",
    afirmacion: 4,
    evidencia: "4.1",
    categoria: null,
    contexto: "social",
    tema: "Alcance de un experimento",
    textoId: "ics-t14",
    caso: "",
    enunciado: "¿Cuál uso de los resultados es coherente con el alcance del experimento?",
    opciones: [
      "Afirmar que una sola lectura elimina el prejuicio de forma permanente en la población colombiana.",
      "Descartar las campañas con cifras económicas, porque no tuvieron ningún efecto frente al texto neutro.",
      "Probar el testimonio en campañas piloto, aclarando que se midió un efecto inmediato en universitarios.",
      "Recomendar los textos neutros en las campañas, porque en ese grupo hubo menos variación en las actitudes."
    ],
    correcta: 2,
    explicacion: "El experimento permite atribuir las diferencias al tipo de texto (gracias a la asignación al azar), pero con límites claros: una muestra de universitarios voluntarios y una medición inmediata. Un uso responsable recomienda probar el testimonio en pilotos y medir si su efecto se mantiene en el tiempo y en otras poblaciones.",
    porQueNo: [
      "No hubo seguimiento ni muestra de toda la población: nada permite hablar de efectos permanentes ni nacionales.",
      "Las cifras también mostraron un efecto frente al control (4,9 frente a 4,4; 58 % frente a 45 %), aunque menor que el del testimonio.",
      null,
      "El texto neutro es el grupo control, no una estrategia; además, la tabla no informa variación, y su promedio fue el menos favorable."
    ],
    dificultad: 3
  }
];
