// Sección de habilidades técnicas del portfolio.
// Muestra las tecnologías agrupadas por categoría (Frontend, Backend, Otros)
// en tres columnas, como listas de texto en lugar de chips repetitivos.

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { tecnologias } from '../data';

// Categorías disponibles para agrupar las tecnologías
const categorias = ['Frontend', 'Backend', 'Otros'];

/**
 * Sección de habilidades agrupadas por categoría.
 * Las tecnologías se muestran como listas simples con un punto de acento,
 * evitando el exceso de chips/etiquetas típico de los diseños generados por IA.
 * @returns {JSX.Element} Sección con tres columnas de habilidades técnicas.
 */
export default function Habilidades() {
  // Referencia al contenedor para detectar cuándo entra en el viewport
  const ref = useRef(null);
  const estaEnVista = useInView(ref, { once: true, margin: '-100px' });

  // Agrupamos las tecnologías del array de datos por su campo "categoria"
  const agrupadas = categorias.map((cat) => ({
    cat,
    items: tecnologias.filter((s) => s.categoria === cat),
  }));

  return (
    <section id="habilidades" className="py-24 px-6" style={{ background: 'var(--bg-mid)' }}>
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Título de sección animado */}
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={estaEnVista ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Habilidades
        </motion.h2>

        {/* Grid de tres columnas, una por cada categoría */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          initial={{ opacity: 0, y: 20 }}
          animate={estaEnVista ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {agrupadas.map(({ cat, items }, gi) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={estaEnVista ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * gi }}
            >
              {/* Encabezado de categoría con línea decorativa */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="text-xs font-mono uppercase tracking-widest"
                  style={{ color: 'var(--accent)' }}
                >
                  {cat}
                </span>
                <div
                  className="flex-1 h-px"
                  style={{ background: 'var(--text-dim)', opacity: 0.4 }}
                />
              </div>

              {/* Lista de tecnologías de esta categoría */}
              <ul className="space-y-2.5">
                {items.map((skill, i) => (
                  <motion.li
                    key={skill.nombre}
                    id={`habilidad-${skill.nombre.toLowerCase().replace(/[\s.+]/g, '-')}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={estaEnVista ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.15 * gi + 0.06 * i }}
                    className="flex items-center gap-2.5 group cursor-default"
                  >
                    {/* Punto decorativo de acento que crece al hover */}
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0 transition-all duration-300 group-hover:scale-150"
                      style={{ background: 'var(--accent)', opacity: 0.6 }}
                    />
                    {/* Nombre de la tecnología */}
                    <span
                      className="text-sm transition-colors duration-200 group-hover:text-text-main"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {skill.nombre}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}