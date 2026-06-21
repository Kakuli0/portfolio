import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { tecnologias } from '../data';

// Agrupar por categoría en lugar de mostrar chips repetitivos
const categorias = ['Frontend', 'Backend', 'Otros'];

export default function Habilidades() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState(null);

  const grouped = categorias.map((cat) => ({
    cat,
    items: tecnologias.filter((s) => s.categoria === cat),
  }));

  return (
    <section id="habilidades" className="py-24 px-6" style={{ background: 'var(--bg-mid)' }}>
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Habilidades
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {grouped.map(({ cat, items }, gi) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * gi }}
            >
              {/* Categoría como título con línea */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="text-xs font-mono uppercase tracking-widest"
                  style={{ color: 'var(--accent)' }}
                >
                  {cat}
                </span>
                <div className="flex-1 h-px" style={{ background: 'var(--text-dim)', opacity: 0.4 }} />
              </div>

              {/* Lista de tecnologías — sin chips, texto limpio */}
              <ul className="space-y-2.5">
                {items.map((skill, i) => (
                  <motion.li
                    key={skill.nombre}
                    id={`skill-${skill.nombre.toLowerCase().replace(/[\s.+]/g, '-')}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.15 * gi + 0.06 * i }}
                    className="flex items-center gap-2.5 group cursor-default"
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0 transition-all duration-300 group-hover:scale-150"
                      style={{ background: 'var(--accent)', opacity: 0.6 }}
                    />
                    <span
                      className="text-sm transition-colors duration-200 group-hover:text-text-main"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {skill.nombre}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}