import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { informacionPersonal } from '../data';
import Modelo3D from './Modelo3D';
export default function Contacto() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contacto" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          data-number="05."
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Contacto
        </motion.h2>

        <div className="flex flex-col lg:flex-row gap-12 items-center justify-between">
          <div className="max-w-2xl w-full">
          <motion.p
            className="text-slate-secondary text-lg leading-relaxed mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Estoy abierto a nuevas oportunidades, prácticas o proyectos colaborativos.
            Si tienes alguna pregunta o simplemente quieres saludar,{' '}
            <span className="text-teal-accent">mi bandeja de entrada siempre está abierta</span>.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-12"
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

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-card p-5">
              <p className="font-mono text-xs text-teal-accent mb-1 uppercase tracking-wider">Email</p>
              <a
                href={`mailto:${informacionPersonal.correo}`}
                id="contact-email-link"
                className="text-slate-primary text-sm hover:text-teal-accent transition-colors break-all"
              >
                {informacionPersonal.correo}
              </a>
            </div>
            <div className="glass-card p-5">
              <p className="font-mono text-xs text-teal-accent mb-1 uppercase tracking-wider">Ubicación</p>
              <p className="text-slate-primary text-sm">{informacionPersonal.ubicacion}</p>
            </div>
            <div className="glass-card p-5">
              <p className="font-mono text-xs text-teal-accent mb-1 uppercase tracking-wider">GitHub</p>
              <a
                href={informacionPersonal.github}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-github-link"
                className="text-slate-primary text-sm hover:text-teal-accent transition-colors"
              >
                github.com/Kakuli0
              </a>
            </div>
            <div className="glass-card p-5">
              <p className="font-mono text-xs text-teal-accent mb-1 uppercase tracking-wider">LinkedIn</p>
              <a
                href={informacionPersonal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-linkedin-link"
                className="text-slate-primary text-sm hover:text-teal-accent transition-colors"
              >
                Alonso Coronado Alcalde
              </a>
            </div>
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