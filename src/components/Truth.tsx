"use client";

import { motion } from "framer-motion";

export default function Truth() {
  return (
    <section className="border-t border-white/5 bg-brand-background px-6 py-24 md:px-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-16 lg:flex-row lg:items-center">
        {/* Left Col */}
        <div className="flex-1">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-bebas text-6xl leading-[0.85] md:text-[100px]"
          >
            <span className="text-brand-text-primary">MOST PET PARENTS</span><br />
            <span className="text-brand-text-muted">DREAM.</span><br />
            <span className="text-brand-text-muted">BUY CHEAP.</span><br />
            <span className="text-brand-red">REGRET.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 max-w-md font-inter text-lg text-brand-text-secondary"
          >
            There is a massive gap between how much we love them and the quality of the things we buy for them. It’s time to bridge that gap. Stop buying items they destroy in a week. Start investing in their permanent comfort.
          </motion.p>
        </div>

        {/* Right Col */}
        <div className="flex-1">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-brand-surface p-8 md:p-12"
          >
            <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-brand-red/5 blur-[100px]" />
            
            <h3 className="mb-10 font-bebas text-5xl text-white">WHICH ONE ARE YOU?</h3>
            
            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-6 border-l-2 border-brand-text-muted/30 pl-6">
                <div>
                  <div className="mb-2 inline-block rounded bg-red-950 px-3 py-1 font-bebas text-sm tracking-widest text-brand-red">THE BASIC OWNER</div>
                  <p className="font-inter text-brand-text-secondary">Buys what&apos;s on sale. Replaces beds every 3 months. Treats pets like an accessory.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 border-l-2 border-brand-gold pl-6">
                <div>
                  <div className="mb-2 inline-block rounded bg-yellow-900/40 px-3 py-1 font-bebas text-sm tracking-widest text-brand-gold">THE DEVOTED PARENT</div>
                  <p className="font-inter text-white">Invests in their long-term health and comfort. Understands that premium materials matter.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
