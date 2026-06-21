// Barra de navegación fija en la parte superior de la página.
// Muestra el logo con el nombre del autor, los enlaces a cada sección
// y el botón para descargar el currículum. En móvil, los enlaces se
// colapsan en un menú hamburguesa.

import { useState, useEffect } from 'react';
import { informacionPersonal } from '../data';

// Lista de enlaces de navegación con su etiqueta y destino de ancla
const enlacesNav = [
  { label: 'Sobre mí',    href: '#sobre-mi' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Proyectos',   href: '#proyectos' },
  { label: 'Formación',   href: '#formacion' },
  { label: 'Contacto',    href: '#contacto' },
];

/**
 * Barra de navegación principal del portfolio.
 * Se vuelve semitransparente con blur al hacer scroll.
 * @returns {JSX.Element} Cabecera con nav, logo, enlaces y menú hamburguesa.
 */
export default function BarraNavegacion() {
  // Indica si el usuario ha hecho scroll para aplicar el fondo difuminado
  const [scrolled,  setScrolled]  = useState(false);

  // Controla si el menú hamburguesa está abierto (solo en móvil)
  const [menuOpen,  setMenuOpen]  = useState(false);

  // Escucha el evento de scroll y actualiza el estado "scrolled"
  useEffect(() => {
    const alHacerScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', alHacerScroll);
    return () => window.removeEventListener('scroll', alHacerScroll);
  }, []);

  /**
   * Cierra el menú hamburguesa al pulsar un enlace (solo útil en móvil).
   */
  const alPulsarEnlace = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg-deep/90 backdrop-blur-md shadow-lg shadow-black/30' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo: nombre completo en tipografía serif itálica */}
        <a
          href="#inicio"
          id="nav-logo"
          className="font-display italic text-accent text-lg font-bold tracking-wide hover:opacity-75 transition-opacity"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Alonso Coronado
        </a>

        {/* Menú de navegación para pantallas medianas y grandes */}
        <ul className="hidden md:flex items-center gap-8">
          {enlacesNav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                id={`nav-link-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                className="text-sm text-text-muted hover:text-text-main transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}

          {/* Botón de descarga del currículum */}
          <li>
            <a
              href={informacionPersonal.urlCv}
              download
              id="nav-descargar-cv"
              className="btn-primary text-sm"
            >
              Curriculum
            </a>
          </li>
        </ul>

        {/* Botón hamburguesa: visible solo en móvil */}
        <button
          id="nav-hamburguesa"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none"
          aria-label="Abrir menú"
        >
          {/* Las tres barras se transforman en una X cuando el menú está abierto */}
          <span className={`block w-6 h-0.5 bg-accent transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-accent transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-accent transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Menú desplegable para móvil (visible solo cuando menuOpen === true) */}
      {menuOpen && (
        <div className="md:hidden bg-bg-mid/95 backdrop-blur-md border-t border-text-dim/20">
          <ul className="flex flex-col items-center gap-6 py-8">
            {enlacesNav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={alPulsarEnlace}
                  className="text-text-muted hover:text-text-main transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={informacionPersonal.urlCv} download className="btn-primary">
                Curriculum
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}