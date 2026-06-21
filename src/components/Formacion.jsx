// Sección de formación académica y complementaria del portfolio.
// Muestra en dos columnas: a la izquierda los estudios reglados (línea de tiempo)
// e idiomas; a la derecha los cursos y certificaciones en formato de lista.

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { educacion, cursos, idiomas } from '../data';

/**
 * Componente de un elemento de la línea de tiempo de estudios reglados.
 * @param {Object}  item       - Objeto con los datos del estudio (titulo, institucion, periodo, etc.).
 * @param {number}  index      - Posición en la lista, usado para el delay de animación.
 * @param {boolean} estaEnVista - Si la sección ha entrado en el viewport.
 * @returns {JSX.Element} Entrada de la línea de tiempo con punto de acento y texto.
 */
function ElementoLineaTiempo({ item, index, estaEnVista }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={estaEnVista ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 * index }}
      className="relative pl-7 pb-8 last:pb-0"
      style={{ borderLeft: '1px solid var(--text-dim)' }}
      id={`educacion-item-${index}`}
    >
      {/* Punto circular de la línea de tiempo con sombra del fondo para simular el "hueco" */}
      <div
        className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full -translate-x-[5px]"
        style={{ background: 'var(--accent)', boxShadow: '0 0 0 3px var(--bg-mid)' }}
      />

      {/* Período académico */}
      <span className="font-mono text-xs block mb-1" style={{ color: 'var(--accent)' }}>
        {item.periodo}
      </span>

      {/* Nombre del título o ciclo */}
      <h3 className="font-semibold text-sm mb-0.5" style={{ color: 'var(--text-main)' }}>
        {item.titulo}
      </h3>

      {/* Nombre del centro educativo */}
      <p className="text-sm mb-0.5" style={{ color: 'var(--text-muted)' }}>
        {item.institucion}
      </p>

      {/* Ubicación del centro */}
      <p className="font-mono text-xs" style={{ color: 'var(--text-dim)' }}>
        {item.ubicacion}
      </p>

      {/* Contenidos principales del ciclo separados por punto medio (sin chips) */}
      {item.detalles && item.detalles.length > 0 && (
        <p className="text-xs mt-2" style={{ color: 'var(--text-dim)' }}>
          {item.detalles.join(' · ')}
        </p>
      )}
    </motion.div>
  );
}

/**
 * Componente de una fila de curso o certificación.
 * @param {Object}  course     - Objeto con los datos del curso (titulo, institucion, año, horas).
 * @param {number}  index      - Posición en la lista, usada para el delay de animación.
 * @param {boolean} estaEnVista - Si la sección ha entrado en el viewport.
 * @returns {JSX.Element} Fila con título, institución, año y horas del curso.
 */
function ElementoCurso({ course, index, estaEnVista }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={estaEnVista ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.1 * index }}
      className="py-4 border-b last:border-b-0"
      style={{ borderColor: 'var(--text-dim)' }}
      id={`curso-item-${index}`}
    >
      {/* Fila superior: título del curso y año */}
      <div className="flex justify-between items-start gap-4 mb-0.5">
        <p className="text-sm font-medium" style={{ color: 'var(--text-main)' }}>
          {course.titulo}
        </p>
        <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--accent)' }}>
          {course.año}
        </span>
      </div>

      {/* Fila inferior: institución y duración en horas */}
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

/**
 * Sección de formación del portfolio.
 * Divide el contenido en dos columnas: estudios reglados + idiomas / cursos complementarios.
 * @returns {JSX.Element} Sección completa de formación académica y cursos.
 */
export default function Formacion() {
  // Referencia al contenedor para detectar la entrada en el viewport
  const ref = useRef(null);
  const estaEnVista = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="formacion" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Título de sección animado */}
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={estaEnVista ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Formación
        </motion.h2>

        {/* Layout de dos columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Columna izquierda: estudios reglados e idiomas */}
          <div>
            <motion.h3
              className="text-xs font-mono uppercase tracking-widest mb-7"
              style={{ color: 'var(--accent)' }}
              initial={{ opacity: 0 }}
              animate={estaEnVista ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Estudios reglados
            </motion.h3>

            {/* Línea de tiempo de la formación académica */}
            {educacion.map((item, i) => (
              <ElementoLineaTiempo key={i} item={item} index={i} estaEnVista={estaEnVista} />
            ))}

            {/* Bloque de idiomas como tabla simple (sin barras de porcentaje) */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0 }}
              animate={estaEnVista ? { opacity: 1 } : {}}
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
                    id={`idioma-${lang.nombre.toLowerCase()}`}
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

          {/* Columna derecha: cursos y certificaciones */}
          <div>
            <motion.h3
              className="text-xs font-mono uppercase tracking-widest mb-7"
              style={{ color: 'var(--accent)' }}
              initial={{ opacity: 0 }}
              animate={estaEnVista ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              Cursos y certificaciones
            </motion.h3>
            <div>
              {cursos.map((course, i) => (
                <ElementoCurso key={i} course={course} index={i} estaEnVista={estaEnVista} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}