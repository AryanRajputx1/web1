"use client";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const item = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, type: "spring" as const, stiffness: 80 } }
};

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="mb-20 flex justify-between items-end"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <h2 className="text-5xl font-headline font-bold mb-4">DEPLOYED LABS</h2>
            <p className="text-on-surface-variant max-w-md font-body leading-relaxed">
              Practical implementations of security testing, container orchestration, and DevSecOps pipelines.
            </p>
          </div>
          <div className="text-right">
            <span className="text-tertiary font-headline text-5xl font-black">004</span>
            <div className="text-[10px] tracking-widest text-outline uppercase mt-1">Active Projects</div>
          </div>
        </motion.div>
        <motion.div 
          className="grid grid-cols-12 md:grid-rows-2 gap-8 md:h-[1000px]"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Project 1 */}
          <motion.div variants={item} className="col-span-12 md:col-span-8 md:row-span-2 group relative overflow-hidden rounded-xl bg-surface-container-low cursor-pointer min-h-[400px] pixel-flash-hover">
            <img
              alt="Cybersecurity lab environment with code terminals and network diagrams"
              className="w-full h-full object-cover opacity-60 absolute inset-0"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBK6dqolzx8IyFiQ4VNaUR0Ymwtb77NeHMuQgIUzx9LdchjvQqCHUK_E9oeqU7WP6pSsfQMGooTPI4vcvhoBInnF4uRKjFGVRXQcGo_jLhoyYC2SEMGu_xfRuaLpFWhHVIkFEaoZ38sz-CHBGCz_QLzfjuxXSvvcG2_9bOtGG83pN9OYM04NJWY6ijoyPOKnj8fzOmcGAOmN_5iF25LIbtcKrQ75bHCUHFPeqd6aQY4nPUAOrdEa6eJbvCFPE9WzRdgM74ip-mga54"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-12 flex flex-col justify-end">
              <span className="text-tertiary font-headline text-xs tracking-widest mb-4 glitch-hover">
                DEVSECOPS_01 / CORE PIPELINE
              </span>
              <h3 className="text-4xl font-headline font-black mb-6">DEVSECOPS FUNDAMENTALS</h3>
              <div className="flex flex-wrap gap-4">
                <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest border border-white/5 uppercase">
                  DOCKER
                </span>
                <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest border border-white/5 uppercase">
                  KUBERNETES
                </span>
                <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest border border-white/5 uppercase">
                  LINUX
                </span>
              </div>
            </div>
          </motion.div>
          {/* Project 2 */}
          <motion.div variants={item} className="col-span-12 md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-xl bg-surface-container-low cursor-pointer min-h-[300px] pixel-flash-hover">
            <img
              alt="Web application security testing interface with vulnerability scanners"
              className="w-full h-full object-cover opacity-50 absolute inset-0"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHS35Qwg1pPPV3s0PRufqlTart8_SzqpEFcDR1uivf73tCl-5TH-T4GTnAYaNhnqDc0YQi7Q0D3MTyvotGDVje0ZifheE1vDYDBgYij4CMj5IdW-luQYEoGQAebqOlV7MQ6KIgUk6rFCxG_T3Xu3vg8N4Jb0y3k7UewOBXM0YBpD656atVCfAVEeNoKUZU8_QAfdzaRpTxKbBj5ZT-WSuxK11I6dIt3-uGChhPN-aILNQQeM8VarZ0mF89FrhaKC2ALUMdTN3_yjM"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-8 flex flex-col justify-end">
              <h4 className="text-xl font-headline font-bold glitch-hover">WEB APP SECURITY TESTING</h4>
              <span className="text-outline text-[10px] tracking-widest mt-2 uppercase">
                BURP SUITE // HTTP // OWASP
              </span>
            </div>
          </motion.div>
          {/* Project 3 */}
          <motion.div variants={item} className="col-span-12 md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-xl bg-surface-container-low cursor-pointer min-h-[300px] pixel-flash-hover">
            <img
              alt="Docker container icons in a dark digital void"
              className="w-full h-full object-cover opacity-50 absolute inset-0"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCC27ASTEiOb5p8TjFGpJcnw2K87lXCgc_yeoJ8ysPiakr-7ssfiUasv6f9Z4ss4FgModr58309Hk-E1PugqBlyIZeK-KfrgOd2NT7ISj6Edmr33QwrlmbwRuYQAzshZf4UEeRTfuOxTNgQ-eGpLEKoJJerCxG2umuzOpY3WX4oKzS7FuY5HaWUNKvav-ZoY0t3SePGGa14TEvQ1Phm9kR-gH5vC485LNwyfL07wcpyeGvcnKc4gwGeDODCzpFf2kA_eaPfzQk6uwg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-8 flex flex-col justify-end">
              <h4 className="text-xl font-headline font-bold">GUESTBOOK APP (DOCKER)</h4>
              <span className="text-outline text-[10px] tracking-widest mt-2 uppercase">
                VOLUMES // LINUX ADMINISTRATION
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
