'use client';

import React, { useEffect, useRef, useState } from 'react';

const skillBars = [
  { name: 'React / Next.js', pct: 98, color: '#00E5FF' },
  { name: 'TypeScript', pct: 96, color: '#7C3AED' },
  { name: 'Angular', pct: 92, color: '#FF6B6B' },
  { name: 'CSS / SASS / Tailwind', pct: 97, color: '#a78bfa' },
  { name: 'Performance Optimization', pct: 94, color: '#67e8f9' },
  { name: 'Accessibility (WCAG)', pct: 90, color: '#34d399' },
  { name: 'Micro Frontends', pct: 88, color: '#fbbf24' },
  { name: 'CI/CD & DevOps', pct: 82, color: '#f472b6' },
];

const orbitItems = [
  { label: 'React', angle: 0, radius: 100, color: '#00E5FF', size: 40 },
  { label: 'TS', angle: 60, radius: 100, color: '#7C3AED', size: 36 },
  { label: 'CSS', angle: 120, radius: 100, color: '#a78bfa', size: 34 },
  { label: 'Angular', angle: 180, radius: 100, color: '#FF6B6B', size: 38 },
  { label: 'Node', angle: 240, radius: 100, color: '#34d399', size: 32 },
  { label: 'Git', angle: 300, radius: 100, color: '#fbbf24', size: 32 },
  { label: 'Vite', angle: 30, radius: 160, color: '#67e8f9', size: 30 },
  { label: 'Webpack', angle: 90, radius: 160, color: '#f472b6', size: 28 },
  { label: 'Docker', angle: 150, radius: 160, color: '#60a5fa', size: 28 },
  { label: 'Azure', angle: 210, radius: 160, color: '#a78bfa', size: 28 },
  { label: 'SASS', angle: 270, radius: 160, color: '#FF6B6B', size: 26 },
  { label: 'Jest', angle: 330, radius: 160, color: '#34d399', size: 26 },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [rotation, setRotation] = useState(0);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const animate = (time: number) => {
      if (lastTimeRef.current) {
        const delta = time - lastTimeRef.current;
        setRotation((p) => (p + delta * 0.015) % 360);
      }
      lastTimeRef.current = time;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: 'var(--color-surface)' }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            width: 800,
            height: 800,
            background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className={`mb-16 reveal ${visible ? 'visible' : ''}`}>
          <p className="section-label mb-3">// 02. Skills</p>
          <h2
            className="font-display font-light leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: 'var(--color-fg)' }}
          >
            Technical{' '}
            <span className="gradient-text font-semibold italic">expertise</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Skill Sphere / Orbit Visualization */}
          <div className={`flex justify-center reveal-left ${visible ? 'visible' : ''}`}>
            <div
              className="relative"
              style={{ width: 380, height: 380 }}
            >
              {/* Center Core */}
              <div
                className="absolute rounded-full flex items-center justify-center"
                style={{
                  width: 80,
                  height: 80,
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: 'linear-gradient(135deg, rgba(0,229,255,0.3), rgba(124,58,237,0.3))',
                  border: '2px solid rgba(0,229,255,0.5)',
                  boxShadow: '0 0 30px rgba(0,229,255,0.3), 0 0 60px rgba(124,58,237,0.2)',
                  zIndex: 10,
                }}
              >
                <span className="font-mono font-bold text-xs" style={{ color: 'var(--color-accent)' }}>
                  15+
                  <br />
                  <span style={{ fontSize: '0.6rem', color: 'var(--color-fg-muted)' }}>years</span>
                </span>
              </div>

              {/* Orbit rings */}
              {[100, 160].map((r) => (
                <div
                  key={r}
                  className="absolute rounded-full"
                  style={{
                    width: r * 2,
                    height: r * 2,
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    border: '1px solid rgba(0,229,255,0.08)',
                  }}
                />
              ))}

              {/* Orbiting items */}
              {orbitItems.map((item) => {
                const angleRad = ((item.angle + rotation * (item.radius === 100 ? 1 : -0.6)) * Math.PI) / 180;
                const x = 190 + item.radius * Math.cos(angleRad) - item.size / 2;
                const y = 190 + item.radius * Math.sin(angleRad) - item.size / 2;
                return (
                  <div
                    key={item.label}
                    className="absolute flex items-center justify-center rounded-full glass"
                    style={{
                      width: item.size,
                      height: item.size,
                      left: x,
                      top: y,
                      border: `1px solid ${item.color}33`,
                      background: `${item.color}10`,
                      boxShadow: `0 0 10px ${item.color}20`,
                      fontSize: item.size > 34 ? '0.6rem' : '0.55rem',
                      fontFamily: 'var(--font-mono)',
                      color: item.color,
                      fontWeight: 600,
                    }}
                  >
                    {item.label}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Skill Bars */}
          <div className={`space-y-5 reveal-right ${visible ? 'visible' : ''}`}>
            {skillBars.map((skill, i) => (
              <div key={skill.name} style={{ transitionDelay: `${i * 0.06}s` }}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-mono text-sm" style={{ color: 'var(--color-fg-muted)' }}>
                    {skill.name}
                  </span>
                  <span className="font-mono text-xs font-bold" style={{ color: skill.color }}>
                    {skill.pct}%
                  </span>
                </div>
                <div
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.06)' }}
                >
                  <div
                    className="h-full rounded-full skill-bar-fill"
                    style={{
                      '--skill-pct': `${skill.pct}%`,
                      width: visible ? `${skill.pct}%` : '0%',
                      background: `linear-gradient(90deg, ${skill.color}aa, ${skill.color})`,
                      boxShadow: `0 0 8px ${skill.color}60`,
                      transition: `width 1.2s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`,
                    } as React.CSSProperties}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}