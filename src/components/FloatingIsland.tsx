"use client";

import { motion } from "framer-motion";
import { Moon, Sun, Volume2, VolumeX, ArrowUpRight } from "lucide-react";
import { useAtmosphere } from "@/context/AtmosphereContext";
import { useBooking } from "@/context/BookingContext";

export default function FloatingIsland() {
  const { isMidnight, toggleAtmosphere, isSoundPlaying, toggleSound } =
    useAtmosphere();
  const { openBooking } = useBooking();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Navigation principale flottante"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-xl"
    >
      <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-full border border-line bg-surface-elevated/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
        {/* Logo SORA */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="pl-3 pr-2 font-serif text-lg tracking-[0.2em] text-ink hover:text-gold transition-colors cursor-pointer"
        >
          SORA
        </button>

        {/* Liens rapides (masqués sur très petit écran) */}
        <div className="hidden sm:flex items-center gap-5 text-[11px] uppercase tracking-[0.2em] text-ink-muted">
          <button
            onClick={() => scrollToSection("experience")}
            className="hover:text-ink transition-colors cursor-pointer"
          >
            Esprit
          </button>
          <button
            onClick={() => scrollToSection("suites")}
            className="hover:text-ink transition-colors cursor-pointer"
          >
            Suites
          </button>
        </div>

        {/* Contrôles & CTA */}
        <div className="flex items-center gap-1.5">
          {/* Bouton Son Océan */}
          <button
            onClick={toggleSound}
            title={
              isSoundPlaying
                ? "Couper le son des vagues"
                : "Ambiance sonore Atlantique"
            }
            className="relative flex items-center justify-center w-9 h-9 rounded-full border border-line hover:border-gold transition-colors cursor-pointer text-ink"
          >
            {isSoundPlaying ? (
              <div className="flex items-end gap-[2px] h-3">
                {[0.4, 0.9, 0.6].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ height: ["30%", `${h * 100}%`, "35%"] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.9 + i * 0.2,
                      ease: "easeInOut",
                    }}
                    className="w-[2px] bg-gold rounded-full"
                  />
                ))}
              </div>
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-ink-muted" />
            )}
            <span className="sr-only">
              {isSoundPlaying ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                "Activer le son"
              )}
            </span>
          </button>

          {/* Switch Matin / Minuit */}
          <button
            onClick={toggleAtmosphere}
            title={isMidnight ? "Passer en Mode Matin" : "Passer en Mode Minuit"}
            className="flex items-center justify-center w-9 h-9 rounded-full border border-line hover:border-gold transition-colors cursor-pointer text-gold"
          >
            {isMidnight ? (
              <Sun className="w-3.5 h-3.5" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Bouton Réserver */}
          <button
            onClick={() => openBooking()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold text-[#09090B] text-[11px] font-medium uppercase tracking-[0.18em] hover:brightness-110 transition-all cursor-pointer"
          >
            <span>Réserver</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}