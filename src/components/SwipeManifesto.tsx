"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function SwipeManifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const width = useTransform(scrollYProgress, [0.1, 0.4], ["0%", "100%"]);

  return (
    <section id="proof" ref={containerRef} className="flex min-h-[80vh] flex-col border-t border-white/5 md:flex-row">
      {/* Left: Manifesto Text */}
      <div className="flex flex-1 flex-col justify-center px-6 py-20 md:px-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <h2 className="font-bebas text-5xl leading-none text-brand-text-primary md:text-7xl">
            NOT JUST A PET.<br />
            <span className="text-brand-text-muted">A REFLECTION OF YOU.</span>
          </h2>
          <div className="mt-8 flex flex-col gap-6 font-inter text-lg text-brand-text-secondary">
            <p>They wait for you. They trust you implicitly. Their entire world is the environment you create for them.</p>
            <p>We built <span className="text-white">Manifest Pets</span> because the standard plastic toys and cheap synthetic beds are an insult to the loyalty they show us.</p>
          </div>
          
          <div className="mt-12">
            <div className="mb-2 font-bebas text-xl tracking-widest text-brand-text-primary">
              ALWAYS CLOSE. ALWAYS COMFORTED.
            </div>
            <div className="h-1 w-full bg-brand-text-muted/20">
              <motion.div style={{ width }} className="h-full bg-brand-red" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right: Drag Carousel */}
      <div className="flex flex-1 items-center justify-center overflow-hidden bg-brand-surface px-6 py-20">
        <div className="flex w-full flex-col gap-4">
          <div className="hidden w-full text-center font-bebas tracking-widest text-brand-text-muted md:block">&lt; DRAG TO EXPLORE &gt;</div>
          <motion.div ref={dragRef} className="w-full cursor-grab overflow-hidden active:cursor-grabbing">
            <motion.div 
              drag="x"
              dragConstraints={dragRef}
              className="flex gap-4"
            >
              {[1, 2, 3].map((i) => (
                <motion.div 
                  key={i} 
                  className="relative flex min-h-[400px] min-w-[300px] shrink-0 flex-col justify-end overflow-hidden rounded-xl border border-white/10 bg-brand-background p-6"
                >
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-brand-background/50">
                    <span className="font-bebas text-4xl text-brand-text-muted/20">LIFESTYLE {i}</span>
                  </div>
                  <div className="relative z-20">
                    <div className="font-bebas text-2xl text-white">THE COMFORT LEVEL</div>
                    <div className="mt-1 text-sm text-brand-text-secondary">Unmatched tactility.</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
