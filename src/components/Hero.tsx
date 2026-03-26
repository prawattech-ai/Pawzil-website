"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

export default function Hero() {
  const [currentScene, setCurrentScene] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);

  const scenes = [
    { title: "OWN THEIR COMFORT FIRST." },
    { title: "THEY DESERVE THE BEST." },
    { title: "LUXURY FOR LIFE." }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentScene((prev) => (prev + 1) % scenes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [scenes.length]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-brand-background">
      <motion.div style={{ y }} className="absolute inset-0 z-0 h-[120%] w-full">
        <video 
          src="/hero-video.mp4"
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
        
        <div className="absolute inset-0 bg-gradient-to-r from-brand-background via-brand-background/80 to-transparent" />
      </motion.div>

      <div className="relative z-10 flex h-full items-center px-6 md:px-24">
        <div className="max-w-3xl pt-20">
          <motion.h1 
            key={currentScene}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-bebas text-[clamp(64px,10vw,120px)] leading-[0.9] text-white"
          >
            {scenes[currentScene].title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-6 max-w-xl font-inter text-base text-brand-text-secondary md:text-lg"
          >
            It starts in their bed. We craft premium pet accessories for the devoted parent who refuses to compromise on quality and comfort.
          </motion.p>
          
          <motion.button 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            onClick={() => {
              const el = document.getElementById("catalog");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-10 rounded bg-brand-red px-8 py-4 font-bebas text-2xl tracking-widest text-white transition-transform hover:scale-105 active:scale-95"
          >
            GET IT NOW &mdash; $49.99
          </motion.button>
        </div>
      </div>

      <div className="absolute bottom-10 left-6 right-6 z-10 flex items-end justify-between md:left-24 md:right-24">
        <div className="hidden gap-4 md:flex">
          <button 
            onClick={() => setCurrentScene((prev) => (prev === 0 ? scenes.length - 1 : prev - 1))}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
          >
            ←
          </button>
          <button 
            onClick={() => setCurrentScene((prev) => (prev + 1) % scenes.length)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
          >
            →
          </button>
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="font-bebas text-sm tracking-widest text-brand-text-muted">SCROLL</span>
          <div className="h-16 w-px overflow-hidden bg-brand-text-muted/30">
            <motion.div 
              className="h-1/2 w-full bg-brand-red"
              animate={{ y: [0, 64, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
