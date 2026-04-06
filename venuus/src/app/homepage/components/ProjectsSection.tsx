'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

type FilterKey = 'All' | 'React' | 'Angular' | 'UI' | 'Performance';

interface Project {
  id: number;
  title: string;
  description: string;
  longDesc: string;
  image: string;
  imageAlt: string;
  tags: FilterKey[];
  tech: string[];
  color: string;
  liveUrl: string;
  demoUrl: string;
  year: string;
}

const projects: Project[] = [
{
  id: 1,
  title: 'FinTrack Pro',
  description: 'Enterprise financial dashboard with real-time data visualization',
  longDesc: 'Built a high-performance React dashboard serving 500K+ users. Achieved 98 Lighthouse score through code splitting, virtual scrolling, and aggressive caching strategies.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e62b3f1f-1772264556895.png",
  imageAlt: 'Dark dashboard interface with financial charts and real-time data graphs on multiple screens',
  tags: ['React', 'Performance'],
  tech: ['React', 'TypeScript', 'D3.js', 'WebSockets', 'Redux'],
  color: '#00E5FF',
  liveUrl: '#',
  demoUrl: '#',
  year: '2024'
},
{
  id: 2,
  title: 'Angular Design System',
  description: 'Comprehensive UI component library for Fortune 500 client',
  longDesc: 'Architected and delivered a 120+ component design system used across 8 product teams. Full WCAG 2.1 AA compliance, Storybook documentation, and automated visual regression testing.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_102b9d6ca-1772304746624.png",
  imageAlt: 'Clean UI component library design with colorful component cards on white background in bright studio',
  tags: ['Angular', 'UI'],
  tech: ['Angular', 'SCSS', 'Storybook', 'Cypress', 'WCAG'],
  color: '#7C3AED',
  liveUrl: '#',
  demoUrl: '#',
  year: '2023'
},
{
  id: 3,
  title: 'MicroFront Commerce',
  description: 'Micro-frontend e-commerce platform with Module Federation',
  longDesc: 'Re-architected a monolithic e-commerce app into 6 independent micro-frontends using Webpack Module Federation. Reduced deployment time from 45 mins to 4 mins per team.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_16c63e3ec-1772891876436.png",
  imageAlt: 'Modern e-commerce storefront with clean product grid layout in bright well-lit photography studio',
  tags: ['React', 'Performance'],
  tech: ['React', 'Module Federation', 'Webpack 5', 'TypeScript', 'Azure'],
  color: '#FF6B6B',
  liveUrl: '#',
  demoUrl: '#',
  year: '2023'
},
{
  id: 4,
  title: 'AccessiForm',
  description: 'Fully accessible form builder with WCAG 2.1 AA compliance',
  longDesc: 'Open-source accessible form builder used by 200+ organizations. Automated accessibility testing, screen reader optimization, and keyboard navigation throughout.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d71c2a86-1775380590718.png",
  imageAlt: 'Clean form interface with bright airy design showing accessible input fields and labels in daylight office',
  tags: ['React', 'UI'],
  tech: ['React', 'TypeScript', 'axe-core', 'ARIA', 'Jest'],
  color: '#a78bfa',
  liveUrl: '#',
  demoUrl: '#',
  year: '2022'
},
{
  id: 5,
  title: 'Perf Audit Tool',
  description: 'Automated Core Web Vitals monitoring and optimization suite',
  longDesc: 'Built an internal tool that automated Lighthouse audits across 50+ pages, tracked CWV trends over time, and generated actionable optimization reports for engineering teams.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1cc51cf07-1772202654022.png",
  imageAlt: 'Performance metrics dashboard with green scores and bright charts in well-lit modern office',
  tags: ['Performance'],
  tech: ['Node.js', 'Puppeteer', 'Lighthouse', 'React', 'Charts.js'],
  color: '#67e8f9',
  liveUrl: '#',
  demoUrl: '#',
  year: '2022'
},
{
  id: 6,
  title: 'Angular PWA Suite',
  description: 'Progressive Web App with offline-first architecture',
  longDesc: 'Transformed a legacy Angular app into a full PWA with offline capabilities, push notifications, and background sync. App install rate increased 340% post-launch.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1becb61d1-1766560615892.png",
  imageAlt: 'Mobile app interface on smartphone in bright natural daylight showing progressive web app design',
  tags: ['Angular', 'Performance'],
  tech: ['Angular', 'Service Workers', 'IndexedDB', 'Push API', 'TypeScript'],
  color: '#34d399',
  liveUrl: '#',
  demoUrl: '#',
  year: '2021'
}];


const filters: FilterKey[] = ['All', 'React', 'Angular', 'UI', 'Performance'];

function FlipCard({ project }: {project: Project;}) {
  return (
    <div className="flip-card" style={{ height: 320 }}>
      <div className="flip-card-inner">
        {/* Front */}
        <div
          className="flip-card-front"
          style={{ border: `1px solid ${project.color}22` }}>
          
          <div className="relative h-full">
            <AppImage
              src={project.image}
              alt={project.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw" />
            
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(to top, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.4) 50%, transparent 100%)` }} />
            
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span
                  className="font-mono text-xs px-2 py-1 rounded"
                  style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}30` }}>
                  
                  {project.year}
                </span>
                <div className="flex gap-1">
                  {project.tags.filter((t) => t !== 'All').map((tag) =>
                  <span
                    key={tag}
                    className="font-mono text-xs px-2 py-0.5 rounded"
                    style={{ background: 'rgba(10,10,15,0.7)', color: 'var(--color-fg-muted)', border: '1px solid var(--color-border2)' }}>
                    
                      {tag}
                    </span>
                  )}
                </div>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold mb-1" style={{ color: 'var(--color-fg)' }}>
                  {project.title}
                </h3>
                <p className="text-sm" style={{ color: 'var(--color-fg-muted)' }}>
                  {project.description}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="font-mono text-xs" style={{ color: project.color }}>Hover to flip →</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back */}
        <div
          className="flip-card-back glass flex flex-col justify-between p-6"
          style={{ border: `1px solid ${project.color}33`, background: 'var(--color-surface)' }}>
          
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full" style={{ background: project.color, boxShadow: `0 0 6px ${project.color}` }} />
              <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--color-fg)' }}>
                {project.title}
              </h3>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-fg-muted)' }}>
              {project.longDesc}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) =>
              <span
                key={t}
                className="font-mono text-xs px-2 py-1 rounded"
                style={{
                  background: `${project.color}10`,
                  border: `1px solid ${project.color}25`,
                  color: 'var(--color-fg-muted)'
                }}>
                
                  {t}
                </span>
              )}
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <a
              href={project.liveUrl}
              className="flex-1 btn-primary text-center py-2.5 rounded-xl text-sm font-semibold"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
              </svg>
              Live
            </a>
            <a
              href={project.demoUrl}
              className="flex-1 btn-secondary text-center py-2.5 rounded-xl text-sm font-semibold"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Demo
            </a>
          </div>
        </div>
      </div>
    </div>);

}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('All');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) setVisible(true);},
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const filtered = activeFilter === 'All' ?
  projects :
  projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: 'var(--color-bg)' }}>
      
      <div className="absolute inset-0 gradient-mesh opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className={`mb-12 reveal ${visible ? 'visible' : ''}`}>
          <p className="section-label mb-3">// 03. Projects</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2
              className="font-display font-light leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: 'var(--color-fg)' }}>
              
              Selected{' '}
              <span className="gradient-text font-semibold italic">work</span>
            </h2>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {filters.map((f) =>
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-4 py-2 rounded-full font-mono text-xs font-medium transition-all duration-200"
                style={{
                  background: activeFilter === f ? 'var(--color-accent)' : 'transparent',
                  color: activeFilter === f ? '#0A0A0F' : 'var(--color-fg-muted)',
                  border: activeFilter === f ? '1px solid var(--color-accent)' : '1px solid var(--color-border2)',
                  boxShadow: activeFilter === f ? '0 0 16px rgba(0,229,255,0.3)' : 'none'
                }}>
                
                  {f}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{ minHeight: 340 }}>
          
          {filtered.map((project, i) =>
          <div
            key={project.id}
            className="reveal"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(32px)',
              transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`
            }}>
            
              <FlipCard project={project} />
            </div>
          )}
        </div>

        {filtered.length === 0 &&
        <div className="text-center py-20" style={{ color: 'var(--color-fg-subtle)' }}>
            <p className="font-mono text-sm">No projects match this filter</p>
          </div>
        }
      </div>
    </section>);

}