"use client";

import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { GlowBlob } from "@/components/ui/GlowBlob";
import { OrderModes } from "@/components/home/OrderModes";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
      <GlowBlob color="magenta" className="-left-24 -top-24 h-72 w-72 sm:h-96 sm:w-96" />
      <GlowBlob color="orange" className="-bottom-24 -right-16 h-72 w-72 sm:h-96 sm:w-96" />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.p
          {...fadeUp(0)}
          className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-magenta-light"
        >
          Street food &amp; pizzeria — Fréjus
        </motion.p>

        <motion.h1
          {...fadeUp(0.08)}
          className="mt-4 font-display leading-[0.95] text-[2.75rem] tracking-wide text-cream sm:text-[3.5rem] md:text-[4rem] lg:text-[5.5rem]"
        >
          JOY&apos;S
          <br />
          <span className="bg-gradient-to-r from-magenta-light to-orange bg-clip-text text-transparent">
            STREET FOOD
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.16)}
          className="mx-auto mt-6 max-w-xl font-body text-base text-muted sm:text-lg"
        >
          Pizzas, tacos, burgers, crousty &amp; sandwichs préparés minute.
          Frais, rapide, sans chichis.
        </motion.p>

        <motion.div
          {...fadeUp(0.24)}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href={SITE.phoneHref} icon={<Phone className="h-5 w-5" />}>
            Appeler pour commander
          </Button>
          <Button
            href={SITE.mapsDirectionsHref}
            variant="secondary"
            icon={<MapPin className="h-5 w-5" />}
          >
            Voir l&apos;itinéraire
          </Button>
        </motion.div>

        <motion.div {...fadeUp(0.32)} className="mx-auto mt-10 max-w-md">
          <OrderModes />
        </motion.div>
      </div>
    </section>
  );
}
