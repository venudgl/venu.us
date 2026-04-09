"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { MouseEvent } from "react";

const SKILL_CATEGORIES = [
  {
    title: "Frontend",
    skills: ["React 18+", "Next.js (App Router)", "TypeScript", "Angular", "Redux / Zustand"],
    color: "from-brand-cyan to-blue-500",
  },
  {
    title: "Styling",
    skills: ["Tailwind CSS", "Framer Motion", "CSS Modules", "SASS / LESS", "Design Systems"],
    color: "from-brand-purple to-pink-500",
  },
  {
    title: "Architecture",
    skills: ["Micro Frontends", "Module Federation", "BFF Integration", "SPA / SSR / SSG", "Monorepos (NX/Turbo)"],
    color: "from-brand-cyan via-white to-brand-purple",
  },
  {
    title: "Tools & Cloud",
    skills: ["Webpack / Vite", "Jest & Cypress", "GitHub Actions", "Docker", "AWS / Vercel"],
    color: "from-blue-400 to-indigo-500",
  },
  {
    title: "Accessibility",
    skills: ["WCAG 2.1 AA Compliance", "WAI-ARIA Attributes", "Semantic HTML", "Screen Reader Testing", "Keyboard Navigation"],
    color: "from-pink-400 to-rose-500",
  },
  {
    title: "Performance",
    skills: ["Web Vitals Optimization", "Code Splitting", "React Profiler", "Lighthouse (98+)", "Asset Optimization"],
    color: "from-teal-400 to-emerald-500",
  },
];

function TiltCard({ category, index }: { category: typeof SKILL_CATEGORIES[0], index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useMotionTemplate`calc(${mouseYSpring} * -15deg)`;
  const rotateY = useMotionTemplate`calc(${mouseXSpring} * 15deg)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      viewport={{ once: true, margin: "-50px" }}
      style={{ perspective: 1000 }}
      className="relative w-full h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="glass-panel p-8 h-full relative cursor-crosshair border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors duration-500 rounded-3xl overflow-hidden"
      >
        <div 
          className="absolute inset-0 opacity-20 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 0%, var(--tw-gradient-from), transparent 70%)`,
            transform: "translateZ(-10px)",
          }}
        />
        
        <h3 className={`text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r ${category.color} translate-z-10`} style={{ transform: 'translateZ(30px)' }}>
          {category.title}
        </h3>
        
        <ul className="space-y-4" style={{ transform: 'translateZ(20px)' }}>
          {category.skills.map((skill, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground/50 shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
              <span className="text-foreground/80 font-medium">{skill}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Core <span className="text-brand-cyan">Expertise</span></h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">Modern tools and frameworks specialized for scalable, dynamic web applications.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <TiltCard key={cat.title} category={cat} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
