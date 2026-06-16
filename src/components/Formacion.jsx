import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { educacion, cursos, idiomas } from '../data';

function ItemLineaTiempo({ item, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 * index }}
      className="relative pl-8 pb-8 border-l border-slate-dark/50 last:border-transparent last:pb-0"
      id={`educacion-item-${index}`}
    >
      <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-teal-accent -translate-x-1.5 ring-4 ring-navy" />

      <span className="font-mono text-xs text-teal-accent block mb-1">{item.periodo}</span>
      <h3 className="text-slate-primary font-semibold text-base mb-0.5">{item.titulo}</h3>
      <p className="text-slate-secondary text-sm mb-1">{item.institucion}</p>
      <p className="text-slate-secondary/60 text-xs mb-2 font-mono">{item.ubicacion}</p>

      {item.detalles && item.detalles.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {item.detalles.map((d) => (
            <li key={d} className="tag">{d}</li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

function ItemCurso({ course, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.1 * index }}
      className="glass-card p-4"
      id={`course-item-${index}`}
    >
      <div className="flex justify-between items-start gap-2 mb-1">
        <span className="font-mono text-xs text-teal-accent">{course.año}</span>
        <span className="font-mono text-xs text-slate-secondary/60">{course.horas}</span>
      </div>
      <p className="text-slate-primary text-sm font-medium mb-1">{course.titulo}</p>
      <p className="text-slate-secondary text-xs">{course.institucion}</p>
    </motion.div>
  );
}

export default function Formacion() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="formacion" className="py-24 px-6 bg-navy-light/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          data-number="04."
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Formación
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <motion.h3
              className="text-slate-primary font-semibold mb-8 font-mono text-sm uppercase tracking-widest"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Estudios reglados
            </motion.h3>
            {educacion.map((item, i) => (
              <ItemLineaTiempo key={i} item={item} index={i} isInView={isInView} />
            ))}

            <motion.div
              className="mt-10"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              <h3 className="text-slate-primary font-semibold mb-4 font-mono text-sm uppercase tracking-widest">
                Idiomas
              </h3>
              <div className="space-y-4">
                {idiomas.map((lang) => (
                  <div key={lang.nombre} id={`lang-${lang.nombre.toLowerCase()}`}>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-primary text-sm font-medium">{lang.nombre}</span>
                      <span className="font-mono text-xs text-teal-accent">{lang.nivel}</span>
                    </div>
                    <div className="h-1 bg-slate-dark/50 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-teal-accent rounded-full"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${lang.porcentaje}%` } : {}}
                        transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div>
            <motion.h3
              className="text-slate-primary font-semibold mb-8 font-mono text-sm uppercase tracking-widest"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Cursos y certificaciones
            </motion.h3>
            <div className="grid grid-cols-1 gap-4">
              {cursos.map((course, i) => (
                <ItemCurso key={i} course={course} index={i} isInView={isInView} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}