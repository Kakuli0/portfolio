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
      className="relative pl-7 pb-8 last:pb-0"
      style={{ borderLeft: '1px solid var(--text-dim)', opacity: undefined }}
      id={`educacion-item-${index}`}
    >
      {/* Punto de la línea de tiempo */}
      <div
        className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full -translate-x-[5px]"
        style={{ background: 'var(--accent)', boxShadow: '0 0 0 3px var(--bg-mid)' }}
      />

      <span className="font-mono text-xs block mb-1" style={{ color: 'var(--accent)' }}>
        {item.periodo}
      </span>
      <h3 className="font-semibold text-sm mb-0.5" style={{ color: 'var(--text-main)' }}>
        {item.titulo}
      </h3>
      <p className="text-sm mb-0.5" style={{ color: 'var(--text-muted)' }}>
        {item.institucion}
      </p>
      <p className="font-mono text-xs" style={{ color: 'var(--text-dim)' }}>
        {item.ubicacion}
      </p>

      {/* Detalles como texto, no chips */}
      {item.detalles && item.detalles.length > 0 && (
        <p className="text-xs mt-2" style={{ color: 'var(--text-dim)' }}>
          {item.detalles.join(' · ')}
        </p>
      )}
    </motion.div>
  );
}

function ItemCurso({ course, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.1 * index }}
      className="py-4 border-b last:border-b-0"
      style={{ borderColor: 'var(--text-dim)', opacity: undefined }}
      id={`course-item-${index}`}
    >
      <div className="flex justify-between items-start gap-4 mb-0.5">
        <p className="text-sm font-medium" style={{ color: 'var(--text-main)' }}>
          {course.titulo}
        </p>
        <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--accent)' }}>
          {course.año}
        </span>
      </div>
      <div className="flex justify-between items-center">
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          {course.institucion}
        </p>
        <span className="font-mono text-xs" style={{ color: 'var(--text-dim)' }}>
          {course.horas}
        </span>
      </div>
    </motion.div>
  );
}

export default function Formacion() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="formacion" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Formación
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Columna izquierda: estudios + idiomas */}
          <div>
            <motion.h3
              className="text-xs font-mono uppercase tracking-widest mb-7"
              style={{ color: 'var(--accent)' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Estudios reglados
            </motion.h3>

            {educacion.map((item, i) => (
              <ItemLineaTiempo key={i} item={item} index={i} isInView={isInView} />
            ))}

            {/* Idiomas — sin barra de porcentaje */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              <h3
                className="text-xs font-mono uppercase tracking-widest mb-5"
                style={{ color: 'var(--accent)' }}
              >
                Idiomas
              </h3>
              <div className="space-y-3">
                {idiomas.map((lang) => (
                  <div
                    key={lang.nombre}
                    id={`lang-${lang.nombre.toLowerCase()}`}
                    className="flex justify-between items-center py-2 border-b"
                    style={{ borderColor: 'var(--text-dim)' }}
                  >
                    <span className="text-sm font-medium" style={{ color: 'var(--text-main)' }}>
                      {lang.nombre}
                    </span>
                    <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                      {lang.nivel}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Columna derecha: cursos */}
          <div>
            <motion.h3
              className="text-xs font-mono uppercase tracking-widest mb-7"
              style={{ color: 'var(--accent)' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Cursos y certificaciones
            </motion.h3>
            <div>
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