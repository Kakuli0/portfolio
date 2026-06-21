import BarraNavegacion from './components/BarraNavegacion';
import Inicio from './components/Inicio';
import SobreMi from './components/SobreMi';
import Habilidades from './components/Habilidades';
import Proyectos from './components/Proyectos';
import Formacion from './components/Formacion';
import Contacto from './components/Contacto';
import PieDePagina from './components/PieDePagina';

import ThemeToggle from './components/ThemeToggle';

export default function App() {
  return (
    <div className="relative min-h-screen text-text-main transition-colors duration-300" style={{ background: 'var(--bg-deep)' }}>
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% -5%, rgba(217,123,58,0.07) 0%, transparent 70%)',
        }}
      />

      <BarraNavegacion />
      <ThemeToggle />

      <main>
        <Inicio />
        <SobreMi />
        <Habilidades />
        <Proyectos />
        <Formacion />
        <Contacto />
      </main>

      <PieDePagina />
    </div>
  );
}