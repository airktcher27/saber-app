// Banco ORIGINAL · Saber Pro · Inglés (módulo "en") · Partes 1 a 4
// Contenido escrito para esta app: avisos, conversaciones, textos y preguntas son propios.
// No copia ni parafrasea cuadernillos del ICFES, exámenes de Cambridge ni bancos comerciales.

const INSTR_P1 = "Read the descriptions of some words. Which word matches each description? There are more words than you need.";
const INSTR_P4 = "Read the text below and choose the correct word for each space.";

// ---------------------------------------------------------------------------
// Textos compartidos
// ---------------------------------------------------------------------------
export const textos = [
  { id: "en-a-t01", modulo: "en", tipo: null, genero: "Part 1 · Words and descriptions", titulo: "Group 1 · At home", cuerpo: INSTR_P1 },
  { id: "en-a-t02", modulo: "en", tipo: null, genero: "Part 1 · Words and descriptions", titulo: "Group 2 · Travel", cuerpo: INSTR_P1 },
  { id: "en-a-t03", modulo: "en", tipo: null, genero: "Part 1 · Words and descriptions", titulo: "Group 3 · Health", cuerpo: INSTR_P1 },
  { id: "en-a-t04", modulo: "en", tipo: null, genero: "Part 1 · Words and descriptions", titulo: "Group 4 · Work", cuerpo: INSTR_P1 },
  {
    id: "en-a-t05", modulo: "en", tipo: null, genero: "Part 4 · Read and complete",
    titulo: "Chocolate: from drink to bar",
    cuerpo: INSTR_P4 + "\n\n" +
      "Chocolate comes (1) ____ the seeds of the cacao tree, which grows in hot, wet places. More than three thousand years ago, people in Mexico and Central America (2) ____ cacao seeds to make a drink. This drink was very different from the hot chocolate we know today. It was bitter, cold and often spicy, (3) ____ it did not have any sugar. The Aztecs thought cacao was so valuable that they used the seeds (4) ____ money.\n\n" +
      "In the sixteenth century, Spanish travellers took cacao to Europe. There, people started to mix it with sugar and milk, and the drink quickly became popular (5) ____ rich families. For a long time, chocolate was something you drank, not something you ate. Then, in 1847, a British company made (6) ____ first solid chocolate bar.\n\n" +
      "Today, chocolate is one of the (7) ____ popular sweets in the world. Most of the cacao we use now grows in West Africa, but Colombia and Ecuador produce some of the finest beans. If you visit a cacao farm, you can see how the seeds are dried in the sun (8) ____ they are sent to factories.",
  },
  {
    id: "en-a-t06", modulo: "en", tipo: null, genero: "Part 4 · Read and complete",
    titulo: "Small workers, big job",
    cuerpo: INSTR_P4 + "\n\n" +
      "If you (1) ____ a bee in a garden, you probably think only about its sting. But bees are some of the most important animals on the planet. While they fly from flower to flower looking (2) ____ food, they carry pollen, a fine yellow powder that plants need to produce fruit and seeds. This process is called pollination.\n\n" +
      "Scientists say that a large part of the food we eat (3) ____ on pollinators such as bees. Apples, strawberries, coffee and avocados are just a (4) ____ examples.\n\n" +
      "Honeybees live in large groups called colonies. A single colony can have (5) ____ than fifty thousand bees, and each bee has a job. Some bees clean, some protect the entrance and others collect food. When a bee finds good flowers, it goes back to the hive and does a special \"dance\" (6) ____ shows the other bees where to go.\n\n" +
      "Unfortunately, the number of bees has fallen in many countries. Pesticides, disease and the loss of wild flowers are some of the reasons. You can help (7) ____ planting flowers on your balcony and avoiding chemicals. Even a small garden can make a big (8) ____.",
  },
  {
    id: "en-a-t07", modulo: "en", tipo: null, genero: "Part 4 · Read and complete",
    titulo: "Why sleep matters",
    cuerpo: INSTR_P4 + "\n\n" +
      "Most of us know how we feel (1) ____ a bad night's sleep: we are tired and we can't concentrate. However, sleep does much more than help us feel rested. While we sleep, our brain is very busy.\n\n" +
      "Researchers have discovered that during sleep the brain organises the information it (2) ____ during the day. Important memories become stronger, (3) ____ less useful details are often forgotten. This is why students who sleep well after studying usually remember more than students who stay up all night.\n\n" +
      "Sleep is also important for our health. People who regularly don't get enough sleep are more (4) ____ to suffer from illnesses such as diabetes and heart disease. Doctors recommend that adults sleep between seven (5) ____ nine hours a night.\n\n" +
      "So what can you do to sleep better? Experts suggest going to bed at the same time every night, (6) ____ at weekends. They also recommend avoiding coffee in the afternoon and putting your phone away an hour before bed, because the light from screens can make it (7) ____ to fall asleep. If you follow these tips, you will probably notice the difference (8) ____ a few weeks.",
  },
  {
    id: "en-a-t08", modulo: "en", tipo: null, genero: "Part 4 · Read and complete",
    titulo: "Sundays on two wheels",
    cuerpo: INSTR_P4 + "\n\n" +
      "Every Sunday and public holiday, something unusual happens in Bogotá. From early in the morning (1) ____ early afternoon, more than a hundred kilometres of the city's main roads are closed to cars, and thousands of people come out to walk, skate and cycle. This event, known as the Ciclovía, (2) ____ since the 1970s, and it is now a much-loved tradition.\n\n" +
      "The idea was simple: (3) ____ giving the streets to cars all week, why not give them back to people for one day? At first, not everybody liked the plan. Some shop owners and many drivers complained. (4) ____, the Ciclovía soon proved popular, and today it attracts huge crowds every week.\n\n" +
      "Besides exercise, it offers free aerobics classes in parks and gives families a safe place to spend time together. Many people say it has also helped to reduce stress and (5) ____ people from different neighbourhoods closer.\n\n" +
      "Its success has inspired other cities. Places as different as Mexico City, Los Angeles and Jakarta have (6) ____ similar programmes. If the idea (7) ____ in Bogotá, it might not have spread so far. Not bad for a project that started (8) ____ a much shorter route!",
  },
];

// ---------------------------------------------------------------------------
// Ayudas para armar las preguntas
// ---------------------------------------------------------------------------
const preguntas = [];

function mk({ afirmacion, tema, dificultad, caso = "", textoId, enunciado, opciones, correcta, explicacion, porQueNo }) {
  const p = {
    id: "", modulo: "en", afirmacion, evidencia: null, categoria: null, contexto: null, tema,
    caso, enunciado, opciones, correcta, explicacion, porQueNo, normas: [], dificultad,
  };
  if (textoId) p.textoId = textoId;
  preguntas.push(p);
}

// Parte 1: el grupo comparte las 8 palabras; cada palabra tiene su glosa para explicar por qué no encaja.
function grupoParte1(textoId, tema, palabras, glosas, items) {
  for (const it of items) {
    const correcta = palabras.indexOf(it.palabra);
    if (correcta < 0) throw new Error("Palabra no encontrada: " + it.palabra);
    mk({
      afirmacion: 1, tema, dificultad: it.dificultad, textoId, enunciado: it.descripcion,
      opciones: [...palabras], correcta, explicacion: it.explicacion,
      porQueNo: palabras.map((w, i) => (i === correcta ? null : `«${w}» ${glosas[w]}, así que no corresponde a esta descripción.`)),
    });
  }
}

// ---------------------------------------------------------------------------
// PARTE 1 · Words and descriptions
// ---------------------------------------------------------------------------
grupoParte1("en-a-t01", "Vocabulary: home",
  ["oven", "fridge", "drawer", "pillow", "sink", "kettle", "curtain", "ladder"],
  {
    oven: "es el horno: sirve para hornear o asar comida con calor",
    fridge: "es la nevera: mantiene fríos los alimentos y las bebidas",
    drawer: "es un cajón: la caja que se abre y se cierra dentro de un mueble para guardar cosas",
    pillow: "es la almohada: donde apoyas la cabeza para dormir",
    sink: "es el lavaplatos o el lavamanos: donde lavas platos o manos con agua de la llave",
    kettle: "es el hervidor (la tetera eléctrica): sirve para calentar agua",
    curtain: "es la cortina: la tela que cubre una ventana",
    ladder: "es una escalera de mano: la subes para alcanzar cosas altas",
  },
  [
    { palabra: "fridge", dificultad: 1, descripcion: "You use this to keep food and drinks cold.",
      explicacion: "La clave es «keep ... cold» (mantener frío). En la cocina, lo que mantiene fríos los alimentos es la nevera: «fridge», forma corta de «refrigerator». No la confundas con «freezer», que es el congelador." },
    { palabra: "pillow", dificultad: 1, descripcion: "You put your head on this when you sleep.",
      explicacion: "«Put your head on» y «when you sleep» te llevan a la almohada: «pillow». Aprende la familia del tema de la habitación: «blanket» (cobija), «sheet» (sábana), «mattress» (colchón)." },
    { palabra: "kettle", dificultad: 2, descripcion: "You can boil water in this to make tea or coffee.",
      explicacion: "La pista es «boil water» (hervir agua). El aparato que solo sirve para calentar agua es el «kettle». El «oven» también calienta, pero allí horneas comida; no hierves agua para un tinto o un té." },
    { palabra: "curtain", dificultad: 2, descripcion: "This covers a window so that people outside cannot see in.",
      explicacion: "Fíjate en «covers a window»: lo que cubre la ventana es la cortina, «curtain». Observa también «so that» + sujeto + verbo, que expresa propósito: «para que la gente de afuera no pueda ver hacia adentro»." },
    { palabra: "ladder", dificultad: 2, descripcion: "You climb this to reach things that are high up, like a light bulb.",
      explicacion: "«Climb» (subir, trepar) y «reach things that are high up» (alcanzar cosas altas) describen una escalera de mano: «ladder». Ojo: «stairs» son las escaleras fijas de una casa; «ladder» es la que se mueve y se apoya en la pared." },
  ]);

grupoParte1("en-a-t02", "Vocabulary: travel",
  ["luggage", "passport", "platform", "souvenir", "timetable", "map", "customs", "guidebook"],
  {
    luggage: "es el equipaje: las maletas y bolsos que llevas en un viaje (es incontable: no se dice «luggages»)",
    passport: "es el pasaporte: el documento de identidad para viajar a otro país",
    platform: "es el andén: la parte de la estación donde esperas el tren",
    souvenir: "es un recuerdo de viaje: un objeto que compras para acordarte de un lugar",
    timetable: "es el horario: la tabla con las horas de salida y llegada de buses o trenes",
    map: "es un mapa: un dibujo que muestra calles, ciudades o países",
    customs: "es la aduana: donde los funcionarios revisan lo que entras al país",
    guidebook: "es una guía turística: un libro con información sobre qué visitar en un lugar",
  },
  [
    { palabra: "passport", dificultad: 1, descripcion: "You need this document to travel to another country.",
      explicacion: "«Document» y «travel to another country» apuntan al pasaporte: «passport». El «luggage» también lo llevas al viajar, pero es el equipaje, no un documento que te identifique." },
    { palabra: "souvenir", dificultad: 2, descripcion: "You buy this to remember a place you visited, or to give it to someone as a present.",
      explicacion: "«Remember a place» y «present» (regalo) son las pistas: un «souvenir» es un recuerdo de viaje, un objeto. Cuidado: el recuerdo en la mente se dice «memory»; «souvenir» es solo la cosa que compras." },
    { palabra: "timetable", dificultad: 2, descripcion: "This shows the times when buses or trains leave and arrive.",
      explicacion: "Busca la palabra relacionada con «times» (horas): «timetable» es el horario. El «map» muestra lugares, no horas, y la «guidebook» da información turística, no salidas ni llegadas." },
    { palabra: "platform", dificultad: 2, descripcion: "At a station, this is where you stand and wait for your train.",
      explicacion: "El lugar de la estación donde esperas el tren es el andén: «platform». Recuerda que «station» es todo el edificio; «platform» es solo la zona junto a la vía (por ejemplo, «platform 4»)." },
    { palabra: "customs", dificultad: 3, descripcion: "At the airport, officers here check the things you bring into the country.",
      explicacion: "«Customs», con -s, es la aduana: allí revisan lo que traes al país. Es difícil porque «custom» en singular significa «costumbre». Tampoco la confundas con «passport control», donde revisan documentos y no lo que llevas en la maleta." },
  ]);

grupoParte1("en-a-t03", "Vocabulary: health",
  ["bandage", "thermometer", "prescription", "nurse", "ambulance", "pharmacy", "wheelchair", "appointment"],
  {
    bandage: "es una venda: la tela que pones alrededor de una herida",
    thermometer: "es el termómetro: mide la temperatura del cuerpo",
    prescription: "es la fórmula médica (receta): el papel en el que el médico indica qué medicamento tomar",
    nurse: "es un enfermero o una enfermera: la persona que cuida a los pacientes",
    ambulance: "es la ambulancia: el vehículo que lleva enfermos o heridos al hospital",
    pharmacy: "es la farmacia o droguería: el lugar donde compras medicamentos",
    wheelchair: "es la silla de ruedas: la usan personas que no pueden caminar",
    appointment: "es una cita: la hora acordada para ver al médico",
  },
  [
    { palabra: "ambulance", dificultad: 1, descripcion: "This vehicle takes sick or injured people to hospital very quickly.",
      explicacion: "«Vehicle» (vehículo) es la pista definitiva: de las ocho palabras, la única que es un vehículo es «ambulance». «Injured» significa herido o lesionado." },
    { palabra: "pharmacy", dificultad: 1, descripcion: "This is the place where you can buy medicine.",
      explicacion: "Te piden un lugar («the place where») donde se compran medicamentos: la farmacia, «pharmacy». También verás «drugstore» (inglés americano) y «chemist's» (inglés británico) con el mismo sentido." },
    { palabra: "thermometer", dificultad: 2, descripcion: "You use this to find out if you have a fever.",
      explicacion: "«Find out» significa averiguar y «fever» es fiebre. Lo que usas para saber si tienes fiebre es el termómetro: «thermometer». Fíjate en la pronunciación: el acento va en «-MOM-»." },
    { palabra: "wheelchair", dificultad: 2, descripcion: "People who cannot walk use this to move around.",
      explicacion: "«Wheelchair» es una palabra compuesta: «wheel» (rueda) + «chair» (silla). Cuando no conozcas una palabra larga, divídela en partes: muchas veces el significado sale solo." },
    { palabra: "prescription", dificultad: 3, descripcion: "A doctor writes this so that you can get certain medicines.",
      explicacion: "Lo que escribe el médico para que te den un medicamento es la fórmula o receta médica: «prescription». Ojo con el falso amigo: «recipe» es una receta de cocina, nunca la del médico. Y no es «appointment», que es la cita." },
  ]);

grupoParte1("en-a-t04", "Vocabulary: work",
  ["salary", "interview", "colleague", "deadline", "retirement", "shift", "CV", "overtime"],
  {
    salary: "es el salario o sueldo: el dinero fijo que recibes por tu trabajo",
    interview: "es una entrevista: la reunión en la que una empresa te hace preguntas antes de contratarte",
    colleague: "es un colega o compañero de trabajo",
    deadline: "es la fecha límite para entregar un trabajo",
    retirement: "es la jubilación o pensión: cuando dejas de trabajar por tu edad",
    shift: "es un turno: el horario que se reparte entre empleados (de día, de noche)",
    CV: "es la hoja de vida: el documento con tus estudios y tu experiencia",
    overtime: "son las horas extra: el tiempo que trabajas después de tu jornada normal",
  },
  [
    { palabra: "salary", dificultad: 2, descripcion: "This is the money that you receive every month for doing your job.",
      explicacion: "«Money» + «every month» + «for doing your job» describen el sueldo: «salary». Ojo: «overtime» también tiene que ver con dinero, pero son solo las horas extra, no el pago fijo de cada mes." },
    { palabra: "colleague", dificultad: 2, descripcion: "This is a person who works in the same company as you.",
      explicacion: "Te piden una persona («a person who…») que trabaja contigo: «colleague» (colega, compañero de trabajo). Entre las ocho palabras, es la única que nombra a una persona." },
    { palabra: "CV", dificultad: 2, descripcion: "You send this document, with your studies and work experience, when you apply for a job.",
      explicacion: "El documento con estudios y experiencia es la hoja de vida: «CV» (del latín «curriculum vitae»; en Estados Unidos también se dice «résumé»). «Apply for a job» significa postularse a un empleo. La «interview» viene después y es una reunión, no un documento." },
    { palabra: "deadline", dificultad: 3, descripcion: "This is the last day or time when you can hand in a piece of work.",
      explicacion: "«The last day or time» es la fecha límite: «deadline». Aprende también el verbo frasal «hand in», que significa entregar (un trabajo, un formulario). Es una palabra muy común en el trabajo y en la universidad: «The deadline is Friday»." },
    { palabra: "overtime", dificultad: 3, descripcion: "This is the extra time that you work after your normal working day.",
      explicacion: "«Extra time» + «after your normal working day» son las horas extra: «overtime». El distractor más tentador es «shift», que es un turno normal de trabajo, no el tiempo adicional que haces después de él." },
  ]);

// ---------------------------------------------------------------------------
// PARTE 2 · Notices (¿dónde ves este aviso?)
// ---------------------------------------------------------------------------
const P2 = (dificultad, caso, opciones, correcta, explicacion, porQueNo) =>
  mk({ afirmacion: 2, tema: "Notices", dificultad, caso, enunciado: "Where can you see this notice?", opciones, correcta, explicacion, porQueNo });

P2(1, "Please keep your seatbelt fastened while the sign is on.",
  ["In a supermarket", "On a plane", "In a library"], 1,
  "«Seatbelt» es el cinturón de seguridad y «fastened» significa abrochado. El aviso que se enciende para pedir que lo mantengas abrochado es típico de un avión. Busca siempre la palabra clave del aviso y piensa en qué lugar se usa.",
  ["En un supermercado no hay asientos con cinturón ni una señal luminosa que te pida abrocharlo.", null, "En una biblioteca te piden silencio, no que te abroches el cinturón."]);

P2(1, "Return books to the desk by the due date to avoid a fine.",
  ["In a library", "In a bookshop", "In a post office"], 0,
  "«Return books» (devolver libros), «due date» (fecha de entrega) y «fine» (multa) solo tienen sentido en un lugar que presta libros: la biblioteca. Ojo: «fine» aquí no es «bien», sino «multa».",
  [null, "En una librería («bookshop») compras los libros; no tienes que devolverlos ni pagas multa por retraso. Cuidado: «library» es biblioteca, no librería.", "En una oficina de correos envías paquetes; no se devuelven libros con fecha límite."]);

P2(2, "Lifeguard on duty 9 a.m. – 5 p.m. No diving in the shallow end.",
  ["At a gym", "On a boat", "At a swimming pool"], 2,
  "«Lifeguard» es el salvavidas, «diving» es lanzarse de cabeza y «the shallow end» es la parte poco profunda. Una piscina tiene un lado hondo y uno bajito, por eso el aviso encaja allí.",
  ["En un gimnasio no hay agua para lanzarse ni una zona «poco profunda».", "En un barco no hay un «shallow end»; esa expresión describe la parte baja de una piscina.", null]);

P2(2, "Please take a number and wait until it appears on the screen.",
  ["In a cinema", "In a bank", "In a park"], 1,
  "El sistema de tomar un turno («take a number») y esperar a que salga en una pantalla es típico de bancos y oficinas de atención. No te dejes llevar por una sola palabra («screen»): lee el aviso completo.",
  ["El cine tiene pantalla («screen»), pero allí no tomas un número para esperar turno; la palabra «screen» es una trampa.", null, "En un parque no hay turnos ni pantallas para llamar a la gente."]);

P2(1, "Visiting hours: 3–5 p.m. Maximum two visitors per patient.",
  ["In a hospital", "In a hotel", "In a museum"], 0,
  "La palabra clave es «patient» (paciente): solo en un hospital o clínica hay pacientes con horario de visitas. «Visiting hours» significa horario de visita.",
  [null, "En un hotel hay huéspedes («guests»), no pacientes.", "Un museo tiene visitantes, pero no pacientes; el aviso limita las visitas «por paciente»."]);

P2(1, "Mind the gap between the train and the platform.",
  ["At an airport", "In a car park", "At a train station"], 2,
  "«Mind» aquí significa «ten cuidado con» y «gap» es el espacio vacío. El aviso habla del espacio entre el tren y el andén («platform»), así que estás en una estación de tren.",
  ["En un aeropuerto hay aviones, no trenes ni andenes.", "En un parqueadero («car park») hay carros, no trenes.", null]);

P2(1, "Do not feed the animals. They follow a special diet.",
  ["In a restaurant", "At a zoo", "In a supermarket"], 1,
  "«Do not feed the animals» (no alimentes a los animales) es un aviso clásico de zoológico: los animales tienen una dieta especial y el público no debe darles comida.",
  ["La palabra «diet» puede hacerte pensar en comida de restaurante, pero allí no hay animales a los que se les dé de comer.", null, "En un supermercado se vende comida, pero no hay animales que alimentar."]);

P2(2, "Fitting rooms: maximum four items per customer.",
  ["In a gym", "In a hotel", "In a clothes shop"], 2,
  "«Fitting rooms» son los probadores, donde te mides la ropa antes de comprarla. «Items per customer» (prendas por cliente) confirma que es una tienda de ropa.",
  ["En un gimnasio hay vestieres («changing rooms»), pero allí no hay un límite de prendas por cliente.", "En un hotel hay habitaciones («rooms»), pero no probadores ni clientes que se miden ropa.", null]);

P2(2, "Cash only. Exact change appreciated. Please have your fare ready.",
  ["On a bus", "In a bank", "In a bookshop"], 0,
  "La clave es «fare»: es el valor del pasaje en un medio de transporte. «Exact change» es el dinero justo, sin necesidad de vueltas. Juntas, estas pistas te llevan al bus.",
  [null, "«Cash» (efectivo) puede hacerte pensar en un banco, pero en un banco no pagas un «fare» (pasaje).", "En una librería pagas un precio («price»), no un pasaje («fare»)."]);

P2(2, "Test in progress. Please do not enter until the bell rings.",
  ["In a hospital", "In a school", "In a theatre"], 1,
  "«Test in progress» significa que hay un examen en curso, y el timbre («bell») marca el fin de la clase o de la prueba. Esto encaja con un colegio.",
  ["En un hospital se hacen exámenes médicos, pero no se espera un timbre para entrar.", null, "En un teatro puede sonar un timbre, pero no hay un examen («test») en curso."]);

P2(3, "Check-out time is 11 a.m. Late check-out is available at reception.",
  ["In a hotel", "In a supermarket", "In a hospital"], 0,
  "En un hotel, «check-out» es la hora en que debes desocupar la habitación, y «reception» es la recepción. «Late check-out» es salir más tarde de lo normal.",
  [null, "Trampa: en un supermercado «checkout» es la caja, pero allí no hay una hora fija para salir ni recepción.", "Un hospital da de alta a los pacientes («discharge»); no ofrece «late check-out» en la recepción."]);

P2(3, "Hard hats must be worn at all times beyond this point.",
  ["In an office", "At a football stadium", "On a building site"], 2,
  "«Hard hats» son los cascos de seguridad y «must be worn» significa que es obligatorio usarlos. Esto ocurre en una obra de construcción. Fíjate en la voz pasiva con «must»: must + be + participio («worn», de «wear»).",
  ["En una oficina no es obligatorio usar casco.", "En un estadio el público no tiene que usar casco; no es una zona de riesgo de obra.", null]);

P2(1, "Please do not touch the paintings. Flash photography is not allowed.",
  ["In a camera shop", "In an art gallery", "In a hardware store"], 1,
  "Las pinturas («paintings») que no se pueden tocar y la prohibición de usar flash son típicas de una galería de arte o un museo.",
  ["«Photography» puede llevarte a una tienda de cámaras, pero allí no hay pinturas que proteger ni prohíben fotos.", null, "Una ferretería vende pintura («paint»), pero no exhibe cuadros («paintings»)."]);

P2(3, "Self-service. Please clear your tray when you have finished.",
  ["In a cafeteria", "At a petrol station", "In a bank"], 0,
  "«Tray» es la bandeja y «clear your tray» es retirar los platos al terminar. En una cafetería de autoservicio llevas tu comida en bandeja y la devuelves al final.",
  [null, "Trampa: algunas estaciones de gasolina son de autoservicio («self-service»), pero allí no hay bandejas que recoger.", "En un banco no comes, así que no hay bandejas."]);

P2(2, "Prescriptions can be collected after 4 p.m.",
  ["At a gym", "At a post office", "At a pharmacy"], 2,
  "«Prescriptions» son las fórmulas médicas y «collect» significa recoger. El lugar donde recoges los medicamentos de tu fórmula es la farmacia o droguería.",
  ["En un gimnasio no se entregan medicamentos.", "En una oficina de correos también recoges cosas («collect»), pero paquetes, no fórmulas médicas.", null]);

P2(2, "Parcels over 2 kg must be weighed at counter 3.",
  ["In a supermarket", "In a post office", "In a gym"], 1,
  "«Parcels» son paquetes que se envían, y se pesan («weighed») en el mostrador («counter») para saber cuánto cuesta el envío. Esto pasa en una oficina de correos.",
  ["En un supermercado pesas frutas o verduras, pero no paquetes para enviar.", null, "En un gimnasio no hay paquetes ni mostradores para pesarlos."]);

P2(3, "Keep off the grass. Dogs must be kept on a lead.",
  ["In a park", "In a pet shop", "In a garden centre"], 0,
  "«Keep off the grass» es no pisar el césped y «on a lead» (o «on a leash») es con correa. Un parque tiene césped y gente que pasea a sus perros.",
  [null, "En una tienda de mascotas hay perros, pero no hay césped que no se pueda pisar.", "Un vivero («garden centre») vende plantas, pero allí no pasean perros con correa ni tiene un prado público."]);

P2(3, "Out of order. Please use the stairs.",
  ["On a vending machine", "On a bus", "On a lift door"], 2,
  "«Out of order» significa «fuera de servicio». Si te piden usar las escaleras («stairs»), lo que no funciona es el ascensor («lift» en inglés británico, «elevator» en americano).",
  ["Una máquina expendedora puede estar «out of order», pero usar las escaleras no reemplaza una máquina de snacks.", "En un bus no hay escaleras que usar en lugar del vehículo.", null]);

// ---------------------------------------------------------------------------
// PARTE 3 · Short conversations
// ---------------------------------------------------------------------------
const P3 = (dificultad, funcion, caso, opciones, correcta, explicacion, porQueNo) =>
  mk({ afirmacion: 3, tema: "Conversations: " + funcion, dificultad, caso, enunciado: "Choose the best answer.", opciones, correcta, explicacion, porQueNo });

P3(3, "requests", "Would you mind closing the window?",
  ["Yes, I'd love to.", "No, not at all.", "Yes, you can close it."], 1,
  "«Would you mind…?» significa literalmente «¿te molestaría…?». Por eso, para aceptar se responde con un NO: «No, not at all» (no, para nada). Decir «Yes» significaría que sí te molesta.",
  ["«Yes» a «Would you mind…?» significa «sí me molesta», y «I'd love to» se usa para aceptar invitaciones, no pedidos.", null, "Te pidieron a ti que cerraras la ventana; no te están pidiendo permiso para cerrarla ellos."]);

P3(1, "apologies", "I'm sorry I'm late.",
  ["No problem. Come in.", "You're welcome, my friend.", "I'm fine, thank you very much."], 0,
  "Ante una disculpa, la respuesta natural es quitarle importancia: «No problem», «Don't worry», «That's OK». Así le muestras a la otra persona que no hay problema con su retraso.",
  [null, "«You're welcome» responde a «thank you» (gracias), no a «I'm sorry». Es un error muy común.", "«I'm fine» responde a «How are you?», no a una disculpa."]);

P3(1, "permission", "Can I borrow your pen for a moment?",
  ["Yes, you can lend it.", "I'm afraid I can.", "Sure, here you are."], 2,
  "Cuando alguien te pide algo prestado, aceptas y se lo entregas: «Sure, here you are» (claro, aquí tienes). Recuerda: «borrow» es pedir prestado y «lend» es prestar.",
  ["Confunde «borrow» y «lend»: la otra persona no va a prestar («lend») el lápiz, lo va a pedir prestado.", "«I'm afraid» se usa para dar una mala noticia o negar algo («I'm afraid I can't»); con «I can» no tiene sentido.", null]);

P3(2, "suggestions", "Shall we go to the cinema tonight?",
  ["Yes, we went there.", "That sounds great. What time?", "No, thanks. I'm going to the cinema."], 1,
  "«Shall we…?» sirve para proponer un plan. Una respuesta natural acepta la idea y continúa la conversación: «That sounds great. What time?».",
  ["La propuesta es para esta noche (futuro); responder en pasado («we went») no acepta ni rechaza el plan.", null, "Rechaza la invitación diciendo que va justamente al cine: es contradictorio."]);

P3(2, "opinions", "What do you think of the new manager?",
  ["I think so.", "Yes, I do, very much.", "She seems really fair."], 2,
  "«What do you think of…?» pide una opinión sobre algo o alguien. La respuesta debe describir o valorar a esa persona: «She seems really fair» (parece muy justa).",
  ["«I think so» (creo que sí) responde preguntas de sí o no, como «Is she nice?», no «What do you think of…?».", "«Yes, I do» responde a «Do you like…?»; aquí la pregunta empieza con «What», así que no se contesta con sí o no.", null]);

P3(2, "offers", "How about some more cake?",
  ["No, thanks. I'm full.", "Yes, it's about cake.", "Yes, please. I'm full."], 0,
  "«How about…?» se usa para ofrecer algo. Puedes aceptar («Yes, please») o rechazar con cortesía dando una razón coherente: «No, thanks. I'm full» (estoy lleno).",
  [null, "Interpreta «about» de forma literal («se trata de»); en «How about…?» la expresión significa «¿qué tal…?».", "Es contradictorio: acepta más torta («Yes, please») pero dice que está lleno."]);

P3(3, "phrasal verbs", "Could you look after my cat while I'm away?",
  ["Sure, I'll look for it everywhere.", "Of course. When are you leaving?", "Yes, I'll look it up online."], 1,
  "«Look after» significa cuidar. Te piden que cuides al gato mientras la persona está de viaje, así que lo lógico es aceptar y preguntar cuándo se va.",
  ["«Look for» significa buscar; el gato no está perdido.", null, "«Look up» significa buscar información (en un diccionario o internet), no cuidar."]);

P3(3, "idioms", "I'm afraid I can't make it to the meeting on Friday.",
  ["Really? What are you going to make?", "Don't worry, I'll make it for you.", "No problem. We can change the date."], 2,
  "«Make it» en este contexto significa poder asistir o llegar a algo. Si alguien dice que no puede ir a la reunión, una buena respuesta es ofrecer otra fecha.",
  ["Entiende «make» como fabricar o preparar algo; «make it to the meeting» es poder asistir.", "No tiene sentido «hacer» la reunión por la otra persona; de nuevo se interpreta «make it» de forma literal.", null]);

P3(1, "permission", "Is it OK if I sit here?",
  ["Sure, go ahead.", "Yes, I sit here.", "No, thank you very much."], 0,
  "Para dar permiso de forma amable, en inglés se usa «Sure, go ahead» (claro, adelante). La pregunta «Is it OK if…?» pide permiso.",
  [null, "Responde como si le preguntaran dónde se sienta ella misma; además, no da permiso.", "«No, thank you» rechaza un ofrecimiento; aquí te piden permiso, no te ofrecen nada."]);

P3(1, "congratulations", "Congratulations on your new job!",
  ["Never mind, it doesn't matter.", "Thanks! I'm so excited.", "The same to you!"], 1,
  "Cuando alguien te felicita, lo normal es agradecer y expresar cómo te sientes: «Thanks! I'm so excited». Ojo: «excited» es emocionado, no «excitado».",
  ["«Never mind» se usa para quitarle importancia a un problema o a una disculpa, no para responder a una felicitación.", null, "«The same to you» responde a buenos deseos compartidos («Merry Christmas!», «Have a nice weekend!»), pero el nuevo trabajo es solo tuyo."]);

P3(3, "idioms", "It's raining cats and dogs out there.",
  ["Oh no! Are the poor animals all right?", "Then let's wait until it stops.", "Really? I love pets."], 1,
  "«It's raining cats and dogs» es una expresión idiomática: significa que está lloviendo muchísimo (está cayendo un aguacero). Lo lógico es proponer esperar a que pare.",
  ["Interpreta la expresión de forma literal; no hay animales cayendo del cielo.", null, "También toma la expresión al pie de la letra; no se está hablando de mascotas."]);

P3(2, "bad news", "I'm afraid I broke your mug.",
  ["Well done! You're very good at that.", "You're welcome.", "Oh, never mind. It was old."], 2,
  "«I'm afraid…» introduce una mala noticia de forma amable. Ante algo pequeño, puedes quitarle importancia con «Never mind» (no importa) y dar una razón.",
  ["«Well done» felicita un logro; romper una taza no es un logro, así que suena sarcástico.", "«You're welcome» responde a «thank you», no a una mala noticia.", null]);

P3(2, "invitations", "Would you like to come to my party on Saturday?",
  ["Yes, I like parties.", "I'd love to. Thanks!", "Yes, I would come."], 1,
  "«Would you like to…?» es una invitación. Para aceptar se dice «I'd love to» (me encantaría). No la confundas con «Do you like…?», que pregunta por gustos en general.",
  ["Responde a «Do you like parties?», una pregunta sobre gustos, no a una invitación concreta.", null, "Es gramaticalmente forzado: para aceptar se dice «Yes, I'd love to», no «I would come»."]);

P3(1, "directions", "Excuse me, how do I get to the station?",
  ["Go straight on and turn left.", "By train. It's quicker than the bus.", "It's at five o'clock."], 0,
  "«How do I get to…?» pide indicaciones para llegar a un lugar. La respuesta correcta da instrucciones: «Go straight on» (siga derecho) y «turn left» (gire a la izquierda).",
  [null, "Responde con qué medio de transporte usar, pero la persona quiere saber el camino hasta la estación.", "Da una hora («five o'clock»); responde a «What time…?», no a «How do I get to…?»."]);

P3(2, "experiences", "Have you ever been to Cartagena?",
  ["Yes, I'm going to be there next week.", "No, I've been there twice.", "Yes, I went there last year."], 2,
  "«Have you ever been to…?» (presente perfecto) pregunta por experiencias en tu vida. Puedes responder «Yes» y luego dar el detalle con pasado simple y un tiempo concreto: «I went there last year».",
  ["Un plan futuro no es una experiencia: si todavía no has ido, la respuesta sería «No, but I'm going next week».", "Es contradictorio: dice «No» pero afirma que ha ido dos veces.", null]);

P3(3, "phrasal verbs", "I've run out of milk.",
  ["I'll buy some on my way home.", "Wow! How far did you run?", "Then put it back in the fridge."], 0,
  "«Run out of» significa quedarse sin algo. Si a alguien se le acabó la leche, lo lógico es ofrecerse a comprar más.",
  [null, "Interpreta «run» como correr; en «run out of» no hay nadie corriendo.", "No se puede guardar la leche en la nevera si ya se acabó."]);

P3(2, "idioms", "Can you give me a hand with these boxes?",
  ["Here's my hand.", "Yes, I can give you one of the boxes.", "Sure. Where do you want them?"], 2,
  "«Give someone a hand» es una expresión que significa ayudar a alguien. La respuesta correcta acepta y pregunta dónde poner las cajas.",
  ["Toma «give me a hand» al pie de la letra (darle la mano); la persona pide ayuda.", "Entiende que le piden una caja; en realidad le piden ayuda para cargar las cajas.", null]);

P3(2, "describing people", "What does your sister look like?",
  ["She's tall and has curly hair.", "She likes reading, music and long walks.", "She's fine, thanks."], 0,
  "«What does she look like?» pregunta por el aspecto físico (alta, pelo crespo…). No la confundas con «What does she like?» (qué le gusta) ni con «How is she?» (cómo está).",
  [null, "Responde a «What does she like?», que pregunta por gustos, no por apariencia.", "Responde a «How is she?», que pregunta cómo está, no cómo es físicamente."]);

// ---------------------------------------------------------------------------
// PARTE 4 · Read and complete (textos con espacios)
// ---------------------------------------------------------------------------
const P4 = (textoId, n, dificultad, punto, opciones, correcta, explicacion, porQueNo) =>
  mk({ afirmacion: 4, tema: "Cloze: " + punto, dificultad, textoId, enunciado: `Gap (${n})`, opciones, correcta, explicacion, porQueNo });

// Texto 1 · Chocolate (A2)
P4("en-a-t05", 1, 1, "prepositions", ["of", "from", "at"], 1,
  "Para decir el origen de algo se usa «come from»: «Chocolate comes from the seeds…» (el chocolate viene de las semillas). Es una colocación fija, como en «I come from Colombia».",
  ["«Come of» no expresa origen en inglés; es un calco del español «viene de».", null, "«At» indica un punto o lugar concreto («at the station»), no de dónde viene algo."]);
P4("en-a-t05", 2, 1, "past simple", ["used", "use", "uses"], 0,
  "La pista es «More than three thousand years ago»: con «ago» la acción está terminada en el pasado, así que va el pasado simple «used».",
  [null, "«Use» está en presente; no cuadra con «three thousand years ago».", "«Uses» es presente y además lleva -s de tercera persona singular, pero el sujeto «people» es plural."]);
P4("en-a-t05", 3, 2, "conjunctions", ["so", "but", "because"], 2,
  "La segunda parte explica la causa de la primera: la bebida era amarga PORQUE no tenía azúcar. Para dar una razón se usa «because».",
  ["«So» introduce una consecuencia, y aquí la falta de azúcar no es consecuencia de que fuera amarga, sino al revés.", "«But» marca contraste, y entre «bitter» y «no sugar» no hay contraste: una cosa explica la otra.", null]);
P4("en-a-t05", 4, 2, "prepositions", ["like", "as", "to"], 1,
  "«Use something as…» significa usar algo en función de otra cosa: las semillas funcionaban como dinero real. «As» indica el papel o la función que algo cumple.",
  ["«Like» indica parecido («se parecían al dinero»), pero las semillas realmente servían como dinero, no solo se parecían.", null, "«Use something to + verbo» expresa propósito («to buy things»); «to money» no es correcto."]);
P4("en-a-t05", 5, 3, "collocations", ["with", "of", "on"], 0,
  "La combinación correcta es «popular with» + personas: algo es popular entre un grupo. Aprende el adjetivo junto con su preposición: «popular with teenagers», «popular with tourists».",
  [null, "«Popular of» no existe en inglés; es un error frecuente por traducir «popular de».", "«Popular on» se usa con medios o plataformas («popular on social media»), no con grupos de personas."]);
P4("en-a-t05", 6, 1, "articles", ["a", "the", "an"], 1,
  "Con números ordinales como «first», «second» o «last» se usa el artículo definido «the»: solo hay una primera barra de chocolate, así que es única.",
  ["«A» es indefinido; no se dice «a first…» cuando hablamos de la primera en la historia.", null, "«An» se usa antes de sonido vocálico, y «first» empieza con consonante; además, aquí hace falta «the»."]);
P4("en-a-t05", 7, 1, "superlatives", ["more", "much", "most"], 2,
  "La estructura «one of the + superlativo + sustantivo plural» exige el superlativo: «one of the most popular sweets».",
  ["«More» es comparativo; se usa con «than» para comparar dos cosas («more popular than»).", "«Much» no forma superlativos; no se dice «the much popular».", null]);
P4("en-a-t05", 8, 2, "time linkers", ["after", "until", "before"], 2,
  "Primero se secan las semillas al sol y luego van a la fábrica. Para indicar que algo pasa antes de otra acción se usa «before».",
  ["«After» invierte el orden: las semillas no se secan después de ir a la fábrica.", "«Until» significa «hasta que»; diría que se secan hasta el momento en que las envían, lo cual no expresa el orden de los pasos.", null]);

// Texto 2 · Bees (A2–B1)
P4("en-a-t06", 1, 2, "first conditional", ["see", "will see", "saw"], 0,
  "En el condicional tipo 1, después de «if» va el presente simple: «If you see a bee…, you probably think…». Nunca pongas «will» después de «if» en este tipo de oraciones.",
  [null, "«Will» no va en la cláusula con «if» en el primer condicional; es un error muy común de hispanohablantes.", "«Saw» es pasado y no concuerda con «you probably think», que está en presente."]);
P4("en-a-t06", 2, 2, "phrasal verbs", ["at", "after", "for"], 2,
  "«Look for» significa buscar. Las abejas vuelan de flor en flor buscando comida, así que la respuesta es «looking for food».",
  ["«Look at» es mirar algo, no buscarlo.", "«Look after» significa cuidar, no buscar.", null]);
P4("en-a-t06", 3, 3, "subject-verb agreement", ["depend", "depends", "depending"], 1,
  "El sujeto es «a large part» (singular), aunque esté seguido de «of the food we eat». Por eso el verbo lleva -s: «depends». Busca siempre el núcleo del sujeto y no te dejes engañar por la palabra que está justo antes del verbo («eat»).",
  ["«Depend» concuerda con un sujeto plural, pero el núcleo «a large part» es singular.", null, "«Depending» es un gerundio; la oración necesita un verbo conjugado."]);
P4("en-a-t06", 4, 1, "quantifiers", ["little", "few", "lot"], 1,
  "«Examples» es un sustantivo contable en plural, así que se usa «a few» (unos pocos). «A little» se reserva para incontables como «water» o «time».",
  ["«A little» va con incontables («a little sugar»), no con «examples».", null, "«A lot» necesita «of» antes de un sustantivo («a lot of examples») y además no encaja con «just»."]);
P4("en-a-t06", 5, 1, "comparatives", ["most", "much", "more"], 2,
  "«More than» + número significa «más de»: «more than fifty thousand bees». Es la forma comparativa que se usa con cantidades.",
  ["«Most» es superlativo («the most»); no se combina con «than».", "«Much than» no existe; «much» puede reforzar un comparativo («much more»), pero no lo reemplaza.", null]);
P4("en-a-t06", 6, 2, "relative pronouns", ["who", "that", "where"], 1,
  "El antecedente es «a special dance», que es una cosa; para cosas se usa «that» (o «which»): «a dance that shows the other bees where to go».",
  ["«Who» se usa para personas, no para un baile.", null, "«Where» se refiere a lugares; aquí el pronombre es sujeto de «shows», no un lugar."]);
P4("en-a-t06", 7, 3, "prepositions + -ing", ["by", "for", "with"], 0,
  "Para decir la manera de lograr algo se usa «by» + verbo en -ing: «You can help by planting flowers» (puedes ayudar sembrando flores).",
  [null, "«For + -ing» expresa el propósito de un objeto («a knife for cutting»), no la manera de ayudar.", "«With planting» no es natural en inglés; para decir «mediante» o «haciendo algo» se usa «by»."]);
P4("en-a-t06", 8, 3, "collocations", ["work", "help", "difference"], 2,
  "La colocación fija es «make a difference» (marcar la diferencia, tener un impacto). «Make a big difference» = tener un gran impacto.",
  ["«Make a work» no es correcto; con «work» se usa el verbo «do» («do work»).", "«Help» no va con «make a big…»; se diría «be a big help».", null]);

// Texto 3 · Sleep (B1)
P4("en-a-t07", 1, 1, "prepositions of time", ["after", "during", "since"], 0,
  "Lo que sientes (cansancio, falta de concentración) viene DESPUÉS de una mala noche: «how we feel after a bad night's sleep».",
  [null, "«During» significa «durante»; mientras duermes no estás intentando concentrarte.", "«Since» se usa con un punto de inicio en el tiempo y suele ir con presente perfecto («since Monday»)."]);
P4("en-a-t07", 2, 3, "phrasal verbs", ["takes off", "takes after", "takes in"], 2,
  "«Take in» significa recibir o absorber información. El cerebro organiza la información que absorbe durante el día.",
  ["«Take off» significa despegar (un avión) o quitarse ropa.", "«Take after» significa parecerse a un familiar («She takes after her mother»).", null]);
P4("en-a-t07", 3, 2, "conjunctions", ["because", "while", "unless"], 1,
  "Se contrastan dos ideas: los recuerdos importantes se fortalecen, MIENTRAS QUE los detalles menos útiles se olvidan. «While» aquí expresa contraste («mientras que»).",
  ["«Because» daría una causa, pero olvidar detalles no es la razón de que los recuerdos se fortalezcan.", null, "«Unless» significa «a menos que» y expresa una condición, no un contraste."]);
P4("en-a-t07", 4, 3, "collocations", ["probably", "possible", "likely"], 2,
  "La estructura es «be (more) likely to + verbo»: tener (más) probabilidad de que algo pase. «People are more likely to suffer…» = es más probable que sufran…",
  ["«Probably» es un adverbio; no puede ir después de «are more» seguido de «to».", "«Possible» no funciona con personas como sujeto y «to + verbo»; se dice «it is possible that…».", null]);
P4("en-a-t07", 5, 1, "fixed expressions", ["and", "to", "or"], 0,
  "La expresión fija es «between X and Y»: entre siete y nueve horas. Con «between» siempre va «and».",
  [null, "«To» va con «from»: «from seven to nine hours». Con «between» no se usa.", "«Or» presenta una alternativa, pero «between» necesita «and» para marcar el rango."]);
P4("en-a-t07", 6, 2, "adverbs", ["ever", "even", "although"], 1,
  "«Even» (incluso) añade un caso sorprendente: a la misma hora todas las noches, incluso los fines de semana.",
  ["«Ever» significa «alguna vez» y se usa en preguntas («Have you ever…?»).", null, "«Although» (aunque) necesita una oración completa después, con sujeto y verbo."]);
P4("en-a-t07", 7, 2, "word formation", ["difficulty", "difficult", "difficultly"], 1,
  "Después de «make it» va un adjetivo: «make it difficult to + verbo» (hacer difícil algo). «Difficult» es el adjetivo.",
  ["«Difficulty» es un sustantivo (dificultad); la estructura «make it ___ to» pide un adjetivo.", null, "«Difficultly» no es una palabra de uso normal en inglés; además, aquí no hace falta un adverbio."]);
P4("en-a-t07", 8, 1, "prepositions of time", ["on", "at", "in"], 2,
  "«In» + periodo de tiempo indica cuánto falta para que algo pase: «in a few weeks» (en unas semanas).",
  ["«On» se usa con días y fechas («on Monday»), no con periodos como semanas.", "«At» se usa con horas exactas («at 6 o'clock»), no con periodos.", null]);

// Texto 4 · Ciclovía (B1+)
P4("en-a-t08", 1, 2, "prepositions of time", ["until", "since", "by"], 0,
  "La estructura «from… until…» (o «from… to…») marca el inicio y el final de un periodo: desde temprano en la mañana hasta el comienzo de la tarde.",
  [null, "«Since» marca un punto de inicio hasta ahora y va con presente perfecto; no cierra un periodo que empieza con «from».", "«By» significa «a más tardar» («by 2 p.m.»); no forma pareja con «from»."]);
P4("en-a-t08", 2, 2, "present perfect", ["existed", "exists", "has existed"], 2,
  "Con «since» + punto en el pasado («since the 1970s») para algo que sigue ocurriendo hoy se usa el presente perfecto: «has existed».",
  ["El pasado simple indica algo terminado, pero la Ciclovía sigue existiendo; con «since» no va el pasado simple.", "En español decimos «existe desde los años 70», pero en inglés el presente simple no va con «since»: es un error típico de traducción.", null]);
P4("en-a-t08", 3, 3, "linking words", ["In spite of", "Instead of", "Because of"], 1,
  "La idea es reemplazar una cosa por otra: en lugar de darles las calles a los carros toda la semana, devolvérselas a la gente un día. «Instead of» + -ing = «en lugar de».",
  ["«In spite of» significa «a pesar de» y expresa contraste, no reemplazo.", null, "«Because of» da una causa; la oración no explica por qué, sino qué se hace en lugar de otra cosa."]);
P4("en-a-t08", 4, 2, "linking words", ["However", "Therefore", "Moreover"], 0,
  "El párrafo dice que al principio no a todos les gustó la idea, y luego que se volvió popular. Para contrastar esas dos ideas se usa «However» (sin embargo).",
  [null, "«Therefore» (por lo tanto) introduce una consecuencia; que se volviera popular no es consecuencia de las quejas.", "«Moreover» (además) agrega una idea en la misma dirección, pero aquí hay un giro opuesto."]);
P4("en-a-t08", 5, 3, "collocations", ["take", "carry", "bring"], 2,
  "La expresión es «bring people closer (together)»: acercar a las personas. Además, va en paralelo con «to reduce»: «helped to reduce stress and (to) bring people closer».",
  ["«Take» indica alejarse del hablante («llevar a otro lugar»); con «closer» la idea es acercar, por eso se usa «bring».", "«Carry» significa cargar físicamente; no se usa para unir a las personas.", null]);
P4("en-a-t08", 6, 3, "phrasal verbs", ["set off", "set up", "set out"], 1,
  "«Set up» significa crear, montar o establecer algo (una empresa, un programa). Otras ciudades han creado programas parecidos.",
  ["«Set off» significa salir de viaje («We set off at 6 a.m.»).", null, "«Set out» es emprender un viaje o exponer ideas; no significa crear un programa."]);
P4("en-a-t08", 7, 3, "third conditional", ["hadn't worked", "didn't work", "doesn't work"], 0,
  "Es un condicional tipo 3 (situación hipotética en el pasado): «If + had + participio…, might/would have + participio». La segunda parte dice «might not have spread», así que la primera va con «hadn't worked».",
  [null, "«Didn't work» corresponde al condicional tipo 2 (presente hipotético), que se combina con «would/might + verbo», no con «might have spread».", "«Doesn't work» es presente; no puede combinarse con «might not have spread», que habla del pasado."]);
P4("en-a-t08", 8, 2, "prepositions", ["by", "with", "from"], 1,
  "«Start with» significa empezar con algo: el proyecto empezó con una ruta mucho más corta.",
  ["«Start by» va seguido de -ing para decir la primera acción («start by reading»), no de un sustantivo como «route».", null, "«Start from» indica un punto de partida en el espacio o el tiempo («start from scratch»), no con qué contaba el proyecto."]);

// ---------------------------------------------------------------------------
preguntas.forEach((p, i) => { p.id = "en-a-" + String(i + 1).padStart(3, "0"); });

export default preguntas;
