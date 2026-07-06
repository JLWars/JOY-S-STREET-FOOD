import type { Metadata } from "next";
import { Anton, Manrope } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joy's Street Food — Pizzas, tacos, burgers à Fréjus",
  description:
    "Pizzas, tacos, burgers, crousty et sandwichs préparés minute à Fréjus. Sur place, à emporter ou livré. Appelez au 04 94 53 19 12.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${anton.variable} ${manrope.variable}`}>
      <body className="bg-base font-body text-cream antialiased">
        <MotionConfig reducedMotion="user">
          <NoiseOverlay />
          <Header />
          <main>{children}</main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
