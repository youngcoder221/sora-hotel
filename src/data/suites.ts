export interface SuiteHotspot {
  id: string;
  x: number; // position en % (de 15 à 85)
  y: number; // position en % (de 20 à 80)
  title: string;
  detail: string;
}

export interface Suite {
  id: string;
  name: string;
  tagline: string;
  category: "ocean" | "piscine" | "signature";
  categoryLabel: string;
  area: number; // m²
  guests: number;
  priceFcfa: number;
  description: string;
  imageMain: string;
  imageSecondary: string;
  features: string[];
  hotspots: SuiteHotspot[];
}

export const SUITES: Suite[] = [
  {
    id: "horizon-ocean",
    name: "Suite Horizon Océan",
    tagline: "Face aux vagues des Almadies",
    category: "ocean",
    categoryLabel: "Vue Océan",
    area: 85,
    guests: 2,
    priceFcfa: 450000,
    description:
      "Baignée par les embruns et la lumière rasante du matin, cette suite offre une terrasse privée suspendue au-dessus de l’Atlantique.",
    imageMain:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=80",
    imageSecondary:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=80",
    features: [
      "Terrasse teck 22 m²",
      "Lit King Lin Bio",
      "Douche pluie minérale",
      "Système audio Devialet",
    ],
    hotspots: [
      {
        id: "h1",
        x: 48,
        y: 58,
        title: "Literie Signature SORA",
        detail: "Matelas artisanal et draps en lin lavé tissé à la main.",
      },
      {
        id: "h2",
        x: 75,
        y: 42,
        title: "Ouverture Panoramique 180°",
        detail:
          "Vitrage acoustique toute hauteur s’ouvrant sur la houle atlantique.",
      },
      {
        id: "h3",
        x: 24,
        y: 65,
        title: "Éclairage Circadien",
        detail:
          "Intensité chaude automatique adaptée au coucher du soleil.",
      },
    ],
  },
  {
    id: "pavillon-basalte",
    name: "Pavillon Basalte & Eau",
    tagline: "Intimité minérale & bassin chauffé",
    category: "piscine",
    categoryLabel: "Piscine Privée",
    area: 120,
    guests: 2,
    priceFcfa: 680000,
    description:
      "Sculpté dans la pierre volcanique sombre, ce pavillon s’articule autour d’un bassin privé à débordement et d’un patio ombragé.",
    imageMain:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1800&q=80",
    imageSecondary:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1800&q=80",
    features: [
      "Bassin privé chauffé",
      "Baignoire en pierre taillée",
      "Salon lounge extérieur",
      "Bar à thés & infusions",
    ],
    hotspots: [
      {
        id: "b1",
        x: 52,
        y: 62,
        title: "Bois de Teck & Basalte",
        detail:
          "Matières brutes sélectionnées pour garder une fraîcheur naturelle.",
      },
      {
        id: "b2",
        x: 30,
        y: 45,
        title: "Galerie Murale Privée",
        detail: "Œuvres contemporaines d’artistes plasticiens dakarois.",
      },
    ],
  },
  {
    id: "penthouse-celeste",
    name: "Penthouse Céleste",
    tagline: "Le sommet architectural de SORA",
    category: "signature",
    categoryLabel: "Signature",
    area: 190,
    guests: 4,
    priceFcfa: 1150000,
    description:
      "Dernier étage privatisé avec double exposition océan, salon de réception cathédrale et service majordome discret 24h/24.",
    imageMain:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1800&q=80",
    imageSecondary:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=80",
    features: [
      "2 Chambres Master",
      "Rooftop & Jacuzzi privé",
      "Majordome dédié",
      "Transfert VIP AIBD inclus",
    ],
    hotspots: [
      {
        id: "p1",
        x: 55,
        y: 55,
        title: "Suite Master Suspendue",
        detail: "Vue dégagée sur le phare des Mamelles et l’horizon.",
      },
      {
        id: "p2",
        x: 78,
        y: 68,
        title: "Mobilier Sur-Mesure",
        detail: "Pièces uniques dessinées exclusivement pour SORA Dakar.",
      },
    ],
  },
  {
    id: "villa-almadies",
    name: "Villa Privée Almadies",
    tagline: "Sanctuaire indépendant bord de falaise",
    category: "piscine",
    categoryLabel: "Piscine Privée",
    area: 260,
    guests: 6,
    priceFcfa: 1650000,
    description:
      "Une résidence privée complète avec jardin tropical clos, piscine miroir de 14 mètres et accès direct à une crique confidentielle.",
    imageMain:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=80",
    imageSecondary:
      "https://images.unsplash.com/photo-1631048834425-2cb09b16b3a3?auto=format&fit=crop&w=1800&q=80",
    features: [
      "Piscine miroir 14m",
      "3 Suites indépendantes",
      "Chef privé sur demande",
      "Accès crique privée",
    ],
    hotspots: [
      {
        id: "v1",
        x: 45,
        y: 66,
        title: "Piscine Miroir à Débordement",
        detail:
          "Traitement naturel à l’ozone sans chlore, alignée sur l’horizon.",
      },
      {
        id: "v2",
        x: 68,
        y: 44,
        title: "Architecture Bioclimatique",
        detail:
          "Brise-soleil orientables filtrant naturellement la lumière de midi.",
      },
    ],
  },
];

export function formatFcfa(amount: number): string {
  return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
}