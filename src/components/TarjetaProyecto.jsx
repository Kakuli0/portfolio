import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function TarjetaProyecto({ project, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const isEven = index % 2 === 0;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 * index }}
      id={`project-${project.id}`}
      className="glass-card p-8 md:p-10"
    >
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className={`flex-1 ${isEven ? 'md:order-1' : 'md:order-2'}`}>
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-teal-accent text-4xl font-bold opacity-20 select-none">
              {project.id}
            </span>
            <span className="font-mono text-xs text-slate-secondary uppercase tracking-widest">
              {project.subtitulo}
            </span>
          </div>

          <h3 className="text-2xl font-bold text-slate-primary mb-1">
            {project.titulo}
          </h3>

          <p className="font-mono text-xs text-teal-accent mb-4">{project.periodo}</p>

          <p className="text-slate-secondary leading-relaxed mb-6">{project.descripcion}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.etiquetas.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-4">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                id={`project-${project.id}-demo`}
                className="flex items-center gap-2 text-slate-secondary hover:text-teal-accent transition-colors text-sm font-mono"
                aria-label={`Ver demo de ${project.titulo}`}
              >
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
                id={`project-${project.id}-github`}
                className="flex items-center gap-2 text-slate-secondary hover:text-teal-accent transition-colors text-sm font-mono"
                aria-label={`Ver código de ${project.titulo}`}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                Código
              </a>
            )}
          </div>
        </div>

        <div className={`hidden md:flex flex-col justify-center items-center flex-shrink-0 ${isEven ? 'md:order-2' : 'md:order-1'}`}>
          <div className="w-px h-32 bg-gradient-to-b from-transparent via-teal-accent/30 to-transparent" />
        </div>
      </div>
    </motion.article>
  );
}