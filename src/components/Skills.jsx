import { motion } from 'motion/react';
import { RevealText } from './UIComponents';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3']
  },
  {
    title: 'Backend & DB',
    skills: ['Python', 'FastAPI', 'Firebase', 'MySQL']
  },
  {
    title: 'AI / ML',
    skills: ['LangChain', 'ChromaDB', 'RAG Systems', 'LLM Integration']
  },
  {
    title: 'Design & Tools',
    skills: ['Figma', 'Photoshop', 'Canva', 'Git / GitHub', 'VS Code']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/10">
      <div className="grid md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-4">
          <RevealText>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white/50 mb-4">
              02 — Capabilities
            </h2>
          </RevealText>
        </div>
        
        <div className="md:col-span-8">
          <div className="grid sm:grid-cols-2 gap-16">
            {skillCategories.map((category, idx) => (
              <motion.div 
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
              >
                <h3 className="text-xl font-serif text-white mb-6 folio-border pb-4">{category.title}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-sm text-white/60 font-sans tracking-wide">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
