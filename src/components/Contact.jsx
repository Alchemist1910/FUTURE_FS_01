import { motion } from 'motion/react';
import { RevealText } from './UIComponents';

export default function Contact() {
  return (
    <section id="contact" className="pt-32 pb-24 px-6 max-w-7xl mx-auto border-t border-white/10 text-center">
      <RevealText>
        <p className="text-sm font-semibold uppercase tracking-widest text-white/50 mb-8">
          05 — Contact
        </p>
      </RevealText>
      
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-serif leading-[0.95] text-white mb-12 tracking-tighter flex flex-col items-center">
          <RevealText delay={0.1} className="pb-2">Let's work</RevealText>
          <RevealText delay={0.2} className="italic text-white/50 pb-2">together.</RevealText>
        </h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mt-16"
        >
          <a href="mailto:souravs51380@email.com" className="group flex flex-col items-center">
            <span className="text-xs uppercase tracking-widest text-white/40 mb-2">Email</span>
            <span className="text-lg text-white hover-underline-anim">souravs51380@email.com</span>
          </a>
          <a href="tel:+918606185711" className="group flex flex-col items-center">
            <span className="text-xs uppercase tracking-widest text-white/40 mb-2">Phone</span>
            <span className="text-lg text-white hover-underline-anim">+91 8606 185 711</span>
          </a>
          <div className="group flex flex-col items-center">
            <span className="text-xs uppercase tracking-widest text-white/40 mb-2">Location</span>
            <span className="text-lg text-white">Kerala, India</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
