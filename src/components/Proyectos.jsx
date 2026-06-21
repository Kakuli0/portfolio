// Sección de proyectos destacados del portfolio.
// Itera sobre el array de proyectos del fichero de datos y renderiza
// una TarjetaProyecto por cada uno en una lista vertical.

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { proyectos } from '../data';
import TarjetaProyecto from './TarjetaProyecto';

/**
 * Sección que lista todos los proyectos del portfolio.
 * @returns {JSX.Element} Sección con título, descripción introductoria y tarjetas de proyectos.
 */
export default function Proyectos() {
  // Referencia al contenedor para detectar la entrada en el viewport
  const ref = useRef(null);
  const estaEnVista = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="proyectos" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Título de sección animado desde la izquierda */}
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={estaEnVista ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Proyectos
        </motion.h2>

        {/* Texto introductorio de la sección */}
        <motion.p
          className="mb-12 max-w-5xl"
          style={{ color: 'var(--text-muted)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={estaEnVista ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Proyectos reales que he desarrollado durante mi formación y en competiciones.
          Cada uno refleja un aprendizaje y un reto diferente.
        </motion.p>

        {/* Lista de tarjetas de proyecto generada dinámicamente */}
        <div className="flex flex-col gap-8">
          {proyectos.map((proyecto, i) => (
            <TarjetaProyecto key={proyecto.id} project={proyecto} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}