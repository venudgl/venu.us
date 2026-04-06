'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  color: string;
  pulse: number;
  pulseSpeed: number;
}

const WORDS = [
  'Senior Frontend Engineer',
  'UI/UX Engineer',
  'React Architect',
  'Angular Developer',
  'Performance Optimizer',
  'Accessibility Engineer',
];

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  const [displayText, setDisplayText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [parallaxX, setParallaxX] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);

  // Typewriter
  useEffect(() => {
    const currentWord = WORDS[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText.length < currentWord.length) {
      timeout = setTimeout(() => setDisplayText(currentWord.slice(0, displayText.length + 1)), 80);
    } else if (!isDeleting && displayText.length === currentWord.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 40);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setWordIdx((p) => (p + 1) % WORDS.length);
    }
    return () => clearTimeout(timeout);
  }, [displayText, wordIdx, isDeleting]);

  // Mouse parallax
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallaxX(nx * 12);
      setParallaxY(ny * 8);
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Particle Canvas
  const initParticles = useCallback((canvas: HTMLCanvasElement) => {
    const colors = ['#00E5FF', '#7C3AED', '#a78bfa', '#67e8f9', '#c4b5fd'];
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 14000));
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.8 + 0.4,
      opacity: Math.random() * 0.6 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initParticles(canvas);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      particles.forEach((p) => {
        // Mouse repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const force = (100 - dist) / 100;
          p.vx += (dx / dist) * force * 0.3;
          p.vy += (dy / dist) * force * 0.3;
        }

        // Dampen
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;

        // Wrap
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const pulseOpacity = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse));

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.round(pulseOpacity * 255).toString(16).padStart(2, '0');
        ctx.fill();

        // Glow
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 6);
        grd.addColorStop(0, p.color + '33');
        grd.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 6, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 229, 255, ${(1 - d / 120) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [initParticles]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise"
      style={{ background: 'var(--color-bg)' }}
    >
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ opacity: 0.9 }} />

      {/* Gradient orbs */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 70%)',
          top: '10%',
          left: '60%',
          transform: `translate(${parallaxX * 0.5}px, ${parallaxY * 0.5}px)`,
          transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500,
          height: 500,
          background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)',
          bottom: '20%',
          left: '10%',
          transform: `translate(${-parallaxX * 0.3}px, ${-parallaxY * 0.3}px)`,
          transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
        }}
      />

      {/* Floating Geometric Shapes */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '15%',
          right: '12%',
          transform: `translate(${parallaxX * 0.8}px, ${parallaxY * 0.8}px)`,
          transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)',
          animation: 'float 7s ease-in-out infinite',
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            background: 'linear-gradient(135deg, rgba(0,229,255,0.15), rgba(124,58,237,0.15))',
            border: '1px solid rgba(0,229,255,0.3)',
            borderRadius: 8,
            transform: 'rotate(45deg)',
            boxShadow: '0 0 30px rgba(0,229,255,0.15)',
          }}
        />
      </div>

      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '25%',
          right: '20%',
          transform: `translate(${parallaxX * 0.6}px, ${parallaxY * 0.6}px)`,
          transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)',
          animation: 'float2 9s ease-in-out infinite',
        }}
      >
        <div
          style={{
            width: 50,
            height: 50,
            border: '1px solid rgba(124,58,237,0.4)',
            borderRadius: '50%',
            background: 'rgba(124,58,237,0.08)',
            boxShadow: '0 0 20px rgba(124,58,237,0.2)',
          }}
        />
      </div>

      <div
        className="absolute pointer-events-none"
        style={{
          top: '35%',
          left: '8%',
          transform: `translate(${-parallaxX * 0.4}px, ${parallaxY * 0.4}px)`,
          transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)',
          animation: 'float3 6s ease-in-out infinite',
        }}
      >
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <polygon
            points="30,5 55,45 5,45"
            stroke="rgba(0,229,255,0.3)"
            strokeWidth="1"
            fill="rgba(0,229,255,0.05)"
          />
        </svg>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Label */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-accent mb-8"
          style={{ animation: 'float3 4s ease-in-out infinite' }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="font-mono text-xs tracking-widest" style={{ color: 'var(--color-accent)' }}>
            Available for Work · Remote / Global
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-display font-light mb-4 leading-tight hero-headline"
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            color: 'var(--color-fg)',
            transform: `translate(${parallaxX * 0.15}px, ${parallaxY * 0.1}px)`,
            transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          Hi, I&apos;m{' '}
          <span className="gradient-text font-semibold">Venu</span>
        </h1>

        {/* Typewriter */}
        <div
          className="mb-6 flex items-center justify-center"
          style={{
            fontSize: 'clamp(1.1rem, 3vw, 1.8rem)',
            transform: `translate(${parallaxX * 0.1}px, ${parallaxY * 0.08}px)`,
            transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
            minHeight: 46,
          }}
        >
          <span className="font-mono" style={{ color: 'var(--color-fg-muted)' }}>
            {displayText}
          </span>
          <span className="typewriter-cursor" />
        </div>

        {/* Subtext */}
        <p
          className="max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{
            color: 'var(--color-fg-muted)',
            fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)',
            transform: `translate(${parallaxX * 0.05}px, ${parallaxY * 0.05}px)`,
            transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          Experienced in building high-performance, scalable web applications using React, Angular, and TypeScript. Focused on delivering accessible, reliable user interfaces and designing micro-frontend architectures that support enterprise-grade systems.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            className="btn-primary px-8 py-4 rounded-full text-base font-semibold min-w-44"
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
          </button>
          <button
            className="btn-secondary px-8 py-4 rounded-full text-base font-semibold min-w-44"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Contact Me
          </button>
        </div>

        {/* Stats Strip */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-12">
          {[
            { value: '15+', label: 'Years Experience' },
            { value: '80+', label: 'Projects Shipped' },
            { value: '12+', label: 'Companies Served' },
            { value: '99%', label: 'Client Satisfaction' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div
                className="font-display font-semibold text-glow"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--color-accent)' }}
              >
                {value}
              </div>
              <div className="font-mono text-xs tracking-wide mt-1" style={{ color: 'var(--color-fg-subtle)' }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-xs tracking-widest" style={{ color: 'var(--color-fg-subtle)' }}>scroll</span>
        <div
          className="w-5 h-8 rounded-full border flex items-start justify-center pt-1.5"
          style={{ borderColor: 'var(--color-border2)' }}
        >
          <div
            className="w-1 h-2 rounded-full"
            style={{
              background: 'var(--color-accent)',
              animation: 'float2 1.5s ease-in-out infinite',
              boxShadow: '0 0 6px var(--color-accent)',
            }}
          />
        </div>
      </div>
    </section>
  );
}