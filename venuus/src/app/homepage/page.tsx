import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';

export const metadata: Metadata = {
  title: 'Venu — Senior Frontend & UI Engineer',
  description: 'Portfolio of Venu, a Senior Frontend & UI Developer with 15+ years building high-performance React, Angular, and TypeScript applications.',
  openGraph: {
    title: 'Venu — Senior Frontend Engineer',
    description: 'Crafting high-performance, accessible web experiences for 15+ years.',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
};

export default function Homepage() {
  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}