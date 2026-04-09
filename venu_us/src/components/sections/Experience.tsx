"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const EXPERIENCES = [
  {
    company: "Genentech, SFO, CA",
    role: "Senior Front-End Developer",
    period: "March 2025 to Current",
    description: "Spearheaded architectural decisions and led development for scalable front-end solutions, integrating Next.js, React 18, and modern state management tools.",
    highlights: ["Migrated legacy SPAs to modern architectures.", "Improved performance and Web Vitals.", "Authored custom build configurations."]
  },
  {
    company: "South Coast AQMD, Diamond Bar, CA",
    role: "Senior Front-End Developer",
    period: "Feb 2024 to Feb 2025",
    description: "Developed and maintained interactive civic platforms ensuring high accessibility standards.",
    highlights: ["Ensured strict WCAG accessibility compliance.", "Mentored junior developers.", "Implemented robust CI/CD pipelines."]
  },
  {
    company: "BetMGM, NJ, USA",
    role: "Senior Front-End Developer",
    period: "July 2021 - February 2024",
    description: "Built highly interactive betting platforms handling thousands of real-time events.",
    highlights: ["Implemented WebSockets for real-time odds updates.", "Developed reusable React Native component library.", "Integrated stringent performance testing."]
  },
  {
    company: "bwin, Vienna, Austria",
    role: "Senior Front-End Developer",
    period: "March 2019 - June 2021",
    description: "Architected core front-end features for international odds platforms.",
    highlights: ["Reduced application bundle size heavily.", "Developed complex data visualization dashboards.", "Optimized rendering life-cycles for real-time tickers."]
  },
  {
    company: "CORAL, London, UK",
    role: "Senior Front-End Developer",
    period: "December 2017 - February 2019",
    description: "Worked on critical betting tools and core application features delivering high fidelity to users.",
    highlights: ["Established internal UI component libraries.", "Collaborated directly with product teams for swift deployments.", "Refactored legacy vanilla JS modules into modern frameworks."]
  },
  {
    company: "PartyPoker, London, UK",
    role: "Front-End Developer",
    period: "January 2015 - November 2017",
    description: "Responsible for building interactive poker client web applications and supporting web systems.",
    highlights: ["Integrated rich animations for interactive gameplay.", "Pioneered early adoption of modern state handlers.", "Integrated secure backend APIs for smooth gameplay."]
  },
  {
    company: "PartyCasino, London, UK",
    role: "Front-end Developer",
    period: "June 2010 - December 2014",
    description: "Maintained and built out new gaming platform web pages with pixel-perfect precision.",
    highlights: ["Translated intricate design mockups into semantic HTML/CSS.", "Developed cross-browser compatible fallback systems.", "Initiated jQuery to vanilla JS refactors."]
  }
];

function TimelineItem({ exp, index }: { exp: typeof EXPERIENCES[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative pl-8 md:pl-0"
    >
      {/* Line & Dot */}
      <div className="md:hidden absolute left-0 top-0 bottom-0 w-[2px] bg-white/10" />
      <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 top-6 w-3 h-3 rounded-full bg-brand-cyan shadow-[0_0_10px_#0ff] z-10" />

      <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:mr-auto" : "md:pl-12 md:ml-auto"}`}>
        <div 
          className="glass-panel p-6 cursor-pointer hover:bg-white/[0.08] transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-white">{exp.role}</h3>
              <h4 className="text-foreground/80 font-medium text-lg">{exp.company}</h4>
            </div>
            <span className="text-brand-purple font-mono text-sm">{exp.period}</span>
          </div>

          <p className="text-foreground/70 mt-4 leading-relaxed line-clamp-2">
            {exp.description}
          </p>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-white/10">
                  <h5 className="text-sm uppercase tracking-wider text-foreground/50 mb-3">Key Highlights</h5>
                  <ul className="space-y-2">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-foreground/80 text-sm">
                        <span className="text-brand-cyan mt-1">▹</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-4 flex items-center justify-center text-foreground/40">
            <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
              <ChevronDown size={16} />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional <span className="text-brand-purple">Journey</span></h2>
        </motion.div>

        <div className="relative">
          {/* Desktop Center Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-x-1/2" />
          
          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <TimelineItem key={idx} exp={exp} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
