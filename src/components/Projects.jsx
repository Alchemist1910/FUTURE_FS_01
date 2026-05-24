import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { RevealText } from './UIComponents';

const projects = [
  {
    id: 1,
    title: 'NEETHI – AI Legal Platform',
    tagline: 'Justice made accessible through AI',
    description: 'An AI-powered legal awareness platform built with Next.js and FastAPI. Features a full RAG pipeline using LangChain, ChromaDB, and LLM integration.',
    tech: 'Next.js, FastAPI, Python, LangChain',
    link: 'https://github.com/souravsourav',
  },
  {
    id: 2,
    title: 'Mughashastram – AI Scanner',
    tagline: 'Webcam meets Malayalam wit',
    description: 'A webcam-based AI application that performs real-time facial scanning and generates humorous voice responses in Malayalam using text-to-speech.',
    tech: 'Python, React, Tailwind CSS',
    link: 'https://github.com/souravsourav',
  },
  {
    id: 3,
    title: 'JARVIS – Personal Assistant',
    tagline: 'Voice-powered task automation',
    description: 'A JARVIS-inspired voice-enabled personal assistant built in Python. Integrates speech recognition and text-to-speech for hands-free control.',
    tech: 'Python',
    link: 'https://github.com/souravsourav',
  },
];

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Parallax effect for the image placeholder
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div className="mb-32 last:mb-0 group" ref={ref}>
      <div className="overflow-hidden bg-[#111] mb-8 relative">
        <motion.div 
          style={{ y }}
          className="aspect-[16/9] w-full bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] flex items-center justify-center border border-white/5"
        >
          {/* Placeholder for actual project image */}
          <span className="text-white/10 font-serif text-6xl font-bold tracking-tighter group-hover:scale-105 transition-transform duration-700">
            {String(project.id).padStart(2, '0')}
          </span>
        </motion.div>
      </div>
      
      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-8">
          <h3 className="text-3xl md:text-4xl font-serif text-white mb-4 group-hover:text-white/80 transition-colors">
            {project.title}
          </h3>
          <p className="text-white/60 text-sm leading-relaxed max-w-xl">
            {project.description}
          </p>
        </div>
        <div className="md:col-span-4 flex flex-col items-start md:items-end justify-between">
          <div className="text-left md:text-right mb-6 md:mb-0">
            <span className="block text-xs uppercase tracking-widest text-white/40 mb-2">Technologies</span>
            <span className="text-sm text-white/80">{project.tech}</span>
          </div>
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm uppercase tracking-widest text-white hover-underline-anim"
          >
            View Project
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 max-w-7xl mx-auto border-t border-white/10">
      <div className="grid md:grid-cols-12 gap-12 md:gap-8 mb-24">
        <div className="md:col-span-4">
          <RevealText>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white/50 mb-4">
              03 — Selected Works
            </h2>
          </RevealText>
        </div>
        
        <div className="md:col-span-8">
          <RevealText delay={0.1}>
            <p className="text-2xl md:text-4xl font-serif leading-[1.4] text-white">
              A collection of projects showcasing my focus on AI and full-stack development.
            </p>
          </RevealText>
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
