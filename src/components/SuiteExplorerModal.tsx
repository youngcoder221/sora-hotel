"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  X,
  Compass,
  Eye,
  Sparkles,
  Maximize2,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { Suite, formatFcfa } from "@/data/suites";
import { useBooking } from "@/context/BookingContext";

interface SuiteExplorerModalProps {
  suite: Suite | null;
  onClose: () => void;
}

export default function SuiteExplorerModal({
  suite,
  onClose,
}: SuiteExplorerModalProps) {
  return (
    <AnimatePresence>
      {suite && (
        <SuiteExplorerContent key={suite.id} suite={suite} onClose={onClose} />
      )}
    </AnimatePresence>
  );
}

function SuiteExplorerContent({
  suite,
  onClose,
}: {
  suite: Suite;
  onClose: () => void;
}) {
  const { openBooking } = useBooking();
  const [viewMode, setViewMode] = useState<"main" | "secondary">("main");
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(
    suite.hotspots[0]?.id ?? null
  );

  // Mouvement panoramique fluide à la souris
  const rawX = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 75, damping: 22 });

  // Fermer avec la touche Echap
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normalized = (e.clientX - rect.left) / rect.width; // 0 -> 1
    const offsetPercent = (0.5 - normalized) * 18; // -9% à +9%
    rawX.set(offsetPercent);
  };

  const activeHotspot = suite.hotspots.find((h) => h.id === activeHotspotId);

  return (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-[60] bg-[#09090B]/95 backdrop-blur-2xl flex flex-col justify-between p-4 md:p-8 text-[#F5F2EB]"
      >
        {/* Barre supérieure */}
        <div className="flex items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#F5F2EB]/15 bg-[#121215]/80 text-[10px] uppercase tracking-[0.25em] text-gold">
              <Compass className="w-3.5 h-3.5 animate-spin [animation-duration:12s]" />
              <span>Exploration Panoramique</span>
            </span>
            <span className="hidden sm:inline text-xs text-[#9E9A90]">
              Déplacez votre curseur pour explorer l’espace
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Fermer l'explorateur"
            className="w-10 h-10 rounded-full border border-[#F5F2EB]/20 hover:border-gold flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scène Panoramique Interactive */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => rawX.set(0)}
          className="relative flex-1 my-4 overflow-hidden border border-[#F5F2EB]/10 rounded-2xl bg-[#121215] cursor-grab active:cursor-grabbing"
        >
          <motion.div
            style={{ x: smoothX.get() ? undefined : 0 }}
            animate={{}}
            className="relative w-full h-full"
          >
            {/* Conteneur élargi qui glisse latéralement */}
            <motion.div
              style={{
                x: smoothX,
              }}
              className="relative w-[124%] -left-[12%] h-full"
            >
              <Image
                src={
                  viewMode === "main" ? suite.imageMain : suite.imageSecondary
                }
                alt={suite.name}
                fill
                sizes="100vw"
                className="object-cover transition-opacity duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-[#09090B]/40" />

              {/* Hotspots Spatiaux (affichés sur la vue principale) */}
              {viewMode === "main" &&
                suite.hotspots.map((spot) => {
                  const isActive = spot.id === activeHotspotId;
                  return (
                    <button
                      key={spot.id}
                      onClick={() => setActiveHotspotId(spot.id)}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10"
                    >
                      <span className="relative flex h-7 w-7 items-center justify-center">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-50" />
                        <span
                          className={`relative inline-flex rounded-full h-3.5 w-3.5 border transition-all duration-300 ${
                            isActive
                              ? "bg-gold border-[#F5F2EB] scale-125"
                              : "bg-[#09090B]/80 border-gold group-hover:scale-125"
                          }`}
                        />
                      </span>
                    </button>
                  );
                })}
            </motion.div>
          </motion.div>

          {/* Fiche flottante du Hotspot sélectionné */}
          {viewMode === "main" && activeHotspot && (
            <motion.div
              key={activeHotspot.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-5 left-5 max-w-xs p-4 rounded-xl border border-[#F5F2EB]/15 bg-[#09090B]/80 backdrop-blur-xl space-y-1.5 z-20"
            >
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold">
                <Sparkles className="w-3 h-3" />
                <span>Détail Architectural</span>
              </div>
              <h4 className="font-serif text-lg">{activeHotspot.title}</h4>
              <p className="text-xs text-[#9E9A90] leading-relaxed">
                {activeHotspot.detail}
              </p>
            </motion.div>
          )}

          {/* Switch d'angle de vue (Vue Suite / Espace Spa & Détente) */}
          <div className="absolute bottom-5 right-5 flex items-center gap-2 p-1 rounded-full border border-[#F5F2EB]/15 bg-[#09090B]/80 backdrop-blur-xl z-20">
            <button
              onClick={() => setViewMode("main")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                viewMode === "main"
                  ? "bg-gold text-[#09090B] font-medium"
                  : "text-[#9E9A90] hover:text-[#F5F2EB]"
              }`}
            >
              <Eye className="w-3 h-3" />
              <span>Suite</span>
            </button>
            <button
              onClick={() => setViewMode("secondary")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                viewMode === "secondary"
                  ? "bg-gold text-[#09090B] font-medium"
                  : "text-[#9E9A90] hover:text-[#F5F2EB]"
              }`}
            >
              <span>Ambiance</span>
            </button>
          </div>
        </div>

        {/* Pied de modale : Infos Suite & Tarif */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
          <div>
            <h3 className="font-serif text-3xl md:text-4xl font-light">
              {suite.name}
            </h3>
            <div className="mt-1 flex items-center gap-4 text-xs text-[#9E9A90]">
              <span className="inline-flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5 text-gold" />
                {suite.area} m²
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-gold" />
                Jusqu’à {suite.guests} hôtes
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="text-left md:text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9A90]">
                À partir de
              </p>
              <p className="font-serif text-2xl text-gold">
                {formatFcfa(suite.priceFcfa)}{" "}
                <span className="text-xs font-sans text-[#9E9A90]">/ nuit</span>
              </p>
            </div>

            <button
              onClick={() => {
                onClose();
                openBooking(suite.id);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-[#09090B] text-[11px] font-medium uppercase tracking-[0.18em] hover:brightness-110 transition-all cursor-pointer"
            >
              <span>Réserver cette suite</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
  );
}