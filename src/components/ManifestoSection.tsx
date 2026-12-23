"use client";

import { motion } from "framer-motion";

const PILLARS = [
  {
    number: "01",
    title: "Architecture Silencieuse",
    desc: "Béton minéral, bois de teck et larges baies ouvrant directement sur l’horizon atlantique.",
  },
  {
    number: "02",
    title: "Rythme Circadien",
    desc: "Des espaces qui se transforment entre la clarté dorée du matin et l’intimité ambrée de minuit.",
  },
  {
    number: "03",
    title: "Hospitalité Invisible",
    desc: "Un service sur-mesure pensé avant même votre arrivée, sans aucune friction.",
  },
];

export default function ManifestoSection() {
  return (
    <section
      id="experience"
      className="py-28 md:py-40 px-6 md:px-14 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl space-y-6"
      >
        <span className="text-[11px] uppercase tracking-[0.3em] text-gold">
          L’Esprit SORA
        </span>
        <h2 className="font-serif text-4xl md:text-6xl font-light leading-[1.12]">
          Plus qu’un hôtel, une{" "}
          <span className="italic text-gold">respiration</span> au bord du
          monde.
        </h2>
        <p className="text-ink-muted text-base md:text-lg leading-relaxed max-w-xl">
          Conçu comme une galerie vivante face à l’océan, SORA réinvente le
          séjour de luxe à Dakar à travers la pureté des formes et la
          douceur sensorielle.
        </p>
      </motion.div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-line pt-12">
        {PILLARS.map((item, idx) => (
          <motion.div
            key={item.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.8,
              delay: idx * 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-3"
          >
            <span className="font-mono text-xs text-gold">{item.number}</span>
            <h3 className="font-serif text-2xl font-normal">{item.title}</h3>
            <p className="text-sm text-ink-muted leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Ancre temporaire pour le futur catalogue des suites (Étape 3) */}
      <div
        id="suites"
        className="mt-32 border border-line bg-surface-elevated p-12 text-center space-y-3"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-gold">
          Prochaine étape
        </p>
        <h3 className="font-serif text-3xl font-light">
          Collection des Suites & Visite 360°
        </h3>
        <p className="text-sm text-ink-muted">
          À construire ensemble à l’Étape 3.
        </p>
      </div>
    </section>
  );
}