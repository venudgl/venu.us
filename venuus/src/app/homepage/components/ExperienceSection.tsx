'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  color: string;
  achievements: string[];
  tech: string[];
}

const experiences: Experience[] = [
  {
    id: 1,
    role: 'Principal Frontend Engineer',
    company: 'Axiom Technologies',
    period: '2022 – Present',
    location: 'San Francisco, CA · Remote',
    type: 'Full-time',
    color: '#00E5FF',
    achievements: [
      'Led architecture of micro-frontend platform serving 2M+ daily active users',
      'Reduced bundle size by 62% through tree-shaking and code splitting strategies',
      'Mentored a team of 8 senior engineers across 3 time zones',
      'Achieved 100 Lighthouse performance score across all core pages',
    ],
    tech: ['React', 'TypeScript', 'Module Federation', 'Azure', 'GraphQL'],
  },
  {
    id: 2,
    role: 'Senior Frontend Developer',
    company: 'Meridian Financial',
    period: '2019 – 2022',
    location: 'New York, NY · Hybrid',
    type: 'Full-time',
    color: '#7C3AED',
    achievements: [
      'Built real-time trading dashboard processing 10,000+ events/second with WebSockets',
      'Delivered WCAG 2.1 AA compliant design system used by 6 product teams',
      'Reduced critical rendering path from 4.2s to 0.8s (81% improvement)',
      'Integrated automated visual regression testing saving 40 QA hours/week',
    ],
    tech: ['React', 'Angular', 'WebSockets', 'D3.js', 'WCAG', 'Cypress'],
  },
  {
    id: 3,
    role: 'Frontend Architect',
    company: 'NovaTech Commerce',
    period: '2016 – 2019',
    location: 'Austin, TX',
    type: 'Full-time',
    color: '#FF6B6B',
    achievements: [
      'Re-architected monolithic e-commerce frontend into Angular-based SPA',
      'Improved checkout conversion rate by 23% through performance optimization',
      'Established frontend engineering standards adopted company-wide',
      'Delivered PWA with offline-first capabilities — 340% increase in app installs',
    ],
    tech: ['Angular', 'SCSS', 'RxJS', 'Service Workers', 'Webpack'],
  },
  {
    id: 4,
    role: 'UI Developer',
    company: 'BrightPixel Studio',
    period: '2013 – 2016',
    location: 'Seattle, WA',
    type: 'Full-time',
    color: '#a78bfa',
    achievements: [
      'Shipped 30+ client projects across fintech, healthcare, and SaaS verticals',
      'Early adopter of React (v0.13) — trained team of 5 on component-based architecture',
      'Built custom CSS animation library reducing design-to-code handoff by 60%',
    ],
    tech: ['React', 'jQuery', 'SASS', 'Grunt', 'PHP'],
  },
  {
    id: 5,
    role: 'Junior Frontend Developer',
    company: 'Cascade Digital Agency',
    period: '2010 – 2013',
    location: 'Portland, OR',
    type: 'Full-time',
    color: '#67e8f9',
    achievements: [
      'Developed responsive websites for 50+ clients using HTML5, CSS3, and JavaScript',
      'Implemented cross-browser compatibility solutions pre-flexbox era',
      'Introduced automated CSS preprocessing workflow saving 3hrs/week per developer',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'PHP', 'WordPress'],
  },
];

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardVisible, setCardVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCardVisible(true); },
      { threshold: 0.15 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const isLeft = index % 2 === 0;

  return (
    <div
      ref={cardRef}
      className={`relative grid grid-cols-1 md:grid-cols-[1fr_60px_1fr] gap-0 items-start`}
    >
      {/* Left content (even) or spacer (odd) */}
      <div className={`hidden md:block ${isLeft ? '' : ''}`}>
        {isLeft && (
          <div
            className={`glass rounded-2xl p-6 mr-6 ${isLeft ? 'reveal-left' : ''} ${cardVisible ? 'visible' : ''}`}
            style={{
              border: `1px solid ${exp.color}22`,
              transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s`,
              opacity: cardVisible ? 1 : 0,
              transform: cardVisible ? 'translateX(0)' : 'translateX(-30px)',
            }}
          >
            <CardContent exp={exp} />
          </div>
        )}
      </div>

      {/* Timeline Center */}
      <div className="hidden md:flex flex-col items-center relative">
        <div className="w-3 h-3 rounded-full mt-8 z-10 relative" style={{ background: exp.color, boxShadow: `0 0 12px ${exp.color}` }} />
        <div className="flex-1 w-px mt-1" style={{ background: `linear-gradient(180deg, ${exp.color}60, transparent)`, minHeight: 60 }} />
      </div>

      {/* Right content (odd) or spacer (even) */}
      <div className="hidden md:block">
        {!isLeft && (
          <div
            className="glass rounded-2xl p-6 ml-6"
            style={{
              border: `1px solid ${exp.color}22`,
              transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s`,
              opacity: cardVisible ? 1 : 0,
              transform: cardVisible ? 'translateX(0)' : 'translateX(30px)',
            }}
          >
            <CardContent exp={exp} />
          </div>
        )}
      </div>

      {/* Mobile: full-width card */}
      <div
        className="md:hidden glass rounded-2xl p-5 mb-6"
        style={{
          border: `1px solid ${exp.color}22`,
          opacity: cardVisible ? 1 : 0,
          transform: cardVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 0.08}s`,
        }}
      >
        <CardContent exp={exp} />
      </div>
    </div>
  );
}

function CardContent({ exp }: { exp: Experience }) {
  return (
    <>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="font-display font-semibold text-lg" style={{ color: 'var(--color-fg)' }}>
            {exp.role}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-mono text-sm font-bold" style={{ color: exp.color }}>
              {exp.company}
            </span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="font-mono text-xs" style={{ color: 'var(--color-fg-subtle)' }}>{exp.period}</div>
          <div className="font-mono text-xs mt-0.5" style={{ color: 'var(--color-fg-subtle)' }}>{exp.location}</div>
        </div>
      </div>

      <ul className="space-y-2 mb-4">
        {exp.achievements.map((a, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: exp.color }} />
            <span className="text-sm leading-relaxed" style={{ color: 'var(--color-fg-muted)' }}>{a}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {exp.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-xs px-2 py-0.5 rounded"
            style={{
              background: `${exp.color}10`,
              border: `1px solid ${exp.color}20`,
              color: 'var(--color-fg-subtle)',
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </>
  );
}

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: 'var(--color-surface)' }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            width: 600,
            height: 600,
            background: 'radial-gradient(circle, rgba(0,229,255,0.04) 0%, transparent 70%)',
            top: 0,
            right: '-20%',
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <div className={`mb-16 reveal ${visible ? 'visible' : ''}`}>
          <p className="section-label mb-3">// 04. Experience</p>
          <h2
            className="font-display font-light leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: 'var(--color-fg)' }}
          >
            15 years of{' '}
            <span className="gradient-text font-semibold italic">building</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (desktop) */}
          <div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 w-px"
            style={{
              top: 0,
              bottom: 0,
              background: 'linear-gradient(180deg, var(--color-accent2), var(--color-accent), transparent)',
              opacity: 0.3,
            }}
          />

          <div className="space-y-8 md:space-y-0">
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}