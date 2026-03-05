"use client";

import { motion } from "framer-motion";

interface ShlokaBlockProps {
  devanagari: string;
  transliteration: string;
  translation: string;
  source: string;
  variant?: "light" | "dark";
}

export function ShlokaBlock({
  devanagari,
  transliteration,
  translation,
  source,
  variant = "dark",
}: ShlokaBlockProps) {
  const isDark = variant === "dark";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`border-l-4 border-gold pl-6 py-4 ${isDark ? "" : ""}`}
    >
      <p
        className={`font-devanagari text-2xl leading-relaxed mb-3 ${isDark ? "text-gold" : "text-gold"}`}
      >
        {devanagari}
      </p>
      <p
        className={`font-lora italic text-base mb-2 ${isDark ? "text-ivory/80" : "text-charcoal/70"}`}
      >
        {transliteration}
      </p>
      <p
        className={`font-inter text-sm mb-2 ${isDark ? "text-gold/70" : "text-charcoal/60"}`}
      >
        &ldquo;{translation}&rdquo;
      </p>
      <p
        className={`font-inter text-xs ${isDark ? "text-ivory/40" : "text-mist"}`}
      >
        — {source}
      </p>
    </motion.div>
  );
}
