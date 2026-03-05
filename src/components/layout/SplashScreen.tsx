"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-[9999] bg-navy flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background Aura */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 0.15 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute w-[600px] h-[600px] rounded-full bg-gold/30 blur-[120px] pointer-events-none"
          />

          <div className="relative flex items-center justify-center h-64 w-64">
            {/* Om Symbol */}
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: -180 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{
                duration: 1.5,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              }}
              className="relative z-10 text-gold drop-shadow-[0_0_30px_rgba(212,160,23,0.5)]"
            >
              <svg viewBox="0 0 100 100" className="w-32 h-32 fill-current">
                <path
                  d="M50 15c-1.1 0-2.1.4-2.8 1.2-1.4 1.5-1.4 3.9 0 5.4.7.7 1.7 1.1 2.8 1.1s2.1-.4 2.8-1.2c1.4-1.5 1.4-3.9 0-5.4-.7-.7-1.7-1.1-2.8-1.1zm-8.8 16.7c-9.5 0-17.2 7.7-17.2 17.2s7.7 17.2 17.2 17.2c3 0 5.8-.8 8.3-2.1 2.3 2.1 5.3 3.3 8.7 3.3s6.4-1.2 8.7-3.3c2.5 1.3 5.3 2.1 8.3 2.1 9.5 0 17.2-7.7 17.2-17.2s-7.7-17.2-17.2-17.2c-3 0-5.8.8-8.3 2.1-2.3-2.1-5.3-3.3-8.7-3.3s-6.4 1.2-8.7 3.3c-2.5-1.3-5.3-2.1-8.3-2.1zm0 4.1c2 0 3.8.5 5.4 1.4-1.1.9-2.1 2-2.9 3.2-1.3-.3-2.6-.5-4-.2V25.2h-2.5v10.8c-1.4-.3-2.7-.1-4 .2-.8-1.2-1.8-2.3-2.9-3.2 1.6-.9 3.4-1.4 5.4-1.4zm23 0c2 0 3.8.5 5.4 1.4-1.1.9-2.1 2-2.9 3.2-1.3-.3-2.6-.5-4-.2V25.2h-2.5v10.8c-1.4-.3-2.7-.1-4 .2-.8-1.2-1.8-2.3-2.9-3.2 1.6-.9 3.4-1.4 5.4-1.4z"
                  className="hidden"
                />
                {/* Simplified Om path for better animation */}
                <path
                  d="M46,15 H85 V23 H54 V46 H85 V85 H77 V54 H54 V85 H15 V77 H46 V54 H15 V15 H23 V46 H46 V15 Z M30,30 m-3,0 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0 M70,30 m-3,0 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0 M70,70 m-3,0 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0 M30,70 m-3,0 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0"
                  fill="currentColor"
                />
              </svg>
            </motion.div>

            {/* Pulsing Energy Rings */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 0.8,
                  ease: "easeOut",
                }}
                className="absolute w-32 h-32 border border-gold/40 rounded-full"
              />
            ))}

            {/* Rotating Mandala Background */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-64 h-64 border-[0.5px] border-gold/10 rounded-full flex items-center justify-center"
            >
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-gold/20 rounded-full"
                  style={{
                    transform: `rotate(${i * 30}deg) translateY(-120px)`,
                  }}
                />
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-center mt-8 px-6"
          >
            <h2 className="font-devanagari text-4xl sm:text-5xl text-gold mb-2 tracking-[0.1em]">
              नमस्ते
            </h2>
            <div className="w-12 h-px bg-gold/50 mx-auto mb-4" />
            <p className="font-cormorant font-medium text-ivory/60 text-lg tracking-[0.2em] uppercase italic">
              Sanatan Dharma Seva Trust
            </p>
          </motion.div>

          {/* Particle burst on namaste gesture completion */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.5], opacity: [0, 1, 0] }}
            transition={{ delay: 0.8, duration: 1 }}
            className="absolute rounded-full border border-gold/40 w-40 h-40"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
