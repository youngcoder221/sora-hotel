"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useAtmosphere } from "@/context/AtmosphereContext";

const HERO_IMAGES = {
  day: "https://images.unsplash.com/photo-1721168643259-6e63c232be83?auto=format&fit=crop&w=2000&q=80",
  night:
    "https://images.unsplash.com/photo-1750271329214-a7dbce880e85?auto=format&fit=crop&w=2000&q=80",
};

export default function HeroSection() {
  const { isMidnight } = useAtmosphere();

  const scrollToManifesto = () => {
    document
      .getElementById("experience")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between px-6 md:px-14 py-8">
      {/* Arrière-plan photo Jour / Nuit avec fondu cinématique */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ opacity: isMidnight ? 0 : 1, scale: isMidnight ? 1.04 : 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={HERO_IMAGES.day}
            alt="SORA Dakar — Piscine à débordement face à l'océan de jour"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        <motion.div
          animate={{ opacity: isMidnight ? 1 : 0, scale: isMidnight ? 1 : 1.04 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={HERO_IMAGES.night}
            alt="SORA Dakar — Sanctuaire illuminé de nuit"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        {/* Voile dégradé pour le contraste du texte */}
        <div
          className={`absolute inset-0 transition-colors duration-700 ${
            isMidnight
              ? "bg-gradient-to-b from-[#09090B]/70 via-[#09090B]/40 to-[#09090B]"
              : "bg-gradient-to-b from-[#141413]/45 via-[#141413]/25 to-[#F7F5F0]"
          }`}
        />
      </div>

      {/* Barre supérieure discrète */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-[#F5F2EB]/90"
      >
        <span>Les Almadies • Dakar</span>
        <span className="hidden sm:inline font-mono text-[10px] opacity-80">
          14°44&apos;N 17°31&apos;W
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          {isMidnight ? "Atmosphère Minuit" : "Atmosphère Matin"}
        </span>
      </motion.header>

      {/* Titre Monumental */}
      <div className="my-auto pt-12 pb-8 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="text-xs uppercase tracking-[0.35em] text-gold mb-4"
        >
          Sanctuaire Architectural
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-7xl sm:text-8xl md:text-9xl font-light tracking-[0.12em] text-[#F5F2EB] leading-none"
        >
          SORA
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45 }}
          className="mt-6 max-w-md text-sm md:text-base text-[#F5F2EB]/85 leading-relaxed font-light"
        >
          Suspendu entre ciel et Atlantique. Une retraite confidentielle où
          chaque suite épouse le rythme de la lumière et des marées.
        </motion.p>
      </div>

      {/* Indicateur de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="pb-20 flex items-center justify-between"
      >
        <button
          onClick={scrollToManifesto}
          className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-ink hover:text-gold transition-colors cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full border border-line group-hover:border-gold flex items-center justify-center transition-colors">
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
          </span>
          <span>Découvrir le sanctuaire</span>
        </button>
      </motion.div>
    </section>
  );
}