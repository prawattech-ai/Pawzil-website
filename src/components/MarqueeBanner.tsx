"use client";

import { motion } from "framer-motion";

interface MarqueeBannerProps {
  variant?: "dark" | "red";
}

export default function MarqueeBanner({ variant = "dark" }: MarqueeBannerProps) {
  const isRed = variant === "red";
  const bgClass = isRed ? "bg-brand-red" : "bg-brand-surface";
  const textClass = isRed ? "text-white" : "text-brand-text-primary";
  const dividerClass = isRed ? "text-white/50" : "text-brand-text-muted";

  const content = [
    "✈️ FREE WORLDWIDE SHIPPING",
    "♦ 6–12 DAY DELIVERY",
    "⭐ PREMIUM MATERIALS",
    "✔ 100% PET-SAFE GUARANTEED"
  ];

  return (
    <div className={`flex overflow-hidden whitespace-nowrap py-3 ${bgClass} ${textClass}`}>
      <motion.div
        className="flex shrink-0 items-center gap-8 pr-8 font-inter text-sm font-semibold uppercase tracking-widest"
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="flex shrink-0 items-center gap-8">
            {content.map((item, j) => (
              <span key={j} className="flex shrink-0 items-center gap-8">
                {item}
                <span className={`text-xs ${dividerClass}`}>|</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
