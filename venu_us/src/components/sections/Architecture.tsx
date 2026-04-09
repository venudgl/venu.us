"use client";

import { motion } from "framer-motion";

export default function Architecture() {
  return (
    <section className="py-32 relative overflow-hidden" id="architecture">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">MFA <span className="text-brand-purple">Architecture</span></h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">Visualizing a scalable Micro Frontend Architecture lifecycle via Webpack Module Federation.</p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto glass-panel p-4 md:p-12 rounded-[2.5rem] overflow-x-auto">
          <svg viewBox="0 0 1000 650" className="w-full h-auto min-w-[800px] drop-shadow-[0_0_15px_rgba(176,38,255,0.15)]">
            
            {/* Step 1: Host App */}
            <motion.g initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
              <rect x="300" y="40" width="400" height="120" rx="15" fill="rgba(255,255,255,0.02)" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" />
              <rect x="320" y="60" width="360" height="80" rx="10" fill="rgba(0,255,255,0.1)" stroke="#0ff" strokeWidth="2" />
              <text x="500" y="95" fill="#fff" fontSize="22" fontWeight="bold" textAnchor="middle">1. Host Application (Shell)</text>
              <text x="500" y="120" fill="#0ff" fontSize="14" textAnchor="middle">Next.js App Router / Core Routing</text>
            </motion.g>

            {/* Step 2: Dynamic Import Bridge (remoteEntry.js) */}
            <motion.path
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 1 }} viewport={{ once: true }}
              d="M 400 160 L 400 240" fill="none" stroke="#fff" strokeWidth="2"
            />
            <motion.path
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 1 }} viewport={{ once: true }}
              d="M 600 160 L 600 240" fill="none" stroke="#fff" strokeWidth="2"
            />

            <motion.g initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ delay: 1, type: "spring" }} viewport={{ once: true }}>
              <rect x="330" y="240" width="140" height="40" rx="5" fill="#1a1a1a" stroke="#fff" strokeWidth="1" />
              <text x="400" y="265" fill="#fff" fontSize="12" textAnchor="middle">2. load remoteEntry.js</text>
            </motion.g>

            <motion.g initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ delay: 1.2, type: "spring" }} viewport={{ once: true }}>
              <rect x="530" y="240" width="140" height="40" rx="5" fill="#1a1a1a" stroke="#fff" strokeWidth="1" />
              <text x="600" y="265" fill="#fff" fontSize="12" textAnchor="middle">2. load remoteEntry.js</text>
            </motion.g>

            {/* Path down to Remotes */}
            <motion.path
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 1.4, duration: 0.5 }} viewport={{ once: true }}
              d="M 400 280 L 400 320" fill="none" stroke="#b026ff" strokeWidth="2"
            />
            <motion.path
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 1.6, duration: 0.5 }} viewport={{ once: true }}
              d="M 600 280 L 600 320" fill="none" stroke="#0ff" strokeWidth="2" strokeDasharray="5,5"
            />

            {/* Step 3: Remote Apps */}
            <motion.g initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 1.6, duration: 0.8 }} viewport={{ once: true }}>
              <rect x="250" y="320" width="240" height="140" rx="15" fill="rgba(176,38,255,0.05)" stroke="#b026ff" strokeWidth="2" />
              <text x="370" y="360" fill="#fff" fontSize="20" fontWeight="bold" textAnchor="middle">3. Auth Remote</text>
              <rect x="280" y="380" width="180" height="30" rx="5" fill="rgba(176,38,255,0.2)" />
              <text x="370" y="400" fill="#fff" fontSize="14" textAnchor="middle">Exposes: &lt;Login /&gt;</text>
              <text x="370" y="430" fill="rgba(255,255,255,0.6)" fontSize="12" textAnchor="middle">Webpack Build</text>
            </motion.g>

            <motion.g initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 1.8, duration: 0.8 }} viewport={{ once: true }}>
              <rect x="510" y="320" width="240" height="140" rx="15" fill="rgba(0,255,255,0.05)" stroke="#0ff" strokeWidth="2" />
              <text x="630" y="360" fill="#fff" fontSize="20" fontWeight="bold" textAnchor="middle">3. Dashboard Remote</text>
              <rect x="540" y="380" width="180" height="30" rx="5" fill="rgba(0,255,255,0.2)" />
              <text x="630" y="400" fill="#fff" fontSize="14" textAnchor="middle">Exposes: &lt;Widget /&gt;</text>
              <text x="630" y="430" fill="rgba(255,255,255,0.6)" fontSize="12" textAnchor="middle">Webpack/Vite Build</text>
            </motion.g>

            {/* Connection down to Shared Scope */}
            <motion.path
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 2, duration: 1 }} viewport={{ once: true }}
              d="M 500 160 L 500 500" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="10,10"
            />
            <motion.path
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: 2.2, duration: 0.5 }} viewport={{ once: true }}
              d="M 370 460 L 370 520 M 630 460 L 630 520" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2"
            />
            
            {/* Step 4: Shared Scope */}
            <motion.g initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, duration: 0.8 }} viewport={{ once: true }}>
              <rect x="250" y="520" width="500" height="90" rx="15" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
              <text x="500" y="555" fill="#fff" fontSize="20" fontWeight="bold" textAnchor="middle">4. Shared Dependency Singleton Scope</text>
              <text x="500" y="585" fill="rgba(255,255,255,0.7)" fontSize="14" textAnchor="middle">React | ReactDOM | Zustand | Framer Motion (Loaded Once)</text>
            </motion.g>

            {/* Pulsing Data/Bundle Load Indicators */}
            <motion.circle
              animate={{ cy: [280, 240, 160], opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              cx="400" r="4" fill="#b026ff"
            />
            <motion.circle
              animate={{ cy: [280, 240, 160], opacity: [0, 1, 0] }}
              transition={{ duration: 2, delay: 1, repeat: Infinity, ease: "linear" }}
              cx="600" r="4" fill="#0ff"
            />
            <motion.circle
              animate={{ cy: [520, 500, 160], opacity: [0, 1, 0] }}
              transition={{ duration: 3, delay: 0.5, repeat: Infinity, ease: "linear" }}
              cx="500" r="5" fill="#fff"
            />

          </svg>
        </div>
      </div>
    </section>
  );
}
