"use client";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, type: "spring" as const } }
};

export default function TechStack() {
  return (
    <section id="skills" className="py-32 px-8 bg-surface-container-lowest overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h6 className="text-primary font-headline text-xs tracking-[0.6em] uppercase mb-4 glitch-hover">
            Core Competencies
          </h6>
          <h2 className="text-6xl font-headline font-black mb-4">THE TECH STACK</h2>
          <div className="w-24 h-1 bg-[#FF0077] mx-auto"></div>
        </motion.div>
        <motion.div 
          className="grid lg:grid-cols-3 gap-10"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Cybersecurity Category */}
          <motion.div variants={item} className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <span className="material-symbols-outlined text-primary text-3xl">shield</span>
              <h3 className="text-xl font-headline font-bold tracking-widest uppercase glitch-hover">
                Cybersecurity
              </h3>
            </div>
            <div className="grid gap-4">
              <div className="tech-card pixel-flash-hover bg-surface-container-low p-6 rounded-2xl border border-white/5 relative group overflow-hidden">
                <div className="absolute -right-4 -top-4 text-primary opacity-10 text-8xl">
                  <span className="material-symbols-outlined" style={{ fontSize: "80px" }}>
                    bug_report
                  </span>
                </div>
                <h4 className="text-on-surface font-headline font-bold mb-1 relative z-10">Burp Suite</h4>
                <p className="text-outline text-[10px] uppercase tracking-widest relative z-10">
                  Penetration Testing
                </p>
              </div>
              <div className="tech-card pixel-flash-hover bg-surface-container-low p-6 rounded-2xl border border-white/5 relative group overflow-hidden">
                <div className="absolute -right-4 -top-4 text-primary opacity-10 text-8xl">
                  <span className="material-symbols-outlined" style={{ fontSize: "80px" }}>
                    list_alt
                  </span>
                </div>
                <h4 className="text-on-surface font-headline font-bold mb-1 relative z-10">OWASP Top 10</h4>
                <p className="text-outline text-[10px] uppercase tracking-widest relative z-10">
                  Web Vulnerabilities
                </p>
              </div>
              <div className="tech-card pixel-flash-hover bg-surface-container-low p-6 rounded-2xl border border-white/5 relative group overflow-hidden">
                <div className="absolute -right-4 -top-4 text-primary opacity-10 text-8xl">
                  <span className="material-symbols-outlined" style={{ fontSize: "80px" }}>
                    security
                  </span>
                </div>
                <h4 className="text-on-surface font-headline font-bold mb-1 relative z-10">Network Security</h4>
                <p className="text-outline text-[10px] uppercase tracking-widest relative z-10">
                  Hardening &amp; Defense
                </p>
              </div>
            </div>
          </motion.div>
          {/* Infrastructure & Cloud Category */}
          <motion.div variants={item} className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <span className="material-symbols-outlined text-tertiary text-3xl">cloud</span>
              <h3 className="text-xl font-headline font-bold tracking-widest uppercase glitch-hover">
                Infrastructure
              </h3>
            </div>
            <div className="grid gap-4">
              <div className="tech-card pixel-flash-hover bg-surface-container-low p-6 rounded-2xl border border-white/5 relative group overflow-hidden">
                <div className="absolute -right-4 -top-4 text-tertiary opacity-10 text-8xl">
                  <span className="material-symbols-outlined" style={{ fontSize: "80px" }}>
                    token
                  </span>
                </div>
                <div className="flex justify-between items-start relative z-10">
                  <div>
                    <h4 className="text-on-surface font-headline font-bold mb-1 relative z-10">Docker &amp; K8S</h4>
                    <p className="text-outline text-[10px] uppercase tracking-widest relative z-10">
                      Containerization
                    </p>
                  </div>
                </div>
              </div>
              <div className="tech-card pixel-flash-hover bg-surface-container-low p-6 rounded-2xl border border-white/5 relative group overflow-hidden">
                <div className="absolute -right-4 -top-4 text-tertiary opacity-10 text-8xl">
                  <span className="material-symbols-outlined" style={{ fontSize: "80px" }}>
                    terminal
                  </span>
                </div>
                <h4 className="text-on-surface font-headline font-bold mb-1 relative z-10">Linux Admin</h4>
                <p className="text-outline text-[10px] uppercase tracking-widest relative z-10">
                  System Architecture
                </p>
              </div>
              <div className="tech-card pixel-flash-hover bg-surface-container-low p-6 rounded-2xl border border-white/5 relative group overflow-hidden">
                <div className="absolute -right-4 -top-4 text-tertiary opacity-10 text-8xl">
                  <span className="material-symbols-outlined" style={{ fontSize: "80px" }}>
                    hub
                  </span>
                </div>
                <h4 className="text-on-surface font-headline font-bold mb-1 relative z-10">Active Directory</h4>
                <p className="text-outline text-[10px] uppercase tracking-widest relative z-10">
                  Identity Management
                </p>
              </div>
              <div className="tech-card pixel-flash-hover bg-surface-container-low p-6 rounded-2xl border border-white/5 relative group overflow-hidden">
                <div className="absolute -right-4 -top-4 text-tertiary opacity-10 text-8xl">
                  <span className="material-symbols-outlined" style={{ fontSize: "80px" }}>
                    verified_user
                  </span>
                </div>
                <h4 className="text-on-surface font-headline font-bold mb-1 relative z-10">Secure Deployment</h4>
                <p className="text-outline text-[10px] uppercase tracking-widest relative z-10">
                  CI/CD Pipelines
                </p>
              </div>
            </div>
          </motion.div>
          {/* Networking Category */}
          <motion.div variants={item} className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <span className="material-symbols-outlined text-secondary text-3xl">lan</span>
              <h3 className="text-xl font-headline font-bold tracking-widest uppercase glitch-hover">
                Networking
              </h3>
            </div>
            <div className="grid gap-4">
              <div className="tech-card pixel-flash-hover bg-surface-container-low p-6 rounded-2xl border border-white/5 relative group overflow-hidden">
                <div className="absolute -right-4 -top-4 text-secondary opacity-10 text-8xl">
                  <span className="material-symbols-outlined" style={{ fontSize: "80px" }}>
                    settings_ethernet
                  </span>
                </div>
                <h4 className="text-on-surface font-headline font-bold mb-1 relative z-10">TCP/IP Stack</h4>
                <p className="text-outline text-[10px] uppercase tracking-widest relative z-10">
                  Protocol Analysis
                </p>
              </div>
              <div className="tech-card pixel-flash-hover bg-surface-container-low p-6 rounded-2xl border border-white/5 relative group overflow-hidden">
                <div className="absolute -right-4 -top-4 text-secondary opacity-10 text-8xl">
                  <span className="material-symbols-outlined" style={{ fontSize: "80px" }}>
                    router
                  </span>
                </div>
                <h4 className="text-on-surface font-headline font-bold mb-1 relative z-10">CCNA Fundamentals</h4>
                <p className="text-outline text-[10px] uppercase tracking-widest relative z-10">
                  Routing &amp; Switching
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
