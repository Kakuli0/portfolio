import { useState, useEffect } from 'react';
import { personalInfo } from '../data';

const navLinks = [
  { label: 'Sobre mí', href: '#sobre-mi', number: '01' },
  { label: 'Habilidades', href: '#habilidades', number: '02' },
  { label: 'Proyectos', href: '#proyectos', number: '03' },
  { label: 'Formación', href: '#formacion', number: '04' },
  { label: 'Contacto', href: '#contacto', number: '05' },
];

export default function BarraNavegacion() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-navy/90 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#inicio"
          className="font-mono text-teal-accent text-xl font-semibold tracking-wider hover:opacity-70 transition-opacity"
          id="nav-logo"
        >
          AC
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                id={`nav-link-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                className="font-mono text-sm text-slate-secondary hover:text-teal-accent transition-colors duration-200"
              >
                <span className="text-teal-accent mr-1">{link.number}.</span>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={personalInfo.cvUrl}
              download
              id="nav-download-cv"
              className="btn-primary text-sm"
            >
              Curriculum
            </a>
          </li>
        </ul>

        <button
          id="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none"
          aria-label="Abrir menú"
        >
          <span
            className={`block w-6 h-0.5 bg-teal-accent transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-teal-accent transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-teal-accent transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-navy-light/95 backdrop-blur-md border-t border-slate-dark/30">
          <ul className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="font-mono text-slate-secondary hover:text-teal-accent transition-colors"
                >
                  <span className="text-teal-accent mr-1">{link.number}.</span>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={personalInfo.cvUrl} download className="btn-primary">
                Curriculum
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
