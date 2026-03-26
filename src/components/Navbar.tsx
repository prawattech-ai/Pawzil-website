"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between px-6 transition-all duration-300 md:px-12 ${
          scrolled ? "bg-brand-surface/70 backdrop-blur-[40px]" : "bg-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 font-bebas text-2xl tracking-wider">
          <span className="text-brand-text-primary">MANIFEST</span>
          <div className="h-4 w-px bg-brand-red"></div>
          <span className="text-brand-red">PETS</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="#gear" className="text-sm font-medium tracking-wide text-brand-text-primary transition-colors hover:text-brand-red">THE GEAR</Link>
          <Link href="#proof" className="text-sm font-medium tracking-wide text-brand-text-primary transition-colors hover:text-brand-red">THE PROOF</Link>
          <Link href="#catalog" className="rounded-full bg-brand-red px-6 py-2 text-sm font-bold tracking-wide text-white transition-opacity hover:opacity-90">SHOP FULL CATALOG</Link>
          <Link href="#own-yours" className="text-sm font-medium tracking-wide text-brand-text-primary transition-colors hover:text-brand-red">OWN YOURS</Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="relative z-50 text-white md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 flex flex-col items-center justify-center bg-brand-background/95 backdrop-blur-xl"
          >
            <nav className="flex flex-col items-center gap-8 font-bebas text-[40px] tracking-wider">
              <Link href="#gear" onClick={() => setMobileMenuOpen(false)} className="text-white transition-colors hover:text-brand-red">THE GEAR</Link>
              <Link href="#proof" onClick={() => setMobileMenuOpen(false)} className="text-white transition-colors hover:text-brand-red">THE PROOF</Link>
              <Link href="#catalog" onClick={() => setMobileMenuOpen(false)} className="text-brand-red transition-colors hover:text-white">SHOP FULL CATALOG</Link>
              <Link href="#own-yours" onClick={() => setMobileMenuOpen(false)} className="text-white transition-colors hover:text-brand-red">OWN YOURS</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
