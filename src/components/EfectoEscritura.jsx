// Componente que reproduce el efecto de escritura y borrado de texto (máquina de escribir).
// Recibe un array de textos y los va escribiendo y borrando de forma cíclica,
// optimizando el borrado para no eliminar el prefijo común entre textos consecutivos.

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Efecto de escritura animada que cicla por un array de textos.
 * @param {string[]} texts        - Array de textos a mostrar en bucle.
 * @param {number}   typeSpeed    - Milisegundos entre cada letra al escribir (por defecto 80).
 * @param {number}   deleteSpeed  - Milisegundos entre cada borrado de letra (por defecto 50).
 * @param {number}   pauseDelay   - Pausa en ms antes de empezar a borrar (por defecto 1000).
 * @param {number}   startDelay   - Retardo inicial en ms antes de comenzar (por defecto 0).
 * @returns {JSX.Element} Un <span> con el texto animado y el cursor parpadeante.
 */
export default function EfectoEscritura({ texts, typeSpeed = 80, deleteSpeed = 50, pauseDelay = 1000, startDelay = 0 }) {
  // Texto que se muestra actualmente en pantalla (va creciendo/decreciendo)
  const [currentText, setCurrentText] = useState('');

  // Índice del texto actual dentro del array "texts"
  const [textIndex, setTextIndex] = useState(0);

  // Indica si estamos en fase de borrado o de escritura
  const [isDeleting, setIsDeleting] = useState(false);

  // Controla si ya ha pasado el retardo inicial
  const [started, setStarted] = useState(false);

  // Efecto que espera el retardo inicial antes de arrancar la animación
  useEffect(() => {
    const timeout = setTimeout(() => {
      setStarted(true);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [startDelay]);

  // Efecto principal que gestiona la lógica de escritura y borrado carácter a carácter
  useEffect(() => {
    if (!started) return;

    let timeout;
    const currentFullText = texts[textIndex];

    if (isDeleting) {
      // Calculamos cuántos caracteres comparte el texto actual con el siguiente
      // para no borrar el prefijo común y hacer la transición más fluida
      const nextText = texts[(textIndex + 1) % texts.length];
      let commonPrefixLength = 0;

      if (textIndex !== texts.length - 1) {
        while (
          commonPrefixLength < currentFullText.length &&
          commonPrefixLength < nextText.length &&
          currentFullText[commonPrefixLength] === nextText[commonPrefixLength]
        ) {
          commonPrefixLength++;
        }
      }

      if (currentText.length > commonPrefixLength) {
        // Borramos un carácter
        timeout = setTimeout(() => {
          setCurrentText(prev => prev.slice(0, -1));
        }, deleteSpeed);
      } else {
        // Terminamos el borrado y pasamos al siguiente texto
        setIsDeleting(false);
        setTextIndex(prev => (prev + 1) % texts.length);
      }
    } else {
      if (currentText.length < currentFullText.length) {
        // Escribimos un carácter más
        timeout = setTimeout(() => {
          setCurrentText(currentFullText.slice(0, currentText.length + 1));
        }, typeSpeed);
      } else {
        // Texto completo: esperamos la pausa antes de empezar a borrar
        const delay = textIndex === texts.length - 1 ? pauseDelay * 4 : pauseDelay;
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, delay);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, textIndex, texts, typeSpeed, deleteSpeed, pauseDelay, started]);

  return (
    <span>
      {/* Texto visible en cada momento */}
      {currentText}

      {/* Cursor parpadeante animado */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
        className="inline-block w-[3px] h-[0.9em] ml-1 align-baseline translate-y-[2px]"
        style={{ background: 'var(--accent)' }}
      />
    </span>
  );
}
