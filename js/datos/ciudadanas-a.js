// Banco de preguntas ORIGINALES · Saber Pro «Competencias ciudadanas» · Afirmaciones 1 (Conocimientos) y 2 (Argumentación)
// Contenido escrito para esta app; no copia ni parafrasea preguntas del ICFES ni de bancos comerciales.
// Fuentes verificadas: Constitución Política de 1991 (texto vigente compilado por la Secretaría General del Senado),
// Ley 134 de 1994, Ley 1757 de 2015, Decreto 2591 de 1991, Ley 393 de 1997, Ley 472 de 1998 y Ley 1755 de 2015.
export const textos = [];

export default [
  // ───────────────────────── Afirmación 1 · Conocimientos · Estado social de derecho ─────────────────────────
  {
    id: "cc-a-001",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "estado",
    contexto: null,
    tema: "Supremacía constitucional",
    caso: "En un proceso, una jueza de Tunja debe aplicar un reglamento municipal. Al estudiarlo, encuentra que una de sus disposiciones es claramente incompatible con un derecho que garantiza la Constitución y que su aplicación afectaría a la persona demandante.",
    enunciado: "¿Cómo debe proceder la jueza según la Constitución?",
    opciones: [
      "Aplicar el reglamento, porque es una norma más específica y más reciente, que desplaza a las disposiciones generales de la Constitución.",
      "Aplicar la Constitución en ese caso, porque es norma de normas y ante una incompatibilidad prevalecen las disposiciones constitucionales.",
      "Suspender el proceso hasta que el concejo derogue el reglamento, porque un juez no puede dejar de aplicar una norma vigente.",
      "Aplicar el reglamento y enviar copia a la Procuraduría, porque solo ese órgano puede declarar inconstitucional una norma municipal."
    ],
    correcta: 1,
    explicacion: "El art. 4 de la Constitución dice que esta es «norma de normas» y que, en todo caso de incompatibilidad entre la Constitución y la ley u otra norma jurídica, se aplican las disposiciones constitucionales. Por eso la jueza inaplica la norma en el caso concreto (lo que se conoce como excepción de inconstitucionalidad), sin anularla para todos. Fíjate en la expresión «en todo caso»: la supremacía no depende de que otra autoridad actúe primero.",
    porQueNo: [
      "Los criterios de especialidad y de norma posterior sirven para resolver choques entre normas del mismo nivel; un reglamento municipal está por debajo de la Constitución y no puede desplazarla.",
      null,
      "Esperar a que el concejo derogue el reglamento dejaría sin protección el derecho en juego; el art. 4 ordena aplicar la Constitución de inmediato, «en todo caso».",
      "La Procuraduría es un órgano de control que vigila la conducta de los servidores (art. 277); no es un juez y no declara la inconstitucionalidad de normas."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-002",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "estado",
    contexto: null,
    tema: "Igualdad real y efectiva",
    caso: "La alcaldía de un municipio de Boyacá aprobó un subsidio de transporte solo para adultos mayores en pobreza extrema y adaptó con rampas la entrada de la biblioteca pública. Un vecino protesta: «Eso viola la igualdad; el Estado debe tratarnos a todos exactamente igual».",
    enunciado: "¿Qué principio constitucional respalda las medidas de la alcaldía?",
    opciones: [
      "La igualdad formal, que exige que la ley dé a todas las personas el mismo trato y prohíbe cualquier beneficio para un grupo.",
      "La autonomía territorial, que permite a los municipios apartarse de la igualdad cuando así lo decide el concejo por mayoría.",
      "La igualdad real y efectiva, que obliga al Estado a adoptar medidas a favor de grupos marginados y de personas vulnerables.",
      "La solidaridad, que es un deber exclusivo de los particulares y autoriza a la alcaldía a exigirles que paguen estos apoyos."
    ],
    correcta: 2,
    explicacion: "El art. 13 de la Constitución no se queda en la igualdad ante la ley: ordena al Estado promover las condiciones para que la igualdad sea real y efectiva, adoptar medidas en favor de grupos discriminados o marginados y proteger especialmente a quienes están en debilidad manifiesta. Esto es típico del Estado social de derecho (art. 1), fundado en la dignidad humana y la solidaridad. Tratar distinto a quien está en una situación distinta puede ser justamente lo que exige la igualdad.",
    porQueNo: [
      "La igualdad formal es solo una parte del art. 13; tratar idéntico a quienes están en situaciones muy distintas puede mantener la desigualdad, y por eso la Constitución exige además medidas de igualdad real.",
      "La autonomía de las entidades territoriales sirve para gestionar sus intereses (art. 287), pero dentro de la Constitución y la ley; un concejo no puede «apartarse» de la igualdad.",
      null,
      "La solidaridad es un fundamento del Estado (art. 1) y también un deber de las personas (art. 95); no es exclusiva de los particulares ni permite a la alcaldía imponerles cobros sin base legal."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-003",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "estado",
    contexto: null,
    tema: "Soberanía popular",
    caso: "En un foro universitario, un estudiante sostiene: «En Colombia la soberanía la tiene el Congreso, porque es el que representa al pueblo; los ciudadanos solo eligen a quienes la ejercen».",
    enunciado: "¿Qué corrección, basada en la Constitución, es acertada?",
    opciones: [
      "La soberanía reside en el Presidente, como jefe de Estado, y el Congreso la ejerce de forma delegada cuando expide las leyes.",
      "La soberanía reside en el Estado y se reparte en partes iguales entre las ramas legislativa, ejecutiva y judicial del poder.",
      "La soberanía reside en el pueblo, pero este solo puede ejercerla eligiendo a sus representantes en las votaciones periódicas.",
      "La soberanía reside exclusivamente en el pueblo, que la ejerce en forma directa o por medio de sus representantes elegidos."
    ],
    correcta: 3,
    explicacion: "El art. 3 de la Constitución dice: «La soberanía reside exclusivamente en el pueblo, del cual emana el poder público», y precisa que el pueblo la ejerce en forma directa o por medio de sus representantes. Por eso el art. 103 consagra mecanismos de participación directa como el plebiscito, el referendo, la consulta popular, el cabildo abierto, la iniciativa legislativa y la revocatoria del mandato. La clave está en las dos vías: directa y representativa.",
    porQueNo: [
      "El Presidente es Jefe del Estado y del Gobierno (art. 115), pero no es el titular de la soberanía; ese papel corresponde al pueblo.",
      "El art. 113 organiza el poder público en tres ramas, pero el poder «emana» del pueblo; la soberanía no pertenece al Estado ni se reparte por cuotas entre las ramas.",
      "Acierta en que la soberanía está en el pueblo, pero olvida que también se ejerce en forma directa, mediante los mecanismos de participación del art. 103.",
      null
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-004",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "estado",
    contexto: null,
    tema: "Responsabilidad de particulares y servidores",
    caso: "Marta organiza en su casa un club de lectura gratuito para sus vecinos. Un inspector municipal le ordena suspenderlo «porque no hay ninguna norma que lo autorice». Ese mismo día, el inspector le impone una multa que ninguna norma le permite imponer.",
    enunciado: "¿Qué principio constitucional permite valorar la actuación de Marta y la del inspector?",
    opciones: [
      "Los particulares solo responden por infringir la Constitución y las leyes; los servidores, además, por omisión o extralimitación en sus funciones.",
      "Particulares y servidores públicos solo pueden hacer lo que una norma les autorice expresamente, de modo que ambos actuaron de forma irregular.",
      "Los particulares necesitan autorización previa para cualquier actividad colectiva, y los servidores pueden crear sanciones para proteger el interés general.",
      "Los servidores públicos solo responden por violar la Constitución, mientras que los particulares responden también por omisiones frente a la comunidad."
    ],
    correcta: 0,
    explicacion: "El art. 6 de la Constitución distingue: los particulares solo son responsables ante las autoridades por infringir la Constitución y las leyes (lo que no está prohibido les está permitido), mientras que los servidores públicos lo son también por omisión o extralimitación en el ejercicio de sus funciones. El art. 121 lo refuerza: ninguna autoridad puede ejercer funciones distintas de las que le atribuyen la Constitución y la ley. Marta actuó lícitamente; el inspector se extralimitó.",
    porQueNo: [
      null,
      "Ese régimen («solo lo autorizado») aplica a los servidores públicos, no a los particulares; Marta no necesita una norma que autorice expresamente un club de lectura.",
      "Inventa un permiso previo que ninguna norma exige y una facultad de crear sanciones que el art. 121 prohíbe: las autoridades solo ejercen las funciones que les asignan la Constitución y la ley.",
      "Invierte la regla del art. 6: son los servidores quienes responden además por omisión o extralimitación, no los particulares."
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "cc-a-005",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "estado",
    contexto: null,
    tema: "Límites en estados de excepción",
    caso: "Durante un estado de conmoción interior, un asesor propone al Gobierno dos decretos: uno que suspenda la libertad de cultos en algunas regiones y otro que permita mantener a personas detenidas indefinidamente sin llevarlas ante un juez.",
    enunciado: "Según la Constitución, ¿qué ocurre con estas propuestas?",
    opciones: [
      "Son válidas, porque en los estados de excepción el Gobierno puede suspender cualquier derecho, salvo la vida, mientras dure la crisis.",
      "Son válidas si las firma el Presidente, y el Congreso decidirá si se mantienen cuando haya terminado el estado de conmoción interior.",
      "No son admisibles: en estos estados no se suspenden los derechos humanos ni las libertades fundamentales, y la Corte Constitucional revisa los decretos.",
      "Solo son admisibles si el Consejo de Estado las aprueba antes de su expedición, porque actúa como el cuerpo consultivo supremo del Gobierno nacional."
    ],
    correcta: 2,
    explicacion: "El art. 214 de la Constitución fija reglas para los estados de excepción: «No podrán suspenderse los derechos humanos ni las libertades fundamentales», los decretos deben llevar la firma del Presidente y de todos los ministros, y el Gobierno debe enviarlos a la Corte Constitucional al día siguiente de su expedición para que decida sobre su constitucionalidad. Además, el art. 93 da prevalencia a los tratados de derechos humanos que prohíben su limitación en estos estados. Las facultades excepcionales no son un cheque en blanco.",
    porQueNo: [
      "El art. 214 dice lo contrario: ni los derechos humanos ni las libertades fundamentales pueden suspenderse; la libertad de cultos (art. 19) es una de ellas.",
      "No basta la firma del Presidente: se requiere la de todos los ministros, y el control jurídico automático de los decretos lo hace la Corte Constitucional, no el Congreso.",
      null,
      "El Consejo de Estado es cuerpo consultivo del Gobierno (art. 237), pero no aprueba previamente estos decretos; el control de constitucionalidad corresponde a la Corte Constitucional."
    ],
    normas: [],
    dificultad: 3
  },

  // ───────────────────────── Afirmación 1 · Conocimientos · Diversidad étnica y cultural ─────────────────────────
  {
    id: "cc-a-006",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "diversidad",
    contexto: null,
    tema: "Lenguas oficiales",
    caso: "La secretaría de educación de un departamento ordena que en las escuelas ubicadas en un territorio wayuu toda la enseñanza se imparta en castellano, para «unificar la calidad». Las autoridades tradicionales de la comunidad protestan.",
    enunciado: "¿Qué dice la Constitución sobre esta situación?",
    opciones: [
      "El castellano es la única lengua oficial del país; las lenguas indígenas se protegen como patrimonio, pero sin carácter oficial.",
      "Las lenguas de los grupos étnicos también son oficiales en sus territorios, y la enseñanza en esas comunidades debe ser bilingüe.",
      "En los territorios indígenas la enseñanza debe impartirse únicamente en la lengua propia, sin incluir el castellano en el currículo.",
      "La lengua de enseñanza la decide cada docente, según la que hable la mayoría de los estudiantes presentes en su salón de clase."
    ],
    correcta: 1,
    explicacion: "El art. 10 de la Constitución establece que el castellano es el idioma oficial de Colombia y que las lenguas y dialectos de los grupos étnicos son también oficiales en sus territorios; además, la enseñanza en las comunidades con tradiciones lingüísticas propias será bilingüe. La orden de la secretaría desconoce esa doble oficialidad y el reconocimiento de la diversidad étnica y cultural (art. 7).",
    porQueNo: [
      "Olvida la segunda parte del art. 10: en sus territorios, las lenguas de los grupos étnicos tienen carácter oficial, no solo de patrimonio.",
      null,
      "El art. 10 habla de enseñanza bilingüe, no exclusivamente en la lengua propia; el castellano sigue siendo idioma oficial en todo el país.",
      "La Constitución fija una regla general (enseñanza bilingüe en esas comunidades); no lo deja al criterio individual de cada docente."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-007",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "diversidad",
    contexto: null,
    tema: "Jurisdicción especial indígena",
    caso: "En un resguardo nasa del Cauca, un comunero cometió dentro del territorio una falta grave contra la comunidad. Las autoridades del cabildo lo juzgaron según sus propias normas y procedimientos. Su abogado alega que el juicio es nulo porque «solo los jueces de la República pueden juzgar».",
    enunciado: "¿Qué establece la Constitución sobre este punto?",
    opciones: [
      "Que las autoridades indígenas solo pueden conciliar conflictos civiles menores, y que toda falta grave debe pasar siempre a la justicia ordinaria.",
      "Que las autoridades indígenas pueden juzgar únicamente si la Fiscalía General les delega el caso y supervisa todo el procedimiento.",
      "Que la autonomía indígena es absoluta, de modo que sus decisiones no tienen límites derivados de la Constitución ni de las leyes.",
      "Que las autoridades indígenas pueden ejercer funciones jurisdiccionales en su territorio, con sus normas, sin contrariar la Constitución y la ley."
    ],
    correcta: 3,
    explicacion: "El art. 246 de la Constitución permite a las autoridades de los pueblos indígenas ejercer funciones jurisdiccionales dentro de su ámbito territorial, de conformidad con sus propias normas y procedimientos, siempre que no sean contrarios a la Constitución y las leyes; la ley regula su coordinación con el sistema judicial nacional. Es una expresión del reconocimiento de la diversidad étnica y cultural (art. 7). La Corte Constitucional ha precisado que esos límites son mínimos esenciales, como el derecho a la vida y la prohibición de la tortura.",
    porQueNo: [
      "El art. 246 habla de «funciones jurisdiccionales» sin reducirlas a la conciliación de asuntos civiles; la jurisdicción indígena puede conocer faltas cometidas en su territorio.",
      "La Fiscalía no delega ni supervisa esta jurisdicción; la competencia la otorga directamente la Constitución a las autoridades indígenas.",
      "La autonomía es amplia, pero no absoluta: el mismo art. 246 exige que las normas y procedimientos propios no sean contrarios a la Constitución y las leyes.",
      null
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-008",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "diversidad",
    contexto: null,
    tema: "Tierras de resguardo",
    caso: "Una empresa agroindustrial ofrece comprar una parte de las tierras de un resguardo en el Meta, y varios comuneros están interesados en vender. Al mismo tiempo, un acreedor pide embargar un lote del resguardo por una deuda personal de uno de ellos.",
    enunciado: "¿Qué dice la Constitución sobre las tierras de resguardo?",
    opciones: [
      "Son de propiedad colectiva y no enajenable, e inembargables e imprescriptibles, así que no pueden venderse ni embargarse.",
      "Pueden venderse si la mayoría de la comunidad lo aprueba en asamblea, pero no pueden embargarse por deudas personales.",
      "Son propiedad individual de cada familia, de modo que cada comunero puede vender su parte, aunque no puede embargarse.",
      "Pueden embargarse por deudas con entidades públicas, pero no venderse, porque pertenecen a la Nación y no a la comunidad."
    ],
    correcta: 0,
    explicacion: "Según el art. 329 de la Constitución, «los resguardos son de propiedad colectiva y no enajenable», y el art. 63 declara que las tierras comunales de grupos étnicos y las tierras de resguardo son inalienables, imprescriptibles e inembargables. Por eso ni la venta ni el embargo proceden. Esta protección busca garantizar la supervivencia cultural de los pueblos, ligada a su territorio.",
    porQueNo: [
      null,
      "Ni siquiera una decisión mayoritaria de la comunidad permite venderlas: son no enajenables (art. 329) e inalienables (art. 63).",
      "La propiedad del resguardo es colectiva, no individual por familias; por eso ningún comunero puede vender una porción como si fuera suya.",
      "Los resguardos pertenecen colectivamente a la comunidad, no a la Nación, y son inembargables sin importar quién sea el acreedor (art. 63)."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-009",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "diversidad",
    contexto: null,
    tema: "Recursos naturales en territorios indígenas",
    caso: "El Gobierno estudia autorizar la explotación de un yacimiento minero en un territorio indígena del Vaupés. Un funcionario afirma: «Como el subsuelo es del Estado, basta con otorgar el título minero, sin ningún trámite adicional con la comunidad».",
    enunciado: "¿Cuál es la valoración correcta de esta afirmación según la Constitución?",
    opciones: [
      "Es correcta: el subsuelo pertenece al Estado, de modo que la comunidad indígena no tiene ningún papel en las decisiones sobre su explotación.",
      "Es incorrecta: el subsuelo de los territorios indígenas es propiedad de la comunidad, que puede venderlo o arrendarlo a la empresa minera.",
      "Es incorrecta: aunque el subsuelo es del Estado, la explotación debe respetar la integridad cultural, social y económica de la comunidad, con su participación.",
      "Es correcta solo si el Congreso aprueba una ley especial para ese yacimiento, pues únicamente el legislador puede decidir sobre los territorios indígenas del país."
    ],
    correcta: 2,
    explicacion: "El funcionario acierta a medias: el art. 332 dice que el Estado es propietario del subsuelo y de los recursos naturales no renovables. Pero el parágrafo del art. 330 ordena que la explotación de recursos naturales en territorios indígenas se haga sin desmedro de la integridad cultural, social y económica de las comunidades, y que el Gobierno propicie la participación de sus representantes en esas decisiones. La jurisprudencia, con base en el Convenio 169 de la OIT, ha desarrollado esa participación como consulta previa.",
    porQueNo: [
      "Toma solo el art. 332 e ignora el parágrafo del art. 330, que exige proteger la integridad de la comunidad y su participación en las decisiones.",
      "Confunde la propiedad colectiva del resguardo (que es sobre la tierra) con la del subsuelo, que según el art. 332 pertenece al Estado.",
      null,
      "La Constitución no exige una ley especial por yacimiento; lo que exige es respetar la integridad de la comunidad y propiciar su participación (art. 330)."
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "cc-a-010",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "diversidad",
    contexto: null,
    tema: "Circunscripciones especiales",
    caso: "Una organización de comunidades afrodescendientes del Pacífico prepara un taller sobre participación política y quiere explicar si la Constitución les garantiza algún tipo de representación propia en el Congreso de la República.",
    enunciado: "¿Qué información es correcta?",
    opciones: [
      "No: la representación étnica existe solo en las asambleas departamentales de las regiones con mayor población afrodescendiente.",
      "Sí: la Cámara tiene una circunscripción especial con dos curules para comunidades afrodescendientes, y el Senado dos para indígenas.",
      "Sí: el Senado reserva cinco curules para comunidades afrodescendientes, que se eligen en una circunscripción nacional especial.",
      "No: el principio de igualdad impide reservar curules a los grupos étnicos, que deben competir en las listas ordinarias de los partidos."
    ],
    correcta: 1,
    explicacion: "Según el texto vigente del art. 176 de la Constitución, la circunscripción especial de la Cámara elige dos representantes de las comunidades afrodescendientes, uno de las comunidades indígenas y uno de los colombianos en el exterior (y hay además un representante de la comunidad raizal de San Andrés). El art. 171 agrega dos senadores elegidos en circunscripción nacional especial por comunidades indígenas. Son medidas que concretan el reconocimiento de la diversidad (art. 7) y la igualdad real (art. 13).",
    porQueNo: [
      "La Constitución sí garantiza representación étnica en el Congreso: en la Cámara (art. 176) y, para los pueblos indígenas, en el Senado (art. 171).",
      null,
      "El número y la corporación son incorrectos: las curules especiales para comunidades afrodescendientes están en la Cámara y son dos; las del Senado son dos y para indígenas.",
      "El art. 13 no impide estas medidas: ordena adoptar acciones a favor de grupos históricamente discriminados, y los arts. 171 y 176 reservan curules expresamente."
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "cc-a-011",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "diversidad",
    contexto: null,
    tema: "Educación e identidad cultural",
    caso: "Una institución educativa ubicada en el territorio de un consejo comunitario del Chocó incluye en su plan de estudios la historia de la comunidad, sus prácticas tradicionales de pesca y su música. Un padre de familia sostiene que eso es inconstitucional porque «la educación debe ser igual en todo el país».",
    enunciado: "¿Qué responde la Constitución a este argumento?",
    opciones: [
      "Que el padre tiene razón, porque el principio de igualdad exige un currículo idéntico en todas las instituciones del país.",
      "Que esos contenidos solo pueden enseñarse por fuera de la jornada, como actividades culturales voluntarias de la comunidad.",
      "Que la decisión corresponde al Ministerio de Cultura, porque se trata de patrimonio cultural y no de un asunto educativo.",
      "Que los integrantes de los grupos étnicos tienen derecho a una formación que respete y desarrolle su identidad cultural."
    ],
    correcta: 3,
    explicacion: "El art. 68 de la Constitución dispone que los integrantes de los grupos étnicos tienen derecho a una formación que respete y desarrolle su identidad cultural. Esto se conecta con el art. 7 (el Estado reconoce y protege la diversidad étnica y cultural) y con el art. 70 (la cultura en sus diversas manifestaciones es fundamento de la nacionalidad). A esta educación pertinente para los grupos étnicos se le conoce como etnoeducación.",
    porQueNo: [
      "La igualdad del art. 13 no exige uniformidad; el art. 68 reconoce expresamente una formación que desarrolle la identidad cultural de los grupos étnicos.",
      "Nada en la Constitución relega estos contenidos a actividades extracurriculares; el art. 68 los reconoce como parte del derecho a la educación.",
      "Aunque la cultura es fundamento de la nacionalidad (art. 70), aquí se trata del derecho a la educación (art. 68), que incluye la formación en la identidad propia.",
      null
    ],
    normas: [],
    dificultad: 1
  },

  // ───────────────────────── Afirmación 1 · Conocimientos · Derechos y deberes ─────────────────────────
  {
    id: "cc-a-012",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "derechos",
    contexto: null,
    tema: "Derechos colectivos y del ambiente",
    caso: "Una curtiembre vierte sus residuos sin tratar en la quebrada de la que se abastecen tres veredas. Los habitantes coinciden en que se está afectando un derecho que no pertenece a una sola persona, sino a toda la comunidad.",
    enunciado: "¿Qué tipo de derecho reconoce la Constitución en esta situación?",
    opciones: [
      "Un derecho político, porque los habitantes pueden participar en la conformación y el control del poder político local.",
      "Un derecho de libertad individual, porque protege la autonomía de cada persona frente a la intervención del Estado.",
      "Un derecho colectivo y del ambiente: todas las personas tienen derecho a gozar de un ambiente sano.",
      "Un derecho de los niños, que prevalece sobre los de los demás y por eso es el único que puede invocarse aquí."
    ],
    correcta: 2,
    explicacion: "El art. 79 de la Constitución, dentro del capítulo «De los derechos colectivos y del ambiente», dice que todas las personas tienen derecho a gozar de un ambiente sano y que la ley garantizará la participación de la comunidad en las decisiones que puedan afectarlo. El art. 80 obliga al Estado a prevenir y controlar el deterioro ambiental, y el art. 88 prevé las acciones populares para proteger estos derechos. Pista: si el bien afectado es de todos y no de alguien en particular, piensa en derechos colectivos.",
    porQueNo: [
      "Los derechos políticos (art. 40) se refieren a participar en el poder político; aquí lo afectado es el ambiente y la salud de la comunidad.",
      "Los derechos de libertad protegen a la persona frente a interferencias en su esfera propia; el agua de una quebrada compartida es un interés colectivo.",
      null,
      "Los derechos de los niños prevalecen (art. 44), pero el caso afecta a toda la comunidad; el derecho que mejor describe la situación es el ambiente sano."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-013",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "derechos",
    contexto: null,
    tema: "Libre desarrollo de la personalidad",
    caso: "Un colegio sanciona a Julián, de 16 años, por llevar el cabello largo y un arete. El rector reconoce que su apariencia no afecta a nadie ni interfiere con las clases, pero insiste: «Así lo dice el manual de convivencia».",
    enunciado: "¿Qué derecho fundamental está en juego principalmente?",
    opciones: [
      "El libre desarrollo de la personalidad, que solo tiene como límites los derechos de los demás y el orden jurídico.",
      "La libertad de conciencia, porque nadie puede ser obligado a revelar sus convicciones ni a actuar en contra de ellas.",
      "El derecho de petición, porque Julián puede solicitar al rector que le explique el contenido del manual.",
      "La libertad de cultos, porque la apariencia personal es una forma de profesar libremente una religión."
    ],
    correcta: 0,
    explicacion: "El art. 16 de la Constitución reconoce a todas las personas el derecho al libre desarrollo de su personalidad «sin más limitaciones que las que imponen los derechos de los demás y el orden jurídico». Si la apariencia de Julián no afecta derechos ajenos, la sanción es difícil de justificar, y un manual de convivencia no puede estar por encima de la Constitución (art. 4). La Corte Constitucional ha protegido este derecho en casos escolares por vía de tutela.",
    porQueNo: [
      null,
      "La libertad de conciencia (art. 18) protege las convicciones y creencias; el caso trata de la apariencia personal, que es expresión de la propia identidad.",
      "El derecho de petición (art. 23) es un mecanismo para pedir y obtener respuesta, no el derecho sustancial que se ve afectado con la sanción.",
      "La libertad de cultos (art. 19) se refiere a profesar una religión; nada en el caso indica que el cabello o el arete tengan un sentido religioso."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-014",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "derechos",
    contexto: null,
    tema: "Prevalencia de los derechos de los niños",
    caso: "Una entidad pública encargada de un programa de nutrición deja sin respuesta, durante meses, la solicitud de inclusión de un niño de 4 años con desnutrición. Su argumento es que primero atenderá las solicitudes de adultos que se radicaron antes.",
    enunciado: "¿Qué principio constitucional debería orientar la actuación de la entidad?",
    opciones: [
      "El orden de llegada, porque la igualdad exige atender todas las solicitudes estrictamente según su fecha de radicación.",
      "La autonomía administrativa, que permite a cada entidad fijar prioridades sin considerar la edad de los solicitantes.",
      "La responsabilidad familiar, según la cual la alimentación del niño es una obligación exclusiva de sus padres.",
      "La prevalencia de los derechos de los niños, que priman sobre los de los demás, entre ellos la alimentación equilibrada."
    ],
    correcta: 3,
    explicacion: "El art. 44 de la Constitución enumera los derechos fundamentales de los niños, entre ellos la vida, la salud y la alimentación equilibrada, y dispone que «los derechos de los niños prevalecen sobre los derechos de los demás». También señala que la familia, la sociedad y el Estado tienen la obligación de asistirlos y protegerlos. Ante un niño con desnutrición, un criterio puramente cronológico no basta.",
    porQueNo: [
      "La igualdad del art. 13 incluye proteger especialmente a quienes están en debilidad manifiesta; además, el art. 44 da prevalencia expresa a los derechos de los niños.",
      "La autonomía administrativa se ejerce dentro de la Constitución; una entidad no puede ignorar el mandato de prevalencia del art. 44.",
      "El art. 44 reparte la obligación entre la familia, la sociedad y el Estado; no es exclusiva de los padres.",
      null
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-015",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "derechos",
    contexto: null,
    tema: "Deberes de la persona y del ciudadano",
    caso: "En una discusión en redes sociales, Felipe sostiene: «La Constitución de 1991 solo habla de derechos. Pagar impuestos o cuidar el ambiente son obligaciones que inventaron las leyes, no la Constitución».",
    enunciado: "¿Qué parte de la Constitución contradice la afirmación de Felipe?",
    opciones: [
      "El artículo sobre derechos de aplicación inmediata, que incluye el pago de impuestos entre los derechos fundamentales.",
      "El artículo de deberes, que incluye contribuir al financiamiento del Estado y proteger los recursos naturales del país.",
      "El preámbulo, que es la única parte de la Constitución que menciona obligaciones, aunque sin fuerza jurídica alguna.",
      "El artículo sobre la acción de tutela, que permite a los jueces imponer impuestos a quienes no protejan el ambiente."
    ],
    correcta: 1,
    explicacion: "El art. 95 de la Constitución dice que toda persona está obligada a cumplir la Constitución y las leyes, y enumera deberes de la persona y del ciudadano. Entre ellos están «proteger los recursos culturales y naturales del país y velar por la conservación de un ambiente sano» (num. 8) y contribuir al financiamiento de los gastos e inversiones del Estado dentro de conceptos de justicia y equidad (num. 9). La Constitución consagra derechos y también deberes.",
    porQueNo: [
      "El art. 85 enumera derechos de aplicación inmediata (como la vida o la igualdad); el pago de impuestos no es un derecho fundamental, sino un deber del art. 95.",
      null,
      "Los deberes están en el articulado (art. 95), no solo en el preámbulo; además, el texto constitucional sí tiene fuerza normativa (art. 4).",
      "La tutela (art. 86) protege derechos fundamentales; los jueces no crean impuestos por esa vía, y el caso no se refiere a ese mecanismo."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-016",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "derechos",
    contexto: null,
    tema: "Derecho a la educación",
    caso: "Don Ramiro, campesino de Nariño, decide que su hija de 12 años deje el colegio para ayudar en la cosecha. Su razonamiento es: «La educación es un derecho, y si es un derecho, yo decido si mi hija lo usa o no».",
    enunciado: "¿Qué establece la Constitución que contradice este razonamiento?",
    opciones: [
      "Que la educación es obligatoria entre los cinco y los quince años, y que el Estado, la sociedad y la familia son responsables de ella.",
      "Que la educación es obligatoria solo hasta terminar la primaria, por lo que a los 12 años la familia ya puede decidir libremente.",
      "Que la educación es un servicio privado, y por eso solo resulta obligatoria cuando la familia ha firmado un contrato de matrícula.",
      "Que la educación es obligatoria hasta los 18 años, pero solo en las zonas urbanas, donde el Estado garantiza su gratuidad total."
    ],
    correcta: 0,
    explicacion: "El art. 67 de la Constitución define la educación como un derecho de la persona y un servicio público con función social; señala que el Estado, la sociedad y la familia son responsables de ella y que es obligatoria entre los cinco y los quince años de edad, con mínimo un año de preescolar y nueve de educación básica. Además, el art. 44 incluye la educación entre los derechos fundamentales de los niños, que prevalecen sobre los de los demás. No es un derecho del que el padre pueda disponer por su hija.",
    porQueNo: [
      null,
      "La obligatoriedad no termina con la primaria: va de los cinco a los quince años e incluye nueve años de educación básica (art. 67).",
      "El art. 67 define la educación como un servicio público con función social, no como un servicio privado que dependa de un contrato.",
      "La edad es incorrecta y la Constitución no distingue entre zonas urbanas y rurales; la obligatoriedad aplica en todo el territorio."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-017",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "derechos",
    contexto: null,
    tema: "Derecho de reunión y manifestación",
    caso: "Un grupo de vecinos quiere hacer una marcha pacífica para pedir el arreglo de las vías de su barrio. Un funcionario les dice que necesitan un permiso del alcalde, y que este puede negarlo si no está de acuerdo con el motivo de la protesta.",
    enunciado: "¿Qué establece la Constitución sobre este derecho?",
    opciones: [
      "Que solo los partidos y movimientos políticos con personería jurídica pueden convocar manifestaciones en el espacio público.",
      "Que toda manifestación requiere autorización previa, y que el alcalde puede negarla según su opinión sobre el motivo de la protesta.",
      "Que las manifestaciones solo están permitidas en días no laborales, para no afectar el derecho al trabajo de otras personas.",
      "Que toda parte del pueblo puede reunirse y manifestarse pública y pacíficamente, y solo la ley puede fijar expresamente sus límites."
    ],
    correcta: 3,
    explicacion: "El art. 37 de la Constitución dice que «toda parte del pueblo puede reunirse y manifestarse pública y pacíficamente» y que solo la ley podrá establecer de manera expresa los casos en que se limite este derecho. Un funcionario no puede condicionarlo a su acuerdo con el tema de la protesta; eso afectaría también la libertad de expresión (art. 20). La palabra clave es «pacíficamente»: es el requisito que pone la propia Constitución.",
    porQueNo: [
      "El titular del derecho es «toda parte del pueblo», no solo los partidos; cualquier grupo de personas puede reunirse y manifestarse pacíficamente.",
      "Las limitaciones solo puede fijarlas la ley de manera expresa (art. 37); una autoridad no puede negar la manifestación por no compartir su motivo.",
      "La Constitución no restringe las manifestaciones a días no laborales; cualquier límite debe establecerlo expresamente la ley.",
      null
    ],
    normas: [],
    dificultad: 2
  },

  // ───────────────────────── Afirmación 1 · Conocimientos · Organización del Estado ─────────────────────────
  {
    id: "cc-a-018",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "organizacion",
    contexto: null,
    tema: "Funciones de la Procuraduría",
    caso: "Una veeduría ciudadana encontró indicios de que un alcalde nombró a varios de sus familiares en cargos de la alcaldía, en contra de las normas sobre inhabilidades. La veeduría quiere que se investigue disciplinariamente la conducta del alcalde.",
    enunciado: "¿Ante qué entidad debe acudir principalmente?",
    opciones: [
      "La Defensoría del Pueblo, porque vela por la promoción, el ejercicio y la divulgación de los derechos humanos.",
      "La Procuraduría General de la Nación, que vigila la conducta oficial de los servidores y ejerce el poder disciplinario.",
      "La Registraduría Nacional del Estado Civil, porque el alcalde fue elegido en unas elecciones que ella organizó.",
      "El Consejo Nacional Electoral, porque es el órgano encargado de investigar a todos los funcionarios de elección popular."
    ],
    correcta: 1,
    explicacion: "El Procurador General es el supremo director del Ministerio Público (art. 275), y entre sus funciones están vigilar la conducta oficial de quienes desempeñan funciones públicas, inclusive las de elección popular, y ejercer preferentemente el poder disciplinario (art. 277, num. 6). Si además hubiera un delito, la Fiscalía investigaría en lo penal; cada órgano actúa en su propio ámbito.",
    porQueNo: [
      "La Defensoría también hace parte del Ministerio Público (art. 118), pero su función es la promoción y defensa de los derechos humanos (art. 282), no el poder disciplinario.",
      null,
      "La Registraduría dirige y organiza las elecciones y lleva el registro civil y la identificación (art. 266); no investiga la conducta de los servidores.",
      "El Consejo Nacional Electoral regula y vigila la actividad electoral de partidos y candidatos (art. 265); no ejerce el control disciplinario de los funcionarios."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-019",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "organizacion",
    contexto: null,
    tema: "Control fiscal",
    caso: "Un concejal de un municipio del Tolima detecta que una obra pública se pagó completa, pero solo se construyó la mitad. Sospecha que se perdieron recursos públicos y quiere que se revise la gestión fiscal del contrato.",
    enunciado: "¿Qué órgano tiene a su cargo la vigilancia de la gestión fiscal?",
    opciones: [
      "La Procuraduría General, porque es la única entidad autorizada para revisar cómo gastan su dinero los municipios.",
      "El Consejo Nacional Electoral, porque vigila los recursos que reciben los alcaldes durante sus campañas políticas.",
      "La Corte Constitucional, porque protege la integridad de la Constitución, que ordena administrar bien los recursos.",
      "La contraloría: en los municipios, la territorial, en forma concurrente con la Contraloría General de la República."
    ],
    correcta: 3,
    explicacion: "Los arts. 117 y 119 de la Constitución señalan que la Contraloría General es un órgano de control que tiene a su cargo la vigilancia de la gestión fiscal, y el art. 267 define el control fiscal como una función pública que ella ejerce. En departamentos, distritos y municipios, esa vigilancia corresponde a las contralorías territoriales, en forma concurrente con la Contraloría General (art. 272). Si además hubo faltas disciplinarias o delitos, actuarían la Procuraduría o la Fiscalía.",
    porQueNo: [
      "La Procuraduría vigila la conducta de los servidores (art. 277); el control sobre el manejo de los recursos públicos es fiscal y corresponde a las contralorías.",
      "El CNE vigila la actividad electoral (art. 265), no la ejecución de contratos de obra de una alcaldía.",
      "La Corte Constitucional guarda la integridad y supremacía de la Constitución mediante funciones judiciales (art. 241); no revisa contratos.",
      null
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-020",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "organizacion",
    contexto: null,
    tema: "Funciones de la Defensoría del Pueblo",
    caso: "Un grupo de familias desplazadas que llegó a un municipio no conoce sus derechos ni tiene recursos para contratar un abogado. Necesitan que una entidad pública las oriente y, si hace falta, interponga acciones de tutela en su favor.",
    enunciado: "¿Qué entidad tiene estas funciones según la Constitución?",
    opciones: [
      "La Defensoría del Pueblo, que orienta a las personas en el ejercicio de sus derechos y puede interponer acciones de tutela.",
      "La Contraloría General, porque vigila que los recursos destinados a la población desplazada se ejecuten de forma correcta.",
      "La Registraduría Nacional, porque debe expedir los documentos de identidad que las familias perdieron al desplazarse.",
      "El Consejo Superior de la Judicatura, que administra la carrera judicial y asigna abogados a quienes no pueden pagarlos."
    ],
    correcta: 0,
    explicacion: "El Defensor del Pueblo vela por la promoción, el ejercicio y la divulgación de los derechos humanos (art. 282). Entre sus funciones están orientar e instruir a los habitantes en el ejercicio y defensa de sus derechos, organizar la defensoría pública e «invocar el derecho de Habeas Corpus e interponer las acciones de tutela» (num. 3). Los personeros municipales también pueden interponer tutelas (Decreto 2591 de 1991, art. 10).",
    porQueNo: [
      null,
      "La Contraloría vigila la gestión fiscal (art. 267); no orienta a las personas ni interpone tutelas en su nombre.",
      "La Registraduría sí expide documentos de identidad (art. 266), pero el caso pide orientación jurídica y acciones de tutela, que no son sus funciones.",
      "El Consejo Superior de la Judicatura administra la carrera judicial (art. 256), pero no presta defensa a las personas; eso corresponde a la Defensoría."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-021",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "organizacion",
    contexto: null,
    tema: "Funciones de la Corte Constitucional",
    caso: "Un grupo de estudiantes de derecho considera que una ley recién expedida por el Congreso viola la Constitución por su contenido. Quieren que se estudie si la ley debe salir del ordenamiento jurídico.",
    enunciado: "¿Qué pueden hacer según la Constitución?",
    opciones: [
      "Interponer una acción de tutela ante cualquier juez de la República, para que anule la ley con efectos en todo el territorio nacional.",
      "Demandarla ante el Consejo de Estado, que como tribunal supremo administrativo controla todas las normas del país.",
      "Presentar una demanda de inconstitucionalidad ante la Corte Constitucional, que decide las que los ciudadanos presentan contra las leyes.",
      "Pedir a la Procuraduría que suspenda la aplicación de la ley mientras el Congreso estudia si debe derogarla o no."
    ],
    correcta: 2,
    explicacion: "La Corte Constitucional tiene a su cargo la guarda de la integridad y supremacía de la Constitución (art. 241) y, entre sus funciones, decide sobre las demandas de inconstitucionalidad que presenten los ciudadanos contra las leyes, por su contenido o por vicios de forma (num. 4). Interponer acciones públicas en defensa de la Constitución es además un derecho político de los ciudadanos (art. 40). Distingue: la Corte controla las leyes; el Consejo de Estado, los decretos cuyo control no corresponde a la Corte (art. 237).",
    porQueNo: [
      "La tutela protege derechos fundamentales en casos concretos y no procede contra actos de carácter general, impersonal y abstracto como una ley (Decreto 2591 de 1991, art. 6).",
      "El Consejo de Estado conoce la nulidad por inconstitucionalidad de decretos del Gobierno cuya competencia no es de la Corte (art. 237), pero no juzga las leyes.",
      null,
      "La Procuraduría no puede suspender leyes; vigila el cumplimiento de la Constitución y las leyes y la conducta de los servidores (art. 277)."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-022",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "organizacion",
    contexto: null,
    tema: "Consejo Nacional Electoral",
    caso: "Un movimiento político denuncia que la campaña de un candidato a una gobernación superó los topes de gastos permitidos y recibió aportes que no reportó. Quiere acudir a la autoridad que regula, inspecciona, vigila y controla la actividad electoral de los partidos y sus candidatos.",
    enunciado: "¿A qué autoridad debe acudir?",
    opciones: [
      "Al Consejo Nacional Electoral, que regula, inspecciona, vigila y controla la actividad electoral de partidos y candidatos.",
      "A la Registraduría Nacional, que dirige y organiza las elecciones y, por eso, sanciona a las campañas que superan los topes.",
      "A la Contraloría General, porque todo el dinero que se gasta en las campañas es público y está sujeto al control fiscal.",
      "A la Procuraduría General, que ejerce el poder disciplinario sobre los candidatos durante todo el periodo electoral."
    ],
    correcta: 0,
    explicacion: "La organización electoral está integrada por el Consejo Nacional Electoral y la Registraduría Nacional del Estado Civil (art. 120), pero sus funciones son distintas. Según el art. 265, el CNE regula, inspecciona, vigila y controla toda la actividad electoral de los partidos y movimientos políticos y de sus candidatos, y entre sus atribuciones está lo relativo a la financiación de las campañas. La Registraduría, en cambio, dirige y organiza las elecciones y se ocupa del registro civil y la identificación (art. 266).",
    porQueNo: [
      null,
      "Es la confusión más común: la Registraduría organiza las elecciones (art. 266), pero la vigilancia de la actividad electoral de partidos y campañas corresponde al CNE (art. 265).",
      "No todo el dinero de las campañas es público (hay aportes privados), y la vigilancia de la financiación electoral es una función del CNE, no del control fiscal.",
      "Un candidato no es, por serlo, un servidor público sujeto al poder disciplinario de la Procuraduría; la vigilancia de las campañas es del CNE."
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "cc-a-023",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "organizacion",
    contexto: null,
    tema: "Funciones del concejo municipal",
    caso: "Los vecinos de un humedal en las afueras de su municipio se enteran de que se discute permitir construcciones en sus bordes. Quieren saber qué corporación pública reglamenta los usos del suelo en el municipio y dicta normas para proteger su patrimonio ecológico.",
    enunciado: "¿A qué corporación corresponde esa función?",
    opciones: [
      "A la asamblea departamental, que expide ordenanzas sobre el uso del suelo de todos los municipios del departamento.",
      "A la junta administradora local, que vigila la prestación de los servicios municipales en su comuna o corregimiento.",
      "Al Congreso de la República, porque solo una ley nacional puede decidir sobre construcciones cerca de humedales.",
      "Al concejo municipal, que reglamenta los usos del suelo y dicta normas para defender el patrimonio ecológico."
    ],
    correcta: 3,
    explicacion: "El art. 313 de la Constitución asigna a los concejos, entre otras funciones, «reglamentar los usos del suelo» dentro de los límites que fije la ley (num. 7) y dictar las normas necesarias para el control, la preservación y defensa del patrimonio ecológico y cultural del municipio (num. 9). Por eso los vecinos deben seguir el debate en el concejo. El Congreso fija el marco legal, pero la reglamentación concreta es municipal.",
    porQueNo: [
      "Las asambleas expiden ordenanzas sobre asuntos departamentales (art. 300); la reglamentación del uso del suelo de cada municipio es del concejo.",
      "Las juntas administradoras locales vigilan y controlan los servicios municipales en su comuna o corregimiento (art. 318), pero no reglamentan el uso del suelo del municipio.",
      "El Congreso fija los límites legales, pero la Constitución atribuye a los concejos la reglamentación de los usos del suelo dentro de esos límites (art. 313).",
      null
    ],
    normas: [],
    dificultad: 2
  },

  // ───────────────────────── Afirmación 1 · Conocimientos · Participación y protección de derechos ─────────────────────────
  {
    id: "cc-a-024",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "participacion",
    contexto: null,
    tema: "Acción de tutela",
    caso: "Un colegio público expulsó a Valentina, de 15 años, sin abrirle un proceso, sin informarle de qué la acusaban y sin permitirle presentar descargos. Su madre quiere un mecanismo judicial rápido para que se protejan de inmediato los derechos de su hija.",
    enunciado: "¿Qué mecanismo es el más adecuado?",
    opciones: [
      "La acción popular, porque la educación es un derecho de toda la comunidad educativa y no solo de Valentina.",
      "La acción de cumplimiento, porque el colegio dejó de cumplir el manual de convivencia que adoptó la propia institución.",
      "La acción de tutela, porque busca la protección inmediata de derechos fundamentales vulnerados por una autoridad.",
      "La acción de grupo, porque permite reclamar la indemnización de los perjuicios causados con la expulsión."
    ],
    correcta: 2,
    explicacion: "El art. 86 de la Constitución da a toda persona la acción de tutela para reclamar ante los jueces, mediante un procedimiento preferente y sumario, la protección inmediata de sus derechos fundamentales cuando una autoridad pública los vulnera o amenaza; el juez debe decidir en no más de diez días. Aquí están en juego el debido proceso, que se aplica también a las actuaciones administrativas (art. 29), y la educación de una menor (art. 44). La tutela no exige abogado ni formalidades (Decreto 2591 de 1991, art. 14).",
    porQueNo: [
      "La acción popular protege derechos e intereses colectivos (art. 88); aquí se vulneraron derechos fundamentales de una persona determinada.",
      "La acción de cumplimiento no procede para proteger derechos que pueden garantizarse mediante la tutela (Ley 393 de 1997, art. 9).",
      null,
      "La acción de grupo busca indemnizar perjuicios de un conjunto de al menos veinte personas (Ley 472 de 1998, art. 46); la madre busca protección inmediata, no una indemnización."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-025",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "participacion",
    contexto: null,
    tema: "Acción de cumplimiento",
    caso: "Un acuerdo del concejo municipal, vigente desde hace dos años, ordena a la secretaría de tránsito publicar en su página web las tarifas de todos sus trámites. La secretaría no lo ha hecho. Andrés le pidió por escrito que cumpliera ese deber y, tres semanas después, no ha recibido respuesta.",
    enunciado: "¿Qué mecanismo puede usar Andrés para que un juez ordene a la secretaría cumplir?",
    opciones: [
      "La acción de cumplimiento, porque busca que la autoridad renuente cumpla un deber que le impone un acto administrativo.",
      "La acción de tutela, porque cualquier incumplimiento de una norma por una autoridad vulnera derechos fundamentales.",
      "El habeas data, porque las tarifas de tránsito son datos personales que Andrés tiene derecho a conocer y actualizar.",
      "La revocatoria del mandato, porque permite sancionar al secretario de tránsito que incumplió el acuerdo del concejo."
    ],
    correcta: 0,
    explicacion: "El art. 87 de la Constitución permite a toda persona acudir ante un juez para hacer efectivo el cumplimiento de una ley o un acto administrativo; si prospera, la sentencia ordena a la autoridad renuente cumplir el deber omitido. La Ley 393 de 1997 (art. 8) exige demostrar la renuencia: haber reclamado antes el cumplimiento y que la autoridad no conteste en diez días o se niegue. Andrés ya lo hizo, así que puede demandar.",
    porQueNo: [
      null,
      "No todo incumplimiento normativo vulnera un derecho fundamental; para exigir que se cumpla una norma existe una acción específica, la de cumplimiento (art. 87).",
      "El habeas data (art. 15) protege la información personal en bases de datos; las tarifas de un trámite no son datos personales de Andrés.",
      "La revocatoria solo procede contra gobernadores y alcaldes (Ley 134 de 1994, art. 6) y no es una sanción por incumplir una norma."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-026",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "participacion",
    contexto: null,
    tema: "Acción de grupo y acción popular",
    caso: "Una constructora levantó mal un muro de contención y, tras un aguacero, el agua inundó 35 viviendas de un barrio. El riesgo ya desapareció porque el muro fue reparado, pero las familias perdieron muebles y electrodomésticos y quieren ser indemnizadas en un solo proceso.",
    enunciado: "¿Qué mecanismo corresponde a lo que buscan las familias?",
    opciones: [
      "La acción popular, porque protege los derechos colectivos a la seguridad y a la salubridad públicas del barrio.",
      "La acción de tutela, porque la vivienda digna de las familias está en riesgo y requiere protección inmediata.",
      "La acción de cumplimiento, porque la constructora incumplió las normas técnicas de construcción que estaban vigentes.",
      "La acción de grupo, porque al menos veinte personas buscan que se les indemnicen perjuicios con una causa común."
    ],
    correcta: 3,
    explicacion: "El art. 88 de la Constitución prevé, además de las acciones populares, las acciones originadas en daños a un número plural de personas. La Ley 472 de 1998 las llama acciones de grupo: sirven «exclusivamente para obtener el reconocimiento y pago de indemnización de los perjuicios» (art. 3), el grupo debe tener al menos veinte personas (art. 46) y deben presentarse dentro de los dos años siguientes al daño (art. 47). La pista decisiva: el daño ya ocurrió y lo que se pide es dinero.",
    porQueNo: [
      "La acción popular sirve para evitar el daño contingente, hacer cesar el peligro o restituir las cosas (Ley 472, art. 2); aquí el peligro cesó y lo que se busca es indemnizar perjuicios individuales.",
      "La tutela no procede cuando el daño está consumado ni cuando existe otro medio judicial (Decreto 2591 de 1991, art. 6), y las familias buscan una indemnización.",
      "La acción de cumplimiento se dirige contra autoridades renuentes a cumplir una ley o un acto administrativo (Ley 393, art. 8), no a obtener indemnizaciones de un particular.",
      null
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "cc-a-027",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "participacion",
    contexto: null,
    tema: "Habeas corpus",
    caso: "Hernán fue retenido en un operativo sin orden judicial y sin haber sido sorprendido cometiendo un delito. Lleva tres días en una estación sin que lo hayan puesto a disposición de un juez. Su hermana quiere que se decida cuanto antes sobre la legalidad de su privación de la libertad.",
    enunciado: "¿Qué mecanismo es el más adecuado?",
    opciones: [
      "La acción de tutela, porque la libertad es un derecho fundamental que se protege con un fallo en diez días.",
      "El habeas corpus, que se invoca ante cualquier autoridad judicial y debe resolverse en treinta y seis horas.",
      "Un derecho de petición al comandante de la estación, que debe responderlo dentro de los quince días siguientes.",
      "Una queja ante la Procuraduría, que es la autoridad encargada de ordenar la libertad de las personas detenidas."
    ],
    correcta: 1,
    explicacion: "El art. 30 de la Constitución dice que quien esté privado de su libertad y crea estarlo ilegalmente tiene derecho a invocar el habeas corpus ante cualquier autoridad judicial, en todo tiempo, por sí o por interpuesta persona, y que debe resolverse en el término de treinta y seis horas. Además, el art. 28 exige que la persona detenida preventivamente sea puesta a disposición del juez dentro de las treinta y seis horas siguientes. El habeas corpus es el mecanismo específico para la libertad.",
    porQueNo: [
      "La tutela no procede cuando, para proteger el derecho, se puede invocar el habeas corpus (Decreto 2591 de 1991, art. 6, num. 2); además, este es más rápido.",
      null,
      "Una petición administrativa no es el medio para decidir sobre la legalidad de una detención, y quince días es un plazo incompatible con la urgencia del caso.",
      "La Procuraduría vigila la conducta de los servidores (art. 277); quien decide sobre la libertad de una persona es una autoridad judicial."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-028",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "participacion",
    contexto: null,
    tema: "Derecho de petición",
    caso: "Luisa quiere saber cuánto pagó la alcaldía de su municipio por la organización de las fiestas patronales y pide copia de los contratos firmados. No tiene abogado ni dinero para pagar trámites.",
    enunciado: "¿Qué mecanismo puede usar y qué puede esperar?",
    opciones: [
      "Un cabildo abierto, en el que el concejo está obligado a entregarle copia de los contratos en la misma sesión.",
      "Una acción popular, porque la información pública es un derecho colectivo que solo un juez puede ordenar entregar.",
      "Un derecho de petición, que es gratuito, no requiere abogado y, si pide documentos, debe resolverse en diez días.",
      "Una acción de tutela directa, porque la alcaldía solo está obligada a entregar información cuando lo ordena un juez."
    ],
    correcta: 2,
    explicacion: "El art. 23 de la Constitución da a toda persona el derecho a presentar peticiones respetuosas a las autoridades y a obtener pronta resolución. La Ley 1755 de 2015 dice que el derecho de petición es gratuito y no requiere abogado (art. 13), y que las peticiones de documentos e información deben resolverse en diez días; si no hay respuesta en ese plazo, se entiende aceptada y las copias se entregan dentro de los tres días siguientes (art. 14). Si la entidad no responde, entonces sí podría acudir a la tutela.",
    porQueNo: [
      "El cabildo abierto es una sesión pública para discutir asuntos de interés comunitario (Ley 134 de 1994, art. 9); no es el medio para solicitar copias de contratos.",
      "Pedir información a una autoridad no requiere un juez; el mecanismo directo y gratuito es el derecho de petición (art. 23).",
      null,
      "La alcaldía debe responder las peticiones sin orden judicial; la tutela sería el paso siguiente solo si se vulnera el derecho de petición."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-029",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "participacion",
    contexto: null,
    tema: "Revocatoria del mandato",
    caso: "Un grupo de ciudadanos está inconforme con el alcalde de su municipio, que se posesionó hace ocho meses, porque considera que no ha cumplido su programa de gobierno. También quiere revocar el mandato de un concejal que votó en contra de un proyecto popular.",
    enunciado: "¿Qué es correcto según las normas sobre la revocatoria del mandato?",
    opciones: [
      "Pueden promoverla contra ambos de inmediato, porque cualquier elegido popularmente puede ser revocado en cualquier momento.",
      "Pueden promoverla contra el concejal, pero no contra el alcalde, porque este solo responde ante la Procuraduría General.",
      "Solo pueden promoverla contra el alcalde, y únicamente cuando hayan pasado doce meses desde la fecha de su posesión.",
      "Pueden promoverla contra ambos cuando pase un año, siempre que reúnan las firmas del 5 % del censo electoral del municipio."
    ],
    correcta: 2,
    explicacion: "La revocatoria del mandato es un mecanismo de participación (art. 103) y un derecho político (art. 40). La Ley 134 de 1994 (art. 6) la define como el derecho por el cual los ciudadanos dan por terminado el mandato de un gobernador o un alcalde: no procede contra concejales. La Ley 1757 de 2015 (art. 6) exige que hayan pasado doce meses desde la posesión y que no falte menos de un año para terminar el período, y pide apoyos de no menos del 30 % de los votos que obtuvo el elegido (art. 9). Se funda en el voto programático (art. 259).",
    porQueNo: [
      "La revocatoria no procede contra cualquier elegido (solo gobernadores y alcaldes) ni en cualquier momento: deben pasar doce meses desde la posesión.",
      "Invierte la regla: la revocatoria procede contra alcaldes y gobernadores, no contra concejales.",
      null,
      "Falla en dos puntos: no procede contra el concejal, y los apoyos exigidos son al menos el 30 % de los votos obtenidos por el elegido, no el 5 % del censo."
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "cc-a-030",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "participacion",
    contexto: null,
    tema: "Cabildo abierto",
    caso: "Los habitantes de una comuna de Pereira quieren que el concejo municipal discuta públicamente con ellos el posible cierre del único centro de salud del sector. No buscan una votación, sino exponer sus argumentos y recibir respuestas de las autoridades.",
    enunciado: "¿Qué mecanismo de participación se ajusta a lo que buscan?",
    opciones: [
      "El plebiscito, porque permite a los habitantes de una comuna pronunciarse en las urnas sobre una decisión de la administración local.",
      "El cabildo abierto, una sesión pública del concejo o de la junta administradora local con participación directa de la comunidad.",
      "La consulta popular, porque es la única forma de que el alcalde escuche a la comunidad antes de tomar una decisión.",
      "El referendo derogatorio, porque permite anular la decisión de cierre si así lo aprueba la mayoría de los votantes."
    ],
    correcta: 1,
    explicacion: "La Ley 134 de 1994 (art. 9) define el cabildo abierto como la reunión pública de los concejos distritales, municipales o de las juntas administradoras locales, en la que los habitantes participan directamente para discutir asuntos de interés para la comunidad. Según la Ley 1757 de 2015 (arts. 22 y 23), lo piden ciudadanos en número no inferior al cinco por mil del censo electoral, el alcalde debe asistir y puede tratarse cualquier asunto de interés comunitario. Es deliberativo: no se vota una decisión.",
    porQueNo: [
      "El plebiscito solo lo convoca el Presidente de la República para que el pueblo apoye o rechace una decisión del Ejecutivo (Ley 134, art. 7); no es un mecanismo de una comuna.",
      null,
      "La consulta popular somete a votación una pregunta general y su resultado es obligatorio (Ley 134, art. 8); los vecinos no buscan votar, sino deliberar.",
      "El referendo somete a votación un proyecto de norma o la derogación de una norma (Ley 134, arts. 3 y 4); el cierre del centro de salud no es una norma que se derogue así."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-031",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "participacion",
    contexto: null,
    tema: "Consulta popular",
    caso: "La gobernadora de un departamento quiere que los habitantes respondan, en las urnas, una pregunta general sobre un asunto que es de competencia del departamento. Quiere además que lo que decida la mayoría sea de obligatorio cumplimiento.",
    enunciado: "¿Qué mecanismo de participación corresponde?",
    opciones: [
      "El plebiscito, porque es el mecanismo que usan los gobernantes para que el pueblo apoye o rechace sus decisiones.",
      "El cabildo abierto, porque en él la decisión de los asistentes obliga a la gobernadora a ejecutar lo que se aprobó.",
      "La iniciativa popular normativa, porque la propuesta debe ser presentada por la gobernadora ante la asamblea.",
      "La consulta popular, mediante la cual el gobernador o el alcalde somete a decisión del pueblo una pregunta general."
    ],
    correcta: 3,
    explicacion: "El art. 105 de la Constitución permite a gobernadores y alcaldes realizar consultas populares para decidir sobre asuntos de competencia del departamento o municipio, con los requisitos que fije la ley. La Ley 134 de 1994 (art. 8) define la consulta popular como la institución mediante la cual se somete una pregunta de carácter general a consideración del pueblo, y precisa que «la decisión del pueblo es obligatoria». A nivel nacional, la convoca el Presidente con la firma de todos los ministros y previo concepto favorable del Senado (art. 104).",
    porQueNo: [
      "El plebiscito es un mecanismo exclusivo del Presidente de la República (Ley 134, art. 7); una gobernadora no puede convocarlo.",
      "En el cabildo abierto la comunidad delibera y plantea asuntos, pero no se adoptan decisiones por votación que obliguen a ejecutar algo.",
      "La iniciativa popular normativa la ejercen grupos de ciudadanos que presentan proyectos (Ley 134, art. 2), no la gobernadora.",
      null
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-032",
    modulo: "cc",
    afirmacion: 1,
    evidencia: null,
    categoria: "participacion",
    contexto: null,
    tema: "Iniciativa popular legislativa",
    caso: "Una red de organizaciones juveniles redactó un proyecto de ley sobre el primer empleo y quiere que el Congreso lo tramite, sin depender de que un congresista o el Gobierno lo presenten.",
    enunciado: "¿Qué permite la Constitución?",
    opciones: [
      "Nada: solo los congresistas y el Gobierno nacional pueden presentar proyectos de ley ante el Congreso de la República.",
      "Convocar un cabildo abierto en el Senado, donde los jóvenes pueden votar el proyecto directamente con los senadores.",
      "Presentarlo por iniciativa popular, con el respaldo de ciudadanos en número igual o superior al 5 % del censo electoral.",
      "Someterlo a un referendo derogatorio, que requiere las firmas de la décima parte del censo electoral para aprobar leyes."
    ],
    correcta: 2,
    explicacion: "El art. 154 de la Constitución permite que las leyes tengan origen por iniciativa popular, y el art. 155 precisa que pueden presentar proyectos de ley o de reforma constitucional ciudadanos en un número igual o superior al cinco por ciento del censo electoral, o el treinta por ciento de los concejales o diputados del país. La Ley 1757 de 2015 (art. 9) reitera ese 5 % de apoyos. Es uno de los mecanismos de participación del art. 103.",
    porQueNo: [
      "El art. 154 incluye expresamente la iniciativa popular entre las formas en que pueden originarse las leyes.",
      "El cabildo abierto es una sesión de concejos o juntas administradoras locales para deliberar (Ley 134, art. 9); no existe en el Senado ni sirve para votar leyes.",
      null,
      "El referendo derogatorio sirve para derogar una ley vigente, no para aprobar una nueva (art. 170); por eso no se ajusta a lo que buscan los jóvenes."
    ],
    normas: [],
    dificultad: 2
  },

  // ───────────────────────── Afirmación 2 · Argumentación ─────────────────────────
  {
    id: "cc-a-033",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Generalización apresurada",
    caso: "En una reunión de la junta de acción comunal, un vecino dice: «Los dos últimos arrendatarios que llegaron de la ciudad dejaron deudas de servicios públicos. Los que vienen de la ciudad son irresponsables con los pagos; no deberíamos arrendarles más».",
    enunciado: "¿Cuál es la principal debilidad de este argumento?",
    opciones: [
      "Que usa datos sobre servicios públicos, que son información privada y no pueden discutirse en una junta de acción comunal.",
      "Que saca una conclusión sobre todo un grupo de personas a partir de solo dos casos, que no son representativos de ese grupo.",
      "Que no dice cuánto dinero debían los arrendatarios, dato sin el cual no se puede saber si fueron o no irresponsables.",
      "Que ataca a los arrendatarios en lugar de discutir el valor de las tarifas que cobran las empresas de servicios públicos."
    ],
    correcta: 1,
    explicacion: "El vecino comete una generalización apresurada: pasa de dos casos a una afirmación sobre todas las personas «que vienen de la ciudad». Para generalizar se necesitan muchos casos y que sean representativos. Además, este tipo de conclusión alimenta un prejuicio por origen que puede llevar a discriminar. Estrategia: ante un «todos los X son…», pregúntate cuántos casos sustentan la afirmación.",
    porQueNo: [
      "El problema no es el tipo de dato, sino el salto lógico de dos casos a todo un grupo; esta opción desvía la atención del razonamiento.",
      null,
      "Aunque se conocieran los montos, dos casos seguirían sin permitir una conclusión sobre todas las personas que llegan de la ciudad.",
      "El argumento no se dirige a cuestionar las tarifas; su error es generalizar, no haber elegido mal el tema de la discusión."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-034",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Correlación y causalidad",
    caso: "Un concejal afirma en un debate: «Desde que llegaron más familias migrantes al barrio El Porvenir, los hurtos aumentaron un 20 %. Está claro que los migrantes son la causa del aumento».",
    enunciado: "¿Qué información sería más pertinente para evaluar si la conclusión del concejal está justificada?",
    opciones: [
      "La opinión de los vecinos más antiguos del barrio sobre si se sienten más inseguros desde que llegaron las nuevas familias.",
      "El número total de familias migrantes que llegaron al municipio en los últimos cinco años, sin distinguirlas por barrio.",
      "Los antecedentes políticos del concejal y el partido al que pertenece, para saber si tiene intereses en el tema del debate.",
      "Quiénes resultaron responsables de los hurtos y si en ese periodo cambiaron otros factores, como el desempleo o la vigilancia."
    ],
    correcta: 3,
    explicacion: "Que dos hechos ocurran al mismo tiempo no prueba que uno cause el otro. Para evaluar la conclusión hay que saber quiénes cometieron los hurtos y descartar otras explicaciones que cambiaron en el mismo periodo (desempleo, menor presencia policial, nuevos comercios). Sin esa información, atribuir la causa a un grupo es un salto que además puede reforzar estereotipos. Pista: cuando alguien dice «desde que llegó X, aumentó Y», busca qué más cambió.",
    porQueNo: [
      "La percepción de inseguridad no muestra quién cometió los hurtos ni por qué aumentaron; puede estar influida por el mismo prejuicio que se quiere evaluar.",
      "Un dato agregado de todo el municipio y de cinco años no se conecta con los hurtos del barrio en el periodo discutido.",
      "Los intereses del concejal no hacen verdadera ni falsa su conclusión; evaluarlo a él en vez de a su argumento sería un ataque personal.",
      null
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "cc-a-035",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Ataque personal (ad hominem)",
    caso: "Una economista propone en un foro que el municipio cobre una tasa a los vehículos que entren al centro histórico. Un asistente responde: «No le hagan caso: ella ni siquiera vive en este municipio y además maneja un carro de lujo».",
    enunciado: "¿Qué problema tiene la respuesta del asistente?",
    opciones: [
      "Ataca a la persona que hace la propuesta en lugar de examinar las razones a favor o en contra de la tasa.",
      "Generaliza a partir de un solo caso, pues supone que todos los economistas tienen carros de lujo.",
      "Plantea solo dos alternativas posibles, cuando existen muchas otras formas de reducir el tráfico.",
      "Se apoya en la opinión de la mayoría de los asistentes al foro en lugar de usar datos de tráfico."
    ],
    correcta: 0,
    explicacion: "La respuesta es un ataque personal (falacia ad hominem): desacredita a la economista por dónde vive o qué carro tiene, pero no dice nada sobre si la tasa reduciría el tráfico, cuánto costaría o a quién afectaría. Una propuesta se evalúa por sus razones y evidencias, no por las características de quien la hace.",
    porQueNo: [
      null,
      "El asistente no saca conclusiones sobre todos los economistas; habla de una persona concreta para descalificarla.",
      "Eso describiría un falso dilema, pero el asistente no plantea alternativas: solo desacredita a quien propone.",
      "El asistente no invoca lo que piensa la mayoría; usa rasgos personales de la economista para rechazar su idea."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-036",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Falso dilema",
    caso: "En el debate sobre un proyecto minero, un líder afirma: «O aprobamos el proyecto tal como está, o condenamos al municipio a la pobreza para siempre». Una líder del bando contrario responde: «O rechazamos cualquier minería, o aceptamos que destruyan el agua de nuestros hijos».",
    enunciado: "¿Qué tienen en común los dos argumentos?",
    opciones: [
      "Ambos son válidos, porque cada uno describe con precisión las consecuencias inevitables de su propia postura.",
      "Ambos atacan a la persona del contrario en vez de discutir el proyecto, por lo que son ataques personales.",
      "Ambos reducen el problema a dos opciones extremas e ignoran alternativas, como aprobarlo con condiciones.",
      "Ambos se basan en estadísticas incompletas, pues no indican cuánto dinero ni cuánta agua está en juego."
    ],
    correcta: 2,
    explicacion: "Los dos líderes, desde posturas opuestas, cometen un falso dilema: presentan solo dos salidas extremas como si fueran las únicas. Entre ambas hay alternativas (aprobar con condiciones ambientales, reducir el área, exigir garantías sobre el agua, diversificar la economía). Fíjate en que una misma falacia puede aparecer en cualquier lado de un debate; evaluar argumentos no es tomar partido.",
    porQueNo: [
      "Ninguno demuestra que su predicción sea inevitable; ambos omiten opciones intermedias, y eso los hace débiles.",
      "No se refieren a la persona del rival, sino a las consecuencias del proyecto; el error es reducir las opciones a dos.",
      null,
      "Ninguno presenta estadísticas; el problema no es que los datos estén incompletos, sino la estructura de «o esto o aquello»."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-037",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Pendiente resbaladiza",
    caso: "Un rector se opone a que los estudiantes de grado once elijan una asignatura optativa: «Si hoy les dejamos escoger una materia, mañana querrán escogerlas todas, después decidirán sus notas y al final el colegio no tendrá ninguna autoridad».",
    enunciado: "¿Cómo se evalúa mejor este argumento?",
    opciones: [
      "Es sólido, porque describe una secuencia de hechos que ya ocurrió en todos los colegios que ofrecen materias optativas.",
      "Es débil, porque supone sin pruebas que una medida limitada llevará necesariamente a una cadena de consecuencias extremas.",
      "Es débil, porque se basa en la autoridad del rector y no en la opinión de los estudiantes, que son los directamente afectados.",
      "Es sólido, porque cualquier cambio en las normas de un colegio reduce la autoridad de los directivos y de los docentes."
    ],
    correcta: 1,
    explicacion: "El rector usa una pendiente resbaladiza: encadena consecuencias cada vez más graves sin mostrar por qué cada paso llevaría necesariamente al siguiente. Elegir una materia no implica elegir notas. Para que una cadena causal sea creíble, cada eslabón debe tener sustento.",
    porQueNo: [
      "El argumento no ofrece ningún dato sobre otros colegios; afirmar que eso «ya ocurrió en todos» es añadir una evidencia que no existe.",
      null,
      "El rector no invoca su autoridad como razón; el problema es la cadena de consecuencias sin sustento.",
      "Afirmar que cualquier cambio reduce la autoridad es otra generalización sin pruebas; no convierte en sólido el argumento."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-038",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Mayoría y derechos",
    caso: "Una encuesta muestra que el 72 % de los habitantes de una ciudad apoyaría que la alcaldía prohíba la entrada al municipio a personas que ya cumplieron una condena penal. Un columnista concluye: «Si la mayoría lo quiere, la medida es legítima y debe aplicarse».",
    enunciado: "¿Cuál es la principal falla del razonamiento del columnista?",
    opciones: [
      "Confunde el respaldo de la mayoría con la legitimidad constitucional, que depende también del respeto de los derechos.",
      "Usa una encuesta, cuando la única forma válida de conocer la opinión ciudadana es un mecanismo de participación formal.",
      "No aclara cuántas personas fueron encuestadas, y sin ese dato la medida no puede considerarse legítima ni ilegítima.",
      "Atribuye la medida a la alcaldía, cuando decisiones de ese tipo solo puede tomarlas el Presidente mediante un plebiscito."
    ],
    correcta: 0,
    explicacion: "El columnista cae en una apelación a la mayoría: que mucha gente apoye algo no lo hace legítimo. En un Estado social de derecho (art. 1), la Constitución es norma de normas (art. 4) y el Estado reconoce la primacía de los derechos inalienables de la persona sin discriminación (art. 5); además, ninguna autoridad puede ejercer funciones que no le atribuyan la Constitución y la ley (art. 121). La democracia constitucional combina la voluntad de la mayoría con límites que protegen a todas las personas.",
    porQueNo: [
      null,
      "Una encuesta es una herramienta legítima para conocer opiniones; el error no está en la herramienta, sino en deducir legitimidad de la popularidad.",
      "Aunque la muestra fuera perfecta, el apoyo mayoritario no basta para que una medida respete la Constitución; el defecto es de razonamiento, no de tamaño muestral.",
      "El plebiscito sirve para apoyar o rechazar decisiones del Ejecutivo (Ley 134 de 1994, art. 7), pero tampoco permite desconocer derechos; esta opción inventa una regla."
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "cc-a-039",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Hombre de paja",
    caso: "Una representante propone endurecer los requisitos para obtener permisos de porte de armas. Un opositor responde: «Lo que ella quiere es dejar indefensos a los ciudadanos honestos». Días después, otro congresista propone flexibilizar esos requisitos y una opositora responde: «Lo que él quiere es que haya tiroteos en cada esquina».",
    enunciado: "¿Qué error cometen ambas respuestas?",
    opciones: [
      "Generalizan a partir de un caso aislado de violencia armada para sacar conclusiones sobre toda la población del país.",
      "Apelan a la autoridad de expertos en seguridad sin precisar sus nombres ni las instituciones en las que trabajan.",
      "Contradicen la Constitución, porque esta impide que el Congreso discuta cualquier asunto relacionado con las armas.",
      "Distorsionan la propuesta del otro y la presentan de forma exagerada para que sea más fácil de rechazar."
    ],
    correcta: 3,
    explicacion: "Ambas respuestas construyen un «hombre de paja»: en lugar de responder a la propuesta real (ajustar requisitos), atacan una versión caricaturizada que nadie propuso. El error aparece en los dos lados del debate, lo que muestra que se trata de un problema de razonamiento y no de una ideología. Para evaluar un argumento, primero reconstrúyelo con fidelidad.",
    porQueNo: [
      "Ninguna respuesta parte de un caso concreto para generalizar; lo que hacen es atribuir al rival intenciones exageradas.",
      "Ninguna respuesta menciona expertos; el error está en deformar la postura del otro.",
      "La Constitución no prohíbe al Congreso legislar sobre armas; esta opción no describe el error de razonamiento de las respuestas.",
      null
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-040",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Autoridad irrelevante",
    caso: "Un comercial de televisión muestra a un cantante famoso que dice: «Como artista que ha recorrido el mundo, les aseguro que este medicamento para la presión arterial es el más seguro del mercado».",
    enunciado: "¿Por qué este mensaje no es un buen argumento a favor del medicamento?",
    opciones: [
      "Porque el cantante habla en primera persona, y los argumentos válidos deben formularse siempre en tercera persona.",
      "Porque no menciona el precio del medicamento, dato indispensable para comparar su seguridad con la de otros.",
      "Porque apela a una figura reconocida que no tiene conocimiento experto sobre la seguridad de los medicamentos.",
      "Porque generaliza a partir de los países que ha visitado el cantante, sin incluir datos de pacientes del país."
    ],
    correcta: 2,
    explicacion: "El mensaje usa una apelación a una autoridad irrelevante: la fama del cantante no lo convierte en experto en farmacología. Para respaldar la seguridad de un medicamento se requieren estudios clínicos y la evaluación de autoridades sanitarias. Pregúntate siempre: ¿esta persona sabe del tema específico del que habla?",
    porQueNo: [
      "La persona gramatical no determina la validez de un argumento; el problema es que quien habla no tiene autoridad en el tema.",
      "El precio no dice nada sobre la seguridad; agregarlo no corregiría el defecto de apoyarse en una autoridad irrelevante.",
      null,
      "El cantante no presenta datos de países como evidencia; menciona sus viajes solo para dar prestigio a su opinión."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-041",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Argumento que sustenta una postura",
    caso: "El concejo de una ciudad intermedia discute si construir una red de ciclorrutas separadas del tráfico vehicular. La concejala Pérez está a favor de la propuesta.",
    enunciado: "¿Cuál de los siguientes argumentos sustenta mejor la postura de la concejala?",
    opciones: [
      "Según el registro municipal, la mayoría de ciclistas lesionados el último año fueron atropellados en vías sin carril exclusivo.",
      "En muchas ciudades europeas hay ciclorrutas, y nuestra ciudad no debería quedarse atrás en apariencia de modernidad.",
      "La concejala Pérez usa bicicleta todos los días para ir al concejo, así que conoce muy bien las necesidades de los ciclistas.",
      "Montar en bicicleta es una actividad agradable que muchas personas disfrutan durante los fines de semana con su familia."
    ],
    correcta: 0,
    explicacion: "Un buen argumento conecta un problema verificable con la solución propuesta. El dato del registro municipal muestra que el riesgo para los ciclistas se concentra en vías sin carril exclusivo, que es justo lo que las ciclorrutas separadas buscan resolver. Las demás opciones apelan a la imagen, a la experiencia de una persona o al gusto, que no justifican una inversión pública.",
    porQueNo: [
      null,
      "Imitar a otras ciudades por apariencia no muestra que las ciclorrutas resuelvan un problema local; es un argumento débil de moda o prestigio.",
      "La experiencia personal de la concejala no prueba que la obra sea necesaria; confunde la credibilidad de quien habla con la fuerza de las razones.",
      "Que la bicicleta sea agradable no justifica una red vial separada; el argumento no se relaciona con seguridad ni movilidad."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-042",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Evidencia que debilita una afirmación",
    caso: "Un alcalde afirma: «El toque de queda para menores de edad que decretamos hace un año redujo la delincuencia juvenil en el municipio».",
    enunciado: "¿Cuál de los siguientes hallazgos debilitaría más esta afirmación?",
    opciones: [
      "Varios padres de familia manifestaron estar de acuerdo con el toque de queda en una reunión con la alcaldía.",
      "En municipios vecinos sin toque de queda, la delincuencia juvenil bajó en la misma proporción y en el mismo año.",
      "El toque de queda se anunció por radio y en redes sociales una semana antes de que entrara en vigencia.",
      "Antes de la medida, la mayoría de delitos cometidos por menores en el municipio ocurría durante la noche."
    ],
    correcta: 1,
    explicacion: "Para atribuir un efecto a una medida hay que compararla con lo que habría pasado sin ella. Si en municipios parecidos, sin toque de queda, la delincuencia juvenil bajó lo mismo, la reducción probablemente se debe a otros factores comunes a la región. Ese hallazgo ataca directamente el vínculo causal que el alcalde afirma.",
    porQueNo: [
      "El acuerdo de los padres indica aceptación de la medida, no su efecto sobre la delincuencia; no debilita ni prueba la afirmación.",
      null,
      "La forma de anunciar la medida no dice nada sobre sus resultados; es un dato irrelevante para evaluar la afirmación.",
      "Este dato más bien fortalece la plausibilidad de la medida, porque el toque de queda actúa sobre el horario en que ocurrían los delitos."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-043",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Prejuicio de género",
    caso: "En la elección de la presidencia de una junta de acción comunal, un afiliado dice a los demás: «No votemos por Gloria: las mujeres son muy emocionales para manejar las finanzas de la junta».",
    enunciado: "¿Qué hay detrás de esta afirmación?",
    opciones: [
      "Una crítica fundada en la gestión de Gloria, ya que menciona errores concretos que cometió con las finanzas.",
      "Un argumento técnico sobre contabilidad, porque se refiere a la capacidad necesaria para manejar las finanzas.",
      "Una apelación a la mayoría, porque supone que los demás afiliados ya decidieron no votar por Gloria.",
      "Un prejuicio de género: atribuye a todas las mujeres un rasgo negativo y lo usa para descalificar a una candidata."
    ],
    correcta: 3,
    explicacion: "La afirmación no evalúa a Gloria por su trayectoria ni por sus propuestas: le atribuye un supuesto rasgo de «las mujeres» en general. Es un estereotipo de género usado para excluirla, contrario a la igualdad y a la prohibición de discriminar por razón de sexo (art. 13 de la Constitución). Para detectar un prejuicio, fíjate si se juzga a una persona por el grupo al que pertenece y no por lo que ha hecho.",
    porQueNo: [
      "La afirmación no menciona ningún error concreto de Gloria; se basa en una generalización sobre las mujeres.",
      "No se analiza ninguna competencia contable de la candidata; se descalifica a todo un género sin evidencia.",
      "El afiliado no invoca lo que piensa la mayoría; usa un estereotipo sobre las mujeres como razón.",
      null
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-044",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Conclusión que no se sigue",
    caso: "En un debate de clase, un estudiante afirma: «Colombia ha ratificado los principales tratados internacionales de derechos humanos. Por lo tanto, en Colombia no se violan los derechos humanos».",
    enunciado: "¿Por qué la conclusión no se sigue de la premisa?",
    opciones: [
      "Porque Colombia no ha ratificado ningún tratado de derechos humanos, de modo que la premisa del estudiante es del todo falsa.",
      "Porque los tratados de derechos humanos no tienen ningún efecto en el orden jurídico interno de Colombia.",
      "Porque ratificar un tratado crea obligaciones jurídicas, pero no garantiza por sí solo que se cumplan en la práctica.",
      "Porque la conclusión es verdadera, pero el estudiante debió citar el número exacto de tratados ratificados."
    ],
    correcta: 2,
    explicacion: "El argumento confunde lo que el derecho exige (deber ser) con lo que ocurre en la realidad (ser). Ratificar tratados obliga al Estado; incluso, según el art. 93 de la Constitución, los tratados de derechos humanos ratificados prevalecen en el orden interno y sirven para interpretar los derechos. Pero una obligación no garantiza su cumplimiento: por eso existen mecanismos de protección y órganos de control. La conclusión no se deriva de la premisa.",
    porQueNo: [
      "La premisa es verdadera: Colombia ha ratificado numerosos tratados; el error está en la conclusión que se saca de ella.",
      "Es falso: el art. 93 da prevalencia en el orden interno a los tratados de derechos humanos ratificados por el Congreso.",
      null,
      "Citar el número de tratados no arreglaría el salto lógico; además, la conclusión no está respaldada por la premisa."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-045",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Variable de confusión",
    caso: "Un estudio comparó municipios del país y encontró que aquellos con más bibliotecas públicas por habitante tienen tasas de homicidio más bajas. Un candidato concluye: «Construyendo bibliotecas reduciremos los homicidios».",
    enunciado: "¿Qué objeción es la más pertinente frente a la conclusión del candidato?",
    opciones: [
      "Que las bibliotecas no tienen relación con la convivencia, porque leer es una actividad individual y silenciosa.",
      "Que ambos datos podrían explicarse por un tercer factor, como el nivel de ingreso o la inversión pública del municipio.",
      "Que el estudio debió incluir también las bibliotecas privadas, porque solo así se obtiene una muestra completa.",
      "Que el candidato pertenece a un partido que siempre ha prometido obras de infraestructura cultural en campaña."
    ],
    correcta: 1,
    explicacion: "Una correlación entre dos variables no demuestra que una cause la otra. Los municipios con más recursos pueden tener a la vez más bibliotecas y menos homicidios (por mejor empleo, servicios o presencia institucional): ese tercer factor es una variable de confusión. Para concluir causalidad haría falta controlar esas variables o evaluar el efecto de construir bibliotecas.",
    porQueNo: [
      "Es una afirmación sin sustento: las bibliotecas también son espacios comunitarios. La objeción correcta no niega toda relación, sino que pide descartar otras explicaciones.",
      null,
      "Incluir bibliotecas privadas no resolvería el problema central: seguiría siendo una correlación que no prueba causalidad.",
      "La filiación política del candidato no hace falso su razonamiento; criticarla sería un ataque personal."
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "cc-a-046",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Muestra sesgada",
    caso: "Un concejal publicó en su cuenta de una red social: «¿Apoyas que se eliminen los parqueaderos de la avenida principal para ampliar los andenes?». De 3.000 respuestas, el 85 % dijo «no». El concejal concluye: «La ciudad rechaza la ampliación de los andenes».",
    enunciado: "¿Cuál es el principal problema de esta conclusión?",
    opciones: [
      "Quienes respondieron siguen al concejal en esa red, por lo que no representan necesariamente a toda la población.",
      "Tres mil respuestas son muy pocas; una encuesta con menos de un millón de participantes carece de todo valor.",
      "La pregunta debió hacerse en un medio impreso, porque las redes sociales no permiten hacer preguntas de opinión.",
      "El concejal debió presentar el resultado como porcentaje del censo electoral, no como porcentaje de las respuestas."
    ],
    correcta: 0,
    explicacion: "La muestra está sesgada: respondieron solo quienes siguen al concejal y decidieron participar, un grupo que puede tener opiniones distintas a las del resto de la ciudad. Además, la pregunta destaca la palabra «eliminen», lo que puede inclinar las respuestas. Para generalizar a toda la población se necesita una muestra representativa y una pregunta neutral.",
    porQueNo: [
      null,
      "El tamaño importa menos que la representatividad: una muestra aleatoria bien diseñada de unos cientos de personas puede ser más confiable que miles de respuestas sesgadas.",
      "Las redes sí permiten preguntar; el problema no es el medio en sí, sino quién responde y cómo se formuló la pregunta.",
      "Cambiar la forma de expresar el porcentaje no corrige el sesgo de quiénes respondieron."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-047",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Pertinencia de los argumentos",
    caso: "Una comunidad debate si convertir una calle comercial en peatonal. Se presentan cuatro argumentos: (1) los comerciantes temen perder clientes que llegan en carro; (2) en calles peatonales de otras ciudades aumentó el flujo de compradores a pie; (3) los peatones sufren accidentes por los andenes estrechos; (4) el arquitecto del proyecto es hincha de un equipo de fútbol rival.",
    enunciado: "¿Cuál de estos argumentos NO es pertinente para decidir sobre la propuesta?",
    opciones: [
      "El 1, porque expresa un temor de los comerciantes y no un dato verificado.",
      "El 2, porque se refiere a otras ciudades y no al municipio que debate la propuesta.",
      "El 3, porque la seguridad de los peatones no tiene ninguna relación con la actividad comercial de la calle.",
      "El 4, porque las preferencias deportivas del arquitecto no se relacionan con los efectos del proyecto."
    ],
    correcta: 3,
    explicacion: "Un argumento es pertinente si se relaciona con lo que se decide: los efectos de peatonalizar la calle. El 1, el 2 y el 3 hablan de comercio, movilidad y seguridad, aunque cada uno deba verificarse o matizarse. El 4 habla de un rasgo personal del arquitecto que no dice nada sobre el proyecto: es irrelevante.",
    porQueNo: [
      "El temor de los comerciantes es pertinente porque se refiere a un posible efecto del proyecto; habrá que verificarlo, pero no es ajeno al tema.",
      "La experiencia de otras ciudades es pertinente como evidencia comparativa, aunque deba considerarse si las condiciones son similares.",
      "La seguridad vial es un efecto central de una calle peatonal; es pertinente aunque no se refiera al comercio.",
      null
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-048",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Falacia «tú también»",
    caso: "Una diputada denuncia que en el departamento hay una alta evasión del impuesto vehicular. Un columnista responde: «¿Con qué autoridad habla? Ella misma pagó tarde el impuesto de su carro hace dos años. Su denuncia no vale nada».",
    enunciado: "¿Cómo se evalúa mejor la respuesta del columnista?",
    opciones: [
      "Es acertada, porque una persona que ha incumplido una norma pierde el derecho de opinar sobre esa norma.",
      "Es acertada, porque demuestra con un caso concreto que la evasión no es tan alta como dice la diputada.",
      "Es débil, porque la conducta pasada de la diputada no demuestra que sus datos sobre la evasión sean falsos.",
      "Es débil, porque el columnista debió dirigirse a la Contraloría y no a la opinión pública con su crítica."
    ],
    correcta: 2,
    explicacion: "El columnista comete la falacia «tú también» (tu quoque), una forma de ataque personal: señala una incoherencia de la diputada para rechazar su denuncia. Aunque esa conducta pueda criticarse por separado, no dice nada sobre si la evasión es alta o baja; eso se evalúa con datos de recaudo. Separa siempre dos preguntas: ¿quién lo dice? y ¿es verdad lo que dice?",
    porQueNo: [
      "Haber incumplido una norma no elimina el derecho a opinar ni hace falsa una denuncia; el argumento desvía la atención hacia la persona.",
      "Un pago tardío de una persona no informa sobre el nivel de evasión en todo el departamento.",
      null,
      "El problema no es a quién se dirige la crítica, sino que esta no responde a la denuncia; cambiar de destinatario no corrige la falacia."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-049",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Supuesto implícito",
    caso: "Un rector anuncia: «Vamos a prohibir los celulares en el colegio, porque los estudiantes que más usan el celular son los que tienen peores calificaciones».",
    enunciado: "¿Qué supuesto, no demostrado, necesita el rector para que su argumento funcione?",
    opciones: [
      "Que los celulares son costosos y no todos los estudiantes pueden comprarlos, lo cual genera desigualdad en el aula.",
      "Que el uso del celular causa las bajas calificaciones, y no que ambas cosas se deban a otros factores comunes.",
      "Que los padres de familia apoyan la medida, porque sin su respaldo ninguna norma escolar puede aplicarse.",
      "Que los estudiantes con mejores calificaciones no tienen celular, porque de lo contrario el dato sería falso."
    ],
    correcta: 1,
    explicacion: "La premisa solo muestra una asociación: más uso, peores notas. Para justificar la prohibición, el rector necesita suponer que el celular es la causa del bajo rendimiento. Pero podría ser al revés (quien se desmotiva usa más el celular) o deberse a otros factores, como problemas en casa o falta de sueño. Identificar el supuesto oculto te permite ver qué evidencia falta.",
    porQueNo: [
      "La desigualdad sería otra razón distinta para prohibir los celulares, no el supuesto que conecta la premisa del rector con su conclusión.",
      null,
      "El apoyo de los padres afecta la viabilidad de la medida, pero no es el eslabón lógico entre el dato y la prohibición.",
      "El dato no dice que los buenos estudiantes no tengan celular, solo que lo usan menos; esta opción malinterpreta la premisa."
    ],
    normas: [],
    dificultad: 3
  },
  {
    id: "cc-a-050",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Contradicción interna",
    caso: "Un líder estudiantil declara en una asamblea: «Defiendo la libertad de expresión de todos, sin excepción. Por eso propongo que en esta asamblea no se deje hablar a quienes defienden ideas contrarias a las nuestras».",
    enunciado: "¿Qué problema tiene esta declaración?",
    opciones: [
      "Es contradictoria: silenciar a quienes piensan distinto niega el principio que el líder dice defender.",
      "Es una generalización apresurada, porque el líder habla de todos a partir de su propia experiencia.",
      "Es correcta, porque la libertad de expresión solo protege a quienes comparten las ideas de la mayoría.",
      "Es una apelación a la autoridad, porque el líder usa su cargo para respaldar su opinión sin razones."
    ],
    correcta: 0,
    explicacion: "La declaración se contradice: afirma defender la libertad de expresión «de todos, sin excepción» y luego propone excluir a quienes piensan distinto. La Constitución garantiza a toda persona la libertad de expresar y difundir su pensamiento y opiniones (art. 20), no solo a quienes coinciden con la mayoría. Para detectar una contradicción, compara el principio enunciado con la propuesta concreta.",
    porQueNo: [
      null,
      "El líder no generaliza a partir de casos; enuncia un principio y luego propone algo que lo niega.",
      "La libertad de expresión (art. 20) es de toda persona; protege precisamente las opiniones que no comparte la mayoría.",
      "El líder no invoca su cargo como razón; el defecto está en la incoherencia entre su principio y su propuesta."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-051",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Anécdota frente a evidencia",
    caso: "En una discusión sobre las campañas contra el tabaco, alguien dice: «Mi abuelo fumó desde los 15 años y vivió hasta los 94. Fumar no es tan dañino como dicen».",
    enunciado: "¿Cuál es la falla principal del argumento?",
    opciones: [
      "Que menciona a un familiar, y en una discusión pública no se puede hablar de la vida privada de otras personas.",
      "Que no dice cuántos cigarrillos fumaba el abuelo al día, dato con el que el argumento quedaría demostrado.",
      "Que ataca a quienes promueven las campañas en lugar de discutir los efectos del tabaco sobre la salud.",
      "Que usa un caso aislado para desmentir una conclusión basada en estudios con grandes grupos de personas."
    ],
    correcta: 3,
    explicacion: "Un caso individual (una anécdota) no puede refutar una conclusión que se basa en el seguimiento de miles de personas. Que algunos fumadores vivan mucho no contradice que fumar aumente el riesgo de enfermedad en la población. Ante un «yo conozco a alguien que…», pregúntate si ese caso es representativo.",
    porQueNo: [
      "Mencionar a un familiar no invalida un argumento; el problema es que un solo caso no sirve como prueba general.",
      "Aunque se conociera esa cifra, seguiría siendo un solo caso frente a evidencia de grandes poblaciones.",
      "El argumento no ataca a nadie; su error es usar una anécdota como si fuera evidencia suficiente.",
      null
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-052",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Estereotipos regionales",
    caso: "Un empresario comenta en una entrevista: «Prefiero no contratar personas de la costa Caribe, porque allá la gente es poco trabajadora».",
    enunciado: "¿Qué identifica mejor el problema de esta afirmación?",
    opciones: [
      "Es una opinión válida, porque cada empresario conoce por experiencia cómo son los trabajadores de cada región.",
      "Es un argumento técnico, porque se refiere a la productividad, que es un criterio legítimo para contratar.",
      "Es un estereotipo: atribuye un rasgo a todas las personas de una región y lo usa para excluirlas de un empleo.",
      "Es una apelación al miedo, porque busca que otros empresarios teman contratar a personas de la costa Caribe."
    ],
    correcta: 2,
    explicacion: "La afirmación aplica a todas las personas de una región un rasgo negativo, sin evidencia, y lo usa para negarles oportunidades: es un estereotipo que conduce a la discriminación. La productividad sí es un criterio legítimo, pero se evalúa en cada persona, no por su lugar de origen. La Constitución ordena que todas las personas reciban la misma protección y trato de las autoridades, sin discriminación (art. 13).",
    porQueNo: [
      "La experiencia de una persona no basta para juzgar a millones; convertirla en regla general es justamente lo que define el estereotipo.",
      "Aunque menciona el trabajo, no evalúa la productividad de nadie en particular; la juzga a partir del origen regional.",
      null,
      "La afirmación no busca asustar con una amenaza; su problema es la generalización prejuiciosa sobre un grupo."
    ],
    normas: [],
    dificultad: 1
  },
  {
    id: "cc-a-053",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Intención de un discurso",
    caso: "Dos campañas a una alcaldía publican piezas publicitarias. La del candidato A dice: «Si gana mi rival, en seis meses la ciudad será tomada por la delincuencia». La de la candidata B dice: «Si gana mi rival, unos pocos se quedarán con todo y tus hijos pasarán hambre». Ninguna presenta datos ni propuestas.",
    enunciado: "¿Cuál es la intención principal de ambos mensajes?",
    opciones: [
      "Informar a los votantes sobre las propuestas de seguridad y de política social de cada uno de los candidatos.",
      "Generar temor en los votantes frente al rival para conseguir su apoyo, sin ofrecer razones que puedan verificarse.",
      "Presentar diagnósticos técnicos sobre la ciudad, aunque de forma resumida por el formato de la publicidad.",
      "Explicar a la ciudadanía las funciones del alcalde en materia de orden público y de inversión social."
    ],
    correcta: 1,
    explicacion: "Ambas piezas usan la apelación al miedo: anuncian consecuencias catastróficas si gana el rival, sin datos ni propuestas que permitan evaluarlas. Su intención es movilizar emociones, no ofrecer razones. Reconocer esta estrategia en todos los sectores te permite exigir argumentos verificables antes de decidir tu voto.",
    porQueNo: [
      "Los mensajes no contienen propuestas; solo describen lo que pasaría si gana el otro candidato.",
      null,
      "Un diagnóstico técnico se apoya en datos; estas piezas no presentan ninguno.",
      "Ninguna pieza menciona las funciones del alcalde; se limitan a advertir sobre el rival."
    ],
    normas: [],
    dificultad: 2
  },
  {
    id: "cc-a-054",
    modulo: "cc",
    afirmacion: 2,
    evidencia: null,
    categoria: "situacion",
    contexto: null,
    tema: "Evidencia que fortalece un argumento",
    caso: "Un grupo de médicos propone un impuesto a las bebidas azucaradas con este argumento: «El consumo de estas bebidas está asociado a la obesidad infantil; si suben de precio, se consumirán menos y mejorará la salud de los niños».",
    enunciado: "¿Cuál de los siguientes datos fortalecería más el argumento de los médicos?",
    opciones: [
      "Que las bebidas azucaradas las producen en su mayoría empresas grandes, con altas ganancias anuales.",
      "Que según una encuesta la mayoría de los médicos del país estaría de acuerdo con aplicar el impuesto.",
      "Que en otros países, tras impuestos similares, el consumo de estas bebidas bajó, sobre todo en hogares con niños.",
      "Que el dinero recaudado con el impuesto podría destinarse a construir parques y canchas en barrios de bajos ingresos."
    ],
    correcta: 2,
    explicacion: "El argumento depende de un eslabón clave: que un precio más alto reduzca el consumo, en especial el de los niños. El dato sobre otros países con impuestos similares respalda justamente ese eslabón. Para fortalecer un argumento, identifica el paso más débil de la cadena causal y busca evidencia sobre él.",
    porQueNo: [
      "Las ganancias de las empresas no dicen nada sobre si el impuesto reduciría el consumo; desvía la discusión hacia quién produce.",
      "El acuerdo de muchos médicos es una apelación a la mayoría o a la autoridad; no prueba que el impuesto funcione.",
      null,
      "El destino del recaudo es otro argumento posible a favor del impuesto, pero no fortalece la cadena precio, consumo y salud que plantean los médicos."
    ],
    normas: [],
    dificultad: 3
  }
];
