// Componente raíz de la aplicación.
// Ofrece dos modos: la habitación 3D explorable y la versión clásica de scroll.
// El modo inicial es la habitación 3D en pantallas grandes; en móvil o con
// "reducir movimiento" activado arranca la versión clásica. La elección se recuerda.

import { lazy, Suspense, useState } from 'react';
import BarraNavegacion from './components/BarraNavegacion';
import Inicio from './components/Inicio';
import SobreMi from './components/SobreMi';
import Habilidades from './components/Habilidades';
import Proyectos from './components/Proyectos';
import Formacion from './components/Formacion';
import Contacto from './components/Contacto';
import PieDePagina from './components/PieDePagina';
import CambiarTema from './components/CambiarTema';

// La escena 3D se carga solo cuando hace falta, para no penalizar la versión clásica
const Habitacion3D = lazy(() => import('./components/Habitacion3D'));

/** Decide el modo con el que arranca la web: preferencia guardada o según el dispositivo. */
function modoInicial() {
  try {
    const guardado = localStorage.getItem('modo-portfolio');
    if (guardado === '3d' || guardado === 'clasica') return guardado;
  } catch {
    // Sin acceso a localStorage: se decide por el dispositivo
  }
  const esMovil = window.innerWidth < 768;
  const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return esMovil || reducirMovimiento ? 'clasica' : '3d';
}

/**
 * Componente principal que estructura toda la página.
 * @returns {JSX.Element} La aplicación completa renderizada.
 */
export default function Aplicacion() {
  const [modo, setModo] = useState(modoInicial);

  /** Cambia de modo y lo guarda para la próxima visita. */
  const cambiarModo = (nuevoModo) => {
    setModo(nuevoModo);
    try {
      localStorage.setItem('modo-portfolio', nuevoModo);
    } catch {
      // Si no se puede guardar, el cambio sigue valiendo para esta visita
    }
  };

  if (modo === '3d') {
    return (
      <Suspense
        fallback={
          <p
            className="fixed inset-0 flex items-center justify-center text-sm"
            style={{ background: '#0f1329', color: '#ffbf69' }}
          >
            Preparando la habitación…
          </p>
        }
      >
        <Habitacion3D alVersionClasica={() => cambiarModo('clasica')} />
      </Suspense>
    );
  }

  return (
    <div
      className="relative min-h-screen text-text-main transition-colors duration-300"
      style={{ background: 'var(--bg-deep)' }}
    >
      {/* Degradado decorativo fijo en la parte superior de la página */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% -5%, rgba(217,123,58,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Barra de navegación fija en la parte superior */}
      <BarraNavegacion />

      {/* Botón flotante para alternar entre modo claro y oscuro */}
      <CambiarTema />

      {/* Botón para volver a la habitación 3D */}
      <button
        onClick={() => cambiarModo('3d')}
        className="btn-primary fixed bottom-6 left-6 z-50 text-sm"
        style={{ background: 'var(--bg-mid)' }}
      >
        Ver habitación 3D
      </button>

      {/* Secciones del portfolio en orden de scroll */}
      <main>
        <Inicio />
        <SobreMi />
        <Habilidades />
        <Proyectos />
        <Formacion />
        <Contacto />
      </main>

      {/* Pie de página con redes sociales y créditos */}
      <PieDePagina />
    </div>
  );
}
