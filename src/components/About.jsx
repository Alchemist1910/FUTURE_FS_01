import { motion } from 'motion/react';
import { RevealText } from './UIComponents';
import { FiArrowRight } from 'react-icons/fi';

export default function About() {
  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/10">
      <div className="grid md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-4">
          <RevealText>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white/50 mb-4">
              01 — About
            </h2>
          </RevealText>
        </div>
        
        <div className="md:col-span-8 max-w-3xl">
          <div className="text-2xl md:text-4xl font-serif leading-[1.4] text-white mb-12">
            <RevealText delay={0.1}>I build user-centric digital</RevealText>{' '}
            <RevealText delay={0.2} className="italic text-white/70">products that bridge design,</RevealText>{' '}
            <RevealText delay={0.3}>development, and AI.</RevealText>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-lg font-medium text-white mb-4">Background</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                I'm a versatile developer studying B.Tech in Artificial Intelligence and Data Science at College of Engineering Karunagappally (Expected 2027). 
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                My work spans full-stack development with Next.js and FastAPI, and applied AI using RAG pipelines, LangChain, and LLM integrations. I love shipping real products that solve real problems.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h3 className="text-lg font-medium text-white mb-4">Leadership</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Beyond code, I lead student communities as Creative Lead at Mulearn.KNP, Design Lead at FOSS Club & IIC, and Web Lead at TinkerHub CEKNPY.
              </p>
              <a href="#resume" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-white hover:text-white/60 transition-colors hover-underline-anim">
                View Full Experience <FiArrowRight size={14} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
