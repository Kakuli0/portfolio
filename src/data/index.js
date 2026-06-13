export const personalInfo = {
  name: 'Alonso Coronado',
  role: 'Desarrollador Web Junior',
  email: 'acoronadoalcalde@gmail.com',
  phone: '+34 695 217 050',
  location: 'España',
  github: 'https://github.com/Kakuli0',
  linkedin: 'https://www.linkedin.com/in/alonso-coronado-alcalde-293361268/',
  bio: 'Me considero una persona con inquietudes y con ganas de aprender y emprender. Con buenas dotes para la comunicación y resolución de conflictos. Actualmente cursando el Grado Superior de Desarrollo de Aplicaciones Web, con experiencia práctica en proyectos reales.',
  cvUrl: '/Curriculum_AlonsoCoronado.pdf',
};

export const skills = [
  { name: 'HTML', category: 'Frontend' },
  { name: 'CSS', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'PHP', category: 'Backend' },
  { name: 'Laravel', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
  { name: 'API REST', category: 'Backend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Java', category: 'Backend' },
  { name: 'C#', category: 'Otros' },
  { name: 'C++', category: 'Otros' },
  { name: 'Unity', category: 'Otros' },
  { name: 'WordPress', category: 'Otros' },
  { name: 'MySQL', category: 'Otros' },
  { name: 'Git', category: 'Otros' },
  { name: 'Android Studio', category: 'Otros' },
  { name: 'Unreal Engine', category: 'Otros' },
];

export const projects = [
  {
    id: '01',
    title: 'Web IES Florencio Pintado',
    subtitle: 'TFG — DAW',
    period: 'Feb 2026 – Jun 2026',
    description:
      'Plataforma web institucional desarrollada con WordPress y desarrollo personalizado en PHP, JavaScript, HTML y CSS. Rediseño completo del sitio del centro educativo con sistema de autenticación, reserva de carritos de portátiles y paneles de administración para gestión de usuarios, edificios y equipos.',
    tags: ['WordPress', 'PHP', 'JavaScript', 'HTML', 'CSS'],
    demo: 'https://iesflorenciopintado.es/',
    github: null,
    featured: true,
  },
  {
    id: '02',
    title: 'Between Us',
    subtitle: 'TFG — DAM',
    period: 'Mar 2025 – Jun 2025',
    description:
      'Juego multijugador online desarrollado en Unity con C#. El jugador asume el rol de una entidad sobrenatural o de un grupo de supervivientes que cooperan para completar misiones. Experiencia asimétrica con tensión constante entre roles, mecánicas de habilidades y diseño de sonido estratégico.',
    tags: ['Unity', 'C#', 'Multijugador', 'Diseño de juego'],
    demo: 'https://youtu.be/RBPhkV9z5Co',
    github: null,
    featured: true,
  },
  {
    id: '03',
    title: 'Hackathon DigitIA',
    subtitle: 'Competición — Oct 2024',
    period: 'Oct 2024',
    description:
      'Participación en la Hackathon DigitIA formando parte del equipo n.º 161 "Los Innovadores DAGIJ". Reto propuesto: "Restaurantes sin esperas", desarrollando una solución innovadora bajo presión de tiempo real en equipo.',
    tags: ['Trabajo en equipo', 'Innovación', 'IA', 'Prototipado'],
    demo: null,
    github: null,
    featured: false,
  },
];

export const education = [
  {
    period: '2025 – 2026',
    title: 'CFGS Desarrollo de Aplicaciones Web (DAW)',
    institution: 'I.E.S Florencio Pintado',
    location: 'Peñarroya-Pueblonuevo, España',
    details: ['CSS, HTML', 'JavaScript', 'PHP', 'Despliegue de aplicaciones web', 'WordPress, Shopify'],
  },
  {
    period: '2023 – 2025',
    title: 'CFGS Desarrollo de Aplicaciones Multiplataforma (DAM)',
    institution: 'I.E.S Florencio Pintado',
    location: 'Peñarroya-Pueblonuevo, España',
    details: ['Java', 'Python, Qt, HTML, CSS', 'Android Studio', 'Unity'],
  },
  {
    period: '2021 – 2023',
    title: 'CFGM Sistemas Microinformáticos y Redes (SMR)',
    institution: 'I.E.S Jerez y Caballero',
    location: 'Hinojosa del Duque, España',
    details: [],
  },
  {
    period: '2017 – 2021',
    title: 'Educación Secundaria Obligatoria (ESO)',
    institution: 'I.E.S Padre Juan Ruiz',
    location: 'Hinojosa del Duque, España',
    details: [],
  },
];

export const courses = [
  {
    year: '2025',
    title: 'Dos motores, un juego: Unity y Unreal Engine',
    institution: 'Agencia Digital de Andalucía — Junta de Andalucía',
    hours: '60h',
  },
  {
    year: '2023',
    title: 'Creación de blogs y webs con WordPress',
    institution: 'Consorcio Fernando de los Ríos',
    hours: '40h',
  },
  {
    year: '2022',
    title: 'Iniciación a la Programación',
    institution: 'Agencia Digital de Andalucía — Junta de Andalucía',
    hours: '30h',
  },
  {
    year: '2019',
    title: 'Curso de Inglés B1',
    institution: 'Kent School of English, Broadstairs (Reino Unido)',
    hours: '15h',
  },
];

export const languages = [
  { name: 'Español', level: 'Nativo', percent: 100 },
  { name: 'Inglés', level: 'B2 — Usuario independiente', percent: 70 },
];
