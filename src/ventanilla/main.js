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

// Los enlaces antiguos a …/#cv llevan al CV en una página
const irAlCv = () => { if (location.hash === '#cv') location.replace('cv.html'); };
irAlCv();
addEventListener('hashchange', irAlCv);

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
const PDF = './Curriculum_AlonsoCoronado.pdf';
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
  const s = bruto >= 1 ? Math.floor(bruto * 2) / 2 : bruto;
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

/* ══ CASOS: cada vecino, su parte, su minijuego y su informe ══ */
const CASOS = [
  {
    sprite: 'BIBLIO', objeto: 'torre', pieza: 'fuente',
    parte: {num: '001', de: 'Biblioteca municipal', corto: 'no enciende', largo: '«No enciende. Ni luces. Le he dado al botón tres veces, por si acaso.»', prioridad: 'alta (según la solicitante)'},
    llegada: ['Buenas. El ordenador de la biblioteca no enciende.', 'Le he dado al botón tres veces, por si acaso.', 'Se lo he traído, que pesa poco.'],
    pista: 'Coge el destornillador de la bandeja y abre la caja del ordenador.',
    exito: '¡Anda, si enciende!', pregunta: 'Oiga, ¿y usted quién es? Que no le había visto nunca por aquí.',
    despedida: 'Muchas gracias. Le mando al concejal, que dice que no tiene internet.',
    nota: ['TIC', 'Ayto.'],
    informe: `<h2>Informe 001: técnico TIC</h2>
      <p><span class="lbl">Puesto:</span> Técnico TIC en el Ayuntamiento de Belalcázar (Córdoba)</p>
      <p><span class="lbl">Desde:</span> julio de 2026 hasta hoy</p>
      <ul><li>Mantenimiento, instalación y reparación de equipos informáticos.</li><li>Mantenimiento de las páginas web del ayuntamiento.</li></ul>
      <p class="lbl">Herramientas añadidas a tu caja</p><p>${etq(['Hardware', 'Reparación de equipos', 'WordPress'])}</p>`,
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
      if (!h) { decir('Ese es. Pesa más de lo que parece.'); return true; }
      if (!s.abierta) {
        if (h === 'destornillador') { s.abierta = true; anotar('Caja abierta.'); pitido(300, 0.1, 'sawtooth', 0.03); decirPista('Mide con el tester qué pieza no recibe corriente.'); }
        else decirPista('Primero habrá que abrir la caja.');
        return true;
      }
      if (h === 'tester') {
        if (dentro(p, psu)) { if (!s.medida) { s.medida = true; anotar('Fuente: 0 V.', 'Fuente de alimentación: 0 V. Quemada.'); decirPista('Coge la fuente nueva (ATX) de la bandeja y ponla en su sitio.'); } }
        else if (dentro(p, ram)) anotar('RAM: bien.', 'Memoria RAM: correcta.');
        else if (dentro(p, disco)) anotar('Disco: bien.', 'Disco duro: correcto.');
        else decirPista('Mide la fuente (PSU), la RAM o el disco.');
        return true;
      }
      if (h === 'pieza') {
        if (!s.medida) { decir('¿Ya va a cambiar piezas sin mirar? Mi cuñado hace eso.'); return true; }
        s.hecho = true; s.abierta = false; anotar('Fuente cambiada. Arranca.', 'Fuente sustituida. El equipo arranca.'); soltar(); resuelto(); return true;
      }
      if (h === 'destornillador') { decirPista('La caja ya está abierta.'); return true; }
      return false;
    },
    auto(s) { s.abierta = false; s.medida = true; s.hecho = true; anotar('Fuente cambiada. Arranca.', 'Fuente de alimentación sin corriente. Sustituida. El equipo arranca.'); }
  },
  {
    sprite: 'CONCEJAL', objeto: 'switch', pieza: 'crimpadora',
    parte: {num: '002', de: 'Concejalía de Festejos', corto: 'sin internet', largo: '«El router tiene lucecitas, pero a mi despacho no llega nada. Mañana tengo que mandar el programa de la feria.»', prioridad: 'urgentísima (según el solicitante)'},
    llegada: ['Buenas tardes. Concejal de Festejos.', 'En mi despacho no hay internet y mañana mando el programa de la feria.', 'Le traigo el cable. Me han dicho que es cosa del cable.'],
    pista: 'Prueba el extremo del cable azul con el tester.',
    exito: '¡Ya me carga el correo! Bueno, me cargará en el despacho.', pregunta: '¿Y dónde aprendió usted esto de los cables?',
    despedida: 'Le mando a un chaval del instituto que estaba en la puerta.',
    nota: ['Redes', 'SMR'],
    informe: `<h2>Informe 002: sistemas y redes</h2>
      <p><span class="lbl">Prácticas:</span> Tecnologie Informatiche di Marco Onesti (Italia)</p>
      <p><span class="lbl">Fechas:</span> 03/2023 – 06/2023</p>
      <ul><li>Mantenimiento y configuración de equipos informáticos.</li><li>Configuración de redes.</li></ul>
      <h3>Formación</h3>
      <p>CFGM Sistemas Microinformáticos y Redes (SMR), IES Jerez y Caballero, Hinojosa del Duque. 2021 – 2023.</p>
      <p class="lbl">Herramientas añadidas a tu caja</p><p>${etq(['Redes', 'Configuración de equipos'])}</p>`,
    dibujar(s) {
      R(268, 150, 92, 22, '#2b2d33'); R(268, 150, 92, 2, '#4a4d55');
      for (let i = 0; i < 4; i++) {
        const x = 274 + i * 21;
        R(x, 162, 12, 8, '#111'); R(x + 1, 157, 3, 3, i === 2 ? (s.hecho ? C.verde : '#3a3a3a') : C.verde);
        if (i !== 2) R(x + 4, 170, 4, 22 + i * 3, ['#e0b84a', '#c8433a', '', '#7cc6f2'][i]);
      }
      R(311, 174, 22, 9, '#e8dcc0'); texto('DSP', 312, 173, '#2b2630', 8);
      if (s.hecho) { R(318, 170, 4, 28, '#3f7ad0'); R(300, 196, 22, 4, '#3f7ad0'); }
      else { R(268, 200, 34, 4, '#3f7ad0'); R(300, 196, 12, 10, s.crimpado ? '#d8e6ee' : '#8b8e96'); if (!s.crimpado) { R(304, 198, 2, 6, '#3a3a3a'); R(308, 200, 3, 2, '#3a3a3a'); } }
      R(240, 200, 30, 4, '#3f7ad0');
    },
    usar(h, p, s) {
      const extremo = {x: 296, y: 192, w: 20, h: 16};
      const puerto = (i) => ({x: 272 + i * 21, y: 154, w: 16, h: 18});
      if (dentro(p, extremo) && !s.hecho) {
        if (h === 'tester') { if (!s.probado) { s.probado = true; anotar('Conector roto.', 'Cable probado: el conector RJ45 está roto.'); decirPista('Pon un conector nuevo con la crimpadora de la bandeja.'); } return true; }
        if (h === 'pieza') {
          if (!s.probado) { decir('Hombre, pruébelo primero, que esto lo pagamos todos.'); return true; }
          if (!s.crimpado) { s.crimpado = true; anotar('Conector nuevo.', 'Conector RJ45 nuevo crimpado.'); soltar(); decirPista('Ahora conecta el cable al puerto de su despacho: toca ese puerto.'); }
          return true;
        }
        if (!h) { decir(s.crimpado ? 'Eso, eso, enchúfelo.' : 'Ese cable lo puso mi primo.'); return true; }
      }
      for (let i = 0; i < 4; i++) if (dentro(p, puerto(i))) {
        if (!s.crimpado) { decirPista('Antes hay que arreglar el conector del cable.'); return true; }
        if (h) { decirPista('Suelta la herramienta: el cable se enchufa a mano.'); return true; }
        if (i !== 2) { decir(['Ese es el de la impresora de Secretaría.', 'Ese es el del alcalde. Ni se le ocurra.', '', 'Ese va a la cafetera. No pregunte.'][i]); return true; }
        s.hecho = true; anotar('Conectado: hay red.', 'Cable conectado al puerto del despacho. Hay conexión.'); resuelto(); return true;
      }
      return false;
    },
    auto(s) { s.probado = s.crimpado = s.hecho = true; anotar('Conectado: hay red.', 'Conector RJ45 roto; crimpado uno nuevo y conectado al puerto del despacho.'); }
  },
  {
    sprite: 'ALUMNO', objeto: 'portatil',
    parte: {num: '003', de: 'Alumno de 2º de bachillerato', corto: 'no deja reservar', largo: '«La web del insti dice que no quedan portátiles y el carrito está lleno. Lo he visto yo.»', prioridad: 'media (examen el jueves)'},
    llegada: ['Hola. Vengo del Florencio Pintado.', 'La web no me deja reservar un portátil. Dice que no quedan, y el carrito está lleno.', 'La de informática dice que la web la hiciste tú.'],
    pista: 'Toca el portátil para abrir el código de las reservas.',
    exito: '¡Reservado! Carrito 2, portátil 14.', pregunta: 'Oye, ¿y tú dónde estudiaste?',
    despedida: 'Ahí fuera hay una señora con cascos que dice que es de una teleco.',
    nota: ['Web', 'IES'],
    informe: `<h2>Informe 003: web del IES</h2>
      <p><span class="lbl">Proyecto:</span> web oficial del IES Florencio Pintado. Proyecto final de DAW, 2026.</p>
      <ul><li>Rediseño completo del portal del centro en WordPress, con desarrollo propio en PHP y JavaScript.</li>
      <li>Sistema de reserva y préstamo de carritos de portátiles con inicio de sesión.</li>
      <li>Paneles de administración para gestionar usuarios, reservas, edificios y equipos.</li>
      <li>Se trabajó la estructura de contenidos, la accesibilidad y el posicionamiento.</li></ul>
      <p><a href="https://iesflorenciopintado.es/" target="_blank" rel="noreferrer">Visitar la web</a></p>
      <h3>Formación</h3>
      <p>CFGS Desarrollo de Aplicaciones Web (DAW), IES Florencio Pintado, Peñarroya-Pueblonuevo. 2025 – 2026.</p>
      <p class="lbl">Herramientas añadidas a tu caja</p><p>${etq(['PHP', 'JavaScript', 'HTML', 'CSS'])}</p>`,
    dibujar(s) {
      R(274, 152, 76, 48, '#2b2d33'); R(278, 156, 68, 40, s.hecho ? '#1d3a2b' : '#3a1d1d');
      texto(s.hecho ? 'RESERVA OK' : 'ERROR', 282, 170, s.hecho ? '#86d49c' : '#ff8a7a');
      R(268, 200, 88, 10, '#4a4d55'); R(268, 200, 88, 2, '#6c707a'); R(300, 204, 24, 3, '#2b2d33');
      R(338, 186, 14, 10, '#e0b84a'); texto('IES', 338, 186, '#2b2630', 8);
    },
    usar(h, p, s) {
      if (!dentro(p, {x: 268, y: 150, w: 90, h: 62})) return false;
      if (h) { decirPista('Para esto no hace falta herramienta: toca el portátil con la mano.'); return true; }
      abrirPantalla('reservas.php: toca la línea con el fallo', (el) => {
        const lineas = ['$libres = contarPortatiles($carrito);', 'if ($libres >= 0) {', "  return error('Sin portátiles');", '}', 'crearReserva($alumno, $carrito);'];
        el.innerHTML += lineas.map((l, i) => `<button class="linea" data-i="${i}">${String(i + 1).padStart(2, ' ')}  ${l.replace(/</g, '&lt;')}</button>`).join('') + '<p id="msgCodigo"></p>';
        el.querySelectorAll('.linea').forEach((b) => b.onclick = () => {
          const msg = el.querySelector('#msgCodigo');
          if (b.dataset.i !== '1') { msg.className = 'mal'; msg.textContent = 'Esa línea está bien. Fíjate en la condición.'; pitido(180, 0.08); return; }
          b.textContent = ' 2  if ($libres <= 0) {'; b.classList.add('ok');
          msg.className = 'ok'; msg.textContent = 'Estaba al revés: con cero portátiles o más, siempre decía que no quedaba ninguno.';
          s.hecho = true; anotar('Condición corregida.', 'Error en reservas.php: la condición estaba invertida (>= 0). Corregida a <= 0.');
          setTimeout(() => { cerrarPantalla(); resuelto(); }, reducido ? 50 : 1600);
        });
      });
      return true;
    },
    auto(s) { s.hecho = true; anotar('Condición corregida.', 'Error en reservas.php: la condición estaba invertida (>= 0). Corregida a <= 0.'); }
  },
  {
    sprite: 'FORMADORA', objeto: 'telefono',
    parte: {num: '004', de: 'Formación, operadora de telecomunicaciones', corto: 'formar técnicos', largo: '«Necesito que mis técnicos practiquen llamadas difíciles sin quemar clientes de verdad.»', prioridad: 'alta'},
    llegada: ['Hola, vengo de una operadora de telecomunicaciones.', 'Mis técnicos nuevos tienen que practicar llamadas difíciles.', 'Me han dicho que tiene un simulador. ¿Me lo enseña?'],
    pista: 'Toca el teléfono para atender una llamada simulada.',
    exito: '¡Es justo lo que buscaba! ¿Y la nota la pone la IA?', pregunta: '¿Esto lo ha hecho usted solo?',
    despedida: 'Le dejo con un chaval que lleva media hora resoplando.',
    nota: ['Simul.', 'PTV'],
    informe: `<h2>Informe 004: Simulador de Incidencias</h2>
      <p><span class="lbl">Dónde:</span> prácticas de desarrollo web en PTV Telecom, 02/2026 – 06/2026.</p>
      <p>Plataforma para formar a técnicos de soporte de una operadora de telecomunicaciones.</p>
      <ul><li>El técnico atiende una incidencia simulada en la que Gemini hace de cliente. Puede contestar escribiendo o por voz.</li>
      <li>La voz se transcribe con Vosk, un servicio en Python conectado por WebSocket.</li>
      <li>Al terminar, la IA corrige la conversación y pone nota y observaciones.</li>
      <li>Los responsables configuran modos y dificultad, dan de alta a los técnicos y revisan las transcripciones.</li>
      <li>Roles, verificación en dos pasos, exportación de datos y modelo de respaldo si Gemini falla.</li></ul>
      <p><a href="https://github.com/Kakuli0/simulador-incidencias" target="_blank" rel="noreferrer">Ver el código en GitHub</a></p>
      <p class="lbl">Herramientas añadidas a tu caja</p><p>${etq(['Laravel 12', 'MySQL', 'API REST', 'Gemini API', 'Python', 'Vosk'])}</p>`,
    dibujar(s) {
      R(284, 176, 56, 30, '#3b3e45'); R(284, 176, 56, 2, '#5a5e66'); R(288, 170, 48, 8, '#2b2d33');
      for (let i = 0; i < 9; i++) R(304 + (i % 3) * 8, 182 + Math.floor(i / 3) * 7, 5, 4, '#8b8e96');
      R(290, 184, 8, 4, s.hecho ? C.verde : (Math.floor(E.t / 300) % 2 ? C.led : '#5a2a26'));
      R(340, 190, 12, 2, '#1d1b20'); R(352, 190, 2, 14, '#1d1b20');
      R(270, 150, 22, 6, '#4a4d55'); R(268, 154, 6, 12, '#2b2d33'); R(288, 154, 6, 12, '#2b2d33');
    },
    usar(h, p, s) {
      if (!dentro(p, {x: 266, y: 146, w: 92, h: 66})) return false;
      if (h) { decirPista('El teléfono se coge con la mano: suelta la herramienta.'); return true; }
      const rondas = [
        {c: 'Llevo tres días sin fibra y nadie me llama.', o: ['Reinicie el router y ya.', 'Lo siento. ¿Me da la dirección para revisar la línea?', 'Eso es de otro departamento.'], b: 1},
        {c: 'Calle Real, 12. Y la luz del router está en rojo.', o: ['Se le ha roto. Cómprese otro.', 'Hay una avería en su zona. Abro incidencia y le llamo al resolverla.', 'Desenchúfelo y enchúfelo.'], b: 1}
      ];
      let r = 0;
      const pintar = (el) => {
        const ronda = rondas[r];
        el.innerHTML = '<h4><span>Simulador de incidencias</span><span>cliente simulado por IA</span></h4>' +
          `<p>Cliente: «${ronda.c}»</p>` + ronda.o.map((o, i) => `<button data-i="${i}">${String.fromCharCode(65 + i)}) ${o}</button>`).join('') + '<p id="msgSim"></p>';
        el.insertAdjacentHTML('afterbegin', '');
        el.querySelectorAll('button[data-i]').forEach((b) => b.onclick = () => {
          const msg = el.querySelector('#msgSim');
          if (Number(b.dataset.i) !== ronda.b) { msg.className = 'mal'; msg.textContent = 'La IA anota: el cliente se enfada (-3). Prueba otra respuesta.'; pitido(180, 0.08); return; }
          pitido(880, 0.05); r++;
          if (r < rondas.length) { pintar(el); return; }
          el.innerHTML = '<h4><span>Corrección de la IA</span><span>9,5 / 10</span></h4><p class="ok">Empatía: alta. Diagnóstico: correcto. Compromiso con el cliente: sí.</p>';
          s.hecho = true; anotar('Llamada: 9,5/10.', 'Llamada simulada atendida. Nota de la IA: 9,5 / 10.');
          setTimeout(() => { cerrarPantalla(); resuelto(); }, reducido ? 50 : 1800);
        });
        el.insertAdjacentHTML('beforeend', '');
        anadirCerrar(el);
      };
      abrirPantalla('', pintar);
      return true;
    },
    auto(s) { s.hecho = true; anotar('Llamada: 9,5/10.', 'Llamada simulada atendida. Nota de la IA: 9,5 / 10.'); }
  },
  {
    sprite: 'GAMER', objeto: 'consola',
    parte: {num: '005', de: 'Vecino (jugador online)', corto: 'el juego va a tirones', largo: '«En el multijugador me matan antes de verlos. Y no es que sea malo.»', prioridad: 'máxima (según el solicitante)'},
    llegada: ['Ey. Mi juego online va a tirones.', 'Me matan antes de que aparezcan en pantalla. Y no es que sea malo, eh.', 'Es de Unity, de supervivientes contra una entidad.'],
    pista: 'Toca el portátil para sincronizar la partida.',
    exito: '¡Ahora los veo venir! Bueno, a la entidad no, que es invisible.', pregunta: 'Oye, ¿este juego lo has hecho tú?',
    despedida: 'Ahí viene la de la tienda de la esquina. Va con prisa.',
    nota: ['Juego', 'Unity'],
    informe: `<h2>Informe 005: Between Us</h2>
      <p><span class="lbl">Proyecto:</span> juego multijugador online y asimétrico hecho en Unity. Proyecto final de DAM, 2025.</p>
      <ul><li>Un grupo de supervivientes coopera para completar misiones mientras otro jugador es una entidad sobrenatural con habilidades propias.</li>
      <li>Sincronización en red, misiones dinámicas, progresión y gestión de habilidades.</li>
      <li>El sonido forma parte del juego: oír a la entidad es una ventaja.</li></ul>
      <p><a href="https://youtu.be/RBPhkV9z5Co" target="_blank" rel="noreferrer">Ver el vídeo</a></p>
      <h3>Formación</h3>
      <p>CFGS Desarrollo de Aplicaciones Multiplataforma (DAM), IES Florencio Pintado. 2023 – 2025. Java, Python con Qt, Android Studio y Unity.</p>
      <p class="lbl">Herramientas añadidas a tu caja</p><p>${etq(['Unity', 'C#', 'Java', 'Android Studio'])}</p>`,
    dibujar(s) {
      R(274, 152, 76, 48, '#1a1a1f'); R(278, 156, 68, 40, '#20142a');
      texto(s.hecho ? 'PING 30ms' : 'PING 240ms', 282, 170, s.hecho ? '#86d49c' : '#ff8a7a');
      R(268, 200, 88, 10, '#1a1a1f');
      const colores = ['#ff5b4a', '#f1cd6a', '#86d49c', '#7cc6f2', '#c59cf0'];
      for (let i = 0; i < 11; i++) R(270 + i * 8, 208, 6, 2, colores[(i + Math.floor(E.t / 150)) % 5]);
    },
    usar(h, p, s) {
      if (!dentro(p, {x: 268, y: 150, w: 90, h: 62})) return false;
      if (h) { decirPista('Suelta la herramienta: esto se arregla en la pantalla.'); return true; }
      let aciertos = 0, pos = 0, dir = 1, id = 0, antes = performance.now();
      const pings = [240, 120, 60, 30];
      const ZONA = [56, 74];
      abrirPantalla('', (el) => {
        el.innerHTML = '<h4><span>Sincronizar la partida</span><span id="ping">PING 240ms</span></h4><p>Pulsa el botón (o la barra espaciadora) cuando la marca blanca esté dentro de la zona verde. Tres veces.</p>' +
          `<div class="barra-sinc"><div class="zona" style="left:${ZONA[0]}%;width:${ZONA[1] - ZONA[0]}%"></div><div class="marca" id="marcaSinc"></div></div>` +
          '<button id="btnSinc">Sincronizar</button> <span id="msgSinc"></span>';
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
            aciertos++; pitido(660 + aciertos * 200, 0.06); el.querySelector('#ping').textContent = `PING ${pings[aciertos]}ms`; msg.className = 'ok'; msg.textContent = `Sincronizado ${aciertos}/3`;
            if (aciertos === 3) { cancelAnimationFrame(id); s.hecho = true; anotar('Ping: 30 ms.', 'Partida resincronizada: de 240 ms a 30 ms de latencia.'); setTimeout(() => { cerrarPantalla(); resuelto(); }, reducido ? 50 : 1200); }
          } else { msg.className = 'mal'; msg.textContent = 'Fuera de la zona verde. Otra vez.'; pitido(160, 0.08); }
        };
        // Se comprueba al pulsar (no al soltar), que es cuando el jugador ve la marca
        const btn = el.querySelector('#btnSinc');
        btn.addEventListener('pointerdown', (e) => { e.preventDefault(); intentar(); });
        btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); intentar(); } });
        const teclaEspacio = (e) => { if (e.key === ' ' && pantallaEl.classList.contains('abierta')) { e.preventDefault(); intentar(); } };
        addEventListener('keydown', teclaEspacio);
        el._limpiar = () => removeEventListener('keydown', teclaEspacio);
        btn.focus();
        el._parar = () => { cancelAnimationFrame(id); el._limpiar?.(); };
      });
      return true;
    },
    auto(s) { s.hecho = true; anotar('Ping: 30 ms.', 'Partida resincronizada: de 240 ms a 30 ms de latencia.'); }
  },
  {
    sprite: 'TENDERA', objeto: 'movil',
    parte: {num: '006', de: 'Tienda de ultramarinos', corto: 'una app (y un CV)', largo: '«Quiero que los clientes me encarguen la compra desde el móvil. Y mi hijo necesita un CV para cada oferta, que no le llaman.»', prioridad: 'para ayer'},
    llegada: ['Hola, hijo. Vengo de la tienda de la esquina.', 'Quiero una aplicación para que me hagan los pedidos por el móvil.', 'Y ya que estoy: mi hijo necesita un CV distinto para cada oferta. Dicen que tienes un programa.'],
    pista: 'Toca el móvil para montar la app.',
    exito: '¡Qué bonita! Ya verás cuando se la enseñe a mi cuñada.', pregunta: 'Y tú, hijo, ¿tienes trabajo? Porque deberías.',
    despedida: 'Ya no queda nadie. Te han dejado un papel en la ventanilla.',
    nota: ['App', 'CV'],
    informe: `<h2>Informe 006: app y TailorCV</h2>
      <p><span class="lbl">Prácticas:</span> desarrollo de aplicaciones móviles con Flutter en Plenitas, 03/2025 – 06/2025.</p>
      <h3>TailorCV (proyecto personal, en desarrollo)</h3>
      <ul><li>Guardas tu perfil profesional una vez, pegas una oferta y la aplicación prepara el CV y la carta de presentación para ese puesto.</li>
      <li>Laravel con Breeze para la autenticación y SQLite con migraciones.</li>
      <li>La generación usa el SDK laravel/ai con Gemini, desde clases de servicio y agentes.</li></ul>
      <p class="lbl">Herramientas añadidas a tu caja</p><p>${etq(['Flutter', 'Laravel', 'SQLite', 'Gemini API'])}</p>`,
    dibujar(s) {
      R(298, 148, 34, 60, '#1a1a1f'); R(301, 153, 28, 48, s.hecho ? '#f3e6a6' : '#2b2d33');
      if (s.hecho) { for (let i = 0; i < 6; i++) R(304 + (i % 3) * 8, 158 + Math.floor(i / 3) * 10, 6, 6, ['#c8433a', '#4f9a5c', '#7cc6f2'][i % 3]); R(304, 182, 22, 4, '#2b2630'); R(304, 190, 22, 6, '#c8433a'); }
      else texto('...', 306, 170, '#8b8e96');
      R(312, 204, 6, 2, '#4a4d55');
    },
    usar(h, p, s) {
      if (!dentro(p, {x: 290, y: 144, w: 50, h: 68})) return false;
      if (h) { decirPista('Esto se hace en la pantalla: suelta la herramienta.'); return true; }
      const correcto = ['Inicio', 'Catálogo', 'Carrito', 'Pago'];
      const barajado = ['Carrito', 'Inicio', 'Pago', 'Catálogo'];
      let hechos = [];
      abrirPantalla('', function pintar(el) {
        el.innerHTML = `<h4><span>Montar la app (Flutter)</span><span>${hechos.length}/4</span></h4><p>Toca las pantallas en el orden en que las usa un cliente.</p>` +
          barajado.map((n) => `<button data-n="${n}" ${hechos.includes(n) ? 'disabled' : ''}>${hechos.includes(n) ? (hechos.indexOf(n) + 1) + '. ' : '[ ] '}${n}</button>`).join('') + '<p id="msgApp"></p>';
        anadirCerrar(el);
        el.querySelectorAll('button[data-n]').forEach((b) => b.onclick = () => {
          const n = b.dataset.n;
          if (n !== correcto[hechos.length]) { hechos = []; pintar(el); const m = el.querySelector('#msgApp'); m.className = 'mal'; m.textContent = 'Así el cliente paga antes de elegir. Empieza otra vez.'; pitido(180, 0.08); return; }
          hechos.push(n); pitido(700 + hechos.length * 80, 0.04);
          if (hechos.length < 4) { pintar(el); return; }
          el.innerHTML = '<h4><span>App lista</span><span>4/4</span></h4><p class="ok">Inicio, catálogo, carrito y pago.</p><p>Y el CV del hijo:</p><button id="btnTailor">Generar CV adaptado con TailorCV</button><p id="msgTailor"></p>';
          anadirCerrar(el);
          el.querySelector('#btnTailor').onclick = async () => {
            const m = el.querySelector('#msgTailor');
            for (const paso of ['Leyendo la oferta…', 'Ajustando la experiencia…', 'Carta de presentación lista.']) { m.textContent = paso; pitido(520, 0.03); await espera(500); }
            s.hecho = true; anotar('App y CV listos.', 'App de pedidos montada (Flutter). CV y carta adaptados con TailorCV.');
            setTimeout(() => { cerrarPantalla(); resuelto(); }, reducido ? 50 : 700);
          };
        });
      });
      return true;
    },
    auto(s) { s.hecho = true; anotar('App y CV listos.', 'App de pedidos montada (Flutter). CV y carta adaptados con TailorCV.'); }
  }
];

const CONTRATO = `<h2>Se busca técnico</h2>
  <p>Has atendido a todo el pueblo. Si buscas a alguien que arregle equipos, monte webs con Laravel y PHP y no se asuste de un juego en Unity, aquí está.</p>
  <p><span class="lbl">Email:</span> <a href="mailto:${CORREO}">${CORREO}</a></p>
  <p><span class="lbl">LinkedIn:</span> <a href="${LINKEDIN}" target="_blank" rel="noreferrer">linkedin.com/in/alonso-coronado-alcalde</a></p>
  <p><span class="lbl">GitHub:</span> <a href="${GITHUB}" target="_blank" rel="noreferrer">github.com/Kakuli0</a></p>
  <p><a href="${PDF}" target="_blank" rel="noreferrer">Abrir el CV en PDF</a></p>
  <p class="lbl">Todos los informes siguen en el tablón y mis datos completos en la acreditación.</p>
  <p><button class="boton" id="copiarCorreo" style="background:#2b2630">Copiar email</button> <span id="copiado"></span></p>`;

const FICHA = `<h2>Acreditación del técnico</h2>
  <div class="ficha"><img src="${RETRATO}" alt="Foto de Alonso Coronado">
  <div><p><b>Alonso Coronado Alcalde</b><br><span class="lbl">Desarrollador full-stack junior y técnico TIC</span></p>
  <p>Hago aplicaciones web con Laravel, PHP y JavaScript, y también videojuegos con Unity y C#.</p>
  <p>Desde julio de 2026 trabajo como técnico TIC en el Ayuntamiento de Belalcázar. A la vez estudio el Curso de Especialización en Inteligencia Artificial y Big Data en el IES Gran Capitán de Córdoba.</p></div></div>
  <h3>Formación</h3>
  <ul><li>Curso de Especialización en IA y Big Data, IES Gran Capitán, Córdoba. 2026 – 2028.</li>
  <li>CFGS Desarrollo de Aplicaciones Web (DAW), IES Florencio Pintado. 2025 – 2026.</li>
  <li>CFGS Desarrollo de Aplicaciones Multiplataforma (DAM), IES Florencio Pintado. 2023 – 2025.</li>
  <li>CFGM Sistemas Microinformáticos y Redes (SMR), IES Jerez y Caballero. 2021 – 2023.</li></ul>
  <h3>Cursos</h3>
  <ul><li>Flutter – Móvil: de cero a experto. Udemy, 50,5 h, 2025.</li>
  <li>Dos motores, un juego: iniciación a Unity y Unreal Engine. Agencia Digital de Andalucía, 60 h, 2025.</li>
  <li>Creación de blogs y webs con WordPress. Consorcio Fernando de los Ríos, 40 h, 2023.</li>
  <li>Iniciación a la programación. Agencia Digital de Andalucía, 30 h, 2022.</li>
  <li>Inglés B1. Kent School of English, Broadstairs (Reino Unido), 15 h, 2019.</li></ul>
  <h3>Habilidades</h3>
  <p><span class="lbl">Backend:</span> PHP, Laravel, MySQL, API REST, Python, Java, Node.js</p>
  <p><span class="lbl">Frontend:</span> JavaScript, HTML, CSS, React, Tailwind CSS, Vite</p>
  <p><span class="lbl">Móvil y videojuegos:</span> Flutter, Android Studio, Unity, C#, Unreal Engine, C++, Blender</p>
  <p><span class="lbl">Sistemas:</span> Git, WordPress, redes, montaje y reparación de equipos, Gemini API</p>
  <h3>Idiomas y otros</h3>
  <p>Español nativo. Inglés B2. Carné de conducir B.</p>
  <h3>Contacto</h3>
  <p><a href="mailto:${CORREO}">${CORREO}</a> · <a href="${LINKEDIN}" target="_blank" rel="noreferrer">LinkedIn</a> · <a href="${GITHUB}" target="_blank" rel="noreferrer">GitHub</a> · <a href="${PDF}" target="_blank" rel="noreferrer">CV en PDF</a></p>`;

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
  texto('TURNO ' + String(Math.min(E.indice + (E.vecinoVisible ? 1 : 0), 6)).padStart(2, '0'), 357, 22, C.led);
  // Cartel
  R(352, 46, 80, 50, '#e6dcc2'); texto('SIN PARTE', 358, 52, '#3a3440'); texto('NO SE', 358, 66, C.rojo); texto('ATIENDE', 358, 79, C.rojo);
  R(356, 47, 3, 3, C.rojo); R(426, 47, 3, 3, C.rojo);
  // Reloj con la hora real
  const ahora = new Date();
  R(440, 52, 30, 30, C.ink); R(442, 54, 26, 26, '#e8e3d4');
  const m = ahora.getMinutes() / 60 * Math.PI * 2, h = (ahora.getHours() % 12 + ahora.getMinutes() / 60) / 12 * Math.PI * 2;
  for (let i = 0; i < 9; i++) R(454 + Math.round(Math.sin(m) * i * 1.2), 66 - Math.round(Math.cos(m) * i * 1.2), 2, 2, C.ink);
  for (let i = 0; i < 6; i++) R(454 + Math.round(Math.sin(h) * i * 1.2), 66 - Math.round(Math.cos(h) * i * 1.2), 2, 2, C.rojoO);
  // Tablón de corcho con los informes
  R(10, 12, 132, 90, '#5d3f27'); R(13, 15, 126, 84, C.corcho); trama(13, 15, 126, 84, C.corchoO, 3);
  R(13, 15, 126, 12, '#5d3f27'); texto('INFORMES', 46, 15, '#f0e6cf');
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
  hoja.innerHTML = html + `<button class="cerrar boton" id="cerrarHoja">${alCerrar ? 'Clavar en el tablón' : 'Cerrar'}</button>`;
  velo.classList.add('abierta');
  alCerrarLectura = alCerrar;
  const btn = document.getElementById('cerrarHoja'); btn.focus({preventScroll: true}); hoja.scrollTop = 0; btn.onclick = cerrarLectura;
  const copiar = document.getElementById('copiarCorreo');
  if (copiar) copiar.onclick = async () => { try { await navigator.clipboard.writeText(CORREO); document.getElementById('copiado').textContent = 'Copiado'; } catch { document.getElementById('copiado').textContent = CORREO; } };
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
  const lista = diag.length ? diag.map((d) => `<p class="mano">${d[1]}</p>`).join('') : '<p class="mano">…</p>';
  const breve = diag.length ? `<p class="mano">${diag[diag.length - 1][0]}</p>` : '<p class="mano">…</p>';
  return completo
    ? `<h2>Parte de incidencia ${pa.num}</h2><p><span class="lbl">Solicitante:</span> ${pa.de}</p><p><span class="lbl">Síntoma:</span> ${pa.largo}</p><p><span class="lbl">Prioridad:</span> ${pa.prioridad}</p><p class="lbl" style="margin-top:10px">Diagnóstico del técnico:</p>${lista}`
    : `<h3>Parte ${pa.num}</h3><p><span class="lbl">De:</span> ${pa.de.split(',')[0]}</p><p><span class="lbl">Síntoma:</span> ${pa.corto}</p><p class="lbl">Diagnóstico:</p>${breve}`;
}
function actualizarParte() {
  const p = E.parte; if (!p) return;
  const sello = p.querySelector('.sello');
  p.innerHTML = htmlParte(false); if (sello) p.appendChild(sello);
  p.dataset.completo = htmlParte(true) + (sello ? '<p style="color:#c8433a;font:400 30px/1 \'Jersey 10\'">RESUELTO</p>' : '');
}
function anotar(corto, largo = corto) { diag.push([corto, largo]); actualizarParte(); pitido(880, 0.04); }

/* ── Herramientas ─────────────────────────────────────────── */
function soltar() { E.herramienta = null; escena.style.cursor = ''; }
function coger(h) {
  if (E.herramienta === h) { soltar(); pitido(400, 0.03); return; }
  E.herramienta = h; escena.style.cursor = 'none'; pitido(520, 0.03);
  if (h === 'sello' && E.fase === 'diagnostico') decirPista('Todavía no está arreglado: el sello va al final.');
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
  if (dentro(p, Z.acreditacion) && !E.herramienta) { ev.stopPropagation(); leer(FICHA); return; }
  if (E.herramienta) {
    ev.stopPropagation(); ev.preventDefault();
    if (E.herramienta === 'sello') {
      const papel = document.elementsFromPoint(ev.clientX, ev.clientY).find((el) => el.classList?.contains('papel'));
      if (papel && papel === E.parte) sellar(); else decirPista('El sello va en el parte de incidencia.');
      return;
    }
    if (E.fase === 'diagnostico' && !E.caso.usar(E.herramienta, p, E.s)) decirPista('Ahí no hace nada. Úsala sobre lo que te han traído.');
    return;
  }
}, true);

lienzo.addEventListener('pointerdown', (ev) => {
  const p = aBase(ev);
  if (E.fase === 'espera' && dentro(p, Z.timbre)) { siguienteVecino(); return; }
  if (E.fase === 'diagnostico') E.caso.usar(null, p, E.s);
});

/* ── Flujo de cada vecino ─────────────────────────────────── */
async function siguienteVecino() {
  E.caso = CASOS[E.indice]; E.s = {}; diag = [];
  E.fase = 'llegando'; E.objetoVisible = false;
  pitido(1568, 0.25, 'triangle', 0.08);
  pantalla([`TURNO ${String(E.indice + 1).padStart(2, '0')}`, `EN COLA: ${CASOS.length - E.indice - 1}`, '', 'ATENDIENDO…']);
  decirPista('Llega un vecino a la ventanilla.');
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
  pantalla([`PARTE ${E.caso.parte.num}`, ...E.caso.parte.corto.toUpperCase().split(' ').reduce((a, w) => { const u = a[a.length - 1]; if (u && (u + ' ' + w).length <= 11) a[a.length - 1] = u + ' ' + w; else a.push(w); return a; }, []).slice(0, 3), '', 'LEE EL PARTE'.slice(0, 11)]);
  decirPista(E.caso.pista);
}

async function resuelto() {
  if (E.fase !== 'diagnostico') return;
  soltar(); E.fase = 'sellar';
  pitido(988, 0.12); await espera(140); pitido(1318, 0.18);
  pantalla([`PARTE ${E.caso.parte.num}`, 'ARREGLADO', '', 'FALTA EL', 'SELLO']);
  decirPista('Coge el sello de la bandeja y estampa RESUELTO en el parte.');
  await decir(E.caso.exito);
}

async function sellar() {
  if (E.fase !== 'sellar' || !E.parte || E.parte.querySelector('.sello')) return;
  const s = document.createElement('div'); s.className = 'sello'; s.textContent = 'RESUELTO'; E.parte.appendChild(s);
  soltar(); pitido(110, 0.15, 'square', 0.08); actualizarParte();
  E.fase = 'informe';
  await decir(E.caso.pregunta);
  const caso = E.caso;
  E.informe = crearPapel(`<h3>Informe ${caso.parte.num}</h3><p>${caso.nota.join(' · ')}</p><p class="lbl">Tócalo para leerlo</p>`, 176, 126, 'informe');
  E.informe.dataset.tipo = 'informe'; E.informe.dataset.completo = caso.informe;
  E.informe._alCerrar = () => clavar(E.indice);
  pitido(700, 0.06);
  decirPista('Ha salido el informe: léelo y clávalo en el tablón.');
  await espera(700);
  leer(caso.informe, 'informe', E.informe._alCerrar);
}

function crearNota(i, desde) {
  const caso = CASOS[i];
  const n = document.createElement('button');
  n.className = 'nota'; n.setAttribute('aria-label', `Informe ${caso.parte.num}`);
  n.innerHTML = `<b style="font:400 11px/10px 'Jersey 10'">${caso.parte.num}</b><br>${caso.nota[0]}<br>${caso.nota[1]}`;
  const [hx, hy] = HUECOS[i];
  n.style.left = `${desde ? desde.x : hx}px`; n.style.top = `${desde ? desde.y : hy}px`;
  n.onclick = () => leer(caso.informe, 'informe');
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
  await decir(E.caso.despedida);
  callar();
  for (let k = 0; k < 30; k++) { E.vecinoX += 6; await espera(16); }
  E.vecinoVisible = false; E.objetoVisible = false;
  E.parte?.remove(); E.parte = null;
  E.indice = i + 1;
  if (E.indice < CASOS.length) {
    E.fase = 'espera';
    pantalla(['RESUELTOS', `${E.indice} / ${CASOS.length}`, '', 'TOCA EL', 'TIMBRE']);
    decirPista(`Resueltos ${E.indice} de ${CASOS.length}. Toca el timbre para el siguiente vecino.`);
  } else final();
}

function final() {
  E.fase = 'fin'; E.caso = null;
  pantalla(['COLA VACÍA', '6 / 6', '', 'GRACIAS POR', 'JUGAR']);
  decirPista('Has atendido a todo el pueblo. Lee el papel de la ventanilla.');
  const c = crearPapel('<h3>Se busca técnico</h3><p>Contacto de Alonso</p><p class="lbl">Tócalo para leerlo</p>', 176, 126, 'contrato');
  c.dataset.tipo = 'contrato'; c.dataset.completo = CONTRATO;
}

/* ── Guardar el avance en este navegador ──────────────────── */
function guardar(n) { try { localStorage.setItem('ventanilla-resueltos', String(n)); } catch { /* sin almacenamiento */ } }
function cargar() { try { return Math.max(0, Math.min(CASOS.length, Number(localStorage.getItem('ventanilla-resueltos')) || 0)); } catch { return 0; } }

/* ── Atajo: Escalar a Alonso ──────────────────────────────── */
document.getElementById('escalar').onclick = async () => {
  if (E.fase === 'espera') await siguienteVecino();
  if (E.fase === 'diagnostico') { cerrarPantalla(); E.caso.auto(E.s); await resuelto(); }
  if (E.fase === 'sellar') await sellar();
  if (E.fase === 'informe' && !velo.classList.contains('abierta')) leer(E.caso.informe, 'informe', E.informe?._alCerrar);
};
document.getElementById('sonido').onclick = (e) => { E.sonido = !E.sonido; e.currentTarget.textContent = `Sonido: ${E.sonido ? 'sí' : 'no'}`; e.currentTarget.setAttribute('aria-pressed', E.sonido); };
document.getElementById('btnFicha').onclick = () => leer(FICHA);

/* ── Tutorial ─────────────────────────────────────────────── */
const TUTORIAL = `<h2>Cómo se juega</h2>
  <p>Eres el técnico de la ventanilla de soporte. Seis vecinos traen un problema; cada uno que resuelves deja un informe con una parte de mi currículum.</p>
  <ol class="tuto">
    <li>Toca el <b>timbre</b> dorado del mostrador para que pase el siguiente.</li>
    <li>Escucha al vecino y lee su <b>parte de incidencia</b>: toca un papel para leerlo y arrástralo para moverlo.</li>
    <li>Coge una herramienta de la <b>bandeja</b> (destornillador, tester o la pieza de repuesto) y úsala sobre lo que te han traído. Para soltarla, vuelve a tocarla en la bandeja o pulsa <kbd>Esc</kbd>.</li>
    <li>Algunos casos se arreglan en la <b>pantalla</b> que se abre: un fallo en el código, una llamada o una partida.</li>
    <li>Cuando esté arreglado, coge el <b>sello</b> y estampa RESUELTO en el parte.</li>
    <li>Lee el <b>informe</b> y clávalo en el <b>tablón</b> de la izquierda. Ahí puedes releer todos los informes cuando quieras.</li>
  </ol>
  <p>¿Con prisa? <b>Escalar a Alonso</b> resuelve el caso por ti. La <b>acreditación</b> que hay junto al monitor tiene todos mis datos.</p>
  <p><button class="boton" id="reiniciar" style="background:#2b2630">Empezar la partida de cero</button></p>`;
function abrirTutorial() {
  leer(TUTORIAL);
  document.getElementById('reiniciar').onclick = () => { guardar(0); location.reload(); };
}
document.getElementById('btnTuto').onclick = abrirTutorial;

/* ── Arranque ─────────────────────────────────────────────── */
const hechos = cargar();
for (let i = 0; i < hechos; i++) crearNota(i);
E.indice = hechos;
if (hechos >= CASOS.length) final();
else {
  pantalla(['SOPORTE TIC', `RESUELTOS ${hechos}/6`, '', 'TOCA EL', 'TIMBRE']);
  decirPista(hechos ? `Resueltos ${hechos} de 6. Toca el timbre para seguir.` : 'Toca el timbre del mostrador para atender al primer vecino.');
}
document.fonts.load('11px "Departure Mono"').finally(() => {
  ajustar(); requestAnimationFrame(bucle);
  let visto = false; try { visto = localStorage.getItem('ventanilla-tutorial') === '1'; localStorage.setItem('ventanilla-tutorial', '1'); } catch { /* nada */ }
  if (!visto) abrirTutorial();
});
