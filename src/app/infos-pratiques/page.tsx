import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { GlowBlob } from "@/components/ui/GlowBlob";
import { MapEmbed } from "@/components/infos/MapEmbed";
import { HoursTable } from "@/components/infos/HoursTable";
import { OrderModesDetail } from "@/components/infos/OrderModesDetail";

export const metadata: Metadata = {
  title: "Infos pratiques — Joy's Street Food",
  description:
    "Adresse, horaires, téléphone et modes de commande de Joy's Street Food à Fréjus.",
};

export default function InfosPratiquesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <Section className="text-center">
        <h1 className="font-display text-[1.875rem] tracking-wide text-cream sm:text-[2.5rem] lg:text-[3rem]">
          Infos pratiques
        </h1>
        <p className="mt-2 font-body text-sm text-muted sm:text-base">
          Budget moyen constaté : {SITE.averageBudget}
        </p>
      </Section>

      <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-start">
        <Section initialX={-24} initialY={0}>
          <MapEmbed />
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={SITE.mapsDirectionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 font-body text-sm text-cream hover:text-magenta-light"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {SITE.address}
            </a>
            <Button href={SITE.mapsDirectionsHref} variant="secondary" className="shrink-0">
              Itinéraire
            </Button>
          </div>
        </Section>

        <Section delay={0.1}>
          <HoursTable />
        </Section>
      </div>

      <Section delay={0.15} className="relative mt-10 overflow-hidden rounded-2xl border border-border-subtle bg-surface px-6 py-10 text-center">
        <GlowBlob color="orange" className="left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2" />
        <div className="relative">
          <Phone className="mx-auto h-8 w-8 text-orange" aria-hidden />
          <p className="mt-3 font-display text-2xl tracking-wide text-cream">
            {SITE.phoneDisplay}
          </p>
          <p className="mt-1 font-body text-sm text-muted">
            Sur place, à emporter ou en livraison — appelez pour commander.
          </p>
          <Button href={SITE.phoneHref} icon={<Phone className="h-5 w-5" />} className="mt-6">
            Appeler maintenant
          </Button>
        </div>
      </Section>

      <Section delay={0.2} className="mt-10">
        <h2 className="text-center font-display text-2xl tracking-wide text-cream sm:text-3xl">
          Modes de commande
        </h2>
        <div className="mt-6">
          <OrderModesDetail />
        </div>
      </Section>
    </div>
  );
}
