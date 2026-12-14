// Taller de Comunicación escrita (Saber Pro) · contenido ORIGINAL escrito para esta app.
// No copia ni parafrasea consignas, textos, ejemplos ni rúbricas del ICFES, editoriales o preuniversitarios.
// Base para la rúbrica: lo que la «Guía de orientación módulos genéricos Saber Pro 2026-2» (ICFES) dice que se califica:
// un texto argumentativo de máximo dos páginas, con tres aspectos (planteamiento, organización, forma de expresión),
// y la regla de pertinencia (responder la pregunta, tomar posición y dar razones). Los descriptores son redacción propia.
// Datos de los contextos: los marcados como «dato ilustrativo» y las personas citadas son ficticios; los hechos
// normativos mencionados (p. ej. donación presunta, impuesto a bebidas azucaradas, reducción de la jornada) son
// generales y verificables. Español de Colombia, en tuteo.

export const fuente = {
  guia: "Guía de orientación módulos genéricos Saber Pro 2026-2 (ICFES)",
  url: "https://www.icfes.gov.co/wp-content/uploads/2026/05/guia-de-orientacion-modulos-genericos-saber-pro-2026-2.pdf",
  consultada: "2026-12-14",
  resumen:
    "Una sola tarea abierta: escribir un texto argumentativo de máximo dos páginas sobre un tema de conocimiento público, " +
    "tomando y justificando una posición. Se califica el planteamiento, la organización y la forma de expresión. " +
    "Si el texto no responde la pregunta, no toma posición, no da razones o es de otro tipo (cuento, poema, texto preparado), " +
    "se considera no pertinente."
};

export default [
  // ───────────────────────── 01 · Tecnología e IA / educación
  {
    id: "ce-01",
    tema: "IA en la universidad",
    titulo: "Inteligencia artificial en los trabajos universitarios",
    consigna:
      "¿Deberían las universidades permitir que los estudiantes usen herramientas de inteligencia artificial generativa para elaborar sus trabajos académicos?",
    contexto:
      "Desde que los asistentes de inteligencia artificial pueden redactar ensayos, resolver ejercicios y resumir lecturas en segundos, las universidades colombianas han respondido de formas distintas. Algunas facultades prohibieron su uso y tratan como plagio cualquier texto generado por una máquina; otras lo permiten si el estudiante declara cómo lo usó. Una profesora de una universidad pública de Medellín sostiene: «Prohibirlo es inútil; hay que evaluar el proceso y no solo el producto». Un decano de ingeniería de Barranquilla advierte, en cambio: «Si la máquina piensa por ellos, graduaremos profesionales que no saben resolver nada sin ayuda». Una encuesta interna de una universidad privada (dato ilustrativo) encontró que seis de cada diez estudiantes ya usan estas herramientas, pero solo uno de cada diez lo reconoce ante sus docentes.",
    lector: "El consejo académico de tu universidad, que debe aprobar una política sobre el tema.",
    etiquetas: ["tecnología", "educación", "ética"],
    ideas: {
      aFavor: [
        "Los estudiantes encontrarán estas herramientas en su vida laboral; aprender a usarlas con criterio también es formación.",
        "Pueden liberar tiempo de tareas mecánicas (formato, primeras búsquedas) para dedicarlo al análisis.",
        "Una prohibición es casi imposible de vigilar y termina castigando solo a quienes la cumplen.",
        "Bien usadas, funcionan como un tutor que explica conceptos a quien no puede pagar clases particulares."
      ],
      enContra: [
        "Delegar la redacción impide desarrollar el pensamiento propio, que es justo lo que la universidad debe formar.",
        "Las herramientas inventan datos y referencias; quien no domina el tema no detecta los errores.",
        "Abre una brecha entre quienes pagan versiones avanzadas y quienes no.",
        "Dificulta evaluar con justicia: el docente no sabe qué parte del trabajo es realmente del estudiante."
      ],
      perspectivasNuevas: [
        "El problema de fondo es un modelo de evaluación basado en productos fáciles de reproducir; podría cambiarse por sustentaciones orales o escritura en clase.",
        "Privacidad y propiedad intelectual: al usar estos servicios, los estudiantes entregan sus textos e ideas a empresas extranjeras.",
        "No todas las disciplinas son iguales: usar IA en programación no plantea lo mismo que usarla en escritura o en la formulación de un caso clínico."
      ],
      ejemploTesis:
        "Las universidades deberían permitir la inteligencia artificial en los trabajos académicos, pero solo si el estudiante declara cómo la usó y la evaluación incluye una parte presencial que demuestre que entiende lo que entrega."
    }
  },
  // ───────────────────────── 02 · Educación / tecnología
  {
    id: "ce-02",
    tema: "Celulares en el colegio",
    titulo: "Celulares dentro del aula",
    consigna: "¿Deberían los colegios prohibir el uso del celular durante toda la jornada escolar?",
    contexto:
      "Varios países europeos restringieron el celular en las escuelas y en Colombia algunos rectores han hecho lo mismo por su cuenta. En un colegio de Tunja, los estudiantes dejan el teléfono en una caja al entrar y lo recogen al salir; la coordinadora asegura que los recreos volvieron a llenarse de juegos. En otro colegio de Cali, en cambio, los docentes usan el celular para cuestionarios en línea y para buscar información en clase, porque la sala de sistemas tiene pocos equipos. Un padre de familia opina que el teléfono es la única forma de saber que su hija llegó bien, pues el trayecto es largo. Una psicóloga escolar (testimonio ficticio) relata que buena parte de los conflictos que atiende empiezan en chats de grupo durante la jornada.",
    lector: "Las familias de un colegio que va a votar un nuevo manual de convivencia.",
    etiquetas: ["educación", "tecnología", "salud mental"],
    ideas: {
      aFavor: [
        "Reduce las distracciones y mejora la atención en clase.",
        "Devuelve el recreo al juego y a la conversación cara a cara.",
        "Disminuye el ciberacoso y la difusión de fotos o videos durante la jornada.",
        "Una regla clara es más fácil de cumplir que pedir autocontrol permanente a niños y adolescentes."
      ],
      enContra: [
        "En colegios con pocos computadores, el celular es la principal herramienta para buscar información y trabajar en línea.",
        "Las familias necesitan comunicarse en emergencias o en trayectos largos.",
        "Prohibir no enseña a usar la tecnología con criterio; solo aplaza el problema.",
        "Vigilar la prohibición consume tiempo de los docentes y genera conflictos."
      ],
      perspectivasNuevas: [
        "La edad importa: lo razonable para un niño de primaria no lo es para un estudiante de grado once que pronto será adulto.",
        "La escuela podría convertir el problema en contenido: educación mediática y bienestar digital como parte del currículo.",
        "El ejemplo de los adultos: docentes y directivos también usan el celular en clase y en reuniones."
      ],
      ejemploTesis:
        "Los colegios deberían prohibir el celular en clases y recreos de primaria y secundaria básica, pero en los últimos grados es mejor reemplazar la prohibición por normas de uso pedagógico acordadas con los estudiantes."
    }
  },
  // ───────────────────────── 03 · Trabajo
  {
    id: "ce-03",
    tema: "Semana de cuatro días",
    titulo: "Trabajar cuatro días a la semana",
    consigna:
      "¿Debería Colombia avanzar hacia una semana laboral de cuatro días sin reducir el salario de los trabajadores?",
    contexto:
      "En Colombia, la jornada máxima se ha venido reduciendo de manera gradual hasta llegar a 42 horas semanales en 2026. Algunas empresas en otros países ensayaron semanas de cuatro días y reportaron menos ausencias por enfermedad y trabajadores más satisfechos. Una dueña de una panadería en Pereira duda: «Mi negocio abre seis días; si cada empleado trabaja cuatro, tengo que contratar más gente y no me alcanza». Un gerente de una empresa de software en Bogotá cuenta (testimonio ficticio) que su equipo produce lo mismo en cuatro días porque eliminó reuniones innecesarias. Un sindicalista recuerda que casi la mitad de los trabajadores del país son informales y no se beneficiarían de ningún cambio en la jornada legal.",
    lector: "Lectores de la sección de opinión de un periódico nacional.",
    etiquetas: ["trabajo", "economía", "salud mental"],
    ideas: {
      aFavor: [
        "Más descanso mejora la salud física y mental y reduce el agotamiento.",
        "Puede mantener o subir la productividad si obliga a eliminar tiempo improductivo.",
        "Da tiempo para el cuidado de hijos y familiares, tarea que recae sobre todo en las mujeres.",
        "Puede disminuir desplazamientos y, con ellos, tráfico y contaminación en las ciudades."
      ],
      enContra: [
        "Las pequeñas empresas y los servicios de atención continua tendrían que contratar más personal o cerrar días.",
        "Puede comprimir la misma carga en menos días y aumentar el estrés diario.",
        "No llega a los trabajadores informales, que son una gran parte del país.",
        "Un cambio brusco podría encarecer bienes y servicios."
      ],
      perspectivasNuevas: [
        "La pregunta de fondo es cómo se mide el trabajo: por horas presentes o por resultados.",
        "Riesgo de doble empleo: el día libre podría usarse para un segundo trabajo y no para descansar.",
        "Diferencia entre sectores: lo viable en oficinas no lo es en salud, transporte o comercio."
      ],
      ejemploTesis:
        "Colombia debería ensayar la semana de cuatro días en sectores donde el trabajo se mide por resultados, con pilotos evaluados, antes de convertirla en una obligación general que las pequeñas empresas no podrían cumplir."
    }
  },
  // ───────────────────────── 04 · Trabajo / ciudad
  {
    id: "ce-04",
    tema: "Trabajo remoto",
    titulo: "El trabajo desde casa como derecho",
    consigna:
      "¿Deberían los trabajadores de oficina tener derecho a trabajar desde casa al menos dos días por semana, aunque su empleador prefiera la presencialidad?",
    contexto:
      "Tras la pandemia, muchas empresas mantuvieron esquemas mixtos y otras exigieron el regreso completo a la oficina. Una analista contable de Soacha cuenta (testimonio ficticio) que gasta casi cuatro horas diarias en buses y que, los días en casa, rinde más y duerme mejor. Un jefe de recursos humanos de Bucaramanga sostiene que la cultura de equipo y el aprendizaje de los más nuevos se debilitan cuando nadie coincide en la oficina. Un estudio de una firma consultora (dato ilustrativo) encontró que los trabajadores remotos trabajan, en promedio, más horas que los presenciales, porque les cuesta desconectarse. Comerciantes de los centros empresariales se quejan de que sus ventas no se han recuperado.",
    lector: "Los integrantes de una comisión del Congreso que estudia una reforma laboral.",
    etiquetas: ["trabajo", "ciudad", "salud mental"],
    ideas: {
      aFavor: [
        "Ahorra horas de desplazamiento que se traducen en descanso y tiempo con la familia.",
        "Disminuye la congestión y la contaminación en horas pico.",
        "Facilita el trabajo de personas con discapacidad o con tareas de cuidado.",
        "Muchas tareas de oficina demostraron poder hacerse a distancia sin perder calidad."
      ],
      enContra: [
        "El aprendizaje informal y la mentoría ocurren sobre todo en persona.",
        "Borra los límites entre trabajo y vida privada y alarga la jornada.",
        "Obligar al empleador limita su libertad para organizar su empresa.",
        "Afecta la economía de barrios que viven de los trabajadores de oficina."
      ],
      perspectivasNuevas: [
        "Quién paga los costos del trabajo en casa: internet, energía, silla y escritorio.",
        "Puede ampliar la desigualdad: solo una minoría de empleos (los de oficina, mejor pagados) puede beneficiarse.",
        "El derecho a la desconexión como condición necesaria para que el trabajo remoto no se convierta en disponibilidad permanente."
      ],
      ejemploTesis:
        "Más que un derecho absoluto, el trabajo remoto debería ser una opción que el empleador solo pueda negar con razones del cargo, siempre que vaya acompañado del derecho a desconectarse."
    }
  },
  // ───────────────────────── 05 · Salud mental / educación
  {
    id: "ce-05",
    tema: "Días de salud mental",
    titulo: "Ausencias por salud mental en la universidad",
    consigna:
      "¿Deberían las universidades permitir que los estudiantes falten algunos días al semestre por razones de salud mental sin presentar certificado médico?",
    contexto:
      "Una universidad de Manizales anunció (caso ficticio) que cada estudiante podrá justificar hasta tres ausencias por semestre por motivos de salud mental, sin certificado, con solo avisar a bienestar universitario. La representante estudiantil celebró la medida: «Conseguir cita con psicología en la EPS puede tardar semanas, y mientras tanto uno se ahoga». Varios docentes se opusieron: temen que los días se usen para alargar puentes o evitar parciales difíciles. La directora de bienestar señaló que en el último año aumentaron las consultas por ansiedad, aunque reconoció que tres días libres no reemplazan la atención profesional. Una egresada comentó en redes que en su empresa nadie le daría un día sin incapacidad médica.",
    lector: "El comité de bienestar de tu universidad, formado por docentes, directivos y representantes estudiantiles.",
    etiquetas: ["salud mental", "educación", "ética"],
    ideas: {
      aFavor: [
        "Reconoce que la salud mental es salud y reduce el estigma de pedir una pausa.",
        "Responde a un sistema de salud lento: un certificado puede tardar semanas.",
        "Una pausa a tiempo puede evitar crisis mayores, deserción o bajo rendimiento sostenido.",
        "Trata a los estudiantes como adultos capaces de juzgar su propio estado."
      ],
      enContra: [
        "Puede usarse de forma estratégica para evitar evaluaciones.",
        "Un día libre no atiende la causa del malestar y puede dar la falsa sensación de que el problema está resuelto.",
        "Crea un trato distinto frente a otras enfermedades que sí exigen certificado.",
        "No prepara para el mundo laboral, donde estas ausencias no suelen aceptarse."
      ],
      perspectivasNuevas: [
        "La ausencia podría funcionar como puerta de entrada: avisar activa un contacto de bienestar, no solo un permiso.",
        "El diseño académico también produce malestar: acumulación de parciales en la misma semana, falta de flexibilidad en entregas.",
        "La confianza como valor institucional: una regla que presume el abuso enseña desconfianza."
      ],
      ejemploTesis:
        "Las universidades deberían aceptar ausencias por salud mental sin certificado, siempre que cada aviso active un contacto de bienestar, porque así la medida deja de ser un día libre y se convierte en una puerta de entrada a la atención."
    }
  },
  // ───────────────────────── 06 · Ciudad
  {
    id: "ce-06",
    tema: "Ciclorrutas y peatones",
    titulo: "Espacio vial para bicicletas y peatones",
    consigna:
      "¿Deberían las ciudades colombianas quitar carriles a los carros particulares para ampliar ciclorrutas y andenes?",
    contexto:
      "La alcaldía de una ciudad intermedia (caso ficticio) propuso convertir uno de los tres carriles de su avenida principal en ciclorruta y ampliar los andenes. Según el estudio de movilidad que presentó (dato ilustrativo), solo uno de cada cinco viajes en la ciudad se hace en carro particular, pero los carros ocupan la mayor parte del espacio de la vía. Un grupo de comerciantes de la avenida rechaza la medida porque teme perder clientes que llegan en carro y estacionan frente a los locales. Una asociación de ciclistas recuerda que cada año mueren ciclistas atropellados en esa vía. Un taxista opina que la congestión empeorará y que la ciudad no tiene clima ni topografía para que todos anden en bicicleta.",
    lector: "El concejo municipal, que debe aprobar o rechazar el proyecto.",
    etiquetas: ["ciudad", "ambiente", "salud"],
    ideas: {
      aFavor: [
        "Reparte el espacio de manera más justa según cómo se mueve realmente la gente.",
        "Protege la vida de ciclistas y peatones, los actores más vulnerables de la vía.",
        "Reduce emisiones y ruido, y promueve la actividad física.",
        "Andenes amplios suelen aumentar el comercio de barrio, porque quien camina se detiene."
      ],
      enContra: [
        "Puede aumentar la congestión mientras la gente cambia de hábitos.",
        "No todos pueden usar bicicleta: adultos mayores, personas con discapacidad, trayectos largos o con pendiente.",
        "Afecta a comercios que dependen de clientes en carro.",
        "Sin transporte público de calidad, quitar carriles solo castiga a quien no tiene alternativa."
      ],
      perspectivasNuevas: [
        "La «demanda inducida»: más carriles tienden a atraer más carros, así que ampliar vías no resuelve la congestión.",
        "La seguridad personal en la ciclorruta (iluminación, robos) pesa tanto como el espacio.",
        "Las decisiones de movilidad son también de equidad de género: las mujeres hacen más viajes cortos encadenados a pie y en transporte público."
      ],
      ejemploTesis:
        "La ciudad debería quitar un carril a los carros para ciclorrutas y andenes, pero acompañando la obra con mejoras del transporte público, porque sin alternativas reales la medida solo trasladaría la congestión."
    }
  },
  // ───────────────────────── 07 · Ciudad / economía
  {
    id: "ce-07",
    tema: "Cobro por congestión",
    titulo: "Pagar por entrar en carro al centro",
    consigna:
      "¿Deberían las ciudades cobrar una tarifa a los carros particulares que entren a las zonas más congestionadas en horas pico?",
    contexto:
      "Ciudades como Londres y Estocolmo cobran por circular en carro por su centro y usan el dinero para el transporte público. Una ciudad colombiana (caso ficticio) estudia una tarifa diaria para entrar al centro entre las 6 y las 9 de la mañana. El secretario de movilidad afirma que la medida reduciría los tiempos de viaje de todos, incluidos los buses. Un conductor que trabaja como vendedor responde: «Quien tiene plata seguirá entrando; los que no, nos quedamos por fuera». Una economista local señala (dato ilustrativo) que la mayoría de los hogares de estratos 1 y 2 no tienen carro, por lo que la tarifa la pagarían sobre todo hogares de mayores ingresos. Un concejal pregunta qué garantía habría de que el dinero no se pierda.",
    lector: "Ciudadanos que participan en una consulta pública de la alcaldía.",
    etiquetas: ["ciudad", "economía", "ambiente"],
    ideas: {
      aFavor: [
        "Hace que quien usa el espacio escaso pague parte del costo que impone a los demás.",
        "Reduce la congestión y la contaminación, beneficiando también a los buses.",
        "Genera recursos para mejorar el transporte público.",
        "Lo pagarían sobre todo hogares de mayores ingresos, si la mayoría no tiene carro."
      ],
      enContra: [
        "Convierte el acceso al centro en un privilegio de quien puede pagar.",
        "Afecta a trabajadores que necesitan el carro para su oficio (vendedores, técnicos).",
        "Puede trasladar la congestión a los bordes de la zona cobrada.",
        "Exige confianza en que el dinero se usará bien, algo difícil cuando hay corrupción."
      ],
      perspectivasNuevas: [
        "Comparar con el pico y placa: también restringe, pero sin recaudar y empujando a comprar un segundo carro.",
        "Diseño de excepciones: residentes, personas con discapacidad, vehículos de trabajo.",
        "La medida solo es legítima si el transporte público mejora antes, no después."
      ],
      ejemploTesis:
        "El cobro por congestión es una medida justa si el recaudo se destina, de forma verificable, a mejorar el transporte público y si se implementa después de que existan alternativas reales para quienes dejarán el carro."
    }
  },
  // ───────────────────────── 08 · Ambiente
  {
    id: "ce-08",
    tema: "Plásticos de un solo uso",
    titulo: "Bolsas y empaques desechables en la tienda de barrio",
    consigna:
      "¿Debería prohibirse por completo la venta y entrega de plásticos de un solo uso, incluso en tiendas de barrio y ventas ambulantes?",
    contexto:
      "Una ley de 2022 estableció en Colombia el desmonte gradual de varios productos plásticos de un solo uso, como pitillos, mezcladores y algunos empaques. Grandes supermercados ya cobran las bolsas, pero en las tiendas de barrio y en las ventas callejeras siguen entregándose sin costo. Una tendera de Montería explica (testimonio ficticio) que las alternativas de papel o cartón le cuestan el triple y que sus clientes no traen bolsa. Un biólogo marino de Santa Marta describe playas donde la mayor parte de la basura recogida son tapas, bolsas y vasos desechables. Un vendedor de jugos en Cúcuta pregunta cómo va a entregar su producto si no puede usar vasos plásticos.",
    lector: "Lectores de un periódico regional de la costa Caribe.",
    etiquetas: ["ambiente", "economía", "ciudad"],
    ideas: {
      aFavor: [
        "Los plásticos desechables contaminan ríos y mares durante siglos y afectan la fauna.",
        "Las excepciones debilitan la norma: la mayor parte del consumo cotidiano pasa por tiendas pequeñas.",
        "La prohibición fuerza cambios de hábito que de otra forma no llegan.",
        "Estimula mercados de alternativas reutilizables o biodegradables."
      ],
      enContra: [
        "Encarece la operación de pequeños negocios con márgenes muy bajos.",
        "Algunas alternativas también tienen alto impacto ambiental (papel, materiales mal llamados biodegradables).",
        "Sin recolección y reciclaje eficientes, el problema principal es la gestión de residuos, no solo el producto.",
        "Es difícil de vigilar en la economía informal."
      ],
      perspectivasNuevas: [
        "Responsabilidad del productor: que las empresas que fabrican empaques paguen por recogerlos.",
        "El papel de los recicladores de oficio, que viven de ciertos plásticos y quedarían afectados.",
        "Gradualidad con apoyo: subsidios o compras colectivas de alternativas para tenderos."
      ],
      ejemploTesis:
        "Prohibir de golpe los plásticos desechables en tiendas y ventas ambulantes trasladaría el costo a quienes menos tienen; es mejor un desmonte con plazos y apoyo económico, y que los fabricantes respondan por los residuos que producen."
    }
  },
  // ───────────────────────── 09 · Tecnología / salud mental
  {
    id: "ce-09",
    tema: "Redes sociales y menores",
    titulo: "Edad mínima para las redes sociales",
    consigna: "¿Debería prohibirse por ley que los menores de 16 años tengan cuentas en redes sociales?",
    contexto:
      "Australia aprobó una ley que exige a las plataformas impedir que menores de 16 años tengan cuentas, y en otros países se discuten medidas parecidas. Una madre de Villavicencio cuenta (testimonio ficticio) que su hija de 12 años pasa más de cinco horas diarias en videos cortos y ya no quiere salir. Un orientador escolar describe casos de acoso que siguen a los estudiantes hasta la casa a través de sus celulares. Un investigador en comunicación advierte que verificar la edad obligaría a todos los usuarios a entregar documentos de identidad a las plataformas. Un joven youtuber de 15 años responde que las redes le permitieron aprender a editar video y conseguir sus primeros ingresos.",
    lector: "Un grupo de padres y madres de familia en una reunión del colegio.",
    etiquetas: ["tecnología", "salud mental", "ética"],
    ideas: {
      aFavor: [
        "El diseño de las plataformas está pensado para captar atención y afecta más a cerebros en desarrollo.",
        "Reduce la exposición temprana al acoso, a contenidos dañinos y a la comparación constante.",
        "Una regla legal quita a cada familia la presión de ser «la única» que no da permiso.",
        "Obliga a las empresas, no solo a los padres, a asumir responsabilidad."
      ],
      enContra: [
        "Verificar la edad exige recoger datos sensibles de todos los usuarios.",
        "Los menores pueden evadir la norma y terminar en espacios menos vigilados.",
        "Les quita espacios de creatividad, aprendizaje y comunidad, sobre todo a jóvenes aislados.",
        "Traslada al Estado una decisión que corresponde a cada familia."
      ],
      perspectivasNuevas: [
        "Regular el diseño (desplazamiento infinito, notificaciones, recomendaciones) en vez de la edad del usuario.",
        "Diferencias entre redes: mensajería con amigos no es lo mismo que algoritmos de video sin fin.",
        "Brecha digital: en zonas rurales, el celular es a veces la única ventana a información y estudio."
      ],
      ejemploTesis:
        "Más que prohibir las cuentas a menores de 16 años, la ley debería obligar a las plataformas a ofrecer a los menores versiones sin algoritmos adictivos, porque el problema principal está en el diseño y no solo en la edad."
    }
  },
  // ───────────────────────── 10 · Educación / participación
  {
    id: "ce-10",
    tema: "Servicio social universitario",
    titulo: "Servicio social antes del grado",
    consigna:
      "¿Debería exigirse a todos los estudiantes universitarios un servicio social de un semestre en comunidades que lo necesiten antes de graduarse?",
    contexto:
      "En México, la mayoría de las carreras exigen un servicio social antes de obtener el título, y en Colombia algunas profesiones de la salud tienen el servicio social obligatorio. Un rector de una universidad de Popayán (testimonio ficticio) propone extenderlo a todas las carreras: «La universidad pública se paga con recursos de todos; devolver algo es lo justo». Una estudiante de contaduría que trabaja para pagar su matrícula responde que no puede pasar seis meses sin ingresos. Un líder comunitario de un municipio del Cauca agradece a los practicantes que han llegado, pero cuenta que a veces se van justo cuando la comunidad empieza a confiar en ellos.",
    lector: "El Ministerio de Educación, que abrió una convocatoria de opiniones.",
    etiquetas: ["educación", "participación", "ética"],
    ideas: {
      aFavor: [
        "Pone el conocimiento universitario al servicio de regiones con poca oferta profesional.",
        "Forma profesionales que conocen la realidad del país más allá de su ciudad.",
        "Es una forma de reciprocidad con una sociedad que financia la educación.",
        "Da experiencia práctica que mejora la empleabilidad."
      ],
      enContra: [
        "Retrasa el grado y el ingreso laboral, lo que pesa más a estudiantes de bajos recursos.",
        "Un servicio obligatorio y sin vocación puede dar una atención de baja calidad.",
        "Puede reemplazar empleos que deberían ser pagados en esas comunidades.",
        "Intervenciones cortas pueden dañar procesos comunitarios cuando el practicante se va."
      ],
      perspectivasNuevas: [
        "Servicio remunerado o con apoyo de manutención, para que no sea un privilegio de quien puede costearlo.",
        "Continuidad: cohortes que se relevan en el mismo territorio en lugar de visitas aisladas.",
        "La comunidad como co-diseñadora del servicio y no como receptora pasiva."
      ],
      ejemploTesis:
        "El servicio social debería ser obligatorio solo si es remunerado y continuo, porque sin apoyo económico excluye a los estudiantes más pobres y sin continuidad deja a las comunidades a medio camino."
    }
  },
  // ───────────────────────── 11 · Participación
  {
    id: "ce-11",
    tema: "Voto obligatorio",
    titulo: "¿Votar debe ser un deber?",
    consigna: "¿Debería ser obligatorio votar en las elecciones en Colombia?",
    contexto:
      "En Colombia el voto es un derecho y un deber ciudadano, pero no es obligatorio, y en muchas elecciones vota menos de la mitad de las personas habilitadas. En países como Uruguay o Australia el voto es obligatorio y quien no vota recibe una multa. Un profesor de ciencia política (testimonio ficticio) sostiene que la obligatoriedad haría que los gobernantes respondan a toda la población y no solo a sus votantes fieles. Una joven de Neiva replica que obligar a votar a quien no se informa solo aumenta los votos al azar o comprados. Una registradora municipal recuerda que en zonas rurales llegar al puesto de votación puede tomar horas.",
    lector: "Jóvenes que votarán por primera vez, lectores de una revista universitaria.",
    etiquetas: ["participación", "ética"],
    ideas: {
      aFavor: [
        "Hace que los resultados representen a toda la población y no solo a los grupos más movilizados.",
        "Reduce la influencia de la compra de votos, porque un voto comprado pesa menos en un universo mayor.",
        "Refuerza la idea de que la democracia es una responsabilidad compartida.",
        "Obliga al Estado a facilitar el acceso a las urnas."
      ],
      enContra: [
        "No votar también es una forma de expresión política.",
        "Aumenta los votos poco informados o al azar.",
        "Las sanciones pueden caer sobre quienes enfrentan barreras reales para llegar a votar.",
        "Es una medida superficial si no se atiende la desconfianza en las instituciones."
      ],
      perspectivasNuevas: [
        "Opciones intermedias: incentivos para votar, voto en blanco reforzado o facilidades de transporte.",
        "La participación no se agota en el voto: juntas de acción comunal, consultas, veedurías.",
        "La educación ciudadana como condición previa para que la obligación tenga sentido."
      ],
      ejemploTesis:
        "El voto no debería ser obligatorio en Colombia mientras el Estado no garantice que todos pueden llegar a votar; antes de sancionar a quien no vota, hay que quitar las barreras que le impiden hacerlo."
    }
  },
  // ───────────────────────── 12 · Educación
  {
    id: "ce-12",
    tema: "Calificaciones numéricas",
    titulo: "Notas numéricas en el colegio",
    consigna:
      "¿Deberían los colegios reemplazar las calificaciones numéricas por informes descriptivos del aprendizaje de cada estudiante?",
    contexto:
      "Algunos colegios, en Colombia y en otros países, eliminaron las notas numéricas en los primeros grados y las reemplazaron por informes escritos sobre lo que cada estudiante sabe hacer y lo que le falta. Un docente de Pasto (testimonio ficticio) cuenta que, sin notas, sus estudiantes preguntan más por cómo mejorar y menos por cuánto sacaron. Una madre de familia dice que no entiende los informes y que con un número sabía si su hijo iba bien o mal. Una rectora advierte que las universidades y las becas siguen pidiendo promedios, y que eliminar las notas podría perjudicar a los estudiantes al final del bachillerato.",
    lector: "El consejo directivo de un colegio, que incluye docentes, familias y estudiantes.",
    etiquetas: ["educación", "salud mental"],
    ideas: {
      aFavor: [
        "Pone el foco en aprender y no en competir por un número.",
        "Da información útil: qué sabe hacer el estudiante y qué le falta.",
        "Reduce la ansiedad y la comparación entre compañeros.",
        "Evita que una nota resuma aprendizajes muy distintos en una sola cifra."
      ],
      enContra: [
        "Las familias entienden mejor un número que un informe largo.",
        "Los sistemas de admisión y becas siguen exigiendo promedios.",
        "Escribir informes individuales multiplica el trabajo de docentes con cursos de cuarenta estudiantes.",
        "Puede ocultar dificultades si los informes son vagos o demasiado amables."
      ],
      perspectivasNuevas: [
        "Combinar: informes descriptivos en primaria y notas con retroalimentación escrita en secundaria.",
        "La evaluación formativa (durante el proceso) importa más que el formato del boletín final.",
        "Las notas también sirven de señal temprana para detectar estudiantes en riesgo de deserción."
      ],
      ejemploTesis:
        "Los colegios deberían reemplazar las notas por informes descriptivos en la primaria, donde importa más el proceso, pero conservar la nota acompañada de retroalimentación en la secundaria, cuando los estudiantes necesitan promedios para seguir estudiando."
    }
  },
  // ───────────────────────── 13 · Salud / economía
  {
    id: "ce-13",
    tema: "Impuesto a bebidas azucaradas",
    titulo: "Impuestos saludables",
    consigna:
      "¿Debería aumentarse el impuesto a las bebidas azucaradas y a los alimentos ultraprocesados para proteger la salud de la población?",
    contexto:
      "Desde finales de 2023, Colombia cobra un impuesto a las bebidas azucaradas y a algunos alimentos ultraprocesados con alto contenido de azúcar, sodio o grasas. Una nutricionista de Cartagena (testimonio ficticio) defiende que el precio es una de las herramientas más eficaces para cambiar hábitos, como ocurrió con el cigarrillo. Un tendero de Soledad dice que sus clientes siguen comprando gaseosa, solo que ahora gastan más. Un economista señala que los hogares pobres destinan una proporción mayor de sus ingresos a estos productos, por lo que el impuesto los afecta más. Una médica de familia recuerda que la diabetes y la hipertensión cuestan cada año enormes sumas al sistema de salud.",
    lector: "Lectores de un blog de salud pública dirigido al público general.",
    etiquetas: ["salud", "economía", "ética"],
    ideas: {
      aFavor: [
        "El precio cambia el consumo, como lo mostró el tabaco.",
        "Reduce enfermedades crónicas que cuestan mucho al sistema de salud.",
        "Los recursos pueden financiar agua potable, alimentación escolar o prevención.",
        "Presiona a la industria a reformular productos con menos azúcar."
      ],
      enContra: [
        "Es regresivo: pesa más en el bolsillo de los hogares pobres.",
        "Si la demanda no cambia, solo recauda sin mejorar la salud.",
        "Afecta a pequeños comerciantes y productores.",
        "Interfiere en decisiones individuales de consumo."
      ],
      perspectivasNuevas: [
        "Destinación del recaudo: el impuesto se vuelve menos regresivo si financia agua potable o comida sana en los mismos barrios.",
        "Acceso a alternativas: en algunas zonas, una gaseosa es más fácil de conseguir que agua segura.",
        "La publicidad dirigida a niños como parte del problema, no solo el precio."
      ],
      ejemploTesis:
        "Aumentar el impuesto a las bebidas azucaradas es justificable solo si el dinero recaudado se invierte en agua potable y alimentación saludable para los hogares que más lo pagan; sin esa compensación, el impuesto castiga más a los pobres que a la enfermedad."
    }
  },
  // ───────────────────────── 14 · Tecnología / ética
  {
    id: "ce-14",
    tema: "Reconocimiento facial",
    titulo: "Cámaras que reconocen rostros",
    consigna:
      "¿Debería permitirse que las autoridades usen cámaras con reconocimiento facial en espacios públicos para combatir el delito?",
    contexto:
      "Una ciudad colombiana (caso ficticio) planea instalar cámaras con reconocimiento facial en estaciones de transporte y plazas, conectadas a bases de datos de personas con orden de captura. El secretario de seguridad asegura que en otra ciudad un sistema similar permitió capturar a decenas de personas buscadas. Una abogada de derechos digitales advierte que estos sistemas cometen más errores con personas de piel oscura y que un error puede terminar en una detención injusta. Una comerciante víctima de varios robos afirma que prefiere ser vista que ser robada. Un ingeniero de sistemas pregunta quién guardará las imágenes, por cuánto tiempo y con qué controles.",
    lector: "Los asistentes a un cabildo abierto convocado por el concejo de la ciudad.",
    etiquetas: ["tecnología", "ética", "ciudad"],
    ideas: {
      aFavor: [
        "Puede ayudar a identificar personas con órdenes de captura.",
        "Aumenta la sensación de seguridad en lugares concurridos.",
        "Puede disuadir delitos en zonas con muchos robos.",
        "Ahorra recursos humanos de vigilancia."
      ],
      enContra: [
        "Los errores de identificación recaen sobre grupos ya discriminados.",
        "Convierte a toda la población en sospechosa y vigilada de forma permanente.",
        "Las bases de datos pueden filtrarse o usarse para perseguir a opositores o manifestantes.",
        "No ataca las causas del delito y su eficacia real es discutida."
      ],
      perspectivasNuevas: [
        "El efecto inhibidor: la gente podría dejar de protestar o reunirse si sabe que la identifican.",
        "Controles independientes: autorización judicial, auditorías externas y plazos de borrado.",
        "Comparar con alternativas más baratas: iluminación, espacio público ocupado, policía de cuadrante."
      ],
      ejemploTesis:
        "El reconocimiento facial no debería usarse de forma masiva en espacios públicos, porque sus errores y su capacidad de vigilancia afectan derechos de toda la población; si se usa, debe ser con autorización judicial caso a caso."
    }
  },
  // ───────────────────────── 15 · Trabajo
  {
    id: "ce-15",
    tema: "Repartidores de plataformas",
    titulo: "Quién protege a los repartidores",
    consigna:
      "¿Deberían las aplicaciones de domicilios garantizar a sus repartidores seguridad social y protección como la de cualquier trabajador?",
    contexto:
      "Miles de personas reparten comida y mercados en bicicleta o moto a través de aplicaciones en las ciudades colombianas. Un repartidor venezolano en Bogotá cuenta (testimonio ficticio) que trabaja más de diez horas diarias y que, cuando tuvo un accidente, no tenía con qué pagar los días sin trabajar. Una representante de una plataforma sostiene que los repartidores son socios independientes que eligen cuándo y cuánto trabajar, y que exigir contratos haría subir los precios y desaparecer muchos ingresos. Una estudiante que reparte los fines de semana dice que valora la flexibilidad y no quiere horarios fijos. Una investigadora (dato ilustrativo) estima que la mayoría de los repartidores no cotiza a pensión.",
    lector: "Usuarios frecuentes de aplicaciones de domicilios, lectores de una revista de consumo.",
    etiquetas: ["trabajo", "economía", "ética"],
    ideas: {
      aFavor: [
        "Asumen riesgos altos (accidentes, robos) sin protección en salud ni riesgos laborales.",
        "La plataforma controla tarifas, asignación y sanciones: hay subordinación aunque se llame de otro modo.",
        "Sin cotización a pensión, se acumula una población de adultos mayores desprotegidos.",
        "Es una competencia desleal frente a empresas que sí pagan prestaciones."
      ],
      enContra: [
        "Muchos valoran la flexibilidad y no quieren un horario fijo.",
        "Los costos podrían reducir los pedidos y, con ellos, los ingresos disponibles.",
        "Para muchos migrantes, es una de las pocas puertas de entrada al trabajo.",
        "El modelo tradicional de contrato no encaja con trabajos de pocas horas."
      ],
      perspectivasNuevas: [
        "Una tercera figura: protección proporcional a las horas trabajadas, sin perder flexibilidad.",
        "Transparencia del algoritmo: saber por qué se asignan pedidos o se bloquean cuentas.",
        "El papel del consumidor: propinas, tarifas y la disposición a pagar más por un servicio justo."
      ],
      ejemploTesis:
        "Las plataformas deberían cotizar salud, pensión y riesgos laborales en proporción a las horas que cada repartidor trabaja, porque así se protege a quien asume los riesgos sin destruir la flexibilidad que muchos valoran."
    }
  },
  // ───────────────────────── 16 · Ciudad / cultura
  {
    id: "ce-16",
    tema: "Turismo en barrios",
    titulo: "Turistas en los barrios residenciales",
    consigna:
      "¿Deberían las ciudades limitar el turismo en barrios residenciales que se han vuelto atractivos para los visitantes?",
    contexto:
      "Barrios de Medellín, Cartagena y Bogotá reciben cada año a miles de turistas atraídos por sus murales, su historia o su vida nocturna. Una vecina de un barrio del centro de Cartagena (testimonio ficticio) cuenta que la mayoría de las casas de su cuadra se convirtieron en alojamientos para turistas y que sus amigos de toda la vida se fueron porque el arriendo se triplicó. Un joven guía de un barrio popular de Medellín dice que el turismo le dio trabajo a él y a decenas de vecinos que antes no tenían oportunidades. Un hotelero se queja de la competencia de los alquileres por días. Las autoridades han recibido quejas por ruido, basuras y consumo de drogas en la calle.",
    lector: "La junta de acción comunal de un barrio con mucho turismo.",
    etiquetas: ["ciudad", "cultura", "economía"],
    ideas: {
      aFavor: [
        "Protege a los residentes del aumento de arriendos y del desplazamiento.",
        "Preserva la vida de barrio, que es justamente lo que atrae al visitante.",
        "Reduce ruido, basura y problemas de convivencia.",
        "Evita la explotación sexual y el consumo de drogas asociados a cierto turismo."
      ],
      enContra: [
        "El turismo genera empleo e ingresos para los propios vecinos.",
        "Limitar visitantes puede afectar a pequeños negocios del barrio.",
        "Es difícil de controlar sin perjudicar la libre circulación.",
        "Los propietarios tienen derecho a decidir qué hacer con su vivienda."
      ],
      perspectivasNuevas: [
        "Regular los alquileres por días en lugar de los visitantes.",
        "Que la comunidad decida y capture parte de los beneficios (guías locales, tasas destinadas al barrio).",
        "La memoria y la narrativa: quién cuenta la historia del barrio y con qué respeto."
      ],
      ejemploTesis:
        "Más que limitar la llegada de turistas, las ciudades deberían limitar las viviendas que se convierten en alojamientos por días, porque así protegen a los residentes sin cerrar una fuente de ingresos para el barrio."
    }
  },
  // ───────────────────────── 17 · Cultura / economía
  {
    id: "ce-17",
    tema: "Financiación de la cultura",
    titulo: "Dinero público para el arte",
    consigna:
      "¿Debería el Estado financiar con recursos públicos festivales, bibliotecas y proyectos artísticos aunque no sean rentables?",
    contexto:
      "Un municipio de Boyacá (caso ficticio) debe decidir si mantiene su festival de música campesina, que cuesta lo mismo que pavimentar dos kilómetros de vía rural. La secretaria de cultura sostiene que el festival es la única ocasión en que los jóvenes del municipio aprenden y tocan música tradicional. Un concejal responde que hay veredas sin agua potable y que la cultura debe sostenerse con taquilla y patrocinios. Una gestora cultural recuerda que en muchas regiones la biblioteca es el único lugar con internet gratuito. Un empresario dice que apoyaría el festival si le permiten poner su marca en todas partes.",
    lector: "Habitantes del municipio, en una consulta sobre el presupuesto del próximo año.",
    etiquetas: ["cultura", "economía", "participación"],
    ideas: {
      aFavor: [
        "La cultura construye identidad, memoria y tejido social, que no se miden en dinero.",
        "Ofrece a los jóvenes alternativas de uso del tiempo y de proyecto de vida.",
        "Sin apoyo público solo sobrevive el arte comercial.",
        "Bibliotecas y casas de cultura cumplen funciones educativas y de acceso a internet."
      ],
      enContra: [
        "Con recursos escasos, deben priorizarse necesidades básicas como agua o salud.",
        "Puede financiar eventos de poca calidad o usados con fines clientelistas.",
        "Si nadie paga por algo, quizá la comunidad no lo valora tanto.",
        "El patrocinio privado podría cubrir parte de los costos."
      ],
      perspectivasNuevas: [
        "Los beneficios indirectos: turismo, comercio local y salud mental comunitaria.",
        "Rendición de cuentas: financiar con indicadores (asistencia, formación) y convocatorias abiertas.",
        "El riesgo de que el patrocinio privado decida qué cultura existe."
      ],
      ejemploTesis:
        "El Estado debería financiar la cultura aunque no sea rentable, porque produce bienes que el mercado no paga, como identidad y convivencia; pero esa financiación debe asignarse por convocatorias abiertas y con rendición de cuentas."
    }
  },
  // ───────────────────────── 18 · Ambiente / ética
  {
    id: "ce-18",
    tema: "Zoológicos",
    titulo: "Animales en cautiverio",
    consigna: "¿Deberían cerrarse los zoológicos y convertirse en centros de rescate de fauna?",
    contexto:
      "Varias ciudades del mundo han transformado sus zoológicos en centros de rescate que solo reciben animales que no pueden volver a la naturaleza. En Colombia, las autoridades ambientales reciben cada año miles de animales silvestres decomisados al tráfico ilegal. Una bióloga de un zoológico de Cali (testimonio ficticio) defiende que los programas de reproducción han salvado especies y que muchos niños se interesan por la naturaleza al ver un animal de cerca. Un activista por los animales responde que ningún encierro reemplaza el hábitat y que existen documentales y realidad virtual para educar. Un profesor de colegio cuenta que para sus estudiantes de barrios populares la visita al zoológico es la única excursión del año.",
    lector: "Lectores de una revista de divulgación científica.",
    etiquetas: ["ambiente", "ética", "educación"],
    ideas: {
      aFavor: [
        "El cautiverio produce sufrimiento y conductas anormales en muchas especies.",
        "Los recursos podrían concentrarse en rescatar la fauna víctima del tráfico.",
        "Exhibir animales como espectáculo transmite la idea de que existen para nuestro entretenimiento.",
        "Hay otras formas de educar sobre la naturaleza."
      ],
      enContra: [
        "Algunos programas de reproducción han evitado extinciones.",
        "El contacto directo genera un interés por la conservación que la pantalla no logra.",
        "Para muchas familias es una salida educativa accesible.",
        "Los zoológicos ya reciben animales decomisados que no podrían liberarse."
      ],
      perspectivasNuevas: [
        "Distinguir especies: grandes mamíferos de mucha movilidad sufren más que otras.",
        "La conservación del hábitat como prioridad: sin bosques, de poco sirve conservar individuos.",
        "Los zoológicos como centros de investigación y de atención de la fauna urbana herida."
      ],
      ejemploTesis:
        "Los zoológicos no deberían cerrarse sino transformarse: dejar de adquirir animales para exhibir y dedicarse a rescatar fauna decomisada, investigar y educar, porque así conservan su función social sin justificar el encierro como espectáculo."
    }
  },
  // ───────────────────────── 19 · Educación
  {
    id: "ce-19",
    tema: "Inglés como requisito",
    titulo: "Inglés para graduarse",
    consigna:
      "¿Debería exigirse un nivel intermedio de inglés como requisito para obtener cualquier título universitario?",
    contexto:
      "Muchas universidades colombianas exigen certificar un nivel de inglés para graduarse, y cada año algunos estudiantes que terminaron todas sus materias aplazan el grado por no cumplirlo. Una egresada de ingeniería de Bucaramanga (testimonio ficticio) cuenta que el inglés le permitió conseguir un empleo remoto con una empresa extranjera. Un estudiante de trabajo social que viene de un colegio rural dice que nunca tuvo un profesor de inglés estable y que los cursos privados son impagables. Una docente de lenguas propone que la universidad ofrezca cursos gratuitos antes de exigir. Un decano pregunta si tiene sentido exigir el mismo nivel a un futuro piloto que a un futuro agrónomo que trabajará en una vereda.",
    lector: "El consejo académico de una universidad pública.",
    etiquetas: ["educación", "trabajo", "economía"],
    ideas: {
      aFavor: [
        "Gran parte de la producción científica y técnica se publica en inglés.",
        "Abre oportunidades laborales, de becas y de intercambio.",
        "Fija una meta clara que impulsa el aprendizaje.",
        "Prepara para un mercado de trabajo cada vez más internacional."
      ],
      enContra: [
        "Reproduce la desigualdad de origen escolar: castiga a quien no tuvo acceso.",
        "No todas las profesiones lo necesitan por igual.",
        "Un requisito sin formación gratuita es una barrera económica para graduarse.",
        "Desvaloriza otras lenguas, incluidas las lenguas indígenas y la lengua de señas."
      ],
      perspectivasNuevas: [
        "Requisito diferenciado según la carrera (lectura académica frente a conversación).",
        "Que la universidad garantice la formación gratuita antes de exigir el resultado.",
        "Reconocer otras lenguas (portugués, lenguas nativas) como opción equivalente."
      ],
      ejemploTesis:
        "Exigir inglés para graduarse solo es justo si la universidad ofrece la formación gratuita dentro del plan de estudios y adapta el nivel a lo que cada carrera realmente necesita."
    }
  },
  // ───────────────────────── 20 · Ética / salud
  {
    id: "ce-20",
    tema: "Donación presunta de órganos",
    titulo: "Todos somos donantes",
    consigna:
      "¿Es justo que la ley presuma que toda persona es donante de órganos salvo que haya expresado lo contrario en vida?",
    contexto:
      "En Colombia, una ley de 2016 estableció que toda persona se presume donante de órganos y tejidos al morir, a menos que haya manifestado en vida su voluntad de no serlo. Un cirujano de trasplantes de Medellín (testimonio ficticio) afirma que cada órgano puede salvar o mejorar varias vidas y que la lista de espera sigue siendo larga. La madre de un joven fallecido cuenta que se enteró en el hospital de que la opinión de la familia no era decisiva y que eso aumentó su dolor. Un sacerdote opina que donar debe ser un acto de generosidad libre, no una obligación por omisión. Una encuesta de una facultad de medicina (dato ilustrativo) encontró que la mitad de los encuestados no sabía que existía esta presunción.",
    lector: "Estudiantes de ciencias de la salud, en un foro de bioética.",
    etiquetas: ["ética", "salud"],
    ideas: {
      aFavor: [
        "Aumenta la disponibilidad de órganos y salva vidas.",
        "Respeta la autonomía: quien no quiere donar puede manifestarlo.",
        "La mayoría de las personas dice estar de acuerdo con donar, pero no lo formaliza.",
        "Evita cargar a la familia con una decisión en el peor momento."
      ],
      enContra: [
        "El silencio no equivale a consentimiento, sobre todo si la gente no conoce la ley.",
        "Puede generar desconfianza hacia el sistema de salud.",
        "Ignora el papel de la familia y las creencias culturales o religiosas.",
        "Las personas con menos acceso a información quedan más expuestas a la presunción."
      ],
      perspectivasNuevas: [
        "El problema de fondo es la información: una presunción es legítima solo si la población sabe que existe y cómo oponerse.",
        "La donación depende también de la infraestructura: sin equipos de trasplante en las regiones, más donantes no significan más trasplantes.",
        "Diferencias culturales: comunidades étnicas con concepciones propias del cuerpo y la muerte."
      ],
      ejemploTesis:
        "La donación presunta es justa porque salva vidas sin anular la libertad de negarse, pero solo mientras el Estado garantice que todos conocen la norma y pueden oponerse con facilidad."
    }
  },
  // ───────────────────────── 21 · Economía / salud mental
  {
    id: "ce-21",
    tema: "Publicidad de apuestas",
    titulo: "Apuestas en línea y publicidad",
    consigna:
      "¿Debería prohibirse la publicidad de casas de apuestas en línea en el deporte y en los medios de comunicación?",
    contexto:
      "Las camisetas de varios equipos de fútbol, las transmisiones deportivas y las redes de algunos influenciadores muestran cada vez más marcas de apuestas en línea, una actividad legal en Colombia. Un psicólogo que atiende adicciones en Barranquilla (testimonio ficticio) cuenta que recibe cada vez más jóvenes endeudados por apostar desde el celular. Un directivo de un club de fútbol responde que el patrocinio de las casas de apuestas paga la nómina y las divisiones inferiores. Un representante del sector afirma que la apuesta legal paga impuestos que van a la salud y que prohibir la publicidad favorecería a las páginas ilegales. España y otros países restringieron este tipo de anuncios.",
    lector: "Aficionados al fútbol, lectores de un portal deportivo.",
    etiquetas: ["economía", "salud mental", "cultura"],
    ideas: {
      aFavor: [
        "La publicidad normaliza el juego y llega a menores de edad.",
        "Asociar apuestas y deporte convierte cada partido en una tentación.",
        "La ludopatía genera deudas, conflictos familiares y problemas de salud mental.",
        "Restringir anuncios no prohíbe la actividad: solo deja de promoverla."
      ],
      enContra: [
        "Clubes y medios dependen de esos ingresos.",
        "La actividad es legal y paga impuestos; puede anunciarse como otras.",
        "Podría empujar a los apostadores hacia páginas ilegales.",
        "Los adultos son responsables de sus decisiones."
      ],
      perspectivasNuevas: [
        "Comparar con el tabaco y el alcohol: la publicidad ya está restringida para productos con riesgo para la salud.",
        "Los influenciadores como forma de publicidad difícil de identificar para los jóvenes.",
        "Destinar parte de los impuestos del juego a prevención y tratamiento de la ludopatía."
      ],
      ejemploTesis:
        "La publicidad de apuestas en línea debería prohibirse en el deporte y en contenidos que ven menores de edad, porque asocia un producto riesgoso con una pasión colectiva, aunque la actividad en sí pueda seguir siendo legal."
    }
  },
  // ───────────────────────── 22 · Educación
  {
    id: "ce-22",
    tema: "Jornada única",
    titulo: "Colegio todo el día",
    consigna: "¿Deberían todos los colegios públicos tener jornada única, es decir, de todo el día?",
    contexto:
      "Colombia lleva años intentando que los colegios públicos pasen de media jornada (mañana o tarde) a jornada única. Una rectora de un colegio de Barrancabermeja (testimonio ficticio) cuenta que, desde que tienen jornada completa, los estudiantes almuerzan en el colegio y hay tiempo para deportes y artes. Un docente de otro colegio responde que, sin comedor, sin aulas suficientes y sin más profesores, la jornada única solo significa más horas sentados. Una madre que trabaja todo el día dice que se siente más tranquila sabiendo dónde está su hijo en la tarde. Un estudiante de décimo prefiere la media jornada porque en la tarde ayuda en el negocio familiar.",
    lector: "El secretario de educación de tu departamento.",
    etiquetas: ["educación", "economía", "ciudad"],
    ideas: {
      aFavor: [
        "Más tiempo para aprender, hacer deporte, arte y recibir refuerzo académico.",
        "Garantiza almuerzo a estudiantes que podrían no tenerlo en casa.",
        "Reduce el tiempo sin supervisión, que expone a riesgos en algunos barrios.",
        "Facilita que padres y madres trabajen jornadas completas."
      ],
      enContra: [
        "Requiere infraestructura y docentes que muchos colegios no tienen.",
        "Más horas no garantizan mejor aprendizaje si se repite lo mismo.",
        "Algunos estudiantes trabajan o cuidan a familiares en la otra jornada.",
        "Duplica la demanda de aulas: puede reducir cupos donde ya faltan."
      ],
      perspectivasNuevas: [
        "La calidad de las horas adicionales importa más que su cantidad.",
        "Alianzas con bibliotecas, casas de cultura y escuelas deportivas para usar espacios ya existentes.",
        "El trabajo infantil como señal de un problema que la escuela sola no resuelve."
      ],
      ejemploTesis:
        "La jornada única debería extenderse solo donde haya comedor, aulas y docentes suficientes, porque sin esas condiciones alarga el día escolar sin mejorar lo que los estudiantes aprenden."
    }
  },
  // ───────────────────────── 23 · Salud mental / tecnología
  {
    id: "ce-23",
    tema: "Chatbots de apoyo emocional",
    titulo: "Conversar con una IA cuando estás mal",
    consigna:
      "¿Es recomendable que las personas usen chatbots de inteligencia artificial como apoyo emocional cuando no pueden acceder a un psicólogo?",
    contexto:
      "Cada vez más personas cuentan que conversan con asistentes de inteligencia artificial cuando se sienten tristes o ansiosas. Un estudiante de Ibagué (testimonio ficticio) dice que el chatbot le respondió a las tres de la mañana, cuando no tenía a quién escribirle, y que eso lo calmó. Una psicóloga clínica advierte que estos sistemas no están diseñados para detectar riesgos graves y que pueden reforzar ideas distorsionadas al darle siempre la razón al usuario. Un médico rural recuerda que en su municipio no hay ningún psicólogo y que la cita más cercana está a tres horas. Una empresa tecnológica anuncia una aplicación de «terapia con IA» por una suscripción mensual baja.",
    lector: "Estudiantes universitarios, en una campaña de bienestar.",
    etiquetas: ["salud mental", "tecnología", "ética"],
    ideas: {
      aFavor: [
        "Está disponible a cualquier hora y sin listas de espera.",
        "Puede reducir la sensación de soledad en momentos difíciles.",
        "Algunas personas se expresan con más libertad cuando no sienten juicio.",
        "Puede orientar hacia recursos profesionales o líneas de ayuda."
      ],
      enContra: [
        "No reemplaza el criterio clínico ni detecta bien situaciones de riesgo.",
        "Puede validar todo lo que dice el usuario y reforzar creencias dañinas.",
        "Expone datos muy sensibles a empresas privadas.",
        "Puede aumentar el aislamiento si sustituye los vínculos humanos."
      ],
      perspectivasNuevas: [
        "Distinguir apoyo emocional de tratamiento: una herramienta puede servir para lo primero y ser peligrosa para lo segundo.",
        "La responsabilidad de las empresas: protocolos ante crisis y advertencias claras.",
        "El chatbot como síntoma de un sistema de salud mental insuficiente, no como su solución."
      ],
      ejemploTesis:
        "Un chatbot puede servir como apoyo pasajero en un momento de soledad, pero no debería recomendarse como sustituto de la atención psicológica, porque no evalúa riesgos y tiende a darle la razón a quien está mal."
    }
  },
  // ───────────────────────── 24 · Ambiente / economía
  {
    id: "ce-24",
    tema: "Tarifas de agua",
    titulo: "Pagar más por gastar más agua",
    consigna:
      "¿Deberían cobrarse tarifas mucho más altas a los hogares que consumen más agua de la necesaria?",
    contexto:
      "Entre 2024 y 2025, Bogotá vivió cerca de un año de racionamiento de agua por la baja de los embalses, y otras ciudades han enfrentado cortes por sequías. Un ingeniero de una empresa de acueducto (testimonio ficticio) propone que el consumo por encima de lo básico pague tarifas mucho más altas, porque las campañas de ahorro tienen efectos pasajeros. Una abuela de Ibagué que vive con ocho familiares responde que su hogar gasta mucho porque son muchos, no porque desperdicien. Un dueño de un lavadero de carros teme que la medida acabe con su negocio. Un estudio (dato ilustrativo) indica que las viviendas con piscina y jardín consumen varias veces más agua que un apartamento promedio.",
    lector: "Usuarios de la empresa de acueducto, en una consulta tarifaria.",
    etiquetas: ["ambiente", "economía", "ciudad"],
    ideas: {
      aFavor: [
        "El precio es un incentivo constante, a diferencia de las campañas.",
        "Quien más consume paga el costo de un recurso escaso.",
        "Protege el agua necesaria para el consumo básico de todos.",
        "Los recursos pueden financiar infraestructura y protección de cuencas."
      ],
      enContra: [
        "Puede castigar a hogares numerosos y pobres que consumen más por tener más personas.",
        "Afecta a negocios que dependen del agua.",
        "Los grandes consumidores con dinero seguirán gastando.",
        "Las pérdidas de agua en las redes del acueducto pueden ser mayores que el desperdicio de los hogares."
      ],
      perspectivasNuevas: [
        "Medir el consumo por persona y no por vivienda, para no castigar a familias grandes.",
        "Responsabilidad compartida: industria, agricultura y fugas de la red también cuentan.",
        "Proteger páramos y cuencas como la verdadera solución de largo plazo."
      ],
      ejemploTesis:
        "Cobrar más por el consumo excesivo de agua es justo si el límite se calcula por persona y no por vivienda, porque así se castiga el desperdicio y no el tamaño de las familias."
    }
  }
];

// ═════════════════════════ RÚBRICA (redacción propia a partir de la guía oficial)
export const rubrica = {
  escala: "1 a 4 por aspecto. No es la escala oficial del ICFES (que reporta 0 a 300); sirve para autoevaluarte.",
  aspectos: [
    {
      id: "planteamiento",
      nombre: "Planteamiento",
      queMira:
        "Qué tan bien desarrollas el tema: si tu posición frente a la pregunta es clara, si la sostienes con razones elaboradas, si interpretas la situación desde un ángulo propio (idealmente con perspectivas que la consigna no menciona) y si evitas repetir o copiar el texto de apoyo.",
      niveles: [
        {
          nivel: 1,
          nombre: "Inicial",
          descriptor:
            "La posición no aparece o es ambigua; el texto da vueltas sobre el tema o reproduce casi literalmente las opiniones del contexto. Las razones, si existen, son afirmaciones sueltas sin explicación.",
          preguntas: [
            "¿Alguien que lea solo mi primer párrafo sabría qué respondo a la pregunta?",
            "¿Escribí al menos dos razones con su explicación, y no solo opiniones?",
            "¿Evité copiar frases del texto de apoyo?"
          ]
        },
        {
          nivel: 2,
          nombre: "Básico",
          descriptor:
            "Hay una posición identificable, pero las razones son generales o repetidas y se apoyan casi solo en lo que dice el contexto. No se explica por qué cada razón sostiene la tesis; aparecen redundancias.",
          preguntas: [
            "¿Cada razón es distinta de las otras, o digo lo mismo con otras palabras?",
            "¿Explico por qué cada razón apoya mi tesis, en vez de solo enunciarla?",
            "¿Uso los datos del contexto como punto de partida y no como relleno?",
            "¿Mi tesis dice algo más preciso que «estoy de acuerdo» o «depende»?"
          ]
        },
        {
          nivel: 3,
          nombre: "Sólido",
          descriptor:
            "La tesis es clara y precisa; los argumentos son pertinentes, se desarrollan con ejemplos o evidencia y se analizan. Se reconoce al menos una postura contraria. Falta, sin embargo, un ángulo propio que vaya más allá del contexto.",
          preguntas: [
            "¿Cada argumento tiene razón, evidencia o ejemplo y un análisis de por qué importa?",
            "¿Reconozco y respondo una objeción seria a mi postura?",
            "¿Mi conclusión se deriva de lo que argumenté y no de algo nuevo?",
            "¿Interpreto los elementos del contexto desde mi posición, en vez de resumirlos?"
          ]
        },
        {
          nivel: 4,
          nombre: "Destacado",
          descriptor:
            "La tesis es precisa y matizada (fija condiciones o límites). Los argumentos están bien elaborados y el texto aporta al menos una perspectiva que la consigna no da (otro actor, una consecuencia no prevista, un criterio de fondo). La objeción se refuta con razones y el conjunto convence.",
          preguntas: [
            "¿Aporto al menos una idea o un actor que no aparece en la consigna ni en el contexto?",
            "¿Mi tesis tiene un matiz (una condición, un «siempre que», un límite) que muestra que pensé el problema?",
            "¿Refuto la objeción con un argumento y no solo con «pero yo no estoy de acuerdo»?",
            "¿Un lector que pensaba lo contrario encontraría al menos una razón que lo haga dudar?"
          ]
        }
      ]
    },
    {
      id: "organizacion",
      nombre: "Organización",
      queMira:
        "Si el texto muestra que lo planeaste: una estructura adecuada para argumentar, partes bien definidas, ideas en un orden lógico y jerarquizado, párrafos cohesionados con conectores y puntuación correctos, y nada que sobre o se desvíe del tema.",
      niveles: [
        {
          nivel: 1,
          nombre: "Inicial",
          descriptor:
            "El texto es un bloque o una lista de ideas sin orden. No se distinguen introducción, desarrollo y cierre; las oraciones se encadenan sin conectores o con conectores mal usados, y aparecen ideas ajenas al tema.",
          preguntas: [
            "¿Mi texto tiene párrafos separados con una función clara cada uno?",
            "¿Se distingue un inicio, un desarrollo y un cierre?",
            "¿Todo lo que escribí tiene que ver con la pregunta?"
          ]
        },
        {
          nivel: 2,
          nombre: "Básico",
          descriptor:
            "Hay párrafos y una estructura reconocible, pero el orden de las ideas no sigue un criterio claro: un mismo argumento aparece en varios lugares, o los párrafos mezclan varias ideas. Los conectores se repiten («también», «además», «pero») y la puntuación a veces confunde.",
          preguntas: [
            "¿Cada párrafo desarrolla una sola idea principal?",
            "¿Evito volver sobre un argumento que ya había desarrollado en otro párrafo?",
            "¿Varío los conectores y uso cada uno con su función correcta?",
            "¿Mis oraciones terminan en punto cuando cambia la idea, en vez de encadenar comas?"
          ]
        },
        {
          nivel: 3,
          nombre: "Sólido",
          descriptor:
            "La estructura es clara y adecuada: introducción con tesis, párrafos de argumento con oración temática y cierre. Las ideas avanzan en orden y los conectores marcan bien las relaciones. Algún párrafo puede estar desbalanceado o alguna transición ser brusca.",
          preguntas: [
            "¿Cada párrafo empieza con una oración que anuncia su idea?",
            "¿Los conectores entre párrafos muestran cómo se relaciona cada idea con la anterior?",
            "¿La extensión de los párrafos es proporcional a la importancia de cada idea?"
          ]
        },
        {
          nivel: 4,
          nombre: "Destacado",
          descriptor:
            "Se nota un plan: las ideas están jerarquizadas (de la más importante a la complementaria, o en una progresión deliberada), cada párrafo cumple una función y prepara el siguiente, y la conclusión retoma la tesis con valor añadido. No sobra ni falta nada.",
          preguntas: [
            "¿El orden de mis argumentos responde a un criterio que podría explicar (fuerza, causa-efecto, de lo general a lo particular)?",
            "¿Podría quitar algún párrafo sin que el texto pierda? Si la respuesta es sí, ¿por qué está?",
            "¿La conclusión muestra algo más que un resumen (una implicación, una propuesta, una pregunta abierta pertinente)?",
            "¿Cupo todo en dos páginas sin que el cierre quedara apresurado?"
          ]
        }
      ]
    },
    {
      id: "expresion",
      nombre: "Forma de expresión",
      queMira:
        "Si el lenguaje es adecuado al lector y al propósito (sostener una tesis, justificar una opinión), si el vocabulario es preciso y variado, si usas recursos que refuerzan la argumentación (comparaciones, ejemplos, citas, preguntas) y si hay errores que dificultan entender el texto.",
      niveles: [
        {
          nivel: 1,
          nombre: "Inicial",
          descriptor:
            "Hay problemas de redacción que impiden entender partes del texto: oraciones incompletas, palabras usadas con un sentido que no tienen, concordancias rotas. El registro es oral o inadecuado para el lector.",
          preguntas: [
            "¿Cada oración se entiende en una sola lectura?",
            "¿Evité expresiones de chat o de conversación informal («pues», «o sea», «x», «q»)?",
            "¿Las palabras que usé significan lo que quise decir?"
          ]
        },
        {
          nivel: 2,
          nombre: "Básico",
          descriptor:
            "El texto se entiende, pero el vocabulario es pobre o repetitivo (palabras comodín como «cosa», «algo», «tema») y abundan expresiones vagas. El tono no se ajusta al lector indicado o es irregular; hay errores de ortografía o puntuación que distraen.",
          preguntas: [
            "¿Reemplacé las palabras comodín («cosa», «algo», «tema», «hacer») por términos precisos?",
            "¿Evité repetir la misma palabra en oraciones seguidas?",
            "¿Revisé tildes, mayúsculas y comas en lo que escribí?",
            "¿Mi tono es el que usaría con el lector indicado en la consigna?"
          ]
        },
        {
          nivel: 3,
          nombre: "Sólido",
          descriptor:
            "El lenguaje es formal, claro y adecuado al lector. El vocabulario es preciso y hay al menos un recurso argumentativo (ejemplo concreto, comparación, dato). Los errores son ocasionales y no afectan la comprensión.",
          preguntas: [
            "¿Usé al menos un ejemplo concreto o una comparación para hacer visible un argumento?",
            "¿Mi vocabulario es preciso para el tema (por ejemplo, «regresivo», «subordinación», «consentimiento»)?",
            "¿Me dirijo al lector de la consigna de forma respetuosa y directa?"
          ]
        },
        {
          nivel: 4,
          nombre: "Destacado",
          descriptor:
            "El texto busca un efecto en el lector: persuadir, movilizar o hacerlo reconsiderar. Usa con intención recursos como analogías, preguntas retóricas, ejemplos vívidos o citas pertinentes; el vocabulario es rico sin ser rebuscado y la redacción fluye sin errores relevantes.",
          preguntas: [
            "¿Qué quiero que el lector piense o haga al terminar? ¿Mi texto apunta a eso?",
            "¿Usé un recurso (analogía, pregunta retórica, caso concreto) que haga memorable un argumento?",
            "¿Mi vocabulario es variado sin sonar artificial o rebuscado?",
            "¿Mi texto se lee de corrido, sin tropiezos de redacción?"
          ]
        }
      ]
    }
  ],
  pertinencia: {
    descriptor:
      "Antes de calificar los tres aspectos, el texto tiene que ser pertinente: debe responder la pregunta planteada, tomar una posición (a favor, en contra o parcialmente de acuerdo) y dar razones para ella. No es pertinente un texto que habla de otro tema, que menciona el tema sin tomar partido, que no justifica su posición o que es de otro tipo (cuento, poema, carta sin argumento, un texto memorizado que no responde la consigna). Un texto no pertinente pierde todo el valor, aunque esté bien escrito.",
    preguntas: [
      "¿Mi texto responde exactamente la pregunta de la consigna, y no una pregunta parecida?",
      "¿Digo de forma explícita si estoy de acuerdo, en desacuerdo o parcialmente de acuerdo?",
      "¿Doy razones para mi posición, y no solo la anuncio?",
      "¿Escribí un texto argumentativo (no un relato, un poema ni un resumen del contexto)?",
      "¿Evité usar un texto preparado de antemano que no encaja con esta pregunta?"
    ]
  }
};

// ═════════════════════════ CONECTORES por función
export const conectores = {
  "introducir tesis": [
    "considero que",
    "sostengo que",
    "en mi opinión,",
    "a mi juicio,",
    "estoy de acuerdo con… porque",
    "estoy parcialmente de acuerdo con…, siempre que",
    "estoy en desacuerdo con… porque",
    "este texto defiende que",
    "la respuesta, a mi parecer, es"
  ],
  añadir: [
    "además,",
    "asimismo,",
    "también",
    "por otra parte,",
    "a esto se suma que",
    "de igual manera,",
    "no solo…, sino también",
    "incluso",
    "en segundo lugar,"
  ],
  contrastar: [
    "sin embargo,",
    "no obstante,",
    "en cambio,",
    "por el contrario,",
    "aun así,",
    "mientras que",
    "pese a ello,",
    "con todo,",
    "a diferencia de"
  ],
  causa: [
    "porque",
    "ya que",
    "puesto que",
    "debido a que",
    "dado que",
    "a causa de",
    "como (al inicio de la oración)",
    "gracias a"
  ],
  consecuencia: [
    "por lo tanto,",
    "por consiguiente,",
    "en consecuencia,",
    "de ahí que",
    "así que",
    "por eso,",
    "de modo que",
    "lo cual implica que",
    "esto conduce a"
  ],
  ejemplificar: [
    "por ejemplo,",
    "es el caso de",
    "así ocurre con",
    "basta pensar en",
    "un caso concreto es",
    "como muestra",
    "en particular,",
    "tal es el caso de"
  ],
  conceder: [
    "si bien",
    "aunque",
    "es cierto que…; sin embargo,",
    "aun cuando",
    "hay que reconocer que",
    "a pesar de que",
    "admito que…, pero",
    "no se puede negar que"
  ],
  reformular: [
    "es decir,",
    "en otras palabras,",
    "o sea, (en texto formal, mejor «es decir»)",
    "dicho de otro modo,",
    "esto es,",
    "mejor dicho,",
    "en términos más simples,",
    "lo que significa que"
  ],
  concluir: [
    "en conclusión,",
    "en síntesis,",
    "en definitiva,",
    "para terminar,",
    "en suma,",
    "por todo lo anterior,",
    "así pues,",
    "de lo expuesto se desprende que"
  ]
};

// ═════════════════════════ GUÍA: cómo planear y escribir en el examen
export const guia = {
  tiempoSugerido:
    "El módulo va en la primera sesión junto con otros módulos y la guía no fija un tiempo propio para el texto. Calcula unos 40 minutos y practica con ese reloj.",
  extension:
    "Máximo dos páginas. Una página y media bien aprovechada (unas 350 a 500 palabras en cinco párrafos) suele ser suficiente; más largo no es mejor.",
  pasos: [
    {
      paso: "Lee la consigna y subraya la pregunta",
      minutos: 3,
      que: "Identifica la pregunta exacta, el lector indicado y qué te piden decidir. Lee el texto de apoyo como fuente de ideas, no como texto para copiar.",
      consejo: "Reescribe la pregunta con tus palabras en una línea del borrador. Si tu texto final no responde esa línea, no es pertinente."
    },
    {
      paso: "Toma una posición",
      minutos: 3,
      que: "Decide si estás de acuerdo, en desacuerdo o parcialmente de acuerdo, y con qué condición o límite.",
      consejo: "Elige la posición que puedes defender mejor, no la que crees que el evaluador quiere. Una postura parcial es válida si dices con precisión bajo qué condiciones."
    },
    {
      paso: "Lluvia de razones y de un ángulo nuevo",
      minutos: 5,
      que: "Anota todas las razones a favor y en contra que se te ocurran. Luego busca al menos una perspectiva que el contexto no menciona: otro actor afectado, una consecuencia a largo plazo, un criterio de justicia, una comparación.",
      consejo: "Pregúntate: ¿a quién afecta esto y nadie lo nombró? ¿Qué pasaría en cinco años? ¿Qué está en juego de fondo (libertad, igualdad, salud, confianza)?"
    },
    {
      paso: "Haz el esquema",
      minutos: 4,
      que: "Escoge las dos o tres razones más fuertes y ordénalas. Elige la objeción más seria y cómo la vas a responder. Escribe la tesis completa.",
      consejo: "Un esquema de cinco líneas basta: tesis · argumento 1 · argumento 2 (con tu ángulo nuevo) · objeción + respuesta · cierre."
    },
    {
      paso: "Escribe la introducción y los argumentos",
      minutos: 15,
      que: "Introducción breve que plantea el problema con tus palabras y cierra con la tesis. Un párrafo por argumento: oración temática, explicación, ejemplo o evidencia y análisis de por qué apoya tu tesis.",
      consejo: "No pierdas tiempo en una introducción larga. Dos o tres oraciones y la tesis. El peso del texto está en el desarrollo."
    },
    {
      paso: "Escribe la objeción y la conclusión",
      minutos: 6,
      que: "Presenta con honestidad el mejor argumento contrario y respóndelo. Cierra retomando la tesis con un aporte: una implicación, una propuesta concreta o una advertencia.",
      consejo: "La conclusión no introduce argumentos nuevos ni repite la introducción palabra por palabra."
    },
    {
      paso: "Revisa",
      minutos: 4,
      que: "Relee buscando: posición explícita, conectores bien usados, oraciones demasiado largas, palabras repetidas o vagas, tildes y puntuación.",
      consejo: "Lee una vez solo para el sentido y otra solo para la forma. Corrige lo que impide entender antes que lo cosmético."
    }
  ],
  estructura: [
    {
      parte: "Introducción",
      proposito: "Ubicar al lector en el problema y presentar tu tesis.",
      contenido: [
        "Una o dos oraciones que planteen el problema con tus palabras (no copies el contexto).",
        "Por qué importa la pregunta o a quién afecta.",
        "La tesis: tu posición y, si aplica, su condición o límite."
      ],
      extension: "3 a 4 oraciones",
      plantilla: "[Situación en tus palabras]. [Por qué importa]. Considero que [posición], porque/siempre que [razón o condición central]."
    },
    {
      parte: "Argumento 1",
      proposito: "Desarrollar tu razón más fuerte.",
      contenido: [
        "Oración temática que enuncia la razón.",
        "Explicación: por qué esa razón es cierta.",
        "Evidencia: ejemplo concreto, caso, dato o comparación.",
        "Análisis: cómo esto sostiene tu tesis."
      ],
      extension: "5 a 7 oraciones",
      plantilla: "En primer lugar, [razón]. Esto ocurre porque [explicación]. Por ejemplo, [caso]. Por eso, [conexión con la tesis]."
    },
    {
      parte: "Argumento 2 (y 3, si hay tiempo)",
      proposito: "Sumar una razón distinta, idealmente desde una perspectiva que la consigna no da.",
      contenido: [
        "Razón diferente de la anterior (no la misma con otras palabras).",
        "Aquí luce el ángulo nuevo: otro actor, otra consecuencia, otro criterio.",
        "Evidencia y análisis, igual que en el primer argumento."
      ],
      extension: "5 a 7 oraciones",
      plantilla: "Además, hay un aspecto que suele pasarse por alto: [perspectiva nueva]. [Explicación]. [Ejemplo]. [Conexión con la tesis]."
    },
    {
      parte: "Contraargumento y refutación",
      proposito: "Mostrar que conoces la postura contraria y que tu tesis la resiste.",
      contenido: [
        "Presenta con justicia la objeción más fuerte.",
        "Concede lo que tiene de razonable.",
        "Respóndela con un argumento (no solo con tu opinión)."
      ],
      extension: "4 a 6 oraciones",
      plantilla: "Es cierto que [objeción]. Sin embargo, [por qué no invalida tu tesis o cómo tu condición la resuelve]."
    },
    {
      parte: "Conclusión",
      proposito: "Cerrar retomando la tesis con un aporte.",
      contenido: [
        "Retoma la tesis con otras palabras.",
        "Agrega una implicación, una propuesta o una advertencia final.",
        "Puedes dirigirte al lector indicado en la consigna."
      ],
      extension: "2 a 4 oraciones",
      plantilla: "En definitiva, [tesis reformulada]. [Propuesta o implicación dirigida al lector]."
    }
  ],
  errores: [
    {
      error: "No tomar posición",
      ejemplo: "«Este es un tema muy complejo que tiene aspectos positivos y negativos, y cada persona debe decidir.»",
      arreglo: "Di de forma explícita qué piensas. Si tu posición es intermedia, precisa la condición: «Estoy parcialmente de acuerdo: debería permitirse solo si…»."
    },
    {
      error: "Copiar o parafrasear el texto de apoyo",
      ejemplo: "«Como dice la profesora de Medellín, prohibirlo es inútil y hay que evaluar el proceso.»",
      arreglo: "Usa el contexto como punto de partida y aporta algo propio: interprétalo, critícalo o súmale un ángulo que no esté allí."
    },
    {
      error: "Responder otra pregunta",
      ejemplo: "Ante «¿Debería prohibirse la publicidad de apuestas?», escribir sobre si las apuestas deberían ser ilegales.",
      arreglo: "Reescribe la pregunta exacta en tu borrador y compara al final: ¿mi tesis responde eso?"
    },
    {
      error: "Razones sin explicación",
      ejemplo: "«Estoy en contra porque es malo para la salud. También es injusto. Además, no sirve.»",
      arreglo: "Desarrolla menos razones, pero cada una con explicación, ejemplo y análisis."
    },
    {
      error: "Generalizaciones sin respaldo",
      ejemplo: "«Todos los jóvenes de hoy son adictos al celular.»",
      arreglo: "Matiza y concreta: «Muchos adolescentes pasan varias horas diarias frente al celular, como se ve en…»."
    },
    {
      error: "Repetir la misma idea con otras palabras",
      ejemplo: "Párrafo 2: «el inglés abre puertas»; párrafo 3: «el inglés da oportunidades».",
      arreglo: "Antes de escribir, verifica en el esquema que cada argumento sea distinto. Si dos se parecen, fusiónalos."
    },
    {
      error: "Ignorar la postura contraria o caricaturizarla",
      ejemplo: "«Los que se oponen simplemente no entienden el problema.»",
      arreglo: "Presenta la objeción en su mejor versión y respóndela con un argumento."
    },
    {
      error: "Oraciones interminables encadenadas con comas",
      ejemplo: "«La ciudad debe cambiar, la gente se mueve en bus, los carros ocupan mucho, entonces hay que hacer ciclorrutas, eso ayuda.»",
      arreglo: "Una idea por oración. Usa punto y seguido y conectores que muestren la relación (porque, por eso, sin embargo)."
    },
    {
      error: "Lenguaje oral, vago o inadecuado para el lector",
      ejemplo: "«O sea, la cosa es que hoy en día eso de las apps está muy complicado y pues uno no sabe.»",
      arreglo: "Usa términos precisos y registro formal: «Las condiciones de los repartidores de aplicaciones plantean un problema de protección social.»"
    },
    {
      error: "Conclusión que solo repite o que abre un tema nuevo",
      ejemplo: "«En conclusión, como dije, el voto debe ser obligatorio. Además, también hay que hablar de la corrupción.»",
      arreglo: "Retoma la tesis con otras palabras y cierra con una implicación o propuesta relacionada con lo que argumentaste."
    }
  ]
};

// ═════════════════════════ ENSAYOS DE EJEMPLO (originales)
export const ejemplos = [
  // ── Nivel alto
  {
    consignaId: "ce-05",
    nivel: "alto",
    titulo: "Un aviso que abra una puerta",
    texto: [
      "Cuando una estudiante dice que no está bien para ir a clase, la universidad tiene dos opciones: pedirle una prueba o creerle. La exigencia del certificado parece una garantía de seriedad, pero en un país donde una cita de psicología puede tardar semanas, funciona más como una barrera. Por eso considero que las universidades sí deberían permitir algunas ausencias por salud mental sin certificado, siempre que cada aviso active un contacto con bienestar universitario. Así, la medida deja de ser un simple día libre y se convierte en una puerta de entrada a la atención.",
      "En primer lugar, exigir un certificado desconoce cómo funciona el malestar psicológico. Una crisis de ansiedad o un episodio de agotamiento no avisan con anticipación ni esperan a que la EPS asigne una cita. Si el estudiante tiene que elegir entre presentarse a un parcial en ese estado o reprobar por falta de soporte, lo más probable es que asista, rinda mal y acumule más angustia. Un permiso breve, en cambio, le permite detenerse a tiempo, de la misma manera que descansar con fiebre evita que una gripa se complique.",
      "Además, hay un aspecto que la discusión suele pasar por alto: la información. Hoy, bienestar universitario se entera de que un estudiante está mal cuando ya canceló materias o dejó de asistir. Si cada ausencia por salud mental quedara registrada y generara una llamada o un correo de un profesional, la universidad podría detectar patrones —un grupo con muchos avisos en semana de parciales, un estudiante que pide tres días seguidos— y actuar antes de que aparezca la deserción. El aviso, entonces, no solo protege al estudiante: también le da a la institución datos que hoy no tiene.",
      "Es cierto que algunos estudiantes podrían usar estos días para evitar un examen difícil o alargar un puente. Sin embargo, ese riesgo es menor de lo que parece. Por un lado, los días serían pocos y el examen se reprogramaría, no se eliminaría. Por otro, el contacto obligatorio con bienestar desanima el uso estratégico, porque nadie quiere atender una llamada de seguimiento para justificar un paseo. Diseñar una norma pensando en el abuso de unos pocos castigaría a la mayoría que la necesita de verdad.",
      "En definitiva, permitir ausencias por salud mental sin certificado no es una concesión blanda, sino una manera de tratar la salud mental como salud. Pido a este comité que apruebe la medida, pero que no la deje sola: un permiso sin acompañamiento sería un descanso; un permiso que activa la atención puede ser el comienzo de una recuperación."
    ].join("\n\n"),
    comentarios: [
      { parrafo: 1, aspecto: "planteamiento", comentario: "Plantea el dilema con palabras propias (creer o pedir prueba) y cierra con una tesis matizada: sí, pero con una condición clara. Responde exactamente la pregunta." },
      { parrafo: 1, aspecto: "expresion", comentario: "La metáfora final («puerta de entrada») resume la tesis y se retoma en la conclusión, lo que da unidad al texto." },
      { parrafo: 2, aspecto: "planteamiento", comentario: "Argumento completo: razón, explicación, consecuencia y una comparación (la fiebre) que hace visible la idea." },
      { parrafo: 3, aspecto: "planteamiento", comentario: "Aquí está la perspectiva nueva: el aviso como fuente de información para prevenir la deserción. No aparece en el contexto y fortalece la condición de la tesis." },
      { parrafo: 3, aspecto: "organizacion", comentario: "El conector «Además, hay un aspecto que la discusión suele pasar por alto» anuncia que viene un ángulo distinto y no una repetición." },
      { parrafo: 4, aspecto: "planteamiento", comentario: "Concede con honestidad la objeción de los docentes y la refuta con dos razones concretas, sin descalificar a quien la plantea." },
      { parrafo: 5, aspecto: "expresion", comentario: "Se dirige al lector indicado (el comité) y cierra con un contraste memorable (descanso frente a recuperación) sin agregar argumentos nuevos." }
    ],
    valoracion: { planteamiento: 4, organizacion: 4, expresion: 4 }
  },
  // ── Nivel medio
  {
    consignaId: "ce-02",
    nivel: "medio",
    titulo: "Celulares en el colegio",
    texto: [
      "Hoy en día los celulares están en todas partes y los colegios no son la excepción. Muchos rectores han decidido prohibirlos y otros los usan en clase. En mi opinión, los colegios sí deberían prohibir el celular durante la jornada escolar porque causa muchos problemas.",
      "El primer problema es la distracción. Cuando los estudiantes tienen el celular en clase no prestan atención al profesor porque están pendientes de las notificaciones, de los juegos y de las redes sociales. Esto hace que aprendan menos y que les vaya mal en las evaluaciones. Yo he visto en mi colegio cómo los compañeros se la pasan con el celular debajo del pupitre y después no saben qué explicó el profesor.",
      "Otro problema es que los estudiantes ya no juegan en el recreo. Como dice la coordinadora del colegio de Tunja, desde que guardan los celulares en una caja los recreos volvieron a llenarse de juegos. Esto es importante porque el juego ayuda a socializar. También es importante porque los niños necesitan moverse.",
      "Además, el celular causa problemas de convivencia. Muchos conflictos empiezan en los chats de grupo y después siguen en el colegio. Si no hubiera celulares durante la jornada habría menos peleas y menos acoso. También se evitaría que tomen fotos o videos de otros sin permiso y los suban a redes. Por ejemplo, en mi curso una compañera grabó a un estudiante cuando se cayó en el patio y el video circuló por todo el colegio durante semanas. Si el celular hubiera estado guardado, ese video nunca habría existido.",
      "Algunas personas dicen que el celular sirve para estudiar porque en algunos colegios no hay suficientes computadores. Pero yo creo que eso no justifica tenerlo todo el día, porque la mayoría de las veces no lo usan para estudiar sino para otras cosas. Los padres también dicen que lo necesitan para comunicarse, pero pueden llamar a la secretaría del colegio.",
      "En conclusión, los celulares deberían prohibirse en los colegios porque distraen, quitan el juego en el recreo y causan problemas de convivencia. Así los estudiantes aprenderían más y estarían mejor. Por eso todos los colegios del país deberían copiar la idea de la caja que usan en Tunja."
    ].join("\n\n"),
    comentarios: [
      { parrafo: 1, aspecto: "planteamiento", comentario: "La posición es clara, pero la razón de la tesis («causa muchos problemas») es vaga. Una tesis más precisa diría cuáles problemas o en qué edades." },
      { parrafo: 1, aspecto: "expresion", comentario: "«Hoy en día… están en todas partes» es una apertura gastada que no aporta. Mejor entrar directo al dilema." },
      { parrafo: 2, aspecto: "planteamiento", comentario: "Buen uso de una experiencia propia como evidencia, aunque falta analizar por qué la prohibición total, y no otra medida, resolvería la distracción." },
      { parrafo: 3, aspecto: "planteamiento", comentario: "Se apoya casi solo en una cita del contexto. La guía premia elaborar desde ángulos que la consigna no da; aquí se repite lo que ya estaba." },
      { parrafo: 3, aspecto: "expresion", comentario: "«Esto es importante porque… También es importante porque…» repite la estructura. Variar el vocabulario y unir las ideas con un conector de causa." },
      { parrafo: 5, aspecto: "planteamiento", comentario: "Reconoce dos objeciones (bien), pero las responde de forma débil: «yo creo que» no es un argumento, y la idea de llamar a secretaría no se desarrolla." },
      { parrafo: 5, aspecto: "organizacion", comentario: "El párrafo mezcla dos objeciones distintas; cada una merecía su propia respuesta o elegir solo la más fuerte." },
      { parrafo: 6, aspecto: "organizacion", comentario: "La conclusión solo enumera los argumentos. Le falta una implicación o propuesta, por ejemplo, para qué grados aplicar la norma." }
    ],
    valoracion: { planteamiento: 2, organizacion: 3, expresion: 2 }
  },
  // ── Nivel bajo
  {
    consignaId: "ce-06",
    nivel: "bajo",
    titulo: "Las ciclorrutas",
    texto: [
      "Hoy en día el tema de la movilidad en las ciudades es algo muy importante y que afecta a todos, desde siempre ha sido un problema y cada vez es peor, hay mucho trancón y la gente se demora mucho en llegar a donde va. Por eso es un tema que se debe analizar desde muchos puntos de vista porque todos tienen su parte de razón.",
      "La alcaldía propuso quitar un carril a la avenida principal para hacer una ciclorruta y ampliar los andenes. Según el estudio de movilidad solo uno de cada cinco viajes se hace en carro particular pero los carros ocupan la mayor parte de la vía. Los comerciantes rechazan la medida porque temen perder clientes que llegan en carro. La asociación de ciclistas dice que cada año mueren ciclistas atropellados. Un taxista opina que la congestión va a empeorar y que no todos pueden andar en bicicleta.",
      "La bicicleta es buena para la salud porque uno hace ejercicio y eso es bueno para el corazón y para bajar de peso, también es buena para el medio ambiente porque no contamina como los carros que echan humo y eso daña el aire, el aire contaminado produce enfermedades respiratorias y eso es grave sobre todo en los niños y los abuelitos. Yo tengo una bicicleta y me gusta montar los domingos en la ciclovía con mi familia, es muy chévere y se ve mucha gente haciendo deporte.",
      "Pero también hay que pensar en los carros porque la gente que tiene carro también tiene derechos y paga impuestos, y los comerciantes también tienen que vender, entonces no es justo que les quiten el carril, y los taxistas también trabajan y necesitan la vía. O sea, es una cosa complicada porque todos necesitan la vía y no hay espacio para todos.",
      "Además la ciudad tiene muchos otros problemas como la inseguridad, el desempleo y los huecos en las calles que también deberían arreglar antes de hacer ciclorrutas. Los políticos solo hacen obras para salir en la foto y después las dejan abandonadas, eso pasa en todas partes.",
      "En conclusión, las ciclorrutas son buenas pero también tienen cosas malas, entonces hay que pensar bien antes de hacerlas y escuchar a todos, porque todos tienen derecho a opinar y a movilizarse por la ciudad de la forma que quieran, etc. Ojalá que se tome una buena decisión para todos."
    ].join("\n\n"),
    comentarios: [
      { parrafo: 1, aspecto: "planteamiento", comentario: "No hay tesis: decir que «todos tienen su parte de razón» evita responder la pregunta. Este es el principal riesgo de que el texto se considere no pertinente." },
      { parrafo: 1, aspecto: "expresion", comentario: "Acumula expresiones vacías («hoy en día», «algo muy importante», «desde siempre») y una oración larga unida con comas." },
      { parrafo: 2, aspecto: "planteamiento", comentario: "El párrafo completo es una paráfrasis del contexto. Copiar la información de apoyo sin elaborarla baja la calificación del planteamiento." },
      { parrafo: 3, aspecto: "organizacion", comentario: "Una sola oración de cinco líneas encadenada con comas; las ideas (salud, ambiente, experiencia personal) no se jerarquizan ni se conectan con la pregunta." },
      { parrafo: 3, aspecto: "planteamiento", comentario: "Las ventajas de la bicicleta son ciertas, pero no responden si se debe quitar un carril a los carros. Falta el puente entre la razón y la decisión." },
      { parrafo: 4, aspecto: "expresion", comentario: "Registro oral («o sea», «cosa complicada», «chévere» en el párrafo anterior) inadecuado para el concejo municipal, que es el lector indicado." },
      { parrafo: 5, aspecto: "organizacion", comentario: "Introduce temas ajenos a la pregunta (desempleo, huecos, políticos) y una generalización sin respaldo. Es información irrelevante que resta." },
      { parrafo: 6, aspecto: "organizacion", comentario: "La conclusión no concluye: repite la indecisión, cierra con «etc.» y con un deseo en vez de una posición." }
    ],
    valoracion: { planteamiento: 1, organizacion: 1, expresion: 2 },
    comoMejorarlo:
      "Empieza con una posición: «Estoy de acuerdo con quitar un carril a los carros, siempre que se mejore el transporte público». Luego usa un párrafo para la seguridad de los ciclistas, otro para el reparto justo del espacio (con el dato del contexto interpretado, no copiado) y responde la preocupación de los comerciantes con un argumento."
  }
];

// ═════════════════════════ PALABRAS Y EXPRESIONES VACÍAS
export const palabrasVacias = [
  "cosa",
  "cosas",
  "algo así",
  "algo",
  "tema (como comodín: «el tema de…»)",
  "hoy en día",
  "en la actualidad (como apertura vacía)",
  "desde siempre",
  "desde tiempos inmemoriales",
  "a lo largo de la historia",
  "etc.",
  "y demás",
  "y todo eso",
  "o sea",
  "pues (al inicio de oración)",
  "obviamente",
  "es obvio que",
  "como todos sabemos",
  "todo el mundo sabe que",
  "es muy importante",
  "juega un papel importante",
  "a nivel de",
  "en base a",
  "de alguna manera",
  "de cierta forma",
  "bastante (sin precisar)",
  "muy muy",
  "súper",
  "chévere",
  "básicamente",
  "literalmente",
  "realmente",
  "simplemente",
  "en cuanto a lo que es",
  "lo que viene siendo",
  "hacer (como verbo comodín: «hacer una decisión»)",
  "tener (como verbo comodín: «tener un efecto en»)",
  "aspecto (sin decir cuál)",
  "situación (sin decir cuál)",
  "cada quien tiene su opinión",
  "todos tienen su parte de razón",
  "es un tema complejo",
  "en mi humilde opinión",
  "por así decirlo"
];
