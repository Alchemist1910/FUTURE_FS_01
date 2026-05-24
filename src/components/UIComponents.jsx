import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

// Minimal Folio Loading Screen
export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400); // Small delay before hiding
          return 100;
        }
        return prev + 2;
      });
    }, 20);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C0C0C]"
    >
      <div className="w-full max-w-sm px-6">
        <div className="flex justify-between items-end mb-2">
          <motion.span 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="font-serif italic text-white/50 text-sm"
          >
            Loading Experience
          </motion.span>
          <span className="font-sans font-medium text-white text-sm">
            {progress}%
          </span>
        </div>
        <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-white"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1, ease: 'linear' }}
          />
        </div>
      </div>
    </motion.div>
  );
}

// Reusable Text Reveal Component
export function RevealText({ children, delay = 0, className = "" }) {
  return (
    <span className={`text-reveal-wrapper ${className}`}>
      <motion.span
        initial={{ y: '100%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, delay, ease: [0.33, 1, 0.68, 1] }}
        className="text-reveal-inner"
      >
        {children}
      </motion.span>
    </span>
  );
}
