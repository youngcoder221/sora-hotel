import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { AtmosphereProvider } from "@/context/AtmosphereContext";
import { BookingProvider } from "@/context/BookingContext";
import SmoothScroll from "@/components/SmoothScroll";
import FloatingIsland from "@/components/FloatingIsland";
import BookingDrawer from "@/components/BookingDrawer";
import Preloader from "@/components/Preloader";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "SORA — Sanctuaire Atlantique • Dakar",
  description:
    "Hôtel-boutique architectural et expérience sensorielle entre ciel et océan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${jakarta.variable} midnight`}
    >
      <body className="antialiased selection:bg-gold/30 selection:text-ink">
        <AtmosphereProvider>
          <BookingProvider>
            <Preloader />
            <SmoothScroll>
              {children}
              <FloatingIsland />
              <BookingDrawer />
            </SmoothScroll>
          </BookingProvider>
        </AtmosphereProvider>
      </body>
    </html>
  );
}