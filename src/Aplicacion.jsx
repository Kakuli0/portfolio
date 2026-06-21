// Componente raíz de la aplicación.
// Ensambla todos los bloques de la página en orden:
// barra de navegación, secciones del portfolio y pie de página.
// También incluye el degradado decorativo de fondo y el botón de cambio de tema.

import BarraNavegacion from './components/BarraNavegacion';
import Inicio from './components/Inicio';
import SobreMi from './components/SobreMi';
import Habilidades from './components/Habilidades';
import Proyectos from './components/Proyectos';
import Formacion from './components/Formacion';
import Contacto from './components/Contacto';
import PieDePagina from './components/PieDePagina';
import CambiarTema from './components/CambiarTema';

/**
 * Componente principal que estructura toda la página.
 * @returns {JSX.Element} La aplicación completa renderizada.
 */
export default function Aplicacion() {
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
