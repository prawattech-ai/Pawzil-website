"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "John D.", city: "New York, NY", text: "The bed is incredible. Buster used to wake up stiff, now he sleeps like a puppy." },
  { name: "Sarah M.", city: "Austin, TX", text: "Bought the mouse toy as a joke, but my cat is obsessed. Quality is unlike any other brand." },
  { name: "Michael R.", city: "Chicago, IL", text: "The heritage leather collar gets compliments everywhere we go. Looks stunning." },
  { name: "Emma W.", city: "London, UK", text: "Finally a brand that understands pets aren't just animals, they're family. 10/10." },
  { name: "David L.", city: "Denver, CO", text: "You get what you pay for. The stitching on these products is bomb-proof." },
  { name: "Jessica K.", city: "Seattle, WA", text: "Customer service is top notch, and the bed is softer than my own mattress." }
];

export default function TestimonialCarousel() {
  return (
    <section className="bg-white px-6 py-24 md:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-center justify-center text-center">
          <h2 className="mb-4 font-bebas text-5xl text-black md:text-7xl">REAL HOMES. REAL HAPPY PETS.</h2>
          <div className="flex items-center gap-3 rounded-full bg-black/5 px-6 py-2 font-inter text-sm font-semibold text-black">
            <div className="flex gap-1 text-brand-red">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <span>4.9 · 200+ verified reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col rounded-xl border border-black/10 bg-white p-8 shadow-sm"
            >
              <div className="relative mb-6 flex h-48 w-full items-center justify-center overflow-hidden rounded-lg bg-black/5">
                <span className="font-bebas text-xl tracking-widest text-black/20">LIFESTYLE SHOT</span>
              </div>
              
              <div className="mb-4 flex gap-1 text-brand-red">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={16} fill="currentColor" />
                ))}
              </div>
              
              <p className="mb-6 flex-1 font-inter text-black/80">&quot;{review.text}&quot;</p>
              
              <div className="font-inter text-sm">
                <div className="font-bold text-black">{review.name}</div>
                <div className="text-black/50">{review.city}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
