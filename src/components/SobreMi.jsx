import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { personalInfo } from '../data';
import fotoPerfil from '../assets/foto-perfil.png';

export default function SobreMi() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="sobre-mi" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          data-number="01."
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Sobre mí
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          <motion.div
            className="lg:col-span-3 space-y-4 text-slate-secondary leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>
              Soy <span className="text-slate-primary font-medium">Alonso Coronado</span>, desarrollador web
              junior con formación en Desarrollo de Aplicaciones Web y Desarrollo de Aplicaciones
              Multiplataforma.
            </p>
            <p>
              Me apasiona construir proyectos reales que resuelvan problemas concretos. Durante mi
              formación he trabajado con tecnologías como{' '}
              <span className="text-teal-accent font-mono">Laravel</span>,{' '}
              <span className="text-teal-accent font-mono">PHP</span>,{' '}
              <span className="text-teal-accent font-mono">JavaScript</span> y{' '}
              <span className="text-teal-accent font-mono">Unity</span>, lo que me ha dado una visión
              amplia tanto del desarrollo web como del desarrollo de software en general.
            </p>
            <p>
              Considero que la clave de un buen desarrollador no es solo saber programar, sino tener
              actitud positiva, saber trabajar en equipo y nunca dejar de aprender. Esos son los
              valores que llevo a cada proyecto.
            </p>
            <p>
              Cuando no estoy programando, me interesa el mundo de los videojuegos y la tecnología en
              general. Tengo nivel <span className="text-teal-accent font-mono">B2 de inglés</span>{' '}
              y experiencia internacional en el Reino Unido.
            </p>
          </motion.div>

          <motion.div
            className="lg:col-span-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="relative group w-64 h-64">
              <div className="absolute inset-0 rounded-xl border-2 border-teal-accent translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
              <img
                src={fotoPerfil}
                alt="Foto de perfil de Alonso Coronado"
                id="about-profile-photo"
                className="relative z-10 w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
