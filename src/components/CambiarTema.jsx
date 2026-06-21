// Botón flotante para alternar entre el tema oscuro y el tema claro.
// Guarda la preferencia del usuario en localStorage y la aplica al cargar la página.
// Se sitúa fijo en la esquina inferior derecha de la pantalla.

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Botón de alternancia de tema claro/oscuro.
 * Lee la preferencia guardada en localStorage al montar el componente.
 * Añade o elimina la clase "light" del elemento <html> para cambiar la paleta de colores.
 * @returns {JSX.Element} Botón circular animado con icono de sol o luna.
 */
export default function CambiarTema() {
  // Estado que indica si el tema activo es claro (true) u oscuro (false)
  const [esClaro, setEsClaro] = useState(false);

  // Al montar el componente, lee el tema guardado o detecta la preferencia del sistema
  useEffect(() => {
    const temaGuardado = localStorage.getItem('theme');
    const prefiereclaro = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;

    if (temaGuardado === 'light' || (!temaGuardado && prefiereclaro)) {
      setEsClaro(true);
      document.documentElement.classList.add('light');
    }
  }, []);

  /**
   * Alterna entre tema claro y oscuro, actualizando la clase del <html> y el localStorage.
   */
  const alternarTema = () => {
    if (esClaro) {
      // Cambiar a tema oscuro
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
      setEsClaro(false);
    } else {
      // Cambiar a tema claro
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
      setEsClaro(true);
    }
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      onClick={alternarTema}
      id="btn-cambiar-tema"
      className="fixed bottom-6 right-6 z-50 p-3 rounded-full border shadow-lg transition-colors duration-300"
      style={{
        background: 'var(--bg-mid)',
        borderColor: 'var(--accent)',
        color: 'var(--accent)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--accent)';
        e.currentTarget.style.color = 'var(--bg-deep)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'var(--bg-mid)';
        e.currentTarget.style.color = 'var(--accent)';
      }}
      aria-label="Cambiar tema"
    >
      {/* Icono luna: visible cuando el tema es claro (para pasar a oscuro) */}
      {esClaro ? (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      ) : (
        /* Icono sol: visible cuando el tema es oscuro (para pasar a claro) */
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )}
    </motion.button>
  );
}
