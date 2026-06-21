// Sección "Sobre mí" del portfolio.
// Muestra una presentación personal en texto y una fotografía de perfil
// que rota automáticamente entre tres imágenes cada 3.5 segundos.

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { informacionPersonal } from '../data';
import foto1 from '../assets/foto1.png';
import foto2 from '../assets/foto2.png';
import foto3 from '../assets/foto3.png';

// Array con las tres fotos de perfil que se rotan
const imagenes = [foto1, foto2, foto3];

/**
 * Sección de presentación personal del desarrollador.
 * Anima los elementos al entrar en el viewport (usando useInView).
 * La fotografía cambia automáticamente entre las imágenes disponibles.
 * @returns {JSX.Element} Sección con texto biográfico y foto de perfil animada.
 */
export default function SobreMi() {
  // Referencia al contenedor de la sección para detectar cuándo entra en pantalla
  const ref = useRef(null);
  const estaEnVista = useInView(ref, { once: true, margin: '-100px' });

  // Índice de la imagen actualmente visible
  const [indiceActual, setIndiceActual] = useState(0);

  // Intervalo que rota la foto de perfil cada 3.5 segundos
  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndiceActual((prev) => (prev + 1) % imagenes.length);
    }, 3500);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <section id="sobre-mi" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>

        {/* Título de sección animado desde la izquierda */}
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={estaEnVista ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Sobre mí
        </motion.h2>

        {/* Layout de dos columnas: texto a la izquierda, foto a la derecha */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

          {/* Columna de texto biográfico */}
          <motion.div
            className="lg:col-span-3 space-y-4 leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={estaEnVista ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p>
              Soy <span className="font-medium" style={{ color: 'var(--text-main)' }}>Alonso Coronado</span>, desarrollador web
              junior con formación en Desarrollo de Aplicaciones Web y Desarrollo de Aplicaciones Multiplataforma.
            </p>
            <p>
              Me apasiona construir proyectos reales que resuelvan problemas concretos. Durante mi
              formación he trabajado con tecnologías como{' '}
              <span className="font-mono" style={{ color: 'var(--accent)' }}>Laravel</span>,{' '}
              <span className="font-mono" style={{ color: 'var(--accent)' }}>PHP</span>,{' '}
              <span className="font-mono" style={{ color: 'var(--accent)' }}>JavaScript</span> y{' '}
              <span className="font-mono" style={{ color: 'var(--accent)' }}>Unity</span>, lo que me ha dado una visión
              amplia tanto del desarrollo web como del desarrollo de software en general.
            </p>
            <p>
              Considero que la clave de un buen desarrollador no es solo saber programar, sino tener
              actitud positiva, saber trabajar en equipo y nunca dejar de aprender. Esos son los
              valores que llevo a cada proyecto.
            </p>
            <p>
              Cuando no estoy programando, me interesa el mundo de los videojuegos y la tecnología en
              general. Tengo nivel <span className="font-mono" style={{ color: 'var(--accent)' }}>B2 de inglés</span>{' '}
              y experiencia internacional en el Reino Unido.
            </p>
          </motion.div>

          {/* Columna de fotografía de perfil con borde decorativo desplazado */}
          <motion.div
            className="lg:col-span-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={estaEnVista ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="relative group w-60 h-60">
              {/* Borde decorativo que se mueve levemente al hacer hover */}
              <div
                className="absolute inset-0 rounded-xl border border-accent/30 translate-x-3 translate-y-3 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:translate-y-1.5"
              />
              {/* Foto de perfil en color (sin filtro grayscale) */}
              <img
                src={imagenes[indiceActual]}
                alt="Foto de perfil de Alonso Coronado"
                id="foto-perfil"
                className="relative z-10 w-full h-full object-cover rounded-xl transition-opacity duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}