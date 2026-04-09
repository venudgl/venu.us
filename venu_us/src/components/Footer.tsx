export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-16 relative overflow-hidden bg-brand-dark">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-cyan/5 to-transparent pointer-events-none" />
      <div className="absolute left-1/2 bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center md:items-start md:flex-row justify-between gap-10">

        {/* Brand Section */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="text-2xl font-bold tracking-tighter">
            Venu<span className="text-brand-cyan">.</span>us
          </span>
          {/* <p className="text-foreground/50 text-sm mt-3 max-w-xs leading-relaxed">
            Crafting premium, award-winning digital experiences through modern scalable architectures.
          </p> */}
          <p className="text-foreground/40 text-xs mt-6">
            © {new Date().getFullYear()} Venu Dindigala. All rights reserved.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <span className="text-xs uppercase tracking-widest text-foreground/50 font-semibold">Connect & Follow</span>
          <div className="flex items-center gap-4">

            {/* GitHub */}
            <a href="https://github.com/venudindigala" target="_blank" aria-label="GitHub" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-foreground/70 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_4px_15px_rgba(255,255,255,0.1)]">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.18-.35 6.5-1.56 6.5-7.1a5.8 5.8 0 0 0-1.5-3.8 5.4 5.4 0 0 0-.15-3.7s-1.2-.38-3.9 1.48a13.3 13.3 0 0 0-7 0c-2.7-1.86-3.9-1.48-3.9-1.48a5.4 5.4 0 0 0-.15 3.7 5.8 5.8 0 0 0-1.5 3.8c0 5.54 3.32 6.75 6.5 7.1a4.8 4.8 0 0 0-1 3.02v4"></path><path d="M9 20c-5 1.5-5-2.5-7-3"></path></svg>
            </a>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/venu-dindigala/" target="_blank" aria-label="LinkedIn" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-foreground/70 hover:text-brand-cyan hover:bg-brand-cyan/10 hover:border-brand-cyan/30 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_4px_15px_rgba(0,255,255,0.2)]">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>

            {/* Twitter */}
            <a href="#" aria-label="Twitter" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-foreground/70 hover:text-brand-purple hover:bg-brand-purple/10 hover:border-brand-purple/30 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_4px_15px_rgba(176,38,255,0.2)]">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>

          </div>
        </div>
      </div>
    </footer>
  );
}
