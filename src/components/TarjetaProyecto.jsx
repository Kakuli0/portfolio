// Tarjeta individual que representa un proyecto del portfolio.
// Muestra título, subtítulo, período, descripción, etiquetas tecnológicas
// y enlaces a demo y código fuente. Alterna el orden del layout
// para los proyectos pares e impares, dando ritmo visual a la lista.

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

/**
 * Tarjeta de proyecto individual con animación de entrada.
 * @param {Object}  project  - Objeto con los datos del proyecto (titulo, descripcion, etiquetas, etc.).
 * @param {number}  index    - Posición del proyecto en la lista (0-based), usada para el delay de animación.
 * @returns {JSX.Element} Artículo con la información completa de un proyecto.
 */
export default function TarjetaProyecto({ project, index }) {
  // Referencia para detectar cuándo la tarjeta entra en el viewport
  const ref = useRef(null);
  const estaEnVista = useInView(ref, { once: true, margin: '-80px' });

  // Los proyectos pares tienen el número a la izquierda; los impares, a la derecha
  const esPar = index % 2 === 0;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={estaEnVista ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 * index }}
      id={`proyecto-${project.id}`}
      className="glass-card p-8 md:p-10"
    >
      <div className="flex flex-col md:flex-row gap-8 items-start">

        {/* Bloque principal de información del proyecto */}
        <div className={`flex-1 ${esPar ? 'md:order-1' : 'md:order-2'}`}>

          {/* Cabecera: ID del proyecto y subtítulo (ej. "TFG — DAW") */}
          <div className="flex items-center gap-3 mb-2">
            <span
              className="font-mono text-4xl font-bold select-none"
              style={{ color: 'var(--accent)', opacity: 0.2 }}
            >
              {project.id}
            </span>
            <span
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: 'var(--text-muted)' }}
            >
              {project.subtitulo}
            </span>
          </div>

          {/* Título del proyecto */}
          <h3
            className="text-2xl font-bold mb-1"
            style={{ color: 'var(--text-main)' }}
          >
            {project.titulo}
          </h3>

          {/* Período de desarrollo en fuente monoespaciada */}
          <p
            className="font-mono text-xs mb-4"
            style={{ color: 'var(--accent)' }}
          >
            {project.periodo}
          </p>

          {/* Descripción completa del proyecto */}
          <p
            className="leading-relaxed mb-6"
            style={{ color: 'var(--text-muted)' }}
          >
            {project.descripcion}
          </p>

          {/* Lista de tecnologías usadas como etiquetas de texto con prefijo "#" */}
          <div className="flex flex-wrap gap-x-4 gap-y-1 mb-6">
            {project.etiquetas.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          {/* Enlaces a demo y repositorio de código */}
          <div className="flex gap-4">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                id={`proyecto-${project.id}-demo`}
                className="flex items-center gap-2 text-sm font-mono transition-colors hover:text-accent"
                style={{ color: 'var(--text-muted)' }}
                aria-label={`Ver demo de ${project.titulo}`}
              >
                {/* Icono de enlace externo */}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Ver demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                id={`proyecto-${project.id}-github`}
                className="flex items-center gap-2 text-sm font-mono transition-colors hover:text-accent"
                style={{ color: 'var(--text-muted)' }}
                aria-label={`Ver código de ${project.titulo}`}
              >
                {/* Icono de GitHub */}
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                Código
              </a>
            )}
          </div>
        </div>

        {/* Separador visual vertical entre información y el lado contrario */}
        <div className={`hidden md:flex flex-col justify-center items-center flex-shrink-0 ${esPar ? 'md:order-2' : 'md:order-1'}`}>
          <div
            className="w-px h-32"
            style={{ background: 'linear-gradient(to bottom, transparent, var(--accent), transparent)', opacity: 0.3 }}
          />
        </div>
      </div>
    </motion.article>
  );
}