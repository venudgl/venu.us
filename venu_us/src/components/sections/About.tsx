"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

function AnimatedCounter({ end, duration = 2, suffix = "" }: { end: number, duration?: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      let startTime: number;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        // easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, end, duration]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-white">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  return (
    <section id="about" className="py-32 w-full relative">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <motion.div
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.2 } },
          }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          <motion.div variants={{ hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } }}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Engineering the <span className="text-gradient">Future</span> of the Web
            </h2>
            <div className="space-y-6 text-foreground/80 text-lg leading-relaxed">
              <p>
                With over a decade and a half of experience, I specialize in architecting scalable front-end solutions for enterprise applications. My focus lies in leveraging modern JavaScript frameworks, optimizing performance, and building inclusive, accessible interfaces.
              </p>
              <p>
                From spearheading Micro Frontend architectures using Webpack Module Federation to implementing complex design systems, I thrive at the intersection of design and robust engineering.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="glass-panel p-8 flex flex-col justify-center items-center text-center">
              <AnimatedCounter end={15} suffix="+" />
              <span className="text-foreground/70 mt-2 font-medium tracking-wide">Years Experience</span>
            </div>
            <div className="glass-panel p-8 flex flex-col justify-center items-center text-center">
              <AnimatedCounter end={40} suffix="+" />
              <span className="text-foreground/70 mt-2 font-medium tracking-wide">Projects Delivered</span>
            </div>
            <div className="glass-panel p-8 flex flex-col justify-center items-center text-center">
              <AnimatedCounter end={100} suffix="%" />
              <span className="text-foreground/70 mt-2 font-medium tracking-wide">Commitment</span>
            </div>
            <div className="glass-panel p-8 flex flex-col justify-center items-center text-center backdrop-blur-xl bg-gradient-to-br from-brand-cyan/10 to-brand-purple/10 border-brand-cyan/20 border">
              <span className="text-4xl md:text-5xl font-bold text-white mb-1">&infin;</span>
              <span className="text-foreground/90 font-medium tracking-wide">Lines of Code</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
