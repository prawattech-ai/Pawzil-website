"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ManifestBanner() {
  return (
    <section className="relative flex aspect-video min-h-[500px] w-full items-center justify-end overflow-hidden bg-brand-surface md:aspect-[21/9]">
      <div className="absolute inset-0 z-0">
        <img 
          src="/lifestyle-banner.jpg" 
          alt="Dog and cat on luxury bed"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/50 to-black/95" />
      </div>
      
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex w-full flex-col justify-center px-6 md:w-[38%] md:pr-24"
      >
        <span className="mb-4 font-inter text-sm font-semibold tracking-widest text-brand-text-muted uppercase">
          ELEVATE THEIR EVERYDAY
        </span>
        <h2 className="mb-8 font-bebas text-6xl text-white md:text-8xl">
          Get yours now.
        </h2>
        <Link 
          href="#catalog"
          className="group inline-flex items-center font-bebas text-2xl tracking-widest text-white transition-colors hover:text-brand-red"
        >
          <span className="border-b-2 border-white transition-colors group-hover:border-brand-red">Shop the Collection</span>
          <span className="ml-2 transition-transform group-hover:translate-x-2">→</span>
        </Link>
      </motion.div>
    </section>
  );
}
