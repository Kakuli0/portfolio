import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { proyectos } from '../data';
import TarjetaProyecto from './TarjetaProyecto';

export default function Proyectos() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="proyectos" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          data-number="03."
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Proyectos
        </motion.h2>

        <motion.p
          className="text-slate-secondary mb-12 max-w-5xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Proyectos reales que he desarrollado durante mi formación y en competiciones.
          Cada uno refleja un aprendizaje y un reto diferente.
        </motion.p>

        <div className="flex flex-col gap-8">
          {proyectos.map((project, i) => (
            <TarjetaProyecto key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}