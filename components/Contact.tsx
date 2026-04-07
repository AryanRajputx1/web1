"use client";

import { FormEvent } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const handleTransmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name")?.toString() || "Unknown Sender";
    const email = formData.get("email")?.toString() || "No Return Route";
    const payload = formData.get("message")?.toString() || "";

    const subject = encodeURIComponent(`Secure Channel Message from ${name}`);
    const body = encodeURIComponent(
      `[ENCRYPTED PAYLOAD RECEIVED]\n\n${payload}\n\n---\nSender ID: ${name}\nReturn Route: ${email}`
    );

    // Open directly in Gmail web compose window
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=RAJPUTARYAN2780@GMAIL.COM&su=${subject}&body=${body}`,
      "_blank"
    );
  };

  return (
    <section id="contact" className="py-32 px-8 bg-surface">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          className="grid md:grid-cols-2 gap-16"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
        >
          <div>
            <h2 className="text-6xl font-headline font-black mb-8">
              SECURE <br /> CHANNEL.
            </h2>
            <p className="text-on-surface-variant text-lg mb-12">
              Interested in collaboration or have a technical role available? Connect with me
              through the encrypted portal.
            </p>
            <div className="space-y-6">
              <a
                className="flex items-center gap-6 group cursor-pointer w-fit"
                href="mailto:RAJPUTARYAN2780@GMAIL.COM"
              >
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center border border-white/5 group-hover:border-primary/50 transition-all">
                  <span className="material-symbols-outlined text-primary">mail</span>
                </div>
                <div>
                  <div className="text-[10px] text-outline tracking-widest uppercase">
                    Direct Email
                  </div>
                  <div className="text-on-surface font-headline font-bold glitch-hover">
                    RAJPUTARYAN2780@GMAIL.COM
                  </div>
                </div>
              </a>
              <a
                className="flex items-center gap-6 group cursor-pointer w-fit"
                href="https://www.linkedin.com/in/aryan-rajput-30496023b/"
                target="_blank"
                rel="noreferrer"
              >
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center border border-white/5 group-hover:border-primary/50 transition-all">
                  <span className="material-symbols-outlined text-primary">link</span>
                </div>
                <div>
                  <div className="text-[10px] text-outline tracking-widest uppercase">
                    LinkedIn Profile
                  </div>
                  <div className="text-on-surface font-headline font-bold uppercase glitch-hover">
                    ARYAN-RAJPUT-30496023B
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-10 rounded-2xl border border-white/5">
            <form onSubmit={handleTransmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-headline tracking-widest text-outline uppercase px-2">
                  Sender ID
                </label>
                <input
                  name="name"
                  required
                  className="w-full bg-surface-container-low border-none rounded-xl py-4 px-6 text-on-surface focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-outline/50"
                  placeholder="Your Name"
                  type="text"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-headline tracking-widest text-outline uppercase px-2">
                  Email Address
                </label>
                <input
                  name="email"
                  required
                  className="w-full bg-surface-container-low border-none rounded-xl py-4 px-6 text-on-surface focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-outline/50"
                  placeholder="email@provider.com"
                  type="email"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-headline tracking-widest text-outline uppercase px-2">
                  Message Payload
                </label>
                <textarea
                  name="message"
                  required
                  className="w-full bg-surface-container-low border-none rounded-xl py-4 px-6 text-on-surface focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-outline/50 resize-none"
                  placeholder="Transmission details..."
                  rows={4}
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-on-primary-container font-headline font-bold py-4 rounded-xl tracking-[0.2em] arcade-btn shadow-lg disabled:opacity-50"
              >
                TRANSMIT PACKET
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
