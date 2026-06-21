import { useState, useEffect } from 'react';
import { informacionPersonal } from '../data';

const navLinks = [
  { label: 'Sobre mí',   href: '#sobre-mi' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Proyectos',  href: '#proyectos' },
  { label: 'Formación',  href: '#formacion' },
  { label: 'Contacto',   href: '#contacto' },
];

export default function BarraNavegacion() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg-deep/90 backdrop-blur-md shadow-lg shadow-black/30' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo — nombre completo en serif */}
        <a
          href="#inicio"
          id="nav-logo"
          className="font-display italic text-accent text-lg font-bold tracking-wide hover:opacity-75 transition-opacity"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Alonso Coronado
        </a>

        {/* Desktop links — sin números */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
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
          <li>
            <a
              href={informacionPersonal.urlCv}
              download
              id="nav-download-cv"
              className="btn-primary text-sm"
            >
              Curriculum
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          id="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none"
          aria-label="Abrir menú"
        >
          <span className={`block w-6 h-0.5 bg-accent transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-accent transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-accent transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-bg-mid/95 backdrop-blur-md border-t border-text-dim/20">
          <ul className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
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