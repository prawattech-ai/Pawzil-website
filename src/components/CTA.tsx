"use client";

import { motion } from "framer-motion";

export default function CTA() {
  const sentence = "TWO VERSIONS OF YOUR PET'S LIFE EXIST RIGHT NOW.".split(" ");

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-brand-background px-6 py-24 text-center">
      <div className="absolute -bottom-[40%] left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-brand-red/10 blur-[120px]" />
      
      <div className="relative z-10 max-w-5xl">
        <div className="mb-16 flex flex-wrap justify-center gap-x-4 gap-y-2 font-bebas text-[clamp(48px,8vw,100px)] leading-[0.9] text-white">
          {sentence.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col items-center justify-center gap-6 md:flex-row"
        >
          <button 
            onClick={() => {
              const el = document.getElementById("catalog");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full min-w-[300px] rounded bg-brand-red px-8 py-5 font-bebas text-2xl tracking-widest text-white transition-opacity hover:opacity-90 md:w-auto"
          >
            START THEIR COLLECTION
          </button>
          
          <button 
            className="w-full min-w-[300px] rounded border border-white/10 px-8 py-5 font-bebas text-2xl tracking-widest text-brand-text-muted transition-colors hover:border-white/30 hover:text-white md:w-auto"
          >
            DO NOTHING.
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-12 font-inter text-sm text-brand-text-muted"
        >
          Ships free worldwide • 30-day guarantee • Instant dispatch
        </motion.div>
      </div>
    </section>
  );
}
