import { motion } from 'motion/react';
import { RevealText } from './UIComponents';

const timeline = [
  {
    type: 'Education',
    title: 'B.Tech — Artificial Intelligence & Data Science',
    org: 'College of Engineering Karunagappally (CEK)',
    period: '2023 – 2027',
  },
  {
    type: 'Experience',
    title: 'Creative Lead',
    org: 'Mulearn.KNP',
    period: 'Jan 2026 – Present',
  },
  {
    type: 'Experience',
    title: 'Design Lead & Web Lead',
    org: 'FOSS Club · IIC · TinkerHub',
    period: 'Jan 2026 – Present',
  },
  {
    type: 'Experience',
    title: 'Design Intern',
    org: 'IEEE SB CEK',
    period: 'Sep 2025 – Feb 2026',
  },
  {
    type: 'Experience',
    title: 'Graphic Design Intern',
    org: 'InAmigos Foundation',
    period: 'Nov 2025',
  },
];

export default function Resume() {
  return (
    <section id="resume" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/10">
      <div className="grid md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-4">
          <RevealText>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white/50 mb-4">
              04 — Experience
            </h2>
          </RevealText>
        </div>
        
        <div className="md:col-span-8">
          <div className="border-t border-white/10">
            {timeline.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="py-8 border-b border-white/10 grid sm:grid-cols-12 gap-4 group"
              >
                <div className="sm:col-span-3">
                  <span className="text-xs uppercase tracking-widest text-white/40">{item.period}</span>
                </div>
                <div className="sm:col-span-9">
                  <h4 className="text-xl font-serif text-white mb-2 group-hover:text-white/70 transition-colors">{item.title}</h4>
                  <div className="flex items-center gap-4 text-sm text-white/60">
                    <span className="font-medium">{item.org}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20"></span>
                    <span className="uppercase tracking-widest text-[10px]">{item.type}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-12"
          >
            <a 
              href="/Resume.pdf" 
              download
              className="text-sm uppercase tracking-widest text-white hover-underline-anim inline-block"
            >
              Download Full Resume PDF
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
