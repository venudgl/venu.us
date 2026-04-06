'use client';

import React, { useState, useEffect, useCallback } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isLight, setIsLight] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = useCallback(() => {
    const html = document.documentElement;
    html.classList.toggle('light');
    setIsLight((p) => !p);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>   
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
            scrolled ? 'glass border-b border-[var(--color-border2)] py-3' : 'py-5'
        }`}   
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <AppLogo size={32} />
            <span className="font-mono text-sm font-medium tracking-wider" style={{ color: 'var(--color-accent)' }}>
              venu.us
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => (
              <button
                key={label}
                onClick={() => handleNavClick(href)}
                className={`nav-link ${activeSection === href.slice(1) ? 'active' : ''}`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="theme-toggle w-9 h-9 rounded-full flex items-center justify-center glass-accent"
              aria-label="Toggle theme"
            >
              <span className="text-base">{isLight ? '🌙' : '☀️'}</span>
            </button>

            {/* CTA */}
            <button
              onClick={() => handleNavClick('#contact')}
              className="hidden md:block btn-primary px-5 py-2 rounded-full text-sm font-semibold"
            >
              Hire Me
            </button>

            {/* Hamburger */}
            <button
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ background: 'var(--color-fg)' }} />
              <span className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} style={{ background: 'var(--color-fg)' }} />
              <span className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ background: 'var(--color-fg)' }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ background: 'rgba(10, 10, 15, 0.95)', backdropFilter: 'blur(24px)' }}
        onClick={() => setMobileOpen(false)}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8" onClick={(e) => e.stopPropagation()}>
          {navLinks.map(({ label, href }, i) => (
            <button
              key={label}
              onClick={() => handleNavClick(href)}
              className="font-display text-3xl font-light"
              style={{
                color: 'var(--color-fg)',
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.4s cubic-bezier(0.16,1,0.3,1) ${i * 0.07}s`,
              }}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('#contact')}
            className="btn-primary px-8 py-3 rounded-full text-base font-semibold mt-4"
            style={{ opacity: mobileOpen ? 1 : 0, transition: 'opacity 0.4s ease 0.4s' }}
          >
            Hire Me
          </button>
        </nav>
      </div>
    </>
  );
}