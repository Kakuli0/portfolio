/**
 * @author Alonso Coronado Alcalde
 * Ventanilla de soporte: el juego que hace de portada del portfolio.
 * Eres el técnico de la ventanilla de un ayuntamiento y atiendes a seis vecinos;
 * cada caso resuelto deja en el tablón un informe con una parte del CV.
 * JavaScript sin dependencias: la escena se dibuja en <canvas> y los papeles son HTML.
 */

import '@fontsource/departure-mono';
import '@fontsource/jersey-10';
import './ventanilla.css';
import SP from './sprites.json';
import RETRATO from '../assets/foto1.png';
import { persona, experiencia, proyectos, formacion, cursos, idiomas, otrosDatos, habilidades, tr } from '../data/perfil';

// Los enlaces antiguos a …/#cv llevan al CV en una página
const irAlCv = () => { if (location.hash === '#cv') location.replace('cv.html'); };
irAlCv();
addEventListener('hashchange', irAlCv);

/* ── Idioma (el mismo que elige el CV en una página) ──────── */
function idiomaInicial() {
  try {
    const guardado = localStorage.getItem('idioma');
    if (guardado === 'es' || guardado === 'en') return guardado;
  } catch { /* sin almacenamiento */ }
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
}
const IDIOMA = idiomaInicial();
const L = (es, en) => (IDIOMA === 'en' ? en : es);
const PDF = L('./Curriculum_AlonsoCoronado.pdf', './Curriculum_AlonsoCoronado_EN.pdf');

// Textos fijos de la página (cabecera, barra de abajo y aviso de girar el móvil)
const TEXTOS_UI = {
  titulo: L('Ventanilla de soporte', 'Support desk'),
  subtitulo: L('Alonso Coronado, técnico de guardia', 'Alonso Coronado, technician on duty'),
  cv: L('CV en una página', 'One-page CV'),
  ficha: L('Mi acreditación', 'My ID badge'),
  tutorial: L('Cómo se juega', 'How to play'),
  idioma: L('EN', 'ES'),
  idiomaNombre: L('Cambiar a inglés', 'Cambiar a español'),
  escalar: L('Escalar a Alonso', 'Escalate to Alonso'),
  cvCorto: 'CV',
  fichaCorto: 'ID',
  girarTitulo: L('Gira el móvil', 'Turn your phone'),
  girarTexto: L('La ventanilla se juega en horizontal. Si solo quieres leer el CV, no hace falta girar nada.', 'The support desk is played in landscape. If you just want to read the CV, no need to turn anything.'),
  girarCv: L('Ver el CV', 'See the CV'),
  girarJugar: L('Jugar igualmente', 'Play anyway'),
};
function traducirInterfaz() {
  document.documentElement.lang = IDIOMA;
  document.title = `Alonso Coronado Alcalde | ${TEXTOS_UI.titulo}`;
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = TEXTOS_UI[el.dataset.t]; });
  document.querySelectorAll('[data-accion="idioma"]').forEach((el) => el.setAttribute('aria-label', TEXTOS_UI.idiomaNombre));
}

/** Cuenta un evento en GoatCounter (si el contador ha cargado; si no, no pasa nada). */
function contar(path, title) {
  try { window.goatcounter?.count?.({ path, title, event: true }); } catch { /* sin contador */ }
}

/* ── Sprites, paleta y datos ──────────────────────────────── */
const PAL = SP.pal;
const C = {
  ink:'#231f2a', pared:'#46505b', paredO:'#3a424c', paredC:'#56626d',
  sala:'#8fa39a', salaO:'#77897f', suelo:'#6a5d4f', alu:'#a7b0b5', aluO:'#6c757b',
  mostr:'#8a8f93', mostrO:'#6b7074', mostrC:'#a3a8ab', mesa:'#7a5238', mesaO:'#603f2b', mesaC:'#8f6347',
  beige:'#cfc19f', beigeO:'#a8996f', beigeC:'#e4d9bd', crtO:'#13261c', crt:'#1d3a2b', rojo:'#c8433a', rojoO:'#8f2a25',
  amarillo:'#f1cd6a', metal:'#5a5f66', metalC:'#7d838a', verde:'#4f9a5c', led:'#ff5b4a', corcho:'#b0804f', corchoO:'#8d6239'
};
const CORREO = 'acoronadoalcalde@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/alonso-coronado-alcalde/';
const GITHUB = 'https://github.com/Kakuli0';

const etq = (l) => l.map((t) => `<span class="etq">${t}</span>`).join('');

const lienzo = document.getElementById('lienzo'), ctx = lienzo.getContext('2d');
const arriba = document.getElementById('arriba'), actx = arriba.getContext('2d');
const escena = document.getElementById('escena'), marco = document.getElementById('marco');
const capa = document.getElementById('capa'), crt = document.getElementById('crt');
const pantallaEl = document.getElementById('pantalla'), pista = document.getElementById('pista');
const velo = document.getElementById('velo'), hoja = document.getElementById('hoja');
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Estado ───────────────────────────────────────────────── */
const E = {
  fase: 'espera', indice: 0, vecinoX: -80, vecinoVisible: false, herramienta: null,
  raton: {x: 0, y: 0, dentro: false}, sonido: true, escala: 1, t: 0, caso: null, parte: null, informe: null, s: {}
};

/* ── Sonido ───────────────────────────────────────────────── */
let audio = null;
function pitido(f = 660, dur = 0.08, tipo = 'square', vol = 0.05) {
  if (!E.sonido) return;
  try {
    audio = audio || new AudioContext();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = tipo; o.frequency.value = f; g.gain.value = vol;
    o.connect(g); g.connect(audio.destination);
    o.start(); g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur); o.stop(audio.currentTime + dur);
  } catch { /* sin audio */ }
}

/* ── Escalado ─────────────────────────────────────────────── */
function ajustar() {
  const r = marco.getBoundingClientRect();
  const bruto = Math.min(r.width / 480, r.height / 270);
  // Escala entera o de medio en medio en pantallas grandes (píxel nítido); en móviles se aprovecha todo el sitio
  const s = bruto >= 2 ? Math.floor(bruto * 2) / 2 : bruto;
  E.escala = s;
  escena.style.transform = `scale(${s})`;
  escena.style.left = `${(r.width - 480 * s) / 2}px`;
  escena.style.top = `${(r.height - 270 * s) / 2}px`;
}
const ro = new ResizeObserver(ajustar); ro.observe(marco);
function aBase(ev) { const r = escena.getBoundingClientRect(); return {x: (ev.clientX - r.left) / E.escala, y: (ev.clientY - r.top) / E.escala}; }

/* ── Primitivas de dibujo ─────────────────────────────────── */
function R(x, y, w, h, c, g = ctx) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }
function trama(x, y, w, h, c, paso = 2) { ctx.fillStyle = c; for (let j = 0; j < h; j++) for (let i = j % 2; i < w; i += paso) ctx.fillRect(x + i, y + j, 1, 1); }
function sprite(filas, x, y, esc = 1) {
  for (let j = 0; j < filas.length; j++) for (let i = 0; i < filas[j].length; i++) {
    const c = filas[j][i]; if (c === '.') continue;
    ctx.fillStyle = PAL[c]; ctx.fillRect(Math.round(x) + i * esc, Math.round(y) + j * esc, esc, esc);
  }
}
function texto(t, x, y, c, tam = 11, g = ctx) { g.fillStyle = c; g.font = `${tam}px "Departure Mono"`; g.textBaseline = 'top'; g.fillText(t, x, y); }
const dentro = (p, z) => p.x >= z.x && p.x < z.x + z.w && p.y >= z.y && p.y < z.y + z.h;

/* ── Zonas fijas ──────────────────────────────────────────── */
const Z = {
  timbre: {x: 326, y: 120, w: 22, h: 16},
  destornillador: {x: 166, y: 230, w: 40, h: 16},
  tester: {x: 206, y: 226, w: 24, h: 34},
  pieza: {x: 232, y: 230, w: 40, h: 30},
  sello: {x: 320, y: 222, w: 22, h: 40},
  acreditacion: {x: 352, y: 222, w: 34, h: 42},
  objeto: {x: 266, y: 128, w: 96, h: 90}
};
const HUECOS = [[18, 29], [58, 29], [98, 29], [18, 64], [58, 64], [98, 64]];

/* ── Informes: se montan con los datos de perfil.js (los mismos del CV en una página) ── */
const t = (v) => tr(v, IDIOMA);
const lista = (items) => (items.length ? `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>` : '');
const ETQ_CAJA = L('Herramientas añadidas a tu caja', 'Tools added to your kit');
const cajaHerramientas = (l) => `<p class="lbl">${ETQ_CAJA}</p><p>${etq(l)}</p>`;
const ENLACE = { codigo: L('Ver el código en GitHub', 'View the code on GitHub'), web: L('Visitar la web', 'Visit the website'), video: L('Ver el vídeo', 'Watch the video') };

function bloqueExperiencia(i) {
  const e = experiencia[i];
  return `<h3>${t(e.puesto)}</h3>
    <p>${e.empresa}${e.lugar ? `, ${t(e.lugar)}` : ''}. <span class="lbl">${t(e.periodo)}</span></p>${lista(t(e.puntos))}`;
}
function bloqueProyecto(id) {
  const p = proyectos.find((x) => x.id === id);
  return `<h3>${t(p.titulo)}</h3>
    <p class="lbl">${t(p.contexto)}, ${p.periodo}</p><p>${t(p.resumen)}</p>${lista(t(p.detalle))}
    ${p.enlaces.map((e) => `<p><a href="${e.url}" target="_blank" rel="noreferrer">${ENLACE[e.tipo]}</a></p>`).join('')}`;
}
function bloqueFormacion(i) {
  const f = formacion[i];
  return `<h3>${t(f.titulo)}</h3><p>${f.centro}, ${f.lugar}. <span class="lbl">${f.periodo}</span></p>${lista(t(f.puntos))}`;
}

/* ══ CASOS: cada vecino, su parte, su minijuego y su informe ══ */
const CASOS = [
  {
    sprite: 'BIBLIO', pieza: 'fuente',
    parte: {num: '001', de: L('Biblioteca municipal', 'Town library'), corto: L('no enciende', 'won\'t turn on'), largo: L('«No enciende. Ni luces. Le he dado al botón tres veces, por si acaso.»', '"It won\'t turn on. No lights at all. I pressed the button three times, just in case."'), prioridad: L('alta (según la solicitante)', 'high (according to the requester)')},
    llegada: [L('Buenas. El ordenador de la biblioteca no enciende.', 'Hello. The library computer won\'t turn on.'), L('Le he dado al botón tres veces, por si acaso.', 'I pressed the button three times, just in case.'), L('Se lo he traído, que pesa poco.', 'I brought it with me. It\'s not that heavy.')],
    pista: L('Coge el destornillador de la bandeja y abre la caja del ordenador.', 'Take the screwdriver from the tray and open the computer case.'),
    exito: L('¡Anda, si enciende!', 'Oh, it turns on!'), pregunta: L('Oiga, ¿y usted quién es? Que no le había visto nunca por aquí.', 'Excuse me, who are you? I\'ve never seen you around here.'),
    despedida: L('Muchas gracias. Le mando al concejal, que dice que no tiene internet.', 'Thank you so much. I\'ll send the councillor in, he says he has no internet.'),
    nota: [L('TIC', 'IT'), L('Ayto.', 'Town')],
    informe: () => `<h2>${L('Informe 001: técnico TIC', 'Report 001: IT technician')}</h2>${bloqueExperiencia(0)}${cajaHerramientas([L('Hardware', 'Hardware'), L('Reparación de equipos', 'Computer repair'), 'WordPress'])}`,
    dibujar(s) {
      const {x, y} = {x: 272, y: 128};
      R(x + 4, y + 86, 52, 4, 'rgba(0,0,0,.3)');
      R(x, y, 52, 88, C.beige); R(x, y, 52, 2, C.beigeC); R(x + 50, y, 2, 88, C.beigeO);
      if (!s.abierta) {
        R(x + 6, y + 8, 40, 9, C.beigeO); R(x + 6, y + 20, 40, 9, C.beigeO); R(x + 8, y + 11, 22, 2, '#6f6550');
        R(x + 20, y + 60, 12, 12, C.beigeO); R(x + 22, y + 62, 8, 8, '#d9cdb0'); R(x + 36, y + 64, 4, 3, s.hecho ? C.verde : '#4a4436');
        for (let i = 0; i < 5; i++) R(x + 8, y + 40 + i * 3, 36, 1, C.beigeO);
      } else {
        R(x + 4, y + 4, 44, 80, '#2c3a2f');
        R(x + 5, y + 6, 42, 18, s.hecho ? '#3d4a58' : '#4a4a4a'); texto('PSU', x + 16, y + 9, '#c9c9c9');
        for (let i = 0; i < 4; i++) R(x + 12 + i * 6, y + 34, 3, 14, '#3f7d4b');
        R(x + 11, y + 56, 30, 14, '#7c8288'); R(x + 13, y + 58, 26, 2, '#a3a9ae'); R(x + 8, y + 76, 36, 2, '#c9a04a');
      }
      R(x + 52, y + 74, 10, 2, '#1d1b20'); R(x + 62, y + 74, 2, 10, '#1d1b20'); R(x + 62, y + 84, 22, 2, '#1d1b20');
    },
    usar(h, p, s) {
      const psu = {x: 277, y: 134, w: 42, h: 18}, ram = {x: 283, y: 160, w: 30, h: 16}, disco = {x: 283, y: 184, w: 30, h: 16};
      if (!dentro(p, {x: 272, y: 128, w: 52, h: 88})) return false;
      if (!h) { decir(L('Ese es. Pesa más de lo que parece.', 'That\'s the one. Heavier than it looks.')); return true; }
      if (!s.abierta) {
        if (h === 'destornillador') { s.abierta = true; anotar(L('Caja abierta.', 'Case open.')); pitido(300, 0.1, 'sawtooth', 0.03); decirPista(L('Mide con el tester qué pieza no recibe corriente.', 'Use the tester to find the part that gets no power.')); }
        else decirPista(L('Primero habrá que abrir la caja.', 'You need to open the case first.'));
        return true;
      }
      if (h === 'tester') {
        if (dentro(p, psu)) { if (!s.medida) { s.medida = true; anotar(L('Fuente: 0 V.', 'PSU: 0 V.'), L('Fuente de alimentación: 0 V. Quemada.', 'Power supply: 0 V. Burnt out.')); decirPista(L('Coge la fuente nueva (ATX) de la bandeja y ponla en su sitio.', 'Take the new power supply (ATX) from the tray and fit it.')); } }
        else if (dentro(p, ram)) anotar(L('RAM: bien.', 'RAM: OK.'), L('Memoria RAM: correcta.', 'RAM: working.'));
        else if (dentro(p, disco)) anotar(L('Disco: bien.', 'Disk: OK.'), L('Disco duro: correcto.', 'Hard drive: working.'));
        else decirPista(L('Mide la fuente (PSU), la RAM o el disco.', 'Test the power supply (PSU), the RAM or the disk.'));
        return true;
      }
      if (h === 'pieza') {
        if (!s.medida) { decir(L('¿Ya va a cambiar piezas sin mirar? Mi cuñado hace eso.', 'Swapping parts without checking? My brother-in-law does that.')); return true; }
        s.hecho = true; s.abierta = false; anotar(L('Fuente cambiada. Arranca.', 'PSU replaced. It boots.'), L('Fuente sustituida. El equipo arranca.', 'Power supply replaced. The computer boots.')); soltar(); resuelto(); return true;
      }
      if (h === 'destornillador') { decirPista(L('La caja ya está abierta.', 'The case is already open.')); return true; }
      return false;
    },
    auto(s) { s.abierta = false; s.medida = true; s.hecho = true; anotar(L('Fuente cambiada. Arranca.', 'PSU replaced. It boots.'), L('Fuente de alimentación sin corriente. Sustituida. El equipo arranca.', 'Power supply dead. Replaced. The computer boots.')); }
  },
  {
    sprite: 'CONCEJAL', pieza: 'crimpadora',
    parte: {num: '002', de: L('Concejalía de Festejos', 'Festivities councillor'), corto: L('sin internet', 'no internet'), largo: L('«El router tiene lucecitas, pero a mi despacho no llega nada. Mañana tengo que mandar el programa de la feria.»', '"The router has little lights on, but nothing reaches my office. I have to send out the fair programme tomorrow."'), prioridad: L('urgentísima (según el solicitante)', 'extremely urgent (according to the requester)')},
    llegada: [L('Buenas tardes. Concejal de Festejos.', 'Good afternoon. Councillor for Festivities.'), L('En mi despacho no hay internet y mañana mando el programa de la feria.', 'My office has no internet and I send the fair programme tomorrow.'), L('Le traigo el cable. Me han dicho que es cosa del cable.', 'I brought the cable. They told me it\'s the cable.')],
    pista: L('Prueba el extremo del cable azul con el tester.', 'Test the end of the blue cable with the tester.'),
    exito: L('¡Ya me carga el correo! Bueno, me cargará en el despacho.', 'My email loads! Well, it will in my office.'), pregunta: L('¿Y dónde aprendió usted esto de los cables?', 'And where did you learn all this cable stuff?'),
    despedida: L('Le mando a un chaval del instituto que estaba en la puerta.', 'I\'ll send in a school kid who was waiting at the door.'),
    nota: [L('Redes', 'Net'), 'SMR'],
    informe: () => `<h2>${L('Informe 002: sistemas y redes', 'Report 002: systems and networks')}</h2>${bloqueExperiencia(3)}${bloqueFormacion(3)}${cajaHerramientas([L('Redes', 'Networking'), L('Configuración de equipos', 'Computer setup')])}`,
    dibujar(s) {
      R(268, 150, 92, 22, '#2b2d33'); R(268, 150, 92, 2, '#4a4d55');
      for (let i = 0; i < 4; i++) {
        const x = 274 + i * 21;
        R(x, 162, 12, 8, '#111'); R(x + 1, 157, 3, 3, i === 2 ? (s.hecho ? C.verde : '#3a3a3a') : C.verde);
        if (i !== 2) R(x + 4, 170, 4, 22 + i * 3, ['#e0b84a', '#c8433a', '', '#7cc6f2'][i]);
      }
      R(311, 174, 22, 9, '#e8dcc0'); texto(L('DSP', 'OFF'), 312, 173, '#2b2630', 8);
      if (s.hecho) { R(318, 170, 4, 28, '#3f7ad0'); R(300, 196, 22, 4, '#3f7ad0'); }
      else { R(268, 200, 34, 4, '#3f7ad0'); R(300, 196, 12, 10, s.crimpado ? '#d8e6ee' : '#8b8e96'); if (!s.crimpado) { R(304, 198, 2, 6, '#3a3a3a'); R(308, 200, 3, 2, '#3a3a3a'); } }
      R(240, 200, 30, 4, '#3f7ad0');
    },
    usar(h, p, s) {
      const extremo = {x: 296, y: 192, w: 20, h: 16};
      const puerto = (i) => ({x: 272 + i * 21, y: 154, w: 16, h: 18});
      if (dentro(p, extremo) && !s.hecho) {
        if (h === 'tester') { if (!s.probado) { s.probado = true; anotar(L('Conector roto.', 'Broken plug.'), L('Cable probado: el conector RJ45 está roto.', 'Cable tested: the RJ45 plug is broken.')); decirPista(L('Pon un conector nuevo con la crimpadora de la bandeja.', 'Fit a new plug with the crimping tool from the tray.')); } return true; }
        if (h === 'pieza') {
          if (!s.probado) { decir(L('Hombre, pruébelo primero, que esto lo pagamos todos.', 'Test it first, would you? We all pay for this.')); return true; }
          if (!s.crimpado) { s.crimpado = true; anotar(L('Conector nuevo.', 'New plug.'), L('Conector RJ45 nuevo crimpado.', 'New RJ45 plug crimped.')); soltar(); decirPista(L('Ahora conecta el cable al puerto de su despacho: toca ese puerto.', 'Now plug the cable into his office port: tap that port.')); }
          return true;
        }
        if (!h) { decir(s.crimpado ? L('Eso, eso, enchúfelo.', 'That\'s it, plug it in.') : L('Ese cable lo puso mi primo.', 'My cousin installed that cable.')); return true; }
      }
      for (let i = 0; i < 4; i++) if (dentro(p, puerto(i))) {
        if (!s.crimpado) { decirPista(L('Antes hay que arreglar el conector del cable.', 'Fix the cable\'s plug first.')); return true; }
        if (h) { decirPista(L('Suelta la herramienta: el cable se enchufa a mano.', 'Put the tool down: the cable goes in by hand.')); return true; }
        if (i !== 2) { decir([L('Ese es el de la impresora de Secretaría.', 'That one is the front office printer.'), L('Ese es el del alcalde. Ni se le ocurra.', 'That one is the mayor\'s. Don\'t even think about it.'), '', L('Ese va a la cafetera. No pregunte.', 'That one goes to the coffee machine. Don\'t ask.')][i]); return true; }
        s.hecho = true; anotar(L('Conectado: hay red.', 'Connected: network up.'), L('Cable conectado al puerto del despacho. Hay conexión.', 'Cable plugged into the office port. Connection is back.')); resuelto(); return true;
      }
      return false;
    },
    auto(s) { s.probado = s.crimpado = s.hecho = true; anotar(L('Conectado: hay red.', 'Connected: network up.'), L('Conector RJ45 roto; crimpado uno nuevo y conectado al puerto del despacho.', 'Broken RJ45 plug; crimped a new one and plugged it into the office port.')); }
  },
  {
    sprite: 'ALUMNO',
    parte: {num: '003', de: L('Alumno de 2º de bachillerato', 'Sixth-form student'), corto: L('no deja reservar', 'can\'t book'), largo: L('«La web del insti dice que no quedan portátiles y el carrito está lleno. Lo he visto yo.»', '"The school website says there are no laptops left, but the trolley is full. I\'ve seen it."'), prioridad: L('media (examen el jueves)', 'medium (exam on Thursday)')},
    llegada: [L('Hola. Vengo del Florencio Pintado.', 'Hi. I\'m from Florencio Pintado school.'), L('La web no me deja reservar un portátil. Dice que no quedan, y el carrito está lleno.', 'The website won\'t let me book a laptop. It says there are none left, and the trolley is full.'), L('La de informática dice que la web la hiciste tú.', 'The IT teacher says you made the website.')],
    pista: L('Toca el portátil para abrir el código de las reservas.', 'Tap the laptop to open the booking code.'),
    exito: L('¡Reservado! Carrito 2, portátil 14.', 'Booked! Trolley 2, laptop 14.'), pregunta: L('Oye, ¿y tú dónde estudiaste?', 'Hey, where did you study?'),
    despedida: L('Ahí fuera hay una señora con cascos que dice que es de una teleco.', 'There\'s a lady with a headset outside who says she\'s from a telecoms company.'),
    nota: ['Web', 'IES'],
    informe: () => `<h2>${L('Informe 003: web del IES', 'Report 003: school website')}</h2>${bloqueProyecto('ies')}${bloqueFormacion(1)}${cajaHerramientas(['PHP', 'JavaScript', 'HTML', 'CSS'])}`,
    dibujar(s) {
      R(274, 152, 76, 48, '#2b2d33'); R(278, 156, 68, 40, s.hecho ? '#1d3a2b' : '#3a1d1d');
      texto(s.hecho ? L('RESERVA OK', 'BOOKED') : 'ERROR', 282, 170, s.hecho ? '#86d49c' : '#ff8a7a');
      R(268, 200, 88, 10, '#4a4d55'); R(268, 200, 88, 2, '#6c707a'); R(300, 204, 24, 3, '#2b2d33');
      R(338, 186, 14, 10, '#e0b84a'); texto('IES', 338, 186, '#2b2630', 8);
    },
    usar(h, p, s) {
      if (!dentro(p, {x: 268, y: 150, w: 90, h: 62})) return false;
      if (h) { decirPista(L('Para esto no hace falta herramienta: toca el portátil con la mano.', 'No tool needed here: tap the laptop by hand.')); return true; }
      abrirPantalla(L('reservas.php: toca la línea con el fallo', 'reservas.php: tap the line with the bug'), (el) => {
        const lineas = ['$libres = contarPortatiles($carrito);', 'if ($libres >= 0) {', "  return error('Sin portátiles');", '}', 'crearReserva($alumno, $carrito);'];
        el.innerHTML += lineas.map((l, i) => `<button class="linea" data-i="${i}">${String(i + 1).padStart(2, ' ')}  ${l.replace(/</g, '&lt;')}</button>`).join('') + '<p id="msgCodigo"></p>';
        el.querySelectorAll('.linea').forEach((b) => b.onclick = () => {
          const msg = el.querySelector('#msgCodigo');
          if (b.dataset.i !== '1') { msg.className = 'mal'; msg.textContent = L('Esa línea está bien. Fíjate en la condición.', 'That line is fine. Look at the condition.'); pitido(180, 0.08); return; }
          b.textContent = ' 2  if ($libres <= 0) {'; b.classList.add('ok');
          msg.className = 'ok'; msg.textContent = L('Estaba al revés: con cero portátiles o más, siempre decía que no quedaba ninguno.', 'It was the wrong way round: with zero or more laptops it always said there were none left.');
          s.hecho = true; anotar(L('Condición corregida.', 'Condition fixed.'), L('Error en reservas.php: la condición estaba invertida (>= 0). Corregida a <= 0.', 'Bug in reservas.php: the condition was inverted (>= 0). Fixed to <= 0.'));
          setTimeout(() => { cerrarPantalla(); resuelto(); }, reducido ? 50 : 1600);
        });
      });
      return true;
    },
    auto(s) { s.hecho = true; anotar(L('Condición corregida.', 'Condition fixed.'), L('Error en reservas.php: la condición estaba invertida (>= 0). Corregida a <= 0.', 'Bug in reservas.php: the condition was inverted (>= 0). Fixed to <= 0.')); }
  },
  {
    sprite: 'FORMADORA',
    parte: {num: '004', de: L('Formación, operadora de telecomunicaciones', 'Training, telecoms operator'), corto: L('formar técnicos', 'train technicians'), largo: L('«Necesito que mis técnicos practiquen llamadas difíciles sin quemar clientes de verdad.»', '"I need my technicians to practise difficult calls without burning real customers."'), prioridad: L('alta', 'high')},
    llegada: [L('Hola, vengo de una operadora de telecomunicaciones.', 'Hello, I\'m from a telecoms operator.'), L('Mis técnicos nuevos tienen que practicar llamadas difíciles.', 'My new technicians need to practise difficult calls.'), L('Me han dicho que tiene un simulador. ¿Me lo enseña?', 'I hear you have a simulator. Can you show me?')],
    pista: L('Toca el teléfono para atender una llamada simulada.', 'Tap the phone to take a simulated call.'),
    exito: L('¡Es justo lo que buscaba! ¿Y la nota la pone la IA?', 'Just what I was looking for! And the AI gives the grade?'), pregunta: L('¿Esto lo ha hecho usted solo?', 'Did you build this yourself?'),
    despedida: L('Le dejo con un chaval que lleva media hora resoplando.', 'I\'ll leave you with a kid who\'s been huffing for half an hour.'),
    nota: [L('Simul.', 'Simul.'), 'PTV'],
    informe: () => `<h2>${L('Informe 004: Simulador de Incidencias', 'Report 004: Incident Simulator')}</h2>${bloqueProyecto('simulador')}${bloqueExperiencia(1)}${cajaHerramientas(['Laravel 12', 'MySQL', 'API REST', 'Gemini API', 'Python', 'Vosk'])}`,
    dibujar(s) {
      R(284, 176, 56, 30, '#3b3e45'); R(284, 176, 56, 2, '#5a5e66'); R(288, 170, 48, 8, '#2b2d33');
      for (let i = 0; i < 9; i++) R(304 + (i % 3) * 8, 182 + Math.floor(i / 3) * 7, 5, 4, '#8b8e96');
      R(290, 184, 8, 4, s.hecho ? C.verde : (Math.floor(E.t / 300) % 2 ? C.led : '#5a2a26'));
      R(340, 190, 12, 2, '#1d1b20'); R(352, 190, 2, 14, '#1d1b20');
      R(270, 150, 22, 6, '#4a4d55'); R(268, 154, 6, 12, '#2b2d33'); R(288, 154, 6, 12, '#2b2d33');
    },
    usar(h, p, s) {
      if (!dentro(p, {x: 266, y: 146, w: 92, h: 66})) return false;
      if (h) { decirPista(L('El teléfono se coge con la mano: suelta la herramienta.', 'Pick up the phone by hand: put the tool down.')); return true; }
      const rondas = [
        {c: L('Llevo tres días sin fibra y nadie me llama.', 'I\'ve had no fibre for three days and nobody calls me back.'), o: [L('Reinicie el router y ya.', 'Just restart the router.'), L('Lo siento. ¿Me da la dirección para revisar la línea?', 'Sorry about that. Could I have your address to check the line?'), L('Eso es de otro departamento.', 'That\'s another department.')], b: 1},
        {c: L('Calle Real, 12. Y la luz del router está en rojo.', '12 Real Street. And the router light is red.'), o: [L('Se le ha roto. Cómprese otro.', 'It\'s broken. Buy a new one.'), L('Hay una avería en su zona. Abro incidencia y le llamo al resolverla.', 'There\'s a fault in your area. I\'ll open a ticket and call you when it\'s fixed.'), L('Desenchúfelo y enchúfelo.', 'Unplug it and plug it back in.')], b: 1}
      ];
      let r = 0;
      const pintar = (el) => {
        const ronda = rondas[r];
        el.innerHTML = `<h4><span>${L('Simulador de incidencias', 'Incident simulator')}</span><span>${L('cliente simulado por IA', 'AI-simulated customer')}</span></h4>` +
          `<p>${L('Cliente', 'Customer')}: «${ronda.c}»</p>` + ronda.o.map((o, i) => `<button data-i="${i}">${String.fromCharCode(65 + i)}) ${o}</button>`).join('') + '<p id="msgSim"></p>';
        el.querySelectorAll('button[data-i]').forEach((b) => b.onclick = () => {
          const msg = el.querySelector('#msgSim');
          if (Number(b.dataset.i) !== ronda.b) { msg.className = 'mal'; msg.textContent = L('La IA anota: el cliente se enfada (-3). Prueba otra respuesta.', 'The AI notes: the customer gets angry (-3). Try another answer.'); pitido(180, 0.08); return; }
          pitido(880, 0.05); r++;
          if (r < rondas.length) { pintar(el); return; }
          el.innerHTML = `<h4><span>${L('Corrección de la IA', 'AI marking')}</span><span>9,5 / 10</span></h4><p class="ok">${L('Empatía: alta. Diagnóstico: correcto. Compromiso con el cliente: sí.', 'Empathy: high. Diagnosis: correct. Follow-up promised: yes.')}</p>`;
          s.hecho = true; anotar(L('Llamada: 9,5/10.', 'Call: 9.5/10.'), L('Llamada simulada atendida. Nota de la IA: 9,5 / 10.', 'Simulated call handled. AI grade: 9.5 / 10.'));
          setTimeout(() => { cerrarPantalla(); resuelto(); }, reducido ? 50 : 1800);
        });
        anadirCerrar(el);
      };
      abrirPantalla('', pintar);
      return true;
    },
    auto(s) { s.hecho = true; anotar(L('Llamada: 9,5/10.', 'Call: 9.5/10.'), L('Llamada simulada atendida. Nota de la IA: 9,5 / 10.', 'Simulated call handled. AI grade: 9.5 / 10.')); }
  },
  {
    sprite: 'GAMER',
    parte: {num: '005', de: L('Vecino (jugador online)', 'Neighbour (online gamer)'), corto: L('el juego va a tirones', 'the game stutters'), largo: L('«En el multijugador me matan antes de verlos. Y no es que sea malo.»', '"In multiplayer they kill me before I see them. And it\'s not that I\'m bad."'), prioridad: L('máxima (según el solicitante)', 'top (according to the requester)')},
    llegada: [L('Ey. Mi juego online va a tirones.', 'Hey. My online game keeps stuttering.'), L('Me matan antes de que aparezcan en pantalla. Y no es que sea malo, eh.', 'I get killed before they even show up on screen. And I\'m not bad, OK?'), L('Es de Unity, de supervivientes contra una entidad.', 'It\'s a Unity game, survivors against an entity.')],
    pista: L('Toca el portátil para sincronizar la partida.', 'Tap the laptop to resync the match.'),
    exito: L('¡Ahora los veo venir! Bueno, a la entidad no, que es invisible.', 'Now I see them coming! Well, not the entity, it\'s invisible.'), pregunta: L('Oye, ¿este juego lo has hecho tú?', 'Wait, did you make this game?'),
    despedida: L('Ahí viene la de la tienda de la esquina. Va con prisa.', 'Here comes the lady from the corner shop. She\'s in a hurry.'),
    nota: [L('Juego', 'Game'), 'Unity'],
    informe: () => `<h2>${L('Informe 005: Between Us', 'Report 005: Between Us')}</h2>${bloqueProyecto('betweenus')}${bloqueFormacion(2)}${cajaHerramientas(['Unity', 'C#', 'Java', 'Android Studio'])}`,
    dibujar(s) {
      R(274, 152, 76, 48, '#1a1a1f'); R(278, 156, 68, 40, '#20142a');
      texto(s.hecho ? 'PING 30ms' : 'PING 240ms', 282, 170, s.hecho ? '#86d49c' : '#ff8a7a');
      R(268, 200, 88, 10, '#1a1a1f');
      const colores = ['#ff5b4a', '#f1cd6a', '#86d49c', '#7cc6f2', '#c59cf0'];
      for (let i = 0; i < 11; i++) R(270 + i * 8, 208, 6, 2, colores[(i + Math.floor(E.t / 150)) % 5]);
    },
    usar(h, p, s) {
      if (!dentro(p, {x: 268, y: 150, w: 90, h: 62})) return false;
      if (h) { decirPista(L('Suelta la herramienta: esto se arregla en la pantalla.', 'Put the tool down: this is fixed on screen.')); return true; }
      let aciertos = 0, pos = 0, dir = 1, id = 0, antes = performance.now();
      const pings = [240, 120, 60, 30];
      const ZONA = [56, 74];
      abrirPantalla('', (el) => {
        el.innerHTML = `<h4><span>${L('Sincronizar la partida', 'Resync the match')}</span><span id="ping">PING 240ms</span></h4><p>${L('Pulsa el botón (o la barra espaciadora) cuando la marca blanca esté dentro de la zona verde. Tres veces.', 'Press the button (or the space bar) when the white marker is inside the green zone. Three times.')}</p>` +
          `<div class="barra-sinc"><div class="zona" style="left:${ZONA[0]}%;width:${ZONA[1] - ZONA[0]}%"></div><div class="marca" id="marcaSinc"></div></div>` +
          `<button id="btnSinc">${L('Sincronizar', 'Sync')}</button> <span id="msgSinc"></span>`;
        anadirCerrar(el);
        const marcaEl = el.querySelector('#marcaSinc');
        // Velocidad en % por segundo: igual en cualquier pantalla, sea de 60 o de 144 Hz
        const mover = (ahora) => {
          const dt = Math.min(0.05, (ahora - antes) / 1000); antes = ahora;
          pos += dir * (reducido ? 0 : 38 + aciertos * 10) * dt;
          if (pos > 98) { pos = 98; dir = -1; } else if (pos < 0) { pos = 0; dir = 1; }
          marcaEl.style.left = `calc(${pos}% - 1px)`;
          id = requestAnimationFrame(mover);
        };
        if (reducido) pos = 65;
        id = requestAnimationFrame(mover);
        const intentar = () => {
          const msg = el.querySelector('#msgSinc');
          if (s.hecho) return;
          if (pos >= ZONA[0] - 1.5 && pos <= ZONA[1] + 1.5) {
            aciertos++; pitido(660 + aciertos * 200, 0.06); el.querySelector('#ping').textContent = `PING ${pings[aciertos]}ms`; msg.className = 'ok'; msg.textContent = `${L('Sincronizado', 'Synced')} ${aciertos}/3`;
            if (aciertos === 3) { cancelAnimationFrame(id); s.hecho = true; anotar(L('Ping: 30 ms.', 'Ping: 30 ms.'), L('Partida resincronizada: de 240 ms a 30 ms de latencia.', 'Match resynced: latency down from 240 ms to 30 ms.')); setTimeout(() => { cerrarPantalla(); resuelto(); }, reducido ? 50 : 1200); }
          } else { msg.className = 'mal'; msg.textContent = L('Fuera de la zona verde. Otra vez.', 'Outside the green zone. Again.'); pitido(160, 0.08); }
        };
        // Se comprueba al pulsar (no al soltar), que es cuando el jugador ve la marca
        const btn = el.querySelector('#btnSinc');
        btn.addEventListener('pointerdown', (e) => { e.preventDefault(); intentar(); });
        btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); intentar(); } });
        const teclaEspacio = (e) => { if (e.key === ' ' && pantallaEl.classList.contains('abierta') && e.target !== btn) { e.preventDefault(); intentar(); } };
        addEventListener('keydown', teclaEspacio);
        el._limpiar = () => removeEventListener('keydown', teclaEspacio);
        btn.focus();
        el._parar = () => { cancelAnimationFrame(id); el._limpiar?.(); };
      });
      return true;
    },
    auto(s) { s.hecho = true; anotar(L('Ping: 30 ms.', 'Ping: 30 ms.'), L('Partida resincronizada: de 240 ms a 30 ms de latencia.', 'Match resynced: latency down from 240 ms to 30 ms.')); }
  },
  {
    sprite: 'TENDERA',
    parte: {num: '006', de: L('Tienda de ultramarinos', 'Corner shop'), corto: L('una app (y un CV)', 'an app (and a CV)'), largo: L('«Quiero que los clientes me encarguen la compra desde el móvil. Y mi hijo necesita un CV para cada oferta, que no le llaman.»', '"I want customers to order their shopping from their phones. And my son needs a CV for each job offer, nobody calls him back."'), prioridad: L('para ayer', 'yesterday')},
    llegada: [L('Hola, hijo. Vengo de la tienda de la esquina.', 'Hello, love. I\'m from the corner shop.'), L('Quiero una aplicación para que me hagan los pedidos por el móvil.', 'I want an app so people can order from their phones.'), L('Y ya que estoy: mi hijo necesita un CV distinto para cada oferta. Dicen que tienes un programa.', 'And while I\'m here: my son needs a different CV for each job. They say you have a program for that.')],
    pista: L('Toca el móvil para montar la app.', 'Tap the phone to build the app.'),
    exito: L('¡Qué bonita! Ya verás cuando se la enseñe a mi cuñada.', 'How lovely! Wait till I show my sister-in-law.'), pregunta: L('Y tú, hijo, ¿tienes trabajo? Porque deberías.', 'And you, love, do you have a job? Because you should.'),
    despedida: L('Ya no queda nadie. Te han dejado un papel en la ventanilla.', 'Nobody left in the queue. Someone left a note at the window for you.'),
    nota: ['App', 'CV'],
    informe: () => `<h2>${L('Informe 006: app y TailorCV', 'Report 006: app and TailorCV')}</h2>${bloqueExperiencia(2)}${bloqueProyecto('tailorcv')}${cajaHerramientas(['Flutter', 'Laravel', 'SQLite', 'Gemini API'])}`,
    dibujar(s) {
      R(298, 148, 34, 60, '#1a1a1f'); R(301, 153, 28, 48, s.hecho ? '#f3e6a6' : '#2b2d33');
      if (s.hecho) { for (let i = 0; i < 6; i++) R(304 + (i % 3) * 8, 158 + Math.floor(i / 3) * 10, 6, 6, ['#c8433a', '#4f9a5c', '#7cc6f2'][i % 3]); R(304, 182, 22, 4, '#2b2630'); R(304, 190, 22, 6, '#c8433a'); }
      else texto('...', 306, 170, '#8b8e96');
      R(312, 204, 6, 2, '#4a4d55');
    },
    usar(h, p, s) {
      if (!dentro(p, {x: 290, y: 144, w: 50, h: 68})) return false;
      if (h) { decirPista(L('Esto se hace en la pantalla: suelta la herramienta.', 'This happens on screen: put the tool down.')); return true; }
      const N = { inicio: L('Inicio', 'Home'), catalogo: L('Catálogo', 'Catalogue'), carrito: L('Carrito', 'Basket'), pago: L('Pago', 'Checkout') };
      const correcto = ['inicio', 'catalogo', 'carrito', 'pago'];
      const barajado = ['carrito', 'inicio', 'pago', 'catalogo'];
      let hechos = [];
      abrirPantalla('', function pintar(el) {
        el.innerHTML = `<h4><span>${L('Montar la app (Flutter)', 'Build the app (Flutter)')}</span><span>${hechos.length}/4</span></h4><p>${L('Toca las pantallas en el orden en que las usa un cliente.', 'Tap the screens in the order a customer uses them.')}</p>` +
          barajado.map((n) => `<button data-n="${n}" ${hechos.includes(n) ? 'disabled' : ''}>${hechos.includes(n) ? (hechos.indexOf(n) + 1) + '. ' : '[ ] '}${N[n]}</button>`).join('') + '<p id="msgApp"></p>';
        anadirCerrar(el);
        el.querySelectorAll('button[data-n]').forEach((b) => b.onclick = () => {
          const n = b.dataset.n;
          if (n !== correcto[hechos.length]) { hechos = []; pintar(el); const m = el.querySelector('#msgApp'); m.className = 'mal'; m.textContent = L('Así el cliente paga antes de elegir. Empieza otra vez.', 'That way the customer pays before choosing. Start again.'); pitido(180, 0.08); return; }
          hechos.push(n); pitido(700 + hechos.length * 80, 0.04);
          if (hechos.length < 4) { pintar(el); return; }
          el.innerHTML = `<h4><span>${L('App lista', 'App ready')}</span><span>4/4</span></h4><p class="ok">${L('Inicio, catálogo, carrito y pago.', 'Home, catalogue, basket and checkout.')}</p><p>${L('Y el CV del hijo:', 'And the son\'s CV:')}</p><button id="btnTailor">${L('Generar CV adaptado con TailorCV', 'Generate a tailored CV with TailorCV')}</button><p id="msgTailor"></p>`;
          anadirCerrar(el);
          el.querySelector('#btnTailor').onclick = async () => {
            const m = el.querySelector('#msgTailor');
            for (const paso of [L('Leyendo la oferta…', 'Reading the job offer…'), L('Ajustando la experiencia…', 'Tailoring the experience…'), L('Carta de presentación lista.', 'Cover letter ready.')]) { m.textContent = paso; pitido(520, 0.03); await espera(500); }
            s.hecho = true; anotar(L('App y CV listos.', 'App and CV ready.'), L('App de pedidos montada (Flutter). CV y carta adaptados con TailorCV.', 'Ordering app built (Flutter). CV and letter tailored with TailorCV.'));
            setTimeout(() => { cerrarPantalla(); resuelto(); }, reducido ? 50 : 700);
          };
        });
      });
      return true;
    },
    auto(s) { s.hecho = true; anotar(L('App y CV listos.', 'App and CV ready.'), L('App de pedidos montada (Flutter). CV y carta adaptados con TailorCV.', 'Ordering app built (Flutter). CV and letter tailored with TailorCV.')); }
  }
];

const CONTRATO = () => `<h2>${L('Se busca técnico', 'Technician wanted')}</h2>
  <p>${L('Has atendido a todo el pueblo. Si buscas a alguien que arregle equipos, monte webs con Laravel y PHP y no se asuste de un juego en Unity, aquí está.', 'You\'ve helped the whole town. If you\'re looking for someone who fixes computers, builds websites with Laravel and PHP and isn\'t scared of a Unity game, here he is.')}</p>
  <p><span class="lbl">Email:</span> <a href="mailto:${CORREO}">${CORREO}</a></p>
  <p><span class="lbl">LinkedIn:</span> <a href="${LINKEDIN}" target="_blank" rel="noreferrer">linkedin.com/in/alonso-coronado-alcalde</a></p>
  <p><span class="lbl">GitHub:</span> <a href="${GITHUB}" target="_blank" rel="noreferrer">github.com/Kakuli0</a></p>
  <p><a href="${PDF}" target="_blank" rel="noreferrer" data-evento="cv-pdf">${L('Abrir el CV en PDF', 'Open the CV as a PDF')}</a> · <a href="cv.html">${L('CV en una página', 'One-page CV')}</a></p>
  <p class="lbl">${L('Todos los informes siguen en el tablón y mis datos completos en la acreditación.', 'All the reports are still on the board, and my full details are on the ID badge.')}</p>
  <p><button class="boton" id="copiarCorreo" style="background:#2b2630">${L('Copiar email', 'Copy email')}</button> <span id="copiado"></span></p>`;

const FICHA = () => `<h2>${L('Acreditación del técnico', 'Technician ID')}</h2>
  <div class="ficha"><img src="${RETRATO}" alt="${L('Foto de Alonso Coronado', 'Photo of Alonso Coronado')}">
  <div><p><b>${persona.nombre}</b><br><span class="lbl">${t(persona.rol)}</span></p>
  ${t(persona.presentacion).slice(0, 3).map((p) => `<p>${p}</p>`).join('')}</div></div>
  <h3>${L('Formación', 'Education')}</h3>
  ${lista(formacion.map((f) => `${t(f.titulo)}, ${f.centro}. ${f.periodo}.`))}
  <h3>${L('Cursos', 'Courses')}</h3>
  ${lista(cursos.map((c) => `${t(c.titulo)}. ${c.centro}, ${c.horas}, ${c.año}.`))}
  <h3>${L('Habilidades', 'Skills')}</h3>
  ${habilidades.map((g) => `<p><span class="lbl">${t(g.nombre)}:</span> ${g.items.map((i) => t(i)).join(', ')}</p>`).join('')}
  <h3>${L('Idiomas y otros', 'Languages and other')}</h3>
  <p>${idiomas.map((i) => `${t(i.nombre)}: ${t(i.nivel)}`).join('. ')}. ${t(otrosDatos).join(' ')}</p>
  <h3>${L('Contacto', 'Contact')}</h3>
  <p><a href="mailto:${CORREO}">${CORREO}</a> · <a href="${LINKEDIN}" target="_blank" rel="noreferrer">LinkedIn</a> · <a href="${GITHUB}" target="_blank" rel="noreferrer">GitHub</a> · <a href="${PDF}" target="_blank" rel="noreferrer" data-evento="cv-pdf">${L('CV en PDF', 'CV as PDF')}</a></p>`;

/* ── Escena: pared, ventanilla, tablón ────────────────────── */
function dibujarSala() {
  R(0, 0, 480, 106, C.pared); trama(0, 0, 480, 106, C.paredO, 4); R(0, 0, 480, 3, C.paredC);
  R(170, 3, 140, 3, '#e8f1ee'); R(170, 6, 140, 1, '#9fb0ad');
  // Sala de espera al otro lado del cristal
  R(150, 12, 180, 92, C.sala); trama(150, 12, 180, 92, C.salaO, 6); R(150, 84, 180, 20, C.suelo);
  R(160, 40, 26, 44, C.salaO); R(163, 43, 20, 41, '#6c7d74');
  R(290, 66, 36, 6, '#5d4636'); R(292, 72, 3, 12, '#4a382b'); R(321, 72, 3, 12, '#4a382b');
  const enCola = CASOS.length - E.indice - (E.vecinoVisible ? 1 : 0);
  for (let i = 0; i < Math.max(0, Math.min(5, enCola)); i++) { const x = 192 + i * 9; R(x + 1, 50, 5, 5, '#66766f'); R(x, 56, 7, 16, '#66766f'); R(x, 72, 2, 10, '#66766f'); R(x + 5, 72, 2, 10, '#66766f'); }
  if (E.vecinoVisible && E.caso) {
    ctx.save(); ctx.beginPath(); ctx.rect(150, 12, 180, 92); ctx.clip();
    sprite(SP.sprites[E.caso.sprite], E.vecinoX, 16 + (E.fase === 'llegando' ? Math.round(Math.sin(E.t / 70)) : 0), 2);
    ctx.restore();
  }
  ctx.fillStyle = 'rgba(190,225,230,0.10)'; ctx.fillRect(150, 12, 180, 92);
  for (let i = 0; i < 26; i++) { R(308 - i, 14 + i, 2, 1, 'rgba(255,255,255,.18)'); R(324 - i, 14 + i, 1, 1, 'rgba(255,255,255,.12)'); }
  R(146, 8, 188, 4, C.alu); R(146, 8, 4, 98, C.alu); R(330, 8, 4, 98, C.alu); R(146, 8, 188, 1, '#c9d0d4'); R(150, 82, 180, 2, C.aluO);
  // Turnos
  R(350, 16, 76, 22, C.ink); R(352, 18, 72, 18, '#2a1a1a');
  texto(L('TURNO ', 'TICKET ') + String(Math.min(E.indice + (E.vecinoVisible ? 1 : 0), 6)).padStart(2, '0'), 357, 22, C.led);
  // Cartel
  R(352, 46, 80, 50, '#e6dcc2'); texto(L('SIN PARTE', 'NO TICKET'), 358, 52, '#3a3440'); texto(L('NO SE', 'NO'), 358, 66, C.rojo); texto(L('ATIENDE', 'SERVICE'), 358, 79, C.rojo);
  R(356, 47, 3, 3, C.rojo); R(426, 47, 3, 3, C.rojo);
  // Reloj con la hora real
  const ahora = new Date();
  R(440, 52, 30, 30, C.ink); R(442, 54, 26, 26, '#e8e3d4');
  const m = ahora.getMinutes() / 60 * Math.PI * 2, h = (ahora.getHours() % 12 + ahora.getMinutes() / 60) / 12 * Math.PI * 2;
  for (let i = 0; i < 9; i++) R(454 + Math.round(Math.sin(m) * i * 1.2), 66 - Math.round(Math.cos(m) * i * 1.2), 2, 2, C.ink);
  for (let i = 0; i < 6; i++) R(454 + Math.round(Math.sin(h) * i * 1.2), 66 - Math.round(Math.cos(h) * i * 1.2), 2, 2, C.rojoO);
  // Tablón de corcho con los informes
  R(10, 12, 132, 90, '#5d3f27'); R(13, 15, 126, 84, C.corcho); trama(13, 15, 126, 84, C.corchoO, 3);
  R(13, 15, 126, 12, '#5d3f27'); texto(L('INFORMES', 'REPORTS'), L(46, 50), 15, '#f0e6cf');
  for (const [x, y] of HUECOS) { ctx.strokeStyle = 'rgba(70,45,25,.6)'; ctx.setLineDash([2, 2]); ctx.strokeRect(x + 0.5, y + 0.5, 36, 34); ctx.setLineDash([]); }
}

function dibujarMesa() {
  R(0, 104, 480, 14, C.mostr); R(0, 104, 480, 2, C.mostrC); R(0, 116, 480, 2, C.mostrO); R(206, 108, 68, 4, '#2b2a2e');
  R(0, 118, 480, 152, C.mesa);
  for (let y = 124; y < 270; y += 9) R(0, y, 480, 1, C.mesaO);
  for (let i = 0; i < 40; i++) R((i * 97) % 470, 120 + (i * 53) % 140, 10 + (i % 3) * 6, 1, C.mesaC);
  R(0, 118, 480, 2, '#4e3424');
  // Monitor
  R(370, 120, 104, 98, C.beige); R(370, 120, 104, 2, C.beigeC); R(472, 120, 2, 98, C.beigeO);
  R(380, 128, 84, 70, C.crtO); R(383, 131, 78, 64, C.crt);
  for (let y = 131; y < 195; y += 2) R(383, y, 78, 1, 'rgba(0,0,0,.18)');
  R(408, 206, 30, 4, C.beigeO); R(400, 210, 46, 6, C.beige);
  R(452, 204, 4, 3, E.fase === 'fin' ? C.verde : C.led);
  // Timbre
  const brilla = E.fase === 'espera' && Math.floor(E.t / 400) % 2 === 0;
  R(328, 132, 18, 3, C.metal); R(330, 124, 14, 8, brilla ? C.amarillo : '#c9b04a'); R(332, 124, 6, 2, '#fff1b0'); R(336, 121, 2, 3, C.metal);
  if (E.caso && E.fase !== 'espera' && E.fase !== 'fin' && E.objetoVisible) E.caso.dibujar(E.s);
}

/* ── Capa de arriba: bandeja, sello, acreditación y la herramienta en la mano ── */
function dibujarArriba() {
  const g = actx; g.clearRect(0, 0, 480, 270);
  const P = (x, y, w, h, c) => R(x, y, w, h, c, g);
  P(162, 222, 112, 44, C.metal); P(164, 224, 108, 40, '#3f4348'); P(162, 222, 112, 2, C.metalC);
  const activo = E.fase === 'diagnostico' || E.fase === 'sellar';
  const marca = (z) => { if (activo && !E.herramienta && dentro(E.raton, z)) { P(z.x, z.y - 2, z.w, 1, C.amarillo); P(z.x, z.y + z.h + 1, z.w, 1, C.amarillo); } };
  if (E.herramienta !== 'destornillador') { P(168, 236, 22, 6, '#d24a3a'); P(168, 236, 22, 2, '#e77a66'); P(190, 238, 14, 2, '#c7ccd1'); marca(Z.destornillador); }
  if (E.herramienta !== 'tester') { P(208, 228, 20, 28, '#e8b93a'); P(211, 231, 14, 9, '#1f2a22'); P(214, 244, 8, 8, '#2b2a2e'); P(216, 246, 4, 4, '#777'); marca(Z.tester); }
  const pieza = piezaDisponible();
  if (pieza && E.herramienta !== 'pieza') { dibujarPieza(pieza, 236, 234, g); marca(Z.pieza); }
  // Tampón y sello
  P(278, 238, 38, 20, C.ink); P(281, 241, 32, 14, C.rojoO); P(281, 241, 32, 3, C.rojo);
  if (E.herramienta !== 'sello') { P(324, 244, 14, 14, '#3b2a22'); P(326, 228, 10, 18, '#6b4a34'); P(325, 226, 12, 5, '#8a6044'); P(323, 256, 16, 3, C.rojoO); marca(Z.sello); }
  // Acreditación con cinta
  P(366, 222, 2, 10, '#c8433a'); P(376, 222, 2, 10, '#c8433a');
  P(356, 230, 30, 32, '#ece4cf'); P(356, 230, 30, 6, '#2a4a9a'); P(360, 238, 10, 12, '#c3876b'); P(360, 238, 10, 4, '#2b2630');
  P(372, 240, 11, 2, '#7a7060'); P(372, 244, 9, 2, '#7a7060'); P(360, 254, 22, 3, '#2b2630');
  if (!E.herramienta && dentro(E.raton, Z.acreditacion)) { P(356, 227, 30, 1, C.amarillo); P(356, 263, 30, 1, C.amarillo); }
  if (E.herramienta && E.raton.dentro) dibujarEnMano(E.raton.x, E.raton.y, g);
}
function piezaDisponible() {
  if (!E.caso || !E.caso.pieza) return null;
  if (E.caso.pieza === 'fuente' && !E.s.hecho) return 'fuente';
  if (E.caso.pieza === 'crimpadora' && !E.s.crimpado) return 'crimpadora';
  return null;
}
function dibujarPieza(tipo, x, y, g) {
  const P = (a, b, w, h, c) => R(a, b, w, h, c, g);
  if (tipo === 'fuente') { P(x, y, 32, 22, '#2f3a45'); P(x, y, 32, 3, '#4b5a68'); texto('ATX', x + 5, y + 6, '#c9d3dc', 11, g); }
  if (tipo === 'crimpadora') { P(x + 2, y + 10, 26, 4, '#2b2d33'); P(x + 2, y + 16, 26, 4, '#2b2d33'); P(x + 24, y + 6, 8, 18, '#c8433a'); P(x - 2, y + 12, 6, 6, '#8b8e96'); P(x + 6, y + 2, 6, 5, '#d8e6ee'); }
}
function dibujarEnMano(px, py, g) {
  const P = (a, b, w, h, c) => R(a, b, w, h, c, g); const x = Math.round(px), y = Math.round(py);
  if (E.herramienta === 'destornillador') { P(x - 2, y - 2, 22, 5, '#d24a3a'); P(x - 14, y - 1, 12, 2, '#c7ccd1'); }
  if (E.herramienta === 'tester') { P(x, y, 18, 24, '#e8b93a'); P(x + 3, y + 3, 12, 8, '#1f2a22'); P(x - 6, y - 4, 2, 10, C.rojo); P(x - 6, y - 6, 2, 2, '#ddd'); }
  if (E.herramienta === 'pieza') dibujarPieza(piezaDisponible() || E.caso.pieza, x - 16, y - 11, g);
  if (E.herramienta === 'sello') { P(x - 7, y - 14, 14, 14, '#3b2a22'); P(x - 5, y - 30, 10, 18, '#6b4a34'); P(x - 8, y, 16, 3, C.rojo); }
}

function bucle(t) { E.t = t; dibujarSala(); dibujarMesa(); dibujarArriba(); requestAnimationFrame(bucle); }

/* ── Textos, pantalla del CRT y pistas ────────────────────── */
const espera = (ms) => new Promise((r) => setTimeout(r, reducido ? Math.min(ms, 60) : ms));
let bocadillo = null;
async function decir(frase) {
  if (!bocadillo) { bocadillo = document.createElement('div'); bocadillo.className = 'bocadillo'; capa.appendChild(bocadillo); }
  bocadillo.style.display = 'block';
  let saltar = false; bocadillo.onclick = () => { saltar = true; };
  const yo = Symbol(); decir.actual = yo;
  for (let i = 0; i < frase.length; i++) {
    if (decir.actual !== yo) return;
    if (saltar || reducido) { bocadillo.textContent = frase; break; }
    bocadillo.textContent = frase.slice(0, i + 1);
    if (i % 3 === 0) pitido(320 + (i % 5) * 20, 0.025, 'square', 0.02);
    await espera(20);
  }
  await espera(750);
}
function callar() { if (bocadillo) bocadillo.style.display = 'none'; }
function pantalla(lineas) { crt.innerHTML = lineas.map((l) => `<div>${l}</div>`).join(''); }
function decirPista(t) { pista.textContent = t; }

function abrirPantalla(titulo, construir) {
  pantallaEl.innerHTML = titulo ? `<h4><span>${titulo}</span></h4>` : '';
  pantallaEl.classList.add('abierta');
  construir(pantallaEl);
  if (titulo) anadirCerrar(pantallaEl);
}
function anadirCerrar(el) {
  const h = el.querySelector('h4'); if (!h || h.querySelector('.x')) return;
  const b = document.createElement('button'); b.className = 'x'; b.textContent = '[x]'; b.style.cssText = 'float:none;margin:0;border:none;background:none';
  b.onclick = cerrarPantalla; h.appendChild(b);
}
function cerrarPantalla() { pantallaEl._parar?.(); pantallaEl._parar = null; pantallaEl.classList.remove('abierta'); pantallaEl.innerHTML = ''; }

/* ── Papeles ──────────────────────────────────────────────── */
function crearPapel(html, x, y, clase = '') {
  const p = document.createElement('div');
  p.className = `papel cayendo ${clase}`; p.style.left = `${x}px`; p.style.top = `${y}px`; p.innerHTML = html; p.tabIndex = 0;
  capa.appendChild(p);
  requestAnimationFrame(() => requestAnimationFrame(() => p.classList.remove('cayendo')));
  let arr = null;
  p.addEventListener('pointerdown', (ev) => {
    const b = aBase(ev); arr = {dx: b.x - p.offsetLeft, dy: b.y - p.offsetTop, movido: false};
    p.setPointerCapture(ev.pointerId); p.style.cursor = 'grabbing'; capa.appendChild(p);
  });
  p.addEventListener('pointermove', (ev) => {
    if (!arr) return; const b = aBase(ev);
    const nx = Math.max(-40, Math.min(440, b.x - arr.dx)), ny = Math.max(110, Math.min(240, b.y - arr.dy));
    if (Math.abs(nx - p.offsetLeft) + Math.abs(ny - p.offsetTop) > 1) arr.movido = true;
    p.style.left = `${nx}px`; p.style.top = `${ny}px`;
  });
  p.addEventListener('pointerup', () => { if (arr && !arr.movido) leer(p.dataset.completo, p.dataset.tipo, p._alCerrar); arr = null; p.style.cursor = ''; });
  p.addEventListener('keydown', (e) => { if (e.key === 'Enter') leer(p.dataset.completo, p.dataset.tipo, p._alCerrar); });
  return p;
}

let alCerrarLectura = null;
function leer(html, tipo = '', alCerrar = null) {
  hoja.className = `hoja ${tipo || ''}`;
  hoja.innerHTML = html + `<button class="cerrar boton" id="cerrarHoja">${alCerrar ? L('Clavar en el tablón', 'Pin it on the board') : L('Cerrar', 'Close')}</button>`;
  velo.classList.add('abierta');
  alCerrarLectura = alCerrar;
  const btn = document.getElementById('cerrarHoja'); btn.focus({preventScroll: true}); hoja.scrollTop = 0; btn.onclick = cerrarLectura;
  const copiar = document.getElementById('copiarCorreo');
  if (copiar) copiar.onclick = async () => { try { await navigator.clipboard.writeText(CORREO); document.getElementById('copiado').textContent = L('Copiado', 'Copied'); } catch { document.getElementById('copiado').textContent = CORREO; } };
}
function cerrarLectura() {
  velo.classList.remove('abierta');
  const f = alCerrarLectura; alCerrarLectura = null; if (f) f();
}
velo.addEventListener('pointerdown', (e) => { if (e.target === velo) cerrarLectura(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (velo.classList.contains('abierta')) cerrarLectura(); else if (pantallaEl.classList.contains('abierta')) cerrarPantalla(); else if (E.herramienta) soltar(); } });

/* ── Parte de incidencia ──────────────────────────────────── */
let diag = [];
function htmlParte(completo) {
  const pa = E.caso.parte;
  const notas = diag.length ? diag.map((d) => `<p class="mano">${d[1]}</p>`).join('') : '<p class="mano">…</p>';
  const breve = diag.length ? `<p class="mano">${diag[diag.length - 1][0]}</p>` : '<p class="mano">…</p>';
  return completo
    ? `<h2>${L('Parte de incidencia', 'Support ticket')} ${pa.num}</h2><p><span class="lbl">${L('Solicitante', 'Requester')}:</span> ${pa.de}</p><p><span class="lbl">${L('Síntoma', 'Symptom')}:</span> ${pa.largo}</p><p><span class="lbl">${L('Prioridad', 'Priority')}:</span> ${pa.prioridad}</p><p class="lbl" style="margin-top:10px">${L('Diagnóstico del técnico', 'Technician\'s diagnosis')}:</p>${notas}`
    : `<h3>${L('Parte', 'Ticket')} ${pa.num}</h3><p><span class="lbl">${L('De', 'From')}:</span> ${pa.de.split(',')[0]}</p><p><span class="lbl">${L('Síntoma', 'Symptom')}:</span> ${pa.corto}</p><p class="lbl">${L('Diagnóstico', 'Diagnosis')}:</p>${breve}`;
}
function actualizarParte() {
  const p = E.parte; if (!p) return;
  const sello = p.querySelector('.sello');
  p.innerHTML = htmlParte(false); if (sello) p.appendChild(sello);
  p.dataset.completo = htmlParte(true) + (sello ? `<p style="color:#c8433a;font:400 30px/1 'Jersey 10'">${L('RESUELTO', 'SOLVED')}</p>` : '');
}
function anotar(corto, largo = corto) { diag.push([corto, largo]); actualizarParte(); pitido(880, 0.04); }

/* ── Herramientas ─────────────────────────────────────────── */
function soltar() { E.herramienta = null; escena.style.cursor = ''; }
function coger(h) {
  if (E.herramienta === h) { soltar(); pitido(400, 0.03); return; }
  E.herramienta = h; escena.style.cursor = 'none'; pitido(520, 0.03);
  if (h === 'sello' && E.fase === 'diagnostico') decirPista(L('Todavía no está arreglado: el sello va al final.', 'It isn\'t fixed yet: the stamp comes last.'));
}
const herramientaEn = (p) => {
  for (const h of ['destornillador', 'tester', 'sello']) if (dentro(p, Z[h])) return h;
  if (dentro(p, Z.pieza) && piezaDisponible()) return 'pieza';
  return null;
};

escena.addEventListener('pointermove', (ev) => { const b = aBase(ev); E.raton = {x: b.x, y: b.y, dentro: true}; });
escena.addEventListener('pointerleave', () => { E.raton.dentro = false; });

// Captura: la bandeja, el sello y la acreditación están por encima de todo, papeles incluidos
escena.addEventListener('pointerdown', (ev) => {
  if (ev.target.closest('.pantalla.abierta') || ev.target.closest('.bocadillo')) return;
  const p = aBase(ev); E.raton = {x: p.x, y: p.y, dentro: true};
  const activo = E.fase === 'diagnostico' || E.fase === 'sellar';
  const h = herramientaEn(p);
  if (h && activo) { ev.stopPropagation(); ev.preventDefault(); coger(h); return; }
  if (dentro(p, Z.acreditacion) && !E.herramienta) { ev.stopPropagation(); leer(FICHA()); return; }
  if (E.herramienta) {
    ev.stopPropagation(); ev.preventDefault();
    if (E.herramienta === 'sello') {
      const papel = document.elementsFromPoint(ev.clientX, ev.clientY).find((el) => el.classList?.contains('papel'));
      if (papel && papel === E.parte) sellar(); else decirPista(L('El sello va en el parte de incidencia.', 'The stamp goes on the support ticket.'));
      return;
    }
    if (E.fase === 'diagnostico' && !E.caso.usar(E.herramienta, p, E.s)) decirPista(L('Ahí no hace nada. Úsala sobre lo que te han traído.', 'That does nothing there. Use it on what they brought.'));
    return;
  }
}, true);

lienzo.addEventListener('pointerdown', (ev) => {
  const p = aBase(ev);
  if (E.fase === 'espera' && dentro(p, Z.timbre)) { siguienteVecino(); return; }
  if (E.fase === 'diagnostico') E.caso.usar(null, p, E.s);
});

/* ── Flujo de cada vecino ─────────────────────────────────── */
const dosDigitos = (n) => String(n).padStart(2, '0');

async function siguienteVecino() {
  E.caso = CASOS[E.indice]; E.s = {}; diag = [];
  E.fase = 'llegando'; E.objetoVisible = false;
  pitido(1568, 0.25, 'triangle', 0.08);
  pantalla([`${L('TURNO', 'TICKET')} ${dosDigitos(E.indice + 1)}`, `${L('EN COLA', 'QUEUE')}: ${CASOS.length - E.indice - 1}`, '', L('ATENDIENDO…', 'SERVING…')]);
  decirPista(L('Llega un vecino a la ventanilla.', 'A neighbour comes to the window.'));
  E.vecinoVisible = true; E.vecinoX = 86;
  for (let i = 0; i < 30; i++) { E.vecinoX += (210 - E.vecinoX) * 0.18; await espera(16); }
  E.vecinoX = 210;
  const [l1, l2, l3] = E.caso.llegada;
  await decir(l1); await decir(l2);
  E.parte = crearPapel('', 12, 124); E.parte.dataset.tipo = 'parte'; actualizarParte();
  pitido(240, 0.08, 'sawtooth', 0.03);
  await decir(l3);
  E.objetoVisible = true; pitido(120, 0.12, 'square', 0.06);
  callar();
  E.fase = 'diagnostico';
  const palabras = E.caso.parte.corto.toUpperCase().split(' ').reduce((a, w) => { const u = a[a.length - 1]; if (u && (u + ' ' + w).length <= 11) a[a.length - 1] = u + ' ' + w; else a.push(w); return a; }, []).slice(0, 3);
  pantalla([`${L('PARTE', 'TICKET')} ${E.caso.parte.num}`, ...palabras, '', L('LEE EL PARTE', 'READ TICKET')]);
  decirPista(E.caso.pista);
}

async function resuelto() {
  if (E.fase !== 'diagnostico') return;
  soltar(); E.fase = 'sellar';
  pitido(988, 0.12); await espera(140); pitido(1318, 0.18);
  pantalla([`${L('PARTE', 'TICKET')} ${E.caso.parte.num}`, L('ARREGLADO', 'FIXED'), '', L('FALTA EL', 'NEEDS THE'), L('SELLO', 'STAMP')]);
  decirPista(L('Coge el sello de la bandeja y estampa RESUELTO en el parte.', 'Take the stamp from the tray and stamp the ticket SOLVED.'));
  await decir(E.caso.exito);
}

async function sellar() {
  if (E.fase !== 'sellar' || !E.parte || E.parte.querySelector('.sello')) return;
  const s = document.createElement('div'); s.className = 'sello'; s.textContent = L('RESUELTO', 'SOLVED'); E.parte.appendChild(s);
  soltar(); pitido(110, 0.15, 'square', 0.08); actualizarParte();
  E.fase = 'informe';
  await decir(E.caso.pregunta);
  const caso = E.caso;
  E.informe = crearPapel(`<h3>${L('Informe', 'Report')} ${caso.parte.num}</h3><p>${caso.nota.join(' · ')}</p><p class="lbl">${L('Tócalo para leerlo', 'Tap to read')}</p>`, 176, 126, 'informe');
  E.informe.dataset.tipo = 'informe'; E.informe.dataset.completo = caso.informe();
  E.informe._alCerrar = () => clavar(E.indice);
  pitido(700, 0.06);
  decirPista(L('Ha salido el informe: léelo y clávalo en el tablón.', 'The report is out: read it and pin it on the board.'));
  await espera(700);
  leer(caso.informe(), 'informe', E.informe._alCerrar);
}

function crearNota(i, desde) {
  const caso = CASOS[i];
  const n = document.createElement('button');
  n.className = 'nota'; n.setAttribute('aria-label', `${L('Informe', 'Report')} ${caso.parte.num}`);
  n.innerHTML = `<b style="font:400 11px/10px 'Jersey 10'">${caso.parte.num}</b><br>${caso.nota[0]}<br>${caso.nota[1]}`;
  const [hx, hy] = HUECOS[i];
  n.style.left = `${desde ? desde.x : hx}px`; n.style.top = `${desde ? desde.y : hy}px`;
  n.onclick = () => leer(caso.informe(), 'informe');
  capa.insertBefore(n, crt);
  if (desde) requestAnimationFrame(() => requestAnimationFrame(() => { n.style.left = `${hx}px`; n.style.top = `${hy}px`; }));
}

async function clavar(i) {
  if (E.fase !== 'informe') return;
  E.fase = 'despedida';
  const desde = {x: E.informe.offsetLeft, y: E.informe.offsetTop};
  E.informe.remove(); E.informe = null;
  crearNota(i, desde); pitido(1046, 0.05);
  guardar(i + 1);
  contar(`juego/caso-${i + 1}`, `Caso ${i + 1} resuelto`);
  await decir(E.caso.despedida);
  callar();
  for (let k = 0; k < 30; k++) { E.vecinoX += 6; await espera(16); }
  E.vecinoVisible = false; E.objetoVisible = false;
  E.parte?.remove(); E.parte = null;
  E.indice = i + 1;
  if (E.indice < CASOS.length) {
    E.fase = 'espera';
    pantalla([L('RESUELTOS', 'SOLVED'), `${E.indice} / ${CASOS.length}`, '', L('TOCA EL', 'RING THE'), L('TIMBRE', 'BELL')]);
    decirPista(L(`Resueltos ${E.indice} de ${CASOS.length}. Toca el timbre para el siguiente vecino.`, `${E.indice} of ${CASOS.length} solved. Ring the bell for the next neighbour.`));
  } else { contar('juego/completado', 'Partida completada'); final(); }
}

function final() {
  E.fase = 'fin'; E.caso = null;
  pantalla([L('COLA VACÍA', 'QUEUE EMPTY'), '6 / 6', '', L('GRACIAS POR', 'THANKS FOR'), L('JUGAR', 'PLAYING')]);
  decirPista(L('Has atendido a todo el pueblo. Lee el papel de la ventanilla.', 'You\'ve helped the whole town. Read the note at the window.'));
  const c = crearPapel(`<h3>${L('Se busca técnico', 'Technician wanted')}</h3><p>${L('Contacto de Alonso', 'Alonso\'s contact')}</p><p class="lbl">${L('Tócalo para leerlo', 'Tap to read')}</p>`, 176, 126, 'contrato');
  c.dataset.tipo = 'contrato'; c.dataset.completo = CONTRATO();
}

/* ── Guardar el avance en este navegador ──────────────────── */
function guardar(n) { try { localStorage.setItem('ventanilla-resueltos', String(n)); } catch { /* sin almacenamiento */ } }
function cargar() { try { return Math.max(0, Math.min(CASOS.length, Number(localStorage.getItem('ventanilla-resueltos')) || 0)); } catch { return 0; } }

/* ── Botones de la barra ──────────────────────────────────── */
async function escalar() {
  contar('juego/escalar', 'Escalar a Alonso');
  if (E.fase === 'espera') await siguienteVecino();
  if (E.fase === 'diagnostico') { cerrarPantalla(); E.caso.auto(E.s); await resuelto(); }
  if (E.fase === 'sellar') await sellar();
  if (E.fase === 'informe' && !velo.classList.contains('abierta')) leer(E.caso.informe(), 'informe', E.informe?._alCerrar);
}
function cambiarSonido() {
  E.sonido = !E.sonido;
  document.querySelectorAll('[data-accion="sonido"]').forEach((b) => {
    b.textContent = b.classList.contains('corto') ? (E.sonido ? '♪' : '×') : `${L('Sonido', 'Sound')}: ${E.sonido ? L('sí', 'on') : L('no', 'off')}`;
    b.setAttribute('aria-pressed', E.sonido);
  });
}
function cambiarIdioma() {
  try { localStorage.setItem('idioma', IDIOMA === 'es' ? 'en' : 'es'); } catch { /* sin almacenamiento */ }
  location.reload();
}

/* ── Tutorial guiado ──────────────────────────────────────────
 * Oscurece la pantalla salvo la zona que se explica, pone un globo con el texto
 * y, en los pasos que piden hacer algo, espera a que el jugador lo haga.
 * Hay dos recorridos: el completo (resolviendo el primer caso) y uno solo de la interfaz.
 */
const ZG = {
  tablon: {x: 10, y: 12, w: 132, h: 90},
  ventanilla: {x: 146, y: 8, w: 188, h: 98},
  turno: {x: 350, y: 16, w: 76, h: 22},
  crt: {x: 370, y: 120, w: 104, h: 98},
  timbre: {x: 322, y: 116, w: 30, h: 22},
  torre: {x: 268, y: 124, w: 60, h: 96},
  psu: {x: 275, y: 132, w: 46, h: 22},
  bandeja: {x: 160, y: 220, w: 116, h: 48},
  sello: {x: 318, y: 220, w: 26, h: 44},
  selloTampon: {x: 276, y: 222, w: 68, h: 42},
  acreditacion: {x: 352, y: 222, w: 34, h: 42},
};
const ORDEN_FASES = ['espera', 'llegando', 'diagnostico', 'sellar', 'informe', 'despedida'];
const faseDespuesDe = (f) => E.indice > 0 || ORDEN_FASES.indexOf(E.fase) > ORDEN_FASES.indexOf(f);
const visible = (sel) => [...document.querySelectorAll(sel)].find((el) => el.offsetParent !== null);

const PASOS_INTERFAZ = () => [
  {zona: 'tablon', texto: L('Este es el <b>tablón</b>. Cada caso que resuelves deja aquí un informe con una parte de mi CV. Tócalos cuando quieras para leerlos.', 'This is the <b>board</b>. Every case you solve pins a report here with part of my CV. Tap them any time to read them.')},
  {zona: 'ventanilla', texto: L('Por esta <b>ventanilla</b> llegan los vecinos con sus problemas. El cartel rojo de al lado marca el turno.', 'Neighbours come to this <b>window</b> with their problems. The red sign next to it shows whose turn it is.')},
  {zona: 'crt', texto: L('La <b>pantalla verde</b> te recuerda en qué paso estás.', 'The <b>green screen</b> reminds you which step you are on.')},
  {dom: '#pista', texto: L('Aquí abajo siempre tienes una <b>pista</b> con lo siguiente que hay que hacer.', 'Down here there is always a <b>hint</b> with what to do next.')},
  {zona: 'timbre', texto: L('El <b>timbre</b> dorado llama al siguiente vecino.', 'The golden <b>bell</b> calls the next neighbour.')},
  {zona: 'bandeja', texto: L('La <b>bandeja</b> tiene las herramientas. Toca una para cogerla y luego toca donde quieras usarla. Para soltarla, vuelve a tocarla en la bandeja.', 'The <b>tray</b> holds the tools. Tap one to pick it up, then tap where you want to use it. To put it down, tap it in the tray again.')},
  {zona: 'selloTampon', texto: L('Con el <b>sello</b> marcas el parte como RESUELTO cuando ya está arreglado.', 'Use the <b>stamp</b> to mark the ticket SOLVED once it is fixed.')},
  {zona: 'acreditacion', texto: L('Tu <b>acreditación</b>: tócala para ver todos mis datos, mi foto y mi formación.', 'Your <b>ID badge</b>: tap it to see all my details, photo and education.')},
  {dom: '[data-accion="escalar"]', texto: L('<b>Escalar a Alonso</b>: si te atascas, resuelve el caso por ti.', '<b>Escalate to Alonso</b>: if you get stuck, it solves the case for you.')},
  {dom: 'a[href="cv.html"]', texto: L('<b>CV</b>: abre mi currículum completo en una página, sin jugar.', '<b>CV</b>: opens my full CV on one page, no playing needed.')},
  {dom: '[data-accion="idioma"]', texto: L('Cambia el <b>idioma</b> entre español e inglés.', 'Switch the <b>language</b> between Spanish and English.')},
  {dom: '[data-accion="sonido"]', texto: L('Activa o quita el <b>sonido</b>.', 'Turn the <b>sound</b> on or off.')},
  {dom: '[data-accion="tutorial"]', texto: L('Y aquí puedes volver a ver este <b>tutorial</b> cuando quieras.', 'And here you can see this <b>tutorial</b> again whenever you like.')},
];

const PASOS_COMPLETOS = () => [
  {texto: L('¡Hola! Eres el <b>técnico de guardia</b> de la ventanilla de soporte. Te enseño a jugar en un minuto, resolviendo el primer caso conmigo.', 'Hi! You are the <b>technician on duty</b> at the support desk. I will teach you to play in a minute by solving the first case together.')},
  ...PASOS_INTERFAZ().slice(0, 4),
  {zona: 'timbre', accion: true, texto: L('Toca el <b>timbre</b> dorado para que pase el primer vecino.', 'Tap the golden <b>bell</b> to call the first neighbour.'), hasta: () => E.fase !== 'espera'},
  {zona: 'ventanilla', texto: L('Ha llegado una vecina. Escucha lo que te cuenta…', 'A neighbour has arrived. Listen to what she says…'), hasta: () => E.fase === 'diagnostico', sinBoton: true},
  {dom: () => E.parte, accion: true, texto: L('Te ha dejado un <b>parte de incidencia</b>. Tócalo para leerlo.', 'She left you a <b>support ticket</b>. Tap it to read it.'), hasta: () => velo.classList.contains('abierta'), fase: 'diagnostico'},
  {dom: '#cerrarHoja', accion: true, texto: L('Cuando lo hayas leído, pulsa <b>Cerrar</b>.', 'When you have read it, press <b>Close</b>.'), hasta: () => !velo.classList.contains('abierta'), fase: 'diagnostico'},
  {zona: 'torre', texto: L('También te ha traído su <b>ordenador</b>, que no enciende. Vamos a arreglarlo.', 'She also brought her <b>computer</b>, which won\'t turn on. Let\'s fix it.'), fase: 'diagnostico'},
  {zona: 'destornillador', accion: true, texto: L('Coge el <b>destornillador</b> de la bandeja.', 'Pick up the <b>screwdriver</b> from the tray.'), hasta: () => E.herramienta === 'destornillador' || E.s.abierta, fase: 'diagnostico'},
  {zona: 'torre', accion: true, texto: L('Ahora toca el <b>ordenador</b> para abrir la caja.', 'Now tap the <b>computer</b> to open the case.'), hasta: () => E.s.abierta, fase: 'diagnostico'},
  {zona: 'tester', accion: true, texto: L('Coge el <b>tester</b>, el aparato amarillo. Sirve para medir la corriente.', 'Pick up the <b>tester</b>, the yellow device. It measures power.'), hasta: () => E.herramienta === 'tester' || E.s.medida, fase: 'diagnostico'},
  {zona: 'psu', accion: true, texto: L('Toca la <b>fuente de alimentación</b> (PSU) para medirla.', 'Tap the <b>power supply</b> (PSU) to test it.'), hasta: () => E.s.medida, fase: 'diagnostico'},
  {zona: 'pieza', accion: true, texto: L('Marca 0 voltios: está rota. Coge la <b>fuente nueva</b> (ATX) de la bandeja.', 'It reads 0 volts: it is broken. Pick up the <b>new power supply</b> (ATX) from the tray.'), hasta: () => E.herramienta === 'pieza' || E.s.hecho, fase: 'diagnostico'},
  {zona: 'torre', accion: true, texto: L('Toca el <b>ordenador</b> para ponerla.', 'Tap the <b>computer</b> to fit it.'), hasta: () => E.s.hecho, fase: 'diagnostico'},
  {zona: 'sello', accion: true, texto: L('¡Arreglado! Coge el <b>sello</b>.', 'Fixed! Pick up the <b>stamp</b>.'), hasta: () => E.herramienta === 'sello' || E.fase !== 'sellar', fase: 'sellar'},
  {dom: () => E.parte, accion: true, texto: L('Toca el <b>parte</b> para sellarlo como RESUELTO.', 'Tap the <b>ticket</b> to stamp it SOLVED.'), hasta: () => E.fase !== 'sellar', fase: 'sellar'},
  {texto: L('La vecina quiere saber quién eres… Ahora sale tu <b>informe</b>.', 'She wants to know who you are… Now your <b>report</b> comes out.'), hasta: () => velo.classList.contains('abierta') && E.fase === 'informe', sinBoton: true, fase: 'informe'},
  {dom: '#cerrarHoja', accion: true, texto: L('Este informe es una parte de mi CV. Pulsa <b>Clavar en el tablón</b>.', 'This report is part of my CV. Press <b>Pin it on the board</b>.'), hasta: () => E.fase !== 'informe', fase: 'informe'},
  {zona: 'tablon', texto: L('Ahí se queda. Puedes tocarlo para releerlo cuando quieras.', 'There it stays. Tap it to read it again whenever you like.')},
  ...PASOS_INTERFAZ().slice(5),
  {texto: L('¡Ya sabes jugar! Quedan <b>cinco vecinos</b>, cada uno con un problema distinto. Toca el timbre cuando quieras.', 'Now you know how to play! There are <b>five neighbours</b> left, each with a different problem. Ring the bell whenever you like.')},
];

const guia = {activa: false, pasos: [], i: 0, id: 0};
const capaGuia = document.createElement('div');
capaGuia.className = 'guia';
capaGuia.innerHTML = '<div class="guia-foco"></div><div class="guia-globo" role="dialog" aria-live="polite"><span class="guia-turno"></span><p class="guia-texto"></p><div class="guia-botones"><button class="guia-saltar"></button><span class="guia-num"></span><button class="guia-siguiente"></button></div></div>';
document.body.appendChild(capaGuia);
const foco = capaGuia.querySelector('.guia-foco');
const globo = capaGuia.querySelector('.guia-globo');
capaGuia.querySelector('.guia-saltar').onclick = () => terminarGuia(true);
capaGuia.querySelector('.guia-siguiente').onclick = () => avanzarGuia();

function iniciarGuia(tipo) {
  guia.pasos = tipo === 'completa' ? PASOS_COMPLETOS() : PASOS_INTERFAZ();
  guia.tipo = tipo; guia.i = 0; guia.activa = true;
  capaGuia.classList.add('activa');
  capaGuia.querySelector('.guia-saltar').textContent = L('Saltar tutorial', 'Skip tutorial');
  capaGuia.querySelector('.guia-turno').textContent = L('Te toca', 'Your turn');
  contar(`juego/tutorial-${tipo}`, 'Empieza el tutorial');
  mostrarPaso();
  cancelAnimationFrame(guia.id);
  guia.id = requestAnimationFrame(vigilarGuia);
}

function terminarGuia(saltado) {
  guia.activa = false;
  capaGuia.classList.remove('activa');
  cancelAnimationFrame(guia.id);
  try { localStorage.setItem('ventanilla-guia', 'hecha'); } catch { /* sin almacenamiento */ }
  if (saltado) contar('juego/tutorial-saltado', 'Salta el tutorial');
}

function avanzarGuia() {
  guia.i++;
  // Se saltan los pasos de una fase que ya ha pasado (por ejemplo, si se usó Escalar a Alonso)
  while (guia.i < guia.pasos.length && guia.pasos[guia.i].fase && faseDespuesDe(guia.pasos[guia.i].fase)) guia.i++;
  if (guia.i >= guia.pasos.length) { terminarGuia(false); return; }
  mostrarPaso();
}

function mostrarPaso() {
  const paso = guia.pasos[guia.i];
  capaGuia.querySelector('.guia-texto').innerHTML = paso.texto;
  const ultimo = guia.i === guia.pasos.length - 1;
  const sig = capaGuia.querySelector('.guia-siguiente');
  sig.textContent = ultimo ? L('A jugar', 'Let\'s play') : L('Siguiente', 'Next');
  sig.hidden = Boolean(paso.accion || paso.sinBoton);
  capaGuia.querySelector('.guia-num').textContent = `${guia.i + 1}/${guia.pasos.length}`;
  globo.classList.toggle('esperando', Boolean(paso.accion));
  pitido(1100, 0.03, 'triangle', 0.03);
  colocarGuia();
}

/** Rectángulo en pantalla de lo que señala el paso (zona de la escena o elemento de la página). */
function rectPaso(paso) {
  if (paso.zona) {
    const z = ZG[paso.zona] || Z[paso.zona];
    const r = escena.getBoundingClientRect();
    return {left: r.left + z.x * E.escala, top: r.top + z.y * E.escala, width: z.w * E.escala, height: z.h * E.escala};
  }
  if (paso.dom) {
    const el = typeof paso.dom === 'function' ? paso.dom() : visible(paso.dom);
    if (el && el.offsetParent !== null) return el.getBoundingClientRect();
  }
  return null;
}

function colocarGuia() {
  const paso = guia.pasos[guia.i];
  const r = rectPaso(paso);
  const margen = 6;
  if (r) {
    foco.style.display = 'block';
    foco.style.left = `${r.left - margen}px`; foco.style.top = `${r.top - margen}px`;
    foco.style.width = `${r.width + margen * 2}px`; foco.style.height = `${r.height + margen * 2}px`;
    capaGuia.classList.remove('sin-foco');
  } else {
    foco.style.display = 'none';
    capaGuia.classList.add('sin-foco');
  }
  // El globo va debajo de la zona si cabe; si no, encima; sin foco, centrado
  const g = globo.getBoundingClientRect();
  const W = innerWidth, H = innerHeight;
  let x = W / 2 - g.width / 2, y = H / 2 - g.height / 2;
  if (r) {
    x = Math.min(Math.max(8, r.left + r.width / 2 - g.width / 2), W - g.width - 8);
    if (r.top + r.height + margen + 12 + g.height < H) y = r.top + r.height + margen + 12;
    else if (r.top - margen - 12 - g.height > 0) y = r.top - margen - 12 - g.height;
    else { y = 8; x = r.left > W / 2 ? 8 : W - g.width - 8; }
  }
  globo.style.left = `${Math.round(x)}px`; globo.style.top = `${Math.round(y)}px`;
}

function vigilarGuia() {
  if (!guia.activa) return;
  const paso = guia.pasos[guia.i];
  if (paso.hasta && paso.hasta()) avanzarGuia();
  else if (paso.fase && faseDespuesDe(paso.fase)) avanzarGuia();
  if (guia.activa) colocarGuia();
  guia.id = requestAnimationFrame(vigilarGuia);
}
const guiaHecha = () => { try { return localStorage.getItem('ventanilla-guia') === 'hecha'; } catch { return false; } };

/* ── Bienvenida y tutorial ────────────────────────────────── */
const BIENVENIDA = () => `<h2>${L('Ventanilla de soporte', 'Support desk')}</h2>
  <p>${L('Soy Alonso Coronado, desarrollador full-stack junior y técnico TIC. Mi portfolio se juega: eres el técnico de guardia de un ayuntamiento y cada vecino que atiendes te enseña una parte de mi CV.', 'I\'m Alonso Coronado, a junior full-stack developer and IT technician. My portfolio is a game: you\'re the technician on duty at a town hall, and every neighbour you help shows you part of my CV.')}</p>
  <ol class="tuto">
    <li>${L('Toca el <b>timbre</b> del mostrador para que pase un vecino.', 'Ring the <b>bell</b> on the counter to call a neighbour.')}</li>
    <li>${L('Coge <b>herramientas</b> de la bandeja y arregla lo que te traen.', 'Take <b>tools</b> from the tray and fix what they bring.')}</li>
    <li>${L('<b>Sella</b> el parte: el informe queda clavado en el tablón.', '<b>Stamp</b> the ticket: the report gets pinned on the board.')}</li>
  </ol>
  <div class="eleccion">
    <button class="boton boton-grande" id="btnJugar">${L('Jugar', 'Play')} <span>${L('unos 5 minutos', 'about 5 minutes')}</span></button>
    <a class="boton boton-grande secundario" href="cv.html" id="btnVerCv">${L('Ver el CV', 'See the CV')} <span>${L('30 segundos', '30 seconds')}</span></a>
  </div>`;

const TUTORIAL = () => `<h2>${L('Cómo se juega', 'How to play')}</h2>
  <p><button class="boton" id="btnGuia" style="background:#2b2630">${L('Ver el tutorial guiado', 'Start the guided tutorial')}</button></p>
  <p class="lbl">${L('O léelo en cuatro pasos:', 'Or read it in four steps:')}</p>
  <ol class="tuto">
    <li>${L('Toca el <b>timbre</b> dorado del mostrador para que pase el siguiente vecino.', 'Ring the golden <b>bell</b> on the counter to call the next neighbour.')}</li>
    <li>${L('Toca un <b>papel</b> para leerlo y arrástralo para moverlo.', 'Tap a <b>paper</b> to read it and drag it to move it.')}</li>
    <li>${L('Coge una herramienta de la <b>bandeja</b> y úsala sobre lo que te han traído. Para soltarla, vuelve a tocarla o pulsa <kbd>Esc</kbd>. Algunos casos se arreglan en la pantalla que se abre.', 'Take a tool from the <b>tray</b> and use it on what they brought. To drop it, tap it again or press <kbd>Esc</kbd>. Some cases are fixed on the screen that opens.')}</li>
    <li>${L('Con el <b>sello</b> estampa RESUELTO en el parte. El informe se queda en el <b>tablón</b>.', 'Use the <b>stamp</b> to mark the ticket SOLVED. The report stays on the <b>board</b>.')}</li>
  </ol>
  <p>${L('¿Atascado? <b>Escalar a Alonso</b> resuelve el caso. La <b>acreditación</b> junto al monitor tiene todos mis datos.', 'Stuck? <b>Escalate to Alonso</b> solves the case. The <b>ID badge</b> next to the monitor has all my details.')}</p>
  <p><button class="boton" id="reiniciar" style="background:#2b2630">${L('Empezar la partida de cero', 'Restart the game')}</button></p>`;

function abrirBienvenida() {
  leer(BIENVENIDA(), 'bienvenida');
  document.getElementById('cerrarHoja').remove();
  const jugar = document.getElementById('btnJugar');
  jugar.focus({preventScroll: true});
  jugar.onclick = () => {
    contar('juego/jugar', 'Elige jugar');
    cerrarLectura();
    // La primera vez se juega el primer caso con el tutorial guiado
    if (E.indice === 0 && !guiaHecha()) iniciarGuia('completa');
  };
  document.getElementById('btnVerCv').onclick = () => contar('juego/ver-cv', 'Elige ver el CV');
}
function abrirTutorial() {
  leer(TUTORIAL());
  document.getElementById('reiniciar').onclick = () => { guardar(0); try { localStorage.removeItem('ventanilla-guia'); } catch { /* nada */ } location.reload(); };
  document.getElementById('btnGuia').onclick = () => {
    cerrarLectura();
    // Antes del primer vecino se hace el recorrido completo; con la partida empezada, el de la interfaz
    iniciarGuia(E.indice === 0 && E.fase === 'espera' ? 'completa' : 'interfaz');
  };
}

document.querySelectorAll('[data-accion]').forEach((b) => {
  const accion = b.dataset.accion;
  b.addEventListener('click', () => {
    if (accion === 'escalar') escalar();
    if (accion === 'sonido') cambiarSonido();
    if (accion === 'ficha') leer(FICHA());
    if (accion === 'tutorial') abrirTutorial();
    if (accion === 'idioma') cambiarIdioma();
  });
});

// Avisos de visitas (GoatCounter): qué eligen al entrar, qué casos resuelven y si abren el PDF
document.addEventListener('click', (e) => { const a = e.target.closest?.('[data-evento]'); if (a) contar(`juego/${a.dataset.evento}`, a.textContent); });

// En vertical se avisa de girar el móvil, pero se puede jugar igualmente
document.getElementById('girarJugar').onclick = () => { document.body.classList.add('forzar-vertical'); contar('juego/jugar-vertical', 'Juega en vertical'); };

/* ── Arranque ─────────────────────────────────────────────── */
traducirInterfaz();
cambiarSonido(); cambiarSonido();
const hechos = cargar();
for (let i = 0; i < hechos; i++) crearNota(i);
E.indice = hechos;
if (hechos >= CASOS.length) final();
else {
  pantalla([L('SOPORTE TIC', 'IT SUPPORT'), `${L('RESUELTOS', 'SOLVED')} ${hechos}/6`, '', L('TOCA EL', 'RING THE'), L('TIMBRE', 'BELL')]);
  decirPista(hechos
    ? L(`Resueltos ${hechos} de 6. Toca el timbre para seguir.`, `${hechos} of 6 solved. Ring the bell to carry on.`)
    : L('Toca el timbre del mostrador para atender al primer vecino.', 'Ring the bell on the counter to serve the first neighbour.'));
}
document.fonts.load('11px "Departure Mono"').finally(() => {
  ajustar(); requestAnimationFrame(bucle);
  // La bienvenida sale una vez por visita, salvo a quien ya ha empezado a jugar
  let vista = false;
  try { vista = sessionStorage.getItem('ventanilla-bienvenida') === '1'; sessionStorage.setItem('ventanilla-bienvenida', '1'); } catch { /* nada */ }
  if (!vista && hechos === 0) abrirBienvenida();
});
