"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  X,
  Calendar,
  Users,
  Sparkles,
  Check,
  Plane,
  Coffee,
  Waves,
  Utensils,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { SUITES, formatFcfa } from "@/data/suites";

const EXTRAS = [
  {
    id: "transfer",
    label: "Transfert Berline VIP (AIBD)",
    price: 65000,
    icon: Plane,
  },
  {
    id: "breakfast",
    label: "Petit-déjeuner flottant",
    price: 35000,
    icon: Coffee,
  },
  {
    id: "spa",
    label: "Rituel Spa Basalte & Karité",
    price: 85000,
    icon: Waves,
  },
  {
    id: "dinner",
    label: "Dîner privé face à l’océan",
    price: 120000,
    icon: Utensils,
  },
] as const;

// Génère un motif QR vectoriel déterministe à partir du code de réservation
function VipQrCode({ code }: { code: string }) {
  const size = 9;
  const cells: boolean[] = [];

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const isCorner =
        (r < 3 && c < 3) ||
        (r < 3 && c >= size - 3) ||
        (r >= size - 3 && c < 3);

      if (isCorner) {
        const inBorder =
          r === 0 ||
          c === 0 ||
          r === size - 1 ||
          c === size - 1 ||
          r === 2 ||
          c === 2 ||
          r === size - 3 ||
          c === size - 3;
        const isCenter =
          (r === 1 && c === 1) ||
          (r === 1 && c === size - 2) ||
          (r === size - 2 && c === 1);
        cells.push(inBorder || isCenter);
      } else {
        const charVal = code.charCodeAt((r * size + c) % code.length);
        cells.push((charVal + r * 3 + c * 7) % 2 === 0);
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="w-20 h-20 p-1.5 bg-[#F5F2EB] rounded-lg"
      aria-label={`QR Code ${code}`}
    >
      {cells.map((filled, idx) =>
        filled ? (
          <rect
            key={idx}
            x={idx % size}
            y={Math.floor(idx / size)}
            width={0.92}
            height={0.92}
            rx={0.12}
            fill="#09090B"
          />
        ) : null
      )}
    </svg>
  );
}

export default function BookingDrawer() {
  const { isOpen, closeBooking, selectedSuiteId, setSelectedSuiteId } =
    useBooking();

  const [guestName, setGuestName] = useState("Lamine Ndong");
  const [guestEmail, setGuestEmail] = useState("contact@sora-dakar.com");
  const [checkIn, setCheckIn] = useState("2026-12-28");
  const [checkOut, setCheckOut] = useState("2026-12-31");
  const [guestsCount, setGuestsCount] = useState(2);
  const [selectedExtras, setSelectedExtras] = useState<string[]>(["breakfast"]);
  const [passCode, setPassCode] = useState<string | null>(null);

  // Effet 3D métallique sur la carte VIP
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const rotateX = useSpring(useTransform(cardY, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(cardX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 200,
    damping: 20,
  });

  const suite = useMemo(
    () => SUITES.find((s) => s.id === selectedSuiteId) ?? SUITES[0],
    [selectedSuiteId]
  );

  const nights = useMemo(() => {
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const extrasTotal = useMemo(() => {
    return EXTRAS.filter((e) => selectedExtras.includes(e.id)).reduce(
      (sum, e) => sum + e.price,
      0
    );
  }, [selectedExtras]);

  const totalFcfa = nights * suite.priceFcfa + extrasTotal;

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setPassCode(`SORA-${randomNum}`);
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    cardX.set((e.clientX - rect.left) / rect.width - 0.5);
    cardY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleReset = () => {
    setPassCode(null);
  };

  const handleClose = () => {
    closeBooking();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Voile d'arrière-plan */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[70] bg-[#09090B]/70 backdrop-blur-md"
          />

          {/* Tiroir latéral */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="fixed top-0 right-0 bottom-0 z-[80] w-full max-w-lg bg-surface border-l border-line flex flex-col overflow-y-auto shadow-2xl"
          >
            {/* En-tête du tiroir */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5 bg-surface/90 backdrop-blur-xl border-b border-line">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold">
                  {passCode ? "Accès Confirmé" : "Conciergerie Privée"}
                </span>
                <h2 className="font-serif text-2xl font-light">
                  {passCode ? "Votre Pass VIP SORA" : "Réserver votre séjour"}
                </h2>
              </div>
              <button
                onClick={handleClose}
                aria-label="Fermer le tiroir de réservation"
                className="w-9 h-9 rounded-full border border-line hover:border-gold flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Contenu : Formulaire ou Pass VIP */}
            <div className="p-6 flex-1">
              {!passCode ? (
                <form onSubmit={handleConfirm} className="space-y-7">
                  {/* Sélection de la Suite */}
                  <div className="space-y-2.5">
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                      Suite sélectionnée
                    </label>
                    <div className="grid grid-cols-1 gap-2.5">
                      {SUITES.map((s) => {
                        const active = s.id === suite.id;
                        return (
                          <button
                            type="button"
                            key={s.id}
                            onClick={() => {
                              setSelectedSuiteId(s.id);
                              if (guestsCount > s.guests) {
                                setGuestsCount(s.guests);
                              }
                            }}
                            className={`flex items-center gap-3.5 p-2.5 border text-left transition-all cursor-pointer ${
                              active
                                ? "border-gold bg-surface-elevated"
                                : "border-line hover:border-gold/50"
                            }`}
                          >
                            <div className="relative w-16 h-12 shrink-0 overflow-hidden">
                              <Image
                                src={s.imageMain}
                                alt={s.name}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-serif text-lg leading-tight truncate">
                                {s.name}
                              </p>
                              <p className="text-xs text-ink-muted">
                                {formatFcfa(s.priceFcfa)} / nuit
                              </p>
                            </div>
                            <div
                              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                active ? "border-gold bg-gold" : "border-line"
                              }`}
                            >
                              {active && (
                                <Check className="w-2.5 h-2.5 text-[#09090B]" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dates & Hôtes */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        <Calendar className="w-3 h-3 text-gold" />
                        <span>Arrivée</span>
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        required
                        className="w-full px-3 py-2.5 bg-surface-elevated border border-line text-sm focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        <Calendar className="w-3 h-3 text-gold" />
                        <span>Départ</span>
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        min={checkIn}
                        onChange={(e) => setCheckOut(e.target.value)}
                        required
                        className="w-full px-3 py-2.5 bg-surface-elevated border border-line text-sm focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>

                  {/* Nombre d'hôtes */}
                  <div className="flex items-center justify-between p-3.5 bg-surface-elevated border border-line">
                    <div className="flex items-center gap-2 text-xs">
                      <Users className="w-4 h-4 text-gold" />
                      <span>Nombre d’hôtes (max {suite.guests})</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setGuestsCount((c) => Math.max(1, c - 1))
                        }
                        className="w-7 h-7 border border-line hover:border-gold flex items-center justify-center cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono text-sm w-4 text-center">
                        {guestsCount}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setGuestsCount((c) => Math.min(suite.guests, c + 1))
                        }
                        className="w-7 h-7 border border-line hover:border-gold flex items-center justify-center cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Extras Sensoriels */}
                  <div className="space-y-2.5">
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                      Attentions Sur-Mesure
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {EXTRAS.map((extra) => {
                        const Icon = extra.icon;
                        const active = selectedExtras.includes(extra.id);
                        return (
                          <button
                            type="button"
                            key={extra.id}
                            onClick={() => toggleExtra(extra.id)}
                            className={`flex items-center justify-between p-3 border text-left transition-colors cursor-pointer ${
                              active
                                ? "border-gold bg-surface-elevated"
                                : "border-line hover:border-gold/40"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Icon className="w-4 h-4 text-gold" />
                              <span className="text-xs">{extra.label}</span>
                            </div>
                            <span className="text-xs font-mono text-gold">
                              +{formatFcfa(extra.price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Coordonnées Hôte */}
                  <div className="space-y-3">
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                      Titulaire du Pass
                    </label>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Nom complet"
                      required
                      className="w-full px-3.5 py-2.5 bg-surface-elevated border border-line text-sm focus:outline-none focus:border-gold"
                    />
                    <input
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="Adresse e-mail"
                      required
                      className="w-full px-3.5 py-2.5 bg-surface-elevated border border-line text-sm focus:outline-none focus:border-gold"
                    />
                  </div>

                  {/* Récapitulatif & Validation */}
                  <div className="pt-4 border-t border-line space-y-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-ink-muted">
                        Total estimé ({nights} {nights > 1 ? "nuits" : "nuit"})
                      </span>
                      <span className="font-serif text-3xl text-gold">
                        {formatFcfa(totalFcfa)}
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-gold text-[#09090B] text-xs font-medium uppercase tracking-[0.22em] hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Générer mon Pass VIP</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* PASS VIP NUMERIQUE 3D */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6 pt-2"
                >
                  <div className="flex items-center gap-2 text-xs text-gold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>
                      Enregistrement prioritaire activé — Présentez ce pass à
                      l’arrivée.
                    </span>
                  </div>

                  {/* Carte Métal 3D Interactive */}
                  <div style={{ perspective: 1000 }}>
                    <motion.div
                      onMouseMove={handleCardMouseMove}
                      onMouseLeave={() => {
                        cardX.set(0);
                        cardY.set(0);
                      }}
                      style={{ rotateX, rotateY }}
                      className="relative overflow-hidden rounded-2xl border border-gold/50 bg-gradient-to-br from-[#18181B] via-[#09090B] to-[#1F1A10] p-6 text-[#F5F2EB] shadow-[0_25px_60px_rgba(212,175,55,0.18)] space-y-6"
                    >
                      {/* Reflet doré subtil */}
                      <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-gold/15 blur-3xl" />

                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-serif text-2xl tracking-[0.2em] text-gold">
                            SORA
                          </p>
                          <p className="text-[10px] uppercase tracking-[0.25em] text-[#9E9A90]">
                            Les Almadies • Dakar
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full border border-gold/40 text-[10px] font-mono text-gold">
                          {passCode}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E9A90]">
                          Hôte Privilégié
                        </p>
                        <p className="font-serif text-2xl">{guestName}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#F5F2EB]/10 text-xs">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.15em] text-[#9E9A90]">
                            Sanctuaire
                          </p>
                          <p className="mt-0.5 font-medium">{suite.name}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.15em] text-[#9E9A90]">
                            Séjour ({nights}n • {guestsCount} pers.)
                          </p>
                          <p className="mt-0.5 font-mono text-[11px]">
                            {checkIn} → {checkOut}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-end justify-between gap-4">
                        <div className="space-y-1">
                          <p className="text-[10px] uppercase tracking-[0.15em] text-[#9E9A90]">
                            Montant total
                          </p>
                          <p className="font-serif text-xl text-gold">
                            {formatFcfa(totalFcfa)}
                          </p>
                          <p className="text-[10px] text-[#9E9A90]">
                            {selectedExtras.length} attention(s) incluse(s)
                          </p>
                        </div>

                        <VipQrCode code={passCode} />
                      </div>
                    </motion.div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="w-full py-3.5 border border-line hover:border-gold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-gold" />
                    <span>Modifier ou simuler un autre séjour</span>
                  </button>
                </motion.div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}