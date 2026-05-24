import { motion } from 'motion/react';

const socialLinks = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/souravsourav' },
  { label: 'GitHub', href: 'https://github.com/souravsourav' },
];

export default function Footer() {
  return (
    <footer className="py-8 px-6 max-w-7xl mx-auto border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-white/40 text-xs tracking-widest uppercase">
        © {new Date().getFullYear()} Sourav S. All rights reserved.
      </p>
      
      <div className="flex items-center gap-8">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-widest uppercase text-white/60 hover:text-white transition-colors hover-underline-anim"
          >
            {link.label}
          </a>
        ))}
      </div>
      
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="text-xs tracking-widest uppercase text-white/60 hover:text-white transition-colors hover-underline-anim"
      >
        Back to Top
      </button>
    </footer>
  );
}
