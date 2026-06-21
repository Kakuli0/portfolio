// Sección inicial (hero) del portfolio.
// Muestra el saludo, el nombre, el rol con efecto de escritura animada
// y los botones de llamada a la acción para ir a proyectos o contacto.

import { motion } from 'framer-motion';
import { informacionPersonal } from '../data';
import EfectoEscritura from './EfectoEscritura';

// Variantes de animación para el contenedor padre (controla el escalonado de hijos)
const variantesContenedor = {
  oculto: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

// Variantes de animación para cada elemento hijo (aparece desde abajo con fade-in)
const variantesElemento = {
  oculto: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

/**
 * Sección héroe que da la bienvenida al visitante.
 * Anima cada elemento en cascada usando Framer Motion.
 * @returns {JSX.Element} La sección de inicio con nombre, rol animado y CTAs.
 */
export default function Inicio() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center pt-20 px-6"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          variants={variantesContenedor}
          initial="oculto"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Saludo inicial en fuente monoespaciada */}
          <motion.p
            variants={variantesElemento}
            className="font-mono text-base mb-5"
            style={{ color: 'var(--accent)' }}
          >
            Hola, mi nombre es
          </motion.p>

          {/* Nombre completo en tipografía grande y negrita */}
          <motion.h1
            variants={variantesElemento}
            className="text-5xl sm:text-6xl md:text-7xl font-bold mb-3 leading-tight"
            style={{ color: 'var(--text-main)' }}
          >
            {informacionPersonal.nombre}.
          </motion.h1>

          {/* Rol profesional con efecto de escritura animada */}
          <motion.h2
            variants={variantesElemento}
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-8 leading-tight"
            style={{ color: 'var(--text-muted)' }}
          >
            <EfectoEscritura
              texts={[`${informacionPersonal.rol}.`]}
              startDelay={800}
            />
          </motion.h2>

          {/* Biografía breve del desarrollador */}
          <motion.p
            variants={variantesElemento}
            className="text-lg max-w-xl mb-10 leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
          >
            {informacionPersonal.biografia}
          </motion.p>

          {/* Botones de llamada a la acción */}
          <motion.div
            variants={variantesElemento}
            className="flex flex-wrap gap-4"
          >
            <a href="#proyectos" id="hero-cta-proyectos" className="btn-primary">
              Ver proyectos
            </a>
            <a href="#contacto" id="hero-cta-contacto" className="btn-primary">
              Contactar
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}