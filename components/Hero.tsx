"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-[921px] w-full flex items-center overflow-hidden bg-surface-container-lowest">
      <div className="absolute inset-0 z-0">
        <img
          alt="Abstract visualization of digital security, servers, and network connections in a dark neon environment"
          className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700 scale-105"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAmvJ3q_rnhJs4XgLNBaNPWYbGzxx-sRnJWJiMw9ijVDV4vnaJXuKhpH-03GP2R6LnxvNU3r4i1s0l8XHwf3lthxtFTQfLwljcSEBqImKZfJtr83gBvrYPH6VJIkGAXT2mIVrDm05nPJawEEYJ-2NoCeBBCj3AhjRfVwk2LdzB1WsBMPkmD3eCHBth5wCgPZaBCnME3WnHYrfMvhMbwSM1NMExTcSDs-T_1HJV9d6hMj3VY4iBn4ih56C03WhSsD6xB7bUTRQAhy4"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent"></div>
      </div>
      <motion.div 
        className="container mx-auto px-12 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        <div className="max-w-4xl ml-[5%]">
          <span className="text-tertiary font-headline uppercase tracking-[0.4em] text-xs mb-6 block font-medium typewriter inline-block whitespace-nowrap">
            Cybersecurity Analyst | DevSecOps Enthusiast
          </span>
          <h1 className="text-[clamp(3rem,8vw,6rem)] font-headline font-black leading-[0.9] tracking-tighter mb-8 text-on-surface">
            SECURING <br /> <span className="text-[#FF0077] neon-glow neon-flicker">THE INFRA.</span>
          </h1>
          <div className="flex gap-4 items-center">
            <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary-container px-10 py-5 rounded-xl font-headline font-bold text-sm tracking-widest flex items-center gap-3 arcade-btn">
              VIEW PROJECTS
              <span className="material-symbols-outlined glitch-hover">terminal</span>
            </button>
            <button className="border border-outline-variant/20 hover:bg-surface-container-high px-10 py-5 rounded-xl font-headline font-bold text-sm tracking-widest transition-none arcade-btn">
              DOWNLOAD CV
            </button>
          </div>
        </div>
      </motion.div>
      <motion.div 
        className="absolute bottom-10 left-12 flex items-center gap-4 text-outline font-headline text-[10px] tracking-[0.3em] uppercase"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <span className="w-12 h-px bg-outline-variant"></span>
        DECODING REALITY
      </motion.div>
    </section>
  );
}
