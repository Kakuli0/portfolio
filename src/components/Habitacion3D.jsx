// Habitación 3D explorable.
// Cada rincón de la habitación es una sección del portfolio: al pulsar el objeto
// (o su botón inferior) la cámara se acerca y se abre un panel con el contenido.
// El contenido sale de src/data/index.js y la escena usa solo primitivas de Three.js.

import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, useCursor } from '@react-three/drei';
import * as THREE from 'three';
import { informacionPersonal, tecnologias, proyectos, educacion, cursos } from '../data';

// Paleta: noche índigo, madera y la luz ámbar de la lámpara
const C = {
  fondo: '#0f1329',
  pared: '#2b3358',
  paredLado: '#252c4d',
  suelo: '#6b4a35',
  madera: '#9a6b45',
  ambar: '#ffbf69',
  pantalla: '#6fb6ff',
  coral: '#ff7a6b',
  texto: '#eef0ff',
  suave: '#aab1d6',
};

const TITULO = { fontFamily: "'Bricolage Grotesque', 'Inter', sans-serif" };
const REDUCIR_MOVIMIENTO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Cada categoría de habilidades tiene un color: el mismo en la estantería y en el panel
const CATEGORIAS = [['Frontend', C.coral], ['Backend', '#f2c14e'], ['Otros', C.pantalla]];

const SECCIONES = [
  { id: 'sobre-mi', nombre: 'Sobre mí' },
  { id: 'proyectos', nombre: 'Proyectos' },
  { id: 'habilidades', nombre: 'Habilidades' },
  { id: 'formacion', nombre: 'Formación' },
  { id: 'contacto', nombre: 'Contacto' },
];

const ETIQUETAS = {
  'sobre-mi': 'Sobre mí',
  proyectos: 'Escritorio: proyectos',
  habilidades: 'Estantería: habilidades',
  formacion: 'Pared de cuadros: formación',
  contacto: 'Mesita: contacto',
};

// Posición de la cámara y punto de mira para cada rincón
const POSES = {
  inicio: { pos: [6.2, 3.8, 6.8], look: [0, 1.1, 0] },
  'sobre-mi': { pos: [0.6, 2.1, 3.6], look: [0.6, 1.2, 0] },
  proyectos: { pos: [-0.6, 1.9, -0.5], look: [-0.6, 1.1, -3.3] },
  habilidades: { pos: [-0.5, 1.6, -0.5], look: [-3.6, 1.5, -0.5] },
  formacion: { pos: [2.5, 1.9, -0.6], look: [2.5, 1.9, -3.9] },
  contacto: { pos: [0.9, 1.9, 3.8], look: [2.8, 0.6, 1.8] },
};

/** Mueve la cámara suavemente hacia el rincón activo, con un leve efecto parallax. */
function Camara({ destino }) {
  const mira = useRef(new THREE.Vector3(...POSES.inicio.look));
  useFrame(({ camera, pointer }, dt) => {
    const { pos, look } = POSES[destino];
    const d = THREE.MathUtils.damp;
    camera.position.set(
      d(camera.position.x, pos[0] + pointer.x * 0.3, 2.5, dt),
      d(camera.position.y, pos[1] + pointer.y * 0.15, 2.5, dt),
      d(camera.position.z, pos[2], 2.5, dt),
    );
    mira.current.set(
      d(mira.current.x, look[0], 2.5, dt),
      d(mira.current.y, look[1], 2.5, dt),
      d(mira.current.z, look[2], 2.5, dt),
    );
    camera.lookAt(mira.current);
  });
  return null;
}

// Piezas básicas reutilizables: caja y cilindro con material estándar
function Caja({ p, s, c, e, rot }) {
  return (
    <mesh position={p} rotation={rot}>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} emissive={e ?? '#000000'} emissiveIntensity={e ? 0.9 : 0} roughness={0.8} />
    </mesh>
  );
}

function Cil({ p, r, h, c }) {
  return (
    <mesh position={p}>
      <cylinderGeometry args={[r, r, h, 24]} />
      <meshStandardMaterial color={c} roughness={0.8} />
    </mesh>
  );
}

/** Grupo clicable: muestra cursor de mano y una etiqueta al pasar el ratón. */
function Rincon({ id, activo, alElegir, position = [0, 0, 0], children }) {
  const [hover, setHover] = useState(false);
  useCursor(hover);
  return (
    <group
      position={position}
      onClick={(e) => { e.stopPropagation(); alElegir(id); }}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); }}
      onPointerOut={() => setHover(false)}
    >
      {children}
      {hover && activo !== id && (
        <Html center position={[0, 2.9, 0]} style={{ pointerEvents: 'none' }}>
          <span
            className="whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium"
            style={{ background: C.ambar, color: C.fondo }}
          >
            {ETIQUETAS[id]}
          </span>
        </Html>
      )}
    </group>
  );
}

function Sala() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color={C.suelo} />
      </mesh>
      <Caja p={[0, 2.5, -4]} s={[8, 5, 0.1]} c={C.pared} />
      <Caja p={[-4, 2.5, 0]} s={[0.1, 5, 8]} c={C.paredLado} />
    </>
  );
}

/** Sobre mí: alfombra con un icosaedro de alambre girando encima. */
function Alfombra() {
  const joya = useRef();
  useFrame((_, dt) => {
    if (joya.current && !REDUCIR_MOVIMIENTO) {
      joya.current.rotation.y += dt * 0.4;
      joya.current.rotation.x += dt * 0.2;
    }
  });
  return (
    <>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.8, 48]} />
        <meshStandardMaterial color={C.coral} />
      </mesh>
      <mesh ref={joya} position={[0, 1.5, 0]}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial color={C.ambar} wireframe emissive={C.ambar} emissiveIntensity={0.6} />
      </mesh>
    </>
  );
}

/** Proyectos: escritorio con monitor, teclado, taza y lámpara que ilumina la escena. */
function Escritorio() {
  return (
    <>
      <Caja p={[0, 0.8, 0]} s={[2.6, 0.08, 1.1]} c={C.madera} />
      {[-1.2, 1.2].flatMap((x) =>
        [-0.45, 0.45].map((z) => <Caja key={`${x}${z}`} p={[x, 0.4, z]} s={[0.08, 0.8, 0.08]} c="#3b2a1f" />),
      )}
      <Caja p={[0, 1.3, -0.25]} s={[1.3, 0.78, 0.05]} c="#161a30" />
      <Caja p={[0, 1.3, -0.22]} s={[1.2, 0.68, 0.02]} c={C.pantalla} e={C.pantalla} />
      {[0.2, 0.08, -0.04, -0.16, -0.28].map((y, i) => (
        <Caja key={i} p={[-0.3 + (i % 2) * 0.1, 1.3 + y, -0.205]} s={[0.5 + ((i * 3) % 4) * 0.12, 0.04, 0.005]} c={C.fondo} />
      ))}
      <Caja p={[0, 0.95, -0.25]} s={[0.12, 0.3, 0.1]} c="#161a30" />
      <Caja p={[0, 0.86, 0.2]} s={[0.9, 0.03, 0.3]} c="#d9dcff" />
      <Cil p={[-0.9, 0.9, 0.2]} r={0.07} h={0.14} c={C.coral} />
      <Caja p={[1.05, 1.19, -0.3]} s={[0.04, 0.7, 0.04]} c="#161a30" />
      <mesh position={[1.05, 1.55, -0.3]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial color={C.ambar} emissive={C.ambar} emissiveIntensity={1.5} />
      </mesh>
      <pointLight position={[1.05, 1.5, -0.1]} intensity={10} color={C.ambar} distance={7} />
    </>
  );
}

/** Habilidades: una balda por categoría y un bloque de color por cada tecnología. */
function Estanteria() {
  return (
    <>
      <Caja p={[-0.3, 1.65, 0]} s={[0.1, 1.7, 3.2]} c="#3b2a1f" />
      {CATEGORIAS.map(([cat, color], fila) => {
        const items = tecnologias.filter((t) => t.categoria === cat);
        const y = 0.9 + fila * 0.6;
        return (
          <group key={cat}>
            <Caja p={[0, y, 0]} s={[0.5, 0.05, 3.2]} c={C.madera} />
            {items.map((t, i) => {
              const h = 0.22 + ((i * 7) % 4) * 0.05;
              return (
                <Caja
                  key={t.nombre}
                  p={[0, y + 0.025 + h / 2, -1.35 + i * (2.7 / Math.max(items.length - 1, 1))]}
                  s={[0.3, h, 0.25]}
                  c={color}
                />
              );
            })}
          </group>
        );
      })}
    </>
  );
}

/** Formación: un cuadro en la pared por cada estudio reglado. */
function Cuadros() {
  const colores = [C.ambar, C.coral, C.pantalla, '#f2c14e'];
  return (
    <>
      {educacion.map((_, i) => (
        <group key={i} position={[(i - (educacion.length - 1) / 2) * 0.95, 1.9, 0]}>
          <Caja p={[0, 0, 0]} s={[0.8, 1.0, 0.05]} c={C.madera} />
          <Caja p={[0, 0, 0.03]} s={[0.64, 0.84, 0.02]} c={colores[i % colores.length]} />
        </group>
      ))}
    </>
  );
}

/** Contacto: mesita redonda con una carta sellada y una taza. */
function Mesita() {
  return (
    <>
      <Cil p={[0, 0.5, 0]} r={0.5} h={0.06} c={C.madera} />
      <Cil p={[0, 0.25, 0]} r={0.05} h={0.5} c="#3b2a1f" />
      <Caja p={[0, 0.54, 0]} s={[0.42, 0.02, 0.28]} c="#f4ecdf" />
      <Cil p={[0, 0.555, 0]} r={0.04} h={0.01} c={C.coral} />
      <Cil p={[0.3, 0.6, 0.12]} r={0.07} h={0.14} c={C.pantalla} />
    </>
  );
}

// Contenido del panel de cada sección
const TITULOS = {
  'sobre-mi': 'Sobre mí',
  proyectos: 'Proyectos',
  habilidades: 'Habilidades',
  formacion: 'Formación',
  contacto: 'Contacto',
};

const ENLACE = { color: C.ambar, textDecoration: 'underline', textUnderlineOffset: '4px' };

function Contenido({ id }) {
  if (id === 'sobre-mi') {
    return (
      <>
        <p className="leading-relaxed">{informacionPersonal.biografia}</p>
        <p className="mt-4 text-sm" style={{ color: C.ambar }}>
          {informacionPersonal.rol}, {informacionPersonal.ubicacion}
        </p>
      </>
    );
  }
  if (id === 'proyectos') {
    return proyectos.map((p) => (
      <article key={p.id} className="mb-6 last:mb-0">
        <h3 className="text-lg font-semibold" style={TITULO}>{p.titulo}</h3>
        <p className="text-sm" style={{ color: C.suave }}>{p.subtitulo}, {p.periodo}</p>
        <p className="mt-2 text-sm leading-relaxed">{p.descripcion}</p>
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-medium" style={ENLACE}>
            Ver demo
          </a>
        )}
      </article>
    ));
  }
  if (id === 'habilidades') {
    return CATEGORIAS.map(([cat, color]) => (
      <section key={cat} className="mb-5 last:mb-0">
        <h3 className="mb-1 flex items-center gap-2 text-base font-semibold" style={TITULO}>
          <span className="inline-block h-3 w-3 rounded-sm" style={{ background: color }} />
          {cat}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: C.suave }}>
          {tecnologias.filter((t) => t.categoria === cat).map((t) => t.nombre).join(', ')}
        </p>
      </section>
    ));
  }
  if (id === 'formacion') {
    return (
      <>
        {educacion.map((e) => (
          <article key={e.titulo} className="mb-4">
            <h3 className="text-base font-semibold" style={TITULO}>{e.titulo}</h3>
            <p className="text-sm" style={{ color: C.suave }}>{e.institucion}, {e.periodo}</p>
          </article>
        ))}
        <h3 className="mb-2 mt-6 text-base font-semibold" style={TITULO}>Cursos</h3>
        {cursos.map((c) => (
          <p key={c.titulo} className="mb-1 text-sm" style={{ color: C.suave }}>{c.titulo} ({c.año})</p>
        ))}
      </>
    );
  }
  return (
    <>
      <ul className="space-y-3 text-sm">
        <li><a href={`mailto:${informacionPersonal.correo}`} style={ENLACE}>{informacionPersonal.correo}</a></li>
        <li><a href={informacionPersonal.linkedin} target="_blank" rel="noopener noreferrer" style={ENLACE}>LinkedIn</a></li>
        <li><a href={informacionPersonal.github} target="_blank" rel="noopener noreferrer" style={ENLACE}>GitHub</a></li>
      </ul>
      <a
        href={informacionPersonal.urlCv}
        download
        className="mt-6 inline-block rounded-full px-5 py-2 text-sm font-semibold"
        style={{ background: C.ambar, color: C.fondo }}
      >
        Descargar currículum
      </a>
    </>
  );
}

function Panel({ id, alCerrar }) {
  return (
    <aside
      aria-labelledby="panel-titulo"
      className="absolute bottom-24 right-4 top-4 z-10 w-[min(27rem,calc(100%-2rem))] overflow-y-auto rounded-2xl p-6 shadow-2xl"
      style={{ background: 'rgba(15,19,41,0.94)', color: C.texto, border: `1px solid ${C.ambar}44` }}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <h2 id="panel-titulo" className="text-3xl font-bold leading-tight" style={TITULO}>{TITULOS[id]}</h2>
        <button
          onClick={alCerrar}
          className="rounded-full px-3 py-1 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffbf69]"
          style={{ border: `1px solid ${C.suave}66`, color: C.suave }}
        >
          Cerrar
        </button>
      </div>
      <Contenido id={id} />
    </aside>
  );
}

/**
 * Escena completa: canvas 3D, cabecera, botones de navegación y panel de contenido.
 * @param {Function} alVersionClasica - Callback para volver a la web de scroll tradicional.
 */
export default function Habitacion3D({ alVersionClasica }) {
  // Rincón seleccionado (null = vista general de la habitación)
  const [activo, setActivo] = useState(null);

  // Escape cierra el panel y devuelve la cámara a la vista general
  useEffect(() => {
    const alPulsar = (e) => { if (e.key === 'Escape') setActivo(null); };
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  }, []);

  return (
    <div className="fixed inset-0" style={{ background: C.fondo }}>
      <style>{"@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap');"}</style>

      <Canvas dpr={[1, 1.5]} camera={{ position: POSES.inicio.pos, fov: 42 }} onPointerMissed={() => setActivo(null)}>
        <color attach="background" args={[C.fondo]} />
        <ambientLight intensity={0.6} color="#9aa8ff" />
        <directionalLight position={[-4, 6, 5]} intensity={0.7} color="#c3ccff" />
        <Camara destino={activo ?? 'inicio'} />
        <Sala />
        <Rincon id="sobre-mi" activo={activo} alElegir={setActivo}><Alfombra /></Rincon>
        <Rincon id="proyectos" activo={activo} alElegir={setActivo} position={[-1.2, 0, -3.3]}><Escritorio /></Rincon>
        <Rincon id="habilidades" activo={activo} alElegir={setActivo} position={[-3.6, 0, 0]}><Estanteria /></Rincon>
        <Rincon id="formacion" activo={activo} alElegir={setActivo} position={[1.9, 0, -3.9]}><Cuadros /></Rincon>
        <Rincon id="contacto" activo={activo} alElegir={setActivo} position={[2.8, 0, 1.8]}><Mesita /></Rincon>
      </Canvas>

      <header className="absolute left-6 top-6 z-10 max-w-xs">
        <h1 className="text-2xl font-bold leading-tight" style={{ ...TITULO, color: C.texto }}>
          {informacionPersonal.nombre}
        </h1>
        <p className="mt-1 text-sm" style={{ color: C.suave }}>
          {informacionPersonal.rol}. Pulsa los objetos de la habitación o usa los botones de abajo.
        </p>
        <button
          onClick={alVersionClasica}
          className="mt-3 text-sm underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ffbf69]"
          style={{ color: C.ambar }}
        >
          Ver versión clásica
        </button>
      </header>

      <nav aria-label="Rincones de la habitación" className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-wrap justify-center gap-2">
        {SECCIONES.map((s) => (
          <button
            key={s.id}
            onClick={() => setActivo(s.id)}
            aria-pressed={activo === s.id}
            className="rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffbf69]"
            style={
              activo === s.id
                ? { background: C.ambar, color: C.fondo }
                : { background: 'rgba(15,19,41,0.85)', color: C.texto, border: '1px solid rgba(238,240,255,0.25)' }
            }
          >
            {s.nombre}
          </button>
        ))}
      </nav>

      {activo && <Panel id={activo} alCerrar={() => setActivo(null)} />}
    </div>
  );
}
