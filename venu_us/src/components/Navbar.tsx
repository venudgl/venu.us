"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const lenis = useLenis();

  const handleLogoClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.5 });
    }
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 150) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              scrolled
                ? "bg-white/[0.04] backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/[0.06] shadow-xl"
                : "px-2"
            }`}
          >
            <button
              onClick={handleLogoClick}
              className="text-xl font-bold tracking-tighter z-50 hover:text-brand-cyan transition-colors"
            >
              Venu<span className="text-brand-cyan">.</span>us
            </button>

            {/* Desktop Nav */}
            <ul className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm font-medium text-foreground/80 hover:text-brand-cyan transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-sm font-medium backdrop-blur-md transition-all hover:border-brand-cyan/50"
                >
                  Resume
                </a>
              </li>
            </ul>

            {/* Mobile Toggle */}
            <button
              className="md:hidden z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial="closed"
        animate={mobileMenuOpen ? "open" : "closed"}
        variants={{
          open: { opacity: 1, x: 0 },
          closed: { opacity: 0, x: "100%" },
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="fixed inset-0 z-40 bg-brand-dark/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center gap-8"
      >
        {NAV_LINKS.map((link, i) => (
          <motion.div
            key={link.name}
            variants={{
              open: { opacity: 1, y: 0, transition: { delay: i * 0.1 } },
              closed: { opacity: 0, y: 20 },
            }}
          >
            <a
              href={link.href}
              className="text-3xl font-medium"
              onClick={(e) => {
                setMobileMenuOpen(false);
                handleNavClick(e, link.href);
              }}
            >
              {link.name}
            </a>
          </motion.div>
        ))}
        <motion.a
          variants={{
            open: { opacity: 1, y: 0, transition: { delay: 0.5 } },
            closed: { opacity: 0, y: 20 },
          }}
          href="/resume.pdf"
          target="_blank"
          className="mt-4 px-8 py-4 rounded-full bg-brand-cyan/20 border border-brand-cyan/50 text-brand-cyan font-medium"
        >
          Download Resume
        </motion.a>
      </motion.div>
    </>
  );
}
