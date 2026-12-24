"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, Maximize2, Users, ArrowUpRight } from "lucide-react";
import { SUITES, Suite, formatFcfa } from "@/data/suites";
import SuiteExplorerModal from "@/components/SuiteExplorerModal";
import { useBooking } from "@/context/BookingContext";

const FILTERS = [
  { key: "all", label: "Toutes les suites" },
  { key: "ocean", label: "Vue Océan" },
  { key: "piscine", label: "Piscine Privée" },
  { key: "signature", label: "Signature" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

export default function SuitesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [exploringSuite, setExploringSuite] = useState<Suite | null>(null);
  const { openBooking } = useBooking();

  const filteredSuites =
    activeFilter === "all"
      ? SUITES
      : SUITES.filter((s) => s.category === activeFilter);

  return (
    <section
      id="suites"
      className="py-24 md:py-32 px-6 md:px-14 max-w-6xl mx-auto border-t border-line"
    >
      {/* En-tête + Filtres */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div className="space-y-3">
          <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
            Collection Privée
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-light">
            Nos <span className="italic text-gold">Suites</span> & Villas
          </h2>
        </div>

        {/* Filtres avec pilule animée */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full border border-line bg-surface-elevated w-fit">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`relative px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  isActive ? "text-[#09090B] font-medium" : "text-ink-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="suiteFilterPill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gold -z-0"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grille des Suites */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {filteredSuites.map((suite, index) => (
          <motion.article
            key={suite.id}
            layout
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group border border-line bg-surface-elevated overflow-hidden flex flex-col justify-between"
          >
            {/* Visuel avec bouton Exploration au survol */}
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={suite.imageMain}
                alt={suite.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent" />

              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#09090B]/70 backdrop-blur-md border border-[#F5F2EB]/15 text-[10px] uppercase tracking-[0.2em] text-[#F5F2EB]">
                {suite.categoryLabel}
              </span>

              <button
                onClick={() => setExploringSuite(suite)}
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#09090B]/80 backdrop-blur-md border border-gold/50 text-[#F5F2EB] text-[11px] uppercase tracking-[0.18em] hover:bg-gold hover:text-[#09090B] transition-all duration-300 cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Explorer</span>
              </button>
            </div>

            {/* Détails */}
            <div className="p-7 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl md:text-3xl font-normal">
                    {suite.name}
                  </h3>
                </div>
                <p className="text-xs uppercase tracking-[0.2em] text-gold">
                  {suite.tagline}
                </p>
                <p className="text-sm text-ink-muted leading-relaxed pt-1">
                  {suite.description}
                </p>
              </div>

              <div className="space-y-5 pt-4 border-t border-line">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-gold" />
                    {suite.area} m²
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-gold" />
                    {suite.guests} hôtes max
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      Tarif / nuit
                    </span>
                    <span className="font-serif text-2xl text-ink">
                      {formatFcfa(suite.priceFcfa)}
                    </span>
                  </div>

                  <button
                    onClick={() => openBooking(suite.id)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-gold/60 bg-gold/10 hover:bg-gold hover:text-[#09090B] text-[11px] uppercase tracking-[0.18em] transition-all cursor-pointer"
                  >
                    <span>Réserver</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Espace bas pour ne pas être masqué par le dock flottant */}
      <div className="h-20" />

      {/* Modale d'Exploration Panoramique */}
      <SuiteExplorerModal
        suite={exploringSuite}
        onClose={() => setExploringSuite(null)}
      />
    </section>
  );
}