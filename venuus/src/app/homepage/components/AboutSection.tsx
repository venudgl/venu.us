'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface TiltState {
  x: number;
  y: number;
}

function TiltCard({ children, className = '', style = {} }: {children: React.ReactNode;className?: string;style?: React.CSSProperties;}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<TiltState>({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: dy * -8, y: dx * 8 });
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      style={{
        ...style,
        transform: hovered ?
        `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.02)` :
        'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)',
        transition: hovered ? 'transform 0.1s ease' : 'transform 0.5s cubic-bezier(0.16,1,0.3,1)'
      }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {setHovered(false);setTilt({ x: 0, y: 0 });}}>
      
      {children}
    </div>);

}

const skills = [
{ category: 'Frontend', color: '#00E5FF', items: ['HTML5','JavaScript', 'React', 'Angular', 'TypeScript', 'Next.js', 'Vue.js'] },
{ category: 'Styling', color: '#7C3AED', items: ['CSS3', 'SASS/SCSS', 'Tailwind CSS', 'Bootstrap',  'CSS-in-JS', 'Styled Components'] },
{ category: 'Architecture', color: '#FF6B6B', items: ['Micro Frontends', 'Module Federation', 'Design Systems', 'Component Libraries'] },
{ category: 'Tools', color: '#a78bfa', items: ['Webpack', 'Vite', 'GitLab CI/CD', 'Azure DevOps', 'Docker'] },
{ category: 'Accessibility', color: '#67e8f9', items: ['WCAG 2.1 AA', 'ARIA', 'Screen Readers', 'Keyboard Nav'] }];


export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) setVisible(true);},
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: 'var(--color-bg)' }}>
      
      {/* Background decoration */}
      <div className="absolute inset-0 gradient-mesh opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className={`mb-16 reveal ${visible ? 'visible' : ''}`}>
          <p className="section-label mb-3">// 01. About</p>
          <h2
            className="font-display font-light leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: 'var(--color-fg)' }}>
            
            Building scalable, high-performance frontend applications.
            <br />
            <span className="gradient-text font-semibold italic">with precision</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left: Bio */}
          <div className={`space-y-6 reveal-left ${visible ? 'visible' : ''}`}>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--color-fg-muted)' }}>
              Senior Frontend Application Developer with a strong track record of delivering production-grade web applications across startup and enterprise environments. Experienced in developing solutions that scale to millions of users while maintaining performance and reliability.
            </p>
            <p className="leading-relaxed" style={{ color: 'var(--color-fg-muted)' }}>
              Specialized in micro-frontend architecture, accessible design systems, and performance optimization, with a focus on achieving fast load times and seamless user experiences.
            </p>
            <div className="pt-4">
              <a
                href="#"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
                download>
                
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download Resume
              </a>
            </div>
          </div>

          {/* Right: Photo + Stats */}
          <div className={`reveal-right ${visible ? 'visible' : ''}`}>
            <div className="relative">
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: '1px solid var(--color-border)', boxShadow: '0 0 40px rgba(0,229,255,0.08)' }}>
                
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1bd37d2e7-1772060588142.png"
                  alt="Professional developer at workstation with dual monitors showing code in dark environment"
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover object-top" />
                
                <div className="p-6 glass">
                  <div className="grid grid-cols-3 gap-4">
                    {[
                    { val: '15+', lbl: 'Years' },
                    { val: '80+', lbl: 'Projects' },
                    { val: '12+', lbl: 'Companies' }].
                    map(({ val, lbl }) =>
                    <div key={lbl} className="text-center">
                        <div className="font-display font-semibold text-xl" style={{ color: 'var(--color-accent)' }}>{val}</div>
                        <div className="font-mono text-xs mt-1" style={{ color: 'var(--color-fg-subtle)' }}>{lbl}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -right-4 glass-accent px-4 py-2 rounded-xl"
                style={{ border: '1px solid var(--color-border)' }}>
                
                <div className="flex items-center gap-2">
                  <span className="text-lg">⚡</span>
                  <div>
                    <div className="font-mono text-xs font-bold" style={{ color: 'var(--color-accent)' }}>Core Web Vitals</div>
                    <div className="font-mono text-xs" style={{ color: 'var(--color-fg-subtle)' }}>100/100 Score</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Bento Grid */}
        {/* Row audit (5-col grid):
             Row 1: Frontend col-span-2 + Styling col-span-2 + Architecture col-span-1 = 5 ✓
             Row 2: Tools col-span-2 + Accessibility col-span-3 = 5 ✓
          */}
        <div className={`reveal ${visible ? 'visible' : ''} delay-200`}>
          <p className="section-label mb-6">// Skills & Technologies</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {skills.map((skill, i) => {
              const spanMap: Record<string, string> = {
                Frontend: 'lg:col-span-2',
                Styling: 'lg:col-span-2',
                Architecture: 'lg:col-span-1',
                Tools: 'lg:col-span-2',
                Accessibility: 'lg:col-span-3'
              };
              return (
                <TiltCard
                  key={skill.category}
                  className={`glass rounded-2xl p-6 ${spanMap[skill.category] || ''}`}
                  style={{
                    border: `1px solid ${skill.color}22`,
                    transitionDelay: `${i * 0.07}s`
                  }}>
                  
                  <div
                    className="font-mono text-xs font-bold mb-4 flex items-center gap-2"
                    style={{ color: skill.color }}>
                    
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: skill.color, boxShadow: `0 0 6px ${skill.color}` }} />
                    
                    {skill.category}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) =>
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: `${skill.color}12`,
                        border: `1px solid ${skill.color}25`,
                        color: 'var(--color-fg-muted)'
                      }}>
                      
                        {item}
                      </span>
                    )}
                  </div>
                </TiltCard>);

            })}
          </div>
        </div>
      </div>
    </section>);

}