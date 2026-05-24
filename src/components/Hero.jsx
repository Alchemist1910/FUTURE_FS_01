import { motion } from 'motion/react';
import { RevealText } from './UIComponents';

export default function Hero() {
  const handleScrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center px-6 max-w-7xl mx-auto pt-20">
      <div className="flex-1 flex flex-col justify-center">
        <div className="max-w-5xl">
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] leading-[0.95] tracking-tighter text-white mb-8 flex flex-col items-start">
            <RevealText delay={0.2} className="pb-2">Sourav S.</RevealText>
            <RevealText delay={0.3} className="text-white/50 italic pb-2">AI & Full Stack</RevealText>
            <RevealText delay={0.4} className="pb-2">Developer.</RevealText>
          </h1>
          
          <div className="mt-12 md:mt-24 flex flex-col md:flex-row gap-8 md:gap-24">
            <div className="max-w-xs">
              <RevealText delay={0.6}>
                <p className="text-white/60 text-sm leading-relaxed font-sans">
                  Building user-centric digital products with Next.js, FastAPI, and Python. Passionate about RAG systems and clean UI/UX design.
                </p>
              </RevealText>
            </div>
            <div className="flex flex-col gap-4 items-start">
              <RevealText delay={0.7}>
                <button 
                  onClick={() => handleScrollTo('#projects')}
                  className="group flex items-center gap-4 text-white uppercase tracking-widest text-xs font-semibold hover:text-white/70 transition-colors"
                >
                  <span className="w-8 h-px bg-white group-hover:w-12 transition-all"></span>
                  Selected Works
                </button>
              </RevealText>
              <RevealText delay={0.8}>
                <a 
                  href="/Resume.pdf" 
                  download
                  className="group flex items-center gap-4 text-white uppercase tracking-widest text-xs font-semibold hover:text-white/70 transition-colors"
                >
                  <span className="w-8 h-px bg-white group-hover:w-12 transition-all"></span>
                  Download CV
                </a>
              </RevealText>
            </div>
          </div>
        </div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="pb-12 flex justify-between items-end text-xs uppercase tracking-widest text-white/40 font-medium"
      >
        <span>Scroll to explore</span>
        <span>Based in Kerala, IN</span>
      </motion.div>
    </section>
  );
}
