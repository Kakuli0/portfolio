export const informacionPersonal = {
  nombre: 'Alonso Coronado Alcalde',
  rol: 'Full Stack Developer Junior',
  correo: 'acoronadoalcalde@gmail.com',
  ubicacion: 'España',
  github: 'https://github.com/Kakuli0',
  linkedin: 'https://www.linkedin.com/in/alonso-coronado-alcalde/',
  biografia: 'Me considero una persona con inquietudes y con ganas de aprender y emprender. Con buenas dotes para la comunicación y resolución de conflictos. Actualmente buscando trabajo, con experiencia en proyectos reales.',
  urlCv: '/Curriculum_AlonsoCoronado.pdf',
};

export const tecnologias = [
  { nombre: 'HTML', categoria: 'Frontend' },
  { nombre: 'CSS', categoria: 'Frontend' },
  { nombre: 'JavaScript', categoria: 'Frontend' },
  { nombre: 'Tailwind CSS', categoria: 'Frontend' },
  { nombre: 'React', categoria: 'Frontend' },
  { nombre: 'Vite', categoria: 'Frontend' },
  { nombre: 'PHP', categoria: 'Backend' },
  { nombre: 'Laravel', categoria: 'Backend' },
  { nombre: 'Python', categoria: 'Backend' },
  { nombre: 'API REST', categoria: 'Backend' },
  { nombre: 'Node.js', categoria: 'Backend' },
  { nombre: 'Java', categoria: 'Backend' },
  { nombre: 'C#', categoria: 'Otros' },
  { nombre: 'C++', categoria: 'Otros' },
  { nombre: 'Unity', categoria: 'Otros' },
  { nombre: 'WordPress', categoria: 'Otros' },
  { nombre: 'MySQL', categoria: 'Otros' },
  { nombre: 'Git', categoria: 'Otros' },
  { nombre: 'Android Studio', categoria: 'Otros' },
  { nombre: 'Unreal Engine', categoria: 'Otros' },
  { nombre: 'Blender', categoria: 'Otros' },
];

export const proyectos = [
  {
    id: '01',
    titulo: 'Web IES Florencio Pintado',
    subtitulo: 'TFG — DAW',
    periodo: 'Feb 2026 – Jun 2026',
    descripcion:
      'Plataforma web institucional desarrollada con WordPress y desarrollo personalizado en PHP, JavaScript, HTML y CSS. Rediseño completo del sitio del centro educativo con sistema de autenticación, reserva de carritos de portátiles y paneles de administración para gestión de usuarios, edificios y equipos.',
    etiquetas: ['WordPress', 'PHP', 'JavaScript', 'HTML', 'CSS'],
    demo: 'https://iesflorenciopintado.es/',
    github: null,
    destacado: true,
  },
  {
    id: '02',
    titulo: 'Between Us',
    subtitulo: 'TFG — DAM',
    periodo: 'Mar 2025 – Jun 2025',
    descripcion:
      'Juego multijugador online desarrollado en Unity con C#. El jugador asume el rol de una entidad sobrenatural o de un grupo de supervivientes que cooperan para completar misiones. Experiencia asimétrica con tensión constante entre roles, mecánicas de habilidades y diseño de sonido estratégico.',
    etiquetas: ['Unity', 'C#', 'Multijugador', 'Diseño de juego'],
    demo: 'https://youtu.be/RBPhkV9z5Co',
    github: null,
    destacado: true,
  },
  {
    id: '03',
    titulo: 'Hackathon DigitIA',
    subtitulo: 'Competición — Oct 2024',
    periodo: 'Oct 2024',
    descripcion:
      'Participación en la Hackathon DigitIA formando parte del equipo n.º 161 "Los Innovadores DAGIJ". Reto propuesto: "Restaurantes sin esperas", desarrollando una solución innovadora bajo presión de tiempo real en equipo.',
    etiquetas: ['Trabajo en equipo', 'Innovación', 'IA', 'Prototipado'],
    demo: null,
    github: null,
    destacado: false,
  },
];

export const educacion = [
  {
    periodo: '2025 – 2026',
    titulo: 'CFGS Desarrollo de Aplicaciones Web (DAW)',
    institucion: 'I.E.S Florencio Pintado',
    ubicacion: 'Peñarroya-Pueblonuevo, España',
    detalles: ['CSS, HTML', 'JavaScript', 'PHP', 'Despliegue de aplicaciones web', 'WordPress, Shopify'],
  },
  {
    periodo: '2023 – 2025',
    titulo: 'CFGS Desarrollo de Aplicaciones Multiplataforma (DAM)',
    institucion: 'I.E.S Florencio Pintado',
    ubicacion: 'Peñarroya-Pueblonuevo, España',
    detalles: ['Java', 'Python, Qt, HTML, CSS', 'Android Studio', 'Unity'],
  },
  {
    periodo: '2021 – 2023',
    titulo: 'CFGM Sistemas Microinformáticos y Redes (SMR)',
    institucion: 'I.E.S Jerez y Caballero',
    ubicacion: 'Hinojosa del Duque, España',
    detalles: [],
  },
  {
    periodo: '2017 – 2021',
    titulo: 'Educación Secundaria Obligatoria (ESO)',
    institucion: 'I.E.S Padre Juan Ruiz',
    ubicacion: 'Hinojosa del Duque, España',
    detalles: [],
  },
];

export const cursos = [
  {
    año: '2025',
    titulo: 'Dos motores, un juego: Unity y Unreal Engine',
    institucion: 'Agencia Digital de Andalucía — Junta de Andalucía',
    horas: '60h',
  },
  {
    año: '2023',
    titulo: 'Creación de blogs y webs con WordPress',
    institucion: 'Consorcio Fernando de los Ríos',
    horas: '40h',
  },
  {
    año: '2022',
    titulo: 'Iniciación a la Programación',
    institucion: 'Agencia Digital de Andalucía — Junta de Andalucía',
    horas: '30h',
  },
  {
    año: '2019',
    titulo: 'Curso de Inglés B1',
    institucion: 'Kent School of English, Broadstairs (Reino Unido)',
    horas: '15h',
  },
];

export const idiomas = [
  { nombre: 'Español', nivel: 'Nativo', porcentaje: 100 },
  { nombre: 'Inglés', nivel: 'B2 — Usuario independiente', porcentaje: 70 },
];
