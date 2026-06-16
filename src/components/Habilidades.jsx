import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { tecnologias } from '../data';

const categories = ['Todos', 'Frontend', 'Backend', 'Otros'];

export default function Habilidades() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filtered =
    activeCategory === 'Todos'
      ? tecnologias
      : tecnologias.filter((s) => s.categoria === activeCategory);

  return (
    <section id="habilidades" className="py-24 px-6 bg-navy-light/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          data-number="02."
          className="section-heading"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Habilidades
        </motion.h2>

        <motion.div
          className="flex flex-wrap gap-3 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              id={`tecnologias-filter-${cat.toLowerCase()}`}
              onClick={() => setActiveCategory(cat)}
              className={`font-mono text-sm px-4 py-1.5 rounded-full border transition-all duration-200 ${activeCategory === cat
                ? 'border-teal-accent text-teal-accent bg-teal-accent/10'
                : 'border-slate-secondary/30 text-slate-secondary hover:border-teal-accent/50 hover:text-teal-accent/70'
                }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {filtered.map((skill, i) => (
            <motion.div
              key={skill.nombre}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="glass-card p-4 flex flex-col items-center gap-2 cursor-default"
              id={`skill-${skill.nombre.toLowerCase().replace(/[\s.+]/g, '-')}`}
            >
              <span className="text-teal-accent font-mono text-xs uppercase tracking-wider">
                {skill.categoria}
              </span>
              <span className="text-slate-primary text-sm font-medium text-center">
                {skill.nombre}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}