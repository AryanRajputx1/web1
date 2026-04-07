"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-32 bg-surface-container-low border-y border-white/5">
      <div className="container mx-auto px-8 lg:px-24">
        <motion.div 
          className="flex flex-col lg:flex-row gap-20 items-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
        >
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 border-t border-l border-primary/30"></div>
            <img
              alt="Retro-futuristic animated style digital art of a high-tech obsidian server tower with glowing neon circuits"
              className="w-full aspect-square object-cover rounded-lg filter grayscale contrast-125"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCE-sqenwvyPWD1TJVGNepZxy7dgK4ORZxI9JmuaV4ohjDtGR2JLrC2biCrCnzFAhfDEiB7h09evPti76zkIVtRrMv_-RrDWoozdxh8fHZtnz_GQX9oUeTV7Eph7-cmxVlSCSXB9ShPMkMnNq8qEz6lOb6BBJ7TNH0rAZkQlg5yRCLH9uGUwDjpa2VUBoykCTJnE_z9bvoL_jmAtJSqrhfj4W91sYhmM4LWc-WmZK_4DPaDYB0vr1BVcFy4I5L5Nndb4TxCp2gff7I"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary p-8 rounded-xl shadow-2xl">
              <span
                className="material-symbols-outlined text-on-primary-container text-4xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                shield_person
              </span>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <h6 className="text-tertiary font-headline text-xs tracking-[0.5em] uppercase mb-6">
              THE ANALYST
            </h6>
            <h2 className="text-5xl font-headline font-black mb-8 leading-tight">
              ARYAN RAJPUT. <br />
              BRIDGING IT SUPPORT &amp; SECURITY.
            </h2>
            <p className="text-on-surface-variant font-body text-lg leading-relaxed mb-8">
              I have a background in IT Support and customer service, with hands-on experience in
              troubleshooting systems, supporting users, and managing technical issues. I am
              Security+ certified and currently focused on building practical skills in Cybersecurity
              and DevSecOps.
            </p>
            <div className="grid grid-cols-2 gap-8 py-8 border-t border-outline-variant/20">
              <div>
                <h5 className="text-primary font-headline text-sm font-bold mb-2">EXPERIENCE</h5>
                <p className="text-outline text-xs leading-loose tracking-wide font-body">
                  IT Support / Customer Service Experience at Leon's.
                </p>
              </div>
              <div>
                <h5 className="text-primary font-headline text-sm font-bold mb-2">LOCATION</h5>
                <p className="text-outline text-xs leading-loose tracking-wide font-body">
                  Based in Canada // Remote Ready.
                </p>
              </div>
            </div>
            <div className="mt-8">
              <h5 id="skills-overview" className="text-primary font-headline text-sm font-bold mb-4">
                KEY SKILLS OVERVIEW
              </h5>
              <div className="flex flex-wrap gap-2">
                <span className="bg-surface-container-high px-4 py-2 rounded-lg text-xs font-bold text-outline">
                  Cybersecurity
                </span>
                <span className="bg-surface-container-high px-4 py-2 rounded-lg text-xs font-bold text-outline">
                  Networking
                </span>
                <span className="bg-surface-container-high px-4 py-2 rounded-lg text-xs font-bold text-outline">
                  DevSecOps
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
