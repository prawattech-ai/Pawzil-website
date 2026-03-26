"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "Why are your products $49.99?", a: "Because we use human-grade orthopedic foam, organic catnip, and full-grain leather. Cheap products cost you more in the long run because you have to constantly replace them." },
  { q: "Do you ship worldwide?", a: "Yes. We offer free worldwide shipping on all orders." },
  { q: "How long does shipping take?", a: "We dispatch within 1-2 days. Global delivery takes between 6-12 days depending on your location." },
  { q: "What is your return policy?", a: "We offer a 30-day guarantee on damaged or defective items. Because of our strict hygiene standards, we do not accept change-of-mind returns once an item has been dispatched." },
  { q: "Are your materials pet-safe?", a: "100%. We rigorously test every material. No toxic dyes, no loose synthetic fibers, and no harmful chemicals." },
  { q: "How do I wash the luxury bed?", a: "The outer cover easily unzips and is machine washable on a cold, gentle cycle. Air dry to maintain the fabric's integrity." }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="bg-brand-background px-6 py-24 md:px-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-16 text-center font-bebas text-5xl text-brand-text-primary md:text-7xl">COMMON QUESTIONS</h2>
        
        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-white/10 bg-brand-surface">
              <button 
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-white/5"
              >
                <span className="font-bebas text-2xl tracking-wide text-white">{faq.q}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-brand-text-muted"
                >
                  <Plus size={24} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 font-inter text-brand-text-secondary">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
