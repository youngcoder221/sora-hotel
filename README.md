# SORA — Sanctuaire Atlantique • Dakar

> **Concept d'application hôtelière ultra-moderne** axé sur le *Quiet Luxury*, le motion design et l'expérience sensorielle face à l'océan Atlantique (Pointe des Almadies, Dakar).

![Next.js](https://img.shields.io/badge/Next.js-16-09090B?style=for-the-badge&logo=nextdotjs&logoColor=D4AF37)
![TypeScript](https://img.shields.io/badge/TypeScript-5-09090B?style=for-the-badge&logo=typescript&logoColor=D4AF37)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-09090B?style=for-the-badge&logo=tailwindcss&logoColor=D4AF37)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-09090B?style=for-the-badge&logo=framer&logoColor=D4AF37)

---

## ✨ Aperçu & Direction Artistique

**SORA** (*« Ciel »* en japonais) réinvente la réservation hôtelière en remplaçant le parcours classique par une expérience web éditoriale et cinématique :

* **Double Atmosphère (*Matin* / *Minuit*) :** Transition globale en 600ms via tokens CSS sémantiques et Tailwind CSS v4 (`@theme inline`), adaptant couleurs, contrastes et photographies du Hero.
* **Preloader Cinématique :** Rideau d'ouverture minimaliste avec émergence typographique et jauge dorée.
* **Ambiance Sonore Atlantique :** Synthétiseur audio natif codé avec la **Web Audio API** générant un ressac de vagues modulé par LFO (zéro fichier audio externe).
* **Barre Flottante (*Dynamic Island*) :** Dock en *Glassmorphism* regroupant navigation rapide, égaliseur sonore animé, switch d'atmosphère et accès direct à la conciergerie.
* **Smooth Scroll (`Lenis`) :** Défilement inertiel fluide sur toute l'application.
* **Explorateur Panoramique de Suites :** Visite grand-angle suivant le mouvement du curseur avec inertie (`useMotionValue` + `useSpring`), switch d'angle et *Hotspots* architecturaux interactifs.
* **Tiroir de Réservation & Pass VIP 3D :** Sélection de suite, dates, nombre d'hôtes, options sensorielles avec calcul en FCFA en temps réel, puis génération d'un **Pass VIP métallique 3D** inclinable à la souris avec **QR Code SVG déterministe**.
* **Footer Architectural :** Coordonnées de conciergerie et carte radar vectorielle SVG de la Pointe des Almadies.

---

## 🛠️ Stack Technique

| Couche | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching) |
| **Langage** | TypeScript |
| **Stylisation** | Tailwind CSS v4 (`@theme inline`), Cormorant Garamond & Plus Jakarta Sans |
| **Animations & Scroll** | Framer Motion, Lenis (`lenis/react`) |
| **Icônes & Audio** | Lucide React, Web Audio API |
| **Déploiement** | Vercel |

---

## 📂 Architecture du Projet

```text
src/
├── app/
│   ├── globals.css          # Tokens CSS Matin/Minuit & configuration Tailwind v4
│   ├── layout.tsx           # Polices Google Fonts, Providers globaux & Dock
│   └── page.tsx             # Assemblage des sections principales
├── components/
│   ├── BookingDrawer.tsx    # Tiroir de réservation & Pass VIP 3D + QR Code SVG
│   ├── FloatingIsland.tsx   # Barre de navigation flottante & égaliseur audio
│   ├── FooterSection.tsx    # Footer éditorial & carte radar SVG Almadies
│   ├── HeroSection.tsx      # Hero plein écran avec fondu Jour/Nuit
│   ├── ManifestoSection.tsx # Section philosophique avec révélations au scroll
│   ├── Preloader.tsx        # Rideau d'ouverture cinématique
│   ├── SmoothScroll.tsx     # Wrapper Lenis
│   ├── SuiteExplorerModal.tsx # Visite panoramique & Hotspots interactifs
│   └── SuitesSection.tsx    # Catalogue des suites avec filtres animés (layoutId)
├── context/
│   ├── AtmosphereContext.tsx # État Jour/Nuit & synthétiseur Web Audio API
│   └── BookingContext.tsx    # État du tiroir de réservation et suite active
└── data/
    └── suites.ts            # Données typées des suites, tarifs FCFA & hotspots
```

---

## 🚀 Installation en local

1. **Cloner le dépôt :**
   ```bash
   git clone https://github.com/youngcoder221/sora-hotel.git
   cd sora-hotel
   ```

2. **Installer les dépendances :**
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement :**
   ```bash
   npm run dev
   ```
   Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

4. **Construire pour la production :**
   ```bash
   npm run build
   npm run start
   ```

---

## 🌐 Déploiement

Le projet est prêt pour un déploiement instantané sur **Vercel** sans configuration d'environnement requise :
* **Démo Live :** [sora-hotel.vercel.app — Découvrir le sanctuaire](https://sora-hotel.vercel.app)---

## 👤 Auteur

**Lamine Ndong** — Développeur Full-Stack Junior & Génie Logiciel (Dakar, Sénégal)

* 🌐 Portfolio : [portfolio-lamine-eta.vercel.app](https://portfolio-lamine-eta.vercel.app)
* 💼 LinkedIn : [linkedin.com/in/lamine-ndong7](https://www.linkedin.com/in/lamine-ndong7)
* 🐙 GitHub : [github.com/youngcoder221](https://github.com/youngcoder221)
* ✉️ Email : `laminendong087@gmail.com`