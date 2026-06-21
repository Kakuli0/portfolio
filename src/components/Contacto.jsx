import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { informacionPersonal } from '../data';
import Modelo3D from './Modelo3D';

export default function Contacto() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactLinks = [
    {
      label: 'Email',
      value: informacionPersonal.correo,
      href: `mailto:${informacionPersonal.correo}`,
      id: 'contact-email-link',
    },
    {
      label: 'LinkedIn',
      value: 'Alonso Coronado Alcalde',
      href: informacionPersonal.linkedin,
      id: 'contact-linkedin-link',
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/Kakuli0',
      href: informacionPersonal.github,
      id: 'contact-github-link',
      external: true,
    },
    {
      label: 'Ubicación',
      value: informacionPersonal.ubicacion,
      href: null,
      id: 'contact-location',
    },
  ];

  return (
    <section id="contacto" className="py-24 px-6" style={{ background: 'var(--bg-mid)' }}>
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Contacto
        </motion.h2>

        <div className="flex flex-col lg:flex-row gap-12 items-center justify-between">
          <div className="max-w-xl w-full">
            <motion.p
              className="text-lg leading-relaxed mb-10"
              style={{ color: 'var(--text-muted)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Estoy abierto a nuevas oportunidades, prácticas o proyectos colaborativos.
              Si tienes alguna pregunta o simplemente quieres saludar,{' '}
              <span style={{ color: 'var(--text-main)' }}>escríbeme sin compromiso</span>.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a
                href={`mailto:${informacionPersonal.correo}`}
                id="contact-email-btn"
                className="btn-primary text-center"
              >
                Enviar email
              </a>
              <a
                href={informacionPersonal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-linkedin-btn"
                className="btn-primary text-center"
              >
                LinkedIn
              </a>
            </motion.div>

            {/* Tabla de contacto — sin glass-card, filas simples */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {contactLinks.map((item, i) => (
                <div
                  key={item.id}
                  id={item.id}
                  className="flex justify-between items-center py-3 border-b"
                  style={{ borderColor: 'var(--text-dim)' }}
                >
                  <span
                    className="font-mono text-xs uppercase tracking-wider"
                    style={{ color: 'var(--accent)' }}
                  >
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="text-sm transition-colors hover:text-accent"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      {item.value}
                    </span>
                  )}
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="w-full lg:w-[45%] flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Modelo3D />
          </motion.div>
        </div>
      </div>
    </section>
  );
}