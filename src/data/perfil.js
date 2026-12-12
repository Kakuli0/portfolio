/**
 * @author Alonso Coronado Alcalde
 * Todos los datos del portfolio en un único sitio.
 * Lo usan tanto el juego como el modo rápido, así que basta con cambiarlo aquí.
 * Los textos que dependen del idioma van como { es, en }.
 */

export const persona = {
  nombre: 'Alonso Coronado Alcalde',
  usuario: 'alonso',
  rol: {
    es: 'Desarrollador full-stack junior y técnico TIC',
    en: 'Junior full-stack developer and IT technician',
  },
  correo: 'acoronadoalcalde@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alonso-coronado-alcalde/',
  github: 'https://github.com/Kakuli0',
  urlCv: { es: './Curriculum_AlonsoCoronado.pdf', en: './Curriculum_AlonsoCoronado_EN.pdf' },
  // Párrafos de presentación: concretos, sin frases hechas
  presentacion: {
    es: [
      'Hago aplicaciones web con Laravel, PHP y JavaScript, y también videojuegos con Unity y C#.',
      'Desde julio de 2026 trabajo como técnico TIC en el Ayuntamiento de Belalcázar: instalo y reparo los equipos municipales y me encargo de la web del ayuntamiento.',
      'A la vez estudio el Curso de Especialización en Inteligencia Artificial y Big Data en el IES Gran Capitán de Córdoba.',
      'Tengo dos ciclos superiores (DAW y DAM), prácticas en tres empresas y proyectos que se usan de verdad, como la web de mi instituto.',
    ],
    en: [
      'I build web applications with Laravel, PHP and JavaScript, and I also make games with Unity and C#.',
      'Since July 2026 I have worked as an IT technician at Belalcázar Town Council: I install and repair the council\'s computers and look after its website.',
      'At the same time I am studying the Specialisation Course in Artificial Intelligence and Big Data at IES Gran Capitán in Córdoba.',
      'I hold two higher vocational degrees (web and cross-platform development), I have done internships at three companies, and some of my projects are in real use, like my school\'s website.',
    ],
  },
};

// Lo que busca: aparece como "sinopsis" en el modo rápido
export const objetivos = [
  { opcion: '--web', texto: { es: 'desarrollo web full-stack (Laravel, PHP, JavaScript)', en: 'full-stack web development (Laravel, PHP, JavaScript)' } },
  { opcion: '--soporte', texto: { es: 'soporte y técnico TIC: equipos, redes y webs', en: 'IT support: hardware, networks and websites' } },
  { opcion: '--juegos', texto: { es: 'desarrollo de videojuegos (Unity, C#)', en: 'game development (Unity, C#)' } },
];

export const experiencia = [
  {
    puesto: { es: 'Técnico TIC', en: 'IT Technician' },
    empresa: 'Ayuntamiento de Belalcázar',
    lugar: 'Belalcázar, Córdoba',
    periodo: { es: '07/2026 – actualidad', en: '07/2026 – present' },
    tipo: 'trabajo',
    puntos: {
      es: ['Mantenimiento, instalación y reparación de equipos informáticos.', 'Mantenimiento de las páginas web del ayuntamiento.'],
      en: ['Maintenance, installation and repair of computer equipment.', 'Maintenance of the council\'s websites.'],
    },
  },
  {
    puesto: { es: 'Prácticas de desarrollo web', en: 'Web development internship' },
    empresa: 'PTV Telecom',
    lugar: null,
    periodo: { es: '02/2026 – 06/2026', en: '02/2026 – 06/2026' },
    tipo: 'practicas',
    puntos: {
      es: ['Desarrollo web con Laravel.', 'Allí construí el Simulador de Incidencias.'],
      en: ['Web development with Laravel.', 'This is where I built the Incident Simulator.'],
    },
  },
  {
    puesto: { es: 'Prácticas de desarrollo móvil', en: 'Mobile development internship' },
    empresa: 'Plenitas',
    lugar: null,
    periodo: { es: '03/2025 – 06/2025', en: '03/2025 – 06/2025' },
    tipo: 'practicas',
    puntos: {
      es: ['Desarrollo de aplicaciones móviles con Flutter.'],
      en: ['Mobile app development with Flutter.'],
    },
  },
  {
    puesto: { es: 'Prácticas de sistemas y redes', en: 'Systems and networks internship' },
    empresa: 'Tecnologie Informatiche di Marco Onesti',
    lugar: { es: 'Italia', en: 'Italy' },
    periodo: { es: '03/2023 – 06/2023', en: '03/2023 – 06/2023' },
    tipo: 'practicas',
    puntos: {
      es: ['Mantenimiento y configuración de equipos informáticos.', 'Configuración de redes.'],
      en: ['Computer maintenance and setup.', 'Network configuration.'],
    },
  },
];

export const proyectos = [
  {
    id: 'simulador',
    titulo: { es: 'Simulador de Incidencias', en: 'Incident Simulator' },
    contexto: { es: 'Prácticas en PTV Telecom', en: 'Internship at PTV Telecom' },
    periodo: '02/2026 – 06/2026',
    resumen: {
      es: 'Plataforma para formar a técnicos de soporte de una operadora de telecomunicaciones.',
      en: 'A platform for training support technicians at a telecoms operator.',
    },
    detalle: {
      es: [
        'El técnico atiende una incidencia simulada en la que Gemini hace de cliente. Puede contestar escribiendo o por voz.',
        'La voz se transcribe con Vosk, un servicio en Python conectado por WebSocket.',
        'Al terminar, la IA corrige la conversación y pone nota y observaciones.',
        'Los responsables configuran los modos y la dificultad, dan de alta a los técnicos y revisan las transcripciones.',
        'Tiene roles, verificación en dos pasos, exportación de datos y un modelo de respaldo si Gemini falla.',
      ],
      en: [
        'The technician handles a simulated incident in which Gemini plays the customer. They can reply by typing or by voice.',
        'Speech is transcribed with Vosk, a Python service connected over WebSocket.',
        'When the call ends, the AI marks the conversation and gives a grade and feedback.',
        'Managers set up modes and difficulty, create technician accounts and review transcripts.',
        'It has roles, two-factor authentication, data export and a fallback model when Gemini fails.',
      ],
    },
    tecnologias: ['Laravel 12', 'PHP', 'MySQL', 'JavaScript', 'Gemini API', 'Python', 'Vosk', 'Tailwind CSS'],
    enlaces: [{ tipo: 'codigo', url: 'https://github.com/Kakuli0/simulador-incidencias' }],
  },
  {
    id: 'ies',
    titulo: { es: 'Web del IES Florencio Pintado', en: 'IES Florencio Pintado website' },
    contexto: { es: 'Proyecto final de DAW', en: 'Final project, web development degree' },
    periodo: '2026',
    resumen: {
      es: 'La web oficial de mi instituto, rediseñada entera y en uso.',
      en: 'My school\'s official website, fully redesigned and live.',
    },
    detalle: {
      es: [
        'Rediseño completo del portal del centro en WordPress, con desarrollo propio en PHP y JavaScript.',
        'Sistema de reserva y préstamo de carritos de portátiles con inicio de sesión.',
        'Paneles de administración para gestionar usuarios, reservas, edificios y equipos.',
        'Se trabajó la estructura de contenidos, la accesibilidad y el posicionamiento.',
      ],
      en: [
        'Complete redesign of the school portal in WordPress, with custom PHP and JavaScript development.',
        'Booking and loan system for laptop trolleys, with user login.',
        'Admin panels to manage users, bookings, buildings and devices.',
        'Content structure, accessibility and SEO were reworked.',
      ],
    },
    tecnologias: ['WordPress', 'PHP', 'JavaScript', 'HTML', 'CSS'],
    enlaces: [{ tipo: 'web', url: 'https://iesflorenciopintado.es/' }],
  },
  {
    id: 'betweenus',
    titulo: { es: 'Between Us', en: 'Between Us' },
    contexto: { es: 'Proyecto final de DAM', en: 'Final project, cross-platform development degree' },
    periodo: '2025',
    resumen: {
      es: 'Juego multijugador online y asimétrico hecho en Unity.',
      en: 'An asymmetric online multiplayer game made in Unity.',
    },
    detalle: {
      es: [
        'Un grupo de supervivientes coopera para completar misiones mientras otro jugador es una entidad sobrenatural con habilidades propias.',
        'Sincronización en red, misiones dinámicas, progresión y gestión de habilidades.',
        'El sonido forma parte del juego: oír a la entidad es una ventaja.',
      ],
      en: [
        'A group of survivors work together to complete missions while another player is a supernatural entity with its own abilities.',
        'Network sync, dynamic missions, progression and ability management.',
        'Sound is part of the gameplay: hearing the entity gives you an edge.',
      ],
    },
    tecnologias: ['Unity', 'C#', 'Multijugador'],
    enlaces: [{ tipo: 'video', url: 'https://youtu.be/RBPhkV9z5Co' }],
  },
  {
    id: 'tailorcv',
    titulo: { es: 'TailorCV', en: 'TailorCV' },
    contexto: { es: 'Proyecto personal, en desarrollo', en: 'Personal project, in progress' },
    periodo: '2026',
    resumen: {
      es: 'Genera un CV y una carta de presentación adaptados a cada oferta de empleo.',
      en: 'Generates a CV and cover letter tailored to each job posting.',
    },
    detalle: {
      es: [
        'Guardas tu perfil profesional una vez; pegas una oferta y la aplicación prepara el CV y la carta para ese puesto.',
        'Laravel con Breeze para la autenticación y SQLite con migraciones.',
        'La generación usa el SDK laravel/ai con Gemini, desde clases de servicio y agentes para que los controladores queden ligeros.',
      ],
      en: [
        'You save your professional profile once, paste a job posting, and the app prepares a CV and cover letter for that role.',
        'Laravel with Breeze for authentication and SQLite with migrations.',
        'Generation uses the laravel/ai SDK with Gemini, from service and agent classes so the controllers stay thin.',
      ],
    },
    tecnologias: ['Laravel', 'PHP', 'SQLite', 'Gemini API'],
    enlaces: [],
  },
  {
    id: 'hackathon',
    titulo: { es: 'Hackathon DigitIA', en: 'DigitIA Hackathon' },
    contexto: { es: 'Competición por equipos', en: 'Team competition' },
    periodo: '10/2024',
    resumen: {
      es: 'Equipo n.º 161, "Los Innovadores DAGIJ", con el reto "Restaurantes sin esperas".',
      en: 'Team no. 161, "Los Innovadores DAGIJ", on the "Restaurants without queues" challenge.',
    },
    detalle: {
      es: ['Dos días para pensar, prototipar y presentar una solución en equipo.'],
      en: ['Two days to come up with, prototype and pitch a solution as a team.'],
    },
    tecnologias: ['Prototipado', 'Trabajo en equipo'],
    enlaces: [],
  },
];

export const formacion = [
  {
    titulo: { es: 'Curso de Especialización en Inteligencia Artificial y Big Data', en: 'Specialisation Course in Artificial Intelligence and Big Data' },
    centro: 'IES Gran Capitán',
    lugar: 'Córdoba',
    periodo: '2026 – 2028',
    puntos: { es: [], en: [] },
  },
  {
    titulo: { es: 'CFGS Desarrollo de Aplicaciones Web (DAW)', en: 'Higher VET Degree in Web Application Development (DAW)' },
    centro: 'IES Florencio Pintado',
    lugar: 'Peñarroya-Pueblonuevo',
    periodo: '2025 – 2026',
    puntos: {
      es: ['Interfaces web (HTML, CSS), JavaScript en cliente y PHP en servidor.', 'Despliegue de aplicaciones y gestores de contenido (WordPress, Shopify).'],
      en: ['Web interfaces (HTML, CSS), client-side JavaScript and server-side PHP.', 'Application deployment and CMSs (WordPress, Shopify).'],
    },
  },
  {
    titulo: { es: 'CFGS Desarrollo de Aplicaciones Multiplataforma (DAM)', en: 'Higher VET Degree in Cross-Platform Application Development (DAM)' },
    centro: 'IES Florencio Pintado',
    lugar: 'Peñarroya-Pueblonuevo',
    periodo: '2023 – 2025',
    puntos: {
      es: ['Acceso a datos, servicios y procesos con Java.', 'Interfaces con Python y Qt; Android Studio y Unity.'],
      en: ['Data access, services and processes in Java.', 'Interfaces with Python and Qt; Android Studio and Unity.'],
    },
  },
  {
    titulo: { es: 'CFGM Sistemas Microinformáticos y Redes (SMR)', en: 'Intermediate VET Degree in Computer Systems and Networks (SMR)' },
    centro: 'IES Jerez y Caballero',
    lugar: 'Hinojosa del Duque',
    periodo: '2021 – 2023',
    puntos: { es: [], en: [] },
  },
];

export const cursos = [
  { año: '2025', titulo: { es: 'Flutter – Móvil: de cero a experto', en: 'Flutter – Mobile: zero to expert' }, centro: 'Udemy', horas: '50,5 h' },
  { año: '2025', titulo: { es: 'Dos motores, un juego: iniciación a Unity y Unreal Engine', en: 'Two engines, one game: intro to Unity and Unreal Engine' }, centro: 'Agencia Digital de Andalucía', horas: '60 h' },
  { año: '2023', titulo: { es: 'Creación de blogs y webs con WordPress', en: 'Building blogs and websites with WordPress' }, centro: 'Consorcio Fernando de los Ríos', horas: '40 h' },
  { año: '2022', titulo: { es: 'Iniciación a la programación', en: 'Introduction to programming' }, centro: 'Agencia Digital de Andalucía', horas: '30 h' },
  { año: '2019', titulo: { es: 'Inglés B1', en: 'English B1' }, centro: 'Kent School of English, Broadstairs (UK)', horas: '15 h' },
];

export const idiomas = [
  { nombre: { es: 'Español', en: 'Spanish' }, nivel: { es: 'nativo', en: 'native' } },
  { nombre: { es: 'Inglés', en: 'English' }, nivel: { es: 'B2', en: 'B2' } },
];

export const otrosDatos = {
  es: ['Carné de conducir B.'],
  en: ['Driving licence (category B).'],
};

// Habilidades agrupadas. En el juego, cada una es un objeto que se recoge en el almacén.
export const habilidades = [
  { grupo: 'backend', nombre: { es: 'Backend', en: 'Backend' }, items: ['PHP', 'Laravel', 'MySQL', 'API REST', 'Python', 'Java', 'Node.js'] },
  { grupo: 'frontend', nombre: { es: 'Frontend', en: 'Frontend' }, items: ['JavaScript', 'HTML', 'CSS', 'React', 'Tailwind CSS', 'Vite'] },
  { grupo: 'movil', nombre: { es: 'Móvil y videojuegos', en: 'Mobile and games' }, items: ['Flutter', 'Android Studio', 'Unity', 'C#', 'Unreal Engine', 'C++', 'Blender'] },
  { grupo: 'sistemas', nombre: { es: 'Sistemas y herramientas', en: 'Systems and tools' }, items: ['Git', 'WordPress', { es: 'Redes', en: 'Networking' }, { es: 'Montaje y reparación de equipos', en: 'Hardware repair' }, 'Gemini API'] },
];

/**
 * @author Alonso Coronado Alcalde
 * Devuelve el texto en el idioma pedido; si el valor no depende del idioma, lo devuelve tal cual.
 * @param {string|{es:any,en:any}} valor Texto o par { es, en }
 * @param {'es'|'en'} idioma Idioma activo
 * @returns {any} El texto traducido
 */
export function tr(valor, idioma) {
  if (valor && typeof valor === 'object' && !Array.isArray(valor) && 'es' in valor) {
    return valor[idioma] ?? valor.es;
  }
  return valor;
}
