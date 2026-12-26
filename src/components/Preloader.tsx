"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1550);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#09090B] text-[#F5F2EB] flex flex-col items-center justify-center px-6 select-none"
        >
          <div className="flex flex-col items-center space-y-5">
            {/* Coordonnées discrètes */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.6 }}
              className="font-mono text-[10px] uppercase tracking-[0.35em] text-gold"
            >
              14°44&apos;N • 17°31&apos;W — Dakar
            </motion.span>

            {/* Logo SORA qui émerge */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-6xl md:text-7xl font-light tracking-[0.22em]"
              >
                SORA
              </motion.h1>
            </div>

            {/* Ligne de progression dorée */}
            <div className="w-44 h-[1px] bg-[#F5F2EB]/15 overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full bg-gold"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-[10px] uppercase tracking-[0.28em] text-[#9E9A90]"
            >
              Sanctuaire Atlantique
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}