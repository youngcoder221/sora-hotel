"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Sparkles } from "lucide-react";

export default function ThemeShowcase() {
  const [isMidnight, setIsMidnight] = useState(true);

  const toggleAtmosphere = () => {
    const html = document.documentElement;
    if (isMidnight) {
      html.classList.remove("midnight");
    } else {
      html.classList.add("midnight");
    }
    setIsMidnight(!isMidnight);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl w-full border border-line bg-surface-elevated p-10 md:p-14 text-center space-y-8"
      >
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Design System — Étape 1</span>
        </div>

        <div className="space-y-2">
          <h1 className="font-serif text-6xl md:text-7xl font-light tracking-[0.12em] leading-none">
            SORA
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-gold">
            Sanctuaire — Dakar
          </p>
        </div>

        <p className="text-ink-muted text-sm md:text-base leading-relaxed max-w-md mx-auto">
          Là où le ciel rejoint l’Atlantique. Une architecture silencieuse
          pensée pour la lumière du matin et la sérénité de minuit.
        </p>

        <div className="pt-4 flex justify-center">
          <button
            onClick={toggleAtmosphere}
            className="group inline-flex items-center gap-3 px-7 py-3.5 border border-line bg-surface hover:border-gold transition-all duration-500 cursor-pointer text-xs uppercase tracking-[0.2em]"
          >
            {isMidnight ? (
              <>
                <Sun className="w-4 h-4 text-gold transition-transform duration-500 group-hover:rotate-90" />
                <span>Passer en Mode Matin</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-gold transition-transform duration-500 group-hover:-rotate-12" />
                <span>Passer en Mode Minuit</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </main>
  );
}