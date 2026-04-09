"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

const PROJECTS = [
  {
    title: "Enterprise Researcher Dashboard (Genentech)",
    description: "Architected internal data visualization dashboards enabling researchers to analyze complex datasets seamlessly with high performance.",
    tech: ["React 18", "D3.js", "Next.js", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    demo: "#",
    github: "#"
  },
  {
    title: "Civic Air Quality Portal (South Coast AQMD)",
    description: "Developed an interactive, highly accessible public platform reporting real-time air quality metrics to residents.",
    tech: ["React", "Typescript", "Web Vitals", "WCAG AA"],
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=1000&auto=format&fit=crop",
    demo: "#",
    github: "#"
  },
  {
    title: "BetMGM Sportsbook Engine",
    description: "Engineered high-frequency WebSocket driven components updating thousands of odds natively without layout shifts.",
    tech: ["React Native Web", "WebSockets", "Redux", "Node.js"],
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop",
    demo: "#",
    github: "#"
  },
  {
    title: "bwin Odds Trading Platform",
    description: "Consolidated multiple independent micro-frontends into a scalable module federated application for internal traders.",
    tech: ["Webpack 5", "Module Federation", "Zustand", "RxJS"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
    demo: "#",
    github: "#"
  },
  {
    title: "Coral Interactive Core",
    description: "Refactored legacy javascript betting mechanics into a modern, robust React ecosystem reducing latency significantly.",
    tech: ["React", "ES6+", "CSS Modules", "Jest"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
    demo: "#",
    github: "#"
  },
  {
    title: "PartyPoker Web Client",
    description: "Built fully responsive gaming interfaces and intricate SVG animation sequences for immersive gameplay experiences.",
    tech: ["HTML5 Canvas", "jQuery", "CSS3 Animations", "REST APIs"],
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop",
    demo: "#",
    github: "#"
  }
];

function ProjectCard({ project, index }: { project: typeof PROJECTS[0], index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group relative glass-panel rounded-3xl overflow-hidden"
    >
      <div className="relative h-60 w-full overflow-hidden">
        <div className="absolute inset-0 bg-brand-dark/50 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500" />
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Holographic overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent z-20" />
      </div>

      <div className="p-8 relative z-30 -mt-10">
        <h3 className="text-2xl font-bold mb-3 group-hover:text-brand-cyan transition-colors">{project.title}</h3>
        <p className="text-foreground/70 mb-6 line-clamp-3 min-h-[72px]">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t, i) => (
            <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-foreground/80">
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 border-t border-white/10 pt-6">
          <a href={project.demo} className="flex items-center gap-2 text-sm font-medium hover:text-brand-cyan transition-colors">
            <ExternalLink size={16} /> Live Demo
          </a>
          <a href={project.github} className="flex items-center gap-2 text-sm font-medium hover:text-brand-purple transition-colors ml-auto">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.18-.35 6.5-1.56 6.5-7.1a5.8 5.8 0 0 0-1.5-3.8 5.4 5.4 0 0 0-.15-3.7s-1.2-.38-3.9 1.48a13.3 13.3 0 0 0-7 0c-2.7-1.86-3.9-1.48-3.9-1.48a5.4 5.4 0 0 0-.15 3.7 5.8 5.8 0 0 0-1.5 3.8c0 5.54 3.32 6.75 6.5 7.1a4.8 4.8 0 0 0-1 3.02v4"></path><path d="M9 20c-5 1.5-5-2.5-7-3"></path></svg> Source Code
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-gradient">Work</span></h2>
          <p className="text-foreground/60 max-w-2xl">A small selection of my recent enterprise-grade technical achievements and personal projects.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((proj, idx) => (
            <ProjectCard key={idx} project={proj} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
