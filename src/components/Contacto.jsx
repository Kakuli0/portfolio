// Sección de contacto del portfolio.
// Presenta un texto de bienvenida, botones de acción rápida (email y LinkedIn)
// y una tabla con los datos de contacto (email, LinkedIn, GitHub, ubicación).
// También incluye el modelo 3D decorativo del lado derecho.

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { informacionPersonal } from '../data';
import Modelo3D from './Modelo3D';

// Datos de contacto presentados como filas de tabla
const enlacesContacto = [
  {
    label:    'Email',
    valor:    informacionPersonal.correo,
    href:     `mailto:${informacionPersonal.correo}`,
    id:       'contacto-email',
  },
  {
    label:    'LinkedIn',
    valor:    'Alonso Coronado Alcalde',
    href:     informacionPersonal.linkedin,
    id:       'contacto-linkedin',
    externo:  true,
  },
  {
    label:    'GitHub',
    valor:    'github.com/Kakuli0',
    href:     informacionPersonal.github,
    id:       'contacto-github',
    externo:  true,
  },
  {
    label:    'Ubicación',
    valor:    informacionPersonal.ubicacion,
    href:     null,
    id:       'contacto-ubicacion',
  },
];

/**
 * Sección de contacto del portfolio.
 * Muestra texto introductorio, botones de acción rápida y tabla de datos de contacto.
 * @returns {JSX.Element} Sección de contacto con modelo 3D decorativo.
 */
export default function Contacto() {
  // Referencia al contenedor para detectar entrada en el viewport
  const ref = useRef(null);
  const estaEnVista = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contacto" className="py-24 px-6" style={{ background: 'var(--bg-mid)' }}>
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Título de sección animado */}
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={estaEnVista ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Contacto
        </motion.h2>

        {/* Layout: columna de contacto a la izquierda, modelo 3D a la derecha */}
        <div className="flex flex-col lg:flex-row gap-12 items-center justify-between">
          <div className="max-w-xl w-full">

            {/* Párrafo de invitación al contacto */}
            <motion.p
              className="text-lg leading-relaxed mb-10"
              style={{ color: 'var(--text-muted)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={estaEnVista ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Estoy abierto a nuevas oportunidades, prácticas o proyectos colaborativos.
              Si tienes alguna pregunta o simplemente quieres saludar,{' '}
              <span style={{ color: 'var(--text-main)' }}>escríbeme sin compromiso</span>.
            </motion.p>

            {/* Botones de acción rápida: email y LinkedIn */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={estaEnVista ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a
                href={`mailto:${informacionPersonal.correo}`}
                id="contacto-btn-email"
                className="btn-primary text-center"
              >
                Enviar email
              </a>
              <a
                href={informacionPersonal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="contacto-btn-linkedin"
                className="btn-primary text-center"
              >
                LinkedIn
              </a>
            </motion.div>

            {/* Tabla de datos de contacto: cada fila es un dato (label + valor) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={estaEnVista ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {enlacesContacto.map((item) => (
                <div
                  key={item.id}
                  id={item.id}
                  className="flex justify-between items-center py-3 border-b"
                  style={{ borderColor: 'var(--text-dim)' }}
                >
                  {/* Etiqueta del dato de contacto */}
                  <span
                    className="font-mono text-xs uppercase tracking-wider"
                    style={{ color: 'var(--accent)' }}
                  >
                    {item.label}
                  </span>

                  {/* Valor: enlace si tiene href, texto plano si no */}
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.externo ? '_blank' : undefined}
                      rel={item.externo ? 'noopener noreferrer' : undefined}
                      className="text-sm transition-colors hover:text-accent"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.valor}
                    </a>
                  ) : (
                    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      {item.valor}
                    </span>
                  )}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Modelo 3D decorativo animado a la derecha */}
          <motion.div
            className="w-full lg:w-[45%] flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={estaEnVista ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Modelo3D />
          </motion.div>
        </div>
      </div>
    </section>
  );
}