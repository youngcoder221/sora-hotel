"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ArrowUpRight, Compass } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

export default function FooterSection() {
  const { openBooking } = useBooking();

  return (
    <footer className="border-t border-line bg-surface-elevated pt-20 pb-28 px-6 md:px-14">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Grille supérieure : Coordonnées + Carte Radar Almadies */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Colonne Infos Conciergerie */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
                Localisation & Conciergerie
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight">
                Au bout de la presqu’île, face à{" "}
                <span className="italic text-gold">l’infini</span>.
              </h2>
            </div>

            <div className="space-y-3 text-sm text-ink-muted">
              <p className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0" />
                <span>Corniche Ouest, Pointe des Almadies — Dakar, Sénégal</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span className="font-mono text-xs">+221 33 820 00 00</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>concierge@sora-dakar.com</span>
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => openBooking()}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold text-[#09090B] text-xs font-medium uppercase tracking-[0.2em] hover:brightness-110 transition-all cursor-pointer"
              >
                <span>Planifier un séjour</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Colonne Carte Architectural Radar SVG */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[16/10] w-full border border-line bg-surface overflow-hidden p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-ink-muted z-10">
                <span className="inline-flex items-center gap-1.5 text-gold">
                  <Compass className="w-3.5 h-3.5" />
                  Cap Vert — Almadies
                </span>
                <span className="font-mono">AIBD • 45 MIN</span>
              </div>

              {/* SVG Carte Minimaliste de la Pointe */}
              <svg
                viewBox="0 0 400 220"
                className="absolute inset-0 w-full h-full opacity-80"
                aria-hidden="true"
              >
                {/* Cercles radar */}
                <circle
                  cx="135"
                  cy="110"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  className="text-line"
                  strokeDasharray="3 4"
                />
                <circle
                  cx="135"
                  cy="110"
                  r="85"
                  fill="none"
                  stroke="currentColor"
                  className="text-line"
                />
                <circle
                  cx="135"
                  cy="110"
                  r="130"
                  fill="none"
                  stroke="currentColor"
                  className="text-line"
                  strokeDasharray="2 6"
                />

                {/* Trait de côte stylisé (Presqu'île des Almadies) */}
                <path
                  d="M 400 35 C 310 45, 240 60, 175 82 C 120 100, 108 118, 138 134 C 195 162, 290 175, 400 195"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-gold/60"
                />

                {/* Repère SORA */}
                <circle cx="135" cy="110" r="4" className="fill-gold" />
              </svg>

              {/* Point pulsant sur SORA */}
              <div
                style={{ left: "33.75%", top: "50%" }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              >
                <span className="relative flex h-8 w-8 items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-40" />
                </span>
              </div>

              {/* Légende bas de carte */}
              <div className="flex items-center justify-between text-[10px] font-mono text-ink-muted z-10">
                <span>OCÉAN ATLANTIQUE</span>
                <span className="text-gold">● SORA SANCTUAIRE</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bandeau inférieur & Signature */}
        <div className="pt-10 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="flex items-center gap-4">
            <span className="font-serif text-xl tracking-[0.22em] text-ink">
              SORA
            </span>
            <span>•</span>
            <span>© 2026 Sanctuaire Atlantique</span>
          </div>

          <p className="text-[11px] tracking-wide">
            Direction artistique & code —{" "}
            <span className="text-gold">Lamine Ndong</span>
          </p>
        </div>
      </div>
    </footer>
  );
}