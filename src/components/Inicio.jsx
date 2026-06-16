import { motion } from 'framer-motion';
import { informacionPersonal } from '../data';
import Typewriter from './Typewriter';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Inicio() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center pt-20 px-6"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          <motion.p
            variants={itemVariants}
            className="font-mono text-teal-accent text-base mb-5"
          >
            Hola, mi nombre es
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-slate-primary mb-3 leading-tight"
          >
            {informacionPersonal.nombre}.
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-secondary mb-8 leading-tight"
          >
            <Typewriter
              texts={["Full stak", "Full Stack Debeloo", `${informacionPersonal.rol}.`]}
              startDelay={800}
            />
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-slate-secondary text-lg max-w-xl mb-10 leading-relaxed"
          >
            {informacionPersonal.biografia}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4"
          >
            <a href="#proyectos" id="hero-cta-proyectos" className="btn-primary">
              Ver proyectos
            </a>
            <a href="#contacto" id="hero-cta-contact" className="btn-primary">
              Contactar
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}